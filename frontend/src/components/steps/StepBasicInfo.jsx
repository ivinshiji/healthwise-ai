export default function StepBasicInfo({ data, errors, onChange }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-wellness-blue-700 mb-1">Basic Information</h2>
      <p className="text-sm text-slate-500 mb-4">Let's start with a few details about you.</p>

      <Field label="Full Name" error={errors.name}>
        <input
          type="text"
          className="input-field"
          placeholder="e.g. Priya Sharma"
          value={data.name}
          onChange={(e) => onChange('name', e.target.value)}
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Age" error={errors.age}>
          <input
            type="number"
            className="input-field"
            placeholder="e.g. 25"
            value={data.age}
            onChange={(e) => onChange('age', e.target.value)}
          />
        </Field>
        <Field label="Gender" error={errors.gender}>
          <select
            className="input-field"
            value={data.gender}
            onChange={(e) => onChange('gender', e.target.value)}
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer_not_to_say">Prefer not to say</option>
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Height (cm)" error={errors.height_cm}>
          <input
            type="number"
            className="input-field"
            placeholder="e.g. 165"
            value={data.height_cm}
            onChange={(e) => onChange('height_cm', e.target.value)}
          />
        </Field>
        <Field label="Weight (kg)" error={errors.weight_kg}>
          <input
            type="number"
            className="input-field"
            placeholder="e.g. 60"
            value={data.weight_kg}
            onChange={(e) => onChange('weight_kg', e.target.value)}
          />
        </Field>
      </div>
    </div>
  )
}

export function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
      {children}
      {error && <p className="error-text">{error}</p>}
    </div>
  )
}
