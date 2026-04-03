const SEVERITY_COLORS = {
  Critical: 'bg-red-100 text-red-800 border border-red-300',
  High: 'bg-orange-100 text-orange-800 border border-orange-300',
  Medium: 'bg-yellow-100 text-yellow-800 border border-yellow-300',
  Low: 'bg-green-100 text-green-800 border border-green-300',
}

const STATUS_COLORS = {
  New: 'bg-blue-100 text-blue-800',
  Assigned: 'bg-purple-100 text-purple-800',
  'In Progress': 'bg-indigo-100 text-indigo-800',
  'Pending Info': 'bg-yellow-100 text-yellow-800',
  Resolved: 'bg-green-100 text-green-800',
  Closed: 'bg-gray-100 text-gray-600',
}

export function Badge({ label, type = 'status' }) {
  const cls = type === 'severity' ? SEVERITY_COLORS[label] : STATUS_COLORS[label]
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${cls || 'bg-gray-100 text-gray-700'}`}>
      {label}
    </span>
  )
}
