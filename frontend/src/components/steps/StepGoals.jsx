import { Field } from './StepBasicInfo'

const GOALS = [
  { value: 'weight_management', label: 'Weight Management' },
  { value: 'better_fitness', label: 'Better Fitness' },
  { value: 'better_sleep', label: 'Better Sleep' },
  { value: 'stress_management', label: 'Stress Management' },
  { value: 'healthy_lifestyle', label: 'Healthy Lifestyle Overall' },
]

const CONCERNS = [
  { value: 'low_activity', label: 'Low physical activity' },
  { value: 'poor_sleep', label: 'Poor sleep' },
  { value: 'stress', label: 'Stress' },
  { value: 'unhealthy_eating', label: 'Unhealthy eating' },
]

export default function StepGoals({ data, errors, onChange, onToggleConcern }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-wellness-blue-700 mb-1">Goals & Concerns</h2>
      <p className="text-sm text-slate-500 mb-4">What would you like to focus on?</p>

      <Field label="Wellness Goal" error={errors.wellness_goal}>
        <select
          className="input-field"
          value={data.wellness_goal}
          onChange={(e) => onChange('wellness_goal', e.target.value)}
        >
          <option value="">Select your main goal</option>
          {GOALS.map((g) => (
            <option key={g.value} value={g.value}>{g.label}</option>
          ))}
        </select>
      </Field>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-2">
          Existing Lifestyle Concerns (select all that apply)
        </label>
        <div className="grid grid-cols-2 gap-2">
          {CONCERNS.map((c) => (
            <label
              key={c.value}
              className={`flex items-center gap-2 border rounded-xl px-3 py-2 text-sm cursor-pointer transition-colors
                ${data.lifestyle_concerns.includes(c.value)
                  ? 'bg-wellness-green-50 border-wellness-green-300 text-wellness-green-600'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              <input
                type="checkbox"
                checked={data.lifestyle_concerns.includes(c.value)}
                onChange={() => onToggleConcern(c.value)}
                className="accent-wellness-green-500"
              />
              {c.label}
            </label>
          ))}
        </div>
      </div>

      <Field label="Allergies or Dietary Restrictions (optional)">
        <input
          type="text"
          className="input-field"
          placeholder="e.g. Peanuts, Gluten, Lactose"
          value={data.allergies}
          onChange={(e) => onChange('allergies', e.target.value)}
        />
      </Field>
    </div>
  )
}
