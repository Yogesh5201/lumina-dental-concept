import { Container } from "@/components/ui/container"

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Container className="flex flex-col items-center justify-center text-center">
        {/* Simple elegant CSS pulse/fade loader */}
        <div className="w-16 h-16 border-2 border-sage border-t-transparent rounded-full animate-spin mb-8" />
        <h2 className="font-serif text-2xl text-dark tracking-tight animate-pulse">
          Loading...
        </h2>
      </Container>
    </div>
  )
}
