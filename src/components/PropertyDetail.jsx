import { formatPrice, statusColor, dealTypeColor } from '../lib/utils'

const PLACEHOLDER = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80'

function StatCard({ label, value, highlight }) {
  return (
    <div className="bg-dark-700/60 rounded-xl p-4 border border-dark-600">
      <div className="text-xs text-gray-500 mb-1 uppercase tracking-wide">{label}</div>
      <div className={`font-bold text-xl ${highlight ? 'text-teal-400' : 'text-white'}`}>{value || '—'}</div>
    </div>
  )
}

export default function PropertyDetail({ property, onBack, onInterested }) {
  const status = statusColor(property.status)
  const isSold = property.status === 'Sold'

  const equity = property.arv && property.askingPrice && property.repairEstimate
    ? parseInt(property.arv) - parseInt(property.askingPrice) - parseInt(property.repairEstimate)
    : null

  return (
    <div>
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors group"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to Listings
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Photo + Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Photo */}
          <div className="relative rounded-xl overflow-hidden h-72 sm:h-96 bg-dark-700">
            <img
              src={property.photoUrl || PLACEHOLDER}
              alt={property.address}
              className="w-full h-full object-cover"
              onError={e => { e.target.src = PLACEHOLDER }}
            />
            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-semibold ${status.bg} ${status.text} ${status.border}`}>
                <span className={`w-2 h-2 rounded-full ${status.dot}`} />
                {property.status}
              </div>
              <div className={`px-3 py-1.5 rounded-full border text-sm font-semibold ${dealTypeColor(property.dealType)}`}>
                {property.dealType}
              </div>
            </div>
          </div>

          {/* Address + Meta */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">{property.address}</h1>
            <p className="text-gray-400 text-lg">{property.city}, {property.state} {property.zip}</p>
            {property.dateAdded && (
              <p className="text-gray-600 text-sm mt-1">Added {property.dateAdded}</p>
            )}
          </div>

          {/* Key Financials */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Asking Price" value={formatPrice(property.askingPrice)} highlight />
            <StatCard label="ARV" value={formatPrice(property.arv)} />
            <StatCard label="Repair Est." value={formatPrice(property.repairEstimate)} />
            <StatCard
              label="Potential Equity"
              value={equity ? formatPrice(equity.toString()) : '—'}
            />
          </div>

          {/* Property Details */}
          <div className="bg-dark-800 rounded-xl border border-dark-700 p-6">
            <h2 className="font-semibold text-white mb-4">Property Details</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: 'Type', value: property.propertyType },
                { label: 'Beds', value: property.beds },
                { label: 'Baths', value: property.baths },
                { label: 'Sqft', value: property.sqft },
                { label: 'Year Built', value: property.yearBuilt },
                { label: 'Deal Type', value: property.dealType },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">{label}</div>
                  <div className="text-white font-medium">{value || '—'}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          {property.description && (
            <div className="bg-dark-800 rounded-xl border border-dark-700 p-6">
              <h2 className="font-semibold text-white mb-3">Deal Notes</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{property.description}</p>
            </div>
          )}
        </div>

        {/* Right: CTA sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-dark-800 rounded-xl border border-dark-700 p-6">
            <h2 className="font-bold text-white text-xl mb-2">Interested in this deal?</h2>
            <p className="text-gray-400 text-sm mb-6">
              Send us your info and we'll reach out with full details, comps, and next steps.
            </p>

            {/* Quick stats */}
            <div className="space-y-3 mb-6 pb-6 border-b border-dark-700">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Asking</span>
                <span className="text-teal-400 font-semibold">{formatPrice(property.askingPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">ARV</span>
                <span className="text-white font-semibold">{formatPrice(property.arv)}</span>
              </div>
              {property.repairEstimate && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Repairs</span>
                  <span className="text-white">{formatPrice(property.repairEstimate)}</span>
                </div>
              )}
              {equity && equity > 0 && (
                <div className="flex justify-between text-sm pt-2 border-t border-dark-700">
                  <span className="text-gray-400">Potential Equity</span>
                  <span className="text-green-400 font-bold">{formatPrice(equity.toString())}</span>
                </div>
              )}
            </div>

            {!isSold ? (
              <button
                onClick={() => onInterested(property)}
                className="w-full py-3.5 bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-500 hover:to-green-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-teal-500/20"
              >
                I'm Interested →
              </button>
            ) : (
              <div className="w-full py-3.5 bg-gray-700 text-gray-400 font-semibold rounded-xl text-center">
                This Property is Sold
              </div>
            )}

            <p className="text-xs text-gray-600 text-center mt-3">
              No commitment. We'll reach out within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
