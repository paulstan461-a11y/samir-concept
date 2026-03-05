"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Flame, Target, Zap, Eye } from "lucide-react"
import { SharinganEye } from "./sharingan-eye"

// Spring config for premium staggered animations
const springSmooth = { type: "spring" as const, stiffness: 100, damping: 25 }

const traits = [
  {
    icon: Eye,
    title: "Vision",
    description: "See beyond the ordinary. Train your eye to read faces, textures, and create perfect symmetry.",
    color: "var(--sharingan-red)",
  },
  {
    icon: Flame,
    title: "Passion",
    description: "Every cut fueled by pure energy. Feel the fire of a craft mastered through relentless dedication.",
    color: "var(--sharingan-glow)",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Surgical accuracy with every blade stroke. No margin for error, only perfection.",
    color: "var(--chidori-blue)",
  },
  {
    icon: Zap,
    title: "Power",
    description: "Unleash a technique so refined, it speaks louder than words. Your hands become weapons of art.",
    color: "var(--coral-blue)",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 opacity-5">
        <SharinganEye size={300} />
      </div>

      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={springSmooth}
          className="text-center mb-12 sm:mb-16 md:mb-24"
        >
          <span className="font-[var(--font-orbitron)] text-xs tracking-[0.5em] text-coral uppercase block mb-4">
            The Path
          </span>
          <h2 className="font-[var(--font-bebas)] text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-wider text-foreground text-balance">
            More Than a{" "}
            <motion.span
              className="text-chidori"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ ...springSmooth, delay: 0.2 }}
              style={{ textShadow: "0 0 30px var(--chidori-blue), 0 0 15px var(--coral-blue)" }}
            >
              Barber
            </motion.span>
          </h2>
          <p className="font-[var(--font-inter)] text-muted-foreground max-w-2xl mx-auto mt-6 text-sm md:text-base leading-relaxed">
            Samir doesn{"'"}t just teach you how to cut hair. He transforms you into an
            artist who commands the chair. With years of experience and a style that
            breaks every mold, Samir Concept Academy is where legends are forged.
          </p>
        </motion.div>

        {/* Traits Grid - mobile-first, touch-friendly cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {traits.map((trait, i) => (
            <motion.div
              key={trait.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ ...springSmooth, delay: i * 0.12 }}
              whileHover={{
                scale: 1.02,
                borderColor: trait.color,
                boxShadow: `0 0 30px ${trait.color}20`,
              }}
              whileTap={{ scale: 0.99 }}
              className="relative group bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-5 sm:p-6 md:p-8 cursor-default transition-all min-h-[140px] touch-manipulation"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: `${trait.color}15`,
                  border: `1px solid ${trait.color}30`,
                }}
              >
                <trait.icon size={24} style={{ color: trait.color }} />
              </motion.div>

              {/* Content */}
              <h3 className="font-[var(--font-bebas)] text-2xl md:text-3xl tracking-wider text-foreground mb-2">
                {trait.title}
              </h3>
              <p className="font-[var(--font-inter)] text-sm text-muted-foreground leading-relaxed">
                {trait.description}
              </p>

              {/* Hover glow effect */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${trait.color}08 0%, transparent 70%)`,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Manga-style quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 md:mt-24 text-center relative"
        >
          <div className="inline-block relative">
            <div className="absolute -inset-4 md:-inset-8 border-2 border-sharingan/30 rounded-lg -skew-x-2" />
            <div className="absolute -inset-2 md:-inset-6 border border-coral/30 rounded-lg skew-x-1" />
            <blockquote className="relative font-[var(--font-bebas)] text-3xl md:text-5xl lg:text-6xl tracking-wider text-foreground px-8 py-4">
              {"\""}Those who break the rules are scum,{" "}
              <span className="text-sharingan">but those who abandon</span>{" "}
              their craft are{" "}
              <span className="text-chidori">worse than scum.{"\""}</span>
            </blockquote>
          </div>
          <p className="font-[var(--font-orbitron)] text-xs tracking-[0.4em] text-muted-foreground mt-8 uppercase">
            {"— "}The Samir Way
          </p>
        </motion.div>
      </div>
    </section>
  )
}
