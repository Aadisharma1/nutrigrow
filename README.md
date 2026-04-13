# 🌱 NutriGrow AI

> **Transforming Nutrition and Agriculture** — A dual-format project featuring an interactive pitch deck presentation and a full-stack React prototype dashboard.

---

## 📁 Project Structure

```
dtm/
├── index.html          ← Slide-based Pitch Deck
├── index.css           ← Presentation styles
├── app.js              ← Presentation navigation engine
├── prototype.html      ← Standalone vanilla prototype (bonus)
├── prototype.css
└── nutrigrow-app/      ← React Dashboard App
    ├── src/
    │   ├── pages/      ← All 8 dashboard pages
    │   ├── components/ ← Reusable UI components
    │   └── utils/
    │       └── mlModel.js ← Scoring & yield logic
    └── package.json
```

---

## 🎯 Part 1 — Pitch Deck (Slides)

A 12-slide, animated, keyboard-navigable presentation built in pure HTML/CSS/JS.

### ▶️ How to Run

**Option A — Open directly (simplest):**
```
Just double-click index.html
```

**Option B — Serve locally (recommended, avoids font issues):**
```bash
npx serve .
# Then open: http://localhost:3000
```

### 🎮 Navigation Controls

| Action | Key / Input |
|--------|------------|
| Next slide | `↓` `→` `Space` `PageDown` |
| Previous slide | `↑` `←` `PageUp` |
| First slide | `Home` |
| Last slide | `End` |
| Any slide | Click the dots on the right |
| Mobile | Swipe up / down |
| Desktop | Scroll wheel |

### 📸 Adding Team Photos (Slide 11)

Drop your photos into the `dtm/` folder named exactly:
- `aadi.jpg`
- `poojitha.jpg`
- `sasha.jpg`
- `shreyashree.jpg`

They'll appear automatically in the Team slide.

---

## 🚀 Part 2 — React Dashboard App

A full interactive SaaS prototype with simulated ML crop recommendations.

### ⚙️ Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node)

### ▶️ How to Run

```bash
# 1. Go into the app folder
cd nutrigrow-app

# 2. Install dependencies (only needed once)
npm install

# 3. Start the dev server
npm run dev

# 4. Open your browser at:
#    http://localhost:5173
```

### 📦 Pages

| Page | Description |
|------|-------------|
| Dashboard | KPI overview, yield forecast, activity feed |
| Crop Engine | **Interactive ML recommendation engine** |
| Analytics | Nutrient deficiency charts, model growth trends |
| Soil Database | Regional soil telemetry table (N/P/K, pH, organic %) |
| Water Index | Groundwater availability by region |
| Nutrient Map | Deficiency heatmap with corrective crop suggestions |
| History | Log of all past recommendation runs |
| Settings | Engine model selection, toggles, preferences |

### 🧠 How the ML Logic Works

In `src/utils/mlModel.js`, each crop is scored against user input:

| Match | Points |
|-------|--------|
| Nutrient deficiency | **+5** |
| Soil type | +3 |
| Water availability | +2 |
| Season | +2 |
| Randomness | ±1 |

Top 3 crops are returned with yield predictions:
```
Yield = BaseYield × SoilFactor × WaterFactor
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Presentation | HTML5, CSS3, Vanilla JS |
| Dashboard UI | React 18, Vite |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Fonts | Inter (Google Fonts) |

---

## 👥 Team

| Name | Role |
|------|------|
| Aadi Sharma | Chief Agronomist |
| Poojitha | AI Architect |
| Sasha Santosh | Systems Strategist |
| Shreyashree Roy | Creative Director |
