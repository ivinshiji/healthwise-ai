export default function Disclaimer({ compact = false }) {
  return (
    <div
      className={`bg-wellness-blue-50 border border-wellness-blue-200 rounded-xl text-wellness-blue-700
        ${compact ? 'px-3 py-2 text-xs' : 'px-4 py-3 text-sm'}`}
      role="note"
    >
      <span className="font-semibold">Disclaimer: </span>
      This application provides general wellness information only. It is not a medical
      diagnosis, treatment plan, or substitute for professional medical advice.
    </div>
  )
}
