import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Landing() {
  const navigate = useNavigate()
  const [showDemo, setShowDemo] = useState(false)

  const handleGetStarted = () => {
    navigate('/onboarding')
  }

  const scrollToHow = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-mist-100">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-16 text-center">
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-ink-900 mb-6">
            A place to understand, not argue.
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 mb-10">
            Join the founding circle of Y — calm, structured conversations across perspectives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleGetStarted}
              className="btn btn-primary text-lg px-8 py-4"
            >
              Reserve your spot
            </button>
            <button
              onClick={scrollToHow}
              className="text-yblue-500 font-medium hover:underline focus-ring rounded"
            >
              How it works
            </button>
          </div>
        </div>
      </section>

      {/* Explainer Cards */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card text-center">
            <div className="text-4xl mb-4">👂</div>
            <h3 className="text-xl font-semibold text-ink-900 mb-3">
              Built for listening
            </h3>
            <p className="text-slate-700">
              Brevity and safety guardrails keep conversations focused and respectful
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">🔬</div>
            <h3 className="text-xl font-semibold text-ink-900 mb-3">
              Science-informed prompts
            </h3>
            <p className="text-slate-700">
              Questions designed to foster curiosity, explore values, and set a constructive tone
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-semibold text-ink-900 mb-3">
              Guided 1:1 or small-group
            </h3>
            <p className="text-slate-700">
              Not performative posting — genuine conversations between real people
            </p>
          </div>
        </div>
      </section>

      {/* Optional Micro-demo */}
      <section className="max-w-4xl mx-auto px-6 py-8">
        <div className="card">
          <button
            onClick={() => setShowDemo(!showDemo)}
            className="w-full text-left flex justify-between items-center focus-ring"
          >
            <h3 className="text-lg font-semibold text-ink-900">
              See a sample conversation
            </h3>
            <span className="text-2xl text-yblue-500">
              {showDemo ? '−' : '+'}
            </span>
          </button>

          {showDemo && (
            <div className="mt-6 space-y-4 border-t pt-6">
              <div className="bg-blue-50 p-4 rounded-y border-l-4 border-yblue-500">
                <p className="text-sm font-medium text-slate-700 mb-1">Alex</p>
                <p className="text-slate-700">
                  "I've always felt free speech should be absolute. Any restriction feels like censorship."
                </p>
              </div>

              <div className="bg-sage-400 bg-opacity-10 p-4 rounded-y border-l-4 border-sage-400">
                <p className="text-sm font-medium text-slate-700 mb-1">Jordan</p>
                <p className="text-slate-700">
                  "That's interesting. I'm curious — have you thought about situations where speech might cause direct harm, like false emergency warnings?"
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-y border-l-4 border-yblue-500">
                <p className="text-sm font-medium text-slate-700 mb-1">Alex</p>
                <p className="text-slate-700">
                  "You know, I hadn't considered that angle. I guess there might be rare exceptions where immediate danger is involved. Tell me more about where you'd draw the line?"
                </p>
              </div>

              <p className="text-sm text-slate-700 italic text-center pt-2">
                Notice the shift from debate to curiosity
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-12 mt-16 border-t border-gray-300">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-6">
            <a href="#" className="text-slate-700 hover:text-yblue-500 transition-colors">
              Privacy
            </a>
            <a href="#" className="text-slate-700 hover:text-yblue-500 transition-colors">
              Terms
            </a>
            <a href="#" className="text-slate-700 hover:text-yblue-500 transition-colors">
              Contact
            </a>
          </div>
          <p className="text-sm text-slate-700">
            Pilot access rolling out by invitation
          </p>
        </div>
        <div className="text-center mt-6">
          <p className="text-sm text-slate-700">
            © 2025 Y. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
