import { notFound } from "next/navigation"
import Link from "next/link"
import { dentists } from "@/lib/data/dentists"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"

export function generateStaticParams() {
  return dentists.map((d) => ({
    slug: d.slug,
  }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const dentist = dentists.find((d) => d.slug === params.slug)
  if (!dentist) return { title: "Dentist Not Found" }

  return {
    title: `${dentist.name} | Lumina Dental`,
    description: dentist.bio,
  }
}

export default function DentistDetail({ params }: { params: { slug: string } }) {
  const dentist = dentists.find((d) => d.slug === params.slug)

  if (!dentist) {
    notFound()
  }

  return (
    <article className="pb-32 pt-24">
      <Container>
        <div className="flex flex-col md:flex-row gap-16 items-start">
          
          <div className="w-full md:w-1/3">
            <div className="aspect-[3/4] bg-muted/20 w-full rounded-2xl overflow-hidden relative">
              {/* Fallback image placeholder */}
              <div className="absolute inset-0 bg-sage/10 flex items-center justify-center">
                 <span className="font-serif text-6xl text-sage/30">{dentist.name.charAt(4)}</span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-2/3 flex flex-col gap-8 pt-8">
            <div>
              <h1 className="font-serif text-5xl md:text-6xl text-dark mb-4">{dentist.name}</h1>
              <p className="text-xl text-sage font-medium">{dentist.role}</p>
            </div>

            <div className="prose prose-lg text-muted max-w-none">
              <p className="leading-relaxed text-lg">{dentist.bio}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-y border-dark/10">
              <div>
                <h3 className="text-sm uppercase tracking-wider text-dark/50 mb-3">Qualifications</h3>
                <p className="text-dark font-medium">{dentist.qualifications}</p>
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-wider text-dark/50 mb-3">Experience</h3>
                <p className="text-dark font-medium">{dentist.experience}</p>
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-wider text-dark/50 mb-3">Specializations</h3>
                <ul className="text-dark font-medium">
                  {dentist.specializations.map(spec => <li key={spec}>{spec}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-wider text-dark/50 mb-3">Languages</h3>
                <ul className="text-dark font-medium">
                  {dentist.languages.map(lang => <li key={lang}>{lang}</li>)}
                </ul>
              </div>
            </div>

            <div className="pt-4">
              <Button asChild size="lg">
                <Link href="/contact">Book a consultation</Link>
              </Button>
            </div>
          </div>
          
        </div>
      </Container>
    </article>
  )
}
