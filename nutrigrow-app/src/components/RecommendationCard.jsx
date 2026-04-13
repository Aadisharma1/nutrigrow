import { nutrientLabel, demandColor } from '../utils/mlModel';

export default function RecommendationCard({ crop, index }) {
  return (
    <div
      className="bg-white rounded-2xl shadow-md p-6 relative overflow-hidden hover:shadow-lg transition-all duration-300 animate-fade-in"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Rank Badge */}
      <div className={`absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold
        ${crop.rank === 1
          ? 'bg-gradient-to-br from-sage-500 to-sage-400 text-white'
          : 'bg-sage-100 text-sage-700'
        }`}>
        #{crop.rank}
      </div>

      {/* Icon + Name */}
      <div className="w-12 h-12 rounded-2xl bg-sage-100 flex items-center justify-center text-2xl mb-4">
        {crop.emoji}
      </div>
      <h3 className="text-lg font-extrabold text-gray-900 mb-1">{crop.name}</h3>
      <p className="text-xs font-semibold text-sage-600 mb-4">Score: {crop.score} / 12</p>

      {/* Explainability — Scoring Breakdown */}
      <div className="space-y-1.5 mb-4">
        {crop.reasons.map((r, i) => (
          <div key={i} className="flex items-center gap-2 text-xs text-gray-500">
            <span className="text-sage-500">✓</span>
            <span>{r.text}</span>
            <span className="ml-auto text-sage-600 font-bold">+{r.points}</span>
          </div>
        ))}
        {crop.reasons.length === 0 && (
          <div className="text-xs text-gray-400 italic">No direct matches</div>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded-full bg-sage-100 text-sage-700">
          {nutrientLabel(crop.nutrient)}
        </span>
        <span className={`text-[0.65rem] font-semibold px-2 py-0.5 rounded-full ${demandColor(crop.demand)}`}>
          {crop.demand} Demand
        </span>
        <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded-full bg-beige-200 text-gray-600">
          {crop.season === 'kharif' ? 'Kharif' : 'Rabi'}
        </span>
      </div>

      {/* Yield */}
      <div className="flex items-center gap-3 bg-beige-50 rounded-xl p-3">
        <span className="text-xl font-extrabold text-sage-700">{crop.yield}</span>
        <div className="text-[0.68rem] text-gray-400 leading-tight">
          tons/hectare<br/>estimated yield
        </div>
      </div>
    </div>
  );
}
