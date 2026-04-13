import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const yieldData = [
  { name: 'Jan', yield: 2.1 }, { name: 'Feb', yield: 2.4 }, { name: 'Mar', yield: 2.3 },
  { name: 'Apr', yield: 2.8 }, { name: 'May', yield: 3.1 }, { name: 'Jun', yield: 3.5 },
];
const cropData = [
  { name: 'Wheat', value: 420 },
  { name: 'Rice', value: 310 },
  { name: 'Millets', value: 285 },
  { name: 'Lentils', value: 203 },
  { name: 'Spinach', value: 178 },
];

const kpis = [
  { icon:'🌍', label:'Active Regions',  value:'142',   change:'+12%', sub:'this month',  color:'from-sage-500 to-sage-600' },
  { icon:'🎯', label:'Model Accuracy',  value:'96.4%', change:'+2.1%', sub:'improvement', color:'from-blue-500 to-blue-600' },
  { icon:'🌾', label:'Acres Optimized', value:'4,521', change:'+340', sub:'this week',    color:'from-earth-500 to-earth-600' },
  { icon:'💡', label:'Crop Suggestions',value:'1,094', change:'+89',  sub:'this month',   color:'from-purple-500 to-purple-600' },
];

export default function Dashboard() {
  return (
    <div>
      {/* Page header */}
      <div className="mb-8 animate-fade-up delay-0">
        <p className="text-xs font-bold tracking-widest uppercase text-sage-500 mb-1">Overview</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-tight">
          System <span className="gradient-text">Dashboard</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1.5">Platform health, model telemetry, and adoption at a glance</p>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {kpis.map((k, i) => (
          <div key={k.label} className={`card-hover rounded-2xl p-5 text-white shadow-lg animate-fade-up bg-gradient-to-br ${k.color}`}
            style={{animationDelay: `${i * 80}ms`}}>
            <div className="text-2xl mb-3">{k.icon}</div>
            <div className="text-2xl font-extrabold leading-none mb-1">{k.value}</div>
            <div className="text-[0.7rem] text-white/70 font-semibold uppercase tracking-wider mb-2">{k.label}</div>
            <div className="flex items-center gap-1 text-xs font-bold text-white/90">
              <span>↑ {k.change}</span>
              <span className="text-white/50 font-normal">{k.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-beige-200/60 card-hover animate-fade-up delay-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Global Average Yield Forecast</h3>
              <p className="text-xs text-gray-400 mt-0.5">6-month projection · tons/hectare</p>
            </div>
            <span className="text-[0.65rem] font-bold px-2.5 py-1 rounded-full bg-sage-100 text-sage-700">📈 +22.1%</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={yieldData}>
              <defs>
                <linearGradient id="yGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4a9960" stopOpacity={0.18}/>
                  <stop offset="100%" stopColor="#4a9960" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="0" stroke="#f0ede4" vertical={false}/>
              <XAxis dataKey="name" tick={{fontSize:11, fill:'#bbb'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11, fill:'#bbb'}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'14px', border:'none', boxShadow:'0 8px 30px rgba(0,0,0,0.1)', fontSize:'12px'}}/>
              <Area type="monotone" dataKey="yield" stroke="#4a9960" strokeWidth={3} fill="url(#yGrad)" dot={{r:4, fill:'#4a9960', strokeWidth:2, stroke:'#fff'}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Bar chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-200/60 card-hover animate-fade-up delay-400">
          <div className="mb-6">
            <h3 className="text-sm font-bold text-gray-900">Top Crop Scenarios</h3>
            <p className="text-xs text-gray-400 mt-0.5">Most requested in 30 days</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={cropData} layout="vertical" margin={{left:0, right:20}}>
              <XAxis type="number" hide/>
              <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:12, fontWeight:600, fill:'#666'}} width={65}/>
              <Tooltip contentStyle={{borderRadius:'14px', border:'none', boxShadow:'0 8px 30px rgba(0,0,0,0.1)', fontSize:'12px'}}/>
              <Bar dataKey="value" radius={[0,8,8,0]} barSize={18}>
                {cropData.map((_, i) => (
                  <rect key={i} fill={`rgba(74, 153, 96, ${1 - i * 0.15})`}/>
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent activity */}
      <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm border border-beige-200/60 animate-fade-up delay-500">
        <h3 className="text-sm font-bold text-gray-900 mb-4">Recent System Activity</h3>
        <div className="flex flex-col gap-3">
          {[
            { dot:'bg-sage-400',  text:'Engine processed 23 new soil samples from Punjab region', time:'2 min ago' },
            { dot:'bg-blue-400',  text:'Water index updated for Deccan Plateau — flagged declining trend', time:'18 min ago' },
            { dot:'bg-earth-400', text:'Nutrient map recomputed for Rabi season 2026', time:'1 hr ago' },
            { dot:'bg-purple-400',text:'Model v2.4 hot-patch applied — accuracy improved by 0.3%', time:'3 hrs ago' },
          ].map((a,i) => (
            <div key={i} className="flex items-start gap-3 py-2.5 border-b border-gray-50 last:border-0">
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${a.dot}`}></div>
              <p className="text-xs text-gray-600 flex-1">{a.text}</p>
              <span className="text-[0.65rem] text-gray-400 font-medium flex-shrink-0">{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
