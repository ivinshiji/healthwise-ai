import { Field } from './StepBasicInfo'

const ACTIVITY_OPTIONS = [
  { value: 'sedentary', label: 'Sedentary (little to no exercise)' },
  { value: 'light', label: 'Light (1-2 days/week)' },
  { value: 'moderate', label: 'Moderate (3-4 days/week)' },
  { value: 'active', label: 'Active (5-6 days/week)' },
  { value: 'very_active', label: 'Very active (daily / intense)' },
]

export default function StepLifestyle({ data, errors, onChange }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-wellness-blue-700 mb-1">Lifestyle Habits</h2>
      <p className="text-sm text-slate-500 mb-4">Tell us about your daily habits.</p>

      <Field label="Activity Level" error={errors.activity_level}>
        <select
          className="input-field"
          value={data.activity_level}
          onChange={(e) => onChange('activity_level', e.target.value)}
        >
          <option value="">Select your activity level</option>
          {ACTIVITY_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Average Sleep (hours/night)" error={errors.sleep_hours}>
          <input
            type="number"
            step="0.5"
            className="input-field"
            placeholder="e.g. 7"
            value={data.sleep_hours}
            onChange={(e) => onChange('sleep_hours', e.target.value)}
          />
        </Field>
        <Field label="Water Intake (liters/day)" error={errors.water_intake_liters}>
          <input
            type="number"
            step="0.1"
            className="input-field"
            placeholder="e.g. 2"
            value={data.water_intake_liters}
            onChange={(e) => onChange('water_intake_liters', e.target.value)}
          />
        </Field>
      </div>

      <Field label="Diet Preference" error={errors.diet_preference}>
        <select
          className="input-field"
          value={data.diet_preference}
          onChange={(e) => onChange('diet_preference', e.target.value)}
        >
          <option value="">Select</option>
          <option value="vegetarian">Vegetarian</option>
          <option value="non_vegetarian">Non-Vegetarian</option>
          <option value="vegan">Vegan</option>
          <option value="other">Other</option>
        </select>
      </Field>
    </div>
  )
}
