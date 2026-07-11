import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  const [open, setOpen] = useState(false)

  const navLink = ({ isActive }) =>
    `text-sm font-medium transition-colors ${isActive ? 'text-ink' : 'text-muted hover:text-ink'}`

  return (
    <header className="sticky top-0 z-40 border-b border-divider bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-sage text-[15px] font-bold text-cream">
            T
          </span>
          <span className="text-[17px] font-semibold tracking-tight text-ink">TruOffer</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLink}>Properties</NavLink>
          <a href="https://truoffer.co" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-muted transition-colors hover:text-ink">
            About
          </a>
          <Link to="/buyers" className="btn-primary !px-4 !py-2 text-[13px]">
            Get buyer access
          </Link>
        </nav>

        <button
          className="flex h-11 w-11 items-center justify-center md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="space-y-1.5">
            <span className={`block h-[1.5px] w-5 bg-ink transition-transform ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block h-[1.5px] w-5 bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-[1.5px] w-5 bg-ink transition-transform ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </div>
        </button>
      </div>

      {open && (
        <nav className="border-t border-divider bg-cream px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <NavLink to="/" end onClick={() => setOpen(false)} className="py-3 text-[15px] font-medium text-ink">
              Properties
            </NavLink>
            <a href="https://truoffer.co" target="_blank" rel="noopener noreferrer" className="py-3 text-[15px] font-medium text-ink">
              About
            </a>
            <Link to="/buyers" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
              Get buyer access
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
