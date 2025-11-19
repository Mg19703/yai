import { useState, useEffect } from 'react'

export default function FramedChoice({ options, value, onChange, name }) {
  const [selected, setSelected] = useState(value)

  useEffect(() => {
    setSelected(value)
  }, [value])

  const handleSelect = (optionId) => {
    setSelected(optionId)
    onChange(optionId)
  }

  return (
    <div
      className="space-y-3"
      role="radiogroup"
      aria-label={name}
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => handleSelect(option.id)}
          className={`w-full text-left p-4 rounded-y border-2 transition-all duration-200 focus-ring ${
            selected === option.id
              ? 'border-yblue-500 bg-blue-50 shadow-sm scale-[0.99]'
              : 'border-gray-300 bg-white hover:border-yblue-500 hover:bg-gray-50 hover:scale-[1.01]'
          }`}
          role="radio"
          aria-checked={selected === option.id}
        >
          <div className="flex items-start">
            <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 mt-0.5 mr-3 transition-all ${
              selected === option.id
                ? 'border-yblue-500 bg-yblue-500'
                : 'border-gray-400'
            }`}>
              {selected === option.id && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                </div>
              )}
            </div>
            <div className="flex-1">
              <p className={`font-medium ${
                selected === option.id ? 'text-yblue-500' : 'text-slate-700'
              }`}>
                {option.label}
              </p>
              {option.description && (
                <p className="text-sm text-slate-700 mt-1">{option.description}</p>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
