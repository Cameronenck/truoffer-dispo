import { useState, useEffect, useCallback } from 'react'
import PropertyGrid from './components/PropertyGrid'
import PropertyDetail from './components/PropertyDetail'
import InterestForm from './components/InterestForm'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import { fetchProperties } from './lib/sheets'

export default function App() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formProperty, setFormProperty] = useState(null)
  const [filters, setFilters] = useState({
    market: 'all',
    type: 'all',
    status: 'available', // default: hide sold
    minPrice: '',
    maxPrice: '',
  })
  const [lastRefresh, setLastRefresh] = useState(null)

  const loadProperties = useCallback(async () => {
    try {
      const data = await fetchProperties()
      setProperties(data)
      setLastRefresh(new Date())
      setError(null)
    } catch (err) {
      console.error('Failed to load properties:', err)
      setError('Failed to load properties. Please refresh the page.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProperties()
    // Auto-refresh every 5 minutes
    const interval = setInterval(loadProperties, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [loadProperties])

  const filteredProperties = properties.filter(p => {
    // Default: hide sold unless explicitly requested
    if (filters.status === 'available') {
      if (p.status === 'Sold') return false
    } else if (filters.status !== 'all') {
      if (p.status.toLowerCase() !== filters.status.toLowerCase()) return false
    }

    if (filters.market !== 'all') {
      if (!p.city?.toLowerCase().includes(filters.market.toLowerCase()) &&
          !p.state?.toLowerCase().includes(filters.market.toLowerCase())) return false
    }

    if (filters.type !== 'all') {
      if (p.propertyType?.toLowerCase() !== filters.type.toLowerCase()) return false
    }

    if (filters.minPrice && p.askingPrice) {
      if (parseInt(p.askingPrice) < parseInt(filters.minPrice)) return false
    }

    if (filters.maxPrice && p.askingPrice) {
      if (parseInt(p.askingPrice) > parseInt(filters.maxPrice)) return false
    }

    return true
  })

  const handleInterested = (property) => {
    setFormProperty(property)
    setShowForm(true)
    setSelectedProperty(null)
  }

  const handleCardClick = (property) => {
    setSelectedProperty(property)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBack = () => {
    setSelectedProperty(null)
  }

  const handleFormClose = () => {
    setShowForm(false)
    setFormProperty(null)
  }

  // Unique markets from data
  const markets = [...new Set(properties.map(p => p.city).filter(Boolean))].sort()
  const types = [...new Set(properties.map(p => p.propertyType).filter(Boolean))].sort()

  return (
    <div className="min-h-screen bg-dark-900">
      <Header onRefresh={loadProperties} lastRefresh={lastRefresh} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!selectedProperty && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Active Investment Deals
              </h1>
              <p className="text-gray-400 text-lg">
                Wholesale and JV opportunities — updated in real time.
              </p>
            </div>

            <FilterBar
              filters={filters}
              onChange={setFilters}
              markets={markets}
              types={types}
            />
          </>
        )}

        {loading && (
          <div className="flex items-center justify-center py-24">
            <div className="text-center">
              <div className="w-10 h-10 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-400">Loading deals...</p>
            </div>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-900/20 border border-red-700 rounded-xl p-6 text-center">
            <p className="text-red-400">{error}</p>
            <button
              onClick={loadProperties}
              className="mt-4 px-4 py-2 bg-red-700 hover:bg-red-600 rounded-lg text-white text-sm transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          selectedProperty ? (
            <PropertyDetail
              property={selectedProperty}
              onBack={handleBack}
              onInterested={handleInterested}
            />
          ) : (
            <PropertyGrid
              properties={filteredProperties}
              onCardClick={handleCardClick}
              onInterested={handleInterested}
            />
          )
        )}
      </main>

      {showForm && (
        <InterestForm
          property={formProperty}
          onClose={handleFormClose}
        />
      )}

      <footer className="border-t border-dark-700 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} TruOffer. All rights reserved.</p>
          <p className="mt-1">
            <a href="https://truoffer.co" className="hover:text-teal-400 transition-colors">
              truoffer.co
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
