import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { formatPrice, statusStyle, marketOf } from '../lib/utils'

function TypeIcon({ type }) {
  const paths = {
    SFR: 'M3 11.5 12 4l9 7.5M5.5 9.8V20h13V9.8',
    Multi: 'M4 20V6h7v14M11 10h9v10M4 20h16M7 9.5h1M7 13h1M7 16.5h1M14 13.5h1M17 13.5h1M14 16.5h1M17 16.5h1',
    Land: 'M3 18h18M6 18c1.5-4 3-6 6-6s4.5 2 6 6M9 12V7l3-2 3 2v3',
    Commercial: 'M4 20V8l8-4 8 4v12M4 20h16M9 12h2M13 12h2M9 16h2M13 16h2',
  }
  return (
    <svg viewBox="0 0 24 24" className="h-10 w-10 stroke-muted/60" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[type] || paths.SFR} />
    </svg>
  )
}

export default function PropertyCard({ property, index = 0 }) {
  const p = property
  const market = marketOf(p)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      <Link
        to={`/property/${p.slug}`}
        className="group block overflow-hidden rounded-card border border-subtle bg-surface transition-all duration-300 hover:scale-[1.02] hover:border-[rgba(0,0,0,0.14)]"
      >
        <div className="relative aspect-video overflow-hidden bg-[#e9e4dc]">
          {p.photoUrl ? (
            <img
              src={p.photoUrl}
              alt={p.address}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <TypeIcon type={p.propertyType} />
            </div>
          )}
          <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm ${statusStyle(p.status)} bg-opacity-90`}>
            {p.status}
          </span>
        </div>

        <div className="p-5">
          <p className="eyebrow mb-1.5">
            {p.propertyType} · {market}{p.state ? `, ${p.state}` : ''}
          </p>
          <h3 className="text-[16px] font-semibold leading-snug text-ink">{p.address}</h3>

          <div className="mt-4 flex items-center gap-4 border-t border-divider pt-4 text-[13px]">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.08em] text-muted">Asking</span>
              <span className="font-semibold text-ink">{formatPrice(p.askingPrice)}</span>
            </div>
            <span className="h-7 w-px bg-[rgba(0,0,0,0.08)]" />
            <div>
              <span className="block text-[11px] uppercase tracking-[0.08em] text-muted">ARV</span>
              <span className="font-semibold text-sage-dark">{formatPrice(p.arv)}</span>
            </div>
            {(p.beds || p.baths) && (
              <>
                <span className="h-7 w-px bg-[rgba(0,0,0,0.08)]" />
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.08em] text-muted">Bed / Bath</span>
                  <span className="font-semibold text-ink">{p.beds || '—'} / {p.baths || '—'}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
