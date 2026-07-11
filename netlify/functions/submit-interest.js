// Netlify Function: submit-interest
// Receives buyer inquiry, posts to Slack, appends to Google Sheet

const SLACK_TOKEN = process.env.SLACK_TOKEN
const SLACK_CHANNEL = process.env.SLACK_DISPO_CHANNEL || 'C06SB5EH04W'
const GOOGLE_SHEET_ID = process.env.GOOGLE_SHEET_ID
const GOOGLE_SERVICE_ACCOUNT = process.env.GOOGLE_SERVICE_ACCOUNT_JSON // JSON string

// Post message to Slack
async function postToSlack(payload) {
  if (!SLACK_TOKEN) {
    console.warn('SLACK_TOKEN not set — skipping Slack notification')
    return
  }

  const { name, email, phone, company, property, city, state, askingPrice, message, timestamp } = payload

  const priceStr = askingPrice ? `$${parseInt(askingPrice).toLocaleString()}` : 'N/A'
  const companyStr = company ? ` · ${company}` : ''

  const text = [
    `🏠 *New Buyer Inquiry — TruOffer Dispo*`,
    ``,
    `*Property:* ${property}, ${city}, ${state}`,
    `*Asking:* ${priceStr}`,
    ``,
    `*Buyer:* ${name}${companyStr}`,
    `*Phone:* ${phone}`,
    `*Email:* ${email}`,
    message ? `*Message:* ${message}` : null,
    ``,
    `_Submitted: ${new Date(timestamp).toLocaleString('en-US', { timeZone: 'America/New_York' })} ET_`,
  ].filter(l => l !== null).join('\n')

  const res = await fetch('https://slack.com/api/chat.postMessage', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SLACK_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      channel: SLACK_CHANNEL,
      text,
      unfurl_links: false,
    }),
  })

  const data = await res.json()
  if (!data.ok) {
    console.error('Slack API error:', data.error)
    throw new Error(`Slack error: ${data.error}`)
  }
}

// Append row to Google Sheet via service account
// Service account must have Editor access to the sheet
async function appendToSheet(payload) {
  if (!GOOGLE_SERVICE_ACCOUNT || !GOOGLE_SHEET_ID) {
    console.warn('Google Sheets config missing — skipping sheet append')
    return
  }

  // Dynamic import for JWT signing — using native crypto for Netlify edge
  // We'll use a minimal JWT implementation for service account auth
  let serviceAccount
  try {
    serviceAccount = JSON.parse(GOOGLE_SERVICE_ACCOUNT)
  } catch {
    console.error('Failed to parse GOOGLE_SERVICE_ACCOUNT_JSON')
    return
  }

  // Get access token via JWT
  const token = await getGoogleAccessToken(serviceAccount)
  if (!token) return

  const { name, email, phone, company, property, city, state, askingPrice, message, timestamp } = payload

  const values = [[
    new Date(timestamp).toLocaleDateString('en-US'),
    name,
    email,
    phone,
    company || '',
    `${property}, ${city}, ${state}`,
    askingPrice || '',
    message || '',
    timestamp,
  ]]

  const range = encodeURIComponent('Buyer Inquiries!A:I')
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEET_ID}/values/${range}:append?valueInputOption=USER_ENTERED`

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ values }),
  })

  if (!res.ok) {
    const err = await res.text()
    console.error('Sheets append error:', err)
  }
}

// Minimal Google service account JWT flow
async function getGoogleAccessToken(serviceAccount) {
  try {
    const { client_email, private_key } = serviceAccount
    const scope = 'https://www.googleapis.com/auth/spreadsheets'
    const now = Math.floor(Date.now() / 1000)

    const header = { alg: 'RS256', typ: 'JWT' }
    const claim = {
      iss: client_email,
      scope,
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    }

    const encode = obj => Buffer.from(JSON.stringify(obj)).toString('base64url')
    const sigInput = `${encode(header)}.${encode(claim)}`

    // Sign with private key using Node.js crypto
    const { createSign } = await import('crypto')
    const sign = createSign('RSA-SHA256')
    sign.update(sigInput)
    const signature = sign.sign(private_key, 'base64url')

    const jwt = `${sigInput}.${signature}`

    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: jwt,
      }),
    })

    const tokenData = await tokenRes.json()
    return tokenData.access_token || null
  } catch (err) {
    console.error('Failed to get Google access token:', err)
    return null
  }
}

// Netlify function handler
export async function handler(event) {
  // CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
      body: '',
    }
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  let payload
  try {
    payload = JSON.parse(event.body)
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) }
  }

  // Validate required fields
  const { name, email, phone } = payload
  if (!name?.trim() || !email?.trim() || !phone?.trim()) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Name, email, and phone are required' }),
    }
  }

  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  }

  try {
    // Run both in parallel — if Slack fails, we still try to log to sheet
    const results = await Promise.allSettled([
      postToSlack(payload),
      appendToSheet(payload),
    ])

    // Log any failures but don't block the response
    results.forEach((r, i) => {
      if (r.status === 'rejected') {
        console.error(`Step ${i} failed:`, r.reason)
      }
    })

    // If Slack completely failed (no token), still return success to user
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ success: true }),
    }
  } catch (err) {
    console.error('Unexpected error:', err)
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' }),
    }
  }
}
