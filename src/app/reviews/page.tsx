import { testimonials } from "@/lib/data/testimonials"
import { Container } from "@/components/ui/container"

export const metadata = {
  title: "Patient Stories | Lumina Dental",
  description: "Read reviews and stories from our patients.",
}

export default function ReviewsPage() {
  return (
    <div className="pb-32">
      <section className="bg-muted/10 py-24">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl md:text-6xl text-dark mb-6">Patient Stories</h1>
            <p className="text-xl text-muted leading-relaxed">
              Don't just take our word for it. Hear from our patients about their experiences at Lumina Dental.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white border border-dark/10 p-8 rounded-2xl flex flex-col gap-6 shadow-sm">
                <div className="flex text-sage">
                  {[...Array(t.rating)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-lg text-dark/90 leading-relaxed flex-1">
                  "{t.review}"
                </p>
                <div>
                  <p className="font-medium text-dark">{t.patientName}</p>
                  <p className="text-sm text-muted">{t.treatment}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  )
}
