import { useState, useEffect } from 'react'

export default function TZPicker({ value, onChange }) {
  const [timezone, setTimezone] = useState(value || '')
  const [availability, setAvailability] = useState({
    morning: false,
    afternoon: false,
    evening: false
  })

  useEffect(() => {
    // Auto-detect timezone on mount
    if (!value) {
      const detectedTz = Intl.DateTimeFormat().resolvedOptions().timeZone
      setTimezone(detectedTz)
      onChange({ timezone: detectedTz, availability })
    }
  }, [])

  const handleTimezoneChange = (e) => {
    const newTz = e.target.value
    setTimezone(newTz)
    onChange({ timezone: newTz, availability })
  }

  const handleAvailabilityChange = (period) => {
    const newAvailability = {
      ...availability,
      [period]: !availability[period]
    }
    setAvailability(newAvailability)
    onChange({ timezone, availability: newAvailability })
  }

  // Common timezones
  const commonTimezones = [
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'America/Anchorage',
    'Pacific/Honolulu',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Dubai',
    'Australia/Sydney',
  ]

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="timezone" className="block text-sm font-medium text-slate-700 mb-2">
          Timezone
        </label>
        <select
          id="timezone"
          value={timezone}
          onChange={handleTimezoneChange}
          className="input"
        >
          <option value="">Select timezone</option>
          {commonTimezones.map(tz => (
            <option key={tz} value={tz}>
              {tz.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-3">
          When are you usually available? (optional)
        </label>
        <div className="space-y-3">
          {['morning', 'afternoon', 'evening'].map(period => (
            <label key={period} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={availability[period]}
                onChange={() => handleAvailabilityChange(period)}
                className="h-4 w-4 text-yblue-500 focus:ring-yblue-500 border-gray-300 rounded cursor-pointer"
              />
              <span className="ml-3 text-slate-700 capitalize">{period}</span>
            </label>
          ))}
        </div>
        <p className="text-sm text-slate-700 mt-3">
          This helps us schedule conversations at convenient times
        </p>
      </div>
    </div>
  )
}
