export default function ProgressBar({ current, total }) {
  const percentage = (current / total) * 100

  return (
    <div className="w-full bg-white rounded-y-lg p-4 shadow-sm">
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-3">
        <div
          className="h-full bg-yblue-500 transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label={`Progress: ${current} of ${total} steps completed`}
        />
      </div>
      <div className="text-center">
        <span className="text-sm font-medium text-slate-700">
          Step {current} of {total}
        </span>
      </div>
    </div>
  )
}
