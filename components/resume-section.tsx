"use client"

import { motion } from "framer-motion"
import { Download, FileText, ArrowRight, ExternalLink } from "lucide-react"

const ease = [0.22, 1, 0.36, 1] as const

const RESUME_HREF = "/resume/Chi-Kien-Luu-Resume.pdf"
const RESUME_WEB_URL = "https://www.luwukien.tech/resume.html"
const RESUME_FILENAME = "Chi-Kien-Luu-Resume.pdf"

function BlinkDot() {
  return <span className="inline-block h-2 w-2 bg-[#ea580c] animate-blink" />
}

export function ResumeSection() {
  return (
    <section id="resume" className="w-full px-6 py-20 lg:px-12">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease }}
        className="flex items-center gap-4 mb-8"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">
          {"// SECTION: RESUME"}
        </span>
        <div className="flex-1 border-t border-border" />
        <BlinkDot />
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-mono">
          003
        </span>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-2 border-foreground">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease }}
          className="p-8 lg:p-10 border-b-2 lg:border-b-0 lg:border-r-2 border-foreground bg-background flex flex-col justify-between gap-8"
        >
          <div>
            <h2 className="text-3xl font-mono font-bold tracking-tight text-foreground uppercase">
              Curriculum Vitae
            </h2>
            <p className="text-xs font-mono text-muted-foreground leading-relaxed mt-3 max-w-md">
              AI Engineering CV covering my Tinasoft RAG experience,
              computer vision projects, and technical skills.
            </p>
          </div>

          <div className="flex flex-col gap-3 font-mono text-xs">
            {[
              { key: "FILE", value: RESUME_FILENAME },
              { key: "FORMAT", value: "PDF" },
              { key: "UPDATED", value: "NOV 2026" },
            ].map((row) => (
              <div
                key={row.key}
                className="flex items-baseline justify-between gap-4 border-b border-border pb-2"
              >
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                  {row.key}
                </span>
                <span className="text-foreground truncate">{row.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.1, ease }}
          className="p-8 lg:p-10 bg-foreground text-background flex flex-col justify-between gap-8"
        >
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 bg-[#ea580c] flex items-center justify-center shrink-0">
              <FileText size={22} strokeWidth={1.5} className="text-background" />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-background/60 font-mono">
                Document Ready
              </p>
              <p className="text-sm font-mono font-bold uppercase tracking-wide mt-1">
                Chi Kien Luu — Resume
              </p>
              <p className="text-xs font-mono text-background/70 mt-2 leading-relaxed max-w-sm">
                AI Engineer &amp; Forward Deployed Engineer
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
            <motion.a
              href={RESUME_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-0 text-xs font-mono tracking-wider uppercase bg-background text-foreground w-full sm:w-auto self-start"
            >
              <span className="flex items-center justify-center w-10 h-10 bg-[#ea580c]">
                <ExternalLink size={16} strokeWidth={2} className="text-background" />
              </span>
              <span className="px-6 py-2.5 flex items-center gap-2">
                View Online
                <ArrowRight
                  size={14}
                  strokeWidth={2}
                  className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                />
              </span>
            </motion.a>

            <motion.a
              href={RESUME_HREF}
              download={RESUME_FILENAME}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-0 text-xs font-mono tracking-wider uppercase bg-background text-foreground w-full sm:w-auto self-start"
            >
              <span className="flex items-center justify-center w-10 h-10 bg-[#ea580c]">
                <Download size={16} strokeWidth={2} className="text-background" />
              </span>
              <span className="px-6 py-2.5 flex items-center gap-2">
                Download Resume
                <ArrowRight
                  size={14}
                  strokeWidth={2}
                  className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                />
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
