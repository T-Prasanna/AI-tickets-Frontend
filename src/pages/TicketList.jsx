import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { Badge } from '../components/Badge'
import { useWebSocket } from '../hooks/useWebSocket'
import { Search, Filter } from 'lucide-react'

const STATUSES = ['', 'New', 'Assigned', 'In Progress', 'Pending Info', 'Resolved', 'Closed']
const SEVERITIES = ['', 'Critical', 'High', 'Medium', 'Low']
const DEPTS = ['', 'Engineering', 'DevOps', 'IT', 'Finance', 'HR', 'Product', 'Marketing', 'Legal', 'AI']

export default function TicketList() {
  const [tickets, setTickets] = useState([])
  const [filters, setFilters] = useState({ status: '', severity: '', department: '', search: '' })

  const load = useCallback(async () => {
    const params = {}
    if (filters.status) params.status = filters.status
    if (filters.severity) params.severity = filters.severity
    if (filters.department) params.department = filters.department
    if (filters.search) params.search = filters.search
    const { data } = await api.get('/tickets/', { params })
    setTickets(data)
  }, [filters])

  useEffect(() => { load() }, [load])
  useWebSocket(useCallback((msg) => {
    if (msg.type === 'ticket_created' || msg.type === 'ticket_updated') load()
  }, [load]))

  const setF = (k, v) => setFilters(f => ({ ...f, [k]: v }))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Tickets</h1>
        <Link to="/app/submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">+ New Ticket</Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4 flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 flex-1 min-w-48">
          <Search size={16} className="text-gray-400" />
          <input className="flex-1 text-sm outline-none" placeholder="Search tickets..."
            value={filters.search} onChange={e => setF('search', e.target.value)} />
        </div>
        {[['status', STATUSES], ['severity', SEVERITIES], ['department', DEPTS]].map(([key, opts]) => (
          <select key={key} className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700"
            value={filters[key]} onChange={e => setF(key, e.target.value)}>
            {opts.map(o => <option key={o} value={o}>{o || `All ${key}s`}</option>)}
          </select>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['#', 'Title', 'Category', 'Severity', 'Status', 'Department', 'Assignee', 'Created'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {tickets.length === 0 && (
              <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-400">No tickets found</td></tr>
            )}
            {tickets.map(t => (
              <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-gray-400 font-mono">#{t.id}</td>
                <td className="px-4 py-3">
                  <Link to={`/app/tickets/${t.id}`} className="font-medium text-gray-900 hover:text-indigo-600 line-clamp-1">{t.title}</Link>
                  <p className="text-xs text-gray-400 mt-0.5">{t.submitter_name}</p>
                </td>
                <td className="px-4 py-3 text-gray-600">{t.category || '—'}</td>
                <td className="px-4 py-3"><Badge label={t.severity || 'Unknown'} type="severity" /></td>
                <td className="px-4 py-3"><Badge label={t.status} /></td>
                <td className="px-4 py-3 text-gray-600">{t.department || '—'}</td>
                <td className="px-4 py-3 text-gray-600">{t.assignee?.name || '—'}</td>
                <td className="px-4 py-3 text-gray-400 text-xs">{new Date(t.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
