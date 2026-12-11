import Link from "next/link"
import { blogPosts } from "@/lib/data/blog"
import { Container } from "@/components/ui/container"
import { ArrowRight } from "lucide-react"

export const metadata = {
  title: "Journal | Lumina Dental",
  description: "Read our latest articles on dental health, cosmetic dentistry, and patient care.",
}

export default function BlogPage() {
  return (
    <div className="pb-32">
      <section className="bg-muted/10 py-24">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl md:text-6xl text-dark mb-6">Journal</h1>
            <p className="text-xl text-muted leading-relaxed">
              Insights and advice from our experts to help you maintain a naturally beautiful smile.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {blogPosts.map((post) => (
              <Link 
                href={`/blog/${post.slug}`} 
                key={post.slug}
                className="group flex flex-col gap-6"
              >
                <div className="aspect-[4/3] bg-muted/20 rounded-xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-sage/5 transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div>
                  <div className="flex gap-4 text-xs font-medium text-sage uppercase tracking-wider mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-dark mb-3 group-hover:text-sage transition-colors">{post.title}</h3>
                  <p className="text-muted leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-dark font-medium group-hover:text-sage transition-colors">
                    Read Article
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  )
}
