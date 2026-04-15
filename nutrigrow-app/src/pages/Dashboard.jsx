import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

// Real data: India wheat yield (tonnes/hectare) — source: ICAR Annual Reports
const yieldTrend = [
  { year: '2019', yield: 3.37 },
  { year: '2020', yield: 3.43 },
  { year: '2021', yield: 3.51 },
  { year: '2022', yield: 3.32 }, // heat wave impact
  { year: '2023', yield: 3.48 },
  { year: '2024', yield: 3.55 },
];

// Real data: India crop production share (MT) — source: Ministry of Agriculture 2023-24
const productionShare = [
  { crop: 'Rice',   mt: 136 },
  { crop: 'Wheat',  mt: 112 },
  { crop: 'Pulses', mt: 23 },
  { crop: 'Millets', mt: 16 },
  { crop: 'Oilseeds', mt: 39 },
];

export default function Dashboard() {
  return (
    <div>
      <div className="mb-8 animate-fade-up">
        <h1 className="text-2xl font-extrabold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Current system status and national agricultural data pulled from ICAR and Ministry of Agriculture reports.
        </p>
      </div>

      {/* Real stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Crops in database', value: '18', note: 'Scored against 4 parameters' },
          { label: 'Scoring parameters', value: '4', note: 'Soil, water, nutrient, season' },
          { label: 'Avg wheat yield (India)', value: '3.55 t/ha', note: 'ICAR 2024 estimate' },
          { label: 'Micronutrient deficiency', value: '2.1B people', note: 'WHO global estimate' },
        ].map((s, i) => (
          <div key={s.label} className="bg-white rounded-xl p-5 border border-beige-200 animate-fade-up"
            style={{ animationDelay: `${i * 60}ms` }}>
            <div className="text-xl font-extrabold text-gray-900">{s.value}</div>
            <div className="text-xs font-semibold text-gray-600 mt-1">{s.label}</div>
            <div className="text-[0.65rem] text-gray-400 mt-1">{s.note}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Yield trend */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-beige-200 animate-fade-up delay-150">
          <h3 className="text-sm font-bold text-gray-900 mb-1">India wheat yield over time</h3>
          <p className="text-xs text-gray-400 mb-4">Tonnes per hectare. Note the 2022 dip from the March heat wave. Source: ICAR.</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={yieldTrend}>
              <defs>
                <linearGradient id="yg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4a9960" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#4a9960" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#f0ede4" vertical={false} />
              <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#aaa' }} axisLine={false} tickLine={false} />
              <YAxis domain={[3.0, 3.7]} tick={{ fontSize: 11, fill: '#aaa' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #eee', fontSize: '12px' }} />
              <Area type="monotone" dataKey="yield" stroke="#3a7d4f" strokeWidth={2} fill="url(#yg)" dot={{ r: 3, fill: '#3a7d4f', stroke: '#fff', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Production share */}
        <div className="bg-white rounded-xl p-6 border border-beige-200 animate-fade-up delay-200">
          <h3 className="text-sm font-bold text-gray-900 mb-1">India crop production</h3>
          <p className="text-xs text-gray-400 mb-4">Million tonnes, 2023-24. Source: Ministry of Agriculture.</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={productionShare} layout="vertical" margin={{ left: 0, right: 10 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="crop" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#555' }} width={65} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #eee', fontSize: '12px' }} />
              <Bar dataKey="mt" fill="#4a9960" radius={[0, 4, 4, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* How the scoring works — replaces fake "activity feed" */}
      <div className="mt-6 bg-white rounded-xl p-6 border border-beige-200 animate-fade-up delay-200">
        <h3 className="text-sm font-bold text-gray-900 mb-3">How the recommendation engine works</h3>
        <p className="text-xs text-gray-500 mb-4">
          This is a rule-based scoring system, not a black box. Each crop in our database is scored against your inputs. Here is exactly how points are assigned:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { param: 'Nutrient match', pts: '+5', why: 'Highest weight. If you need iron and the crop is iron-rich, it gets 5 points.' },
            { param: 'Soil match', pts: '+3', why: 'Loamy soil entered + crop prefers loamy = 3 points.' },
            { param: 'Water match', pts: '+2', why: 'Low water selected + crop is drought-tolerant = 2 points.' },
            { param: 'Season match', pts: '+2', why: 'Rabi season + crop grows in winter = 2 points.' },
          ].map(r => (
            <div key={r.param} className="p-4 rounded-lg bg-beige-50 border border-beige-200">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-lg font-extrabold text-sage-700">{r.pts}</span>
                <span className="text-xs font-bold text-gray-700">{r.param}</span>
              </div>
              <p className="text-[0.7rem] text-gray-500 leading-relaxed">{r.why}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
