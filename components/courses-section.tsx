"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Check, ArrowRight, Sparkles, Star, Crown } from "lucide-react"
import { MangekyoSharingan } from "./sharingan-eye"

const springSmooth = { type: "spring" as const, stiffness: 100, damping: 25 }

const courses = [
  {
    rank: "Genin",
    title: "Foundation",
    subtitle: "Begin Your Path",
    price: "Contact",
    duration: "2 Weeks",
    color: "var(--coral-blue)",
    glowColor: "var(--coral-blue-glow)",
    icon: Sparkles,
    features: [
      "Tool mastery & hygiene protocols",
      "Basic clipper techniques",
      "Classic cuts & fades fundamentals",
      "Client communication skills",
      "1-on-1 personalized guidance",
      "Certificate of completion",
    ],
    popular: false,
  },
  {
    rank: "Chunin",
    title: "Advanced",
    subtitle: "Sharpen Your Blade",
    price: "Contact",
    duration: "4 Weeks",
    color: "var(--sharingan-red)",
    glowColor: "var(--sharingan-glow)",
    icon: Star,
    features: [
      "Everything in Foundation",
      "Advanced fade & taper techniques",
      "Beard sculpting & design",
      "Razor work & line-ups",
      "Building your personal brand",
      "Social media content strategy",
      "Portfolio building workshop",
      "Ongoing mentorship access",
    ],
    popular: true,
  },
  {
    rank: "Jonin",
    title: "Elite",
    subtitle: "Master the Art",
    price: "Contact",
    duration: "8 Weeks",
    color: "var(--neon-purple)",
    glowColor: "var(--neon-purple)",
    icon: Crown,
    features: [
      "Everything in Advanced",
      "Complex hair design & patterns",
      "Color theory & application",
      "Business management training",
      "Shop floor experience",
      "Competition preparation",
      "Lifetime alumni network",
      "Job placement assistance",
      "Personal branding masterclass",
    ],
    popular: false,
  },
]

export function CoursesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <section id="courses" className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03]">
        <MangekyoSharingan size={800} />
      </div>

      <div ref={ref} className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={springSmooth}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <span className="font-[var(--font-orbitron)] text-xs tracking-[0.5em] text-coral uppercase block mb-4">
            Choose Your Path
          </span>
          <h2 className="font-[var(--font-bebas)] text-5xl md:text-7xl lg:text-8xl tracking-wider text-foreground text-balance">
            1:1{" "}
            <span
              className="text-sharingan"
              style={{ textShadow: "0 0 30px var(--sharingan-red)" }}
            >
              Training
            </span>{" "}
            Courses
          </h2>
          <p className="font-[var(--font-inter)] text-muted-foreground max-w-xl mx-auto mt-6 text-sm md:text-base leading-relaxed">
            Every warrior chooses their rank. From foundational techniques to elite
            mastery, find the path that matches your ambition.
          </p>
        </motion.div>

        {/* Course Cards - mobile-first stacked layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-4 lg:gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.rank}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...springSmooth, delay: i * 0.15 }}
              onHoverStart={() => setHoveredCard(i)}
              onHoverEnd={() => setHoveredCard(null)}
              whileTap={{ scale: 0.99 }}
              className={`relative group rounded-2xl border overflow-hidden transition-all duration-500 touch-manipulation ${
                course.popular
                  ? "border-sharingan/50 bg-card/80"
                  : "border-border/50 bg-card/40"
              }`}
              style={{
                boxShadow:
                  hoveredCard === i
                    ? `0 0 40px ${course.color}20, inset 0 0 40px ${course.color}05`
                    : "none",
              }}
            >
              {/* Popular badge */}
              {course.popular && (
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: `linear-gradient(90deg, transparent, ${course.color}, transparent)` }}
                />
              )}

              <div className="p-6 md:p-8">
                {/* Rank badge */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-[var(--font-orbitron)] tracking-widest uppercase"
                    style={{
                      background: `${course.color}15`,
                      color: course.color,
                      border: `1px solid ${course.color}30`,
                    }}
                  >
                    <course.icon size={12} />
                    {course.rank}
                  </div>
                  {course.popular && (
                    <span className="text-[10px] font-[var(--font-orbitron)] tracking-widest text-sharingan uppercase">
                      Most Popular
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="font-[var(--font-bebas)] text-4xl md:text-5xl tracking-wider text-foreground">
                  {course.title}
                </h3>
                <p className="font-[var(--font-inter)] text-sm text-muted-foreground mb-6">
                  {course.subtitle}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span
                    className="font-[var(--font-bebas)] text-5xl tracking-wider"
                    style={{ color: course.color }}
                  >
                    {course.price}
                  </span>
                  <span className="font-[var(--font-orbitron)] text-xs text-muted-foreground tracking-wider block mt-1">
                    {course.duration} {"·"} Personal Training
                  </span>
                </div>

                {/* Divider */}
                <div
                  className="h-px w-full mb-6"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${course.color}40, transparent)`,
                  }}
                />

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {course.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0"
                        style={{ color: course.color }}
                      />
                      <span className="font-[var(--font-inter)] text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-[var(--font-orbitron)] text-xs tracking-widest uppercase transition-all"
                  style={{
                    background: course.popular ? course.color : "transparent",
                    color: course.popular ? "white" : course.color,
                    border: `2px solid ${course.color}${course.popular ? "" : "50"}`,
                  }}
                >
                  Enroll Now
                  <ArrowRight size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
