import Link from "next/link"
import { dentists } from "@/lib/data/dentists"
import { Container } from "@/components/ui/container"
import { ArrowRight } from "lucide-react"

export const metadata = {
  title: "Our Dentists | Lumina Dental",
  description: "Meet our team of experienced and specialized dentists in Austin, Texas.",
}

export default function DentistsPage() {
  return (
    <div className="pb-32">
      {/* Header */}
      <section className="bg-muted/10 py-24">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl md:text-6xl text-dark mb-6">Our Specialists</h1>
            <p className="text-xl text-muted leading-relaxed">
              Our clinic is home to leading specialists in cosmetic dentistry, implantology, and preventative care.
            </p>
          </div>
        </Container>
      </section>

      {/* Dentists List */}
      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {dentists.map((dentist) => (
              <Link 
                href={`/dentists/${dentist.slug}`} 
                key={dentist.id}
                className="group flex flex-col md:flex-row gap-8 items-start border-b border-dark/10 pb-16"
              >
                <div className="w-full md:w-2/5 aspect-[3/4] bg-muted/20 rounded-xl overflow-hidden relative">
                   <div className="absolute inset-0 bg-sage/10 transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="w-full md:w-3/5 pt-4">
                  <h3 className="font-serif text-3xl text-dark mb-2">{dentist.name}</h3>
                  <p className="text-sage font-medium mb-6">{dentist.role}</p>
                  <p className="text-muted leading-relaxed mb-8 line-clamp-3">
                    {dentist.bio}
                  </p>
                  <div className="flex items-center text-dark font-medium group-hover:text-sage transition-colors">
                    View Profile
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
