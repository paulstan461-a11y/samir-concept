"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { SharinganEye } from "./sharingan-eye"
import { ChevronDown } from "lucide-react"

// Spring config for premium bouncy feel - mobile-optimized
const springBouncy = { type: "spring", stiffness: 300, damping: 20 }
const springSmooth = { type: "spring", stiffness: 100, damping: 30 }

export function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100dvh] min-h-screen flex items-center justify-center overflow-hidden pt-[env(safe-area-inset-top)]"
    >
      {/* Background Image with parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <Image
          src="/images/hero-sami.jpg"
          alt="Samir in his anime-themed barber shop"
          fill
          className="object-cover object-top"
          priority
          quality={90}
        />
        {/* Dark overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        {/* Red + coral-blue tint overlay for depth */}
        <div className="absolute inset-0 bg-sharingan/10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-coral/5 mix-blend-overlay" />
      </motion.div>

      {/* Floating Sharingan eyes */}
      <div className="absolute top-20 left-8 md:left-20 opacity-30">
        <SharinganEye size={50} />
      </div>
      <div className="absolute top-40 right-8 md:right-32 opacity-20">
        <SharinganEye size={35} />
      </div>
      <div className="absolute bottom-40 left-12 md:left-40 opacity-15">
        <SharinganEye size={25} />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20 pb-[env(safe-area-inset-bottom)]"
      >
        {/* Eyebrow text - staggered reveal with spring */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springSmooth, delay: 0.5 }}
          className="flex items-center justify-center gap-3 mb-4 sm:mb-6"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ ...springBouncy, delay: 0.7 }}
            className="h-px w-8 sm:w-12 md:w-16 bg-gradient-to-r from-transparent via-sharingan to-coral origin-left"
          />
          <span className="font-[var(--font-orbitron)] text-xs sm:text-sm tracking-[0.4em] text-sharingan uppercase">
            Barber Academy
          </span>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ ...springBouncy, delay: 0.7 }}
            className="h-px w-8 sm:w-12 md:w-16 bg-gradient-to-l from-transparent via-coral to-sharingan origin-right"
          />
        </motion.div>

        {/* Main heading - mobile-first, coral-blue accent in glow */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springSmooth, delay: 0.8 }}
          className="font-[var(--font-bebas)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[10rem] leading-[0.85] tracking-wider text-foreground mb-4 sm:mb-6 text-balance"
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...springBouncy, delay: 1 }}
          >
            Unleash
          </motion.span>
          <motion.span
            className="block text-sharingan"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...springBouncy, delay: 1.1 }}
            style={{ textShadow: "0 0 30px var(--sharingan-red), 0 0 50px var(--coral-blue), 0 0 80px var(--sharingan-red)" }}
          >
            Your Power
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springSmooth, delay: 1.2 }}
          className="font-[var(--font-inter)] text-sm sm:text-base md:text-base text-muted-foreground max-w-lg mx-auto mb-8 sm:mb-10 leading-relaxed"
        >
          Master the blade. 1-to-1 elite barber training with Samir.
          Where precision meets artistry, and every cut tells a story.
        </motion.p>

        {/* CTA Buttons - min 44px touch targets for mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springSmooth, delay: 1.5 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-sm sm:max-w-none mx-auto"
        >
          <motion.a
            href="#contact"
            whileHover={{
              scale: 1.03,
              boxShadow: "0 0 30px var(--sharingan-red), 0 0 40px var(--coral-blue)",
            }}
            whileTap={{ scale: 0.97 }}
            transition={springBouncy}
            className="min-h-[44px] flex items-center justify-center bg-sharingan text-primary-foreground px-8 sm:px-10 py-4 rounded-full font-[var(--font-orbitron)] text-xs sm:text-sm tracking-widest uppercase border-2 border-sharingan-glow/50 text-center touch-manipulation"
          >
            Start Your Journey
          </motion.a>
          <motion.a
            href="#courses"
            whileHover={{
              scale: 1.03,
              borderColor: "var(--coral-blue)",
              boxShadow: "0 0 20px var(--coral-blue)",
            }}
            whileTap={{ scale: 0.97 }}
            transition={springBouncy}
            className="min-h-[44px] flex items-center justify-center border-2 border-coral/60 text-coral px-8 sm:px-10 py-4 rounded-full font-[var(--font-orbitron)] text-xs sm:text-sm tracking-widest uppercase hover:bg-coral/10 transition-colors text-center touch-manipulation"
          >
            View Courses
          </motion.a>
        </motion.div>

        {/* Stats bar - coral-blue accent on middle stat */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springSmooth, delay: 1.8 }}
          className="mt-12 sm:mt-16 grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto"
        >
          {[
            { number: "500+", label: "Students", color: "text-sharingan" },
            { number: "1:1", label: "Training", color: "text-coral" },
            { number: "100%", label: "Dedication", color: "text-chidori" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...springBouncy, delay: 2 + i * 0.1 }}
              whileTap={{ scale: 1.05 }}
              className="text-center py-2"
            >
              <div className={`font-[var(--font-bebas)] text-2xl sm:text-3xl md:text-4xl ${stat.color}`}>
                {stat.number}
              </div>
              <div className="font-[var(--font-orbitron)] text-[10px] md:text-xs text-muted-foreground tracking-widest uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator - coral-blue accent, safe area */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pb-[env(safe-area-inset-bottom)]"
      >
        <span className="font-[var(--font-orbitron)] text-[10px] tracking-widest text-muted-foreground uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={24} className="text-coral" />
        </motion.div>
      </motion.div>
    </section>
  )
}
