// ── Crop Database ──
const CROPS = [
  { name: 'Spinach',   emoji: '🥬', soil: 'loamy',  water: 'low',    nutrient: 'iron',     season: 'rabi',   baseYield: 2.5, demand: 'High'   },
  { name: 'Millets',   emoji: '🌾', soil: 'sandy',  water: 'low',    nutrient: 'protein',  season: 'kharif', baseYield: 1.8, demand: 'Medium' },
  { name: 'Lentils',   emoji: '🫘', soil: 'loamy',  water: 'medium', nutrient: 'protein',  season: 'rabi',   baseYield: 1.5, demand: 'High'   },
  { name: 'Carrot',    emoji: '🥕', soil: 'loamy',  water: 'medium', nutrient: 'vitaminA', season: 'rabi',   baseYield: 3.0, demand: 'Medium' },
  { name: 'Rice',      emoji: '🍚', soil: 'clay',   water: 'high',   nutrient: 'protein',  season: 'kharif', baseYield: 4.5, demand: 'High'   },
  { name: 'Wheat',     emoji: '🌾', soil: 'loamy',  water: 'medium', nutrient: 'protein',  season: 'rabi',   baseYield: 3.8, demand: 'High'   },
  { name: 'Sweet Potato', emoji: '🍠', soil: 'sandy', water: 'low',  nutrient: 'vitaminA', season: 'kharif', baseYield: 2.8, demand: 'Medium' },
  { name: 'Beetroot',  emoji: '🟣', soil: 'loamy',  water: 'medium', nutrient: 'iron',     season: 'rabi',   baseYield: 2.2, demand: 'Low'    },
  { name: 'Moringa',   emoji: '🌿', soil: 'sandy',  water: 'low',    nutrient: 'iron',     season: 'kharif', baseYield: 2.0, demand: 'High'   },
  { name: 'Chickpea',  emoji: '🫛', soil: 'loamy',  water: 'low',    nutrient: 'protein',  season: 'rabi',   baseYield: 1.6, demand: 'High'   },
  { name: 'Pumpkin',   emoji: '🎃', soil: 'clay',   water: 'medium', nutrient: 'vitaminA', season: 'kharif', baseYield: 3.2, demand: 'Medium' },
  { name: 'Sorghum',   emoji: '🌱', soil: 'sandy',  water: 'low',    nutrient: 'iron',     season: 'kharif', baseYield: 2.1, demand: 'Low'    },
  { name: 'Maize',     emoji: '🌽', soil: 'loamy',  water: 'medium', nutrient: 'vitaminA', season: 'kharif', baseYield: 3.5, demand: 'High'   },
  { name: 'Kidney Beans', emoji: '🫘', soil: 'clay', water: 'medium', nutrient: 'protein', season: 'kharif', baseYield: 1.4, demand: 'Medium' },
  { name: 'Drumstick', emoji: '🥒', soil: 'sandy',  water: 'low',    nutrient: 'iron',     season: 'kharif', baseYield: 1.9, demand: 'Medium' },
  { name: 'Broccoli',  emoji: '🥦', soil: 'loamy',  water: 'medium', nutrient: 'vitaminA', season: 'rabi',   baseYield: 2.0, demand: 'Medium' },
  { name: 'Amaranth',  emoji: '🌿', soil: 'sandy',  water: 'low',    nutrient: 'protein',  season: 'kharif', baseYield: 1.3, demand: 'Low'    },
  { name: 'Fenugreek', emoji: '🌱', soil: 'loamy',  water: 'low',    nutrient: 'iron',     season: 'rabi',   baseYield: 1.1, demand: 'Low'    },
];

// ── Scoring Function ──
export function getRecommendations(input) {
  const selectedNutrients = input.nutrients; // array of strings

  const scored = CROPS.map(crop => {
    let score = 0;
    const reasons = [];

    // Soil match: +3
    if (crop.soil === input.soil) {
      score += 3;
      reasons.push({ text: 'Soil type match', points: 3, icon: 'layers' });
    }

    // Water match: +2
    if (crop.water === input.water) {
      score += 2;
      reasons.push({ text: 'Water availability match', points: 2, icon: 'water_drop' });
    }

    // Nutrient match: +5 per matching nutrient
    if (selectedNutrients.includes(crop.nutrient)) {
      score += 5;
      reasons.push({ text: `${crop.nutrient.charAt(0).toUpperCase() + crop.nutrient.slice(1)} rich`, points: 5, icon: 'science' });
    }

    // Season match: +2
    if (crop.season === input.season) {
      score += 2;
      reasons.push({ text: 'Season compatibility', points: 2, icon: 'calendar_month' });
    }

    // Add slight randomness for realism: +/- 1
    const noise = Math.round((Math.random() * 2 - 1) * 10) / 10;
    score += noise;
    score = Math.round(score * 10) / 10;

    return { ...crop, score: Math.max(0, score), reasons };
  });

  // Sort descending by score
  scored.sort((a, b) => b.score - a.score);

  // Calculate yield for top results
  const top = scored.slice(0, 3).map((crop, i) => ({
    ...crop,
    rank: i + 1,
    yield: calculateYield(crop, input),
  }));

  // Return top 3 + all scored for charts
  return { top, all: scored };
}

// ── Yield Prediction ──
export function calculateYield(crop, input) {
  const soilFactor = crop.soil === input.soil ? 1.2 : 0.8;
  const waterFactor = crop.water === input.water ? 1.1 : 0.7;
  return parseFloat((crop.baseYield * soilFactor * waterFactor).toFixed(2));
}

// ── Nutrient label helper ──
export function nutrientLabel(key) {
  const map = { iron: 'Iron', protein: 'Protein', vitaminA: 'Vitamin A' };
  return map[key] || key;
}

// ── Demand color helper ──
export function demandColor(demand) {
  if (demand === 'High') return 'text-sage-700 bg-sage-100';
  if (demand === 'Medium') return 'text-earth-500 bg-earth-100';
  return 'text-gray-500 bg-gray-100';
}

export { CROPS };
