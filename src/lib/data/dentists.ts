export interface Dentist {
  id: string;
  slug: string;
  name: string;
  role: string;
  qualifications: string;
  experience: string;
  specializations: string[];
  bio: string;
  languages: string[];
  image: string; // fallback to placeholder if real image not available
}

export const dentists: Dentist[] = [
  {
    id: "d1",
    slug: "sarah-mitchell",
    name: "Dr. Sarah Mitchell",
    role: "Lead Cosmetic & Restorative Dentist",
    qualifications: "DDS, University of Texas Health Science Center",
    experience: "15+ Years",
    specializations: ["Cosmetic Dentistry", "Veneers", "Smile Makeovers"],
    bio: "Dr. Mitchell believes in a conservative, patient-first approach to dentistry. She specializes in creating natural-looking aesthetics through modern digital dentistry.",
    languages: ["English", "Spanish"],
    image: "/images/dentist-1.jpg"
  },
  {
    id: "d2",
    slug: "james-chen",
    name: "Dr. James Chen",
    role: "Implant & Surgical Specialist",
    qualifications: "DMD, Harvard School of Dental Medicine",
    experience: "12+ Years",
    specializations: ["Dental Implants", "Oral Surgery", "Bone Grafting"],
    bio: "Dr. Chen focuses on restoring function and confidence for patients missing teeth. He utilizes advanced 3D imaging for precise, minimally invasive implant placement.",
    languages: ["English", "Mandarin"],
    image: "/images/dentist-2.jpg"
  }
];
