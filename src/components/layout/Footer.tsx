import { Link } from "react-router-dom"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:py-6">
        <p className="text-sm text-muted-foreground">
          © {currentYear} NT Indicators. Free indicators for NinjaTrader.
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <Link to="/about" className="hover:text-foreground transition-colors">
            About
          </Link>
          <Link to="/tutorial" className="hover:text-foreground transition-colors">
            Tutorial
          </Link>
        </nav>
      </div>
    </footer>
  )
}
