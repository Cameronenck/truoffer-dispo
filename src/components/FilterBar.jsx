import { MARKETS, PROPERTY_TYPES } from '../lib/utils'

function Select({ value, onChange, children, label }) {
  return (
    <label className="flex items-center gap-2">
      <span className="hidden text-[12px] font-medium uppercase tracking-[0.08em] text-muted sm:inline">{label}</span>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="h-11 cursor-pointer appearance-none rounded-btn border border-divider bg-surface px-3 pr-8 text-[13px] font-medium text-ink outline-none transition-colors focus:border-sage sm:h-9"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238a8580' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 10px center',
        }}
        aria-label={label}
      >
        {children}
      </select>
    </label>
  )
}

export default function FilterBar({ filters, onChange }) {
  const update = (key, value) => onChange(prev => ({ ...prev, [key]: value }))

  return (
    <div className="flex flex-wrap items-center gap-3 border-y border-divider py-4">
      <Select label="Market" value={filters.market} onChange={v => update('market', v)}>
        <option value="all">All markets</option>
        {MARKETS.map(m => <option key={m.label} value={m.label}>{m.label}</option>)}
      </Select>

      <Select label="Type" value={filters.type} onChange={v => update('type', v)}>
        <option value="all">All types</option>
        {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
      </Select>

      <Select label="Status" value={filters.status} onChange={v => update('status', v)}>
        <option value="active">Active deals</option>
        <option value="Available">Available</option>
        <option value="Under Contract">Under Contract</option>
        <option value="Sold">Sold</option>
        <option value="all">Everything</option>
      </Select>

      <div className="ml-auto">
        <Select label="Sort" value={filters.sort} onChange={v => update('sort', v)}>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </Select>
      </div>
    </div>
  )
}
