"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"

const PIPELINE_STAGES = [
  { id: "HYBRID", sub: "Vector + BM25" },
  { id: "RRF", sub: "Rank Fusion" },
  { id: "PHORANKER", sub: "Reranking" },
  { id: "GROQ LLM", sub: "0.25s Gen" },
] as const

export function TerminalCard() {
  const containerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(containerRef, { margin: "-40px" })
  const reducedMotion = useReducedMotion()
  const [activeStage, setActiveStage] = useState(3)

  useEffect(() => {
    if (!inView || reducedMotion) {
      setActiveStage(3)
      return
    }
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % PIPELINE_STAGES.length)
    }, 1600)
    return () => clearInterval(timer)
  }, [inView, reducedMotion])

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-full min-h-[480px] select-none bg-background text-foreground font-mono"
    >
      {/* Top Browser / App Bar */}
      <div className="flex items-center justify-between gap-2 border-b-2 border-foreground px-4 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 bg-[#ea580c]" />
          <span className="h-2 w-2 bg-foreground" />
          <span className="h-2 w-2 border border-foreground" />
        </div>
        <div className="hidden sm:flex items-center gap-1.5 border border-foreground/25 bg-foreground/5 px-2.5 py-0.5 text-[9px] tracking-wider text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c]" />
          <span>cellphones-rag.web</span>
        </div>
        <span className="text-[10px] tracking-widest text-[#ea580c] font-bold uppercase">
          LIVE_WEB
        </span>
      </div>

      {/* Main Web Chat & RAG Pipeline Preview */}
      <div className="relative flex-1 flex flex-col justify-between gap-4 bg-foreground/5 p-4 sm:p-5 overflow-hidden">
        {/* Subtle Dot Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* Deployed Chat Window Mockup */}
        <div className="relative z-10 flex flex-col gap-3 border border-foreground/30 bg-background p-3.5 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.08)]">
          {/* Chat Window Sub-header */}
          <div className="flex items-center justify-between border-b border-foreground/15 pb-2 text-[9px] uppercase tracking-wider text-muted-foreground">
            <span>SESSION // CELLPHONES_ASSISTANT</span>
            <span className="text-foreground font-bold">VI-VN</span>
          </div>

          {/* User Query Bubble */}
          <div className="flex justify-end">
            <div className="max-w-[85%] border border-foreground bg-foreground px-3 py-2 text-[11px] leading-snug text-background">
              <span className="block text-[8px] uppercase tracking-wider text-[#ff8b4a] mb-0.5">
                USER_QUERY
              </span>
              iPhone 15 Pro Max 256GB giá bao nhiêu?
            </div>
          </div>

          {/* Assistant Response + Citations */}
          <div className="flex justify-start">
            <div className="w-full border border-foreground/30 bg-foreground/[0.03] px-3 py-2.5 text-[11px] leading-relaxed">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] font-bold uppercase tracking-wider text-[#ea580c]">
                  RAG_BOT · GROQ_LLAMA3
                </span>
                <span className="text-[8px] text-muted-foreground">FAITHFULNESS: 0.96</span>
              </div>
              <p className="text-foreground">
                iPhone 15 Pro Max 256GB hiện có giá{" "}
                <span className="font-bold text-[#ea580c]">29.990.000đ</span>. Thành viên
                Smember được giảm thêm <span className="font-bold">1.000.000đ</span>.
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="border border-foreground/25 bg-background px-1.5 py-0.5 text-[8px] uppercase tracking-wider text-muted-foreground">
                  [DOC_89 · 0.94]
                </span>
                <span className="border border-foreground/25 bg-background px-1.5 py-0.5 text-[8px] uppercase tracking-wider text-muted-foreground">
                  [DOC_45 · 0.89]
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RAG Pipeline Flow Visualizer */}
        <div className="relative z-10 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[9px] uppercase tracking-wider text-muted-foreground">
            <span>RETRIEVAL_PIPELINE</span>
            <span>TOP-3 CHUNKS · 0.25s</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PIPELINE_STAGES.map((stage, idx) => {
              const isActive = idx === activeStage
              return (
                <motion.div
                  key={stage.id}
                  animate={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: isActive ? 1 : 0.65, y: isActive ? -2 : 0 }
                  }
                  transition={{ duration: 0.25 }}
                  className={`border px-2 py-1.5 bg-background transition-colors ${
                    isActive
                      ? "border-[#ea580c]"
                      : "border-foreground/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[8px] font-bold tracking-wider text-foreground">
                      {stage.id}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 ${
                        isActive ? "bg-[#ea580c]" : "bg-foreground/25"
                      }`}
                    />
                  </div>
                  <p className="mt-0.5 text-[8px] text-muted-foreground truncate">
                    {stage.sub}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom Footer Title */}
      <div className="min-h-[70px] border-t-2 border-foreground pl-4 pr-36 py-3 flex items-center text-[10px] uppercase tracking-wider text-muted-foreground">
        CellphoneS Vietnamese RAG Chatbot
      </div>
    </div>
  )
}
