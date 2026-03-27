import React, { useState } from 'react'
import LeadCapture from './components/LeadCapture'
import Dashboard from './components/Dashboard'
import { LayoutDashboard, Users, UserPlus } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('capture');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-primary-100 selection:text-primary-900">
      
      {/* Premium Gradient Background Blurs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-400/20 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation / Header */}
        <header className="flex flex-col sm:flex-row justify-between items-center mb-12 glass rounded-2xl p-4 shadow-sm border border-white/50">
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-500/30">
              <Users size={20} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-500 tracking-tight">
              Nexus<span className="font-light">Leads</span>
            </h1>
          </div>
          
          <nav className="flex space-x-2 bg-slate-100/50 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('capture')}
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'capture' 
                  ? 'bg-white text-primary-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
              }`}
            >
              <UserPlus size={16} className="mr-2" />
              Capture Lead
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'dashboard' 
                  ? 'bg-white text-primary-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
              }`}
            >
              <LayoutDashboard size={16} className="mr-2" />
              Dashboard
            </button>
          </nav>
        </header>

        {/* Main Content Area */}
        <main className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === 'capture' ? (
            <div className="flex justify-center items-center py-10">
              <LeadCapture />
            </div>
          ) : (
            <div className="py-2">
              <Dashboard />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
