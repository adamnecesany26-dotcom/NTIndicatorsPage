import { useState } from "react"
import { indicators, getIndicatorBySlug } from "@/data/indicators"
import { cn } from "@/lib/utils"

const TUTORIAL_CONTENT: Record<string, { title: string; body: React.ReactNode }> = {
  "volume-profile": {
    title: "Volume Profile",
    body: (
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-foreground">What is Volume Profile?</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Volume Profile shows how much volume traded at each price level over a given period. Unlike
            a standard volume bar (which shows volume per time interval), the profile shows volume per
            price. So you see where the market actually traded—not just when. The result is a histogram
            drawn along the price axis, usually on the left or right side of the chart.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Key concepts</h2>
          <ul className="mt-3 space-y-3 text-muted-foreground">
            <li>
              <strong className="text-foreground">Point of Control (POC)</strong> — The price level with
              the highest volume. Often acts as a magnet for price and as support or resistance.
            </li>
            <li>
              <strong className="text-foreground">Value Area</strong> — A band around the POC that
              contains a set percentage of total volume (e.g. 70%). Traders use it to define
              “fair value” and look for moves outside the value area as potential breakouts or
              mean-reversion setups.
            </li>
            <li>
              <strong className="text-foreground">High / Low volume nodes</strong> — Areas with a lot
              of volume often hold as levels; thin areas (low volume nodes) can be broken through
              quickly.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">How to use it in NinjaTrader</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Add the indicator to your chart from the Indicators window. Choose the session or period
            you want to profile (e.g. RTH, ETH, or a fixed number of bars). The profile will plot
            either on the left or right side of the chart—pick the side that doesn’t cover your
            price action. Use a higher timeframe (e.g. daily or session) to find key levels, then
            switch to a lower timeframe to time entries. Many traders watch for price to return to
            the POC or value area before taking a trade.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Tips</h2>
          <ul className="mt-3 list-inside list-disc space-y-2 text-muted-foreground">
            <li>Use session or daily profile for intraday to keep levels clean and relevant.</li>
            <li>Combine with order flow or delta: look for absorption or imbalance near POC.</li>
            <li>Value area high (VAH) and value area low (VAL) often act as short-term support/resistance.</li>
          </ul>
        </section>
      </div>
    ),
  },
  "order-flow-delta": {
    title: "Order Flow Delta",
    body: (
      <p className="text-muted-foreground">
        Tutorial content for Order Flow Delta is coming soon. Check back later or use the indicator
        description on its product page.
      </p>
    ),
  },
  "session-high-low": {
    title: "Session High / Low",
    body: (
      <p className="text-muted-foreground">
        Tutorial content for Session High / Low is coming soon. Check back later or use the indicator
        description on its product page.
      </p>
    ),
  },
  "vwap-bands": {
    title: "VWAP Bands",
    body: (
      <p className="text-muted-foreground">
        Tutorial content for VWAP Bands is coming soon.
      </p>
    ),
  },
  "footprint-chart": {
    title: "Footprint Chart",
    body: (
      <p className="text-muted-foreground">
        Tutorial content for Footprint Chart is coming soon.
      </p>
    ),
  },
  "volume-cluster": {
    title: "Volume Cluster",
    body: (
      <p className="text-muted-foreground">
        Tutorial content for Volume Cluster is coming soon.
      </p>
    ),
  },
}

export function TutorialPage() {
  const [selectedSlug, setSelectedSlug] = useState<string>(() => indicators[0]?.slug ?? "volume-profile")
  const indicator = getIndicatorBySlug(selectedSlug)
  const content = TUTORIAL_CONTENT[selectedSlug] ?? TUTORIAL_CONTENT["volume-profile"]

  return (
    <div className="min-h-[60vh] bg-white">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">How the indicators work</h1>
        <p className="mt-2 text-muted-foreground">
          Choose an indicator in the sidebar to see usage and know-how.
        </p>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:gap-12">
          {/* Sidebar – list of indicators */}
          <aside className="shrink-0 lg:w-56">
            <nav className="sticky top-24 space-y-1 rounded-lg border border-border bg-neutral-50 p-2">
              {indicators.map((ind) => (
                <button
                  key={ind.slug}
                  type="button"
                  onClick={() => setSelectedSlug(ind.slug)}
                  className={cn(
                    "w-full rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors",
                    selectedSlug === ind.slug
                      ? "bg-white text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-white/80 hover:text-foreground"
                  )}
                >
                  {ind.name}
                </button>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="min-w-0 flex-1">
            {indicator && (
              <div className="rounded-lg border border-border bg-neutral-50/50 p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-foreground">{content.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{indicator.tagline}</p>
                <div className="mt-6">{content.body}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
