import { useState, useEffect } from 'react'

export default function ChipList({
  options,
  value = [],
  onChange,
  min = 1,
  max = 5,
  allowCustom = true
}) {
  const [selected, setSelected] = useState(value)
  const [customChip, setCustomChip] = useState('')
  const [showCustomInput, setShowCustomInput] = useState(false)

  useEffect(() => {
    setSelected(value)
  }, [value])

  const handleSelect = (optionId) => {
    let newSelected
    if (selected.includes(optionId)) {
      newSelected = selected.filter(id => id !== optionId)
    } else {
      if (selected.length >= max) {
        return // Don't allow more than max selections
      }
      newSelected = [...selected, optionId]
    }
    setSelected(newSelected)
    onChange(newSelected)
  }

  const handleAddCustom = () => {
    if (customChip.trim() && selected.length < max) {
      const customId = `custom_${customChip.toLowerCase().replace(/\s+/g, '_')}`
      const newSelected = [...selected, customId]
      setSelected(newSelected)
      onChange(newSelected)
      setCustomChip('')
      setShowCustomInput(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        {options.map(option => (
          <button
            key={option.id}
            type="button"
            onClick={() => handleSelect(option.id)}
            className={`chip ${
              selected.includes(option.id) ? 'chip-selected' : 'chip-unselected'
            } focus-ring`}
            aria-pressed={selected.includes(option.id)}
          >
            {option.icon && <span className="mr-1.5">{option.icon}</span>}
            {option.label}
          </button>
        ))}

        {allowCustom && !showCustomInput && selected.length < max && (
          <button
            type="button"
            onClick={() => setShowCustomInput(true)}
            className="chip chip-unselected focus-ring"
          >
            + Something else
          </button>
        )}
      </div>

      {showCustomInput && (
        <div className="flex gap-2">
          <input
            type="text"
            value={customChip}
            onChange={(e) => setCustomChip(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCustom()}
            placeholder="Enter custom topic..."
            className="input flex-1"
            autoFocus
            aria-label="Custom topic input"
          />
          <button
            type="button"
            onClick={handleAddCustom}
            className="btn btn-primary"
            disabled={!customChip.trim()}
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => {
              setShowCustomInput(false)
              setCustomChip('')
            }}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      )}

      <p className="text-sm text-slate-700">
        Select {min}-{max} topics {selected.length > 0 && `(${selected.length} selected)`}
      </p>
    </div>
  )
}
