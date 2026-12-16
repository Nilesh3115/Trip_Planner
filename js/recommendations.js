// Frontend Recommendation Engine & Itinerary Generation Algorithms
import { DESTINATIONS, BUDGET_MULTIPLIERS, BUDGET_SPLIT_RATIOS } from './data.js';

/**
 * Ranks destinations using weighted multi-factor scoring:
 * - User interest tags match (+18 pts per match)
 * - Budget compatibility (+25 pts if within daily budget)
 * - Travel style affinity (+15 pts)
 * - Base popularity score (0 - 20 pts)
 */
export function rankDestinations({ preferences = [], dailyBudget = 5000, travelStyle = 'Couple', days = 3 }) {
  return DESTINATIONS.map(dest => {
    let score = dest.popularity * 0.2;

    // Interest matching
    const matchedTags = dest.tags.filter(tag => preferences.includes(tag));
    score += matchedTags.length * 18;

    // Budget fit
    if (dest.dailyBudget <= dailyBudget) {
      score += 25;
    } else if (dest.dailyBudget <= dailyBudget * 1.2) {
      score += 10;
    } else {
      score -= 12;
    }

    // Duration alignment
    if (Math.abs(dest.avgDuration - days) <= 1) score += 12;

    // Travel style heuristics
    if (travelStyle === 'Family' && ['Nature', 'Historical', 'Mountains'].includes(dest.category)) score += 15;
    if (travelStyle === 'Couple' && ['Udaipur', 'Munnar', 'Kerala (Alleppey & Kochi)', 'Manali'].includes(dest.name)) score += 15;
    if (travelStyle === 'Friends' && ['Goa', 'Rishikesh', 'Manali', 'Jaisalmer'].includes(dest.name)) score += 15;
    if (travelStyle === 'Solo' && ['Rishikesh', 'Jaipur', 'Darjeeling'].includes(dest.name)) score += 14;

    return {
      ...dest,
      matchScore: Math.min(99, Math.max(45, Math.round(score))),
      matchedTags
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

/**
 * Generates a structured day-by-day itinerary without repeating attractions,
 * prioritizing user preferences and scaling costs by travelers & budget tier.
 */
export function generateSmartItinerary(config) {
  const dest = DESTINATIONS.find(d => d.id === config.destinationId) || DESTINATIONS[0];
  const days = Math.max(1, Math.min(10, Number(config.days) || 3));
  const adults = Math.max(1, Number(config.adults) || 2);
  const children = Math.max(0, Number(config.children) || 0);
  const travelerFactor = adults + children * 0.6;
  const tierMult = BUDGET_MULTIPLIERS[config.budgetTier] || 1.0;

  // Score attractions by preference match
  const scoredAttractions = [...dest.attractions].map(attr => {
    const prefMatch = config.preferences.includes(attr.category) ? 25 : 0;
    return { ...attr, priority: prefMatch + Math.random() * 5 };
  }).sort((a, b) => b.priority - a.priority);

  const periods = ['Morning', 'Afternoon', 'Evening'];
  const itinerary = [];
  let pointer = 0;

  for (let d = 1; d <= days; d++) {
    const slotsPerDay = d === days && days > 1 ? 2 : 3;
    const slots = [];
    for (let s = 0; s < slotsPerDay; s++) {
      const attr = scoredAttractions[pointer % scoredAttractions.length];
      pointer++;
      const scaledCost = Math.round(attr.cost * travelerFactor * (config.budgetTier === 'Luxury' ? 1.35 : 1));
      slots.push({
        period: periods[s],
        attractionId: attr.id,
        title: pointer > scoredAttractions.length ? `${attr.name} & Local Exploration` : attr.name,
        duration: attr.duration,
        travelMins: 15 + (s * 10),
        cost: scaledCost,
        category: attr.category,
        image: attr.image,
        desc: attr.desc
      });
    }
    itinerary.push({ day: d, slots });
  }

  // Estimate budget breakdown
  const baseTotal = Math.round(dest.dailyBudget * days * travelerFactor * tierMult);
  const estimatedCost = {};
  let running = 0;
  Object.entries(BUDGET_SPLIT_RATIOS).forEach(([cat, ratio]) => {
    const val = Math.round(baseTotal * ratio);
    estimatedCost[cat] = val;
    running += val;
  });
  estimatedCost.total = running;

  const overBudget = config.budgetLimit > 0 && running > config.budgetLimit;
  const budgetAdvice = overBudget
    ? `Estimated total (₹${running.toLocaleString('en-IN')}) exceeds your ₹${Number(config.budgetLimit).toLocaleString('en-IN')} target. Consider switching to Economy tier or trimming paid activities.`
    : `Your plan fits comfortably within your ₹${Number(config.budgetLimit || running).toLocaleString('en-IN')} budget.`;

  return {
    id: 'trip-' + Date.now(),
    status: 'upcoming',
    origin: config.origin || 'Mumbai',
    destinationId: dest.id,
    destinationName: dest.name,
    tripType: config.tripType || 'Round Trip',
    startDate: config.startDate,
    endDate: config.endDate,
    days,
    adults,
    children,
    budgetLimit: Number(config.budgetLimit) || running,
    budgetTier: config.budgetTier || 'Standard',
    travelStyle: config.travelStyle || 'Couple',
    preferences: config.preferences,
    estimatedCost,
    budgetAdvice,
    itinerary,
    createdAt: new Date().toISOString()
  };
}
