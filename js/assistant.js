// Modular Rule-Driven AI Travel Assistant (Ready for Future LLM API Swap)
import { DESTINATIONS } from './data.js';
import { getActiveTrip, saveTrip } from './storage.js';
import { formatINR } from './utils.js';

const QUICK_PROMPTS = [
  'Suggest budget-friendly destinations',
  'What can I visit in Udaipur?',
  'Make my trip cheaper',
  'Suggest family-friendly places',
  'What should I pack?'
];

/**
 * Modular response engine: evaluates active trip & destination dataset.
 * Can be replaced with an async fetch() call to an external LLM endpoint later.
 */
export async function generateAssistantReply(userText) {
  const q = userText.toLowerCase();
  const activeTrip = getActiveTrip();

  // 1. Specific destination lookup
  const matchedDest = DESTINATIONS.find(d => q.includes(d.name.toLowerCase().split(' ')[0]));
  if (matchedDest) {
    const topSpots = matchedDest.attractions.map(a => `• ${a.name} (${a.duration} hrs, ~${formatINR(a.cost)})`).join('\n');
    return `Here are top highlights for **${matchedDest.name}** (${matchedDest.location}):\n${topSpots}\n\nBest season: ${matchedDest.season}. Avg daily budget: ~${formatINR(matchedDest.dailyBudget)}/person.`;
  }

  // 2. Budget-friendly destinations
  if (q.includes('budget') || q.includes('cheap')) {
    if (q.includes('make my trip cheaper') && activeTrip) {
      activeTrip.budgetTier = 'Economy';
      activeTrip.estimatedCost.total = Math.round(activeTrip.estimatedCost.total * 0.82);
      saveTrip(activeTrip);
      return `I switched your active **${activeTrip.destinationName}** trip to **Economy** tier, lowering your estimated total to **${formatINR(activeTrip.estimatedCost.total)}**. You can also replace paid tours with free heritage walks or sunset viewpoints.`;
    }
    const affordable = [...DESTINATIONS].sort((a, b) => a.dailyBudget - b.dailyBudget).slice(0, 4);
    return `Top budget-friendly destinations in our dataset:\n` +
      affordable.map(d => `• **${d.name}** (~${formatINR(d.dailyBudget)}/day) — ${d.category}`).join('\n');
  }

  // 3. Family-friendly suggestions
  if (q.includes('family') || q.includes('kids')) {
    const familySpots = DESTINATIONS.filter(d => ['Nature', 'Historical', 'Mountains'].includes(d.category)).slice(0, 4);
    return `Great family-friendly destinations with relaxed pacing:\n` +
      familySpots.map(d => `• **${d.name}** (${d.location}) — ${d.avgDuration} days ideal`).join('\n');
  }

  // 4. Packing advice
  if (q.includes('pack')) {
    const dest = activeTrip ? DESTINATIONS.find(d => d.id === activeTrip.destinationId) : null;
    if (dest && dest.category === 'Mountains') {
      return `For **${dest.name}**, pack layered thermals, a windproof fleece jacket, sturdy grip walking shoes, sunscreen, lip balm, and a compact daypack.`;
    }
    return `Smart packing checklist: breathable cotton outfits, comfortable walking sneakers, reusable water bottle, power bank, sunglasses, basic first-aid meds, and digital ID copies.`;
  }

  // 5. Modify itinerary help
  if (q.includes('modify') || q.includes('itinerary') || q.includes('expensive')) {
    if (activeTrip) {
      return `Your active trip is **${activeTrip.destinationName} (${activeTrip.days} days)**. Open the **Itinerary** tab to reorder activities, adjust visit durations, remove pricey stops, or click "Regenerate" for a fresh schedule.`;
    }
    return `You don't have an active trip yet—head over to **Plan Trip** to generate one!`;
  }

  return `I'm TravelMind's rule-based travel assistant. Ask me about specific destinations (like Udaipur, Manali, Goa, or Munnar), budget-friendly spots, family trips, packing checklists, or trimming costs on your active trip!`;
}

export function initAssistantPage() {
  const messagesEl = document.getElementById('chat-messages');
  const promptsEl = document.getElementById('chat-prompts');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  if (!messagesEl) return;

  function appendMessage(text, sender = 'bot') {
    const div = document.createElement('div');
    div.className = `msg-bubble ${sender === 'user' ? 'msg-user' : 'msg-bot'}`;
    div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  appendMessage('Hi! I am your TravelMind Assistant (rule-driven travel advisor). How can I help shape your journey today?');

  if (promptsEl) {
    promptsEl.innerHTML = QUICK_PROMPTS.map(p => `<button type="button" class="chip" style="white-space:nowrap;">${p}</button>`).join('');
    promptsEl.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => handleSend(btn.textContent));
    });
  }

  async function handleSend(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMessage(clean, 'user');
    if (input) input.value = '';
    const reply = await generateAssistantReply(clean);
    setTimeout(() => appendMessage(reply, 'bot'), 240);
  }

  form?.addEventListener('submit', e => {
    e.preventDefault();
    if (input) handleSend(input.value);
  });
}
