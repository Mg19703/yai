import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '../hooks/useOnboarding'

export default function Celebration() {
  const navigate = useNavigate()
  const { state } = useOnboarding()
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Animate in after a brief delay
    setTimeout(() => setShowContent(true), 100)

    // Auto-transition to confirmation after 3 seconds
    const timer = setTimeout(() => {
      navigate('/confirmation')
    }, 3000)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="min-h-screen bg-mist-100 flex items-center justify-center px-4">
      <div className={`text-center transition-all duration-500 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        {/* Checkmark Animation */}
        <div className="mb-8 inline-block">
          <div className="w-32 h-32 rounded-full bg-sage-400 flex items-center justify-center animate-pulse">
            <span className="text-6xl text-white">✓</span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-5xl font-bold text-ink-900 mb-6">
          You're all set!
        </h1>

        {/* Summary */}
        <div className="text-lg text-slate-700 space-y-3 mb-8">
          <p className="font-medium">We've mapped:</p>
          <div className="space-y-2">
            <p className="flex items-center justify-center gap-2">
              <span className="text-sage-400 text-2xl">✓</span>
              <span>Your {state.topics.length} curiosity topics</span>
            </p>
            <p className="flex items-center justify-center gap-2">
              <span className="text-sage-400 text-2xl">✓</span>
              <span>Your values compass</span>
            </p>
            <p className="flex items-center justify-center gap-2">
              <span className="text-sage-400 text-2xl">✓</span>
              <span>Your conversation style</span>
            </p>
          </div>
        </div>

        {/* Finding Match Animation */}
        <div className="mt-12">
          <p className="text-xl text-yblue-500 font-medium mb-4 animate-pulse">
            Finding your perfect match...
          </p>
          <div className="flex justify-center gap-2">
            <div className="w-3 h-3 bg-yblue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-yblue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-yblue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}
