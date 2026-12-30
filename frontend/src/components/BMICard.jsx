const CATEGORY_COLORS = {
  'Underweight': 'text-amber-500 bg-amber-50',
  'Healthy range': 'text-wellness-green-500 bg-wellness-green-50',
  'Overweight': 'text-amber-600 bg-amber-50',
  'High range': 'text-red-500 bg-red-50',
}

export default function BMICard({ bmi, category }) {
  const colorClass = CATEGORY_COLORS[category] || 'text-slate-500 bg-slate-50'
  return (
    <div className="card">
      <p className="text-sm text-slate-500 mb-1">Body Mass Index</p>
      <div className="flex items-end gap-2">
        <span className="text-4xl font-extrabold text-wellness-blue-700">{bmi}</span>
        <span className="text-sm text-slate-400 mb-1">kg/m²</span>
      </div>
      <span className={`badge mt-3 ${colorClass}`}>{category}</span>
    </div>
  )
}
