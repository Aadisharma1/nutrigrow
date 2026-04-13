import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts';

export default function Charts({ results }) {
  if (!results) return null;

  // Top 6 crops for the score chart
  const scoreData = results.all.slice(0, 6).map(c => ({
    name: c.name,
    score: c.score,
  }));

  // Top 3 yield comparison
  const yieldData = results.top.map(c => ({
    name: c.name,
    yield: c.yield,
    baseline: c.baseYield,
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fade-in" style={{ animationDelay: '400ms' }}>
      {/* Bar Chart - Scores */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
          📊 Crop Match Scores
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={scoreData} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#888' }} />
            <YAxis tick={{ fontSize: 11, fill: '#888' }} domain={[0, 14]} />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', fontSize: '12px' }}
            />
            <Bar dataKey="score" fill="#4a9960" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart - Yield */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
          📈 Yield Prediction vs Baseline
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={yieldData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#888' }} />
            <YAxis tick={{ fontSize: 11, fill: '#888' }} />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', fontSize: '12px' }}
            />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            <Line type="monotone" dataKey="yield" stroke="#4a9960" strokeWidth={3} dot={{ r: 5 }} name="Predicted" />
            <Line type="monotone" dataKey="baseline" stroke="#c9a96e" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} name="Baseline" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
