import { useState, useEffect } from 'react'

export default function ValueSlider({
  leftLabel,
  leftIcon,
  rightLabel,
  rightIcon,
  value = 50,
  onChange,
  helperText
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

  return (
    <div className="space-y-6">
      {/* Slider Container */}
      <div className="relative py-8">
        {/* Labels */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-2 max-w-[45%]">
            <span className="text-3xl">{leftIcon}</span>
            <span className="text-base font-medium text-slate-700">{leftLabel}</span>
          </div>
          <div className="flex items-center gap-2 max-w-[45%] text-right">
            <span className="text-base font-medium text-slate-700">{rightLabel}</span>
            <span className="text-3xl">{rightIcon}</span>
          </div>
        </div>

        {/* Slider Track */}
        <div className="relative">
          <input
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={handleChange}
            className="w-full h-3 bg-gray-200 rounded-full appearance-none cursor-pointer slider-large focus-ring"
            aria-label={`${leftLabel} to ${rightLabel}`}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={sliderValue}
            style={{
              background: `linear-gradient(to right, #3A7AFE 0%, #3A7AFE ${sliderValue}%, #E5E7EB ${sliderValue}%, #E5E7EB 100%)`
            }}
          />
        </div>

        {/* Current Value Display */}
        <div className="text-center mt-4">
          <span className="text-2xl font-bold text-yblue-500">{sliderValue}</span>
        </div>
      </div>

      {/* Helper Text */}
      {helperText && (
        <p className="text-center text-slate-700 text-base leading-relaxed">
          {helperText}
        </p>
      )}

      <style jsx>{`
        .slider-large::-webkit-slider-thumb {
          appearance: none;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #3A7AFE;
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }

        .slider-large::-moz-range-thumb {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #3A7AFE;
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }

        .slider-large::-webkit-slider-thumb:hover {
          background: #2563EB;
          transform: scale(1.1);
        }

        .slider-large::-moz-range-thumb:hover {
          background: #2563EB;
          transform: scale(1.1);
        }

        .slider-large::-webkit-slider-thumb:active {
          transform: scale(1.05);
        }

        .slider-large::-moz-range-thumb:active {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  )
}
