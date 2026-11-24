"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { animate, motion, useMotionValue, useReducedMotion, type AnimationPlaybackControls } from "framer-motion"

type PetAction =
  | "idle"
  | "left"
  | "right"
  | "wave"
  | "jump"
  | "sleep"
  | "curious"
  | "dance"
  | "happy"

const PET_W = 96
const PET_H = 104
const PAD_X = 16
const PAD_TOP = 38
const PAD_BOTTOM = 12
const WALK_SPEED = 95 // px per second

const CLICK_REACTIONS: { action: PetAction; messages: string[] }[] = [
  { action: "jump", messages: ["boing!", "hey!!", "*happy hop*"] },
  { action: "happy", messages: ["*happy crab noises*", "hehe :3", "you're awesome!"] },
  { action: "dance", messages: ["crab rave!!", "*scuttle dance*", "vibing~"] },
  { action: "wave", messages: ["hi there!", "*snip snip*", "need a hand?"] },
]

const IDLE_THOUGHTS: { action: PetAction; message?: string; duration: number }[] = [
  { action: "curious", message: "scanning neural_nodes...", duration: 2600 },
  { action: "curious", message: "hmm, AI agents...", duration: 2400 },
  { action: "happy", message: "*snip snip*", duration: 2000 },
  { action: "dance", message: "vibing~", duration: 2200 },
  { action: "sleep", message: "zzz...", duration: 4200 },
  { action: "idle", duration: 1800 },
]

const GREETINGS = [
  "oh, hi!",
  "drag me around!",
  "boop?",
  "nice portfolio!",
  "wanna play?",
]

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

function getBounds(el: HTMLElement | null) {
  const width = el?.clientWidth ?? 640
  const height = el?.clientHeight ?? 480
  return {
    minX: PAD_X,
    maxX: Math.max(PAD_X, width - PET_W - PAD_X),
    minY: PAD_TOP,
    maxY: Math.max(PAD_TOP, height - PET_H - PAD_BOTTOM),
    width,
    height,
  }
}

function pickWaypoint(bounds: ReturnType<typeof getBounds>) {
  const { minX, maxX, minY, maxY } = bounds
  const spanX = maxX - minX
  const spanY = maxY - minY
  const zone = Math.random()

  let x: number
  let y: number

  if (zone < 0.3) {
    // Top header / divider strip
    x = minX + Math.random() * spanX
    y = minY + Math.random() * Math.min(36, spanY * 0.2)
  } else if (zone < 0.65) {
    // Bottom edge of the About section
    x = minX + Math.random() * spanX
    y = maxY - Math.random() * Math.min(28, spanY * 0.18)
  } else if (zone < 0.85) {
    // Left or right side margins
    x = Math.random() < 0.5 ? minX : maxX
    y = minY + Math.random() * spanY
  } else {
    // Open area in the lower-right profile card
    x = minX + spanX * (0.55 + Math.random() * 0.45)
    y = minY + spanY * (0.65 + Math.random() * 0.35)
  }

  return {
    x: clamp(x, minX, maxX),
    y: clamp(y, minY, maxY),
  }
}

