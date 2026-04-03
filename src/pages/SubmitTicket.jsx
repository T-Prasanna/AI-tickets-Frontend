import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import { Loader2, CheckCircle, UserCheck, Bot } from 'lucide-react'

export default function SubmitTicket() {
  const nav = useNavigate()
  const [form, setForm] = useState({ title: '', description: '', submitter_name: '', submitter_email: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await api.post('/tickets/', form)
      setResult(data)
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to submit ticket')
    } finally {
      setLoading(false)
    }
  }

  if (result) {
    const isAuto = result.resolution_path === 'Auto-resolve'
    return (
      <div className="max-w-2xl mx-auto">
        <div className={`rounded-xl border p-8 text-center ${isAuto ? 'bg-teal-50 border-teal-200' : 'bg-indigo-50 border-indigo-200'}`}>
          <div className="flex justify-center mb-4">
            {isAuto
              ? <Bot size={48} className="text-teal-500" />
              : <UserCheck size={48} className="text-indigo-500" />}
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {isAuto ? '🤖 AI Auto-Resolved Your Ticket' : '✅ Ticket Submitted & Assigned'}
          </h2>

          <p className="text-gray-600 text-sm mb-6">
            {isAuto
              ? 'The AI has automatically resolved your issue. See the response below.'
              : `Your ticket has been routed to the ${result.department} department and assigned to ${result.assignee?.name || 'a team member'}.`}
          </p>

          {/* AI Analysis Summary */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 text-left mb-4 text-sm space-y-2">
            <p><span className="text-gray-500">Category:</span> <span className="font-medium">{result.category}</span></p>
            <p><span className="text-gray-500">Severity:</span> <span className="font-medium">{result.severity}</span></p>
            <p><span className="text-gray-500">Confidence:</span> <span className="font-medium">{result.confidence_score}%</span></p>
            {result.ai_summary && <p><span className="text-gray-500">AI Summary:</span> <span className="font-medium">{result.ai_summary}</span></p>}
          </div>

          {/* Auto Response */}
          {isAuto && result.auto_response && (
            <div className="bg-white rounded-lg border border-teal-200 p-4 text-left mb-4">
              <p className="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-2">AI Response</p>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{result.auto_response}</p>
            </div>
          )}

          {/* Assignee info */}
          {!isAuto && result.assignee && (
            <div className="bg-white rounded-lg border border-indigo-200 p-4 text-left mb-4">
              <p className="text-xs font-semibold text-indigo-700 uppercase tracking-wide mb-2">Assigned To</p>
              <p className="font-medium text-gray-900">{result.assignee.name}</p>
              <p className="text-sm text-gray-500">{result.assignee.role} · {result.assignee.department}</p>
              <p className="text-xs text-gray-400 mt-1">Est. resolution: {result.estimated_hours}h</p>
            </div>
          )}

          <div className="flex gap-3 justify-center mt-4">
            <button onClick={() => nav(`/app/tickets/${result.id}`)}
              className="bg-gray-900 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-700">
              View Ticket #{result.id}
            </button>
            <button onClick={() => { setResult(null); setForm({ title: '', description: '', submitter_name: '', submitter_email: '' }) }}
              className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
              Submit Another
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Submit a Ticket</h1>
      <p className="text-sm text-gray-500 mb-6">AI will analyze your issue and either resolve it instantly or route it to the right team.</p>
      <form onSubmit={submit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
            <input required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={form.submitter_name} onChange={e => setForm(f => ({ ...f, submitter_name: e.target.value }))} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Email</label>
            <input required type="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={form.submitter_email} onChange={e => setForm(f => ({ ...f, submitter_email: e.target.value }))} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Brief summary of your issue"
            value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea required rows={6} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            placeholder="Describe your issue in detail..."
            value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        </div>
        {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>}
        <button type="submit" disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-60">
          {loading ? <><Loader2 size={16} className="animate-spin" /> AI is analyzing your ticket...</> : 'Submit Ticket'}
        </button>
      </form>

      <div className="mt-4 bg-gray-50 rounded-xl border border-gray-200 p-4">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">How it works</p>
        <div className="flex items-start gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2"><Bot size={16} className="text-teal-500 shrink-0" /> AI analyzes your ticket instantly</div>
          <div className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500 shrink-0" /> Simple issues are auto-resolved</div>
          <div className="flex items-center gap-2"><UserCheck size={16} className="text-indigo-500 shrink-0" /> Complex issues are routed to the right team</div>
        </div>
      </div>
    </div>
  )
}
