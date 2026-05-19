'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Education', href: '/education' },
  { label: 'Experience', href: '/experience' },
  { label: 'Organization', href: '/organization' },
  { label: 'Projects', href: '/projects' },
  { label: 'Certification', href: '/certification' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  // Don't show navbar on links page
  if (pathname === '/links') {
    return null
  }

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Desktop Navbar - Floating Glassmorphism */}
      <div className="fixed top-6 z-40 hidden md:flex justify-center mx-auto text-center px-6 w-full pointer-events-none">
        <nav className="pointer-events-auto flex items-center gap-1 rounded-full border border-border/60 bg-background/50 dark:bg-card/30 backdrop-blur-xl px-2.5 py-1.5 shadow-lg shadow-black/5 hover:border-primary/20 hover:shadow-md hover:shadow-primary/3 transition-all duration-300">
          {/* Navigation */}
          {navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300',
                  active ? 'text-primary dark:text-primary-foreground' : 'text-foreground/60 hover:text-foreground'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="active-nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 dark:border-primary/30 shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </Link>
            )
          })}

          <div className="mx-1.5 h-4 w-px bg-border/50" />

          {/* Theme Toggle */}
          <div className="px-1">
            <ThemeToggle />
          </div>
        </nav>
      </div>

      {/* Mobile Navbar - Floating Glassmorphism */}
      <div className="fixed top-4 inset-x-4 z-40 flex justify-center md:hidden">
        <nav className="flex w-full items-center justify-between rounded-2xl border border-border/60 bg-background/50 dark:bg-card/30 backdrop-blur-xl px-4 py-3 shadow-lg shadow-black/5 hover:border-primary/20 transition-all duration-300">
          <Link
            href="/"
            className="rounded-full px-3 py-1.5 text-sm font-black tracking-tight text-foreground transition-all duration-200"
          >
            Farell E. P.
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative flex items-center justify-center rounded-full p-2 text-foreground/75 hover:bg-foreground/5 hover:text-foreground transition-colors duration-200"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              <span className="relative h-5 w-5">
                <Menu
                  size={20}
                  className="absolute inset-0 transition-all duration-500 ease-in-out"
                  style={{
                    opacity: isOpen ? 0 : 1,
                    transform: isOpen
                      ? 'rotate(90deg) scale(0)'
                      : 'rotate(0deg) scale(1)',
                  }}
                />
                <X
                  size={20}
                  className="absolute inset-0 transition-all duration-500 ease-in-out"
                  style={{
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen
                      ? 'rotate(0deg) scale(1)'
                      : 'rotate(-90deg) scale(0)',
                  }}
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm md:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="fixed top-[76px] left-4 right-4 z-40 md:hidden"
            >
              <div className="rounded-2xl border border-border/60 bg-background/90 dark:bg-card/90 backdrop-blur-xl shadow-xl overflow-hidden p-3 flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'rounded-xl px-4 py-3 font-semibold transition-all duration-200 text-sm flex items-center justify-between',
                        active
                          ? 'bg-primary/10 border border-primary/20 text-primary'
                          : 'text-foreground/70 hover:bg-foreground/5 hover:text-foreground'
                      )}
                    >
                      <span>{item.label}</span>
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </Link>
                  )
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
