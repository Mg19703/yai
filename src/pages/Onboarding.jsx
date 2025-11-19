import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '../hooks/useOnboarding'
import topicsData from '../data/topics.json'
import ProgressBar from '../components/ProgressBar'
import ChipList from '../components/ChipList'
import FramedChoice from '../components/FramedChoice'
import Slider from '../components/Slider'
import TZPicker from '../components/TZPicker'
import EmailCapture from '../components/EmailCapture'
import { submitWaitlist } from '../utils/api'

export default function Onboarding() {
  const navigate = useNavigate()
  const { state, updateTopics, updateAnswer, updateComfort, updateTimezone, updateEmail } = useOnboarding()
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Generate steps: each topic gets 4 individual question steps
  const generateSteps = () => {
    const baseSteps = ['welcome', 'topics']
    const topicSteps = []

    state.topics.forEach(topicId => {
      topicSteps.push(
        `topic-${topicId}-q1`,
        `topic-${topicId}-q2`,
        `topic-${topicId}-q3`,
        `topic-${topicId}-q4`
      )
    })

    return [...baseSteps, ...topicSteps, 'comfort', 'timezone', 'email']
  }

  const steps = generateSteps()
  const totalSteps = steps.length
  const currentStepKey = steps[currentStep]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const canProceed = () => {
    if (currentStepKey === 'topics') {
      return state.topics.length >= 1 && state.topics.length <= 5
    }
    if (currentStepKey === 'timezone') {
      return state.tz !== ''
    }
    return true
  }

  // Auto-advance when user selects an option (for single-choice questions)
  const handleAnswerWithAutoAdvance = (topicId, questionId, value) => {
    updateAnswer(topicId, questionId, value)
    // Small delay for visual feedback before transitioning
    setTimeout(() => {
      handleNext()
    }, 300)
  }

  const handleSubmit = async (emailData) => {
    setIsSubmitting(true)
    updateEmail(emailData)

    try {
      await submitWaitlist({
        ...state,
        ...emailData
      })
      navigate('/confirmation')
    } catch (error) {
      console.error('Error submitting:', error)
      alert('There was an error submitting your information. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-mist-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        {currentStep > 0 && (
          <div className="mb-8">
            <ProgressBar current={currentStep} total={totalSteps} />
          </div>
        )}

        {/* Main Card */}
        <div key={currentStep} className="card animate-fade-in">
          {/* Welcome Step */}
          {currentStepKey === 'welcome' && (
            <WelcomeStep onNext={handleNext} />
          )}

          {/* Topics Selection */}
          {currentStepKey === 'topics' && (
            <TopicsStep
              value={state.topics}
              onChange={updateTopics}
              onNext={handleNext}
              onBack={handleBack}
              canProceed={canProceed()}
            />
          )}

          {/* Individual Topic Questions */}
          {currentStepKey.startsWith('topic-') && currentStepKey.includes('-q') && (
            <IndividualQuestionStep
              stepKey={currentStepKey}
              answers={state.answers}
              onAnswer={updateAnswer}
              onAnswerWithAutoAdvance={handleAnswerWithAutoAdvance}
              onNext={handleNext}
              onBack={handleBack}
            />
          )}

          {/* Comfort with Difference */}
          {currentStepKey === 'comfort' && (
            <ComfortStep
              value={state.comfort}
              onChange={updateComfort}
              onNext={handleNext}
              onBack={handleBack}
            />
          )}

          {/* Timezone & Availability */}
          {currentStepKey === 'timezone' && (
            <TimezoneStep
              value={{ timezone: state.tz, availability: state.availability }}
              onChange={updateTimezone}
              onNext={handleNext}
              onBack={handleBack}
              canProceed={canProceed()}
            />
          )}

          {/* Email Capture */}
          {currentStepKey === 'email' && (
            <EmailStep
              onSubmit={handleSubmit}
              onBack={handleBack}
              isSubmitting={isSubmitting}
            />
          )}
        </div>
      </div>
    </div>
  )
}

// Step Components
function WelcomeStep({ onNext }) {
  return (
    <div className="text-center py-8">
      <h2 className="text-3xl font-bold text-ink-900 mb-4">
        Let's get your Conversation Profile
      </h2>
      <p className="text-lg text-slate-700 mb-8">
        This helps us pair you thoughtfully when pilots open.
      </p>
      <button onClick={onNext} className="btn btn-primary">
        Begin
      </button>
    </div>
  )
}

