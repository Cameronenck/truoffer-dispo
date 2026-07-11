import { useState } from 'react'

export default function InterestForm({ property }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    proofOfFunds: 'Yes',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('submitting')
    setErrorMsg('')

    const payload = {
      ...form,
      message: [form.message, `Proof of funds: ${form.proofOfFunds}`].filter(Boolean).join(' — '),
      property: property?.address || 'Unknown Property',
      propertyId: property?.id || '',
      city: property?.city || '',
      state: property?.state || '',
      askingPrice: property?.askingPrice || '',
      timestamp: new Date().toISOString(),
    }

    console.log('Buyer inquiry:', payload)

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
      console.error('Form submission error:', err)
      setStatus('error')
      setErrorMsg(err.message || 'Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-card border border-subtle bg-surface p-8 text-center">
        <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-sage/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-sage-dark" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
        </span>
        <p className="text-[16px] font-semibold text-ink">Thanks — we'll be in touch within 24 hours.</p>
        <p className="mt-1.5 text-sm text-muted">Deals move fast. Keep your proof of funds handy.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-card border border-subtle bg-surface p-6 sm:p-7">
      <h2 className="text-[19px] font-semibold tracking-tight text-ink">I'm interested</h2>
      <p className="mb-5 mt-1 text-sm text-muted">
        Re: <span className="font-medium text-ink">{property?.address}</span>
      </p>

      <div className="space-y-4">
        <div>
          <label className="field-label" htmlFor="if-name">Full name *</label>
          <input id="if-name" className="field" required value={form.name} onChange={e => update('name', e.target.value)} autoComplete="name" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="if-email">Email *</label>
            <input id="if-email" type="email" className="field" required value={form.email} onChange={e => update('email', e.target.value)} autoComplete="email" />
          </div>
          <div>
            <label className="field-label" htmlFor="if-phone">Phone *</label>
            <input id="if-phone" type="tel" className="field" required value={form.phone} onChange={e => update('phone', e.target.value)} autoComplete="tel" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="if-company">Company</label>
            <input id="if-company" className="field" value={form.company} onChange={e => update('company', e.target.value)} autoComplete="organization" />
          </div>
          <div>
            <label className="field-label" htmlFor="if-pof">Proof of funds</label>
            <select id="if-pof" className="field cursor-pointer" value={form.proofOfFunds} onChange={e => update('proofOfFunds', e.target.value)}>
              <option>Yes</option>
              <option>Not Yet</option>
            </select>
          </div>
        </div>
        <div>
          <label className="field-label" htmlFor="if-message">Message</label>
          <textarea id="if-message" className="field resize-none" rows="3" value={form.message} onChange={e => update('message', e.target.value)} placeholder="Timeline, questions, or how you plan to close" />
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-4 text-sm text-[#b4552d]">{errorMsg}</p>
      )}

      <button type="submit" disabled={status === 'submitting'} className="btn-primary mt-5 w-full disabled:opacity-60">
        {status === 'submitting' ? 'Sending…' : 'Send inquiry'}
      </button>
      <p className="mt-3 text-center text-[12px] text-muted">Cash buyers only. We reply to every serious inquiry.</p>
    </form>
  )
}
