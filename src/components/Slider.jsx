import { useState, useEffect } from 'react'

export default function Slider({
  min = 1,
  max = 5,
  value = 3,
  onChange,
  labels = [],
  name
}) {
  const [sliderValue, setSliderValue] = useState(value)

  useEffect(() => {
    setSliderValue(value)
  }, [value])

  const handleChange = (e) => {
    const newValue = parseInt(e.target.value)
    setSliderValue(newValue)
    onChange(newValue)
  }

  // Generate step markers
  const steps = []
  for (let i = min; i <= max; i++) {
    steps.push(i)
  }

  return (
    <div className="space-y-4">
      <div className="relative pt-6 pb-2">
        {/* Step markers */}
        <div className="flex justify-between mb-8 relative">
          {steps.map((step) => (
            <div
              key={step}
              className="flex flex-col items-center relative"
              style={{ flex: 1 }}
            >
              <div
                className={`w-3 h-3 rounded-full transition-all ${
                  sliderValue >= step
                    ? 'bg-yblue-500'
                    : 'bg-gray-300'
                }`}
              />
              <span className="text-xs text-slate-700 mt-2 absolute top-4 whitespace-nowrap">
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Slider */}
        <input
          type="range"
          min={min}
          max={max}
          value={sliderValue}
          onChange={handleChange}
          className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer slider focus-ring"
          aria-label={name}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={sliderValue}
          style={{
            background: `linear-gradient(to right, #3A7AFE 0%, #3A7AFE ${((sliderValue - min) / (max - min)) * 100}%, #D1D5DB ${((sliderValue - min) / (max - min)) * 100}%, #D1D5DB 100%)`
          }}
        />
      </div>

      {/* Labels */}
      {labels.length >= 2 && (
        <div className="flex justify-between text-sm text-slate-700">
          <span className="text-left max-w-[45%]">{labels[0]}</span>
          <span className="text-right max-w-[45%]">{labels[1]}</span>
        </div>
      )}

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #3A7AFE;
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #3A7AFE;
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .slider::-webkit-slider-thumb:hover {
          background: #2563EB;
        }

        .slider::-moz-range-thumb:hover {
          background: #2563EB;
        }
      `}</style>
    </div>
  )
}
