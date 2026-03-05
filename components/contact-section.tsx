"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Phone, Instagram, Facebook, MapPin, Clock, Send } from "lucide-react"
import { SharinganEye } from "./sharingan-eye"
import Image from "next/image"

const springSmooth = { type: "spring" as const, stiffness: 100, damping: 25 }

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-void" />
      <div className="absolute bottom-0 right-0 opacity-5">
        <SharinganEye size={250} />
      </div>

      <div ref={ref} className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={springSmooth}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <span className="font-[var(--font-orbitron)] text-xs tracking-[0.5em] text-coral uppercase block mb-4">
            Begin
          </span>
          <h2 className="font-[var(--font-bebas)] text-5xl md:text-7xl lg:text-8xl tracking-wider text-foreground text-balance">
            Ready to{" "}
            <span
              className="text-sharingan"
              style={{ textShadow: "0 0 30px var(--sharingan-red)" }}
            >
              Awaken
            </span>
            ?
          </h2>
          <p className="font-[var(--font-inter)] text-muted-foreground max-w-xl mx-auto mt-6 text-sm md:text-base leading-relaxed">
            Your transformation starts with a single step. Reach out and let{"'"}s
            discuss your path to mastery.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ ...springSmooth, delay: 0.3 }}
            className="space-y-4"
          >
            {/* Phone */}
            <motion.a
              href="tel:+33XXXXXXXXX"
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.99 }}
              className="flex items-center gap-4 bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-5 group hover:border-sharingan/30 transition-all min-h-[60px] touch-manipulation"
            >
              <div className="w-12 h-12 rounded-xl bg-sharingan/10 border border-sharingan/20 flex items-center justify-center group-hover:bg-sharingan/20 transition-colors">
                <Phone size={20} className="text-sharingan" />
              </div>
              <div>
                <p className="font-[var(--font-orbitron)] text-[10px] tracking-widest text-muted-foreground uppercase">
                  Call / WhatsApp
                </p>
                <p className="font-[var(--font-bebas)] text-xl tracking-wider text-foreground">
                  +33 XX XXX XXXX
                </p>
              </div>
            </motion.a>

            {/* Instagram */}
            <motion.a
              href="https://www.instagram.com/jammalsoubhisamir/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.99 }}
              className="flex items-center gap-4 bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-5 group hover:border-coral/30 transition-all min-h-[60px] touch-manipulation"
            >
              <div className="w-12 h-12 rounded-xl bg-coral/10 border border-coral/20 flex items-center justify-center group-hover:bg-coral/20 transition-colors">
                <Instagram size={20} className="text-coral" />
              </div>
              <div>
                <p className="font-[var(--font-orbitron)] text-[10px] tracking-widest text-muted-foreground uppercase">
                  Instagram
                </p>
                <p className="font-[var(--font-bebas)] text-xl tracking-wider text-foreground">
                  @jammalsoubhisamir
                </p>
              </div>
            </motion.a>

            {/* Facebook */}
            <motion.a
              href="https://www.facebook.com/samyr.chedira/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.99 }}
              className="flex items-center gap-4 bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-5 group hover:border-coral/30 transition-all min-h-[60px] touch-manipulation"
            >
              <div className="w-12 h-12 rounded-xl bg-coral/10 border border-coral/20 flex items-center justify-center group-hover:bg-coral/20 transition-colors">
                <Facebook size={20} className="text-coral" />
              </div>
              <div>
                <p className="font-[var(--font-orbitron)] text-[10px] tracking-widest text-muted-foreground uppercase">
                  Facebook
                </p>
                <p className="font-[var(--font-bebas)] text-xl tracking-wider text-foreground">
                  Samyr Chedira
                </p>
              </div>
            </motion.a>

            {/* Location & Hours */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-5"
              >
                <MapPin size={20} className="text-neon-purple mb-3" />
                <p className="font-[var(--font-orbitron)] text-[10px] tracking-widest text-muted-foreground uppercase mb-1">
                  Location
                </p>
                <p className="font-[var(--font-inter)] text-sm text-foreground">
                  Available on request
                </p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-5"
              >
                <Clock size={20} className="text-sharingan-glow mb-3" />
                <p className="font-[var(--font-orbitron)] text-[10px] tracking-widest text-muted-foreground uppercase mb-1">
                  Hours
                </p>
                <p className="font-[var(--font-inter)] text-sm text-foreground">
                  Mon-Sat
                </p>
                <p className="font-[var(--font-inter)] text-sm text-foreground">
                  9:00 - 19:00
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ ...springSmooth, delay: 0.5 }}
            className="relative"
          >
            <div className="bg-card/60 backdrop-blur-sm border border-sharingan/20 rounded-2xl p-8 md:p-10 h-full flex flex-col justify-between relative overflow-hidden">
              {/* Background glow - coral-blue accent */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-sharingan/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-coral/15 rounded-full blur-3xl" />

              <div className="relative z-10">
                <Image
                  src="/images/logo-sami.png"
                  alt="Samir Concept logo"
                  width={60}
                  height={60}
                  className="rounded-full invert mb-6 opacity-80"
                />
                <h3 className="font-[var(--font-bebas)] text-4xl md:text-5xl tracking-wider text-foreground mb-4">
                  Your Story{" "}
                  <span className="text-sharingan">Starts Here</span>
                </h3>
                <p className="font-[var(--font-inter)] text-sm text-muted-foreground leading-relaxed mb-8">
                  Whether you{"'"}re a complete beginner or looking to level up,
                  Samir{"'"}s 1-on-1 approach ensures you get exactly the training
                  you need. No group classes, no distractions {"—"} just pure,
                  focused evolution.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    "Personalized curriculum",
                    "Flexible scheduling",
                    "Real client experience",
                    "Ongoing support after graduation",
                  ].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.7 + i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-coral" />
                      <span className="font-[var(--font-inter)] text-sm text-foreground">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.a
                href="https://www.instagram.com/jammalsoubhisamir/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.03,
                  boxShadow:
                    "0 0 30px var(--sharingan-red), 0 0 40px var(--coral-blue)",
                }}
                whileTap={{ scale: 0.97 }}
                className="relative z-10 flex items-center justify-center gap-3 w-full bg-sharingan text-primary-foreground py-4 rounded-xl font-[var(--font-orbitron)] text-xs tracking-widest uppercase"
              >
                <Send size={16} />
                Send a Message
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
