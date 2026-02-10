import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

export function DonateSection() {
  const paypalDonateUrl = "https://www.paypal.com/donate?hosted_button_id=YOUR_BUTTON_ID"

  return (
    <section
      className="relative overflow-hidden py-20"
      style={{
        background: "linear-gradient(135deg, var(--brand-blue) 0%, #0a3199 50%, #0d3db3 100%)",
        color: "#fff",
      }}
    >
      <div className="container relative z-10 mx-auto max-w-2xl px-4 text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Support the project</h2>
        <p className="mt-3 text-lg opacity-95">
          All indicators are free. If they help you, consider a one-time donation via PayPal. No obligation.
        </p>
        <Button
          asChild
          size="lg"
          className="mt-8 gap-2 border-0 px-8 py-6 text-base font-semibold shadow-lg transition-all hover:opacity-95"
          style={{ backgroundColor: "var(--brand-orange)", color: "#fff" }}
        >
          <a href={paypalDonateUrl} target="_blank" rel="noopener noreferrer">
            <Heart className="size-5" />
            Donate with PayPal
          </a>
        </Button>
      </div>
    </section>
  )
}
