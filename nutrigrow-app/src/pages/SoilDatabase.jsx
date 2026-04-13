const data = [
  { id: 'REG-101', location: 'Maharashtra', type: 'Black Clay', ph: '7.2', n: 'High', p: 'Medium', k: 'High', organic: '1.2%', status: 'Healthy' },
  { id: 'REG-102', location: 'Punjab', type: 'Alluvial Loam', ph: '6.5', n: 'Medium', p: 'High', k: 'Medium', organic: '0.8%', status: 'Warning' },
  { id: 'REG-103', location: 'Karnataka', type: 'Red Sandy', ph: '5.8', n: 'Low', p: 'Low', k: 'Medium', organic: '0.5%', status: 'Critical' },
  { id: 'REG-104', location: 'Gujarat', type: 'Alluvial', ph: '7.5', n: 'High', p: 'High', k: 'High', organic: '1.5%', status: 'Healthy' },
  { id: 'REG-105', location: 'Kerala', type: 'Laterite', ph: '5.5', n: 'Medium', p: 'Low', k: 'Low', organic: '2.1%', status: 'Healthy' },
  { id: 'REG-106', location: 'Rajasthan', type: 'Desert Sandy', ph: '8.2', n: 'Low', p: 'Low', k: 'Low', organic: '0.2%', status: 'Critical' },
  { id: 'REG-107', location: 'West Bengal', type: 'Alluvial', ph: '6.9', n: 'High', p: 'Medium', k: 'High', organic: '1.8%', status: 'Healthy' },
];

const STATUS = {
  Healthy:  { bg: 'bg-sage-100',  text: 'text-sage-700',  dot: 'bg-sage-400' },
  Warning:  { bg: 'bg-orange-100',text: 'text-orange-600', dot: 'bg-orange-400' },
  Critical: { bg: 'bg-red-100',   text: 'text-red-600',   dot: 'bg-red-400' },
};

const NPK = (v) => ({
  High:   'font-bold text-sage-700',
  Medium: 'font-semibold text-earth-500',
  Low:    'font-bold text-red-500',
}[v] || '');

export default function SoilDatabase() {
  return (
    <div>
      <div className="mb-8 animate-fade-up delay-0">
        <p className="text-xs font-bold tracking-widest uppercase text-sage-500 mb-1">Data Layer</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Soil <span className="gradient-text">Database</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1.5">Real-time regional soil telemetry and classification index</p>
      </div>

      {/* Summary pills */}
      <div className="flex flex-wrap gap-3 mb-6 animate-fade-up delay-100">
        {[
          {label:'Total Sectors', value:'7', icon:'🗺️'},
          {label:'Healthy', value:'4', icon:'✅'},
          {label:'Warning', value:'1', icon:'⚠️'},
          {label:'Critical', value:'2', icon:'🚨'},
        ].map(p => (
          <div key={p.label} className="flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 shadow-sm border border-beige-200/60 text-sm font-semibold text-gray-700">
            <span>{p.icon}</span> {p.label}: <span className="text-sage-700 font-extrabold">{p.value}</span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-beige-200/60 overflow-hidden animate-fade-up delay-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-beige-100" style={{background:'#faf8f2'}}>
                {['Sector ID','Location','Soil Type','pH','N','P','K','Organic %','Status'].map(h => (
                  <th key={h} className="px-5 py-3.5 text-[0.7rem] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => {
                const s = STATUS[row.status];
                return (
                  <tr key={row.id} className="row-hover border-b border-gray-50 last:border-0" style={{animationDelay:`${i*50}ms`}}>
                    <td className="px-5 py-3.5 font-mono text-[0.7rem] text-sage-600 font-bold">{row.id}</td>
                    <td className="px-5 py-3.5 font-bold text-gray-900">{row.location}</td>
                    <td className="px-5 py-3.5 text-gray-500 text-xs">{row.type}</td>
                    <td className="px-5 py-3.5 font-bold text-gray-700">{row.ph}</td>
                    <td className={`px-5 py-3.5 text-xs ${NPK(row.n)}`}>{row.n}</td>
                    <td className={`px-5 py-3.5 text-xs ${NPK(row.p)}`}>{row.p}</td>
                    <td className={`px-5 py-3.5 text-xs ${NPK(row.k)}`}>{row.k}</td>
                    <td className="px-5 py-3.5 font-semibold text-gray-600">{row.organic}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.65rem] font-bold ${s.bg} ${s.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`}></span>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
