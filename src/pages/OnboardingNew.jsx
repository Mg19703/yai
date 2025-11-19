// OnboardingNew - Complete 28-screen onboarding flow
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '../hooks/useOnboarding'
import topicsData from '../data/topicsNew.json'
import topicPositions from '../data/topicPositions.json'
import ProgressBar from '../components/ProgressBar'
import LargeCard from '../components/LargeCard'
import ValueSlider from '../components/ValueSlider'
import CategorySelector from '../components/CategorySelector'
import EmailCapture from '../components/EmailCapture'
import { submitWaitlist } from '../utils/api'

export default function OnboardingNew() {
  const navigate = useNavigate()
  const {
    state,
    updateName,
    updateIntention,
    updateTopics,
    updateTopicAnswer,
    updateValuesCompass,
    updateConversationPreference,
    updateAgreement,
    updateEmail,
    incrementScreensViewed,
    incrementBackButtonUses,
    startOnboarding,
    completeOnboarding
  } = useOnboarding()

  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Initialize onboarding on mount
  useEffect(() => {
    if (state?.onboarding_metadata && !state.onboarding_metadata.started_at) {
      startOnboarding()
    }
  }, [])

  // Generate screen sequence
  const generateScreens = () => {
    const baseScreens = [
      'welcome',
      'name',
      'intention',
      'topic_intro',
      'topic_selection'
    ]

    // Add topic-specific screens (2 questions per topic: curiosity + position)
    const topicScreens = []
    if (state.topics && state.topics.length > 0) {
      state.topics.forEach(topic => {
        topicScreens.push(`topic_${topic.topic_id}_curiosity`)
        topicScreens.push(`topic_${topic.topic_id}_position`)
      })
    }

    // Values compass screens
    const valuesScreens = [
      'values_intro',
      'values_individual_collective',
      'values_tradition_progress',
      'values_merit_equity',
      'values_local_global',
      'values_security_freedom',
      'values_practical_principled',
      'values_cautious_trusting'
    ]

    // Final screens
    const finalScreens = [
      'conversation_length',
      'contrast_level',
      'ai_guidance',
      'agreement',
      'email'
    ]

    return [...baseScreens, ...topicScreens, ...valuesScreens, ...finalScreens]
  }

  const screens = generateScreens()
  const currentScreen = screens[currentStep]
  const totalSteps = screens.length

  // Navigation handlers
  const handleNext = () => {
    if (currentStep < screens.length - 1) {
      setCurrentStep(currentStep + 1)
      incrementScreensViewed()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      incrementBackButtonUses()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleAutoAdvance = (callback) => {
    callback()
    setTimeout(() => {
      handleNext()
    }, 500)
  }

  // Validation
  const canProceed = () => {
    switch (currentScreen) {
      case 'topic_selection':
        return state.topics.length >= 3 && state.topics.length <= 5
      case 'agreement':
        return state.agreement_accepted
      default:
        return true
    }
  }

  // Submit handler
  const handleSubmit = async (emailData) => {
    setIsSubmitting(true)
    updateEmail(emailData)
    completeOnboarding()

    try {
      await submitWaitlist(state)
      navigate('/celebration')
    } catch (error) {
      console.error('Error submitting:', error)
      alert('There was an error submitting your information. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Show progress bar after welcome screen
  const showProgress = currentStep > 0 && currentScreen !== 'celebration'

  return (
    <div className="min-h-screen bg-mist-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar */}
        {showProgress && (
          <div className="mb-6">
            <ProgressBar current={currentStep} total={totalSteps} />
          </div>
        )}

        {/* Back Button */}
        {currentStep > 0 && currentScreen !== 'celebration' && (
          <button
            onClick={handleBack}
            className="mb-4 text-yblue-500 hover:text-blue-600 font-medium flex items-center gap-2 focus-ring rounded px-2 py-1"
          >
            ← Back
          </button>
        )}

        {/* Main Card */}
        <div key={currentStep} className="card animate-fade-in">
          {/* Screen Routing */}
          {currentScreen === 'welcome' && <WelcomeScreen onNext={handleNext} />}

          {currentScreen === 'name' && (
            <NameScreen value={state.name} onChange={updateName} onNext={handleNext} />
          )}

          {currentScreen === 'intention' && (
            <IntentionScreen
              value={state.intention}
              onChange={(val) => handleAutoAdvance(() => updateIntention(val))}
            />
          )}

          {currentScreen === 'topic_intro' && <TopicIntroScreen onNext={handleNext} />}

          {currentScreen === 'topic_selection' && (
            <TopicSelectionScreen
              value={state.topics}
              onChange={updateTopics}
              onNext={handleNext}
              canProceed={canProceed()}
            />
          )}

          {/* Topic Questions - Curiosity */}
          {currentScreen.startsWith('topic_') && currentScreen.includes('_curiosity') && (
            <TopicCuriosityScreen
              topicId={currentScreen.replace('topic_', '').replace('_curiosity', '')}
              topics={state.topics}
              onChange={(val) => handleAutoAdvance(() => {
                const topicId = currentScreen.replace('topic_', '').replace('_curiosity', '')
                updateTopicAnswer(topicId, 'curiosity_reason', val)
              })}
            />
          )}

          {/* Topic Questions - Position */}
          {currentScreen.startsWith('topic_') && currentScreen.includes('_position') && (
            <TopicPositionScreen
              topicId={currentScreen.replace('topic_', '').replace('_position', '')}
              topics={state.topics}
              onChange={(val) => {
                const topicId = currentScreen.replace('topic_', '').replace('_position', '')
                updateTopicAnswer(topicId, 'position', val)
              }}
              onNext={handleNext}
            />
          )}

          {/* Values Compass */}
          {currentScreen === 'values_intro' && <ValuesIntroScreen onNext={handleNext} />}

          {currentScreen === 'values_individual_collective' && (
            <ValuesScreen
              value={state.values_compass.individual_collective}
              onChange={(val) => updateValuesCompass('individual_collective', val)}
              onNext={handleNext}
              question="How do you see individual vs collective responsibility?"
              leftLabel="Individual Freedom"
              leftIcon="🙋"
              rightLabel="Collective Responsibility"
              rightIcon="🤝"
              helperText="Should people prioritize personal autonomy or community obligations?"
            />
          )}

          {currentScreen === 'values_tradition_progress' && (
            <ValuesScreen
              value={state.values_compass.tradition_progress}
              onChange={(val) => updateValuesCompass('tradition_progress', val)}
              onNext={handleNext}
              question="Where do you stand on tradition vs progress?"
              leftLabel="Tradition & Stability"
              leftIcon="🏛️"
              rightLabel="Progress & Change"
              rightIcon="🚀"
              helperText="Should we preserve established ways or embrace transformation?"
            />
          )}

          {currentScreen === 'values_merit_equity' && (
            <ValuesScreen
              value={state.values_compass.merit_equity}
              onChange={(val) => updateValuesCompass('merit_equity', val)}
              onNext={handleNext}
              question="How should success be achieved?"
              leftLabel="Merit & Competition"
              leftIcon="🏆"
              rightLabel="Equity & Support"
              rightIcon="🤲"
              helperText="Should success come from individual achievement or should systems ensure fairness?"
            />
          )}

          {currentScreen === 'values_local_global' && (
            <ValuesScreen
              value={state.values_compass.local_global}
              onChange={(val) => updateValuesCompass('local_global', val)}
              onNext={handleNext}
              question="What's your orientation to community?"
              leftLabel="Local & Familiar"
              leftIcon="🏠"
              rightLabel="Global & Diverse"
              rightIcon="🌍"
              helperText="Should we prioritize what's close to home or embrace global interconnection?"
            />
          )}

          {currentScreen === 'values_security_freedom' && (
            <ValuesScreen
              value={state.values_compass.security_freedom}
              onChange={(val) => updateValuesCompass('security_freedom', val)}
              onNext={handleNext}
              question="When they conflict, what matters more?"
              leftLabel="Security & Order"
              leftIcon="🛡️"
              rightLabel="Freedom & Flexibility"
              rightIcon="🕊️"
              helperText="Safety and protection, or liberty and openness?"
            />
          )}

          {currentScreen === 'values_practical_principled' && (
            <ValuesScreen
              value={state.values_compass.practical_principled}
              onChange={(val) => updateValuesCompass('practical_principled', val)}
              onNext={handleNext}
              question="How do you make decisions?"
              leftLabel="Practical Solutions"
              leftIcon="🔧"
              rightLabel="Principled Stands"
              rightIcon="⚖️"
              helperText="Are you more drawn to what works or what's right?"
            />
          )}

          {currentScreen === 'values_cautious_trusting' && (
            <ValuesScreen
              value={state.values_compass.cautious_trusting}
              onChange={(val) => updateValuesCompass('cautious_trusting', val)}
              onNext={handleNext}
              question="How do you view humanity?"
              leftLabel="Cautious & Protective"
              leftIcon="🔒"
              rightLabel="Trusting & Optimistic"
              rightIcon="🤗"
              helperText="Do we need safeguards or can we generally trust people to do good?"
            />
          )}

          {/* Conversation Preferences */}
          {currentScreen === 'conversation_length' && (
            <ConversationLengthScreen
              value={state.conversation_preferences.length}
              onChange={(val) => handleAutoAdvance(() => updateConversationPreference('length', val))}
            />
          )}

          {currentScreen === 'contrast_level' && (
            <ContrastLevelScreen
              value={state.conversation_preferences.contrast_level}
              onChange={(val) => handleAutoAdvance(() => updateConversationPreference('contrast_level', val))}
            />
          )}

          {currentScreen === 'ai_guidance' && (
            <AIGuidanceScreen
              value={state.conversation_preferences.ai_guidance}
              onChange={(val) => handleAutoAdvance(() => updateConversationPreference('ai_guidance', val))}
            />
          )}

          {/* Agreement & Email */}
          {currentScreen === 'agreement' && (
            <AgreementScreen
              accepted={state.agreement_accepted}
              onChange={updateAgreement}
              onNext={handleNext}
              canProceed={canProceed()}
            />
          )}

          {currentScreen === 'email' && (
            <EmailScreen onSubmit={handleSubmit} isSubmitting={isSubmitting} />
          )}
        </div>
      </div>
    </div>
  )
}

// ===== SCREEN COMPONENTS =====

function WelcomeScreen({ onNext }) {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-ink-900 mb-6">
        Welcome to Y
      </h1>
      <div className="text-lg md:text-xl text-slate-700 space-y-4 mb-10 max-w-2xl mx-auto">
        <p>A place to explore why people believe what they believe.</p>
        <p className="font-medium">Not debate. Not convincing.<br/>Just curiosity and understanding.</p>
        <p className="text-base">Ready? This takes about 5 minutes.</p>
      </div>
      <button onClick={onNext} className="btn btn-primary text-lg px-8 py-4">
        Let's begin
      </button>
    </div>
  )
}

function NameScreen({ value, onChange, onNext }) {
  const [name, setName] = useState(value)

  const handleContinue = () => {
    onChange(name)
    onNext()
  }

  const handleSkip = () => {
    onChange('')
    onNext()
  }

  return (
    <div className="py-8">
      <h2 className="text-3xl font-bold text-ink-900 mb-6 text-center">
        What should we call you?
      </h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleContinue()}
        placeholder="Your name or nickname"
        className="input text-lg text-center mb-4"
        autoFocus
      />
      <p className="text-sm text-slate-700 text-center mb-8">
        Your conversations are anonymous — this is just for us.
      </p>
      <div className="flex justify-between items-center">
        <button onClick={handleSkip} className="text-slate-700 hover:text-yblue-500 font-medium">
          Skip
        </button>
        <button onClick={handleContinue} className="btn btn-primary">
          Continue
        </button>
      </div>
    </div>
  )
}

function IntentionScreen({ value, onChange }) {
  const options = [
    { id: 'understand', icon: '🧭', label: 'Understand', description: 'different perspectives' },
    { id: 'challenge', icon: '🔍', label: 'Challenge', description: 'my assumptions' },
    { id: 'practice', icon: '🤝', label: 'Practice', description: 'empathy skills' },
    { id: 'escape', icon: '💬', label: 'Escape', description: 'echo chambers' },
    { id: 'figuring_out', icon: '🌱', label: 'Still figuring it out', description: '' }
  ]

  return (
    <div className="py-8">
      <h2 className="text-3xl font-bold text-ink-900 mb-8 text-center">
        Why are you here?
      </h2>
      <LargeCard options={options} value={value} onChange={onChange} />
    </div>
  )
}

function TopicIntroScreen({ onNext }) {
  return (
    <div className="py-8 text-center">
      <h2 className="text-3xl font-bold text-ink-900 mb-4">
        What topics interest you most?
      </h2>
      <p className="text-lg text-slate-700 mb-8">
        Choose 3 to 5 areas where you'd like to explore different viewpoints and share your own perspective.
      </p>
      <button onClick={onNext} className="btn btn-primary">
        Choose topics
      </button>
    </div>
  )
}

function TopicSelectionScreen({ value, onChange, onNext, canProceed }) {
  return (
    <div className="py-8">
      <h2 className="text-3xl font-bold text-ink-900 mb-6 text-center">
        Select your topic areas
      </h2>
      <CategorySelector
        categories={topicsData.categories}
        selected={value}
        onChange={onChange}
        min={3}
        max={5}
      />
      <div className="mt-8">
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`btn btn-primary w-full ${!canProceed ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Continue
        </button>
      </div>
    </div>
  )
}

function TopicCuriosityScreen({ topicId, topics, onChange }) {
  const topic = topics.find(t => t.topic_id === topicId)
  const currentValue = topic?.curiosity_reason

  // Debug: log if topic not found
  if (!topic) {
    console.error('=== DEBUG: Topic not found ===')
    console.error('Looking for topicId:', topicId)
    console.error('Available topics:', topics)
    console.error('Topic IDs in array:', topics.map(t => t.topic_id))
    return (
      <div className="py-8 text-center">
        <p className="text-red-500 mb-4">Error: Topic not found</p>
        <p className="text-sm text-gray-600 mb-4">Looking for: {topicId}</p>
        <p className="text-sm text-gray-600 mb-4">Available: {topics.map(t => t.topic_id).join(', ')}</p>
        <button
          onClick={() => {
            localStorage.removeItem('y_onboarding_draft')
            window.location.reload()
          }}
          className="btn btn-primary"
        >
          Clear data and restart
        </button>
      </div>
    )
  }

  const options = [
    { id: 'learning', icon: '📖', label: "I'm still learning about it", description: '' },
    { id: 'have_view', icon: '🤔', label: 'I have a view but want other perspectives', description: '' },
    { id: 'affects_life', icon: '💭', label: 'It affects my life directly', description: '' },
    { id: 'feel_strongly', icon: '🧭', label: 'I feel strongly and want to understand why others disagree', description: '' }
  ]

  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold text-ink-900 mb-8 text-center">
        Why are you curious about {topic.topic_name}?
      </h2>
      <LargeCard options={options} value={currentValue} onChange={onChange} />
    </div>
  )
}

function TopicPositionScreen({ topicId, topics, onChange, onNext }) {
  const topic = topics.find(t => t.topic_id === topicId)
  const positionConfig = topicPositions[topicId]
  const currentValue = topic?.position !== undefined ? topic.position : 50

  // Debug: log if topic not found
  if (!topic) {
    console.error('=== DEBUG: Topic not found ===')
    console.error('Looking for topicId:', topicId)
    console.error('Available topics:', topics)
    console.error('Topic IDs in array:', topics.map(t => t.topic_id))
    return (
      <div className="py-8 text-center">
        <p className="text-red-500 mb-4">Error: Topic not found</p>
        <p className="text-sm text-gray-600 mb-4">Looking for: {topicId}</p>
        <p className="text-sm text-gray-600 mb-4">Available: {topics.map(t => t.topic_id).join(', ')}</p>
        <button
          onClick={() => {
            localStorage.removeItem('y_onboarding_draft')
            window.location.reload()
          }}
          className="btn btn-primary"
        >
          Clear data and restart
        </button>
      </div>
    )
  }

  if (!positionConfig) {
    console.error('=== DEBUG: Position config not found for:', topicId)
    return (
      <div className="py-8 text-center">
        <p className="text-red-500 mb-4">Error: Position configuration not found for this topic</p>
        <button onClick={onNext} className="btn btn-primary">
          Skip this question
        </button>
      </div>
    )
  }

  const handleSkip = () => {
    onChange(null)
    onNext()
  }

  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold text-ink-900 mb-2 text-center">
        {topic.topic_name}
      </h2>
      <p className="text-lg text-slate-700 mb-8 text-center">
        {positionConfig.question}
      </p>

      <ValueSlider
        leftLabel={positionConfig.leftLabel}
        leftIcon=""
        rightLabel={positionConfig.rightLabel}
        rightIcon=""
        value={currentValue}
        onChange={onChange}
        helperText={`${positionConfig.leftDescription} ← → ${positionConfig.rightDescription}`}
      />

      <div className="mt-8 flex flex-col gap-4">
        <button onClick={onNext} className="btn btn-primary w-full">
          Continue
        </button>
        <button
          onClick={handleSkip}
          className="text-slate-700 hover:text-yblue-500 font-medium text-center"
        >
          I'm not sure about this topic
        </button>
      </div>
    </div>
  )
}

function ValuesIntroScreen({ onNext }) {
  return (
    <div className="py-8 text-center">
      <h2 className="text-3xl font-bold text-ink-900 mb-6">
        Now let's understand what matters most to you
      </h2>
      <p className="text-lg text-slate-700 mb-4">
        These aren't about right or wrong — they're about your priorities.
      </p>
      <p className="text-lg text-slate-700 mb-8">
        On the next screens, you'll see value pairs. Move the slider to show where you stand.
      </p>
      <button onClick={onNext} className="btn btn-primary">
        Continue
      </button>
    </div>
  )
}

function ValuesScreen({ value, onChange, onNext, question, leftLabel, leftIcon, rightLabel, rightIcon, helperText }) {
  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold text-ink-900 mb-8 text-center">
        {question}
      </h2>
      <ValueSlider
        leftLabel={leftLabel}
        leftIcon={leftIcon}
        rightLabel={rightLabel}
        rightIcon={rightIcon}
        value={value}
        onChange={onChange}
        helperText={helperText}
      />
      <div className="mt-8">
        <button onClick={onNext} className="btn btn-primary w-full">
          Continue
        </button>
      </div>
    </div>
  )
}

function ConversationLengthScreen({ value, onChange }) {
  const options = [
    { id: 'quick', icon: '⚡', label: 'Quick', description: '10 minutes' },
    { id: 'standard', icon: '💬', label: 'Standard', description: '20 minutes' },
    { id: 'deep', icon: '🗣️', label: 'Deep', description: '30+ minutes' }
  ]

  return (
    <div className="py-8">
      <h2 className="text-3xl font-bold text-ink-900 mb-8 text-center">
        How long should conversations be?
      </h2>
      <LargeCard options={options} value={value} onChange={onChange} />
    </div>
  )
}

function ContrastLevelScreen({ value, onChange }) {
  const options = [
    { id: 'slight', icon: '👥', label: 'Slightly different', description: 'Adjacent views' },
    { id: 'moderate', icon: '🤝', label: 'Moderately different', description: 'Clear contrast' },
    { id: 'very', icon: '🎯', label: 'Very different', description: 'Opposite views' },
    { id: 'surprise', icon: '🎲', label: 'Surprise me', description: 'Mix it up' }
  ]

  return (
    <div className="py-8">
      <h2 className="text-3xl font-bold text-ink-900 mb-8 text-center">
        How different should their views be from yours?
      </h2>
      <LargeCard options={options} value={value} onChange={onChange} />
    </div>
  )
}

function AIGuidanceScreen({ value, onChange }) {
  const options = [
    { id: 'active', icon: '🤖', label: 'Active help', description: 'Guide me actively' },
    { id: 'gentle', icon: '🫱', label: 'Gentle nudges', description: 'Subtle prompts' },
    { id: 'only_if_needed', icon: '👀', label: 'Only if needed', description: 'Just watch' },
    { id: 'human_only', icon: '🙅', label: 'Human-only', description: 'No AI please' }
  ]

  return (
    <div className="py-8">
      <h2 className="text-3xl font-bold text-ink-900 mb-8 text-center">
        How much AI guidance do you want during conversations?
      </h2>
      <LargeCard options={options} value={value} onChange={onChange} />
    </div>
  )
}

function AgreementScreen({ accepted, onChange, onNext, canProceed }) {
  const [checkedItems, setCheckedItems] = useState({
    understand: false,
    listen: false,
    private: false,
    respect: false,
    pause: false
  })

  const agreements = [
    { id: 'understand', label: "I'm here to understand, not win" },
    { id: 'listen', label: "I'll listen with curiosity" },
    { id: 'private', label: "I'll keep conversations private" },
    { id: 'respect', label: "I'll respect others and myself" },
    { id: 'pause', label: "I can pause anytime if I need to" }
  ]

  const handleCheck = (id) => {
    const newChecked = { ...checkedItems, [id]: !checkedItems[id] }
    setCheckedItems(newChecked)
    const allChecked = Object.values(newChecked).every(v => v)
    onChange(allChecked)
  }

  return (
    <div className="py-8">
      <h2 className="text-3xl font-bold text-ink-900 mb-4 text-center">
        One last thing — the Y Agreement
      </h2>
      <div className="space-y-4 my-8">
        {agreements.map(agreement => (
          <label key={agreement.id} className="flex items-start cursor-pointer p-4 rounded-y hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={checkedItems[agreement.id]}
              onChange={() => handleCheck(agreement.id)}
              className="mt-1 h-6 w-6 text-yblue-500 focus:ring-yblue-500 border-gray-300 rounded cursor-pointer"
            />
            <span className="ml-4 text-lg text-slate-700">{agreement.label}</span>
          </label>
        ))}
      </div>
      <button
        onClick={onNext}
        disabled={!canProceed}
        className={`btn btn-primary w-full ${!canProceed ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        I agree
      </button>
    </div>
  )
}

function EmailScreen({ onSubmit, isSubmitting }) {
  return (
    <div className="py-8">
      <h2 className="text-3xl font-bold text-ink-900 mb-4 text-center">
        Join Y's founding circle
      </h2>
      <p className="text-lg text-slate-700 mb-8 text-center">
        We'll reach out when your conversation match is ready
      </p>
      <EmailCapture onSubmit={onSubmit} />
    </div>
  )
}
