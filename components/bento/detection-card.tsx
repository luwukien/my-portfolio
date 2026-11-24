"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"

export function DetectionCard() {
  const frameRef = useRef<HTMLDivElement>(null)
  const inView = useInView(frameRef, { margin: "-40px" })
  const reducedMotion = useReducedMotion()
  const animateScan = inView && !reducedMotion

  return (
    <div className="flex flex-col h-full min-h-[480px] select-none bg-background text-foreground font-mono">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-3 border-b-2 border-foreground px-4 py-2 text-[10px] tracking-widest uppercase">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#ea580c]" />
          <span className="text-muted-foreground">detection_pipeline.sys</span>
        </div>
        <span className="text-[#ea580c] font-bold">YOLO11s</span>
      </div>

      {/* Main Surveillance Viewport */}
      <div
        ref={frameRef}
        className="flex-1 relative flex flex-col justify-between bg-foreground/5 p-4 overflow-hidden min-h-[260px]"
      >
        {/* Top HUD Strip */}
        <div className="relative z-10 flex items-center justify-between text-[9px] uppercase tracking-wider text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 bg-[#ea580c]" />
            CAM_02 // INFERENCE
          </span>
          <span>640×640 · 2-CLASS</span>
        </div>

        {/* SVG Scene + Bounding Boxes */}
        <div
          aria-hidden="true"
          className="relative my-2 flex-1 flex items-center justify-center border border-foreground/25 bg-background/70 overflow-hidden"
        >
          {/* Corner Brackets */}
          <div className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t-2 border-l-2 border-foreground/60" />
          <div className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t-2 border-r-2 border-foreground/60" />
          <div className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-foreground/60" />
          <div className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-foreground/60" />

          <svg
            viewBox="0 0 360 220"
            className="w-full h-full max-h-[250px]"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <pattern id="detGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  opacity="0.08"
                />
              </pattern>
              <linearGradient id="scanBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ea580c" stopOpacity="0" />
                <stop offset="50%" stopColor="#ea580c" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#ea580c" stopOpacity="0.65" />
              </linearGradient>
            </defs>

            {/* Technical Grid */}
            <rect width="360" height="220" fill="url(#detGrid)" />

            {/* Perspective Corridor / Floor Lines for CCTV Depth */}
            <g stroke="currentColor" strokeWidth="0.75" opacity="0.16" fill="none">
              <line x1="0" y1="158" x2="360" y2="158" />
              <line x1="180" y1="75" x2="10" y2="220" />
              <line x1="180" y1="75" x2="115" y2="220" />
              <line x1="180" y1="75" x2="245" y2="220" />
              <line x1="180" y1="75" x2="350" y2="220" />
              <line x1="40" y1="182" x2="320" y2="182" strokeDasharray="4 4" />
            </g>

            {/* SUBJECT A: Safe / Unarmed Person (Background Left) */}
            <g opacity="0.72">
              {/* Silhouette */}
              <g fill="currentColor" opacity="0.24">
                <circle cx="88" cy="78" r="9" />
                <path d="M76 92 C76 89, 100 89, 100 92 L103 128 L97 128 L95 104 L94 162 L89 162 L88 130 L87 162 L82 162 L81 104 L79 128 L73 128 Z" />
              </g>
              {/* Subtle Pose Skeleton */}
              <g stroke="currentColor" strokeWidth="1" opacity="0.35" fill="none">
                <line x1="88" y1="87" x2="88" y2="124" />
                <line x1="77" y1="97" x2="99" y2="97" />
                <line x1="88" y1="124" x2="84" y2="160" />
                <line x1="88" y1="124" x2="92" y2="160" />
              </g>
              {/* Safe Bounding Box */}
              <rect
                x="66"
                y="63"
                width="44"
                height="106"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="3 2"
                opacity="0.45"
              />
              <rect x="66" y="51" width="60" height="12" fill="currentColor" opacity="0.75" />
              <text
                x="69"
                y="59.5"
                fill="hsl(var(--background))"
                fontSize="7"
                fontWeight="700"
                letterSpacing="0.06em"
              >
                SAFE · 0.94
              </text>
            </g>

            {/* SUBJECT B: Potentially Dangerous Person (Foreground Center-Right) */}
            <motion.g
              animate={animateScan ? { x: [0, 8, 0] } : { x: 0 }}
              transition={
                animateScan
                  ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0 }
              }
            >
              {/* Person Silhouette in Action Stance */}
              <g fill="currentColor" opacity="0.82">
                {/* Head */}
                <circle cx="194" cy="60" r="11" />
                {/* Torso + Coat/Shoulders */}
                <path d="M178 76 C178 73, 210 73, 212 78 L216 122 L205 122 L203 94 L205 132 L214 178 L204 178 L195 138 L186 178 L176 178 L183 130 L184 94 L173 116 L166 112 Z" />
                {/* Extended Arm holding Object */}
                <path d="M207 79 L236 93 L233 100 L204 88 Z" />
              </g>

              {/* Held Object Silhouette (Sidearm / Blade Profile) */}
              <g fill="#ea580c">
                <path d="M234 91 L252 91 L252 96 L241 96 L239 104 L233 103 Z" />
              </g>

              {/* Outer Person Bounding Box */}
              <rect
                x="160"
                y="43"
                width="102"
                height="142"
                fill="#ea580c"
                fillOpacity="0.05"
                stroke="#ea580c"
                strokeWidth="1.75"
              />
              {/* Corner Accents on Outer Box */}
              <path
                d="M160 53 L160 43 L170 43 M252 43 L262 43 L262 53 M160 175 L160 185 L170 185 M252 185 L262 185 L262 175"
                fill="none"
                stroke="#ea580c"
                strokeWidth="2.5"
              />

              {/* Outer Class Label */}
              <rect x="160" y="29" width="94" height="14" fill="#ea580c" />
              <text
                x="165"
                y="39"
                fill="#ffffff"
                fontSize="7.5"
                fontWeight="700"
                letterSpacing="0.06em"
              >
                DANGEROUS · 0.96
              </text>

              {/* Inner Sub-Detection Box (Weapon / Threat Region) */}
              <motion.g
                animate={
                  animateScan
                    ? { opacity: [0.85, 1, 0.85] }
                    : { opacity: 1 }
                }
                transition={
                  animateScan
                    ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0 }
                }
              >
                <rect
                  x="227"
                  y="83"
                  width="32"
                  height="27"
                  fill="#ea580c"
                  fillOpacity="0.14"
                  stroke="#ea580c"
                  strokeWidth="1.25"
                  strokeDasharray="3 2"
                />
                {/* Targeting Crosshair */}
                <circle cx="243" cy="96.5" r="2" fill="#ea580c" />
                {/* Callout Line + Weapon Tag */}
                <polyline
                  points="259,96 276,96 284,84"
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth="1"
                />
                <rect x="278" y="69" width="72" height="14" fill="currentColor" />
                <text
                  x="282"
                  y="78.5"
                  fill="#ff8b4a"
                  fontSize="7"
                  fontWeight="700"
                  letterSpacing="0.05em"
                >
                  WEAPON · 0.91
                </text>
              </motion.g>
            </motion.g>

            {/* Horizontal Inference Scan Beam (Compositor-only transform) */}
            <motion.g
              animate={
                animateScan
                  ? { y: [0, 170, 0], opacity: [0.35, 0.9, 0.35] }
                  : { y: 95, opacity: 0.45 }
              }
              transition={
                animateScan
                  ? { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0 }
              }
            >
              <rect x="0" y="10" width="360" height="18" fill="url(#scanBeam)" />
              <line x1="0" y1="28" x2="360" y2="28" stroke="#ea580c" strokeWidth="1" />
            </motion.g>
          </svg>
        </div>

        {/* Bottom Telemetry & Metric Bar */}
        <div className="relative z-10 flex items-end justify-between gap-3 pt-1">
          <div className="flex flex-col gap-1 text-[9px] uppercase tracking-wider text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-3 bg-[#ea580c]" />
              <span>CLASS_01: DANGEROUS</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-3 bg-foreground/40" />
              <span>CLASS_02: SAFE_PERSON</span>
            </div>
          </div>

          <div className="border border-foreground/30 bg-background px-2.5 py-1.5 text-right">
            <p className="text-lg font-bold leading-none text-foreground">93.3%</p>
            <p className="mt-1 text-[8px] uppercase tracking-wider text-muted-foreground">
              test mAP@0.5
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Footer Title */}
      <div className="min-h-[70px] border-t-2 border-foreground pl-4 pr-36 py-3 flex items-center text-[10px] uppercase tracking-wider text-muted-foreground">
        Potentially Dangerous Person Detection
      </div>
    </div>
  )
}
