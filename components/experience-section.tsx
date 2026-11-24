"use client"

import { motion } from "framer-motion"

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
          <span className="text-[10px] tracking-wider uppercase text-muted-foreground">experience / 01</span>
        </div>
        <div className="px-6 py-8 lg:px-10 lg:py-10">
          <h3 className="text-lg lg:text-xl font-bold">Tinasoft Vietnam JSC</h3>
          <div className="relative mt-5 ml-1 border-l border-foreground/40 pl-6 sm:pl-8 pb-1">
            <div className="relative before:absolute before:top-2 before:-left-6 sm:before:-left-8 before:w-4 sm:before:w-6 before:border-t before:border-foreground/40">
              <span className="absolute top-1.5 -left-[29px] sm:-left-[37px] h-2 w-2 bg-[#ea580c]" />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <p className="font-bold text-sm">AI Engineering Intern</p>
                <p className="text-xs text-muted-foreground">May - Aug 2026</p>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">Built a Vietnamese e-commerce RAG chatbot with hybrid retrieval and reranking, achieving 94.44% Hit Rate@3 on a golden dataset.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
