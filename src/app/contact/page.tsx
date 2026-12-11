"use client"

import * as React from "react"
import { clinic } from "@/lib/data/clinic"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 1500)
  }

  return (
    <div className="pb-32">
      <section className="bg-muted/10 py-24">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl md:text-6xl text-dark mb-6">Contact & Booking</h1>
            <p className="text-xl text-muted leading-relaxed">
              We look forward to welcoming you to Lumina Dental. Schedule your visit below.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Booking Form */}
          <div className="bg-white border border-dark/10 p-8 md:p-12 rounded-2xl shadow-sm">
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center text-center py-16 h-full">
                <div className="w-16 h-16 bg-sage/20 text-sage rounded-full flex items-center justify-center mb-6 text-2xl">✓</div>
                <h3 className="font-serif text-3xl text-dark mb-4">Request Sent</h3>
                <p className="text-muted text-lg mb-8">
                  Thank you. Our reception team will contact you shortly to confirm your appointment time.
                </p>
                <Button onClick={() => setIsSuccess(false)} variant="outline">Book Another Visit</Button>
              </div>
            ) : (
              <>
                <h2 className="font-serif text-3xl text-dark mb-8">Request an Appointment</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="firstName" className="text-sm font-medium text-dark/80">First Name</label>
                      <input required type="text" id="firstName" className="h-12 px-4 rounded-md border border-dark/20 focus:outline-none focus:ring-1 focus:ring-sage" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="lastName" className="text-sm font-medium text-dark/80">Last Name</label>
                      <input required type="text" id="lastName" className="h-12 px-4 rounded-md border border-dark/20 focus:outline-none focus:ring-1 focus:ring-sage" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-medium text-dark/80">Email</label>
                      <input required type="email" id="email" className="h-12 px-4 rounded-md border border-dark/20 focus:outline-none focus:ring-1 focus:ring-sage" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-sm font-medium text-dark/80">Phone</label>
                      <input required type="tel" id="phone" className="h-12 px-4 rounded-md border border-dark/20 focus:outline-none focus:ring-1 focus:ring-sage" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="treatment" className="text-sm font-medium text-dark/80">Reason for Visit</label>
                    <select id="treatment" className="h-12 px-4 rounded-md border border-dark/20 focus:outline-none focus:ring-1 focus:ring-sage bg-white">
                      <option>General Check-up</option>
                      <option>Cosmetic Consultation</option>
                      <option>Dental Implants</option>
                      <option>Emergency</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-dark/80 mb-2">Preferred Time</label>
                    <div className="flex flex-wrap gap-3">
                      {["Morning", "Afternoon", "Evening"].map(time => (
                        <label key={time} className="flex-1 min-w-[100px]">
                          <input type="radio" name="preferredTime" value={time} className="peer sr-only" />
                          <div className="h-12 flex items-center justify-center border border-dark/20 rounded-md cursor-pointer peer-checked:bg-sage peer-checked:text-white peer-checked:border-sage transition-colors">
                            {time}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? "Sending Request..." : "Request Appointment"}
                    </Button>
                    <p className="text-xs text-muted text-center mt-4">
                      This is a fictional demo site. Do not enter real medical data.
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-12 pt-4">
            <div>
              <h3 className="font-serif text-2xl text-dark mb-6">Location</h3>
              <p className="text-lg text-muted mb-2">{clinic.address}</p>
              <p className="text-lg text-muted">{clinic.city}, {clinic.state} {clinic.zip}</p>
              <div className="mt-6 aspect-video bg-muted/20 rounded-xl w-full flex items-center justify-center text-muted">
                [Map Placeholder]
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-dark mb-6">Direct Contact</h3>
              <div className="flex flex-col gap-4 text-lg">
                <a href={`tel:${clinic.phone}`} className="text-sage hover:text-sage/80 transition-colors font-medium">{clinic.phone}</a>
                <a href={`mailto:${clinic.email}`} className="text-dark hover:text-sage transition-colors">{clinic.email}</a>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </div>
  )
}
