"use client"

import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { CoursesSection } from "@/components/courses-section"
import { ProcessSection } from "@/components/process-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { FloatingParticles } from "@/components/particles"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Floating particles across the entire page */}
      <FloatingParticles count={25} />

      {/* Navigation */}
      <Navigation />

      {/* Sections */}
      <HeroSection />

      {/* Divider - coral-blue accent in gradient */}
      <div className="relative h-px max-w-md mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-coral/60 to-transparent" />
      </div>

      <AboutSection />

      <div className="relative h-px max-w-md mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-coral/50 to-transparent" />
      </div>

      <CoursesSection />

      <div className="relative h-px max-w-md mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-sharingan/50 to-transparent" />
      </div>

      <ProcessSection />

      <div className="relative h-px max-w-md mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-coral/50 to-transparent" />
      </div>

      <TestimonialsSection />

      <div className="relative h-px max-w-md mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-sharingan/50 to-transparent" />
      </div>

      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  )
}
