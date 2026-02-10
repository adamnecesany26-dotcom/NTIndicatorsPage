import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function AboutPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">About</h1>
      <div className="mt-8 space-y-8">
        <p className="text-muted-foreground leading-relaxed">
          I’m a trader and developer who got tired of bloated, expensive add-ons. I wanted simple
          volume profile, delta, and session levels that load fast and don’t look like a spaceship dashboard.
          So I built them for NinjaTrader and decided to give them away.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          These indicators are for discretionary traders who care about structure and flow—not for
          selling a system or a course. They’re free because I use them myself and think others might
          find them useful. If you do, a PayPal tip is always appreciated but never required.
        </p>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Why NinjaTrader?</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            NinjaTrader 8 is powerful and flexible, but the ecosystem is full of overpriced or
            overcomplicated tools. These indicators aim to fill the gap: clean, focused, and free.
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
