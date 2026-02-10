import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getStoredEmail, setStoredEmail, DOWNLOAD_LINK } from "@/lib/emailStorage"
import { ExternalLink } from "lucide-react"

interface EmailGateProps {
  onSuccess?: () => void
  label?: string
  buttonText?: string
  compact?: boolean
}

export function EmailGate({ onSuccess, label = "Email", buttonText = "Get download link", compact }: EmailGateProps) {
  const [email, setEmail] = useState("")
  const [storedEmail, setStoredEmailState] = useState<string | null>(null)

  useEffect(() => {
    setStoredEmailState(getStoredEmail())
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setStoredEmail(email.trim())
    setStoredEmailState(email.trim())
    onSuccess?.()
  }

  if (storedEmail) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">
          You’re set — use the link below to download. Valid on this device for 7 days.
        </p>
        <Button asChild className="w-full gap-2 sm:w-auto" size={compact ? "default" : "lg"}>
          <a href={DOWNLOAD_LINK} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="size-4" />
            Open Google Drive folder
          </a>
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="flex-1 space-y-2">
        <Label htmlFor="email">{label}</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full"
        />
      </div>
      <Button type="submit" className="shrink-0" size={compact ? "default" : "lg"}>
        {buttonText}
      </Button>
    </form>
  )
}
