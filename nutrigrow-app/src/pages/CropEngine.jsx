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
    }, 1200);
  }

  return (
    <div>
      <div className="mb-6 animate-fade-up">
        <h1 className="text-2xl font-extrabold text-gray-900">Crop Engine</h1>
        <p className="text-sm text-gray-500 mt-1">
          Enter your field conditions. The engine scores {CROPS.length} crops against your inputs
          and returns the best 3 matches with yield predictions.
        </p>
      </div>

      <InputForm onSubmit={handleSubmit} isLoading={isLoading} />

      {isLoading && (
        <div className="flex flex-col items-center py-12 animate-fade-up">
          <div className="w-8 h-8 border-3 border-beige-300 border-t-sage-500 rounded-full animate-spin mb-3" />
          <p className="text-sm text-gray-500 font-medium">Scoring crops against your inputs...</p>
        </div>
      )}

      {results && <ResultsPanel results={results} />}
    </div>
  );
}
