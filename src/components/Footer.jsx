import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-divider">
      <div className="mx-auto flex max-w-site flex-col items-center justify-between gap-4 px-5 py-10 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-sage text-[13px] font-bold text-cream">T</span>
          <span className="text-sm font-medium text-ink">TruOffer</span>
        </div>
        <p className="text-[13px] text-muted">
          © {new Date().getFullYear()} TruOffer · Off-market inventory, updated weekly ·{' '}
          <a href="https://truoffer.co" className="transition-colors hover:text-ink" target="_blank" rel="noopener noreferrer">truoffer.co</a>
        </p>
        <Link to="/buyers" className="text-[13px] font-medium text-sage-dark transition-colors hover:text-ink">
          Join the buyer list →
        </Link>
      </div>
    </footer>
  )
}
