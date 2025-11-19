import { useEffect } from 'react'

export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  const bgColor = type === 'error' ? 'bg-rose-400' : 'bg-sage-400'
  const icon = type === 'error' ? '⚠️' : '✓'

  return (
    <div
      className={`fixed bottom-6 right-6 ${bgColor} text-white px-6 py-4 rounded-y shadow-lg flex items-center gap-3 animate-slide-up z-50`}
      role="alert"
      aria-live="polite"
    >
      <span className="text-xl">{icon}</span>
      <p className="font-medium">{message}</p>
      <button
        onClick={onClose}
        className="ml-4 text-white hover:text-gray-200 focus-ring"
        aria-label="Close notification"
      >
        ✕
      </button>
    </div>
  )
}
