import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeatureGrid } from "@/components/feature-grid"
import { ExperienceSection } from "@/components/experience-section"
import { ResumeSection } from "@/components/resume-section"
import { ContactSection } from "@/components/contact-section"
import { GlitchMarquee } from "@/components/glitch-marquee"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen dot-grid-bg">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FeatureGrid />
        <ExperienceSection />
        <ResumeSection />
        <ContactSection />
        <GlitchMarquee />
      </main>
      <Footer />
    </div>
  )
}
