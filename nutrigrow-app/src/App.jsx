import { useState } from 'react';
import CropEngine from './pages/CropEngine';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import SoilDatabase from './pages/SoilDatabase';
import WaterIndex from './pages/WaterIndex';
import NutrientMap from './pages/NutrientMap';
import History from './pages/History';
import Settings from './pages/Settings';

const NAV = [
  { section: 'Main', links: [
    { icon: '📊', label: 'Dashboard' },
    { icon: '🌾', label: 'Crop Engine' },
    { icon: '📈', label: 'Analytics' },
  ]},
  { section: 'Data', links: [
    { icon: '🧱', label: 'Soil Database' },
    { icon: '💧', label: 'Water Index' },
    { icon: '🔬', label: 'Nutrient Map' },
  ]},
  { section: 'System', links: [
    { icon: '📜', label: 'History' },
    { icon: '⚙️', label: 'Settings' },
  ]},
];

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard':    return <Dashboard />;
      case 'Crop Engine':  return <CropEngine />;
      case 'Analytics':    return <Analytics />;
      case 'Soil Database':return <SoilDatabase />;
      case 'Water Index':  return <WaterIndex />;
      case 'Nutrient Map': return <NutrientMap />;
      case 'History':      return <History />;
      case 'Settings':     return <Settings />;
      default:             return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* ── Sidebar ── */}
      <aside className="w-64 flex-shrink-0 hidden lg:flex flex-col sticky top-0 h-screen overflow-y-auto"
        style={{background: 'linear-gradient(160deg, #0f2218 0%, #14291a 40%, #1b3622 100%)'}}>
        
        {/* Logo */}
        <div className="px-5 pt-6 pb-5 border-b border-white/8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl shadow-lg animate-float"
              style={{background: 'linear-gradient(135deg, #4a9960, #3a7d4f)'}}>
              🌱
            </div>
            <div>
              <div className="text-white font-extrabold text-sm tracking-tight">NutriGrow AI</div>
              <div className="text-sage-400 text-[0.6rem] font-medium">v2.4 · Research Build</div>
            </div>
          </div>
        </div>

        {/* Status indicator */}
        <div className="mx-4 my-3 flex items-center gap-2 px-3 py-2 rounded-lg bg-sage-500/10 border border-sage-500/20">
          <div className="w-2 h-2 rounded-full bg-sage-400 animate-pulse-ring"></div>
          <span className="text-sage-300 text-[0.68rem] font-semibold">ML Engine Active</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-2 flex flex-col gap-5">
          {NAV.map(group => (
            <div key={group.section}>
              <p className="text-[0.6rem] font-bold tracking-[0.15em] uppercase text-white/22 px-3 mb-1.5">{group.section}</p>
              <div className="flex flex-col gap-0.5">
                {group.links.map(link => (
                  <SidebarLink
                    key={link.label}
                    icon={link.icon}
                    label={link.label}
                    active={activePage === link.label}
                    onClick={() => setActivePage(link.label)}
                  />
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-white/8">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-md flex-shrink-0"
              style={{background: 'linear-gradient(135deg, #4a9960, #5b8fa8)'}}>
              AS
            </div>
            <div className="min-w-0">
              <div className="text-white/90 text-xs font-bold truncate">Aadi Sharma</div>
              <div className="text-sage-400 text-[0.6rem] font-medium">Lead Researcher</div>
            </div>
            <div className="ml-auto w-6 h-6 rounded-md bg-white/8 flex items-center justify-center cursor-pointer hover:bg-white/15 transition-colors flex-shrink-0">
              <span className="text-[10px] text-white/50">⋯</span>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 min-h-screen overflow-y-auto" style={{background: '#f7f5ef'}}>
        {/* Top bar */}
        <div className="sticky top-0 z-40 px-8 py-3 flex items-center justify-between border-b border-beige-200/70"
          style={{background: 'rgba(247, 245, 239, 0.85)', backdropFilter: 'blur(12px)'}}>
          <div className="flex items-center gap-2 text-xs text-gray-400 font-semibold">
            <span className="text-gray-500">NutriGrow</span>
            <span>›</span>
            <span className="text-sage-700">{activePage}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-[0.7rem] font-semibold text-gray-400">Apr 13, 2026</div>
          </div>
        </div>

        <div className="p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left cursor-pointer
      ${active
        ? 'text-white font-bold shadow-lg'
        : 'text-white/45 hover:text-white/80 hover:bg-white/6'
      }`}
      style={active ? {background: 'linear-gradient(135deg, rgba(74,153,96,0.35), rgba(74,153,96,0.15))', border: '1px solid rgba(74,153,96,0.25)'} : {}}>
      <span className={`text-base transition-all ${active ? '' : 'opacity-50'}`}>{icon}</span>
      <span>{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-sage-400"></div>}
    </button>
  );
}
