"use client"

import { motion } from "framer-motion"

export function SharinganEye({
  size = 80,
  className = "",
}: {
  size?: number
  className?: string
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={`animate-sharingan-pulse ${className}`}
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle
        cx="100"
        cy="100"
        r="95"
        fill="none"
        stroke="var(--sharingan-red)"
        strokeWidth="3"
        opacity="0.6"
      />
      {/* Main eye circle */}
      <circle cx="100" cy="100" r="85" fill="var(--sharingan-red)" opacity="0.9" />
      {/* Inner dark ring */}
      <circle cx="100" cy="100" r="65" fill="black" />
      {/* Spinning tomoe group */}
      <g className="animate-sharingan-spin" style={{ transformOrigin: "100px 100px" }}>
        {/* Pupil */}
        <circle cx="100" cy="100" r="18" fill="var(--sharingan-red)" />
        <circle cx="100" cy="100" r="10" fill="black" />
        {/* Tomoe 1 */}
        <g transform="translate(100,50)">
          <circle cx="0" cy="0" r="12" fill="var(--sharingan-red)" />
          <path
            d="M 0,-12 Q 15,0 0,12"
            fill="var(--sharingan-red)"
            transform="rotate(30)"
          />
        </g>
        {/* Tomoe 2 */}
        <g transform="translate(143,125)">
          <circle cx="0" cy="0" r="12" fill="var(--sharingan-red)" />
          <path
            d="M 0,-12 Q 15,0 0,12"
            fill="var(--sharingan-red)"
            transform="rotate(150)"
          />
        </g>
        {/* Tomoe 3 */}
        <g transform="translate(57,125)">
          <circle cx="0" cy="0" r="12" fill="var(--sharingan-red)" />
          <path
            d="M 0,-12 Q 15,0 0,12"
            fill="var(--sharingan-red)"
            transform="rotate(270)"
          />
        </g>
        {/* Connecting curves */}
        <path
          d="M 100,50 Q 130,80 100,100"
          fill="none"
          stroke="var(--sharingan-red)"
          strokeWidth="3"
        />
        <path
          d="M 143,125 Q 120,140 100,100"
          fill="none"
          stroke="var(--sharingan-red)"
          strokeWidth="3"
        />
        <path
          d="M 57,125 Q 70,90 100,100"
          fill="none"
          stroke="var(--sharingan-red)"
          strokeWidth="3"
        />
      </g>
    </motion.svg>
  )
}

export function MangekyoSharingan({
  size = 60,
  className = "",
}: {
  size?: number
  className?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={`animate-sharingan-spin ${className}`}
      style={{ animationDuration: "12s" }}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="90" fill="var(--sharingan-red)" opacity="0.8" />
      <circle cx="100" cy="100" r="70" fill="black" />
      {/* Mangekyo pattern - 3 curved blades */}
      <g style={{ transformOrigin: "100px 100px" }}>
        <path
          d="M 100,30 Q 140,70 100,100 Q 60,70 100,30"
          fill="var(--sharingan-red)"
        />
        <path
          d="M 160,140 Q 130,100 100,100 Q 130,140 160,140"
          fill="var(--sharingan-red)"
        />
        <path
          d="M 40,140 Q 70,100 100,100 Q 70,140 40,140"
          fill="var(--sharingan-red)"
        />
      </g>
      <circle cx="100" cy="100" r="15" fill="var(--sharingan-red)" />
      <circle cx="100" cy="100" r="8" fill="black" />
    </svg>
  )
}
