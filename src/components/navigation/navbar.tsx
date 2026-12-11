"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { clinic } from "@/lib/data/clinic"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"

const navLinks = [
  { href: "/treatments", label: "Treatments" },
  { href: "/about", label: "Why Lumina" },
  { href: "/dentists", label: "Our Dentists" },
  { href: "/reviews", label: "Patient Stories" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const pathname = usePathname()

  // Only apply scroll effects on the homepage if we want transparent -> solid.
  // We'll apply it globally for consistency, turning background solid on scroll.
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]",
        isScrolled || isMobileMenuOpen
          ? "bg-background/95 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      )}
    >
      <Container className="flex items-center justify-between">
        <Link 
          href="/" 
          className="relative z-50 font-serif text-2xl tracking-tighter font-medium"
        >
          {clinic.name.toUpperCase()}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-dark/80 hover:text-dark transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-dark transition-all duration-300 ease-out group-hover:w-full" />
            </Link>
          ))}
          <Button asChild variant="default" size="sm" className="ml-4">
            <Link href="/contact">Book an Appointment</Link>
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="relative z-50 p-2 -mr-2 lg:hidden text-dark focus:outline-none focus-visible:ring-1 focus-visible:ring-sage"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "fixed inset-0 z-40 bg-background flex flex-col pt-24 pb-8 px-6 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] lg:hidden",
            isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          )}
        >
          <nav className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-serif text-3xl tracking-tight text-dark"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          <div className="mt-auto flex flex-col gap-4 text-center">
            <Button asChild size="lg" className="w-full">
              <Link href="/contact">Book an Appointment</Link>
            </Button>
            <p className="text-sm text-muted">{clinic.phone}</p>
          </div>
        </div>
      </Container>
    </header>
  )
}
