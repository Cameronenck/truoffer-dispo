// Google Sheets data fetcher
// Uses the Sheets API v4 with a publishable API key (read-only)
// Sheet must be shared "Anyone with the link can view"

import { slugify } from './utils'

const SHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY
const SHEET_NAME = 'TruOffer Dispo'

// Column mapping (0-indexed, matches the sheet spec)
const COLS = {
  address: 0,
  city: 1,
  state: 2,
  zip: 3,
  askingPrice: 4,
  arv: 5,
  repairEstimate: 6,
  propertyType: 7,
  beds: 8,
  baths: 9,
  sqft: 10,
  yearBuilt: 11,
  dealType: 12,
  status: 13,
  photoUrl: 14,
  description: 15,
  dateAdded: 16,
}

function parseRow(row, index) {
  const get = (col) => (row[col] || '').toString().trim()
  const address = get(COLS.address)
  if (!address) return null

  const city = get(COLS.city)
  return {
    id: `property-${index}`,
    slug: slugify(`${address}-${city}`),
    address,
    city,
    state: get(COLS.state),
    zip: get(COLS.zip),
    askingPrice: get(COLS.askingPrice).replace(/[$,]/g, ''),
    arv: get(COLS.arv).replace(/[$,]/g, ''),
    repairEstimate: get(COLS.repairEstimate).replace(/[$,]/g, ''),
    propertyType: get(COLS.propertyType) || 'SFR',
    beds: get(COLS.beds),
    baths: get(COLS.baths),
    sqft: get(COLS.sqft),
    yearBuilt: get(COLS.yearBuilt),
    dealType: get(COLS.dealType) || 'Wholesale',
    status: get(COLS.status) || 'Available',
    photoUrl: get(COLS.photoUrl),
    description: get(COLS.description),
    dateAdded: get(COLS.dateAdded),
  }
}

