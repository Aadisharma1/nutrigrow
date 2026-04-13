import { useState } from 'react';

const SOIL_TYPES = ['sandy', 'clay', 'loamy'];
const WATER_LEVELS = ['low', 'medium', 'high'];
const SEASONS = ['kharif', 'rabi'];
const NUTRIENTS = [
  { key: 'iron', label: 'Iron', icon: '💧' },
  { key: 'protein', label: 'Protein', icon: '🥚' },
  { key: 'vitaminA', label: 'Vitamin A', icon: '💊' },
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
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 mb-7">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sage-100 flex items-center justify-center text-sage-600 text-sm">⚙️</div>
          <h2 className="text-[0.95rem] font-bold text-gray-900">Input Parameters</h2>
        </div>
        <span className="text-[0.68rem] font-semibold px-2.5 py-1 rounded-full bg-sage-100 text-sage-700">Step 1</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Location */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">📍 Location</label>
          <input
            type="text"
            value={location}
            onChange={e => setLocation(e.target.value)}
            placeholder="e.g. Maharashtra, Punjab..."
            className="px-3.5 py-2.5 bg-beige-100 border-2 border-transparent rounded-xl text-sm text-gray-900 outline-none focus:border-sage-400 focus:ring-2 focus:ring-sage-200 transition-all"
          />
        </div>

        {/* Soil Type */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">🧱 Soil Type</label>
          <select
            value={soil}
            onChange={e => setSoil(e.target.value)}
            className="px-3.5 py-2.5 bg-beige-100 border-2 border-transparent rounded-xl text-sm text-gray-900 outline-none focus:border-sage-400 focus:ring-2 focus:ring-sage-200 transition-all appearance-none cursor-pointer"
          >
            {SOIL_TYPES.map(s => (
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
        </div>

        {/* Water */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">💧 Water Availability</label>
          <select
            value={water}
            onChange={e => setWater(e.target.value)}
            className="px-3.5 py-2.5 bg-beige-100 border-2 border-transparent rounded-xl text-sm text-gray-900 outline-none focus:border-sage-400 focus:ring-2 focus:ring-sage-200 transition-all appearance-none cursor-pointer"
          >
            {WATER_LEVELS.map(w => (
              <option key={w} value={w}>{w.charAt(0).toUpperCase() + w.slice(1)}</option>
            ))}
          </select>
        </div>

        {/* Season */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">📅 Season</label>
          <select
            value={season}
            onChange={e => setSeason(e.target.value)}
            className="px-3.5 py-2.5 bg-beige-100 border-2 border-transparent rounded-xl text-sm text-gray-900 outline-none focus:border-sage-400 focus:ring-2 focus:ring-sage-200 transition-all appearance-none cursor-pointer"
          >
            {SEASONS.map(s => (
              <option key={s} value={s}>{s === 'kharif' ? 'Kharif (Monsoon)' : 'Rabi (Winter)'}</option>
            ))}
          </select>
        </div>

        {/* Nutrient Deficiency */}
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">🔬 Target Nutrient Deficiency</label>
          <div className="flex flex-wrap gap-3">
            {NUTRIENTS.map(n => (
              <button
                key={n.key}
                type="button"
                onClick={() => toggleNutrient(n.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all cursor-pointer select-none
                  ${nutrients.includes(n.key)
                    ? 'bg-sage-100 border-sage-400 text-sage-700'
                    : 'bg-beige-100 border-transparent text-gray-600 hover:bg-beige-200'
                  }`}
              >
                <span>{n.icon}</span> {n.label}
              </button>
            ))}
          </div>
          {nutrients.length === 0 && (
            <p className="text-xs text-red-400 mt-1">Select at least one nutrient</p>
          )}
        </div>

        {/* Submit */}
        <div className="md:col-span-2 mt-1">
          <button
            type="submit"
            disabled={isLoading || nutrients.length === 0}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-sage-600 to-sage-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-sage-500/25 hover:shadow-xl hover:shadow-sage-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Analyzing...
              </>
            ) : (
              <>🧠 Generate Recommendation</>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
