export function formatPrice(value) {
  if (!value) return '—'
  const num = parseInt(value.toString().replace(/[$,]/g, ''), 10)
  if (isNaN(num)) return value
  return '$' + num.toLocaleString()
}

export function formatNumber(value) {
  if (!value) return '—'
  const num = parseInt(value.toString().replace(/,/g, ''), 10)
  if (isNaN(num)) return value
  return num.toLocaleString()
}

export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Status pill styles — light editorial palette
export function statusStyle(status) {
  switch (status) {
    case 'Available':
      return 'bg-sage/10 text-sage-dark border border-sage/25'
    case 'Under Contract':
      return 'bg-amberwarm/10 text-[#a87c2a] border border-amberwarm/30'
    case 'Sold':
      return 'bg-muted/10 text-muted border border-muted/25'
    default:
      return 'bg-sage/10 text-sage-dark border border-sage/25'
  }
}

export const MARKETS = [
  { label: 'Peoria', match: ['peoria', 'springfield', 'pekin', 'creve coeur'] },
  { label: 'St. Louis', match: ['st. louis', 'st louis', 'saint louis', 'stl'] },
  { label: 'Kansas City', match: ['kansas city', 'kc', 'independence'] },
  { label: 'Cleveland', match: ['cleveland', 'parma', 'euclid'] },
  { label: 'Memphis', match: ['memphis'] },
  { label: 'Chicago', match: ['chicago', 'cicero', 'berwyn'] },
]

export function marketOf(property) {
  const haystack = `${property.city || ''}`.toLowerCase()
  const found = MARKETS.find(m => m.match.some(s => haystack.includes(s)))
  return found ? found.label : property.city || 'Other'
}

export const PROPERTY_TYPES = ['SFR', 'Multi', 'Land', 'Commercial']
