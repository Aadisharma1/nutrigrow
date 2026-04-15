import { useState } from 'react';

function Toggle({ active, onClick }) {
  return (
    <button onClick={onClick}
      className={`w-11 h-6 rounded-full p-0.5 cursor-pointer transition-colors border-0 ${active ? 'bg-sage-500' : 'bg-gray-300'}`}>
      <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${active ? 'translate-x-5' : 'translate-x-0'}`}></div>
    </button>
  );
}

export default function Settings() {
  const [metric, setMetric] = useState(true);
  const [autoSync, setAutoSync] = useState(true);
  const [alerts, setAlerts] = useState(false);
  const [model, setModel] = useState('v2-fast');
  const [season, setSeason] = useState('rabi');
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <div className="mb-8 animate-fade-up">
        <h1 className="text-2xl font-extrabold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Configure how the recommendation engine behaves.</p>
      </div>

      <div className="max-w-2xl flex flex-col gap-5">
        {/* Model selection */}
        <div className="bg-white rounded-xl border border-beige-200 p-6 animate-fade-up delay-75">
          <h3 className="text-sm font-bold text-gray-900 mb-3">Scoring model</h3>
          <div className="flex flex-col gap-2">
            {[
              { value: 'v2-fast', label: 'Rule-based scoring (current)', sub: 'Deterministic. Nutrient +5, Soil +3, Water +2, Season +2. Fast, explainable.' },
              { value: 'v3-deep', label: 'Neural embedding model (planned)', sub: 'Would use trained embeddings from ICAR datasets. Not yet implemented.' },
            ].map(m => (
              <label key={m.value} className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer ${
                model === m.value ? 'border-sage-400 bg-sage-50' : 'border-beige-200 hover:bg-beige-50'
              }`}>
                <div>
                  <div className={`text-sm font-semibold ${model === m.value ? 'text-sage-800' : 'text-gray-700'}`}>{m.label}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{m.sub}</div>
                </div>
                <input type="radio" name="model" value={m.value} checked={model === m.value}
                  onChange={() => setModel(m.value)} className="accent-sage-500 w-4 h-4" />
              </label>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-xl border border-beige-200 p-6 animate-fade-up delay-100">
          <h3 className="text-sm font-bold text-gray-900 mb-3">Display</h3>
          <div className="flex flex-col gap-3">
            <ToggleRow label="Metric units" sub="Show yield in tonnes/hectare instead of lbs/acre" active={metric} toggle={() => setMetric(!metric)} />
          </div>
        </div>

        {/* Data */}
        <div className="bg-white rounded-xl border border-beige-200 p-6 animate-fade-up delay-150">
          <h3 className="text-sm font-bold text-gray-900 mb-3">Data and sync</h3>
          <div className="flex flex-col gap-3">
            <ToggleRow label="Auto-refresh soil data" sub="If connected to IoT sensors, pull new readings every 15 minutes" active={autoSync} toggle={() => setAutoSync(!autoSync)} />
            <ToggleRow label="Water crisis alerts" sub="Show a warning when groundwater extraction exceeds 90% of recharge" active={alerts} toggle={() => setAlerts(!alerts)} />

            <div className="flex items-center justify-between p-4 rounded-lg border border-beige-200">
              <div>
                <div className="text-sm font-semibold text-gray-800">Default season</div>
                <div className="text-xs text-gray-400 mt-0.5">Pre-fill the Crop Engine form with this season</div>
              </div>
              <select value={season} onChange={e => setSeason(e.target.value)}
                className="text-sm font-medium bg-beige-50 border border-beige-200 text-gray-700 rounded-lg px-3 py-2 outline-none cursor-pointer">
                <option value="rabi">Rabi (Winter)</option>
                <option value="kharif">Kharif (Monsoon)</option>
              </select>
            </div>
          </div>
        </div>

        {/* APIs section */}
        <div className="bg-white rounded-xl border border-beige-200 p-6 animate-fade-up delay-200">
          <h3 className="text-sm font-bold text-gray-900 mb-2">API integrations (not yet connected)</h3>
          <p className="text-xs text-gray-400 mb-3">These are the APIs that would make this a production system. None are required to run the prototype.</p>
          <div className="flex flex-col gap-2">
            {[
              { name: 'OpenWeatherMap', what: 'Real-time temperature, rainfall, humidity for crop planning', status: 'Not connected' },
              { name: 'Google Maps', what: 'Location visualization and district-level mapping', status: 'Not connected' },
              { name: 'India Soil Health Card', what: 'Real NPK/pH readings from government soil testing labs', status: 'Not connected' },
              { name: 'IMD Rainfall API', what: 'Historical and forecast rainfall data from India Met Dept', status: 'Not connected' },
            ].map(api => (
              <div key={api.name} className="flex items-center justify-between p-3 rounded-lg bg-beige-50 border border-beige-200">
                <div>
                  <div className="text-xs font-semibold text-gray-700">{api.name}</div>
                  <div className="text-[0.65rem] text-gray-400">{api.what}</div>
                </div>
                <span className="text-[0.6rem] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{api.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Save */}
        <div className="flex justify-end animate-fade-up delay-200">
          <button onClick={handleSave}
            className={`px-6 py-2.5 rounded-lg text-sm font-bold text-white transition-all cursor-pointer ${
              saved ? 'bg-sage-500' : 'bg-sage-700 hover:bg-sage-600'
            }`}>
            {saved ? 'Saved' : 'Save changes'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ label, sub, active, toggle }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-lg border border-beige-200">
      <div>
        <div className="text-sm font-semibold text-gray-800">{label}</div>
        <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
      </div>
      <Toggle active={active} onClick={toggle} />
    </div>
  );
}
