export default function LargeCard({ options, value, onChange, autoAdvance = false }) {
  const handleSelect = (optionId) => {
    onChange(optionId)
  }

  return (
    <div className="space-y-4" role="radiogroup">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => handleSelect(option.id)}
          className={`w-full p-6 rounded-y-lg border-2 transition-all duration-200 focus-ring text-center ${
            value === option.id
              ? 'border-yblue-500 bg-blue-50 shadow-md scale-[0.98]'
              : 'border-gray-300 bg-white hover:border-yblue-500 hover:bg-gray-50 hover:shadow-sm hover:scale-[1.01]'
          }`}
          role="radio"
          aria-checked={value === option.id}
        >
          {/* Icon */}
          {option.icon && (
            <div className="text-5xl mb-3">
              {option.icon}
            </div>
          )}

          {/* Label */}
          <div className="text-lg font-semibold text-ink-900 mb-1">
            {option.label}
          </div>

          {/* Description */}
          {option.description && (
            <div className="text-sm text-slate-700 italic">
              {option.description}
            </div>
          )}

          {/* Checkmark for selected */}
          {value === option.id && (
            <div className="mt-3 text-yblue-500 text-2xl">
              ✓
            </div>
          )}
        </button>
      ))}
    </div>
  )
}
