import { Routes, Route } from 'react-router-dom'
import { OnboardingProvider } from './hooks/useOnboarding'
import Landing from './pages/Landing'
import OnboardingNew from './pages/OnboardingNew'
import Celebration from './pages/Celebration'
import Confirmation from './pages/Confirmation'

function App() {
  return (
    <OnboardingProvider>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/onboarding" element={<OnboardingNew />} />
          <Route path="/celebration" element={<Celebration />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
      </div>
    </OnboardingProvider>
  )
}

export default App
