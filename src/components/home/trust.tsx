import { Container } from "@/components/ui/container"

const metrics = [
  { label: "Patient Rating", value: "4.9/5" },
  { label: "Happy Patients", value: "2,000+" },
  { label: "Years Experience", value: "15+" },
  { label: "Technology", value: "Modern" },
]

export function TrustSection() {
  return (
    <section className="py-24 bg-dark text-background">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-8">
              A different kind of dental experience.
            </h2>
            <p className="text-background/70 text-lg leading-relaxed max-w-xl">
              We believe in patient-first care powered by modern technology. From transparent treatment planning to a comfortable environment, every detail is designed around you.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-x-12 gap-y-10 w-full lg:w-auto">
            {metrics.map((metric, i) => (
              <div key={i} className="flex flex-col gap-2">
                <span className="font-serif text-4xl md:text-5xl tracking-tight text-sage">{metric.value}</span>
                <span className="text-sm font-medium tracking-wide text-background/60 uppercase">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
