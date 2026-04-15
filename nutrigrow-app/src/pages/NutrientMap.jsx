// Real data: National Family Health Survey (NFHS-5, 2019-21) and ICMR studies
const regions = [
  {
    name: 'Jharkhand',
    deficiency: 'Iron (Anaemia)',
    prevalence: '65.3% of women',
    source: 'NFHS-5',
    note: 'Highest anaemia prevalence among Indian states. Rice-dependent diet with low iron diversification.',
    crops: ['Spinach', 'Moringa', 'Beetroot', 'Fenugreek'],
  },
  {
    name: 'Madhya Pradesh',
    deficiency: 'Vitamin A',
    prevalence: '31% of children under 5',
    source: 'ICMR-NIN',
    note: 'High rates of night blindness and Bitot spots in tribal districts.',
    crops: ['Sweet potato', 'Carrot', 'Pumpkin', 'Drumstick leaves'],
  },
  {
    name: 'Gujarat',
    deficiency: 'Protein-energy',
    prevalence: '39.7% stunting in children',
    source: 'NFHS-5',
    note: 'Despite high agricultural output, dietary diversity remains low in rural Saurashtra.',
    crops: ['Lentils', 'Chickpea', 'Soybean', 'Millets'],
  },
  {
    name: 'Rajasthan',
    deficiency: 'Zinc',
    prevalence: '43% of soil samples below threshold',
    source: 'ICAR Soil Survey',
    note: 'Alkaline desert soils lock up zinc, leading to deficient crops and downstream human deficiency.',
    crops: ['Wheat (zinc-biofortified)', 'Pearl millet', 'Lentils'],
  },
  {
    name: 'Assam',
    deficiency: 'Iodine',
    prevalence: '14% goitre prevalence',
    source: 'ICMR Endemic Survey',
    note: 'Himalayan runoff leaches iodine from soil. Rice and fish alone do not compensate.',
    crops: ['Seaweed (experimental)', 'Iodized crop trials'],
  },
  {
    name: 'Bihar',
    deficiency: 'Iron + Folate',
    prevalence: '63.5% anaemia in women',
    source: 'NFHS-5',
    note: 'Second-highest anaemia burden. Rice monoculture diet with minimal leafy greens.',
    crops: ['Amaranth', 'Moringa', 'Cowpea', 'Lentils'],
  },
];

const severityFromPrevalence = (text) => {
  const num = parseFloat(text);
  if (isNaN(num)) return { label: 'Data pending', style: 'bg-gray-100 text-gray-500' };
  if (num >= 50) return { label: 'Severe', style: 'bg-red-100 text-red-700' };
  if (num >= 30) return { label: 'High', style: 'bg-orange-100 text-orange-700' };
  return { label: 'Moderate', style: 'bg-beige-100 text-earth-500' };
};

export default function NutrientMap() {
  return (
    <div>
      <div className="mb-8 animate-fade-up">
        <h1 className="text-2xl font-extrabold text-gray-900">Nutrient Deficiency Map</h1>
        <p className="text-sm text-gray-500 mt-1">
          State-level micronutrient deficiencies with prevalence data from NFHS-5 and ICMR studies.
          Each entry lists which crops could help address the deficiency if grown locally.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {regions.map((r, i) => {
          const sev = severityFromPrevalence(r.prevalence);
          return (
            <div key={r.name} className="bg-white rounded-xl p-5 border border-beige-200 animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <span className="text-[0.6rem] font-bold uppercase tracking-wider text-gray-400">{r.name}</span>
                  <h3 className="text-base font-extrabold text-gray-900 mt-0.5">{r.deficiency}</h3>
                </div>
                <span className={`px-2 py-0.5 rounded text-[0.6rem] font-bold ${sev.style}`}>{sev.label}</span>
              </div>

              <div className="text-xs text-gray-700 mb-1">
                <span className="font-bold">Prevalence:</span> {r.prevalence}
              </div>
              <div className="text-[0.65rem] text-gray-400 mb-3">Source: {r.source}</div>

              <p className="text-xs text-gray-500 leading-relaxed mb-3 border-l-2 border-beige-200 pl-3">{r.note}</p>

              <div>
                <span className="text-[0.6rem] font-bold uppercase tracking-wider text-gray-400">Crops that can help</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {r.crops.map(c => (
                    <span key={c} className="text-[0.7rem] font-medium px-2 py-0.5 rounded bg-sage-50 text-sage-700 border border-sage-200">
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
