import { useState } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { EmailGate } from "@/components/landing/EmailGate"
import { DonateSection } from "@/components/landing/DonateSection"
import { indicators, AVAILABLE_INDICATOR_SLUG } from "@/data/indicators"
import { Download } from "lucide-react"

const INTRO_IMAGE = "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=700&h=500&fit=crop"

export function LandingPage() {
  const [showAllIndicators, setShowAllIndicators] = useState(false)

  return (
    <>
      {/* Hero – white */}
      <section className="bg-white py-24 sm:py-36 md:py-40">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Free trading indicators for NinjaTrader
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl md:text-2xl">
            Clean, focused tools to see volume, delta, and key levels—without the clutter.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-10 inline-flex h-12 gap-2 px-8 text-base font-semibold sm:h-14 sm:px-10 sm:text-lg"
            style={{ backgroundColor: "var(--brand-blue)", color: "#fff", border: "none" }}
          >
            <a href="#products">Explore indicators</a>
          </Button>
        </div>
      </section>

      {/* Intro – whitesmoke */}
      <section className="border-y border-border/40 bg-neutral-50 py-20">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="space-y-4">
              <p className="text-muted-foreground text-lg leading-relaxed">
                Hi, I’m Adam — a developer and a beginner trader.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                The biggest challenge on my trading journey has been building a solid strategy and dealing with the fact that almost everything on NinjaTrader seems to come with a subscription or a $200+ price tag for indicators.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                That’s why I built this site.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                Everything here is free.<br />
                No subscriptions.<br />
                No lock-in.<br />
                No tricks.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I’m sharing simple, readable indicators, whether you just want to upgrade your game or use them definitely, everything is free, open sourced.
                I specialize in order flow trading, but more indicators are coming soon!
              </p>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-border bg-muted/50">
              <img
                src={INTRO_IMAGE}
                alt="Charts and analysis"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products – white, cards with distinct bg */}
      <section id="products" className="bg-white py-20">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Indicators</h2>
          <p className="mt-2 text-muted-foreground">
            Click through for details and download. One email unlocks all.
          </p>

          <div className="relative mt-12">
            <div
              className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${!showAllIndicators ? "min-h-[480px]" : ""}`}
            >
              {indicators.map((ind, index) => {
                const isBlurred = !showAllIndicators && index >= 3
                const isAvailable = ind.slug === AVAILABLE_INDICATOR_SLUG
                return (
                  <div
                    key={ind.slug}
                    className={`transition-all duration-300 ${isBlurred ? "pointer-events-none select-none" : ""} ${!isAvailable ? "opacity-65" : ""}`}
                    style={isBlurred ? { filter: "blur(4px)", opacity: 0.7 } : undefined}
                  >
                    <div className="grid min-h-[420px] grid-rows-[1fr_1fr] overflow-hidden rounded-xl border-0 bg-neutral-50 shadow-sm">
                      {/* Image: 50% height, flush to container edges */}
                      <div className="relative min-h-0 w-full overflow-hidden bg-muted">
                        <img
                          src={ind.images[0] ?? ""}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                        {!isAvailable && (
                          <div
                            className="absolute inset-0 bg-neutral-900/30"
                            aria-hidden
                          />
                        )}
                      </div>
                      <div className="flex min-h-0 flex-col">
                      <CardHeader className="px-5 pt-5">
                        <CardTitle className="text-xl font-bold leading-tight sm:text-2xl">
                          {ind.name}
                        </CardTitle>
                        <CardDescription className="text-sm">{ind.tagline}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 px-5">
                        <p className="text-sm text-muted-foreground">{ind.description}</p>
                      </CardContent>
                      <CardFooter className="px-5 pb-5">
                        {isAvailable ? (
                          <Button
                            asChild
                            className="w-full gap-2 border-0 font-medium"
                            size="default"
                            style={{ backgroundColor: "var(--brand-orange)", color: "#fff" }}
                          >
                            <Link to={`/product/${ind.slug}`}>
                              Get indicator
                              <Download className="size-4" />
                            </Link>
                          </Button>
                        ) : (
                          <span className="flex w-full items-center justify-center rounded-md border border-border bg-muted/50 py-2.5 text-sm font-medium text-muted-foreground">
                            Coming soon
                          </span>
                        )}
                      </CardFooter>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {!showAllIndicators && (
              <div className="absolute bottom-0 left-0 right-0 flex justify-center pt-8">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 font-semibold"
                  style={{ borderColor: "var(--brand-blue)", color: "var(--brand-blue)" }}
                  onClick={() => setShowAllIndicators(true)}
                >
                  Show all indicators
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Get the indicators – whitesmoke */}
      <section className="border-t border-border/40 bg-neutral-50 py-24">
        <div className="container mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Get the indicators</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Enter your email and we’ll send you the download link. No spam, no paywall. We’ll remember you on this device so you won’t have to enter it again.
          </p>
          <div className="mt-10 flex justify-center">
            <EmailGate buttonText="Send download link" />
          </div>
        </div>
      </section>

      <DonateSection />
    </>
  )
}
