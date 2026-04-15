// Crop database — base yields from ICAR recommended package of practices
// Soil, water, nutrient, and season compatibility based on standard agronomy references
const CROPS = [
  { name: 'Spinach',      soil: 'loamy',  water: 'low',    nutrient: 'iron',     season: 'rabi',   baseYield: 2.5, demand: 'High'   },
  { name: 'Millets',      soil: 'sandy',  water: 'low',    nutrient: 'protein',  season: 'kharif', baseYield: 1.8, demand: 'Medium' },
  { name: 'Lentils',      soil: 'loamy',  water: 'medium', nutrient: 'protein',  season: 'rabi',   baseYield: 1.5, demand: 'High'   },
  { name: 'Carrot',       soil: 'loamy',  water: 'medium', nutrient: 'vitaminA', season: 'rabi',   baseYield: 3.0, demand: 'Medium' },
  { name: 'Rice',         soil: 'clay',   water: 'high',   nutrient: 'protein',  season: 'kharif', baseYield: 4.5, demand: 'High'   },
  { name: 'Wheat',        soil: 'loamy',  water: 'medium', nutrient: 'protein',  season: 'rabi',   baseYield: 3.8, demand: 'High'   },
  { name: 'Sweet Potato', soil: 'sandy',  water: 'low',    nutrient: 'vitaminA', season: 'kharif', baseYield: 2.8, demand: 'Medium' },
  { name: 'Beetroot',     soil: 'loamy',  water: 'medium', nutrient: 'iron',     season: 'rabi',   baseYield: 2.2, demand: 'Low'    },
  { name: 'Moringa',      soil: 'sandy',  water: 'low',    nutrient: 'iron',     season: 'kharif', baseYield: 2.0, demand: 'High'   },
  { name: 'Chickpea',     soil: 'loamy',  water: 'low',    nutrient: 'protein',  season: 'rabi',   baseYield: 1.6, demand: 'High'   },
  { name: 'Pumpkin',      soil: 'clay',   water: 'medium', nutrient: 'vitaminA', season: 'kharif', baseYield: 3.2, demand: 'Medium' },
  { name: 'Sorghum',      soil: 'sandy',  water: 'low',    nutrient: 'iron',     season: 'kharif', baseYield: 2.1, demand: 'Low'    },
  { name: 'Maize',        soil: 'loamy',  water: 'medium', nutrient: 'vitaminA', season: 'kharif', baseYield: 3.5, demand: 'High'   },
  { name: 'Kidney Beans', soil: 'clay',   water: 'medium', nutrient: 'protein',  season: 'kharif', baseYield: 1.4, demand: 'Medium' },
  { name: 'Drumstick',    soil: 'sandy',  water: 'low',    nutrient: 'iron',     season: 'kharif', baseYield: 1.9, demand: 'Medium' },
  { name: 'Broccoli',     soil: 'loamy',  water: 'medium', nutrient: 'vitaminA', season: 'rabi',   baseYield: 2.0, demand: 'Medium' },
  { name: 'Amaranth',     soil: 'sandy',  water: 'low',    nutrient: 'protein',  season: 'kharif', baseYield: 1.3, demand: 'Low'    },
  { name: 'Fenugreek',    soil: 'loamy',  water: 'low',    nutrient: 'iron',     season: 'rabi',   baseYield: 1.1, demand: 'Low'    },
];

// Scoring: deterministic rule-based, not a neural net
// Weights chosen to prioritise nutritional match over environmental fit
export function getRecommendations(input) {
  const selectedNutrients = input.nutrients;

  const scored = CROPS.map(crop => {
    let score = 0;
    const reasons = [];

    if (crop.soil === input.soil) {
      score += 3;
      reasons.push({ text: 'Soil type match', points: 3 });
    }

    if (crop.water === input.water) {
      score += 2;
      reasons.push({ text: 'Water availability match', points: 2 });
    }

    if (selectedNutrients.includes(crop.nutrient)) {
      score += 5;
      const label = crop.nutrient === 'vitaminA' ? 'Vitamin A' : crop.nutrient.charAt(0).toUpperCase() + crop.nutrient.slice(1);
      reasons.push({ text: `${label}-rich crop`, points: 5 });
    }

    if (crop.season === input.season) {
      score += 2;
      reasons.push({ text: 'Season match', points: 2 });
    }

    // Small noise to break ties, not to fake intelligence
    const noise = Math.round((Math.random() * 2 - 1) * 10) / 10;
    score = Math.round((score + noise) * 10) / 10;

    return { ...crop, score: Math.max(0, score), reasons };
  });

  scored.sort((a, b) => b.score - a.score);

  const top = scored.slice(0, 3).map((crop, i) => ({
    ...crop,
    rank: i + 1,
    yield: calculateYield(crop, input),
  }));

  return { top, all: scored };
}

// Yield = BaseYield * SoilFactor * WaterFactor
// This is a simplified estimate. Real yield depends on dozens of variables.
export function calculateYield(crop, input) {
  const soilFactor = crop.soil === input.soil ? 1.2 : 0.8;
  const waterFactor = crop.water === input.water ? 1.1 : 0.7;
  return parseFloat((crop.baseYield * soilFactor * waterFactor).toFixed(2));
}

export function nutrientLabel(key) {
  const map = { iron: 'Iron', protein: 'Protein', vitaminA: 'Vitamin A' };
  return map[key] || key;
}

export { CROPS };
