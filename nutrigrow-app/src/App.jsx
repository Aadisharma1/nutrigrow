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
    { label: 'Dashboard' },
    { label: 'Crop Engine' },
    { label: 'Analytics' },
  ]},
  { section: 'Data', links: [
    { label: 'Soil Database' },
    { label: 'Water Index' },
    { label: 'Nutrient Map' },
  ]},
  { section: 'System', links: [
    { label: 'History' },
    { label: 'Settings' },
  ]},
];

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard':     return <Dashboard />;
      case 'Crop Engine':   return <CropEngine />;
      case 'Analytics':     return <Analytics />;
      case 'Soil Database': return <SoilDatabase />;
      case 'Water Index':   return <WaterIndex />;
      case 'Nutrient Map':  return <NutrientMap />;
      case 'History':       return <History />;
      case 'Settings':      return <Settings />;
      default:              return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* Sidebar */}
      <aside className="w-56 bg-sage-900 text-white flex-shrink-0 hidden lg:flex flex-col sticky top-0 h-screen overflow-y-auto">
        {/* Logo */}
        <div className="px-5 pt-5 pb-4 border-b border-white/10">
          <div className="font-extrabold text-sm tracking-tight">NutriGrow AI</div>
          <div className="text-[0.6rem] text-white/40 mt-0.5">Crop Recommendation System</div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-4">
          {NAV.map(group => (
            <div key={group.section}>
              <p className="text-[0.55rem] font-bold tracking-[0.15em] uppercase text-white/20 px-3 mb-1">{group.section}</p>
              <div className="flex flex-col gap-0.5">
                {group.links.map(link => (
                  <button
                    key={link.label}
                    onClick={() => setActivePage(link.label)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                      activePage === link.label
                        ? 'bg-sage-700 text-white font-semibold'
                        : 'text-white/50 hover:text-white/80 hover:bg-white/5 font-medium'
                    }`}>
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-white/10 text-xs">
          <div className="text-white/80 font-semibold">Aadi Sharma</div>
          <div className="text-white/30">Researcher</div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-h-screen overflow-y-auto bg-beige-50">
        <div className="sticky top-0 z-40 px-8 py-2.5 border-b border-beige-200 bg-beige-50 flex items-center justify-between">
          <div className="text-xs text-gray-400">
            <span className="text-gray-500">NutriGrow</span> / <span className="text-gray-700 font-medium">{activePage}</span>
          </div>
        </div>
        <div className="p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
