import { useState } from 'react'

export default function EmailCapture({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    consent: false
  })
  const [errors, setErrors] = useState({})

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.consent) {
      newErrors.consent = 'Please agree to receive emails about early access'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
          Name (optional)
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="input"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
          Email <span className="text-rose-400">*</span>
        </label>
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={(e) => {
            setFormData({ ...formData, email: e.target.value })
            if (errors.email) setErrors({ ...errors, email: '' })
          }}
          className={`input ${errors.email ? 'border-rose-400' : ''}`}
          placeholder="your@email.com"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="text-sm text-rose-400 mt-1" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start cursor-pointer">
          <input
            type="checkbox"
            checked={formData.consent}
            onChange={(e) => {
              setFormData({ ...formData, consent: e.target.checked })
              if (errors.consent) setErrors({ ...errors, consent: '' })
            }}
            className="mt-1 h-4 w-4 text-yblue-500 focus:ring-yblue-500 border-gray-300 rounded cursor-pointer"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
          />
          <span className="ml-3 text-sm text-slate-700">
            OK to email me about early access and pilots <span className="text-rose-400">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="text-sm text-rose-400 mt-1 ml-7" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full btn btn-primary"
      >
        Reserve my spot
      </button>
    </form>
  )
}
