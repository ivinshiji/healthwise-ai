import { useState } from 'react'
import StepBasicInfo from './steps/StepBasicInfo'
import StepLifestyle from './steps/StepLifestyle'
import StepGoals from './steps/StepGoals'
import StepSymptoms from './steps/StepSymptoms'
import Disclaimer from './Disclaimer'

const STEP_LABELS = ['Basic Info', 'Lifestyle', 'Goals', 'Symptoms']

const emptyForm = {
  name: '', age: '', gender: '', height_cm: '', weight_kg: '',
  activity_level: '', sleep_hours: '', water_intake_liters: '',
  diet_preference: '', wellness_goal: '', lifestyle_concerns: [],
  allergies: '', symptom_description: '',
}

export default function WellnessForm({ initialData, onSubmit, submitting, submitError }) {
  const [step, setStep] = useState(0)
  const [data, setData] = useState(initialData ? { ...emptyForm, ...initialData } : emptyForm)
  const [errors, setErrors] = useState({})

  function handleChange(field, value) {
    setData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function handleToggleConcern(value) {
    setData((prev) => {
      const has = prev.lifestyle_concerns.includes(value)
      return {
        ...prev,
        lifestyle_concerns: has
          ? prev.lifestyle_concerns.filter((c) => c !== value)
          : [...prev.lifestyle_concerns, value],
      }
    })
  }

  function validateStep(currentStep) {
    const e = {}
    if (currentStep === 0) {
      if (!data.name.trim()) e.name = 'Please enter your name.'
      const age = Number(data.age)
      if (!data.age || age < 13 || age > 110) e.age = 'Please enter a valid age (13-110).'
      if (!data.gender) e.gender = 'Please select a gender option.'
      const h = Number(data.height_cm)
      if (!data.height_cm || h < 100 || h > 250) e.height_cm = 'Height should be between 100-250 cm.'
      const w = Number(data.weight_kg)
      if (!data.weight_kg || w < 25 || w > 300) e.weight_kg = 'Weight should be between 25-300 kg.'
    }
    if (currentStep === 1) {
      if (!data.activity_level) e.activity_level = 'Please select your activity level.'
      const s = Number(data.sleep_hours)
      if (data.sleep_hours === '' || s < 0 || s > 24) e.sleep_hours = 'Please enter valid sleep hours (0-24).'
      const wl = Number(data.water_intake_liters)
      if (data.water_intake_liters === '' || wl < 0 || wl > 15) e.water_intake_liters = 'Please enter a valid water intake (0-15 L).'
      if (!data.diet_preference) e.diet_preference = 'Please select a diet preference.'
    }
    if (currentStep === 2) {
      if (!data.wellness_goal) e.wellness_goal = 'Please select a wellness goal.'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleNext() {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1))
  }

  function handleBack() {
    setStep((s) => Math.max(s - 1, 0))
  }

  function handleSubmit() {
    if (!validateStep(step)) return
    const payload = {
      ...data,
      age: Number(data.age),
      height_cm: Number(data.height_cm),
      weight_kg: Number(data.weight_kg),
      sleep_hours: Number(data.sleep_hours),
      water_intake_liters: Number(data.water_intake_liters),
    }
    onSubmit(payload)
  }

  return (
    <div className="min-h-screen bg-wellness-blue-50 py-8 px-4">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-extrabold text-wellness-blue-700 text-center mb-1">
          Your Wellness Profile
        </h1>
        <p className="text-center text-sm text-slate-500 mb-6">
          Step {step + 1} of {STEP_LABELS.length}: {STEP_LABELS[step]}
        </p>

        {/* Progress bar */}
        <div className="flex gap-2 mb-6">
          {STEP_LABELS.map((label, i) => (
            <div
              key={label}
              className={`h-2 flex-1 rounded-full transition-colors ${
                i <= step ? 'bg-wellness-green-400' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>

        <div className="card mb-4">
          {step === 0 && <StepBasicInfo data={data} errors={errors} onChange={handleChange} />}
          {step === 1 && <StepLifestyle data={data} errors={errors} onChange={handleChange} />}
          {step === 2 && (
            <StepGoals
              data={data}
              errors={errors}
              onChange={handleChange}
              onToggleConcern={handleToggleConcern}
            />
          )}
          {step === 3 && <StepSymptoms data={data} errors={errors} onChange={handleChange} />}
        </div>

        {submitError && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-4">
            {submitError}
          </div>
        )}

        <div className="flex justify-between gap-3 mb-6">
          <button
            onClick={handleBack}
            disabled={step === 0}
            className="btn-secondary disabled:opacity-40"
          >
            Back
          </button>

          {step < STEP_LABELS.length - 1 ? (
            <button onClick={handleNext} className="btn-primary">Next</button>
          ) : (
            <button onClick={handleSubmit} disabled={submitting} className="btn-primary">
              {submitting ? 'Analyzing...' : 'Get My Recommendations'}
            </button>
          )}
        </div>

        <Disclaimer compact />
      </div>
    </div>
  )
}
