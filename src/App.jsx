import { useState, useEffect, useCallback, createContext, useContext } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import PropertyDetailPage from './pages/PropertyDetailPage'
import BuyersPage from './pages/BuyersPage'
import { fetchProperties } from './lib/sheets'

const PropertiesContext = createContext({ properties: [], loading: true, error: null })
export const useProperties = () => useContext(PropertiesContext)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadProperties = useCallback(async () => {
    try {
      const data = await fetchProperties()
      setProperties(data)
      setError(null)
    } catch (err) {
      console.error('Failed to load properties:', err)
      setError('Could not load the current inventory. Please refresh the page.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProperties()
    const interval = setInterval(loadProperties, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [loadProperties])

  return (
    <PropertiesContext.Provider value={{ properties, loading, error, reload: loadProperties }}>
      <div className="flex min-h-screen flex-col bg-cream">
        <ScrollToTop />
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/property/:slug" element={<PropertyDetailPage />} />
            <Route path="/buyers" element={<BuyersPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </PropertiesContext.Provider>
  )
}
