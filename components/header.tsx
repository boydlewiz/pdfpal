"use client"

import Link from "next/link"
import Image from "next/image"
import { Moon, Sun, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { useState } from "react"

const navLinks = [
  { name: "All Tools", href: "/#tools" },
  { name: "Merge PDF", href: "/tools/merge" },
  { name: "Split PDF", href: "/tools/split" },
  { name: "Compress", href: "/tools/compress" },
]

export function Header() {
  const { theme, setTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/30 rounded-b-2xl shadow-lg backdrop-blur-xl bg-background/80">
      <div className="container mx-auto flex h-20 items-center justify-between px-6 lg:px-12">
        <Link href="/" className="flex items-center gap-4 group">
          <Image
            src="/images/blue-20minimalist-20email-20header.png"
            alt="PDFPal Logo"
            width={170}
            height={50}
            className="h-12 w-auto transition-all duration-300 group-hover:scale-105 group-hover:brightness-110 drop-shadow-lg"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative px-5 py-3 text-base font-semibold text-muted-foreground hover:text-primary transition-all duration-200 rounded-xl hover:bg-primary/10 group focus:outline-none focus:ring-2 focus:ring-primary/30"
              style={{ letterSpacing: "0.01em" }}
            >
              {link.name}
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-8 group-hover:opacity-80" />
            </Link>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="h-11 w-11 rounded-full border border-primary/30 bg-secondary/40 hover:bg-primary/10 hover:shadow-lg transition-all duration-200 flex items-center justify-center relative"
            style={{ boxShadow: "0 2px 12px 0 rgba(0,0,0,0.08)" }}
          >
            <Sun className="h-[20px] w-[20px] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-yellow-400" />
            <Moon className="absolute h-[20px] w-[20px] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-blue-400" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11 rounded-full border border-primary/30 bg-secondary/40 md:hidden hover:bg-primary/10 hover:shadow-lg transition-all duration-200 flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/30 bg-background/95 backdrop-blur-xl animate-fade-in rounded-b-2xl shadow-lg">
          <nav className="container mx-auto px-4 py-5 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-5 py-4 text-base font-semibold text-muted-foreground hover:text-primary transition-colors rounded-xl hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
