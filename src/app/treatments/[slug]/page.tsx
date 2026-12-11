import { notFound } from "next/navigation"
import Link from "next/link"
import { treatments } from "@/lib/data/treatments"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"

export function generateStaticParams() {
  return treatments.map((t) => ({
    slug: t.slug,
  }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const treatment = treatments.find((t) => t.slug === params.slug)
  if (!treatment) return { title: "Treatment Not Found" }

  return {
    title: `${treatment.name} | Lumina Dental`,
    description: treatment.description,
  }
}

export default function TreatmentDetail({ params }: { params: { slug: string } }) {
  const treatment = treatments.find((t) => t.slug === params.slug)

  if (!treatment) {
    notFound()
  }

  return (
    <article className="pb-32">
      {/* Hero */}
      <header className="bg-dark text-background py-24 md:py-32">
        <Container>
          <div className="max-w-4xl">
            <h1 className="font-serif text-5xl md:text-7xl mb-6">{treatment.name}</h1>
            <p className="text-xl md:text-2xl text-background/80 leading-relaxed mb-10">
              {treatment.description}
            </p>
            <Button asChild variant="sage" size="lg">
              <Link href="/contact">Book an Appointment</Link>
            </Button>
          </div>
        </Container>
      </header>

      {/* Content */}
      <Container className="py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 flex flex-col gap-16">
            
            <section>
              <h2 className="font-serif text-3xl text-dark mb-6">Who is it for?</h2>
              <p className="text-lg text-muted leading-relaxed">{treatment.whoIsItFor}</p>
            </section>

            <section>
              <h2 className="font-serif text-3xl text-dark mb-8">The Process</h2>
              <div className="flex flex-col gap-8">
                {treatment.process.map((step, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="text-sage font-serif text-3xl pt-1 opacity-50 group-hover:opacity-100 transition-opacity">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="font-medium text-xl text-dark mb-2">{step.title}</h3>
                      <p className="text-muted leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>

          <aside className="lg:col-span-4 flex flex-col gap-10">
            <div className="bg-muted/10 p-8 rounded-xl">
              <h3 className="font-serif text-2xl text-dark mb-6">Benefits</h3>
              <ul className="flex flex-col gap-4">
                {treatment.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex gap-3 text-muted">
                    <span className="text-sage mt-1">✦</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {treatment.technology && (
              <div className="bg-dark text-background p-8 rounded-xl">
                <h3 className="font-serif text-xl mb-4">Modern Technology</h3>
                <ul className="flex flex-col gap-2 text-background/70 text-sm">
                  {treatment.technology.map((tech, idx) => (
                    <li key={idx}>• {tech}</li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Container>
    </article>
  )
}
