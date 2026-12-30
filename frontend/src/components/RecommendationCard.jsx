const PRIORITY_STYLES = {
  High: 'bg-red-50 text-red-600',
  Medium: 'bg-amber-50 text-amber-600',
  Low: 'bg-wellness-green-50 text-wellness-green-600',
}

const CATEGORY_ICONS = {
  'Nutrition': '🥗',
  'Physical Activity': '🚶',
  'Sleep Improvement': '😴',
  'Hydration': '💧',
  'Stress Management': '🧘',
  'Healthy Habits': '✅',
  'When to Consult a Healthcare Professional': '🩺',
}

export default function RecommendationCard({ category, suggestion, why, priority }) {
  return (
    <div className="card h-full flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{CATEGORY_ICONS[category] || '💡'}</span>
          <h3 className="font-semibold text-wellness-blue-700 text-sm">{category}</h3>
        </div>
        <span className={`badge ${PRIORITY_STYLES[priority]}`}>{priority}</span>
      </div>
      <p className="text-sm text-slate-700 mb-2 flex-1">{suggestion}</p>
      <div className="bg-wellness-blue-50 rounded-lg px-3 py-2 text-xs text-wellness-blue-600">
        <span className="font-semibold">Why this was suggested: </span>
        {why}
      </div>
    </div>
  )
}
