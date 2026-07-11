import { useState } from 'react'

export default function InterestForm({ property, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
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
      property: property?.address || 'Unknown Property',
      propertyId: property?.id || '',
      city: property?.city || '',
      state: property?.state || '',
      askingPrice: property?.askingPrice || '',
      timestamp: new Date().toISOString(),
    }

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

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-dark-800 rounded-2xl border border-dark-700 w-full max-w-lg pointer-events-auto max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b border-dark-700">
            <div>
              <h2 className="text-xl font-bold text-white">I'm Interested</h2>
              {property && (
                <p className="text-gray-400 text-sm mt-1">
                  {property.address}, {property.city}, {property.state}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-white transition-colors p-1 ml-4"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Success state */}
          {status === 'success' ? (
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-8 h-8 text-green-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">You're on the list.</h3>
              <p className="text-gray-400 mb-6">
                We got your info. Expect a call or email within 24 hours with full deal details.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-lg font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Name <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => update('name', e.target.value)}
                    placeholder="John Smith"
                    className="w-full bg-dark-700 border border-dark-600 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-500 placeholder-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Phone <span className="text-red-400">*</span></label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={e => update('phone', e.target.value)}
                    placeholder="(309) 555-0100"
                    className="w-full bg-dark-700 border border-dark-600 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-500 placeholder-gray-600"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Email <span className="text-red-400">*</span></label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => update('email', e.target.value)}
                  placeholder="john@email.com"
                  className="w-full bg-dark-700 border border-dark-600 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-500 placeholder-gray-600"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Company / Entity <span className="text-gray-600">(optional)</span></label>
                <input
                  type="text"
                  value={form.company}
                  onChange={e => update('company', e.target.value)}
                  placeholder="ABC Investments LLC"
                  className="w-full bg-dark-700 border border-dark-600 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-500 placeholder-gray-600"
                />
              </div>

              {/* Property (read-only) */}
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Interested Property</label>
                <input
                  type="text"
                  readOnly
                  value={property ? `${property.address}, ${property.city}, ${property.state}` : ''}
                  className="w-full bg-dark-900 border border-dark-600 text-gray-400 rounded-lg px-4 py-2.5 text-sm cursor-default"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Message <span className="text-gray-600">(optional)</span></label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={e => update('message', e.target.value)}
                  placeholder="Are you buying cash or financed? Any questions about the deal?"
                  className="w-full bg-dark-700 border border-dark-600 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-500 placeholder-gray-600 resize-none"
                />
              </div>

              {/* Error */}
              {status === 'error' && (
                <div className="bg-red-900/20 border border-red-700 rounded-lg p-3 text-red-400 text-sm">
                  {errorMsg}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-3.5 bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-500 hover:to-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all"
              >
                {status === 'submitting' ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  'Send My Info'
                )}
              </button>

              <p className="text-xs text-gray-600 text-center">
                No commitment required. We respect your privacy.
              </p>
            </form>
          )}
        </div>
      </div>
    </>
  )
}
