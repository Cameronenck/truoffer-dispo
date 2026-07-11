import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useProperties } from '../App'
import InterestForm from '../components/InterestForm'
import { formatPrice, formatNumber, statusStyle, marketOf } from '../lib/utils'

function FinRow({ label, value, accent }) {
  return (
    <div className="flex items-baseline justify-between border-b border-divider py-3.5 last:border-0">
      <span className="text-sm text-muted">{label}</span>
      <span className={`text-[15px] font-semibold ${accent ? 'text-sage-dark' : 'text-ink'}`}>{value}</span>
    </div>
  )
}

export default function PropertyDetailPage() {
  const { slug } = useParams()
  const { properties, loading } = useProperties()
  const p = properties.find(x => x.slug === slug)

  if (loading) {
    return (
      <div className="mx-auto max-w-site px-5 py-16 sm:px-8">
        <div className="aspect-[21/9] animate-pulse rounded-card bg-[#e9e4dc]" />
        <div className="mt-8 h-8 w-2/3 animate-pulse rounded bg-[#eae5dd]" />
      </div>
    )
  }

  if (!p) {
    return (
      <div className="mx-auto max-w-site px-5 py-24 text-center sm:px-8">
        <p className="text-lg font-semibold text-ink">Property not found.</p>
        <p className="mt-2 text-sm text-muted">It may have sold or been removed from inventory.</p>
        <Link to="/" className="btn-primary mt-6">View all properties</Link>
      </div>
    )
  }

  const asking = parseInt(p.askingPrice) || 0
  const arv = parseInt(p.arv) || 0
  const repairs = parseInt(p.repairEstimate) || 0
  const spread = arv && asking ? arv - asking - repairs : null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-site px-5 pb-24 pt-8 sm:px-8"
    >
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink">
        <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        All properties
      </Link>

      {/* Hero photo */}
      <div className="mt-6 overflow-hidden rounded-card border border-subtle bg-[#e9e4dc]">
        {p.photoUrl ? (
          <img src={p.photoUrl} alt={p.address} className="max-h-[520px] w-full object-cover" />
        ) : (
          <div className="flex aspect-[21/9] items-center justify-center text-muted">No photo yet</div>
        )}
      </div>

      {/* Headline */}
      <div className="mt-9 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">
            {p.propertyType} · {marketOf(p)}{p.state ? `, ${p.state}` : ''} · {p.dealType}
          </p>
          <h1 className="text-[clamp(1.7rem,4vw,2.6rem)] font-bold leading-tight tracking-[-0.02em] text-ink">
            {p.address}
          </h1>
          <p className="mt-1.5 text-[15px] text-muted">
            {[p.city, p.state, p.zip].filter(Boolean).join(', ')}
          </p>
        </div>
        <span className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium ${statusStyle(p.status)}`}>
          {p.status}
        </span>
      </div>

      {/* Two columns: financials + form */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_420px] lg:items-start">
        <div>
          <div className="rounded-card border border-subtle bg-surface p-6 sm:p-7">
            <h2 className="mb-2 text-[19px] font-semibold tracking-tight text-ink">The numbers</h2>
            <FinRow label="Asking price" value={formatPrice(p.askingPrice)} accent />
            <FinRow label="After repair value (ARV)" value={formatPrice(p.arv)} accent />
            <FinRow label="Repair estimate" value={formatPrice(p.repairEstimate)} />
            {spread !== null && spread > 0 && (
              <FinRow label="Gross spread" value={formatPrice(String(spread))} />
            )}
            {p.sqft && <FinRow label="Square feet" value={formatNumber(p.sqft)} />}
            {(p.beds || p.baths) && <FinRow label="Beds / Baths" value={`${p.beds || '—'} / ${p.baths || '—'}`} />}
            {p.yearBuilt && <FinRow label="Year built" value={p.yearBuilt} />}
            <FinRow label="Deal type" value={p.dealType} />
          </div>

          {p.description && (
            <div className="mt-8">
              <h2 className="mb-3 text-[19px] font-semibold tracking-tight text-ink">Deal notes</h2>
              <p className="max-w-2xl text-[15.5px] leading-relaxed text-[#55524d]">{p.description}</p>
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-24">
          <InterestForm property={p} />
        </div>
      </div>
    </motion.div>
  )
}
