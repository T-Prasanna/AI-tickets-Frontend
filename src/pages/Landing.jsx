import { useNavigate } from 'react-router-dom'
import { Bot, Zap, Users, BarChart2, Shield, Clock, ArrowRight, CheckCircle } from 'lucide-react'

const features = [
  { icon: Bot, title: 'AI-Powered Analysis', desc: 'Every ticket is instantly analyzed by GPT-4o-mini — categorized, prioritized, and summarized before any human sees it.', color: 'bg-indigo-50 text-indigo-600' },
  { icon: Zap, title: 'Auto-Resolution', desc: 'Simple issues like password resets, HR policy queries, and billing FAQs are resolved instantly with a professional AI response.', color: 'bg-teal-50 text-teal-600' },
  { icon: Shield, title: 'Smart Routing', desc: 'Complex tickets are routed to the right department — Engineering, DevOps, Finance, HR, IT, Legal — with priority bumps applied automatically.', color: 'bg-purple-50 text-purple-600' },
  { icon: Users, title: 'Intelligent Assignment', desc: 'The best employee is selected based on skill match, current workload, and availability — not just round-robin.', color: 'bg-orange-50 text-orange-600' },
  { icon: Clock, title: 'Auto-Escalation', desc: 'High and Critical tickets unattended for 2 hours are automatically reassigned to ensure nothing falls through the cracks.', color: 'bg-red-50 text-red-600' },
  { icon: BarChart2, title: 'Live Analytics', desc: 'Real-time dashboard showing ticket load by department, severity breakdown, resolution times, and AI success rate.', color: 'bg-blue-50 text-blue-600' },
]

const steps = [
  { step: '01', title: 'User submits a ticket', desc: 'Via a simple form with title and description.' },
  { step: '02', title: 'AI analyzes instantly', desc: 'Category, severity, sentiment, and routing decision in ~1 second.' },
  { step: '03', title: 'Auto-resolve or assign', desc: 'Simple issues get an instant AI response. Complex ones go to the right person.' },
  { step: '04', title: 'Track & resolve', desc: 'Full lifecycle management with timeline, notes, and real-time updates.' },
]

export default function Landing() {
  const nav = useNavigate()

  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="border-b border-gray-100 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Bot size={18} className="text-white" />
          </div>
          <span className="font-bold text-gray-900 text-lg">AI Ticketing System</span>
        </div>
        <button
          onClick={() => nav('/app/dashboard')}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors">
          Open Platform <ArrowRight size={16} />
        </button>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-8 pt-20 pb-16 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          The Helpdesk That<br />
          <span className="text-indigo-600">Thinks For Itself</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          An intelligent internal ticketing platform where AI reads every incoming ticket,
          auto-resolves simple issues instantly, and routes complex ones to exactly the right
          person — automatically.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => nav('/app/dashboard')}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl text-base font-semibold transition-colors shadow-lg shadow-indigo-200">
            Open AI Tickets Platform <ArrowRight size={18} />
          </button>
          <button
            onClick={() => nav('/app/submit')}
            className="flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-700 px-8 py-3 rounded-xl text-base font-semibold transition-colors">
            Submit a Ticket
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mt-16 max-w-2xl mx-auto">
          {[
            { value: '6', label: 'Core Modules' },
            { value: '13', label: 'Seeded Employees' },
            { value: '8', label: 'Departments' },
          ].map(s => (
            <div key={s.label} className="bg-gray-50 rounded-xl p-5">
              <p className="text-3xl font-extrabold text-indigo-600">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">How It Works</h2>
          <div className="grid grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.step} className="relative">
                <div className="bg-white rounded-xl border border-gray-200 p-5 h-full">
                  <span className="text-3xl font-extrabold text-indigo-100">{s.step}</span>
                  <h3 className="font-semibold text-gray-900 mt-2 mb-1">{s.title}</h3>
                  <p className="text-sm text-gray-500">{s.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 z-10 text-gray-300">
                    <ArrowRight size={20} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Platform Features</h2>
        <div className="grid grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${color}`}>
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Auto-resolve examples */}
      <section className="bg-teal-50 py-16">
        <div className="max-w-5xl mx-auto px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">What AI Can Resolve Instantly</h2>
          <p className="text-center text-gray-500 text-sm mb-8">No human needed — response delivered in seconds</p>
          <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
            {[
              'Password reset instructions',
              'How to apply for annual leave',
              'HR policy & handbook queries',
              'Billing & invoice clarifications',
              'General tool / system FAQs',
              'Status update requests',
            ].map(item => (
              <div key={item} className="flex items-center gap-2 bg-white rounded-lg px-4 py-3 border border-teal-100 text-sm text-gray-700">
                <CheckCircle size={16} className="text-teal-500 shrink-0" /> {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Ready to get started?</h2>
        <p className="text-gray-500 mb-6">Open the platform and submit your first ticket.</p>
        <button
          onClick={() => nav('/app/dashboard')}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl text-base font-semibold transition-colors mx-auto shadow-lg shadow-indigo-200">
          Open AI Tickets Platform <ArrowRight size={18} />
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-400">
        AI Ticketing System · Built with FastAPI, React, GPT-4o-mini
      </footer>
    </div>
  )
}
