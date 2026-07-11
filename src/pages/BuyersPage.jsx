import { useState } from 'react'
import { motion } from 'framer-motion'
import { MARKETS, PROPERTY_TYPES } from '../lib/utils'

function CheckPill({ checked, onChange, children }) {
  return (
    <label
      className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-btn border px-4 py-2.5 text-sm font-medium transition-colors ${
        checked
          ? 'border-sage bg-sage/10 text-sage-dark'
          : 'border-divider bg-surface text-muted hover:border-ink/25 hover:text-ink'
      }`}
    >
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      {children}
    </label>
  )
}

const MARKET_OPTIONS = [...MARKETS.map(m => m.label), 'Other']

export default function BuyersPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' })
  const [markets, setMarkets] = useState([])
  const [types, setTypes] = useState([])
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const toggle = (list, setList, value) =>
    setList(list.includes(value) ? list.filter(v => v !== value) : [...list, value])

  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('submitting')
    setErrorMsg('')

    const payload = {
      ...form,
      property: 'Buyer List Signup',
      city: '',
      state: '',
      askingPrice: '',
      message: `Markets: ${markets.join(', ') || 'Any'} — Property types: ${types.join(', ') || 'Any'}`,
      timestamp: new Date().toISOString(),
    }

    console.log('Buyer list signup:', payload)

    try {
      const res = await fetch('/.netlify/functions/submit-interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || `Server error ${res.status}`)
      }
      setStatus('success')
    } catch (err) {
      console.error('Signup error:', err)
      setStatus('error')
      setErrorMsg(err.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-2xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24"
    >
      <p className="eyebrow mb-4">Buyer Access</p>
      <h1 className="text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
        Join the buyer list
      </h1>
      <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-muted">
        Get notified when new deals drop. Cash buyers and proof of funds required.
      </p>

      {status === 'success' ? (
        <div className="mt-10 rounded-card border border-subtle bg-surface p-10 text-center">
          <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-sage/10">
            <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-sage-dark" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
          </span>
          <p className="text-[16px] font-semibold text-ink">You're on the list.</p>
          <p className="mt-1.5 text-sm text-muted">We'll reach out when the next deal in your markets goes live.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 rounded-card border border-subtle bg-surface p-6 sm:p-8">
          <div className="space-y-4">
            <div>
              <label className="field-label" htmlFor="bp-name">Full name *</label>
              <input id="bp-name" className="field" required value={form.name} onChange={e => update('name', e.target.value)} autoComplete="name" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="bp-email">Email *</label>
                <input id="bp-email" type="email" className="field" required value={form.email} onChange={e => update('email', e.target.value)} autoComplete="email" />
              </div>
              <div>
                <label className="field-label" htmlFor="bp-phone">Phone *</label>
                <input id="bp-phone" type="tel" className="field" required value={form.phone} onChange={e => update('phone', e.target.value)} autoComplete="tel" />
              </div>
            </div>
            <div>
              <label className="field-label" htmlFor="bp-company">Company</label>
              <input id="bp-company" className="field" value={form.company} onChange={e => update('company', e.target.value)} autoComplete="organization" />
            </div>

            <div>
              <span className="field-label">Markets interested in</span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {MARKET_OPTIONS.map(m => (
                  <CheckPill key={m} checked={markets.includes(m)} onChange={() => toggle(markets, setMarkets, m)}>
                    {m}
                  </CheckPill>
                ))}
              </div>
            </div>

            <div>
              <span className="field-label">Property types</span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PROPERTY_TYPES.map(t => (
                  <CheckPill key={t} checked={types.includes(t)} onChange={() => toggle(types, setTypes, t)}>
                    {t}
                  </CheckPill>
                ))}
              </div>
            </div>
          </div>

          {status === 'error' && <p className="mt-4 text-sm text-[#b4552d]">{errorMsg}</p>}

          <button type="submit" disabled={status === 'submitting'} className="btn-primary mt-6 w-full disabled:opacity-60">
            {status === 'submitting' ? 'Joining…' : 'Join the list'}
          </button>
        </form>
      )}
    </motion.div>
  )
}
