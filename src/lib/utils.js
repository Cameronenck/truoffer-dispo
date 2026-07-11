export function formatPrice(value) {
  if (!value) return '—'
  const num = parseInt(value.toString().replace(/[$,]/g, ''), 10)
  if (isNaN(num)) return value
  return '$' + num.toLocaleString()
}

export function statusColor(status) {
  switch (status) {
    case 'Available':
      return {
        bg: 'bg-green-500/20',
        text: 'text-green-400',
        border: 'border-green-500/40',
        dot: 'bg-green-400',
      }
    case 'Under Contract':
      return {
        bg: 'bg-yellow-500/20',
        text: 'text-yellow-400',
        border: 'border-yellow-500/40',
        dot: 'bg-yellow-400',
      }
    case 'Sold':
      return {
        bg: 'bg-gray-500/20',
        text: 'text-gray-400',
        border: 'border-gray-500/40',
        dot: 'bg-gray-400',
      }
    default:
      return {
        bg: 'bg-teal-500/20',
        text: 'text-teal-400',
        border: 'border-teal-500/40',
        dot: 'bg-teal-400',
      }
  }
}

export function dealTypeColor(dealType) {
  if (dealType === 'JV') return 'bg-purple-500/20 text-purple-400 border-purple-500/40'
  return 'bg-blue-500/20 text-blue-400 border-blue-500/40'
}
