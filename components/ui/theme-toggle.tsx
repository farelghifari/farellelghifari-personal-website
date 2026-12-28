'use client'

import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

type ViewTransitionLike = {
  ready: Promise<void>
  finished: Promise<void>
}

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [absorbing, setAbsorbing] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)
  const busyRef = useRef(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-9 w-9" />
  }

  const isDark = resolvedTheme === 'dark'

  const handleToggle = () => {
    if (busyRef.current) return
    const nextTheme = isDark ? 'light' : 'dark'
    const button = btnRef.current

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => ViewTransitionLike
    }

    setAbsorbing(true)
    window.setTimeout(() => setAbsorbing(false), 580)

    if (!button || !doc.startViewTransition || prefersReduced) {
      setTheme(nextTheme)
      return
    }

    const rect = button.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const endRadius = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    )

    busyRef.current = true
    document.documentElement.classList.add('theme-switching')

    const transition = doc.startViewTransition(() => {
      document.documentElement.classList.toggle('dark', nextTheme === 'dark')
      flushSync(() => {
        setTheme(nextTheme)
      })
    })

    transition.ready
      .then(() => {
        // Liquid suction: old theme shrinks smoothly INTO the toggle button
        document.documentElement.animate(
          {
            clipPath: [
              `circle(${endRadius}px at ${cx}px ${cy}px)`,
              `circle(${endRadius * 0.48}px at ${cx}px ${cy}px)`,
              `circle(0px at ${cx}px ${cy}px)`,
            ],
            filter: ['none', 'none', 'brightness(0.95)'],
          },
          {
            duration: 620,
            easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
            pseudoElement: '::view-transition-old(root)',
            fill: 'forwards',
          }
        )
      })
      .catch(() => {
        // ignore aborted transition
      })

    transition.finished
      .finally(() => {
        document.documentElement.classList.remove('theme-switching')
        busyRef.current = false
      })
  }

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleToggle}
      className={`relative flex h-9 w-9 items-center justify-center rounded-full text-foreground/80 hover:bg-black/6 dark:hover:bg-white/10 hover:text-foreground transition-colors duration-150 cursor-pointer ${
        absorbing ? 'animate-theme-absorb' : ''
      }`}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  )
}
