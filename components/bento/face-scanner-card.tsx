"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface Point {
  x: number
  y: number
}

const LANDMARKS: Record<string, Point> = {
  templeL: { x: 100, y: 70 },
  templeR: { x: 220, y: 70 },
  cheekL: { x: 80, y: 120 },
  cheekR: { x: 240, y: 120 },
  jawL: { x: 110, y: 180 },
  jawR: { x: 210, y: 180 },
  chin: { x: 160, y: 205 },
  eyebrowL1: { x: 115, y: 88 },
  eyebrowL2: { x: 140, y: 88 },
  eyebrowR1: { x: 180, y: 88 },
  eyebrowR2: { x: 205, y: 88 },
  eyeL: { x: 128, y: 102 },
  eyeR: { x: 192, y: 102 },
  noseBridge: { x: 160, y: 100 },
  noseTip: { x: 160, y: 135 },
  mouthL: { x: 135, y: 165 },
  mouthR: { x: 185, y: 165 },
  mouthTop: { x: 160, y: 158 },
  mouthBottom: { x: 160, y: 172 },
}

const CONNECTIONS: [keyof typeof LANDMARKS, keyof typeof LANDMARKS][] = [
  ["templeL", "eyebrowL1"],
  ["eyebrowL1", "eyebrowL2"],
  ["eyebrowL2", "noseBridge"],
  ["templeR", "eyebrowR2"],
  ["eyebrowR2", "eyebrowR1"],
  ["eyebrowR1", "noseBridge"],
  
  ["eyebrowL1", "eyeL"],
  ["eyebrowL2", "eyeL"],
  ["eyebrowR1", "eyeR"],
  ["eyebrowR2", "eyeR"],
  
  ["eyeL", "noseBridge"],
  ["eyeR", "noseBridge"],
  ["noseBridge", "noseTip"],
  
  ["cheekL", "eyeL"],
  ["cheekR", "eyeR"],
  
  ["noseTip", "mouthTop"],
  ["mouthL", "mouthTop"],
  ["mouthR", "mouthTop"],
  ["mouthL", "mouthBottom"],
  ["mouthR", "mouthBottom"],
  
  ["cheekL", "mouthL"],
  ["cheekR", "mouthR"],
  
  ["cheekL", "templeL"],
  ["cheekR", "templeR"],
  ["cheekL", "jawL"],
  ["cheekR", "jawR"],
  ["jawL", "chin"],
  ["jawR", "chin"],
  ["mouthBottom", "chin"],
]

export function FaceScannerCard() {
  const [matchStatus, setMatchStatus] = useState<"SCANNING" | "IDENTIFIED">("SCANNING")
  const [scanProgress, setScanProgress] = useState(0)

  useEffect(() => {
    const statusInterval = setInterval(() => {
      setMatchStatus((prev) => (prev === "SCANNING" ? "IDENTIFIED" : "SCANNING"))
    }, 4500)

    const progressInterval = setInterval(() => {
      setScanProgress((p) => {
        if (p >= 100) return 0
        return p + 2
      })
    }, 80)

    return () => {
      clearInterval(statusInterval)
      clearInterval(progressInterval)
    }
  }, [])

  return (
    <div className="flex flex-col h-full select-none bg-background text-foreground font-mono">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b-2 border-foreground px-4 py-2 bg-background">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${matchStatus === "IDENTIFIED" ? "bg-[#ea580c]" : "bg-muted-foreground/40"} animate-pulse`} />
          <span className="text-[10px] tracking-widest text-muted-foreground uppercase">
            face_rec_cam_01.sys
          </span>
        </div>
        <span className="text-[10px] tracking-widest text-[#ea580c] font-bold">
          {matchStatus}
        </span>
      </div>

      {/* Main Scanner Visual Area */}
      <div className="flex-1 relative bg-foreground/5 p-4 overflow-hidden flex items-center justify-center min-h-[220px]">
        {/* Outer Camera HUD Overlays */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-foreground opacity-60" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-foreground opacity-60" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-foreground opacity-60" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-foreground opacity-60" />

        {/* Scan Telemetry Overlay - Top Right */}
        <div className="absolute top-3 right-5 text-[8px] text-muted-foreground text-right hidden sm:block">
          <div>FPS: 30.0</div>
          <div>RES: 1080P</div>
          <div>MODEL: INSIGHTFACE</div>
        </div>

        {/* Scan Telemetry Overlay - Bottom Left */}
        <div className="absolute bottom-3 left-5 text-[9px] text-muted-foreground">
          {matchStatus === "SCANNING" ? (
            <div className="flex flex-col gap-0.5">
              <div className="text-muted-foreground animate-pulse">SEARCHING DATABASE...</div>
              <div>COMPARE_VAL: {(60 + scanProgress * 0.35).toFixed(2)}%</div>
            </div>
          ) : (
            <div className="flex flex-col gap-0.5 text-[#ea580c] font-bold">
              <div>MATCH FOUND: luwukien</div>
              <div>ID: HE204365</div>
              <div>AUTH: ACCESS_GRANTED</div>
            </div>
          )}
        </div>

        {/* SVG Face Mesh Visual */}
        <svg viewBox="0 0 320 240" className="w-full max-w-[280px] h-auto aspect-[4/3]">
          {/* Grid Background lines */}
          <defs>
            <pattern id="cardGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cardGrid)" />

          {/* Connection Lines (Wireframe Mesh) */}
          <g>
            {CONNECTIONS.map(([fromKey, toKey], index) => {
              const from = LANDMARKS[fromKey]
              const to = LANDMARKS[toKey]
              return (
                <motion.line
                  key={`line-${index}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={matchStatus === "IDENTIFIED" ? "#ea580c" : "hsl(var(--foreground))"}
                  strokeWidth={matchStatus === "IDENTIFIED" ? 1.2 : 0.8}
                  opacity={matchStatus === "IDENTIFIED" ? 0.7 : 0.3}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              )
            })}
          </g>

          {/* Facial Landmark Nodes */}
          <g>
            {Object.entries(LANDMARKS).map(([key, pt]) => (
              <motion.circle
                key={`node-${key}`}
                cx={pt.x}
                cy={pt.y}
                r={matchStatus === "IDENTIFIED" ? 3 : 2}
                fill={matchStatus === "IDENTIFIED" ? "#ea580c" : "hsl(var(--foreground))"}
                animate={
                  matchStatus === "IDENTIFIED"
                    ? { scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }
                    : { scale: 1, opacity: 0.6 }
                }
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  delay: (pt.x + pt.y) * 0.003,
                }}
              />
            ))}
          </g>

          {/* Scanning Line overlay */}
          <motion.line
            x1="20"
            x2="300"
            y1="0"
            y2="0"
            stroke="#ea580c"
            strokeWidth="1.5"
            opacity={0.8}
            animate={{ y: [40, 200, 40] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>
    </div>
  )
}
