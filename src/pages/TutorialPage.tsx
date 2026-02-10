import { useState } from "react"
import { indicators, getIndicatorBySlug, AVAILABLE_INDICATOR_SLUG } from "@/data/indicators"
import { cn } from "@/lib/utils"
import { Lock } from "lucide-react"

const TUTORIAL_CONTENT: Record<string, { title: string; body: React.ReactNode }> = {
  "volume-profile": {
    title: "Volume Profile",
    body: (
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-foreground">How to add this indicator</h2>
          <div className="mt-3 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Follow these steps to install and display the Volume Profile indicator in NinjaTrader.
            </p>

            <div>
              <h3 className="mb-2 font-semibold text-foreground">1. Download and import</h3>
              <ol className="ml-6 list-decimal space-y-2">
                <li>Download the indicator package (ZIP file) from the Google Drive link provided after you enter your email.</li>
                <li>Extract the ZIP if needed — you should have the indicator file (e.g. <strong className="text-foreground">.cs</strong> or a NinjaScript add-on package).</li>
                <li>In NinjaTrader, go to <strong className="text-foreground">Tools → Import → NinjaScript Add-on</strong>.</li>
                <li>Select the imported file (the .cs file or the add-on package from the extracted folder) and complete the import. Restart NinjaTrader if prompted.</li>
              </ol>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-foreground">2. Display the indicator on the chart</h3>
              <ol className="ml-6 list-decimal space-y-2">
                <li>Right-click on your chart and select <strong className="text-foreground">Indicators</strong> from the context menu, or go to <strong className="text-foreground">Tools → Indicators</strong> in the main menu.</li>
                <li>In the Indicators window, find <strong className="text-foreground">AdamVP</strong> in the list (it appears under the custom indicators section after a successful import).</li>
                <li>Select it and click <strong className="text-foreground">Add</strong> or double-click the indicator name.</li>
                <li>The indicator will be added to your chart. To configure it, right-click on the chart and select <strong className="text-foreground">Properties</strong>, or open the indicator settings in the Indicators window.</li>
              </ol>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">What is Volume Profile?</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Volume Profile shows how much volume was traded at each price level over a selected period. Unlike standard volume bars, which display volume per time interval, Volume Profile displays volume per price.
          </p>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Thanks to this, you can clearly see where the market actually traded, not just when trades occurred. The result is a histogram plotted along the price axis, usually on the left or right side of the chart.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">How to use this indicator</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Most Volume Profile indicators I've used rely on a fixed anchor — meaning they start and end at predefined times. I needed something more flexible, allowing me to analyze the profile of an entire day, a session, or just a single swing.
          </p>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            After adding the indicator to your chart, simply draw a rectangle. The Volume Profile will be calculated and displayed inside that rectangle, using the time and price range you defined.
          </p>
          <div className="mt-4 rounded-lg border-l-4 border-yellow-500 bg-yellow-50 p-4">
            <p className="text-sm font-medium text-yellow-900">
              ⚠️ Note: When using this indicator, the standard rectangle drawing tool cannot be used.
            </p>
          </div>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            I strongly recommend adjusting the settings to your preferences and saving them as defaults.
            Below, you'll find individual configuration options explaining how to customize the Volume Profile to suit your needs.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Configuration</h2>
          
          <div className="mt-6 space-y-10">
            {/* Colors */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Colors</h3>
              <div className="grid gap-6 md:grid-cols-[1fr,1fr]">
                <div>
                  <img
                    src="/properties-colors.png"
                    alt="Volume Profile color settings"
                    className="w-full rounded-lg border border-border bg-muted/30"
                  />
                </div>
                <div className="flex items-start">
                  <ul className="space-y-2.5 text-base leading-relaxed text-foreground">
                    <li className="font-medium">• Here you can adjust colors of lines (VAH, VAL, POC)</li>
                    <li className="font-medium">• Label text color is the color of VAH, VAL and POC headings</li>
                    <li className="font-medium">• Volume down and Volume up is the histogram itself</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* General */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">General</h3>
              <div className="grid gap-6 md:grid-cols-[1fr,1fr]">
                <div>
                  <img
                    src="/general.png"
                    alt="Volume Profile general settings"
                    className="w-full rounded-lg border border-border bg-muted/30"
                  />
                </div>
                <div className="flex items-start">
                  <ul className="space-y-2.5 text-base leading-relaxed text-foreground">
                    <li className="font-medium">• Ticks per level is the width of each bar in the histogram</li>
                    <li className="font-medium">• You can also hide the histogram and only view VA and POC lines</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* POC */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">POC & VA</h3>
              <div className="grid gap-6 md:grid-cols-[1fr,1fr]">
                <div>
                  <img
                    src="/POC-ValueArea.png"
                    alt="POC and Value Area settings"
                    className="w-full rounded-lg border border-border bg-muted/30"
                  />
                </div>
                <div className="flex items-start">
                  <ul className="space-y-2.5 text-base leading-relaxed text-foreground">
                    <li className="font-medium">• You can show/hide POC and Value area</li>
                    <li className="font-medium">• There is an option to adjust opacity of value area and rest of the histogram</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Setup Visual */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Setup & Visuals</h3>
              <div className="grid gap-6 md:grid-cols-[1fr,1fr]">
                <div>
                  <img
                    src="/setup-visual.png"
                    alt="Volume Profile visual setup"
                    className="w-full rounded-lg border border-border bg-muted/30"
                  />
                </div>
                <div className="flex items-start">
                  <ul className="space-y-2.5 text-base leading-relaxed text-foreground">
                    <li className="font-medium">• Calculate is based on each tick (for best results), you can also choose to calculate on bar close (for more historical data), but keep in mind that data is not as accurate</li>
                    <li className="font-medium">• Displacement is for the headings of VA and POC</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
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
  const [selectedSlug, setSelectedSlug] = useState<string>(() => AVAILABLE_INDICATOR_SLUG)
  const indicator = getIndicatorBySlug(selectedSlug)
  const isAvailable = selectedSlug === AVAILABLE_INDICATOR_SLUG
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
              {indicators.map((ind) => {
                const indIsAvailable = ind.slug === AVAILABLE_INDICATOR_SLUG
                const isSelected = selectedSlug === ind.slug
                return (
                  <button
                    key={ind.slug}
                    type="button"
                    onClick={() => {
                      if (indIsAvailable) {
                        setSelectedSlug(ind.slug)
                      }
                    }}
                    disabled={!indIsAvailable}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors",
                      !indIsAvailable && "cursor-not-allowed opacity-50",
                      isSelected && indIsAvailable
                        ? "bg-white text-foreground shadow-sm"
                        : indIsAvailable
                        ? "text-muted-foreground hover:bg-white/80 hover:text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    <span>{ind.name}</span>
                    {!indIsAvailable && <Lock className="size-3.5 shrink-0" />}
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* Content */}
          <div className="min-w-0 flex-1">
            {indicator && isAvailable && (
              <div className="rounded-lg border border-border bg-neutral-50/50 p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-foreground">{content.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{indicator.tagline}</p>
                <div className="mt-6">{content.body}</div>
              </div>
            )}
            {indicator && !isAvailable && (
              <div className="rounded-lg border border-border bg-neutral-50/50 p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-foreground">{indicator.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{indicator.tagline}</p>
                <div className="mt-6">
                  <p className="text-muted-foreground">
                    Tutorial content for {indicator.name} is coming soon. This indicator is not yet available for download.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
