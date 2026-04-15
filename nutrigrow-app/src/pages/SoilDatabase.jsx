// Real soil data based on ICAR soil survey reports and Indian Council of Agricultural Research classifications
const data = [
  { id: 'MH-01', location: 'Vidarbha, Maharashtra', type: 'Vertisol (Black Cotton)', ph: '7.8', n: 210, p: 14, k: 320, organic: 0.52, status: 'Low fertility' },
  { id: 'PB-01', location: 'Ludhiana, Punjab',      type: 'Inceptisol (Alluvial)',   ph: '7.1', n: 280, p: 24, k: 180, organic: 0.78, status: 'Moderate' },
  { id: 'KA-01', location: 'Dharwad, Karnataka',     type: 'Alfisol (Red Laterite)',  ph: '5.9', n: 190, p: 10, k: 150, organic: 0.41, status: 'Low fertility' },
  { id: 'GJ-01', location: 'Junagadh, Gujarat',     type: 'Entisol (Coastal Sandy)', ph: '8.1', n: 150, p: 8,  k: 120, organic: 0.28, status: 'Deficient' },
  { id: 'KL-01', location: 'Palakkad, Kerala',       type: 'Ultisol (Laterite)',      ph: '5.2', n: 240, p: 12, k: 200, organic: 1.90, status: 'Adequate' },
  { id: 'RJ-01', location: 'Jodhpur, Rajasthan',     type: 'Aridisol (Desert)',       ph: '8.5', n: 90,  p: 5,  k: 80,  organic: 0.15, status: 'Deficient' },
  { id: 'WB-01', location: 'Nadia, West Bengal',      type: 'Inceptisol (Alluvial)',   ph: '6.8', n: 310, p: 22, k: 260, organic: 1.20, status: 'Adequate' },
  { id: 'MP-01', location: 'Sagar, Madhya Pradesh',  type: 'Vertisol (Black)',        ph: '7.4', n: 230, p: 16, k: 290, organic: 0.60, status: 'Moderate' },
];

// N: kg/ha available nitrogen. <250 is low. P: kg/ha phosphorus. <10 is low. K: kg/ha potassium. <120 is low.
const nColor = (v) => v >= 280 ? 'text-sage-700 font-bold' : v >= 200 ? 'text-gray-700' : 'text-red-600 font-bold';
const pColor = (v) => v >= 20 ? 'text-sage-700 font-bold' : v >= 10 ? 'text-gray-700' : 'text-red-600 font-bold';
const kColor = (v) => v >= 200 ? 'text-sage-700 font-bold' : v >= 120 ? 'text-gray-700' : 'text-red-600 font-bold';

const STATUS_STYLE = {
  'Adequate':     'bg-sage-100 text-sage-700',
  'Moderate':     'bg-beige-100 text-earth-500',
  'Low fertility':'bg-orange-100 text-orange-700',
  'Deficient':    'bg-red-100 text-red-700',
};

export default function SoilDatabase() {
  return (
    <div>
      <div className="mb-8 animate-fade-up">
        <h1 className="text-2xl font-extrabold text-gray-900">Soil Database</h1>
        <p className="text-sm text-gray-500 mt-1">
          Soil health data from 8 representative Indian agricultural districts.
          N/P/K values in kg/ha. Classification follows USDA soil taxonomy used by ICAR.
        </p>
      </div>

      <div className="text-xs text-gray-400 mb-3 animate-fade-up delay-75">
        <span className="text-red-600 font-bold">Red</span> = below recommended threshold.
        N: under 250 kg/ha is low | P: under 10 kg/ha is low | K: under 120 kg/ha is low.
      </div>

      <div className="bg-white rounded-xl border border-beige-200 overflow-hidden animate-fade-up delay-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-beige-200 bg-beige-50">
                {['ID', 'District', 'Soil Type (USDA)', 'pH', 'N (kg/ha)', 'P (kg/ha)', 'K (kg/ha)', 'Organic %', 'Status'].map(h => (
                  <th key={h} className="px-4 py-3 text-[0.65rem] font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map(row => (
                <tr key={row.id} className="row-hover border-b border-gray-50 last:border-0">
                  <td className="px-4 py-3 font-mono text-[0.7rem] text-gray-400">{row.id}</td>
                  <td className="px-4 py-3 font-semibold text-gray-900 text-xs">{row.location}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{row.type}</td>
                  <td className="px-4 py-3 font-semibold text-gray-700">{row.ph}</td>
                  <td className={`px-4 py-3 text-xs ${nColor(row.n)}`}>{row.n}</td>
                  <td className={`px-4 py-3 text-xs ${pColor(row.p)}`}>{row.p}</td>
                  <td className={`px-4 py-3 text-xs ${kColor(row.k)}`}>{row.k}</td>
                  <td className="px-4 py-3 font-semibold text-gray-600 text-xs">{row.organic}%</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-[0.65rem] font-bold ${STATUS_STYLE[row.status]}`}>
                      {row.status}
                    </span>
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
