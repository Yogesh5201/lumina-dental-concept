export interface Treatment {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  whoIsItFor: string;
  process: { step: string; title: string; description: string }[];
  benefits: string[];
  technology?: string[];
  faqs: { question: string; answer: string }[];
  relatedTreatments?: string[];
}

export const treatments: Treatment[] = [
  {
    id: "t1",
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortDescription: "Enhance your natural smile with our premium cosmetic treatments.",
    description: "Our cosmetic dentistry focuses on improving the appearance of your teeth and smile while maintaining optimal oral health. From subtle changes to major repairs, we offer a range of procedures tailored to your goals.",
    whoIsItFor: "Individuals looking to improve the color, alignment, spacing, or overall appearance of their teeth.",
    process: [
      { step: "01", title: "Consultation", description: "We discuss your goals and evaluate your current smile." },
      { step: "02", title: "Treatment Planning", description: "Using digital imaging, we design your new smile." },
      { step: "03", title: "Procedure", description: "Your customized treatment is carefully performed." },
      { step: "04", title: "Follow-up", description: "We ensure you are completely satisfied with the results." }
    ],
    benefits: [
      "Enhanced self-confidence",
      "Natural-looking results",
      "Stain-resistant materials",
      "Long-lasting durability"
    ],
    technology: ["3D Digital Scanners", "Digital Smile Design"],
    faqs: [
      { question: "Is cosmetic dentistry painful?", answer: "Most procedures are minimally invasive and pain-free with local anesthesia." },
      { question: "How long do results last?", answer: "With proper care, cosmetic treatments like veneers can last 10-15 years or longer." }
    ],
    relatedTreatments: ["veneers", "teeth-whitening"]
  },
  {
    id: "t2",
    slug: "dental-implants",
    name: "Dental Implants",
    shortDescription: "Permanent, natural-looking solutions for missing teeth.",
    description: "Dental implants are the standard of care for replacing missing teeth. They look, feel, and function like natural teeth, preserving your jawbone and restoring full function.",
    whoIsItFor: "Patients missing one or more teeth who have adequate bone density.",
    process: [
      { step: "01", title: "Consultation & 3D Scan", description: "Precise evaluation of your bone structure." },
      { step: "02", title: "Placement", description: "The titanium implant is gently placed in the jaw." },
      { step: "03", title: "Healing", description: "The implant integrates with your bone over a few months." },
      { step: "04", title: "Restoration", description: "A custom crown is attached, completing your smile." }
    ],
    benefits: [
      "Prevents bone loss",
      "Functions like natural teeth",
      "Does not rely on adjacent teeth",
      "Permanent solution"
    ],
    technology: ["CBCT 3D Imaging", "Guided Implant Surgery"],
    faqs: [
      { question: "What is the success rate?", answer: "Dental implants have a success rate of up to 98%." },
      { question: "How long is the recovery?", answer: "Initial healing takes a few days, while full bone integration takes several months." }
    ]
  },
  {
    id: "t3",
    slug: "veneers",
    name: "Veneers",
    shortDescription: "Custom-crafted porcelain shells for a flawless smile.",
    description: "Veneers are ultra-thin, custom-made porcelain shells bonded to the front of your teeth. They are the perfect solution for transforming chipped, stained, or misaligned teeth.",
    whoIsItFor: "Those wanting a complete smile makeover or to fix specific aesthetic imperfections.",
    process: [
      { step: "01", title: "Consultation", description: "Smile design and shade selection." },
      { step: "02", title: "Preparation", description: "Minimal preparation of the natural teeth." },
      { step: "03", title: "Fabrication", description: "Custom crafting in our premium lab." },
      { step: "04", title: "Bonding", description: "Permanent placement of your new veneers." }
    ],
    benefits: [
      "Stain-resistant",
      "Customizable shade and shape",
      "Minimal tooth alteration",
      "Immediate transformation"
    ],
    faqs: [
      { question: "Do veneers look natural?", answer: "Yes, our porcelain mimics the light-reflecting properties of natural teeth perfectly." }
    ]
  },
  {
    id: "t4",
    slug: "general-dentistry",
    name: "General Dentistry",
    shortDescription: "Comprehensive care to maintain your natural smile.",
    description: "Preventative and restorative care to keep your teeth and gums healthy for life.",
    whoIsItFor: "Everyone needing routine care, check-ups, and essential treatments.",
    process: [
      { step: "01", title: "Exam", description: "Comprehensive evaluation." },
      { step: "02", title: "Cleaning", description: "Professional hygiene." },
      { step: "03", title: "Planning", description: "Addressing any identified issues." },
      { step: "04", title: "Maintenance", description: "Scheduling your next preventative visit." }
    ],
    benefits: ["Maintains oral health", "Prevents complex issues", "Keeps smile bright"],
    faqs: []
  }
];
