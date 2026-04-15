import RecommendationCard from './RecommendationCard';
import Charts from './Charts';

export default function ResultsPanel({ results }) {
  if (!results) return null;
  const { top, all } = results;

  return (
    <div className="animate-fade-up">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatMini value={all.length} label="Crops scored" />
        <StatMini value={top[0]?.score || 0} label="Best score" />
        <StatMini value={`${top[0]?.yield || 0} t/ha`} label="Top predicted yield" />
        <StatMini value={top[0]?.demand || '—'} label="Market demand" />
      </div>

      {/* Cards */}
      <h2 className="text-sm font-bold text-gray-900 mb-3">Top 3 recommendations</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {top.map((crop, i) => <RecommendationCard key={crop.name} crop={crop} index={i} />)}
      </div>

      {/* Charts */}
      <h2 className="text-sm font-bold text-gray-900 mb-3">Score and yield comparison</h2>
      <Charts results={results} />
    </div>
  );
}

function StatMini({ value, label }) {
  return (
    <div className="bg-white rounded-xl border border-beige-200 p-4">
      <div className="text-lg font-extrabold text-gray-900">{value}</div>
      <div className="text-[0.7rem] text-gray-400 mt-0.5">{label}</div>
    </div>
  );
}
