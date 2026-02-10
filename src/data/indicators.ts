export interface Indicator {
  slug: string
  name: string
  tagline: string
  description: string
  longDescription: string
  features: string[]
  images: string[]
}

/** Placeholder image – replace with your own per indicator */
const placeholder = "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop"

export const indicators: Indicator[] = [
  {
    slug: "volume-profile",
    name: "Volume Profile",
    tagline: "See where the market traded, not just when.",
    description: "Visualize volume at price levels to spot high-activity zones and potential support/resistance.",
    longDescription:
      "Volume Profile displays volume distribution across price levels on your chart. Unlike time-based volume bars, it shows where trading activity concentrated—helping you identify value areas, points of control (POC), and potential turning points. Built for clarity and speed.",
    features: [
      "Price levels with volume histogram",
      "Point of Control (POC) and Value Area",
      "Customizable colors and width",
      "Works on any timeframe and instrument",
    ],
    images: [
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    ],
  },
  {
    slug: "order-flow-delta",
    name: "Order Flow Delta",
    tagline: "Buying vs selling pressure at a glance.",
    description: "Track cumulative delta to see whether buyers or sellers are in control during each candle.",
    longDescription:
      "Order Flow Delta aggregates buy and sell volume per bar to show net buying or selling pressure. Positive delta often indicates absorption or accumulation; negative delta can signal distribution. Simple, fast, and built for NinjaTrader 8.",
    features: [
      "Cumulative delta per bar",
      "Color-coded positive/negative",
      "Optional histogram or line",
      "Configurable lookback and scaling",
    ],
    images: [
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    ],
  },
  {
    slug: "session-high-low",
    name: "Session High / Low",
    tagline: "Key levels from regular trading hours.",
    description: "Automatically plot RTH high and low so you can focus on execution, not drawing.",
    longDescription:
      "Session High/Low draws horizontal lines at the high and low of your chosen session (e.g. RTH, ETH, or custom). No manual drawing—levels update as the session develops. Useful for breakout and mean-reversion strategies.",
    features: [
      "RTH, ETH, or custom session",
      "Auto-updating high/low lines",
      "Optional extension into next session",
      "Clean, minimal chart footprint",
    ],
    images: [
      "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800&h=500&fit=crop",
    ],
  },
  {
    slug: "vwap-bands",
    name: "VWAP Bands",
    tagline: "Volatility and mean reversion around VWAP.",
    description: "Standard deviation bands around VWAP for context on range and potential reversals.",
    longDescription:
      "VWAP Bands plot upper and lower bands (e.g. ±1 or ±2 standard deviations) around the Volume Weighted Average Price. Helps visualize where price sits relative to the session’s value and how extended a move might be.",
    features: [
      "VWAP with configurable bands",
      "Session-based or anchored",
      "Clear visual separation",
      "Works on any instrument",
    ],
    images: [placeholder, placeholder],
  },
  {
    slug: "footprint-chart",
    name: "Footprint Chart",
    tagline: "Bar-by-bar buy/sell imbalance.",
    description: "See volume at each price level within the bar for quick order flow reading.",
    longDescription:
      "Footprint Chart breaks each bar into price levels and shows buy vs sell volume at each level. Lets you spot absorption, imbalance, and where the bar might have found acceptance.",
    features: [
      "Volume at price per bar",
      "Buy/sell color coding",
      "Customizable layout",
      "Fast and readable",
    ],
    images: [placeholder],
  },
  {
    slug: "volume-cluster",
    name: "Volume Cluster",
    tagline: "Highlight high-volume nodes.",
    description: "Emphasize clusters of volume on the chart for quick level identification.",
    longDescription:
      "Volume Cluster highlights areas where volume concentrated across time and price. Complements volume profile by surfacing key nodes at a glance.",
    features: [
      "Cluster detection and display",
      "Adjustable sensitivity",
      "Clean overlay on chart",
      "Multiple timeframes",
    ],
    images: [placeholder, placeholder],
  },
]

export function getIndicatorBySlug(slug: string): Indicator | undefined {
  return indicators.find((i) => i.slug === slug)
}

/** Slug of the only indicator that has download available on the landing page */
export const AVAILABLE_INDICATOR_SLUG = "volume-profile"
