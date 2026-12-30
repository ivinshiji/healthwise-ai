import { RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts'

function getColor(score) {
  if (score >= 75) return '#2E8B57' // green
  if (score >= 50) return '#4A90C4' // blue
  return '#E07A5F' // warm amber/red
}

export default function WellnessGauge({ score }) {
  const data = [{ name: 'score', value: score, fill: getColor(score) }]

  return (
    <div className="card flex flex-col items-center">
      <p className="text-sm text-slate-500 mb-1 self-start">Wellness Score</p>
      <div className="relative w-44 h-32">
        <RadialBarChart
          width={176}
          height={176}
          cx="50%"
          cy="70%"
          innerRadius="70%"
          outerRadius="100%"
          barSize={16}
          data={data}
          startAngle={180}
          endAngle={0}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar background dataKey="value" cornerRadius={10} angleAxisId={0} />
        </RadialBarChart>
        <div className="absolute inset-x-0 top-16 text-center">
          <span className="text-3xl font-extrabold text-wellness-blue-700">{score}</span>
          <span className="text-sm text-slate-400">/100</span>
        </div>
      </div>
    </div>
  )
}
