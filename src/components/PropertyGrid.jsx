import PropertyCard from './PropertyCard'

export default function PropertyGrid({ properties, onCardClick, onInterested }) {
  if (properties.length === 0) {
    return (
      <div className="text-center py-24">
        <div className="text-6xl mb-4">🏠</div>
        <h2 className="text-xl font-semibold text-white mb-2">No Properties Found</h2>
        <p className="text-gray-400">Try adjusting your filters or check back soon for new deals.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-400 text-sm">
          Showing <span className="text-white font-semibold">{properties.length}</span> propert{properties.length === 1 ? 'y' : 'ies'}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map(property => (
          <PropertyCard
            key={property.id}
            property={property}
            onClick={onCardClick}
            onInterested={onInterested}
          />
        ))}
      </div>
    </div>
  )
}
