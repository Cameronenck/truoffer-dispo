// Google Sheets data fetcher
// Uses the Sheets API v4 with a publishable API key (read-only)
// Sheet must be shared "Anyone with the link can view"

const SHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY
const SHEET_NAME = 'TruOffer Dispo'
const BUYERS_SHEET = 'Buyer Inquiries'

// Column mapping (1-indexed, matches the sheet spec)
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

  return {
    id: `property-${index}`,
    address,
    city: get(COLS.city),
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

// Demo properties for design preview
export const DEMO_PROPERTIES = [
  {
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
    photoUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
    description: 'Solid brick ranch in established neighborhood. Needs full cosmetic renovation — kitchen, baths, flooring, paint. Foundation is solid. ARV based on 3 comps within 0.5mi sold in last 90 days at $140K–$155K. Tenant-occupied, 30-day close minimum.',
    dateAdded: '2026-07-08',
  },
  {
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
    photoUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
    description: 'Two-story on quiet street, 4 bed/2 bath. Needs roof, HVAC, full interior renovation. Good bones. Perfect BRRRR candidate — rental comps at $1,100–$1,200/mo. Currently vacant, easy access for inspections.',
    dateAdded: '2026-07-03',
  },
  {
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
    photoUrl: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800&q=80',
    description: '3-unit multifamily, all separate utilities. Two units currently rented at $750/mo each, one vacant. After renovation, projected rents $900–$1,000/unit. Cap rate post-reno ~8.5%. JV preferred — bring capital, we bring the deal and project management.',
    dateAdded: '2026-07-10',
  },
]
