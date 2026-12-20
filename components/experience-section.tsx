"use client"

import { motion } from "framer-motion"

const EXPERIENCES = [
  {
    company: "EGP",
    role: "AI Engineer",
    period: "Present",
    description:
      "Building an AI assistant with MCP (Model Context Protocol) tool integration for Teammate+. Built the proof of concept: a hybrid-search question-answering assistant combining BM25 and vector retrieval.",
  },
  {
    company: "Tinasoft Vietnam JSC",
    role: "AI Engineering Intern",
    period: "May - Aug 2026",
    description:
      "Built an e-commerce RAG assistant with source citations, hybrid retrieval, and reranking — surfacing the correct source in the top 3 results for 94.44% of evaluation questions.",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="w-full px-6 py-20 lg:px-12">
      <div className="flex items-center gap-4 mb-8">
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">{"// SECTION: WORK_EXPERIENCE"}</span>
        <div className="flex-1 border-t border-border" />
        <span className="inline-block h-2 w-2 bg-[#ea580c] animate-blink" />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5 }} className="border-2 border-foreground font-mono">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-foreground px-6 py-4 lg:px-8">
          <h2 className="text-xl lg:text-2xl font-bold uppercase">Work experience</h2>
          <span className="text-[10px] tracking-wider uppercase text-muted-foreground">experience / 0{EXPERIENCES.length}</span>
        </div>
        <div className="divide-y-2 divide-foreground">
          {EXPERIENCES.map((exp) => (
            <div key={exp.company} className="px-6 py-8 lg:px-10 lg:py-10">
              <h3 className="text-lg lg:text-xl font-bold">{exp.company}</h3>
              <div className="relative mt-5 ml-1 border-l border-foreground/40 pl-6 sm:pl-8 pb-1">
                <div className="relative before:absolute before:top-2 before:-left-6 sm:before:-left-8 before:w-4 sm:before:w-6 before:border-t before:border-foreground/40">
                  <span className="absolute top-1.5 -left-[29px] sm:-left-[37px] h-2 w-2 bg-[#ea580c]" />
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <p className="font-bold text-sm">{exp.role}</p>
                    <p className="text-xs text-muted-foreground">{exp.period}</p>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">{exp.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
