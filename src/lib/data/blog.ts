export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // HTML or Markdown string for the full post
  date: string;
  author: string;
  readTime: string;
  relatedTreatments?: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "maintain-healthy-teeth",
    title: "How to Maintain Healthy Teeth",
    excerpt: "Discover the daily habits and professional care required to keep your smile naturally beautiful for a lifetime.",
    content: "Detailed content goes here...",
    date: "August 15, 2026",
    author: "Dr. Sarah Mitchell",
    readTime: "4 min read",
    relatedTreatments: ["general-dentistry"]
  },
  {
    slug: "what-to-expect-dental-implant-consultation",
    title: "What to Expect During a Dental Implant Consultation",
    excerpt: "Considering dental implants? Here is a step-by-step guide to your first consultation at Lumina Dental.",
    content: "Detailed content goes here...",
    date: "July 22, 2026",
    author: "Dr. James Chen",
    readTime: "6 min read",
    relatedTreatments: ["dental-implants"]
  },
  {
    slug: "dental-veneers-what-patients-should-know",
    title: "Dental Veneers: What Patients Should Know",
    excerpt: "Everything you need to know about transforming your smile with custom porcelain veneers.",
    content: "Detailed content goes here...",
    date: "June 10, 2026",
    author: "Dr. Sarah Mitchell",
    readTime: "5 min read",
    relatedTreatments: ["veneers", "cosmetic-dentistry"]
  }
];
