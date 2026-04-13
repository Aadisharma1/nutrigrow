import { useState } from 'react';

function Toggle({ active, onClick }) {
  return (
    <button onClick={onClick}
      className={`w-12 h-6 rounded-full p-0.5 cursor-pointer transition-all duration-300 focus:outline-none border-0 ${active ? 'bg-sage-500' : 'bg-gray-200'}`}>
      <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${active ? 'translate-x-6' : 'translate-x-0'}`}></div>
    </button>
  );
}

export default function Settings() {
  const [metric, setMetric]       = useState(true);
  const [autoSync, setAutoSync]   = useState(true);
  const [alerts, setAlerts]       = useState(false);
  const [darkMode, setDarkMode]   = useState(false);
  const [model, setModel]         = useState('v2-fast');
  const [season, setSeason]       = useState('rabi');
  const [saved, setSaved]         = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const Section = ({ title, children }) => (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <h3 className="text-sm font-bold text-gray-900">{title}</h3>
        <div className="flex-1 h-px bg-beige-200"></div>
      </div>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );

  const ToggleRow = ({ label, sub, active, toggle }) => (
    <div className="flex items-center justify-between p-4 rounded-xl border border-beige-200/60 bg-beige-50/40 hover:bg-beige-100/50 transition-colors">
      <div>
        <div className="text-sm font-semibold text-gray-800">{label}</div>
        <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
      </div>
      <Toggle active={active} onClick={toggle} />
    </div>
  );

  return (
    <div>
      <div className="mb-8 animate-fade-up delay-0">
        <p className="text-xs font-bold tracking-widest uppercase text-sage-500 mb-1">Configuration</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          System <span className="gradient-text">Settings</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1.5">Configure engine preferences, data syncing, and display options</p>
      </div>

      <div className="max-w-2xl flex flex-col gap-6">

        {/* ML Model */}
        <div className="bg-white rounded-2xl shadow-sm border border-beige-200/60 p-6 animate-fade-up delay-100">
          <Section title="ML Analysis Engine">
            {[
              { value:'v2-fast', label:'NutriGrow-v2 Fast', sub:'Low-latency heuristic scoring · Recommended' },
              { value:'v3-deep', label:'NutriGrow-v3 Deep', sub:'Full neural-net embedding · Requires GPU backend' },
            ].map(m => (
              <label key={m.value} className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200
                ${model===m.value ? 'border-sage-400 bg-sage-50' : 'border-beige-200/60 bg-beige-50/40 hover:bg-beige-100/50'}`}>
                <div>
                  <div className={`text-sm font-bold ${model===m.value ? 'text-sage-800' : 'text-gray-700'}`}>{m.label}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{m.sub}</div>
                </div>
                <input type="radio" name="model" value={m.value} checked={model===m.value}
                  onChange={() => setModel(m.value)} className="accent-sage-500 w-4 h-4" />
              </label>
            ))}
          </Section>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-2xl shadow-sm border border-beige-200/60 p-6 animate-fade-up delay-200">
          <Section title="Display Preferences">
            <ToggleRow label="Metric System" sub="Show yield in tons/hectare (default: lbs/acre)" active={metric} toggle={() => setMetric(!metric)} />
            <ToggleRow label="Dark Mode" sub="Use dark colour scheme across the dashboard" active={darkMode} toggle={() => setDarkMode(!darkMode)} />
          </Section>
        </div>

        {/* Data Sync */}
        <div className="bg-white rounded-2xl shadow-sm border border-beige-200/60 p-6 animate-fade-up delay-300">
          <Section title="Data & Sync">
            <ToggleRow label="Auto-Sync Telemetry" sub="Pull latest IoT soil sensor data every 15 min" active={autoSync} toggle={() => setAutoSync(!autoSync)} />
            <ToggleRow label="Critical Decline Alerts" sub="Notify dashboard when water index drops below 25%" active={alerts} toggle={() => setAlerts(!alerts)} />

            <div className="flex items-center justify-between p-4 rounded-xl border border-beige-200/60 bg-beige-50/40">
              <div>
                <div className="text-sm font-semibold text-gray-800">Default Season</div>
                <div className="text-xs text-gray-400 mt-0.5">Pre-fill the Crop Engine with this season</div>
              </div>
              <select value={season} onChange={e => setSeason(e.target.value)}
                className="text-sm font-semibold bg-white border border-beige-200 text-gray-700 rounded-lg px-3 py-2 outline-none focus:border-sage-400 cursor-pointer appearance-none">
                <option value="rabi">Rabi (Winter)</option>
                <option value="kharif">Kharif (Monsoon)</option>
              </select>
            </div>
          </Section>
        </div>

        {/* Save button */}
        <div className="flex justify-end animate-fade-up delay-400">
          <button onClick={handleSave}
            className={`px-8 py-3 rounded-xl text-sm font-bold text-white transition-all duration-300 shadow-md ${
              saved
                ? 'bg-sage-500 shadow-sage-200'
                : 'bg-gradient-to-r from-sage-600 to-sage-500 hover:shadow-lg hover:-translate-y-0.5'
            } cursor-pointer`}>
            {saved ? '✅ Saved!' : 'Save Changes'}
          </button>
        </div>

      </div>
    </div>
  );
}