export function InteractivePet() {
  const areaRef = useRef<HTMLDivElement>(null)
  const xMV = useMotionValue(32)
  const yMV = useMotionValue(38)

  const walkControls = useRef<{ x?: AnimationPlaybackControls; y?: AnimationPlaybackControls }>({})
  const walkTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const actionTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastGreetAt = useRef(0)
  const wasDragged = useRef(false)
  const clickIndex = useRef(0)

  const [action, setAction] = useState<PetAction>("idle")
  const [message, setMessage] = useState("hi! click or drag me")
  const [hovered, setHovered] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const [sparkKey, setSparkKey] = useState(0)

  const reducedMotion = useReducedMotion()

  const showMessage = useCallback((text: string, duration = 2400) => {
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current)
    setMessage(text)
    bubbleTimer.current = setTimeout(() => setMessage(""), duration)
  }, [])

  const stopMovement = useCallback(() => {
    walkControls.current.x?.stop()
    walkControls.current.y?.stop()
    walkControls.current = {}
    if (walkTimer.current) {
      clearTimeout(walkTimer.current)
      walkTimer.current = null
    }
  }, [])

  const triggerReaction = useCallback(
    (nextAction: PetAction, text: string, duration = 2000) => {
      stopMovement()
      if (actionTimer.current) clearTimeout(actionTimer.current)
      setInteracting(true)
      setAction(nextAction)
      showMessage(text, duration)
      setSparkKey((k) => k + 1)

      actionTimer.current = setTimeout(() => {
        setInteracting(false)
        setAction("idle")
      }, duration)
    },
    [showMessage, stopMovement]
  )

  // Initial greeting fade-out & cleanup
  useEffect(() => {
    bubbleTimer.current = setTimeout(() => setMessage(""), 3500)
    return () => {
      stopMovement()
      if (actionTimer.current) clearTimeout(actionTimer.current)
      if (bubbleTimer.current) clearTimeout(bubbleTimer.current)
    }
  }, [stopMovement])

  // Position initially at bottom-right of About section & keep clamped on resize
  useEffect(() => {
    const area = areaRef.current
    if (!area) return

    const bounds = getBounds(area)
    xMV.set(clamp(bounds.maxX - 24, bounds.minX, bounds.maxX))
    yMV.set(bounds.maxY)

    const observer = new ResizeObserver(() => {
      const next = getBounds(area)
      xMV.set(clamp(xMV.get(), next.minX, next.maxX))
      yMV.set(clamp(yMV.get(), next.minY, next.maxY))
    })
    observer.observe(area)
    return () => observer.disconnect()
  }, [xMV, yMV])

  // Autonomous roaming & natural idle behaviors
  useEffect(() => {
    if (reducedMotion || hovered || dragging || interacting) return

    let cancelled = false

    const scheduleNext = (delayMs: number) => {
      if (cancelled) return
      walkTimer.current = setTimeout(step, delayMs)
    }

    const step = () => {
      if (cancelled) return
      const bounds = getBounds(areaRef.current)
      const roll = Math.random()

      if (roll < 0.58) {
        const target = pickWaypoint(bounds)
        const curX = xMV.get()
        const curY = yMV.get()
        const dist = Math.hypot(target.x - curX, target.y - curY)

        if (dist < 24) {
          scheduleNext(900)
          return
        }

        const duration = clamp(dist / WALK_SPEED, 0.85, 3.6)
        setAction(target.x >= curX ? "right" : "left")

        let finished = 0
        const onArrive = () => {
          finished += 1
          if (finished < 2 || cancelled) return
          setAction("idle")
          scheduleNext(1400 + Math.random() * 2000)
        }

        walkControls.current = {
          x: animate(xMV, target.x, { duration, ease: "easeInOut", onComplete: onArrive }),
          y: animate(yMV, target.y, { duration, ease: "easeInOut", onComplete: onArrive }),
        }
      } else {
        const thought = pickRandom(IDLE_THOUGHTS)
        setAction(thought.action)
        if (thought.message) showMessage(thought.message, thought.duration)
        scheduleNext(thought.duration + 600)
      }
    }

    scheduleNext(1400)
    return () => {
      cancelled = true
      stopMovement()
    }
  }, [reducedMotion, hovered, dragging, interacting, showMessage, stopMovement, xMV, yMV])

  // Subtle cursor proximity awareness inside the About section
  useEffect(() => {
    if (reducedMotion) return
    const section = areaRef.current?.parentElement
    if (!section) return

    const onMouseMove = (e: MouseEvent) => {
      if (dragging || interacting || hovered) return
      const now = Date.now()
      if (now - lastGreetAt.current < 12000) return

      const rect = section.getBoundingClientRect()
      const mouseX = e.clientX - rect.left
      const mouseY = e.clientY - rect.top
      const petCenterX = xMV.get() + PET_W / 2
      const petCenterY = yMV.get() + PET_H / 2
      const dist = Math.hypot(mouseX - petCenterX, mouseY - petCenterY)

      if (dist < 140) {
        lastGreetAt.current = now
        const waking = action === "sleep"
        triggerReaction(
          waking ? "curious" : "wave",
          waking ? "oh! you're here" : pickRandom(GREETINGS),
          1800
        )
      }
    }

    section.addEventListener("mousemove", onMouseMove, { passive: true })
    return () => section.removeEventListener("mousemove", onMouseMove)
  }, [action, dragging, hovered, interacting, reducedMotion, triggerReaction, xMV, yMV])

  const handleClick = () => {
    if (wasDragged.current) {
      wasDragged.current = false
      return
    }
    const reaction = CLICK_REACTIONS[clickIndex.current % CLICK_REACTIONS.length]
    clickIndex.current += 1
    triggerReaction(reaction.action, pickRandom(reaction.messages), 2000)
  }

  const handleDoubleClick = () => {
    triggerReaction("dance", "crab rave mode!!", 2600)
  }

  return (
    <div ref={areaRef} className="pointer-events-none absolute inset-0 z-20">
      <motion.div
        style={{ x: xMV, y: yMV, width: PET_W, height: PET_H }}
        drag={!reducedMotion}
        dragConstraints={areaRef}
        dragElastic={0.08}
        dragMomentum={false}
        onDragStart={() => {
          wasDragged.current = true
          stopMovement()
          if (actionTimer.current) clearTimeout(actionTimer.current)
          setDragging(true)
          setInteracting(false)
          setAction("jump")
          showMessage("wheee!", 1600)
        }}
        onDragEnd={() => {
          setDragging(false)
          const bounds = getBounds(areaRef.current)
          xMV.set(clamp(xMV.get(), bounds.minX, bounds.maxX))
          yMV.set(clamp(yMV.get(), bounds.minY, bounds.maxY))
          triggerReaction("happy", "nice spot!", 1600)
          setTimeout(() => {
            wasDragged.current = false
          }, 100)
        }}
        className="pointer-events-auto absolute left-0 top-0 select-none"
      >
        {/* Speech bubble */}
        {message && (
          <motion.span
            key={message}
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="pointer-events-none absolute -top-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md border border-foreground/25 bg-background/95 px-2.5 py-0.5 font-mono text-[11px] text-foreground shadow-sm backdrop-blur-sm"
            aria-live="polite"
          >
            {message}
          </motion.span>
        )}

        {/* Click spark feedback */}
        {sparkKey > 0 && !reducedMotion && (
          <motion.span
            key={sparkKey}
            initial={{ opacity: 1, y: 0, scale: 0.8 }}
            animate={{ opacity: 0, y: -22, scale: 1.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-1 font-mono text-xs font-bold text-[#ea580c]"
          >
            +1
          </motion.span>
        )}

        <button
          type="button"
          aria-label="Crab Buddy — click, double-click, or drag to interact"
          onClick={handleClick}
          onDoubleClick={handleDoubleClick}
          onMouseEnter={() => {
            setHovered(true)
            stopMovement()
            if (!interacting && !dragging) setAction("wave")
          }}
          onMouseLeave={() => {
            setHovered(false)
            if (!interacting && !dragging) setAction("idle")
          }}
          onFocus={() => {
            setHovered(true)
            stopMovement()
            if (!interacting) setAction("wave")
          }}
          onBlur={() => {
            setHovered(false)
            if (!interacting) setAction("idle")
          }}
          className="cursor-grab rounded-md active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ea580c]"
        >
          <span aria-hidden="true" className={`pet-sprite pet-sprite--${action}`} />
        </button>
      </motion.div>
    </div>
  )
}
