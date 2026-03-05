"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface Particle {
  id: number
  x: number
  y: number
  size: number
  color: string
  duration: number
  delay: number
}

export function FloatingParticles({ count = 30 }: { count?: number }) {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    // Coral-blue weighted higher for mobile users (90%+)
    const colors = [
      "var(--sharingan-red)",
      "var(--chidori-blue)",
      "var(--coral-blue)",
      "var(--coral-blue-glow)",
      "var(--sharingan-glow)",
    ]
    const generated: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * 10 + 8,
      delay: Math.random() * 5,
    }))
    setParticles(generated)
  }, [count])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, -80, -160, -80, 0],
            x: [0, 30, -20, 40, 0],
            opacity: [0, 0.9, 0.5, 0.9, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

export function LightningBolt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 200"
      className={`animate-lightning ${className}`}
      aria-hidden="true"
    >
      <defs>
        <filter id="glow-lightning">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M 50,0 L 35,70 L 55,65 L 30,130 L 45,125 L 20,200 L 60,110 L 40,115 L 65,50 L 45,55 L 60,0 Z"
        fill="var(--chidori-blue)"
        filter="url(#glow-lightning)"
        opacity="0.8"
      />
    </svg>
  )
}
