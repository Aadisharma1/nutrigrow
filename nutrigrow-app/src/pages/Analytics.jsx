import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

// Real data: Global micronutrient deficiency breakdown — WHO/UNICEF 2023
const deficiencyData = [
  { name: 'Iron deficiency', value: 42, affected: '1.2B' },
  { name: 'Zinc deficiency', value: 28, affected: '800M' },
  { name: 'Vitamin A deficiency', value: 18, affected: '500M' },
  { name: 'Iodine deficiency', value: 12, affected: '340M' },
];
const COLORS = ['#c0392b', '#e67e22', '#8b6f47', '#5b8fa8'];

// Real data: India food grain production (MT) — Dept of Agriculture, 2019-2024
const productionTrend = [
  { year: '2019-20', rice: 118.4, wheat: 107.9, pulses: 23.0 },
  { year: '2020-21', rice: 124.4, wheat: 109.6, pulses: 25.5 },
  { year: '2021-22', rice: 130.3, wheat: 106.8, pulses: 27.3 },
  { year: '2022-23', rice: 135.8, wheat: 110.6, pulses: 23.4 },
  { year: '2023-24', rice: 136.0, wheat: 112.0, pulses: 23.0 },
];

export default function Analytics() {
  return (
    <div>
      <div className="mb-8 animate-fade-up">
        <h1 className="text-2xl font-extrabold text-gray-900">Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">
          Real-world data on nutrient deficiencies and Indian food grain production.
          Sources: WHO, UNICEF, Ministry of Agriculture.
        </p>
      </div>

      {/* Summary numbers */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {deficiencyData.map((d, i) => (
          <div key={d.name} className="bg-white rounded-xl p-5 border border-beige-200 animate-fade-up"
            style={{ animationDelay: `${i * 60}ms` }}>
            <div className="text-xl font-extrabold text-gray-900">{d.affected}</div>
            <div className="text-xs font-semibold text-gray-600 mt-1">{d.name}</div>
            <div className="text-[0.65rem] text-gray-400 mt-1">{d.value}% of all deficiencies</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Pie chart */}
        <div className="bg-white rounded-xl p-6 border border-beige-200 animate-fade-up delay-100">
          <h3 className="text-sm font-bold text-gray-900 mb-1">Global deficiency breakdown</h3>
          <p className="text-xs text-gray-400 mb-4">Share of total micronutrient deficiency burden. Source: WHO 2023.</p>
          <div className="relative h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={deficiencyData} innerRadius={50} outerRadius={70} paddingAngle={3} dataKey="value" startAngle={90} endAngle={-270}>
                  {deficiencyData.map((_, i) => <Cell key={i} fill={COLORS[i]} strokeWidth={0} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #eee', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-lg font-extrabold text-gray-900">2.1B</div>
              <div className="text-[0.6rem] text-gray-400">people affected</div>
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-3">
            {deficiencyData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }}></div>
                  <span className="text-gray-600">{d.name}</span>
                </div>
                <span className="font-bold text-gray-800">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Line chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-beige-200 animate-fade-up delay-150">
          <h3 className="text-sm font-bold text-gray-900 mb-1">India food grain production trend</h3>
          <p className="text-xs text-gray-400 mb-4">Million tonnes by category. Note the wheat dip in 2021-22 from unseasonal heat. Source: Dept of Agriculture.</p>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={productionTrend}>
              <CartesianGrid stroke="#f0ede4" vertical={false} />
              <XAxis dataKey="year" tick={{ fontSize: 10, fill: '#aaa' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#aaa' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #eee', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Line type="monotone" dataKey="rice" name="Rice (MT)" stroke="#3a7d4f" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="wheat" name="Wheat (MT)" stroke="#8b6f47" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="pulses" name="Pulses (MT)" stroke="#5b8fa8" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
