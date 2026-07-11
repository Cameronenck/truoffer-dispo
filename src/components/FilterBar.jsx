export default function FilterBar({ filters, onChange, markets, types }) {
  const update = (key, value) => onChange(prev => ({ ...prev, [key]: value }))

  return (
    <div className="bg-dark-800 rounded-xl border border-dark-700 p-4 mb-8">
      <div className="flex flex-wrap gap-3 items-end">
        {/* Status */}
        <div className="flex flex-col gap-1 min-w-[140px]">
          <label className="text-xs text-gray-500 font-medium uppercase tracking-wide">Status</label>
          <select
            value={filters.status}
            onChange={e => update('status', e.target.value)}
            className="bg-dark-700 border border-dark-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-500"
          >
            <option value="available">Available + Under Contract</option>
            <option value="Available">Available Only</option>
            <option value="Under Contract">Under Contract</option>
            <option value="all">All (incl. Sold)</option>
          </select>
        </div>

        {/* Market */}
        <div className="flex flex-col gap-1 min-w-[140px]">
          <label className="text-xs text-gray-500 font-medium uppercase tracking-wide">Market</label>
          <select
            value={filters.market}
            onChange={e => update('market', e.target.value)}
            className="bg-dark-700 border border-dark-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-500"
          >
            <option value="all">All Markets</option>
            {markets.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Property Type */}
        <div className="flex flex-col gap-1 min-w-[140px]">
          <label className="text-xs text-gray-500 font-medium uppercase tracking-wide">Type</label>
          <select
            value={filters.type}
            onChange={e => update('type', e.target.value)}
            className="bg-dark-700 border border-dark-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-500"
          >
            <option value="all">All Types</option>
            {types.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Price range */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-500 font-medium uppercase tracking-wide">Price Range</label>
          <div className="flex gap-2 items-center">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice}
              onChange={e => update('minPrice', e.target.value)}
              className="bg-dark-700 border border-dark-600 text-white rounded-lg px-3 py-2 text-sm w-24 focus:outline-none focus:border-teal-500 placeholder-gray-600"
            />
            <span className="text-gray-600">–</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={e => update('maxPrice', e.target.value)}
              className="bg-dark-700 border border-dark-600 text-white rounded-lg px-3 py-2 text-sm w-24 focus:outline-none focus:border-teal-500 placeholder-gray-600"
            />
          </div>
        </div>

        {/* Clear */}
        <button
          onClick={() => onChange({ market: 'all', type: 'all', status: 'available', minPrice: '', maxPrice: '' })}
          className="px-3 py-2 text-gray-400 hover:text-white text-sm transition-colors self-end"
        >
          Clear
        </button>
      </div>
    </div>
  )
}
