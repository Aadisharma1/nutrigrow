// Real data: Central Ground Water Board (CGWB) 2023 assessment
// Groundwater stage of development = extraction as % of recharge
const regions = [
  { name: 'Punjab',           level: 166, note: 'Over-exploited. Extraction exceeds natural recharge by 66%. Water table dropping 0.5m/year.', stage: 'Over-exploited' },
  { name: 'Rajasthan (West)', level: 137, note: 'Over-exploited. Desert region with minimal rainfall recharge. Dependent on canal irrigation.', stage: 'Over-exploited' },
  { name: 'Tamil Nadu (N)',   level: 95,  note: 'Critical. Groundwater extraction nearly equals recharge. Chennai and surrounding districts.', stage: 'Critical' },
  { name: 'Karnataka (E)',    level: 72,  note: 'Semi-critical. Dry farming zone, rainfed agriculture. Borewells increasingly deeper.', stage: 'Semi-critical' },
  { name: 'West Bengal',      level: 44,  note: 'Safe. Gangetic alluvial plains with high natural recharge from rainfall and river systems.', stage: 'Safe' },
  { name: 'Kerala',           level: 38,  note: 'Safe. High annual rainfall (3000mm+). Laterite aquifers recharge quickly.', stage: 'Safe' },
  { name: 'Madhya Pradesh',   level: 52,  note: 'Safe to semi-critical. Central plateau region, variable by district.', stage: 'Safe' },
];

const stageStyle = {
  'Over-exploited': { bar: '#dc2626', badge: 'bg-red-100 text-red-700' },
  'Critical':       { bar: '#ea580c', badge: 'bg-orange-100 text-orange-700' },
  'Semi-critical':  { bar: '#d97706', badge: 'bg-amber-100 text-amber-700' },
  'Safe':           { bar: '#3a7d4f', badge: 'bg-sage-100 text-sage-700' },
};

export default function WaterIndex() {
  return (
    <div>
      <div className="mb-8 animate-fade-up">
        <h1 className="text-2xl font-extrabold text-gray-900">Water Index</h1>
        <p className="text-sm text-gray-500 mt-1">
          Groundwater stage of development by region. This is extraction as a percentage of net annual recharge.
          Over 100% means more water is being pumped out than nature can replenish.
          Source: Central Ground Water Board (CGWB) 2023 assessment.
        </p>
      </div>

      <div className="text-xs text-gray-400 mb-4 animate-fade-up delay-75">
        Safe: under 70% | Semi-critical: 70-90% | Critical: 90-100% | Over-exploited: above 100%
      </div>

      <div className="grid grid-cols-1 gap-3">
        {regions.map((r, i) => {
          const s = stageStyle[r.stage];
          // Cap the visual bar at 100% for display, but show real number
          const barWidth = Math.min(r.level, 100);
          return (
            <div key={r.name} className="bg-white rounded-xl p-5 border border-beige-200 animate-fade-up"
              style={{ animationDelay: `${i * 50}ms` }}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900 text-sm">{r.name}</h3>
                    <span className={`px-2 py-0.5 rounded text-[0.6rem] font-bold ${s.badge}`}>{r.stage}</span>
                  </div>
                  <p className="text-[0.7rem] text-gray-500 mt-1 max-w-xl">{r.note}</p>
                </div>
                <span className="text-xl font-extrabold text-gray-900 flex-shrink-0 ml-4">{r.level}%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mt-2">
                <div className="h-full rounded-full bar-fill" style={{ width: `${barWidth}%`, background: s.bar }}></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
