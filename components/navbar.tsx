"use client"

import { useEffect, useState } from "react"
import { Terminal } from "lucide-react"

const navLinks = [
  { label: "work", href: "#portfolio" },
  { label: "stack", href: "#skills" },
  { label: "genai", href: "#ai-expertise" },
  { label: "devops", href: "#devops-expertise" },
  { label: "exp", href: "#experience" },
  { label: "about", href: "#about" },
  { label: "contact", href: "#contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed top-5 left-4 right-20 md:left-1/2 md:right-auto md:-translate-x-1/2 z-40 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto inline-flex items-center gap-1 sm:gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 max-w-full overflow-x-auto no-scrollbar ${
          scrolled
            ? "bg-background/85 backdrop-blur-md border-border/80 shadow-lg"
            : "bg-background/60 backdrop-blur-sm border-border/40"
        }`}
      >
        <a
          href="#"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-xs font-semibold text-primary hover:bg-primary/10 transition-colors shrink-0"
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>~/saurabh</span>
        </a>

        <span className="h-3.5 w-px bg-border/70 hidden sm:inline-block shrink-0" />

        <div className="flex items-center gap-0.5 sm:gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-2.5 py-1 rounded-full font-mono text-xs text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors shrink-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