export async function fetchProperties() {
  if (!SHEET_ID || SHEET_ID === 'PLACEHOLDER') {
    console.warn('VITE_GOOGLE_SHEET_ID not set — using demo data')
    return DEMO_PROPERTIES
  }

  const range = encodeURIComponent(`${SHEET_NAME}!A2:Q200`)
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}?key=${API_KEY}`

  const res = await fetch(url)
  if (!res.ok) {
    const err = await res.text()
    console.error('Sheets API error:', err)
    throw new Error(`Sheets API error: ${res.status}`)
  }

  const data = await res.json()
  const rows = data.values || []

  return rows
    .map((row, i) => parseRow(row, i + 2))
    .filter(Boolean)
}

// Demo properties for design preview (shown until the sheet is connected)
const demo = (p) => ({ ...p, slug: slugify(`${p.address}-${p.city}`) })

export const DEMO_PROPERTIES = [
  demo({
    id: 'demo-1',
    address: '4821 N Knoxville Ave',
    city: 'Peoria',
    state: 'IL',
    zip: '61614',
    askingPrice: '89000',
    arv: '145000',
    repairEstimate: '22000',
    propertyType: 'SFR',
    beds: '3',
    baths: '1.5',
    sqft: '1,340',
    yearBuilt: '1962',
    dealType: 'Wholesale',
    status: 'Available',
    photoUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    description: 'Solid brick ranch in established neighborhood. Needs full cosmetic renovation — kitchen, baths, flooring, paint. Foundation is solid. ARV based on 3 comps within 0.5mi sold in last 90 days at $140K–$155K. Tenant-occupied, 30-day close minimum.',
    dateAdded: '2026-07-08',
  }),
  demo({
    id: 'demo-2',
    address: '1814 S 6th St',
    city: 'Springfield',
    state: 'IL',
    zip: '62703',
    askingPrice: '55000',
    arv: '110000',
    repairEstimate: '35000',
    propertyType: 'SFR',
    beds: '4',
    baths: '2',
    sqft: '1,680',
    yearBuilt: '1948',
    dealType: 'Wholesale',
    status: 'Under Contract',
    photoUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80',
    description: 'Two-story on quiet street, 4 bed/2 bath. Needs roof, HVAC, full interior renovation. Good bones. Perfect BRRRR candidate — rental comps at $1,100–$1,200/mo. Currently vacant, easy access for inspections.',
    dateAdded: '2026-07-03',
  }),
  demo({
    id: 'demo-3',
    address: '2740 N University St',
    city: 'Peoria',
    state: 'IL',
    zip: '61604',
    askingPrice: '185000',
    arv: '280000',
    repairEstimate: '45000',
    propertyType: 'Multi',
    beds: '6',
    baths: '3',
    sqft: '3,200',
    yearBuilt: '1955',
    dealType: 'JV',
    status: 'Available',
    photoUrl: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=1200&q=80',
    description: '3-unit multifamily, all separate utilities. Two units currently rented at $750/mo each, one vacant. After renovation, projected rents $900–$1,000/unit. Cap rate post-reno ~8.5%. JV preferred — bring capital, we bring the deal and project management.',
    dateAdded: '2026-07-10',
  }),
  demo({
    id: 'demo-4',
    address: '3312 Delor St',
    city: 'St. Louis',
    state: 'MO',
    zip: '63111',
    askingPrice: '72000',
    arv: '138000',
    repairEstimate: '28000',
    propertyType: 'SFR',
    beds: '2',
    baths: '1',
    sqft: '1,120',
    yearBuilt: '1927',
    dealType: 'Wholesale',
    status: 'Available',
    photoUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    description: 'Classic South City brick bungalow in Dutchtown. Mechanicals updated 2019 — needs kitchen, bath, and cosmetics only. Comps on the block at $130K–$145K. Clear title, vacant, lockbox on site.',
    dateAdded: '2026-07-09',
  }),
  demo({
    id: 'demo-5',
    address: '4407 Chouteau Ave',
    city: 'Kansas City',
    state: 'MO',
    zip: '64123',
    askingPrice: '61000',
    arv: '125000',
    repairEstimate: '32000',
    propertyType: 'SFR',
    beds: '3',
    baths: '1',
    sqft: '1,240',
    yearBuilt: '1938',
    dealType: 'Wholesale',
    status: 'Available',
    photoUrl: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&q=80',
    description: 'Northeast KC single family with detached garage. Roof 5 years old. Needs full interior refresh — flooring, paint, kitchen. Strong rental pocket, section 8 comps at $1,150/mo. Close in 21 days.',
    dateAdded: '2026-07-06',
  }),
  demo({
    id: 'demo-6',
    address: '11804 Union Ave',
    city: 'Cleveland',
    state: 'OH',
    zip: '44105',
    askingPrice: '38000',
    arv: '85000',
    repairEstimate: '25000',
    propertyType: 'SFR',
    beds: '3',
    baths: '1.5',
    sqft: '1,410',
    yearBuilt: '1921',
    dealType: 'Wholesale',
    status: 'Sold',
    photoUrl: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1200&q=80',
    description: 'Colonial in Union-Miles with newer furnace and hot water tank. Sold to a repeat buyer in 9 days. Join the buyer list to see deals like this one first.',
    dateAdded: '2026-06-24',
  }),
  demo({
    id: 'demo-7',
    address: '0 Raines Rd (4.2 Acres)',
    city: 'Memphis',
    state: 'TN',
    zip: '38109',
    askingPrice: '45000',
    arv: '95000',
    repairEstimate: '0',
    propertyType: 'Land',
    beds: '',
    baths: '',
    sqft: '182,952',
    yearBuilt: '',
    dealType: 'Wholesale',
    status: 'Available',
    photoUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80',
    description: '4.2 acres zoned residential on Raines Rd. Utilities at the street, level topography, no floodplain. Developer interest active in the corridor — two subdivisions platted within a mile in the last 18 months.',
    dateAdded: '2026-07-07',
  }),
]
