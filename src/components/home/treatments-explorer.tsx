"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const categories = [
  {
    id: "whiter",
    label: "Whiter smile",
    title: "Professional Teeth Whitening",
    description: "Remove years of staining with our advanced, safe whitening treatments. We offer both rapid in-clinic solutions and custom take-home kits for a brilliantly bright smile.",
    href: "/treatments/teeth-whitening",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "straighter",
    label: "Straighter teeth",
    title: "Clear Aligners",
    description: "Achieve perfect alignment discreetly. Our custom clear aligner systems guide your teeth into ideal position without the look or feel of traditional metal braces.",
    href: "/treatments/clear-aligners",
    image: "https://images.unsplash.com/photo-1598256989800-fea5f6c442fa?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "missing",
    label: "Replace missing teeth",
    title: "Dental Implants",
    description: "The gold standard for tooth replacement. Implants look, feel, and function exactly like natural teeth, restoring both your confidence and your bite strength.",
    href: "/treatments/dental-implants",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "damaged",
    label: "Repair damaged teeth",
    title: "Veneers & Crowns",
    description: "Restore damaged, chipped, or worn teeth with premium porcelain. We design restorations that perfectly match your natural teeth in both color and translucency.",
    href: "/treatments/veneers",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "healthy",
    label: "Maintain healthy teeth",
    title: "General Dentistry",
    description: "The foundation of a beautiful smile is optimal health. Our preventative care keeps your teeth and gums in perfect condition year after year.",
    href: "/treatments/general-dentistry",
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=1200&auto=format&fit=crop"
  }
]

export function TreatmentsExplorer() {
  const [activeCategory, setActiveCategory] = React.useState(categories[0].id)
  
  const activeContent = React.useMemo(
    () => categories.find(c => c.id === activeCategory) || categories[0],
    [activeCategory]
  )

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Categories List */}
          <div className="w-full lg:w-1/3 flex flex-col gap-8">
            <h2 className="font-serif text-3xl md:text-4xl text-dark">
              What would you like to improve?
            </h2>
            
            <div className="flex flex-col gap-2 relative">
              {/* Highlight background indicator */}
              <div 
                className="absolute left-0 w-full bg-muted/10 rounded-lg transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{
                  height: "3.5rem",
                  top: `${categories.findIndex(c => c.id === activeCategory) * (3.5 + 0.5)}rem`
                }}
              />
              
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "relative h-14 px-6 text-left w-full transition-colors duration-300 font-medium z-10 rounded-lg",
                    activeCategory === category.id 
                      ? "text-dark" 
                      : "text-muted hover:text-dark/80"
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Dynamic Content */}
          <div className="w-full lg:w-2/3">
            <div className="relative aspect-[4/3] sm:aspect-video md:aspect-[21/9] lg:aspect-[16/10] overflow-hidden rounded-2xl bg-muted/20 mb-8">
              {categories.map((category) => (
                <div 
                  key={category.id}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
                    activeCategory === category.id ? "opacity-100 z-10" : "opacity-0 z-0"
                  )}
                >
                  <div 
                    className={cn(
                      "absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] ease-out",
                      activeCategory === category.id ? "scale-100" : "scale-105"
                    )}
                    style={{ backgroundImage: `url('${category.image}')` }}
                  />
                </div>
              ))}
            </div>
            
            <div className="min-h-[180px] flex flex-col items-start gap-4">
              <h3 className="font-serif text-2xl md:text-3xl text-dark">
                {activeContent.title}
              </h3>
              <p className="text-muted leading-relaxed max-w-2xl text-lg">
                {activeContent.description}
              </p>
              
              <Button asChild variant="link" className="mt-4 px-0 h-auto font-medium text-sage hover:text-sage/80 group">
                <Link href={activeContent.href} className="flex items-center gap-2">
                  Learn about {activeContent.title.toLowerCase()}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
          
        </div>
      </Container>
    </section>
  )
}
