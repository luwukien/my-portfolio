"use client"

import { useState, type ReactNode } from "react"
import { TerminalCard } from "@/components/bento/terminal-card"
import { DetectionCard } from "@/components/bento/detection-card"
import { FaceScannerCard } from "@/components/bento/face-scanner-card"
import { motion } from "framer-motion"
import { ArrowRight, X } from "lucide-react"

const ease = [0.22, 1, 0.36, 1] as const

interface ProjectCardProps {
  index: number
  title: string
  description: string
  techStack: string[]
  link: string
  demo?: string
  children: ReactNode
}

function ProjectCard({ index, title, description, techStack, link, demo, children }: ProjectCardProps) {
  const [open, setOpen] = useState(false)
  const detailsId = `project-details-${index}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease }}
      className="relative min-h-[480px] group overflow-hidden border-b-2 border-foreground md:odd:border-r-2 last:border-b-0 md:last:border-b-0"
    >
      {children}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls={detailsId}
        aria-label={`View details for ${title}`}
        className="absolute inset-0 z-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#ea580c]"
      >
      </button>
      <div
        id={detailsId}
        className={`absolute inset-0 z-20 bg-foreground text-background p-6 flex flex-col justify-between gap-5 font-mono transition-opacity duration-300 overflow-y-auto ${open ? "visible opacity-100" : "invisible opacity-0 md:group-hover:visible md:group-hover:opacity-100 md:group-focus-within:visible md:group-focus-within:opacity-100"}`}
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3 border-b border-background/20 pb-2">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#ff8b4a]">{title}</h3>
            <button type="button" onClick={(event) => { setOpen(false); event.currentTarget.blur() }} aria-label="Close project details" className="shrink-0 p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ea580c]">
              <X size={16} />
            </button>
          </div>
          <p className="text-xs leading-relaxed opacity-90">{description}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {techStack.map((tech) => <span key={tech} className="border border-background/30 px-2 py-0.5 text-[9px] uppercase tracking-wider bg-background/5">{tech}</span>)}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <a href={link} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 border border-background/20 hover:border-background px-3 py-3 text-xs tracking-wider uppercase font-bold bg-[#ea580c] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background">
            View Source Code <ArrowRight size={12} />
          </a>
          {demo && <a href={demo} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 border border-background/50 hover:border-background px-3 py-3 text-xs tracking-wider uppercase font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background">View Demo <ArrowRight size={12} /></a>}
        </div>
      </div>
    </motion.article>
  )
}

export function FeatureGrid() {
  return (
    <section id="projects" className="w-full px-6 py-20 lg:px-12">
      <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, ease }} className="flex items-center gap-4 mb-8">
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{"// SECTION: PROJECTS"}</span>
        <div className="flex-1 border-t border-border" />
        <span className="inline-block h-2 w-2 bg-[#ea580c] animate-blink" />
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">002</span>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 border-2 border-foreground w-full">
        <ProjectCard index={1} title="PROJECT_01 // RAG_CHATBOT" description="End-to-end Vietnamese RAG chatbot for CellphoneS with hybrid retrieval (Vector + BM25), RRF fusion, PhoRanker reranking, and automated retrieval and faithfulness evaluation." techStack={["Python", "Playwright", "ChromaDB", "BM25 Search", "PhoRanker", "Groq LLM"]} link="https://github.com/luwukien/chat-bot-rag-cellphoneS">
          <TerminalCard />
        </ProjectCard>
        <ProjectCard index={2} title="PROJECT_02 // POTENTIALLY DANGEROUS PERSON DETECTION" description="A two-class detection system for people visibly carrying guns or knives. Fine-tuned and compared YOLO11 models, selecting YOLO11s for image and video inference with 93.3% mAP@0.5 on the test set." techStack={["Python", "YOLO11", "Roboflow", "OpenCV", "Gradio", "Hugging Face Spaces"]} link="https://github.com/luwukien/dangerous-person-detection" demo="https://huggingface.co/spaces/luwukien/dangerous-person-detetion">
          <DetectionCard />
        </ProjectCard>
        <ProjectCard index={3} title="PROJECT_03 // FACE_GYM" description="Real-time face recognition gym check-in system featuring a multithreaded webcam stream, 128D face encodings, and a preprocessing pipeline with perceptual hash deduplication and Laplace blur check." techStack={["Python", "OpenCV", "dlib / face_rec", "Multithreading", "Pandas", "ImageHash"]} link="https://github.com/luwukien/face-recognition-gym">
          <FaceScannerCard />
        </ProjectCard>
      </div>
    </section>
  )
}

