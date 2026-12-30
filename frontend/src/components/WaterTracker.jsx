import { useState } from 'react'

const GOAL_GLASSES = 8 // ~2 liters at 250ml/glass

export default function WaterTracker({ startingIntakeLiters }) {
  const startingGlasses = Math.round(((startingIntakeLiters || 0) * 1000) / 250)
  const [glasses, setGlasses] = useState(Math.min(startingGlasses, GOAL_GLASSES))

  const pct = Math.min(100, Math.round((glasses / GOAL_GLASSES) * 100))

  return (
    <div className="card">
      <p className="text-sm text-slate-500 mb-2">💧 Water Intake Tracker</p>
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl font-bold text-wellness-blue-700">{glasses}</span>
        <span className="text-xs text-slate-400">of {GOAL_GLASSES} glasses (~2L goal)</span>
      </div>
      <div className="w-full bg-wellness-blue-100 rounded-full h-3 mb-3 overflow-hidden">
        <div
          className="bg-wellness-blue-400 h-3 rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setGlasses((g) => Math.max(0, g - 1))}
          className="btn-secondary px-3 py-1 text-sm"
        >
          −
        </button>
        <button
          onClick={() => setGlasses((g) => Math.min(GOAL_GLASSES + 4, g + 1))}
          className="btn-primary px-3 py-1 text-sm"
        >
          + Add glass
        </button>
      </div>
    </div>
  )
}
