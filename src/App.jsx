import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import TicketList from './pages/TicketList'
import TicketDetail from './pages/TicketDetail'
import SubmitTicket from './pages/SubmitTicket'
import Employees from './pages/Employees'

function AppLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="tickets" element={<TicketList />} />
          <Route path="tickets/:id" element={<TicketDetail />} />
          <Route path="submit" element={<SubmitTicket />} />
          <Route path="employees" element={<Employees />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app/*" element={<AppLayout />} />
        <Route path="/dashboard" element={<Navigate to="/app/dashboard" replace />} />
        <Route path="/tickets" element={<Navigate to="/app/tickets" replace />} />
        <Route path="/tickets/:id" element={<Navigate to="/app/tickets" replace />} />
        <Route path="/submit" element={<Navigate to="/app/submit" replace />} />
        <Route path="/employees" element={<Navigate to="/app/employees" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
