import { useState } from 'react';

const SOIL_TYPES = ['sandy', 'clay', 'loamy'];
const WATER_LEVELS = ['low', 'medium', 'high'];
const SEASONS = ['kharif', 'rabi'];
const NUTRIENTS = [
  { key: 'iron', label: 'Iron' },
  { key: 'protein', label: 'Protein' },
  { key: 'vitaminA', label: 'Vitamin A' },
];

export default function InputForm({ onSubmit, isLoading }) {
  const [location, setLocation] = useState('Karnataka');
  const [soil, setSoil] = useState('loamy');
  const [water, setWater] = useState('medium');
  const [season, setSeason] = useState('rabi');
  const [nutrients, setNutrients] = useState(['iron']);

  function toggleNutrient(key) {
    setNutrients(prev =>
      prev.includes(key) ? prev.filter(n => n !== key) : [...prev, key]
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (nutrients.length === 0) return;
    onSubmit({ location, soil, water, season, nutrients });
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-beige-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-gray-900">Input parameters</h2>
        <span className="text-[0.65rem] font-bold px-2 py-0.5 rounded bg-beige-100 text-gray-500">Step 1: Enter your conditions</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Location */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500">Location</label>
          <input type="text" value={location} onChange={e => setLocation(e.target.value)}
            placeholder="e.g. Maharashtra, Punjab..."
            className="px-3 py-2.5 bg-beige-50 border border-beige-200 rounded-lg text-sm text-gray-900 outline-none focus:border-sage-400 transition-colors" />
        </div>

        {/* Soil */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500">Soil type</label>
          <select value={soil} onChange={e => setSoil(e.target.value)}
            className="px-3 py-2.5 bg-beige-50 border border-beige-200 rounded-lg text-sm text-gray-900 outline-none focus:border-sage-400 cursor-pointer appearance-none">
            {SOIL_TYPES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>

        {/* Water */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500">Water availability</label>
          <select value={water} onChange={e => setWater(e.target.value)}
            className="px-3 py-2.5 bg-beige-50 border border-beige-200 rounded-lg text-sm text-gray-900 outline-none focus:border-sage-400 cursor-pointer appearance-none">
            {WATER_LEVELS.map(w => <option key={w} value={w}>{w.charAt(0).toUpperCase() + w.slice(1)}</option>)}
          </select>
        </div>

        {/* Season */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500">Season</label>
          <select value={season} onChange={e => setSeason(e.target.value)}
            className="px-3 py-2.5 bg-beige-50 border border-beige-200 rounded-lg text-sm text-gray-900 outline-none focus:border-sage-400 cursor-pointer appearance-none">
            {SEASONS.map(s => <option key={s} value={s}>{s === 'kharif' ? 'Kharif (Monsoon)' : 'Rabi (Winter)'}</option>)}
          </select>
        </div>

        {/* Nutrients */}
        <div className="flex flex-col gap-1 md:col-span-2">
          <label className="text-xs font-semibold text-gray-500">Target nutrient deficiency</label>
          <div className="flex flex-wrap gap-2">
            {NUTRIENTS.map(n => (
              <button key={n.key} type="button" onClick={() => toggleNutrient(n.key)}
                className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                  nutrients.includes(n.key)
                    ? 'bg-sage-50 border-sage-400 text-sage-700'
                    : 'bg-beige-50 border-beige-200 text-gray-600 hover:bg-beige-100'
                }`}>
                {n.label}
              </button>
            ))}
          </div>
          {nutrients.length === 0 && <p className="text-xs text-red-500 mt-1">Pick at least one nutrient.</p>}
        </div>

        {/* Submit */}
        <div className="md:col-span-2">
          <button type="submit" disabled={isLoading || nutrients.length === 0}
            className="w-full py-2.5 bg-sage-700 text-white rounded-lg text-sm font-bold hover:bg-sage-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors">
            {isLoading ? 'Running...' : 'Generate recommendation'}
          </button>
        </div>
      </div>
    </form>
  );
}
