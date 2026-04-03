import { useEffect, useState } from 'react'
import api from '../api'
import { Plus, Pencil, X, Check } from 'lucide-react'

const DEPTS = ['Engineering', 'DevOps', 'IT', 'Finance', 'HR', 'Product', 'Marketing', 'Legal']
const AVAIL = ['Available', 'Busy', 'On Leave']

const EMPTY = { name: '', email: '', department: 'Engineering', role: '', skill_tags: '', availability: 'Available' }

export default function Employees() {
  const [employees, setEmployees] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)

  const load = async () => {
    const { data } = await api.get('/employees/')
    setEmployees(data)
  }

  useEffect(() => { load() }, [])

  const save = async () => {
    setLoading(true)
    if (editId) {
      await api.put(`/employees/${editId}`, form)
    } else {
      await api.post('/employees/', form)
    }
    setForm(EMPTY)
    setEditId(null)
    setShowForm(false)
    await load()
    setLoading(false)
  }

  const deactivate = async (id) => {
    await api.delete(`/employees/${id}`)
    await load()
  }

  const startEdit = (emp) => {
    setForm({ name: emp.name, email: emp.email, department: emp.department, role: emp.role, skill_tags: emp.skill_tags, availability: emp.availability })
    setEditId(emp.id)
    setShowForm(true)
  }

  const availColor = { Available: 'bg-green-100 text-green-700', Busy: 'bg-yellow-100 text-yellow-700', 'On Leave': 'bg-red-100 text-red-700' }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Employee Directory</h1>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(EMPTY) }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
          <Plus size={16} /> Add Employee
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">{editId ? 'Edit Employee' : 'New Employee'}</h2>
          <div className="grid grid-cols-2 gap-4">
            {[['name', 'Name'], ['email', 'Email'], ['role', 'Role / Designation']].map(([k, label]) => (
              <div key={k}>
                <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
                <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
              </div>
            ))}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Department</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))}>
                {DEPTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Availability</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                value={form.availability} onChange={e => setForm(f => ({ ...f, availability: e.target.value }))}>
                {AVAIL.map(a => <option key={a}>{a}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Skill Tags (comma-separated)</label>
              <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. Database, Python, Payroll"
                value={form.skill_tags} onChange={e => setForm(f => ({ ...f, skill_tags: e.target.value }))} />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={save} disabled={loading}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">
              <Check size={14} /> {editId ? 'Save Changes' : 'Create Employee'}
            </button>
            <button onClick={() => { setShowForm(false); setEditId(null) }}
              className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              <X size={14} /> Cancel
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['Name', 'Department', 'Role', 'Skills', 'Availability', 'Open Tickets', 'Avg Resolution', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {employees.map(emp => (
              <tr key={emp.id} className={`hover:bg-gray-50 ${!emp.is_active ? 'opacity-40' : ''}`}>
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">{emp.name}</p>
                  <p className="text-xs text-gray-400">{emp.email}</p>
                </td>
                <td className="px-4 py-3 text-gray-600">{emp.department}</td>
                <td className="px-4 py-3 text-gray-600">{emp.role}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {emp.skill_tags.split(',').filter(Boolean).map(s => (
                      <span key={s} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">{s.trim()}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${availColor[emp.availability] || 'bg-gray-100 text-gray-600'}`}>
                    {emp.availability}
                  </span>
                </td>
                <td className="px-4 py-3 text-center font-semibold text-gray-700">{emp.open_ticket_count}</td>
                <td className="px-4 py-3 text-gray-600">{emp.avg_resolution_hours > 0 ? `${emp.avg_resolution_hours}h` : '—'}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(emp)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Pencil size={14} /></button>
                    {emp.is_active && (
                      <button onClick={() => deactivate(emp.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><X size={14} /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
