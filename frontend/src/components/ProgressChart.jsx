import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Demo data illustrating a typical weekly wellness-score trend.
// In a future version this would come from stored historical check-ins.
function buildDemoWeekData(currentScore) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  return days.map((day, i) => {
    const wobble = Math.round(Math.sin(i) * 5)
    const trend = Math.round((i / days.length) * 4)
    const value = Math.max(0, Math.min(100, currentScore - 8 + trend + wobble))
    return { day, score: value }
  })
}

export default function ProgressChart({ currentScore }) {
  const data = buildDemoWeekData(currentScore)
  return (
    <div className="card">
      <p className="text-sm text-slate-500 mb-1">Weekly Wellness Progress</p>
      <p className="text-xs text-slate-400 mb-3">Demo data for illustration</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5EEF3" />
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 12, borderColor: '#DCEDF7', fontSize: 12 }} />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#2E8B57"
            strokeWidth={3}
            dot={{ r: 4, fill: '#2E8B57' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
