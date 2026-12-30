import Disclaimer from './Disclaimer'

export default function LandingPage({ onStart, onLoadDemo }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-wellness-blue-50 via-white to-wellness-green-50">
      <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">🌿</div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-wellness-blue-700 mb-3">
            HealthWise AI
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Personalized <span className="text-wellness-green-500 font-semibold">general wellness</span> recommendations
            based on your lifestyle — explainable, conservative, and privacy-friendly.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          <FeatureCard icon="📋" title="Quick Profile" desc="A short multi-step form about your lifestyle habits." />
          <FeatureCard icon="🧠" title="Hybrid AI" desc="Transparent rules plus a scikit-learn model for risk insight." />
          <FeatureCard icon="📊" title="Your Dashboard" desc="BMI, wellness score, trackers, and a downloadable report." />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <button onClick={onStart} className="btn-primary text-base">
            Start My Wellness Profile
          </button>
          <button onClick={onLoadDemo} className="btn-secondary text-base">
            Try a Demo Profile
          </button>
        </div>

        <Disclaimer />

        <p className="text-xs text-slate-400 text-center mt-6">
          Privacy note: This is a student prototype. No login is required, and personal
          information is only stored if you explicitly click "Save Demo Profile."
        </p>
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="card text-center">
      <div className="text-3xl mb-2">{icon}</div>
      <h3 className="font-semibold text-wellness-blue-700 mb-1">{title}</h3>
      <p className="text-sm text-slate-500">{desc}</p>
    </div>
  )
}
