/**
 * Email gate persistence: user enters email once, we "remember" them for a period
 * and show the Google Drive link instead of the form on this device.
 *
 * Production note: To save emails to a real list (Mailchimp, your API), send the
 * email in the same flow where you'd send the download link (e.g. API endpoint),
 * then store in localStorage only for UX so they don't re-enter on other pages.
 */

const STORAGE_KEY_EMAIL = "nt-indicators-email"
const STORAGE_KEY_TIME = "nt-indicators-email-time"
const EXPIRY_DAYS = 7

/** Google Drive folder – Volume Profile indicator (VolumeProfileIndicator.zip) */
export const DOWNLOAD_LINK = "https://drive.google.com/drive/folders/1GTgADxlRmy7SHZimqoGAXsmiSn_F_MWc?usp=drive_link"

export function getStoredEmail(): string | null {
  if (typeof window === "undefined") return null
  const email = localStorage.getItem(STORAGE_KEY_EMAIL)
  const time = localStorage.getItem(STORAGE_KEY_TIME)
  if (!email || !time) return null
  const storedAt = parseInt(time, 10)
  if (Number.isNaN(storedAt)) return null
  const expiryMs = EXPIRY_DAYS * 24 * 60 * 60 * 1000
  if (Date.now() - storedAt > expiryMs) {
    clearStoredEmail()
    return null
  }
  return email
}

export function setStoredEmail(email: string): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY_EMAIL, email.trim())
  localStorage.setItem(STORAGE_KEY_TIME, String(Date.now()))
}

export function clearStoredEmail(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEY_EMAIL)
  localStorage.removeItem(STORAGE_KEY_TIME)
}

export function hasAccess(): boolean {
  return getStoredEmail() !== null
}
