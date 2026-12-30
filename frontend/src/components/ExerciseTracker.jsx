import { useState } from 'react'

const GOAL_MINUTES = 30

export default function ExerciseTracker() {
  const [minutes, setMinutes] = useState(0)
  const pct = Math.min(100, Math.round((minutes / GOAL_MINUTES) * 100))

  return (
    <div className="card">
      <p className="text-sm text-slate-500 mb-2">🏃 Exercise Tracker (today)</p>
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl font-bold text-wellness-blue-700">{minutes} min</span>
        <span className="text-xs text-slate-400">goal: {GOAL_MINUTES} min</span>
      </div>
      <div className="w-full bg-wellness-blue-100 rounded-full h-3 mb-3 overflow-hidden">
        <div className="bg-wellness-blue-400 h-3 rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
      <div className="flex gap-2 flex-wrap">
        {[5, 10, 15].map((m) => (
          <button
            key={m}
            onClick={() => setMinutes((prev) => Math.min(180, prev + m))}
            className="btn-secondary px-3 py-1 text-sm"
          >
            +{m} min
          </button>
        ))}
        <button onClick={() => setMinutes(0)} className="text-xs text-slate-400 underline ml-1">
          reset
        </button>
      </div>
    </div>
  )
}
