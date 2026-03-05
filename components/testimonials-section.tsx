"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const springSmooth = { type: "spring" as const, stiffness: 100, damping: 25 }

const testimonials = [
  {
    name: "Marco R.",
    role: "Now Professional Barber",
    quote:
      "Samir didn't just teach me to cut hair. He taught me to see art in every head that sits in my chair. The 1-on-1 format changed everything.",
    rating: 5,
  },
  {
    name: "Youssef K.",
    role: "Academy Graduate",
    quote:
      "The energy in his shop is unreal. Like stepping into an anime world. His passion is contagious and his technique is on another level.",
    rating: 5,
  },
  {
    name: "Antoine D.",
    role: "Aspiring Barber",
    quote:
      "From zero to confident in 4 weeks. Samir breaks down complex techniques so simply. His patience and dedication are unmatched.",
    rating: 5,
  },
  {
    name: "Karim B.",
    role: "Shop Owner",
    quote:
      "I came to refine my skills and left with a completely new perspective. The business mentorship alone was worth it. A true sensei.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const next = () => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-sharingan/[0.03] to-background" />

      <div ref={ref} className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={springSmooth}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="font-[var(--font-orbitron)] text-xs tracking-[0.5em] text-coral uppercase block mb-4">
            Voices
          </span>
          <h2 className="font-[var(--font-bebas)] text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-wider text-foreground text-balance">
            What They{" "}
            <span
              className="text-chidori"
              style={{ textShadow: "0 0 30px var(--chidori-blue), 0 0 15px var(--coral-blue)" }}
            >
              Say
            </span>
          </h2>
        </motion.div>

        {/* Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative"
        >
          <motion.div
            drag="x"
            dragConstraints={{ left: -80, right: 80 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x > 50) prev()
              else if (info.offset.x < -50) next()
            }}
            className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 sm:p-8 md:p-12 relative overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
          >
            {/* Quote icon - coral accent */}
            <Quote
              size={60}
              className="absolute top-6 right-6 text-coral/20"
            />

            {/* Content */}
            <motion.div
              key={current}
              initial={{ opacity: 0, x: direction >= 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction >= 0 ? -40 : 40 }}
              transition={{ duration: 0.5 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-sharingan text-sharingan"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="font-[var(--font-inter)] text-lg md:text-xl text-foreground leading-relaxed mb-8">
                {"\""}{testimonials[current].quote}{"\""}
              </p>

              {/* Author */}
              <div>
                <p className="font-[var(--font-bebas)] text-2xl tracking-wider text-foreground">
                  {testimonials[current].name}
                </p>
                <p className="font-[var(--font-orbitron)] text-[10px] tracking-widest text-sharingan uppercase">
                  {testimonials[current].role}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Navigation - 44px touch targets */}
          <div className="flex items-center justify-between mt-6 gap-4">
            <div className="flex gap-2 items-center">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1)
                    setCurrent(i)
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 touch-manipulation min-w-[12px] ${
                    i === current
                      ? "w-8 bg-coral"
                      : "w-3 bg-muted-foreground/30"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prev}
                className="min-w-[44px] min-h-[44px] w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-coral hover:border-coral/50 transition-colors touch-manipulation"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={next}
                className="min-w-[44px] min-h-[44px] w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-coral hover:border-coral/50 transition-colors touch-manipulation"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
