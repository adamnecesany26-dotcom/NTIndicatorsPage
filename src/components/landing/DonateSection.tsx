import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Heart } from "lucide-react"

const PAYPAL_SCRIPT = "https://www.paypalobjects.com/donate/sdk/donate-sdk.js"
const PAYPAL_CONFIG = {
  env: "production",
  hosted_button_id: "DVVCKKVY4A4GW",
  image: {
    src: "https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif",
    alt: "Donate with PayPal button",
    title: "PayPal - The safer, easier way to pay online!",
  },
} as const

const FALLBACK_DONATE_URL = `https://www.paypal.com/donate/?hosted_button_id=${PAYPAL_CONFIG.hosted_button_id}`

declare global {
  interface Window {
    PayPal?: {
      Donation: {
        Button: (config: typeof PAYPAL_CONFIG) => { render: (selector: string) => void }
      }
    }
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve()
      return
    }
    const script = document.createElement("script")
    script.src = src
    script.charset = "UTF-8"
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error("Failed to load PayPal script"))
    document.body.appendChild(script)
  })
}

function renderPayPalButton(containerId: string) {
  if (typeof window === "undefined" || !window.PayPal?.Donation?.Button) return false
  const el = document.getElementById(containerId)
  if (!el) return false
  el.innerHTML = ""
  try {
    window.PayPal.Donation.Button(PAYPAL_CONFIG).render(`#${containerId}`)
    return true
  } catch {
    return false
  }
}

export function DonateSection() {
  const [open, setOpen] = useState(false)
  const [buttonReady, setButtonReady] = useState(false)
  const containerIdRef = useRef(`donate-button-${Math.random().toString(36).slice(2, 9)}`)

  useEffect(() => {
    if (!open) {
      setButtonReady(false)
      return
    }

    const containerId = containerIdRef.current

    const init = async () => {
      try {
        await loadScript(PAYPAL_SCRIPT)
      } catch {
        setButtonReady(false)
        return
      }
      // Give the SDK a moment to expose PayPal on window
      const attemptRender = (attempt = 0) => {
        if (attempt > 50) {
          setButtonReady(false)
          return
        }
        if (renderPayPalButton(containerId)) {
          setButtonReady(true)
          return
        }
        setTimeout(() => attemptRender(attempt + 1), 100)
      }
      setTimeout(attemptRender, 50)
    }

    init()
  }, [open])

  return (
    <>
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
            size="lg"
            className="mt-8 gap-2 border-0 px-8 py-6 text-base font-semibold shadow-lg transition-all hover:opacity-95"
            style={{ backgroundColor: "var(--brand-orange)", color: "#fff" }}
            onClick={() => setOpen(true)}
          >
            <Heart className="size-5" />
            Donate with PayPal
          </Button>
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Donate with PayPal</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4">
            <div id={containerIdRef.current} className="min-h-[50px] w-full" />
            {!buttonReady && (
              <p className="text-center text-sm text-muted-foreground">
                Loading PayPal button…
              </p>
            )}
            <a
              href={FALLBACK_DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary underline hover:no-underline"
            >
              Or open PayPal donation page in a new tab
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
