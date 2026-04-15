import { nutrientLabel } from '../utils/mlModel';

export default function RecommendationCard({ crop, index }) {
  return (
    <div className="bg-white rounded-xl border border-beige-200 p-5 animate-fade-up"
      style={{ animationDelay: `${index * 100}ms` }}>
      {/* Rank */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-base font-extrabold text-gray-900">{crop.name}</h3>
          <div className="text-xs text-gray-500 mt-0.5">Score: {crop.score} / 12</div>
        </div>
        <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${
          crop.rank === 1 ? 'bg-sage-700 text-white' : 'bg-beige-100 text-gray-600'
        }`}>
          {crop.rank}
        </span>
      </div>

      {/* Scoring breakdown — the "why" */}
      <div className="mb-3 p-3 rounded-lg bg-beige-50 border border-beige-200">
        <div className="text-[0.6rem] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Why this was recommended</div>
        {crop.reasons.length > 0 ? (
          <div className="flex flex-col gap-1">
            {crop.reasons.map((r, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <span className="text-gray-600">{r.text}</span>
                <span className="font-bold text-sage-700">+{r.points}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-xs text-gray-400">No direct matches for your inputs</div>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="text-[0.65rem] font-medium px-2 py-0.5 rounded bg-sage-50 text-sage-700 border border-sage-200">
          {nutrientLabel(crop.nutrient)}
        </span>
        <span className={`text-[0.65rem] font-medium px-2 py-0.5 rounded border ${
          crop.demand === 'High' ? 'bg-sage-50 text-sage-700 border-sage-200' : 'bg-beige-50 text-earth-500 border-beige-200'
        }`}>
          {crop.demand} demand
        </span>
        <span className="text-[0.65rem] font-medium px-2 py-0.5 rounded bg-beige-50 text-gray-600 border border-beige-200">
          {crop.season === 'kharif' ? 'Kharif' : 'Rabi'}
        </span>
      </div>

      {/* Yield */}
      <div className="flex items-baseline gap-2 p-3 rounded-lg bg-beige-50 border border-beige-200">
        <span className="text-lg font-extrabold text-sage-700">{crop.yield}</span>
        <span className="text-[0.7rem] text-gray-400">tonnes/hectare (predicted)</span>
      </div>
    </div>
  );
}
