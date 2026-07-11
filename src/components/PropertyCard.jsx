import { formatPrice, statusColor, dealTypeColor } from '../lib/utils'

const PLACEHOLDER = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80'

export default function PropertyCard({ property, onClick, onInterested }) {
  const status = statusColor(property.status)
  const isSold = property.status === 'Sold'

  return (
    <div
      className={`bg-dark-800 rounded-xl border border-dark-700 overflow-hidden cursor-pointer group transition-all duration-200 hover:border-teal-500/50 hover:shadow-lg hover:shadow-teal-500/5 ${isSold ? 'opacity-60' : ''}`}
      onClick={() => onClick(property)}
    >
      {/* Photo */}
      <div className="relative h-48 bg-dark-700 overflow-hidden">
        <img
          src={property.photoUrl || PLACEHOLDER}
          alt={property.address}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={e => { e.target.src = PLACEHOLDER }}
        />
        {/* Status badge */}
        <div className={`absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${status.bg} ${status.text} ${status.border}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
          {property.status}
        </div>
        {/* Deal type */}
        <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full border text-xs font-semibold ${dealTypeColor(property.dealType)}`}>
          {property.dealType}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-white text-base mb-1 group-hover:text-teal-400 transition-colors">
          {property.address}
        </h3>
        <p className="text-gray-400 text-sm mb-4">
          {property.city}, {property.state} {property.zip}
        </p>

        {/* Financials */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-dark-700/60 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-0.5">Asking Price</div>
            <div className="text-teal-400 font-bold text-lg">{formatPrice(property.askingPrice)}</div>
          </div>
          <div className="bg-dark-700/60 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-0.5">ARV</div>
            <div className="text-white font-semibold text-lg">{formatPrice(property.arv)}</div>
          </div>
        </div>

        {/* Details row */}
        <div className="flex items-center gap-3 text-sm text-gray-400 mb-4">
          {property.beds && (
            <span className="flex items-center gap-1">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-gray-500">
                <path d="M2 20V9a2 2 0 012-2h2V5a1 1 0 011-1h10a1 1 0 011 1v2h2a2 2 0 012 2v11h-2v-2H4v2H2zm3-8h14V9H5v3z"/>
              </svg>
              {property.beds}bd
            </span>
          )}
          {property.baths && (
            <span className="flex items-center gap-1">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-gray-500">
                <path d="M4 10V6a4 4 0 014-4h1a4 4 0 014 4v1h6v3H4zm-.5 2h17l-1.5 7H5L3.5 12z"/>
              </svg>
              {property.baths}ba
            </span>
          )}
          {property.sqft && (
            <span>{property.sqft} sqft</span>
          )}
          {property.propertyType && (
            <span className="ml-auto text-xs bg-dark-700 px-2 py-0.5 rounded-full">{property.propertyType}</span>
          )}
        </div>

        {/* CTA */}
        {!isSold && (
          <button
            onClick={e => { e.stopPropagation(); onInterested(property) }}
            className="w-full py-2.5 bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-500 hover:to-green-500 text-white font-semibold text-sm rounded-lg transition-all"
          >
            I'm Interested
          </button>
        )}
      </div>
    </div>
  )
}
