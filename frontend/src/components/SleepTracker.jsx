import { useState } from 'react'

const GOAL_HOURS = 8

export default function SleepTracker({ startingHours }) {
  const [hours, setHours] = useState(startingHours || 7)

  const pct = Math.min(100, Math.round((hours / GOAL_HOURS) * 100))

  return (
    <div className="card">
      <p className="text-sm text-slate-500 mb-2">😴 Sleep Tracker (last night)</p>
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl font-bold text-wellness-blue-700">{hours}h</span>
        <span className="text-xs text-slate-400">goal: {GOAL_HOURS}h</span>
      </div>
      <input
        type="range"
        min="0"
        max="12"
        step="0.5"
        value={hours}
        onChange={(e) => setHours(Number(e.target.value))}
        className="w-full accent-wellness-blue-500"
      />
      <div className="w-full bg-wellness-blue-100 rounded-full h-2 mt-3 overflow-hidden">
        <div className="bg-wellness-green-400 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
