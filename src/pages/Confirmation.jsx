import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Confirmation() {
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  const shareUrl = window.location.origin

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-mist-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        {/* Success Card */}
        <div className="card text-center">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-sage-400 bg-opacity-20 mb-4">
              <span className="text-4xl">✓</span>
            </div>
            <h1 className="text-4xl font-bold text-ink-900 mb-4">
              You're in.
            </h1>
            <p className="text-xl text-slate-700 mb-8">
              We're hand-pairing early members to ensure calm, constructive conversations.
            </p>
          </div>

          {/* Share Action */}
          <div className="bg-mist-100 rounded-y p-6 mb-6">
            <h3 className="text-lg font-semibold text-ink-900 mb-3">
              Invite a thoughtful friend
            </h3>
            <p className="text-slate-700 mb-4">
              Y works best when diverse perspectives come together with curiosity
            </p>
            <button
              onClick={handleCopyLink}
              className="btn btn-primary"
            >
              {copied ? '✓ Link copied!' : 'Copy invite link'}
            </button>
          </div>

          {/* Transparency Box */}
          <div className="border-l-4 border-amber-400 bg-amber-400 bg-opacity-10 p-4 rounded-r-y text-left">
            <h4 className="font-semibold text-ink-900 mb-2">
              Why wait?
            </h4>
            <p className="text-sm text-slate-700">
              We're staging pilots by topic and time zone to ensure quality matches and productive conversations. You'll hear from us soon!
            </p>
          </div>

          {/* Return Home */}
          <div className="mt-8 pt-6 border-t border-gray-300">
            <button
              onClick={() => navigate('/')}
              className="text-yblue-500 hover:underline font-medium"
            >
              Return to homepage
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-700">
            Check your email for updates on pilot access and conversation opportunities
          </p>
        </div>
      </div>
    </div>
  )
}
