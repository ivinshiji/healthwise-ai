const RISK_STYLES = {
  Low: 'bg-wellness-green-50 text-wellness-green-600 border-wellness-green-300',
  Moderate: 'bg-amber-50 text-amber-600 border-amber-300',
  High: 'bg-red-50 text-red-600 border-red-300',
}

export default function RiskBadge({ riskLevel, ruleBasedRisk, mlRisk, mlConfidence }) {
  const style = RISK_STYLES[riskLevel] || 'bg-slate-50 text-slate-600 border-slate-300'
  return (
    <div className="card">
      <p className="text-sm text-slate-500 mb-2">Lifestyle Risk Level</p>
      <span className={`badge border text-base ${style}`}>{riskLevel}</span>
      <p className="text-xs text-slate-400 mt-3">
        Rule-based: <span className="font-medium">{ruleBasedRisk}</span> · ML model:{' '}
        <span className="font-medium">{mlRisk}</span> ({Math.round(mlConfidence * 100)}% confidence)
      </p>
      <p className="text-[11px] text-slate-400 mt-1">
        This is a general-wellness indicator, not a medical diagnosis.
      </p>
    </div>
  )
}
