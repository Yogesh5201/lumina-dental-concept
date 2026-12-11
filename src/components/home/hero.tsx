import Link from "next/link"
import { clinic } from "@/lib/data/clinic"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-32 overflow-hidden">
      {/* Background element - extremely subtle */}
      <div className="absolute inset-0 bg-background z-0" />
      <div className="absolute top-0 right-0 w-[50vw] h-[100vh] bg-sage/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 z-0" />
      
      <Container className="relative z-10 flex flex-col items-start max-w-5xl">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-dark mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both">
          MODERN DENTISTRY.<br />
          <span className="italic text-sage/80">NATURALLY BEAUTIFUL</span><br />
          SMILES.
        </h1>
        
        <p className="max-w-xl text-lg md:text-xl text-muted leading-relaxed mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 fill-mode-both">
          {clinic.description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/contact">Book an Appointment</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <Link href="/treatments">Explore Treatments</Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
