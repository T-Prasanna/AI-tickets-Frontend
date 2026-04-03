import { useEffect, useState } from 'react'
import api from '../api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { Ticket, CheckCircle, Zap, AlertTriangle } from 'lucide-react'

const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#84cc16']

function StatCard({ icon: Icon, label, value, color = 'indigo' }) {
  const colors = { indigo: 'bg-indigo-50 text-indigo-600', green: 'bg-green-50 text-green-600', yellow: 'bg-yellow-50 text-yellow-600', red: 'bg-red-50 text-red-600' }
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${colors[color]}`}><Icon size={20} /></div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value ?? '—'}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [deptLoad, setDeptLoad] = useState([])
  const [avgRes, setAvgRes] = useState([])
  const [topCats, setTopCats] = useState([])
  const [severity, setSeverity] = useState([])

  useEffect(() => {
    Promise.all([
      api.get('/analytics/summary'),
      api.get('/analytics/department-load'),
      api.get('/analytics/avg-resolution-by-department'),
      api.get('/analytics/top-categories'),
      api.get('/analytics/severity-breakdown'),
    ]).then(([s, d, a, t, sv]) => {
      setSummary(s.data)
      setDeptLoad(d.data)
      setAvgRes(a.data)
      setTopCats(t.data)
      setSeverity(sv.data)
    })
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Ticket} label="Total Tickets" value={summary?.total} color="indigo" />
        <StatCard icon={AlertTriangle} label="Open Tickets" value={summary?.open} color="yellow" />
        <StatCard icon={CheckCircle} label="Resolved" value={summary?.resolved} color="green" />
        <StatCard icon={Zap} label="Auto-Resolved" value={summary?.auto_resolved} color="indigo" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500 mb-1">Escalated Tickets</p>
          <p className="text-3xl font-bold text-red-600">{summary?.escalated ?? '—'}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500 mb-1">Auto-Resolution Success Rate</p>
          <p className="text-3xl font-bold text-green-600">
            {summary?.auto_resolution_success_rate != null ? `${summary.auto_resolution_success_rate}%` : 'N/A'}
          </p>
          <p className="text-xs text-gray-400 mt-1">Based on user feedback</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Department Load</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={deptLoad}>
              <XAxis dataKey="department" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Severity Breakdown</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={severity} dataKey="count" nameKey="severity" cx="50%" cy="50%" outerRadius={80} label={({ severity, percent }) => `${severity} ${(percent * 100).toFixed(0)}%`}>
                {severity.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Avg Resolution Time by Department (hours)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={avgRes}>
              <XAxis dataKey="department" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="avg_hours" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Top 5 Categories This Week</h2>
          {topCats.length === 0 ? (
            <p className="text-gray-400 text-sm">No data yet</p>
          ) : (
            <div className="space-y-3">
              {topCats.map((c, i) => (
                <div key={c.category} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-gray-400 w-4">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{c.category}</span>
                      <span className="text-gray-500">{c.count}</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full">
                      <div className="h-1.5 rounded-full bg-indigo-500" style={{ width: `${(c.count / topCats[0].count) * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
