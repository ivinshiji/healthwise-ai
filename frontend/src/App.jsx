import { useState } from 'react'
import LandingPage from './components/LandingPage'
import WellnessForm from './components/WellnessForm'
import DemoProfilePicker from './components/DemoProfilePicker'
import EmergencyAlert from './components/EmergencyAlert'
import Dashboard from './components/Dashboard'
import { analyzeProfile, friendlyError } from './api'

// Simple view-based "routing" (no router needed for this single-flow app)
const VIEWS = {
  LANDING: 'landing',
  FORM: 'form',
  DEMO_PICKER: 'demo_picker',
  EMERGENCY: 'emergency',
  DASHBOARD: 'dashboard',
}

export default function App() {
  const [view, setView] = useState(VIEWS.LANDING)
  const [profile, setProfile] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [emergencyInfo, setEmergencyInfo] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  async function handleFormSubmit(formData) {
    setSubmitting(true)
    setSubmitError(null)
    try {
      const result = await analyzeProfile(formData)
      setProfile(formData)
      if (result.is_emergency) {
        setEmergencyInfo(result)
        setView(VIEWS.EMERGENCY)
      } else {
        setAnalysis(result)
        setView(VIEWS.DASHBOARD)
      }
    } catch (err) {
      setSubmitError(friendlyError(err))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDemoSelect(demoProfile) {
    setSubmitting(true)
    setSubmitError(null)
    try {
      const result = await analyzeProfile(demoProfile)
      setProfile(demoProfile)
      if (result.is_emergency) {
        setEmergencyInfo(result)
        setView(VIEWS.EMERGENCY)
      } else {
        setAnalysis(result)
        setView(VIEWS.DASHBOARD)
      }
    } catch (err) {
      alert(friendlyError(err))
    } finally {
      setSubmitting(false)
    }
  }

  function resetAll() {
    setProfile(null)
    setAnalysis(null)
    setEmergencyInfo(null)
    setSubmitError(null)
    setView(VIEWS.LANDING)
  }

  if (view === VIEWS.LANDING) {
    return (
      <LandingPage
        onStart={() => setView(VIEWS.FORM)}
        onLoadDemo={() => setView(VIEWS.DEMO_PICKER)}
      />
    )
  }

  if (view === VIEWS.DEMO_PICKER) {
    return (
      <DemoProfilePicker
        onSelect={handleDemoSelect}
        onBack={() => setView(VIEWS.LANDING)}
      />
    )
  }

  if (view === VIEWS.FORM) {
    return (
      <WellnessForm
        initialData={profile}
        onSubmit={handleFormSubmit}
        submitting={submitting}
        submitError={submitError}
      />
    )
  }

  if (view === VIEWS.EMERGENCY) {
    return (
      <EmergencyAlert
        message={emergencyInfo?.message}
        matchedCategories={emergencyInfo?.matched_categories}
        onBack={() => setView(VIEWS.FORM)}
      />
    )
  }

  if (view === VIEWS.DASHBOARD) {
    return (
      <Dashboard
        profile={profile}
        analysis={analysis}
        onEditProfile={() => setView(VIEWS.FORM)}
        onStartOver={resetAll}
      />
    )
  }

  return null
}
