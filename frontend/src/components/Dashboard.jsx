import { useState } from 'react'
import BMICard from './BMICard'
import WellnessGauge from './WellnessGauge'
import RiskBadge from './RiskBadge'
import RecommendationCard from './RecommendationCard'
import ProgressChart from './ProgressChart'
import HabitChecklist from './HabitChecklist'
import WaterTracker from './WaterTracker'
import SleepTracker from './SleepTracker'
import ExerciseTracker from './ExerciseTracker'
import Disclaimer from './Disclaimer'
import { downloadReport, saveDemoProfile, friendlyError } from '../api'

export default function Dashboard({ profile, analysis, onEditProfile, onStartOver }) {
  const [downloading, setDownloading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState(null)
  const [saveError, setSaveError] = useState(null)

  async function handleDownload() {
    setDownloading(true)
    try {
      await downloadReport(profile)
    } catch (err) {
      alert(friendlyError(err))
    } finally {
      setDownloading(false)
    }
  }

  async function handleSaveDemo() {
    setSaving(true)
    setSaveMessage(null)
    setSaveError(null)
    try {
      const res = await saveDemoProfile(profile)
      setSaveMessage(res.message || 'Saved!')
    } catch (err) {
      setSaveError(friendlyError(err))
    } finally {
      setSaving(false)
    }
  }

  const categories = [
    'Nutrition', 'Physical Activity', 'Sleep Improvement', 'Hydration',
    'Stress Management', 'Healthy Habits', 'When to Consult a Healthcare Professional',
  ]
  const grouped = categories
    .map((cat) => ({ cat, items: analysis.recommendations.filter((r) => r.category === cat) }))
    .filter((g) => g.items.length > 0)

  return (
    <div className="min-h-screen bg-wellness-blue-50 pb-16">
      {/* Header */}
      <div className="bg-white border-b border-wellness-blue-100">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">Welcome back,</p>
            <h1 className="text-2xl font-extrabold text-wellness-blue-700">{analysis.name} 👋</h1>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={onEditProfile} className="btn-secondary text-sm">Edit Profile</button>
            <button onClick={onStartOver} className="btn-secondary text-sm">Start Over</button>
            <button onClick={handleDownload} disabled={downloading} className="btn-primary text-sm">
              {downloading ? 'Preparing PDF...' : '⬇ Download Report'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <Disclaimer />

        {/* Summary row */}
        <div className="grid sm:grid-cols-3 gap-4">
          <BMICard bmi={analysis.bmi} category={analysis.bmi_category} />
          <WellnessGauge score={analysis.wellness_score} />
          <RiskBadge
            riskLevel={analysis.final_risk_level}
            ruleBasedRisk={analysis.rule_based_risk}
            mlRisk={analysis.ml_predicted_risk}
            mlConfidence={analysis.ml_confidence}
          />
        </div>

        {/* Recommendations */}
        <div>
          <h2 className="text-lg font-bold text-wellness-blue-700 mb-3">Your Personalized Recommendations</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {grouped.flatMap((g) =>
              g.items.map((rec, i) => <RecommendationCard key={`${g.cat}-${i}`} {...rec} />)
            )}
          </div>
        </div>

        {/* Trackers row */}
        <div>
          <h2 className="text-lg font-bold text-wellness-blue-700 mb-3">Trackers</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <WaterTracker startingIntakeLiters={profile.water_intake_liters} />
            <SleepTracker startingHours={profile.sleep_hours} />
            <ExerciseTracker />
          </div>
        </div>

        {/* Chart + checklist */}
        <div className="grid lg:grid-cols-2 gap-4">
          <ProgressChart currentScore={analysis.wellness_score} />
          <HabitChecklist />
        </div>

        {/* Save demo profile */}
        <div className="card">
          <h3 className="font-semibold text-wellness-blue-700 mb-1">Save this as a Demo Profile?</h3>
          <p className="text-xs text-slate-500 mb-3">
            By default nothing is stored. Click below only if you'd like to save this demo profile
            locally to the app's SQLite database for demonstration purposes.
          </p>
          <button onClick={handleSaveDemo} disabled={saving} className="btn-secondary text-sm">
            {saving ? 'Saving...' : 'Save Demo Profile'}
          </button>
          {saveMessage && <p className="text-xs text-wellness-green-600 mt-2">{saveMessage}</p>}
          {saveError && <p className="text-xs text-red-500 mt-2">{saveError}</p>}
        </div>

        <p className="text-[11px] text-slate-400 text-center">
          Privacy note: This is a student prototype. No login is required, and personal
          information is only stored if you explicitly click "Save Demo Profile."
        </p>
      </div>
    </div>
  )
}
