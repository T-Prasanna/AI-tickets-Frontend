import { useEffect, useState, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api'
import { Badge } from '../components/Badge'
import { useWebSocket } from '../hooks/useWebSocket'
import { ThumbsUp, ThumbsDown, User, Zap, MessageSquare, Bot, UserCheck } from 'lucide-react'

const STATUSES = ['New', 'Assigned', 'In Progress', 'Pending Info', 'Resolved', 'Closed']

const EVENT_ICONS = {
  created: '🎫', auto_resolved: '🤖', assignment: '👤', status_change: '🔄',
  note: '📝', escalation: '🚨', feedback: '💬'
}

export default function TicketDetail() {
  const { id } = useParams()
  const [ticket, setTicket] = useState(null)
  const [employees, setEmployees] = useState([])
  const [note, setNote] = useState('')
  const [actor, setActor] = useState('Agent')
  const [newStatus, setNewStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const load = useCallback(async () => {
    const [{ data: t }, { data: emps }] = await Promise.all([
      api.get(`/tickets/${id}`),
      api.get('/employees/')
    ])
    setTicket(t)
    setEmployees(emps.filter(e => e.is_active))
    setNewStatus(t.status)
  }, [id])

  useEffect(() => { load() }, [load])
  useWebSocket(useCallback((msg) => {
    if (msg.ticket_id === parseInt(id)) load()
  }, [id, load]))

  if (!ticket) return <div className="flex items-center justify-center h-64 text-gray-400">Loading...</div>

  const updateStatus = async () => {
    setLoading(true)
    await api.patch(`/tickets/${id}/status`, { status: newStatus, actor })
    await load()
    setLoading(false)
  }

  const addNote = async () => {
    if (!note.trim()) return
    setLoading(true)
    await api.post(`/tickets/${id}/notes`, { content: note, actor })
    setNote('')
    await load()
    setLoading(false)
  }

  const submitFeedback = async (helpful) => {
    await api.patch(`/tickets/${id}/feedback`, { helpful })
    await load()
  }

  const reassign = async (empId) => {
    await api.patch(`/tickets/${id}/assign?employee_id=${empId}`)
    await load()
  }

  const isAutoResolved = ticket.resolution_path === 'Auto-resolve'

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-gray-400 font-mono text-sm">#{ticket.id}</span>
              <Badge label={ticket.status} />
              {ticket.escalated && <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700">🚨 Escalated</span>}
              {isAutoResolved && <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-teal-100 text-teal-700">🤖 Auto-Resolved</span>}
            </div>
            <h1 className="text-xl font-bold text-gray-900">{ticket.title}</h1>
            <p className="text-sm text-gray-500 mt-1">by {ticket.submitter_name} · {ticket.submitter_email}</p>
          </div>
          <Badge label={ticket.severity || 'Unknown'} type="severity" />
        </div>
        <p className="mt-4 text-gray-700 text-sm whitespace-pre-wrap bg-gray-50 rounded-lg p-3">{ticket.description}</p>
      </div>

      {/* ── FLOW BANNER ── */}
      {isAutoResolved ? (
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 flex items-center gap-3">
          <Bot size={24} className="text-teal-500 shrink-0" />
          <div>
            <p className="font-semibold text-teal-800">AI Auto-Resolved</p>
            <p className="text-sm text-teal-700">This ticket was automatically resolved by AI. No human intervention needed.</p>
          </div>
        </div>
      ) : (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-center gap-3">
          <UserCheck size={24} className="text-indigo-500 shrink-0" />
          <div>
            <p className="font-semibold text-indigo-800">Routed to {ticket.department} Department</p>
            <p className="text-sm text-indigo-700">
              {ticket.assignee
                ? `Assigned to ${ticket.assignee.name} (${ticket.assignee.role})`
                : 'Awaiting assignment'}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">

          {/* AI Analysis */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100 p-5">
            <h2 className="font-semibold text-indigo-900 mb-3 flex items-center gap-2"><Zap size={16} /> AI Analysis</h2>
            <div className="grid grid-cols-2 gap-3 text-sm mb-3">
              {[
                ['Category', ticket.category],
                ['Sentiment', ticket.sentiment],
                ['Department', ticket.suggested_department],
                ['Confidence', ticket.confidence_score ? `${ticket.confidence_score}%` : '—'],
                ['Est. Resolution', ticket.estimated_hours ? `${ticket.estimated_hours}h` : '—'],
                ['Resolution Path', ticket.resolution_path],
              ].map(([k, v]) => (
                <div key={k}>
                  <span className="text-gray-500">{k}: </span>
                  <span className="font-medium text-gray-800">{v || '—'}</span>
                </div>
              ))}
            </div>
            {ticket.ai_summary && (
              <div className="bg-white/70 rounded-lg p-3 text-sm text-gray-700">
                <span className="font-medium text-indigo-700">Summary: </span>{ticket.ai_summary}
              </div>
            )}
          </div>

          {/* ── AUTO-RESPONSE BLOCK ── */}
          {isAutoResolved && ticket.auto_response && (
            <div className="bg-teal-50 rounded-xl border border-teal-200 p-5">
              <h2 className="font-semibold text-teal-900 mb-3 flex items-center gap-2">
                <MessageSquare size={16} /> AI Response to User
              </h2>
              <div className="bg-white rounded-lg border border-teal-100 p-4 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                {ticket.auto_response}
              </div>
              <div className="mt-4 pt-4 border-t border-teal-200">
                <p className="text-sm font-medium text-teal-800 mb-2">Was this response helpful?</p>
                {ticket.auto_resolve_helpful === null || ticket.auto_resolve_helpful === undefined ? (
                  <div className="flex items-center gap-3">
                    <button onClick={() => submitFeedback(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-100 text-green-700 text-sm font-medium hover:bg-green-200 transition-colors">
                      <ThumbsUp size={14} /> Yes, it helped
                    </button>
                    <button onClick={() => submitFeedback(false)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-100 text-red-700 text-sm font-medium hover:bg-red-200 transition-colors">
                      <ThumbsDown size={14} /> No, I need more help
                    </button>
                  </div>
                ) : (
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium ${ticket.auto_resolve_helpful ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {ticket.auto_resolve_helpful ? <><ThumbsUp size={14} /> Marked as helpful</> : <><ThumbsDown size={14} /> Marked as not helpful</>}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Timeline */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="font-semibold text-gray-900 mb-4">Timeline</h2>
            <div className="space-y-3">
              {ticket.timeline.map(ev => (
                <div key={ev.id} className="flex gap-3 text-sm">
                  <span className="text-lg leading-none mt-0.5">{EVENT_ICONS[ev.event_type] || '•'}</span>
                  <div>
                    <p className="text-gray-700">{ev.content}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{ev.actor} · {new Date(ev.created_at).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Note */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="font-semibold text-gray-900 mb-3">Add Note / Request Info</h2>
            <textarea rows={3} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Add an internal note or request more info from the user..."
              value={note} onChange={e => setNote(e.target.value)} />
            <div className="flex gap-2 mt-2">
              <input className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm flex-1" placeholder="Your name"
                value={actor} onChange={e => setActor(e.target.value)} />
              <button onClick={addNote} disabled={loading || !note.trim()}
                className="bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">
                Add Note
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">Update Status</h3>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mb-2"
              value={newStatus} onChange={e => setNewStatus(e.target.value)}>
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
            <button onClick={updateStatus} disabled={loading || newStatus === ticket.status}
              className="w-full bg-gray-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-700 disabled:opacity-50">
              Update
            </button>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3 text-sm flex items-center gap-2"><User size={14} /> Assignee</h3>
            {ticket.assignee ? (
              <div className="mb-3 bg-gray-50 rounded-lg p-3">
                <p className="font-medium text-gray-800 text-sm">{ticket.assignee.name}</p>
                <p className="text-xs text-gray-500">{ticket.assignee.role}</p>
                <p className="text-xs text-gray-400">{ticket.assignee.department}</p>
                <span className={`mt-1 inline-block text-xs px-2 py-0.5 rounded-full ${
                  ticket.assignee.availability === 'Available' ? 'bg-green-100 text-green-700'
                  : ticket.assignee.availability === 'Busy' ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'}`}>
                  {ticket.assignee.availability}
                </span>
              </div>
            ) : <p className="text-sm text-gray-400 mb-3">Unassigned</p>}
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              onChange={e => e.target.value && reassign(e.target.value)} defaultValue="">
              <option value="">Reassign to...</option>
              {employees.map(e => (
                <option key={e.id} value={e.id}>{e.name} ({e.department}) — {e.open_ticket_count} open</option>
              ))}
            </select>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4 text-sm space-y-2">
            <div className="flex justify-between"><span className="text-gray-500">Created</span><span className="text-gray-700">{new Date(ticket.created_at).toLocaleDateString()}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Updated</span><span className="text-gray-700">{new Date(ticket.updated_at).toLocaleDateString()}</span></div>
            {ticket.resolved_at && <div className="flex justify-between"><span className="text-gray-500">Resolved</span><span className="text-gray-700">{new Date(ticket.resolved_at).toLocaleDateString()}</span></div>}
            <div className="flex justify-between"><span className="text-gray-500">Est. Time</span><span className="text-gray-700">{ticket.estimated_hours}h</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
