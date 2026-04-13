const regions = [
  { name: 'Northern Plains', level: 85, trend: 'up',       note: 'Monsoon replenishment underway' },
  { name: 'Deccan Plateau',  level: 42, trend: 'down',     note: 'Extraction exceeding recharge rate' },
  { name: 'Coastal Belt',    level: 92, trend: 'stable',   note: 'Seasonal rainfall optimal' },
  { name: 'Central Highlands',level: 58, trend: 'down',   note: 'Moderate stress — monitor weekly' },
  { name: 'Arid Northwest',  level: 18, trend: 'critical', note: 'Emergency irrigation required' },
  { name: 'Gangetic Delta',  level: 78, trend: 'stable',   note: 'River fed — stable outlook.' },
];

const trendMeta = {
  up:       { icon:'↑', label:'Replenishing', color:'text-sage-600'   },
  down:     { icon:'↓', label:'Depleting',    color:'text-orange-500' },
  stable:   { icon:'→', label:'Stable',       color:'text-blue-500'   },
  critical: { icon:'⚠', label:'Critical',     color:'text-red-500'    },
};

const barColor = (l) => l > 60 ? '#4a9960' : l > 30 ? '#f59e0b' : '#ef4444';

export default function WaterIndex() {
  return (
    <div>
      <div className="mb-8 animate-fade-up delay-0">
        <p className="text-xs font-bold tracking-widest uppercase text-sage-500 mb-1">Water Health</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Water <span className="gradient-text">Index Map</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1.5">Groundwater availability and irrigation capacity across all regions</p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-6 animate-fade-up delay-100">
        {[['🟢','> 60% Optimal','text-sage-700'], ['🟡','30–60% Moderate','text-orange-600'], ['🔴','< 30% Critical','text-red-600']].map(([dot,lbl,cls]) => (
          <div key={lbl} className={`flex items-center gap-2 bg-white rounded-xl px-4 py-2 text-xs font-bold shadow-sm border border-beige-200/60 ${cls}`}>
            <span>{dot}</span> {lbl}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {regions.map((r, i) => {
          const t = trendMeta[r.trend];
          return (
            <div key={r.name} className={`bg-white rounded-2xl p-6 shadow-sm border border-beige-200/60 card-hover animate-fade-up`}
              style={{animationDelay: `${i * 80 + 100}ms`}}>
              <div className="flex items-start justify-between mb-1">
                <h3 className="font-bold text-gray-900">{r.name}</h3>
                <span className={`text-xs font-bold ${t.color} flex items-center gap-1`}>
                  <span>{t.icon}</span> {t.label}
                </span>
              </div>
              <p className="text-[0.7rem] text-gray-400 mb-4">{r.note}</p>

              {/* Percentage + bar */}
              <div className="flex items-center gap-3 mb-2">
                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bar-fill transition-all"
                    style={{width: `${r.level}%`, background: barColor(r.level), animationDelay: `${i * 100}ms`}}>
                  </div>
                </div>
                <span className="text-xl font-extrabold text-gray-900 w-14 text-right">{r.level}%</span>
              </div>
              <p className="text-[0.65rem] text-gray-400 font-semibold">Groundwater Availability Index</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
