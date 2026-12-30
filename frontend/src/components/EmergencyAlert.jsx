export default function EmergencyAlert({ message, matchedCategories, onBack }) {
  return (
    <div className="min-h-screen bg-red-50 flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white border-4 border-red-500 rounded-2xl shadow-xl p-6 md:p-8 text-center">
        <div className="text-5xl mb-3">🚨</div>
        <h1 className="text-2xl font-extrabold text-red-600 mb-3">
          This may be a medical emergency
        </h1>
        <p className="text-slate-700 mb-4">{message}</p>

        {matchedCategories?.length > 0 && (
          <p className="text-sm text-slate-500 mb-4">
            Possible warning signs noted: {matchedCategories.join(', ')}
          </p>
        )}

        <div className="bg-red-100 rounded-xl p-4 mb-5 text-red-700 font-semibold">
          Please contact your local emergency services or a qualified medical
          professional immediately. HealthWise AI cannot assess emergencies and
          will not provide wellness recommendations for this input.
        </div>

        <button onClick={onBack} className="btn-secondary">
          Go back and edit my information
        </button>
      </div>
    </div>
  )
}
