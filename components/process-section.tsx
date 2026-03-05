"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Swords, BookOpen, Scissors, Award } from "lucide-react"

const springSmooth = { type: "spring" as const, stiffness: 100, damping: 25 }

const steps = [
  {
    number: "01",
    title: "Awaken",
    subtitle: "Initial Consultation",
    description:
      "We assess your current level, discuss your goals, and create a personalized training blueprint. Every ninja needs a plan.",
    icon: BookOpen,
    color: "var(--chidori-blue)",
  },
  {
    number: "02",
    title: "Train",
    subtitle: "Hands-On Learning",
    description:
      "Dive deep into techniques with real clients under Samir's direct supervision. Learn by doing, not just watching.",
    icon: Swords,
    color: "var(--sharingan-red)",
  },
  {
    number: "03",
    title: "Evolve",
    subtitle: "Skill Refinement",
    description:
      "Push past your limits. Master advanced techniques, develop your signature style, and build unshakeable confidence.",
    icon: Scissors,
    color: "var(--coral-blue)",
  },
  {
    number: "04",
    title: "Ascend",
    subtitle: "Graduation & Beyond",
    description:
      "Graduate with a portfolio, certification, and the skills to dominate any chair. Your journey as a master begins here.",
    icon: Award,
    color: "var(--sharingan-glow)",
  },
]

export function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="process" className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div ref={ref} className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={springSmooth}
          className="text-center mb-12 sm:mb-16 md:mb-24"
        >
          <span className="font-[var(--font-orbitron)] text-xs tracking-[0.5em] text-coral uppercase block mb-4">
            The Journey
          </span>
          <h2 className="font-[var(--font-bebas)] text-5xl md:text-7xl lg:text-8xl tracking-wider text-foreground text-balance">
            How You{" "}
            <span
              className="text-sharingan"
              style={{ textShadow: "0 0 30px var(--sharingan-red)" }}
            >
              Level Up
            </span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line - coral-blue in gradient */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-chidori via-coral to-sharingan opacity-30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ ...springSmooth, delay: i * 0.15 }}
              className={`relative flex items-start gap-6 md:gap-12 mb-16 last:mb-0 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.3 }}
                  className="w-3 h-3 rounded-full"
                  style={{
                    background: step.color,
                    boxShadow: `0 0 15px ${step.color}, 0 0 30px ${step.color}50`,
                  }}
                />
              </div>

              {/* Content */}
              <div
                className={`ml-14 md:ml-0 md:w-1/2 ${
                  i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"
                }`}
              >
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    boxShadow: `0 0 30px ${step.color}15`,
                  }}
                  whileTap={{ scale: 0.99 }}
                  className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-5 sm:p-6 md:p-8 group touch-manipulation"
                >
                  {/* Number & Icon */}
                  <div
                    className={`flex items-center gap-4 mb-4 ${
                      i % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <span
                      className="font-[var(--font-bebas)] text-6xl tracking-wider opacity-20"
                      style={{ color: step.color }}
                    >
                      {step.number}
                    </span>
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{
                        background: `${step.color}15`,
                        border: `1px solid ${step.color}30`,
                      }}
                    >
                      <step.icon size={20} style={{ color: step.color }} />
                    </motion.div>
                  </div>

                  <h3 className="font-[var(--font-bebas)] text-3xl md:text-4xl tracking-wider text-foreground mb-1">
                    {step.title}
                  </h3>
                  <p
                    className="font-[var(--font-orbitron)] text-[10px] tracking-widest uppercase mb-3"
                    style={{ color: step.color }}
                  >
                    {step.subtitle}
                  </p>
                  <p className="font-[var(--font-inter)] text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
