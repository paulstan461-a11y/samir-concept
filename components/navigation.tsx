"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import { MangekyoSharingan } from "./sharingan-eye"

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed top-0 left-0 right-0 z-50 px-4 py-3 md:px-8 md:py-4 pt-[max(0.75rem,env(safe-area-inset-top))]"
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between bg-background/80 backdrop-blur-xl rounded-full px-4 py-2 md:px-6 md:py-3 border border-border/50">
          {/* Logo */}
          <motion.button
            onClick={() => handleNavClick("#hero")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2"
          >
            <Image
              src="/images/logo-sami.png"
              alt="Samir Concept Barber Shop logo"
              width={40}
              height={40}
              className="rounded-full invert"
            />
            <span className="hidden md:block text-foreground font-[var(--font-orbitron)] text-sm tracking-widest uppercase">
              Samir Concept
            </span>
          </motion.button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 min-h-[44px] flex items-center text-sm text-muted-foreground hover:text-coral transition-colors font-[var(--font-orbitron)] tracking-wider uppercase"
              >
                {link.label}
              </motion.button>
            ))}
          </div>

          {/* CTA desktop */}
          <motion.button
            onClick={() => handleNavClick("#contact")}
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px var(--sharingan-red), 0 0 15px var(--coral-blue)" }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block bg-sharingan text-primary-foreground px-6 py-2 rounded-full font-[var(--font-orbitron)] text-xs tracking-widest uppercase"
          >
            Book Now
          </motion.button>

          {/* Mobile Menu Toggle - 44px min touch target */}
          <motion.button
            whileTap={{ scale: 0.9, rotate: 90 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground p-3 min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-2xl flex flex-col items-center justify-center pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
          >
            {/* Background Sharingan */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <MangekyoSharingan size={400} />
            </div>

            <nav className="flex flex-col items-center gap-6 relative z-10">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-3xl sm:text-4xl font-[var(--font-bebas)] tracking-[0.3em] text-foreground hover:text-coral transition-colors uppercase min-h-[44px] flex items-center touch-manipulation"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => handleNavClick("#contact")}
                className="mt-4 min-h-[48px] flex items-center justify-center bg-gradient-to-r from-sharingan to-coral text-primary-foreground px-10 py-4 rounded-full font-[var(--font-orbitron)] text-sm tracking-widest uppercase touch-manipulation"
              >
                Book Your Session
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
