
import React from 'react';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#f1f5f9] overflow-hidden flex font-sans">
      {/* Mock Sidebar mimicking the user's provided UI */}
      <div className="w-72 bg-[#e0f2fe]/40 backdrop-blur-md border-r border-slate-200 flex flex-col p-6 z-10 shadow-lg">
        <div className="mb-10 text-center">
          <div className="bg-[#10b981] w-16 h-16 rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-emerald-200">
             <span className="text-white font-bold text-2xl">WMA</span>
          </div>
          <h1 className="text-slate-800 font-bold text-sm">Wastewater Management</h1>
          <p className="text-[#10b981] text-[10px] font-semibold tracking-tighter uppercase">Authority of Thailand</p>
        </div>

        <nav className="flex-1 space-y-3">
          {[
            { label: 'WMA MAP View', icon: '📍', active: false },
            { label: 'Control System', icon: '⚙️', active: true },
            { label: 'Energy Report', icon: '⚡', active: false },
            { label: 'Asset Management', icon: '📦', active: false },
            { label: 'History & Logs', icon: '📜', active: false },
            { label: 'System Analytics', icon: '📊', active: false },
            { label: 'Alerts & Notifications', icon: '🔔', active: false },
          ].map((item, idx) => (
            <button 
              key={idx}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                item.active 
                  ? 'bg-[#10b981] text-white shadow-md shadow-emerald-100 translate-x-1' 
                  : 'text-slate-600 hover:bg-white hover:text-[#10b981]'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto bg-white/60 p-4 rounded-3xl border border-white/40 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
            <img src="https://picsum.photos/seed/user/40" alt="Avatar" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-bold text-slate-800 truncate">Sirapop Shin</p>
            <p className="text-[10px] text-slate-400 truncate">Admin Dashboard</p>
          </div>
        </div>
      </div>

      {/* Mock Dashboard Area (Process View) */}
      <div className="flex-1 relative flex flex-col p-8 overflow-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Operational Dashboard</h2>
            <p className="text-slate-500 text-sm">Real-time wastewater treatment monitoring</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              <span className="text-xs font-semibold text-slate-600">SYSTEM HEALTH: OPTIMAL</span>
            </div>
          </div>
        </header>

        {/* Process Flow Diagram Simulation */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative w-full max-w-5xl aspect-video bg-white/50 rounded-[40px] border border-white/80 shadow-inner flex flex-col items-center justify-center p-10">
            {/* Visual assets placeholder - mimicking the 3D model in the image */}
            <div className="w-full h-full border-2 border-dashed border-slate-200 rounded-3xl flex items-center justify-center overflow-hidden bg-slate-50/50">
              <div className="text-center">
                <div className="flex gap-10 mb-8 justify-center">
                   <div className="w-32 h-48 bg-emerald-100 rounded-2xl border-2 border-emerald-300 flex flex-col justify-end p-2 relative animate-pulse">
                      <div className="h-2/3 bg-emerald-400/30 rounded-lg"></div>
                      <span className="text-[10px] absolute top-2 left-2 font-bold text-emerald-700">TANK A</span>
                   </div>
                   <div className="w-32 h-48 bg-emerald-100 rounded-2xl border-2 border-emerald-300 flex flex-col justify-end p-2 relative">
                      <div className="h-1/2 bg-emerald-500/40 rounded-lg"></div>
                      <span className="text-[10px] absolute top-2 left-2 font-bold text-emerald-700">TANK B</span>
                   </div>
                   <div className="w-32 h-48 bg-rose-100 rounded-2xl border-2 border-rose-300 flex flex-col justify-end p-2 relative">
                      <div className="h-3/4 bg-rose-400/30 rounded-lg"></div>
                      <span className="text-[10px] absolute top-2 left-2 font-bold text-rose-700">PURIFICATION</span>
                   </div>
                </div>
                <p className="text-slate-400 font-medium">3D Process Visualization Active</p>
                <div className="mt-4 flex gap-2 justify-center">
                  <div className="px-3 py-1 bg-white rounded-full text-[10px] text-slate-500 border border-slate-100">Pump 1: ON</div>
                  <div className="px-3 py-1 bg-rose-50 rounded-full text-[10px] text-rose-500 border border-rose-100">Valve 2: CLOSED</div>
                  <div className="px-3 py-1 bg-white rounded-full text-[10px] text-slate-500 border border-slate-100">Flow: 12.5m³/h</div>
                </div>
              </div>
            </div>
            
            {/* Floor elements from user image */}
            <div className="absolute bottom-6 right-6 w-32 h-32 opacity-20 pointer-events-none">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="40" stroke="#10b981" strokeWidth="2" />
                <path d="M50 10V90M10 50H90" stroke="#10b981" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </div>

        {/* Floating Chat Widget */}
        <ChatWidget />
      </div>

      {/* Overlay decorations */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-sky-500 to-emerald-500 z-50"></div>
    </div>
  );
};

export default App;
