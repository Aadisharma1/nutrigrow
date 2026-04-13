const regions = [
  { name:'Punjab',      icon:'💧', deficiency:'Iron',     severity:'High',   crops:['Spinach','Moringa','Beetroot'],  note:'Soil acidification depleting Fe uptake' },
  { name:'Maharashtra', icon:'🥚', deficiency:'Protein',  severity:'Medium', crops:['Lentils','Chickpea','Soybean'], note:'Amino acid deficiencies in wheat belt' },
  { name:'Kerala',      icon:'💊', deficiency:'Vitamin A',severity:'Low',    crops:['Carrot','Pumpkin','Sweet Potato'], note:'Heritage variety loss driving decline' },
  { name:'West Bengal', icon:'⚡', deficiency:'Zinc',     severity:'High',   crops:['Moringa','Drumstick','Millets'], note:'Zinc locked in waterlogged delta soils' },
  { name:'Gujarat',     icon:'💧', deficiency:'Iron',     severity:'Medium', crops:['Spinach','Fenugreek'],           note:'Alkaline soils reducing iron availability' },
  { name:'Rajasthan',   icon:'🌞', deficiency:'Vitamin D',severity:'Low',    crops:['Maize','Sorghum','Amaranth'],   note:'Indirect — soil mineral leaching' },
];

const SEV = {
  High:   { badge:'bg-red-100 text-red-700',    label:'🔴 High Severity' },
  Medium: { badge:'bg-orange-100 text-orange-600', label:'🟡 Moderate' },
  Low:    { badge:'bg-sage-100 text-sage-700',   label:'🟢 Low Risk' },
};

export default function NutrientMap() {
  return (
    <div>
      <div className="mb-8 animate-fade-up delay-0">
        <p className="text-xs font-bold tracking-widest uppercase text-sage-500 mb-1">Nutrition Intelligence</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Nutrient <span className="gradient-text">Deficiency Map</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1.5">Regional micro-nutrient shortages mapped to corrective crop suggestions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {regions.map((r, i) => {
          const s = SEV[r.severity];
          return (
            <div key={r.name} className={`bg-white rounded-2xl p-6 shadow-sm border border-beige-200/60 card-hover animate-fade-up flex flex-col gap-4`}
              style={{animationDelay:`${i*80}ms`}}>
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[0.65rem] font-bold tracking-wider uppercase text-gray-400">{r.name}</span>
                  <h3 className="text-lg font-extrabold text-gray-900 mt-0.5 flex items-center gap-2">
                    <span>{r.icon}</span> {r.deficiency}
                  </h3>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[0.65rem] font-bold ${s.badge}`}>{s.label}</span>
              </div>

              {/* Note */}
              <p className="text-xs text-gray-500 leading-relaxed border-l-2 border-beige-200 pl-3">{r.note}</p>

              {/* Corrective crops */}
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-wider text-gray-400 mb-2">Corrective Crops</p>
                <div className="flex flex-wrap gap-1.5">
                  {r.crops.map(c => (
                    <span key={c} className="text-[0.7rem] font-semibold px-2 py-0.5 rounded-lg bg-sage-50 text-sage-700 border border-sage-200/60">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
