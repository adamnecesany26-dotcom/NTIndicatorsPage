import { useParams, Link } from "react-router-dom"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmailGate } from "@/components/landing/EmailGate"
import { DonateSection } from "@/components/landing/DonateSection"
import { getIndicatorBySlug, AVAILABLE_INDICATOR_SLUG } from "@/data/indicators"
import { ArrowLeft, Check, BookOpen } from "lucide-react"

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const indicator = slug ? getIndicatorBySlug(slug) : undefined

  if (!indicator) {
    return (
      <div className="container mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-foreground">Indicator not found</h1>
        <p className="mt-2 text-muted-foreground">We couldn’t find that indicator.</p>
        <Button asChild variant="outline" className="mt-6" size="sm">
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="container mx-auto max-w-5xl px-4 py-8">
        <Button asChild variant="ghost" size="sm" className="mb-6 gap-1">
          <Link to="/">
            <ArrowLeft className="size-4" />
            All indicators
          </Link>
        </Button>

        {/* Layout: left = gallery, right = title + description */}
        <div className="grid gap-10 lg:grid-cols-[1fr,1fr] lg:gap-16">
          {/* Left – image gallery */}
          <div className="order-2 lg:order-1">
            {indicator.images.length > 0 ? (
              <Carousel className="w-full rounded-xl border border-border bg-muted/30 overflow-hidden">
                <CarouselContent>
                  {indicator.images.map((src, i) => (
                    <CarouselItem key={i}>
                      <img
                        src={src}
                        alt={`${indicator.name} screenshot ${i + 1}`}
                        className="aspect-video w-full object-cover"
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </Carousel>
            ) : (
              <div className="aspect-video w-full rounded-xl border border-border bg-muted/50" />
            )}
          </div>

          {/* Right – title, tagline, description, features, how to use, download */}
          <div className="order-1 flex flex-col lg:order-2">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {indicator.name}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">{indicator.tagline}</p>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              {indicator.longDescription}
            </p>
            <ul className="mt-6 space-y-2">
              {indicator.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-muted-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {/* How to use – link to Tutorial */}
            <div className="mt-8 rounded-lg border border-border bg-muted/20 p-4">
              <Link
                to="/tutorial"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:opacity-90"
                style={{ color: "var(--brand-blue)" }}
              >
                <BookOpen className="size-4" />
                How to use this indicator
              </Link>
              <p className="mt-1 text-sm text-muted-foreground">
                Full know-how and usage guide for all indicators on the Tutorial page.
              </p>
            </div>

            {/* Download card – only for available indicator */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Download for free</CardTitle>
                {indicator.slug === AVAILABLE_INDICATOR_SLUG ? (
                  <p className="text-sm text-muted-foreground">
                    Enter your email once to get the link. We’ll remember you on this device so you won’t need to enter it again on other indicators.
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    This indicator is not yet available for download.
                  </p>
                )}
              </CardHeader>
              <CardContent>
                {indicator.slug === AVAILABLE_INDICATOR_SLUG ? (
                  <EmailGate label="Your email" buttonText="Get download" compact />
                ) : (
                  <span className="inline-flex items-center rounded-md border border-border bg-muted/50 px-4 py-2.5 text-sm font-medium text-muted-foreground">
                    Coming soon
                  </span>
                )}
              </CardContent>
            </Card>

            {/* Feedback – only for Volume Profile */}
            {indicator.slug === AVAILABLE_INDICATOR_SLUG && (
              <div className="mt-6 rounded-lg border border-border bg-muted/20 p-4">
                <h3 className="font-semibold text-foreground">Want to write me a feedback?</h3>
                <p className="mt-1 text-sm text-muted-foreground">What I should adjust with this indicator?</p>
                <a
                  href="mailto:indicatorsbyadam@gmail.com"
                  className="mt-2 block text-sm font-medium text-primary hover:underline"
                >
                  indicatorsbyadam@gmail.com
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <DonateSection />
    </>
  )
}
