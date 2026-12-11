export interface Testimonial {
  id: string;
  patientName: string;
  treatment: string;
  review: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "test1",
    patientName: "E. Roberts",
    treatment: "Cosmetic Dentistry",
    review: "From my first consultation, everything felt clear and comfortable. The team is incredible and the results speak for themselves.",
    rating: 5
  },
  {
    id: "test2",
    patientName: "M. Davis",
    treatment: "Dental Implants",
    review: "I was extremely anxious about the implant process, but Dr. Chen and the staff made it completely painless. Highly recommend Lumina Dental.",
    rating: 5
  },
  {
    id: "test3",
    patientName: "S. Lee",
    treatment: "Veneers",
    review: "A truly premium experience. The attention to detail during my smile makeover was outstanding.",
    rating: 5
  }
];
