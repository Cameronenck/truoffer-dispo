import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useProperties } from '../App'
import FilterBar from '../components/FilterBar'
import PropertyGrid from '../components/PropertyGrid'
import { MARKETS, marketOf } from '../lib/utils'

const heroLine = {
  hidden: { opacity: 0, y: 22 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.21, 0.47, 0.32, 0.98] },
  }),
}

export default function HomePage() {
  const { properties, loading, error } = useProperties()
  const [filters, setFilters] = useState({
    market: 'all',
    type: 'all',
    status: 'active',
    sort: 'newest',
  })

  const filtered = useMemo(() => {
    let list = properties.filter(p => {
      if (filters.status === 'active') {
        if (p.status === 'Sold') return false
      } else if (filters.status !== 'all' && p.status !== filters.status) {
        return false
      }
      if (filters.market !== 'all' && marketOf(p) !== filters.market) return false
      if (filters.type !== 'all' && p.propertyType?.toLowerCase() !== filters.type.toLowerCase()) return false
      return true
    })

    if (filters.sort === 'price-asc') {
      list = [...list].sort((a, b) => (parseInt(a.askingPrice) || 0) - (parseInt(b.askingPrice) || 0))
    } else if (filters.sort === 'price-desc') {
      list = [...list].sort((a, b) => (parseInt(b.askingPrice) || 0) - (parseInt(a.askingPrice) || 0))
    } else {
      list = [...list].sort((a, b) => new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0))
    }
    return list
  }, [properties, filters])

  const availableCount = properties.filter(p => p.status === 'Available').length
  const contractCount = properties.filter(p => p.status === 'Under Contract').length
  const marketCount = new Set(properties.map(p => marketOf(p)).filter(m => m !== 'Other')).size || MARKETS.length

  return (
    <div className="mx-auto max-w-site px-5 sm:px-8">
      {/* Hero — typography is the hero */}
      <section className="pb-14 pt-16 sm:pb-20 sm:pt-24">
        <motion.p custom={0} variants={heroLine} initial="hidden" animate="show" className="eyebrow mb-5">
          Exclusive Inventory
        </motion.p>
        <motion.h1
          custom={1}
          variants={heroLine}
          initial="hidden"
          animate="show"
          className="max-w-3xl text-[clamp(2.4rem,6vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink"
        >
          Off-market deals.
          <br />
          Cash buyers only.
        </motion.h1>
        <motion.p custom={2} variants={heroLine} initial="hidden" animate="show" className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
          Wholesale properties across the Midwest and Southeast. Updated weekly.
        </motion.p>

        {/* Stats bar */}
        <motion.div custom={3} variants={heroLine} initial="hidden" animate="show" className="mt-12 flex flex-wrap items-center gap-8 sm:gap-12">
          <div>
            <span className="block text-[26px] font-bold tracking-tight text-sage-dark">{loading ? '–' : availableCount}</span>
            <span className="text-[12px] uppercase tracking-[0.1em] text-muted">Available now</span>
          </div>
          <div>
            <span className="block text-[26px] font-bold tracking-tight text-[#a87c2a]">{loading ? '–' : contractCount}</span>
            <span className="text-[12px] uppercase tracking-[0.1em] text-muted">Under contract</span>
          </div>
          <div>
            <span className="block text-[26px] font-bold tracking-tight text-ink">{loading ? '–' : marketCount}</span>
            <span className="text-[12px] uppercase tracking-[0.1em] text-muted">Markets</span>
          </div>
        </motion.div>
      </section>

      {/* Filters + grid */}
      <section id="properties" className="pb-24">
        <FilterBar filters={filters} onChange={setFilters} />

        {error && !loading ? (
          <div className="mt-8 rounded-card border border-subtle bg-surface px-6 py-16 text-center">
            <p className="text-[15px] font-medium text-ink">{error}</p>
          </div>
        ) : (
          <div className="mt-8">
            <PropertyGrid properties={filtered} loading={loading} />
          </div>
        )}
      </section>
    </div>
  )
}
