import PropertyCard from './PropertyCard'

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-card border border-subtle bg-surface">
      <div className="aspect-video animate-pulse bg-[#e9e4dc]" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-24 animate-pulse rounded bg-[#eae5dd]" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-[#eae5dd]" />
        <div className="h-10 animate-pulse rounded bg-[#f0ece5]" />
      </div>
    </div>
  )
}

export default function PropertyGrid({ properties, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (properties.length === 0) {
    return (
      <div className="rounded-card border border-subtle bg-surface px-6 py-20 text-center">
        <p className="text-[15px] font-medium text-ink">No properties match those filters.</p>
        <p className="mt-1 text-sm text-muted">New inventory drops weekly — join the buyer list to hear first.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((p, i) => (
        <PropertyCard key={p.id} property={p} index={i} />
      ))}
    </div>
  )
}
