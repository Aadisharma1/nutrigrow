const logs = [
  { id:'1094', date:'Apr 12 · 14:22', location:'Punjab',      soil:'Loamy',  crop:'Spinach',  yield:'2.4', score:9.2,  nutrient:'Iron',  demand:'High' },
  { id:'1093', date:'Apr 12 · 11:05', location:'Kerala',      soil:'Clay',   crop:'Rice',     yield:'4.2', score:8.5,  nutrient:'Protein', demand:'High' },
  { id:'1092', date:'Apr 11 · 09:30', location:'Gujarat',     soil:'Sandy',  crop:'Millets',  yield:'1.9', score:9.8,  nutrient:'Protein', demand:'Medium' },
  { id:'1091', date:'Apr 10 · 16:45', location:'Maharashtra', soil:'Clay',   crop:'Wheat',    yield:'3.3', score:7.9,  nutrient:'Iron',  demand:'High' },
  { id:'1090', date:'Apr 09 · 13:15', location:'Karnataka',   soil:'Loamy',  crop:'Carrot',   yield:'3.1', score:8.8,  nutrient:'Vitamin A', demand:'Medium' },
  { id:'1089', date:'Apr 08 · 10:00', location:'W. Bengal',   soil:'Loamy',  crop:'Lentils',  yield:'1.6', score:9.1,  nutrient:'Protein', demand:'High' },
];

export default function History() {
  return (
    <div>
      <div className="mb-8 animate-fade-up delay-0">
        <p className="text-xs font-bold tracking-widest uppercase text-sage-500 mb-1">Logs</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Recommendation <span className="gradient-text">History</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1.5">Full log of past ML engine runs and top crop outputs</p>
      </div>

      {/* Summary */}
      <div className="flex flex-wrap gap-3 mb-6 animate-fade-up delay-100">
        {[
          {label:'Total Runs', value:'1,094'},
          {label:'Avg. Score', value:'8.7 / 12'},
          {label:'Top Crop', value:'Spinach'},
          {label:'Best Yield', value:'4.2 t/ha'},
        ].map(p => (
          <div key={p.label} className="flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 shadow-sm border border-beige-200/60 text-sm">
            <span className="text-gray-400 font-semibold">{p.label}:</span>
            <span className="text-sage-700 font-extrabold">{p.value}</span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-beige-200/60 overflow-hidden animate-fade-up delay-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-beige-100" style={{background:'#faf8f2'}}>
                {['Run','Date','Location','Soil','Top Crop','Nutrient','Yield (t/ha)','Score','Demand'].map(h => (
                  <th key={h} className="px-5 py-3.5 text-[0.7rem] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {logs.map((log, i) => (
                <tr key={log.id} className="row-hover border-b border-gray-50 last:border-0">
                  <td className="px-5 py-4 font-mono text-[0.7rem] text-sage-600 font-bold">#{log.id}</td>
                  <td className="px-5 py-4 text-xs text-gray-400 font-medium whitespace-nowrap">{log.date}</td>
                  <td className="px-5 py-4 font-bold text-gray-900">{log.location}</td>
                  <td className="px-5 py-4 text-gray-500 text-xs capitalize">{log.soil}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-sage-400 flex-shrink-0"></div>
                      <span className="font-bold text-gray-900">{log.crop}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-[0.65rem] font-bold px-2 py-0.5 rounded-md bg-sage-100 text-sage-700">{log.nutrient}</span>
                  </td>
                  <td className="px-5 py-4 font-bold text-gray-900">{log.yield}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 max-w-[60px] h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-sage-400 rounded-full" style={{width:`${(log.score/12)*100}%`}}></div>
                      </div>
                      <span className="text-xs font-bold text-sage-700">{log.score}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-[0.65rem] font-bold px-2 py-0.5 rounded-full ${
                      log.demand === 'High' ? 'bg-sage-100 text-sage-700' : 'bg-earth-100 text-earth-500'
                    }`}>{log.demand}</span>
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