function TopicsStep({ value, onChange, onNext, onBack, canProceed }) {
  const topicOptions = topicsData.topics.map(topic => ({
    id: topic.id,
    label: topic.name,
    icon: topic.icon
  }))

  return (
    <div className="py-6">
      <h2 className="text-2xl font-bold text-ink-900 mb-2">
        Which topics spark your curiosity?
      </h2>
      <p className="text-slate-700 mb-6">
        Select 1-5 topics you'd like to explore in conversations
      </p>

      <ChipList
        options={topicOptions}
        value={value}
        onChange={onChange}
        min={1}
        max={5}
        allowCustom={true}
      />

      <div className="flex justify-between mt-8">
        <button onClick={onBack} className="btn btn-secondary">
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`btn btn-primary ${!canProceed ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Continue
        </button>
      </div>
    </div>
  )
}

function IndividualQuestionStep({ stepKey, answers, onAnswer, onAnswerWithAutoAdvance, onNext, onBack }) {
  // Parse stepKey: "topic-{topicId}-q{questionNum}"
  const parts = stepKey.split('-')
  const questionId = parts[parts.length - 1] // e.g., "q1"
  const topicId = parts.slice(1, -1).join('-') // Handle topic IDs with hyphens

  const topic = topicsData.topics.find(t => t.id === topicId)
  if (!topic) return null

  const question = topic.questions[questionId]
  const topicAnswers = answers[topicId] || {}
  const currentAnswer = topicAnswers[questionId]

  const isSlider = question.type === 'slider'

  return (
    <div className="py-6">
      {/* Topic Header */}
      <div className="flex items-center mb-8">
        <span className="text-3xl mr-3">{topic.icon}</span>
        <h2 className="text-2xl font-bold text-ink-900">
          {topic.name}
        </h2>
      </div>

      {/* Question */}
      <div>
        <h3 className="text-xl font-semibold text-ink-900 mb-6">
          {question.prompt}
        </h3>

        {isSlider ? (
          // Slider - needs Continue button
          <>
            <Slider
              min={question.min}
              max={question.max}
              value={currentAnswer || 3}
              onChange={(value) => onAnswer(topicId, questionId, value)}
              labels={question.labels}
              name={questionId}
            />
            <div className="flex justify-between mt-8">
              <button onClick={onBack} className="btn btn-secondary">
                Back
              </button>
              <button onClick={onNext} className="btn btn-primary">
                Continue
              </button>
            </div>
          </>
        ) : (
          // Single choice - auto-advance
          <>
            <FramedChoice
              options={question.options}
              value={currentAnswer}
              onChange={(value) => onAnswerWithAutoAdvance(topicId, questionId, value)}
              name={questionId}
            />
            <div className="flex justify-start mt-8">
              <button onClick={onBack} className="btn btn-secondary">
                Back
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function ComfortStep({ value, onChange, onNext, onBack }) {
  return (
    <div className="py-6">
      <h2 className="text-2xl font-bold text-ink-900 mb-2">
        How comfortable are you talking with people who see things differently?
      </h2>
      <p className="text-slate-700 mb-6">
        You can always choose lighter prompts
      </p>

      <Slider
        min={1}
        max={5}
        value={value}
        onChange={onChange}
        labels={['Just starting', 'Very comfortable']}
        name="comfort-level"
      />

      <div className="flex justify-between mt-8">
        <button onClick={onBack} className="btn btn-secondary">
          Back
        </button>
        <button onClick={onNext} className="btn btn-primary">
          Continue
        </button>
      </div>
    </div>
  )
}

function TimezoneStep({ value, onChange, onNext, onBack, canProceed }) {
  return (
    <div className="py-6">
      <h2 className="text-2xl font-bold text-ink-900 mb-6">
        When and where are you?
      </h2>

      <TZPicker value={value} onChange={onChange} />

      <div className="flex justify-between mt-8">
        <button onClick={onBack} className="btn btn-secondary">
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`btn btn-primary ${!canProceed ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Continue
        </button>
      </div>
    </div>
  )
}

function EmailStep({ onSubmit, onBack, isSubmitting }) {
  return (
    <div className="py-6">
      <h2 className="text-2xl font-bold text-ink-900 mb-2">
        Join Y's founding circle
      </h2>
      <p className="text-slate-700 mb-6">
        We'll reach out when your conversation match is ready
      </p>

      <EmailCapture onSubmit={onSubmit} />

      <div className="mt-6">
        <button onClick={onBack} className="btn btn-secondary w-full" disabled={isSubmitting}>
          Back
        </button>
      </div>
    </div>
  )
}
