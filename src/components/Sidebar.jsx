import { NavLink, useNavigate } from 'react-router-dom'
import { TicketIcon, Users, BarChart2, PlusCircle } from 'lucide-react'

const links = [
  { to: '/app/dashboard', label: 'Dashboard', icon: BarChart2 },
  { to: '/app/tickets', label: 'Tickets', icon: TicketIcon },
  { to: '/app/submit', label: 'New Ticket', icon: PlusCircle },
  { to: '/app/employees', label: 'Employees', icon: Users },
]

export default function Sidebar() {
  const nav = useNavigate()
  return (
    <aside className="w-56 min-h-screen bg-gray-900 text-white flex flex-col py-6 px-4 gap-1 shrink-0">
      <div onClick={() => nav('/app/dashboard')} className="text-lg font-bold mb-6 px-2 flex items-center gap-2 cursor-pointer hover:opacity-80">
        <TicketIcon size={20} className="text-indigo-400" />
        <span>AI Tickets</span>
      </div>
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
              isActive ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-800'
            }`
          }
        >
          <Icon size={16} />
          {label}
        </NavLink>
      ))}
    </aside>
  )
}
