import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

export default function Charts({ results }) {
  if (!results) return null;

  const scoreData = results.all.slice(0, 6).map(c => ({ name: c.name, score: c.score }));
  const yieldData = results.top.map(c => ({ name: c.name, predicted: c.yield, baseline: c.baseYield }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-up delay-100">
      {/* Bar chart */}
      <div className="bg-white rounded-xl border border-beige-200 p-5">
        <h3 className="text-xs font-bold text-gray-900 mb-3">Top 6 crops by score</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={scoreData} barSize={22}>
            <CartesianGrid stroke="#f0ede4" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#aaa' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#aaa' }} domain={[0, 14]} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #eee', fontSize: '12px' }} />
            <Bar dataKey="score" fill="#4a9960" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Line chart */}
      <div className="bg-white rounded-xl border border-beige-200 p-5">
        <h3 className="text-xs font-bold text-gray-900 mb-3">Predicted yield vs baseline</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={yieldData}>
            <CartesianGrid stroke="#f0ede4" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#aaa' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#aaa' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #eee', fontSize: '12px' }} />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            <Line type="monotone" dataKey="predicted" name="Predicted" stroke="#3a7d4f" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="baseline" name="Baseline" stroke="#8b6f47" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
