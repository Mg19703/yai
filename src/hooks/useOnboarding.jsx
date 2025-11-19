import { createContext, useContext, useState, useEffect } from 'react'

const OnboardingContext = createContext()

const STORAGE_KEY = 'y_onboarding_draft'

const initialState = {
  name: '',
  intention: '',
  topics: [], // Array of { topic_id, topic_name, category, curiosity_reason, position, selection_order }
  values_compass: {
    individual_collective: 50,
    tradition_progress: 50,
    merit_equity: 50,
    local_global: 50,
    security_freedom: 50,
    practical_principled: 50,
    cautious_trusting: 50
  },
  conversation_preferences: {
    length: '',
    contrast_level: '',
    ai_guidance: ''
  },
  agreement_accepted: false,
  email: '',
  consent: false,
  onboarding_metadata: {
    started_at: null,
    completed_at: null,
    screens_viewed: 0,
    back_button_uses: 0
  }
}

export function OnboardingProvider({ children }) {
  const [state, setState] = useState(() => {
    // Load from localStorage on init
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const parsedState = JSON.parse(saved)
        // Merge with initialState to ensure all fields exist (backward compatibility)
        return {
          ...initialState,
          ...parsedState,
          values_compass: {
            ...initialState.values_compass,
            ...parsedState.values_compass
          },
          conversation_preferences: {
            ...initialState.conversation_preferences,
            ...parsedState.conversation_preferences
          },
          onboarding_metadata: {
            ...initialState.onboarding_metadata,
            ...parsedState.onboarding_metadata
          }
        }
      } catch (e) {
        console.error('Failed to parse saved state:', e)
        return initialState
      }
    }
    return initialState
  })

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const updateName = (name) => {
    setState(prev => ({ ...prev, name }))
  }

  const updateIntention = (intention) => {
    setState(prev => ({ ...prev, intention }))
  }

  const updateTopics = (topics) => {
    setState(prev => ({ ...prev, topics }))
  }

  const updateTopicAnswer = (topicId, field, value) => {
    setState(prev => ({
      ...prev,
      topics: prev.topics.map(topic =>
        topic.topic_id === topicId ? { ...topic, [field]: value } : topic
      )
    }))
  }

  const updateValuesCompass = (dimension, value) => {
    setState(prev => ({
      ...prev,
      values_compass: {
        ...prev.values_compass,
        [dimension]: value
      }
    }))
  }

  const updateConversationPreference = (field, value) => {
    setState(prev => ({
      ...prev,
      conversation_preferences: {
        ...prev.conversation_preferences,
        [field]: value
      }
    }))
  }

  const updateAgreement = (accepted) => {
    setState(prev => ({ ...prev, agreement_accepted: accepted }))
  }

  const updateEmail = (data) => {
    setState(prev => ({
      ...prev,
      email: data.email,
      consent: data.consent
    }))
  }

  const incrementScreensViewed = () => {
    setState(prev => ({
      ...prev,
      onboarding_metadata: {
        ...prev.onboarding_metadata,
        screens_viewed: prev.onboarding_metadata.screens_viewed + 1
      }
    }))
  }

  const incrementBackButtonUses = () => {
    setState(prev => ({
      ...prev,
      onboarding_metadata: {
        ...prev.onboarding_metadata,
        back_button_uses: prev.onboarding_metadata.back_button_uses + 1
      }
    }))
  }

  const startOnboarding = () => {
    setState(prev => ({
      ...prev,
      onboarding_metadata: {
        ...prev.onboarding_metadata,
        started_at: Date.now()
      }
    }))
  }

  const completeOnboarding = () => {
    setState(prev => ({
      ...prev,
      onboarding_metadata: {
        ...prev.onboarding_metadata,
        completed_at: Date.now()
      }
    }))
  }

  const clearOnboarding = () => {
    setState(initialState)
    localStorage.removeItem(STORAGE_KEY)
  }

  const value = {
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
    completeOnboarding,
    clearOnboarding
  }

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const context = useContext(OnboardingContext)
  if (!context) {
    throw new Error('useOnboarding must be used within OnboardingProvider')
  }
  return context
}
