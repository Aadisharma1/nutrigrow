import { useState } from 'react';
import InputForm from '../components/InputForm';
import ResultsPanel from '../components/ResultsPanel';
import { getRecommendations, CROPS } from '../utils/mlModel';

export default function CropEngine() {
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  function handleSubmit(input) {
    setIsLoading(true);
    setResults(null);

    setTimeout(() => {
      const res = getRecommendations(input);
      setResults(res);
      setIsLoading(false);
    }, 1500);
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-7 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">Crop Engine</h1>
          <p className="text-sm text-gray-400 mt-1">AI-powered recommendation via targeted ML scoring</p>
        </div>
        <div className="flex gap-2">
          <span className="text-[0.68rem] font-semibold px-3 py-1.5 rounded-full bg-sage-100 text-sage-700 flex items-center gap-1.5">
            🟢 Model Active
          </span>
          <span className="text-[0.68rem] font-semibold px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 flex items-center gap-1.5">
            📦 {CROPS.length} Crops Loaded
          </span>
        </div>
      </div>

      <InputForm onSubmit={handleSubmit} isLoading={isLoading} />

      {/* Loading */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
          <div className="w-12 h-12 border-4 border-sage-200 border-t-sage-500 rounded-full animate-spin mb-4" />
          <p className="text-sm font-semibold text-gray-500">Analyzing soil data...</p>
          <p className="text-xs text-gray-400 mt-1">Running ML scoring model</p>
        </div>
      )}

      {results && <ResultsPanel results={results} />}
    </div>
  );
}
