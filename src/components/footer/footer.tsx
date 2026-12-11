import Link from "next/link"
import { clinic } from "@/lib/data/clinic"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-background pt-20 pb-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6 lg:pr-8">
            <Link href="/" className="font-serif text-2xl tracking-tighter">
              {clinic.name.toUpperCase()}
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              {clinic.description}
            </p>
            <Button asChild variant="sage" className="w-fit mt-2">
              <Link href="/contact">Book your visit</Link>
            </Button>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-background">Clinic</h4>
            <ul className="flex flex-col gap-4 text-sm text-background/70">
              <li><Link href="/treatments" className="hover:text-background transition-colors">Treatments</Link></li>
              <li><Link href="/about" className="hover:text-background transition-colors">Our Story</Link></li>
              <li><Link href="/dentists" className="hover:text-background transition-colors">Dentists</Link></li>
              <li><Link href="/reviews" className="hover:text-background transition-colors">Patient Stories</Link></li>
              <li><Link href="/blog" className="hover:text-background transition-colors">Journal</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-background">Contact</h4>
            <ul className="flex flex-col gap-4 text-sm text-background/70">
              <li>{clinic.address}<br />{clinic.city}, {clinic.state} {clinic.zip}</li>
              <li><a href={`tel:${clinic.phone}`} className="hover:text-background transition-colors">{clinic.phone}</a></li>
              <li><a href={`mailto:${clinic.email}`} className="hover:text-background transition-colors">{clinic.email}</a></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-background">Hours</h4>
            <ul className="flex flex-col gap-3 text-sm text-background/70">
              <li className="flex justify-between"><span>Mon-Wed</span> <span>{clinic.hours.monday}</span></li>
              <li className="flex justify-between"><span>Thursday</span> <span>{clinic.hours.thursday}</span></li>
              <li className="flex justify-between"><span>Friday</span> <span>{clinic.hours.friday}</span></li>
              <li className="flex justify-between"><span>Sat-Sun</span> <span>{clinic.hours.saturday}</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-background/50">
          <p>&copy; {currentYear} {clinic.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-background transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-background transition-colors">Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
