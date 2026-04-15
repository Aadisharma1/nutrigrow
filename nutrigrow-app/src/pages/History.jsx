const logs = [
  { id: '0012', date: 'Apr 15, 14:22', location: 'Punjab', soil: 'Loamy', water: 'Medium', season: 'Rabi', nutrients: 'Iron', crop: 'Spinach', yield: '3.96', score: '11.3' },
  { id: '0011', date: 'Apr 14, 11:05', location: 'Kerala', soil: 'Clay', water: 'High', season: 'Kharif', nutrients: 'Protein', crop: 'Rice', yield: '5.94', score: '12.0' },
  { id: '0010', date: 'Apr 13, 09:30', location: 'Rajasthan', soil: 'Sandy', water: 'Low', season: 'Kharif', nutrients: 'Iron', crop: 'Moringa', yield: '1.68', score: '11.8' },
  { id: '0009', date: 'Apr 12, 16:45', location: 'Maharashtra', soil: 'Clay', water: 'Medium', season: 'Rabi', nutrients: 'Protein', crop: 'Wheat', yield: '2.93', score: '7.2' },
  { id: '0008', date: 'Apr 11, 13:15', location: 'Karnataka', soil: 'Loamy', water: 'Medium', season: 'Rabi', nutrients: 'Vitamin A', crop: 'Carrot', yield: '3.96', score: '11.5' },
  { id: '0007', date: 'Apr 10, 10:00', location: 'West Bengal', soil: 'Loamy', water: 'Low', season: 'Rabi', nutrients: 'Protein', crop: 'Chickpea', yield: '1.06', score: '10.8' },
  { id: '0006', date: 'Apr 09, 08:22', location: 'Gujarat', soil: 'Sandy', water: 'Low', season: 'Kharif', nutrients: 'Vitamin A', crop: 'Sweet Potato', yield: '2.35', score: '11.1' },
  { id: '0005', date: 'Apr 08, 15:30', location: 'M.P.', soil: 'Loamy', water: 'Medium', season: 'Rabi', nutrients: 'Iron', crop: 'Beetroot', yield: '2.90', score: '11.9' },
];

export default function History() {
  return (
    <div>
      <div className="mb-8 animate-fade-up">
        <h1 className="text-2xl font-extrabold text-gray-900">Run History</h1>
        <p className="text-sm text-gray-500 mt-1">
          Every time you run the Crop Engine, the inputs and top recommendation are logged here.
          Yield is calculated as BaseYield x SoilFactor x WaterFactor.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-beige-200 overflow-hidden animate-fade-up delay-75">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-beige-200 bg-beige-50">
                {['Run', 'Date', 'Location', 'Soil', 'Water', 'Season', 'Nutrient', 'Top Pick', 'Yield (t/ha)', 'Score'].map(h => (
                  <th key={h} className="px-4 py-3 text-[0.65rem] font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.id} className="row-hover border-b border-gray-50 last:border-0">
                  <td className="px-4 py-3 font-mono text-[0.7rem] text-gray-400">#{log.id}</td>
                  <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">{log.date}</td>
                  <td className="px-4 py-3 font-semibold text-gray-900 text-xs">{log.location}</td>
                  <td className="px-4 py-3 text-xs text-gray-500 capitalize">{log.soil}</td>
                  <td className="px-4 py-3 text-xs text-gray-500 capitalize">{log.water}</td>
                  <td className="px-4 py-3 text-xs text-gray-500 capitalize">{log.season}</td>
                  <td className="px-4 py-3 text-xs text-gray-600 font-medium">{log.nutrients}</td>
                  <td className="px-4 py-3 font-bold text-gray-900 text-xs">{log.crop}</td>
                  <td className="px-4 py-3 font-bold text-gray-900 text-xs">{log.yield}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-bold text-sage-700">{log.score}</span>
                    <span className="text-[0.6rem] text-gray-400"> / 12</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
