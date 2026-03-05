"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Instagram, Facebook } from "lucide-react"
import { MangekyoSharingan } from "./sharingan-eye"

export function Footer() {
  return (
    <footer className="relative py-12 sm:py-16 px-4 sm:px-6 border-t border-border/30 overflow-hidden pb-[max(3rem,env(safe-area-inset-bottom))]">
      {/* Background */}
      <div className="absolute inset-0 bg-void" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-[0.02]">
        <MangekyoSharingan size={600} />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Large brand text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-[var(--font-bebas)] text-6xl md:text-8xl lg:text-[10rem] tracking-wider text-foreground/5">
            SAMIR CONCEPT
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo-sami.png"
              alt="Samir Concept Barber Shop logo"
              width={40}
              height={40}
              className="rounded-full invert opacity-60"
            />
            <div>
              <p className="font-[var(--font-orbitron)] text-xs tracking-widest text-foreground/60 uppercase">
                Samir Concept
              </p>
              <p className="font-[var(--font-inter)] text-[10px] text-muted-foreground">
                Barber Academy
              </p>
            </div>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            <motion.a
              href="https://www.instagram.com/jammalsoubhisamir/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
              className="text-muted-foreground hover:text-sharingan transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation"
              aria-label="Follow on Instagram"
            >
              <Instagram size={22} />
            </motion.a>
            <motion.a
              href="https://www.facebook.com/samyr.chedira/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
              className="text-muted-foreground hover:text-coral transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation"
              aria-label="Follow on Facebook"
            >
              <Facebook size={22} />
            </motion.a>
          </div>

          {/* Copyright */}
          <p className="font-[var(--font-inter)] text-[10px] text-muted-foreground/50">
            {"\u00A9"} {new Date().getFullYear()} Samir Concept. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
