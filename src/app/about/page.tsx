import { Container } from "@/components/ui/container"
import { clinic } from "@/lib/data/clinic"
import Image from "next/image"

export const metadata = {
  title: "Our Story | Lumina Dental",
  description: "Learn about Lumina Dental's philosophy, team, and state-of-the-art facility.",
}

export default function AboutPage() {
  return (
    <div className="pb-32">
      <section className="bg-muted/10 py-24">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl md:text-6xl text-dark mb-6">Our Philosophy</h1>
            <p className="text-xl text-muted leading-relaxed">
              {clinic.description} We believe that exceptional dental care should be transparent, comfortable, and tailored to you.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-[4/3] bg-muted/20 rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-sage/10" />
            </div>
            <div className="flex flex-col gap-8">
              <h2 className="font-serif text-4xl text-dark">A Space Designed for Comfort</h2>
              <p className="text-lg text-muted leading-relaxed">
                We've thoughtfully designed our clinic to remove the anxiety traditionally associated with dental visits. From the moment you walk in, you'll experience a calm, modern environment that feels more like a wellness studio than a clinical office.
              </p>
              <p className="text-lg text-muted leading-relaxed">
                By investing in the latest digital technology—such as 3D scanners and guided surgery systems—we ensure that your treatments are not only more precise but also significantly more comfortable and faster.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
