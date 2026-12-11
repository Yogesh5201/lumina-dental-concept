"use client"

import * as React from "react"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-24">
      <Container className="flex flex-col items-center justify-center text-center max-w-lg">
        <h1 className="font-serif text-4xl text-dark mb-4">Something went wrong.</h1>
        <p className="text-lg text-muted mb-8">
          We apologize for the inconvenience. Please try refreshing the page or navigating back home.
        </p>
        <Button onClick={() => reset()} variant="outline" size="lg">
          Try again
        </Button>
      </Container>
    </div>
  )
}
