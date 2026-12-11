import Link from "next/link"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-24">
      <Container className="flex flex-col items-center justify-center text-center max-w-xl">
        <h1 className="font-serif text-5xl md:text-6xl text-dark mb-6">
          Looks like this page needs a check-up.
        </h1>
        <p className="text-xl text-muted mb-10">
          The page you are looking for does not exist, has been removed, or is temporarily unavailable.
        </p>
        <Button asChild size="lg">
          <Link href="/">Back Home</Link>
        </Button>
      </Container>
    </div>
  )
}
