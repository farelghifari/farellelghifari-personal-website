'use client'

import React, { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CursorGlow() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Configure spring physics for a smooth delay/inertia feel
  const springConfig = { damping: 40, stiffness: 200, mass: 0.5 }
  const glowX = useSpring(mouseX, springConfig)
  const glowY = useSpring(mouseY, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Offset by half of the glow size (e.g. 200px) to center it under the mouse
      mouseX.set(e.clientX - 200)
      mouseY.set(e.clientY - 200)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Light Mode Glow (soft purple-indigo) */}
      <motion.div
        className="absolute h-[400px] w-[400px] rounded-full bg-gradient-to-r from-primary/10 to-accent/10 opacity-70 blur-[100px] dark:hidden"
        style={{
          x: glowX,
          y: glowY,
        }}
      />
      {/* Dark Mode Glow (glowing purple-cyan) */}
      <motion.div
        className="hidden dark:block absolute h-[400px] w-[400px] rounded-full bg-gradient-to-r from-primary/8 to-chart-5/5 opacity-60 blur-[120px]"
        style={{
          x: glowX,
          y: glowY,
        }}
      />
    </div>
  )
}
