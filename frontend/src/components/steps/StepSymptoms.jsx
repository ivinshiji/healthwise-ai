import { Field } from './StepBasicInfo'

export default function StepSymptoms({ data, errors, onChange }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-wellness-blue-700 mb-1">Optional Symptom Description</h2>
      <p className="text-sm text-slate-500 mb-4">
        If you're experiencing anything you'd like general wellness context on, describe it
        briefly below. This is optional and is <span className="font-semibold">not</span> used
        for diagnosis.
      </p>

      <Field label="Symptom Description (optional)" error={errors.symptom_description}>
        <textarea
          className="input-field min-h-[110px]"
          placeholder="e.g. Feeling low energy in the afternoons"
          value={data.symptom_description}
          onChange={(e) => onChange('symptom_description', e.target.value)}
        />
      </Field>

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-700">
        ⚠️ If you are experiencing a medical emergency (e.g. chest pain, difficulty breathing,
        severe bleeding, fainting, stroke symptoms, a severe allergic reaction, or thoughts of
        self-harm), please contact emergency services immediately instead of using this app.
      </div>
    </div>
  )
}
