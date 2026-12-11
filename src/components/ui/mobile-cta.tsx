"use client"

import * as React from "react"
import Link from "next/link"
import { Phone } from "lucide-react"
import { clinic } from "@/lib/data/clinic"

export function MobileCta() {
  const [isVisible, setIsVisible] = React.useState(true)
  const lastScrollY = React.useRef(0)

  // Hide CTA when scrolling down to prevent obstructing content, show when scrolling up
  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY.current && currentScrollY > 200) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      lastScrollY.current = currentScrollY
    }
    
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-40 p-4 lg:hidden transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${
        isVisible ? "translate-y-0" : "translate-y-[150%]"
      }`}
    >
      <div className="bg-dark/95 backdrop-blur-md rounded-lg shadow-lg p-1.5 flex gap-1 items-center border border-white/10">
        <a 
          href={`tel:${clinic.phone}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 text-background font-medium text-sm hover:bg-white/10 rounded-md transition-colors"
        >
          <Phone className="h-4 w-4" />
          <span>Call Clinic</span>
        </a>
        <div className="w-[1px] h-8 bg-white/20" />
        <Link 
          href="/contact"
          className="flex-1 flex items-center justify-center py-3 px-4 bg-sage text-background font-medium text-sm rounded-md shadow-sm hover:bg-sage/90 transition-colors"
        >
          Book Visit
        </Link>
      </div>
    </div>
  )
}
