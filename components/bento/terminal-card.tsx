"use client"

import { useEffect, useState } from "react"

const LOG_LINES = [
  "> python query_rag.py --query 'iphone 15 pro max price'",
  "INFO: Initializing CellphoneS RAG Pipeline...",
  "DB: Connecting to ChromaDB vector store...",
  "EMBEDDING: Generating query embeddings...",
  "RETRIEVER: Searching database for context...",
  "RETRIEVER: Found 3 relevant document chunks:",
  "  - Doc 89: iPhone 15 Pro Max 256GB - 29.990.000đ",
  "  - Doc 45: Smember discount: -1.000.000đ",
  "GENERATOR: Feeding contexts to Groq API...",
  "GROQ: Initiating inference (Llama-3-8b-8192)...",
  "> CellphoneS currently offers the iPhone 15 Pro Max 256GB for 29,990,000 VND. Smembers get an extra 1,000,000 VND discount.",
  "STATUS: Query resolved via Groq (latency: 0.25s)",
  "> --------------------------------------------------",
]

export function TerminalCard() {
  const [lines, setLines] = useState<string[]>([])
  const [currentLine, setCurrentLine] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLine((prev) => {
        const next = prev + 1
        if (next >= LOG_LINES.length) {
          setLines([])
          return 0
        }
        setLines((l) => [...l.slice(-8), LOG_LINES[next]])
        return next
      })
    }, 600)

    // Add first line
    setLines([LOG_LINES[0]])

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 border-b-2 border-foreground px-4 py-2">
        <span className="h-2 w-2 bg-[#ea580c]" />
        <span className="h-2 w-2 bg-foreground" />
        <span className="h-2 w-2 border border-foreground" />
        <span className="ml-auto text-[10px] tracking-widest text-muted-foreground uppercase">
          terminal.sys
        </span>
      </div>
      <div className="flex-1 bg-foreground p-4 overflow-hidden">
        <div className="flex flex-col gap-1">
          {lines.map((line, i) => (
            <span
              key={`${currentLine}-${i}`}
              className="text-xs text-background font-mono block"
              style={{ opacity: i === lines.length - 1 ? 1 : 0.6 }}
            >
              {line}
            </span>
          ))}
          <span className="text-xs text-[#ea580c] font-mono animate-blink">{"_"}</span>
        </div>
      </div>
    </div>
  )
}
