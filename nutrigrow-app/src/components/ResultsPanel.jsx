import RecommendationCard from './RecommendationCard';
import Charts from './Charts';

export default function ResultsPanel({ results }) {
  if (!results) return null;

  const { top, all } = results;

  return (
    <div className="animate-fade-in">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-7">
        <StatMini value={all.length} label="Crops Analyzed" change="Full database" />
        <StatMini value={top[0]?.score || 0} label="Top Match Score" change="High confidence" />
        <StatMini value={top[0]?.yield || 0} label="Est. Yield (t/ha)" change="Best pick" />
        <StatMini value={top[0]?.demand || '—'} label="Market Demand" change="Current season" />
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
          🌱 Top 3 Recommendations
        </h2>
        <span className="text-[0.68rem] font-semibold px-2.5 py-1 rounded-full bg-sage-100 text-sage-700">
          Scored & Ranked
        </span>
      </div>

      {/* Crop Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
        {top.map((crop, i) => (
          <RecommendationCard key={crop.name} crop={crop} index={i} />
        ))}
      </div>

      {/* Charts */}
      <div className="flex items-center gap-2 mb-5">
        <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
          📊 Analytics & Insights
        </h2>
      </div>
      <Charts results={results} />
    </div>
  );
}

function StatMini({ value, label, change }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <div className="text-2xl font-extrabold text-sage-700 leading-none">{value}</div>
      <div className="text-[0.7rem] text-gray-400 mt-1 font-medium">{label}</div>
      <div className="text-[0.65rem] text-sage-600 font-semibold mt-1.5 flex items-center gap-1">
        <span>↑</span> {change}
      </div>
    </div>
  );
}
