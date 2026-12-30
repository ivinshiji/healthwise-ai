import { useEffect, useState } from 'react'
import { getDemoProfiles, friendlyError } from '../api'

export default function DemoProfilePicker({ onSelect, onBack }) {
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getDemoProfiles()
      .then(setProfiles)
      .catch((err) => setError(friendlyError(err)))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-wellness-blue-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <button onClick={onBack} className="text-sm text-wellness-blue-600 mb-4">← Back</button>
        <h1 className="text-2xl font-extrabold text-wellness-blue-700 mb-2">Try a Demo Profile</h1>
        <p className="text-sm text-slate-500 mb-6">
          Pick a sample profile to instantly see the dashboard and recommendations in action.
        </p>

        {loading && <p className="text-slate-500 text-sm">Loading demo profiles...</p>}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="grid sm:grid-cols-2 gap-4">
          {profiles.map((p) => (
            <button
              key={p.name}
              onClick={() => onSelect(p)}
              className="card text-left hover:shadow-lg hover:-translate-y-0.5 transition-transform"
            >
              <h3 className="font-semibold text-wellness-blue-700">{p.name}</h3>
              <p className="text-xs text-slate-500 mt-1">
                {p.age} yrs · {p.gender} · {p.activity_level.replace('_', ' ')}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Goal: {p.wellness_goal.replace('_', ' ')}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
