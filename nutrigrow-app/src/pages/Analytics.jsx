import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const pieData = [
  { name: 'Iron Deficient',     value: 45 },
  { name: 'Protein Deficient',  value: 35 },
  { name: 'Vitamin A Deficient',value: 20 },
];
const COLORS = ['#4a9960', '#8b6f47', '#5b8fa8'];

const trendData = [
  { year: '2020', accuracy: 82, surveys: 1200 },
  { year: '2021', accuracy: 85, surveys: 1800 },
  { year: '2022', accuracy: 89, surveys: 2400 },
  { year: '2023', accuracy: 94, surveys: 3100 },
  { year: '2024', accuracy: 96, surveys: 4500 },
  { year: '2025', accuracy: 97, surveys: 6800 },
];

const insights = [
  { icon:'🧪', label:'Avg. Soil pH', value:'6.8', note:'Optimal range' },
  { icon:'💧', label:'Water Stress', value:'34%', note:'Regions at risk' },
  { icon:'🌡️', label:'Temp Deviation', value:'+1.2°C', note:'vs. 5yr baseline' },
  { icon:'🦠', label:'Deficiency Rate', value:'41%', note:'Global average' },
];

export default function Analytics() {
  return (
    <div>
      <div className="mb-8 animate-fade-up delay-0">
        <p className="text-xs font-bold tracking-widest uppercase text-sage-500 mb-1">Insights</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Advanced <span className="gradient-text">Analytics</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1.5">Soil health trends, deficiency patterns, and ML model performance</p>
      </div>

      {/* Insight mini-cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {insights.map((ins, i) => (
          <div key={ins.label} className={`bg-white rounded-2xl p-5 shadow-sm border border-beige-200/60 card-hover animate-fade-up`}
            style={{animationDelay: `${i * 80}ms`}}>
            <div className="text-2xl mb-3">{ins.icon}</div>
            <div className="text-xl font-extrabold text-gray-900">{ins.value}</div>
            <div className="text-xs font-bold text-gray-500 mt-0.5">{ins.label}</div>
            <div className="text-[0.65rem] text-sage-600 font-semibold mt-1">{ins.note}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Donut chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-200/60 card-hover animate-fade-up delay-200">
          <h3 className="text-sm font-bold text-gray-900 mb-1">Global Nutrient Deficiencies</h3>
          <p className="text-xs text-gray-400 mb-4">Sample size: 10,000+ surveys</p>
          <div className="relative h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={55} outerRadius={75} paddingAngle={5} dataKey="value" startAngle={90} endAngle={-270}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius:'14px', border:'none', boxShadow:'0 8px 30px rgba(0,0,0,0.1)', fontSize:'12px'}}/>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-2xl font-extrabold text-sage-900">10k+</div>
              <div className="text-[0.65rem] text-gray-400 font-semibold">Samples</div>
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{background: COLORS[i]}}></div>
                  <span className="text-xs text-gray-500 font-medium">{d.name}</span>
                </div>
                <span className="text-xs font-bold text-gray-800">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Multi-axis line chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-beige-200/60 card-hover animate-fade-up delay-300">
          <h3 className="text-sm font-bold text-gray-900 mb-1">Model Evolution & Data Growth</h3>
          <p className="text-xs text-gray-400 mb-4">Accuracy vs. total soil surveys collected per year</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="0" stroke="#f0ede4" vertical={false}/>
              <XAxis dataKey="year" tick={{fontSize:11, fill:'#bbb'}} axisLine={false} tickLine={false}/>
              <YAxis yAxisId="l" domain={[60,100]} tick={{fontSize:11, fill:'#bbb'}} axisLine={false} tickLine={false}/>
              <YAxis yAxisId="r" orientation="right" tick={{fontSize:11, fill:'#bbb'}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'14px', border:'none', boxShadow:'0 8px 30px rgba(0,0,0,0.1)', fontSize:'12px'}}/>
              <Legend wrapperStyle={{fontSize:'11px', paddingTop:'12px'}}/>
              <Line yAxisId="l" type="monotone" dataKey="accuracy" name="ML Accuracy (%)" stroke="#4a9960" strokeWidth={3} dot={{r:4, fill:'#4a9960', strokeWidth:2, stroke:'#fff'}}/>
              <Line yAxisId="r" type="monotone" dataKey="surveys" name="Surveys Collected" stroke="#5b8fa8" strokeWidth={2.5} strokeDasharray="6 4" dot={{r:3}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
