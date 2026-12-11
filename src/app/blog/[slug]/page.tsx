import { notFound } from "next/navigation"
import Link from "next/link"
import { blogPosts } from "@/lib/data/blog"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export function generateStaticParams() {
  return blogPosts.map((p) => ({
    slug: p.slug,
  }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return { title: "Article Not Found" }

  return {
    title: `${post.title} | Lumina Dental Journal`,
    description: post.excerpt,
  }
}

export default function BlogPostDetail({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  return (
    <article className="pb-32 pt-24 bg-background">
      <Container className="max-w-3xl">
        <Link href="/blog" className="inline-flex items-center text-sage hover:text-dark transition-colors mb-12 font-medium">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Journal
        </Link>
        
        <header className="mb-16">
          <div className="flex gap-4 text-sm font-medium text-sage uppercase tracking-wider mb-6">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.author}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-dark leading-tight mb-8">
            {post.title}
          </h1>
          <p className="text-xl text-muted leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        <div className="aspect-[21/9] bg-muted/20 w-full rounded-2xl mb-16 overflow-hidden">
           <div className="w-full h-full bg-sage/10" />
        </div>

        <div className="prose prose-lg text-muted max-w-none mb-16">
          <p>
            This is a placeholder for the full article content. In a production environment, this would be rendered from a CMS or markdown files.
            The content should be structured with semantic headings (h2, h3) and properly formatted text to ensure both readability and SEO value.
          </p>
          <p>
            Our dental professionals at Lumina Dental emphasize the importance of consistent care and utilizing modern technology to maintain optimal oral health.
          </p>
        </div>

        <div className="bg-muted/10 p-10 rounded-2xl flex flex-col items-center text-center">
          <h3 className="font-serif text-3xl text-dark mb-4">Ready to improve your smile?</h3>
          <p className="text-muted mb-8 max-w-md">Schedule a consultation with our experienced team to discuss your dental goals.</p>
          <Button asChild size="lg">
            <Link href="/contact">Book an Appointment</Link>
          </Button>
        </div>
      </Container>
    </article>
  )
}
