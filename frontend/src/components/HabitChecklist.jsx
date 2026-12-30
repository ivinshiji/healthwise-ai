import { useState } from 'react'

const DEFAULT_HABITS = [
  'Drink water regularly',
  'Move / stretch for 10+ minutes',
  'Eat a balanced meal',
  'Get to bed on time',
  'Take a mindful break',
]

export default function HabitChecklist() {
  const [checked, setChecked] = useState({})

  function toggle(habit) {
    setChecked((prev) => ({ ...prev, [habit]: !prev[habit] }))
  }

  const completedCount = Object.values(checked).filter(Boolean).length

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-slate-500">Daily Habit Checklist</p>
        <span className="text-xs text-wellness-green-600 font-semibold">
          {completedCount}/{DEFAULT_HABITS.length} done
        </span>
      </div>
      <div className="space-y-2">
        {DEFAULT_HABITS.map((habit) => (
          <label
            key={habit}
            className="flex items-center gap-3 text-sm text-slate-700 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={!!checked[habit]}
              onChange={() => toggle(habit)}
              className="w-4 h-4 accent-wellness-green-500"
            />
            <span className={checked[habit] ? 'line-through text-slate-400' : ''}>{habit}</span>
          </label>
        ))}
      </div>
      <p className="text-[11px] text-slate-400 mt-3">
        Checklist state is kept only in your current session (not saved).
      </p>
    </div>
  )
}
