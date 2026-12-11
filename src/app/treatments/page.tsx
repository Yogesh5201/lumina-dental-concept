import Link from "next/link"
import { treatments } from "@/lib/data/treatments"
import { Container } from "@/components/ui/container"
import { ArrowRight } from "lucide-react"

export default function TreatmentsPage() {
  return (
    <div className="pb-32">
      {/* Header */}
      <section className="bg-muted/10 py-24">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl md:text-6xl text-dark mb-6">Our Treatments</h1>
            <p className="text-xl text-muted leading-relaxed">
              Comprehensive dental care designed around your comfort and health. From routine maintenance to complete smile makeovers.
            </p>
          </div>
        </Container>
      </section>

      {/* Treatments List */}
      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {treatments.map((treatment) => (
              <Link 
                href={`/treatments/${treatment.slug}`} 
                key={treatment.id}
                className="group block border border-dark/10 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-1 bg-background"
              >
                <div className="h-48 bg-muted/20 w-full overflow-hidden">
                  <div className="w-full h-full bg-sage/10 transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-8">
                  <h3 className="font-serif text-2xl text-dark mb-3">{treatment.name}</h3>
                  <p className="text-muted mb-6 leading-relaxed">
                    {treatment.shortDescription}
                  </p>
                  <div className="flex items-center text-sage font-medium group-hover:text-dark transition-colors">
                    Learn more
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  )
}
