"use client"

import * as React from "react"
import { Container } from "@/components/ui/container"
import { MoveLeft, MoveRight } from "lucide-react"

export function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = React.useState(50)
  const [isDragging, setIsDragging] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100)
    setSliderPosition(percentage)
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return
    handleMove(e.clientX)
  }

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return
    handleMove(e.touches[0].clientX)
  }

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", () => setIsDragging(false))
      window.addEventListener("touchmove", handleTouchMove, { passive: false })
      window.addEventListener("touchend", () => setIsDragging(false))
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseup", () => setIsDragging(false))
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", () => setIsDragging(false))
    }
  }, [isDragging])

  return (
    <section className="py-32 overflow-hidden bg-background">
      <Container>
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-dark mb-6 tracking-tight">
            Real changes. Thoughtfully planned.
          </h2>
          <p className="text-muted max-w-2xl text-lg">
            See the transformative power of modern cosmetic and restorative dentistry. 
            Drag the slider to compare before and after.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div 
            ref={containerRef}
            className="relative w-full aspect-[4/3] md:aspect-[16/9] bg-muted/20 rounded-xl overflow-hidden cursor-ew-resize select-none shadow-sm"
            onMouseDown={(e) => {
              setIsDragging(true)
              handleMove(e.clientX)
            }}
            onTouchStart={(e) => {
              setIsDragging(true)
              handleMove(e.touches[0].clientX)
            }}
          >
            {/* After Image (Background) */}
            <div className="absolute inset-0 bg-dark w-full h-full flex items-center justify-center text-background/50 font-serif text-2xl">
              {/* In a real app, this would be an optimized next/image */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
              <span className="absolute bottom-6 right-6 font-medium text-sm tracking-wide bg-dark/50 backdrop-blur-sm px-4 py-1.5 rounded-full z-10 text-white">AFTER</span>
            </div>

            {/* Before Image (Foreground/Clipped) */}
            <div 
              className="absolute inset-0 bg-sage w-full h-full flex items-center justify-center text-background/50 font-serif text-2xl"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1598256989800-fea5f6c442fa?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center grayscale-[30%]" />
              <span className="absolute bottom-6 left-6 font-medium text-sm tracking-wide bg-dark/50 backdrop-blur-sm px-4 py-1.5 rounded-full z-10 text-white">BEFORE</span>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.3)] z-20"
              style={{ left: `calc(${sliderPosition}% - 2px)` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-110">
                <MoveLeft className="w-4 h-4 text-dark" />
                <MoveRight className="w-4 h-4 text-dark" />
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-muted/60 mt-4">
            *Results vary by patient. Imagery is illustrative demo content.
          </p>
        </div>
      </Container>
    </section>
  )
}
