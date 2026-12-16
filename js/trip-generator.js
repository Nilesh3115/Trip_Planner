// Multi-Step AI Trip Generator Wizard
import { DESTINATIONS } from './data.js';
import { generateSmartItinerary, rankDestinations } from './recommendations.js';
import { getProfile, saveTrip } from './storage.js';
import { calcDaysBetween, formatINR, getParam, resolvePath, showToast } from './utils.js';

const PREF_OPTIONS = [
  'Adventure', 'Nature', 'Historical places', 'Photography',
  'Food', 'Shopping', 'Beaches', 'Religious places', 'Nightlife', 'Relaxation'
];

const STYLES = ['Solo', 'Couple', 'Family', 'Friends'];

export function initTripGenerator() {
  const container = document.getElementById('wizard-container');
  if (!container) return;

  const profile = getProfile();
  const preDest = getParam('dest') || 'udaipur';

  const state = {
    step: 1,
    origin: 'Mumbai',
    destinationId: preDest,
    tripType: 'Round Trip',
    startDate: '2026-12-20',
    endDate: '2026-12-22',
    days: 3,
    adults: 2,
    children: 0,
    budgetLimit: 25000,
    budgetTier: profile.budgetTier || 'Standard',
    preferences: ['Nature', 'Historical places', 'Photography', 'Food'],
    travelStyle: profile.travelStyle || 'Couple'
  };

  function render() {
    const bars = [1, 2, 3, 4, 5].map(n => `<div class="wizard-step-bar ${n <= state.step ? 'active' : ''}"></div>`).join('');

    let stepHtml = '';
    if (state.step === 1) {
      stepHtml = `
        <h2 style="margin-bottom:6px;">Step 1: Where are you heading?</h2>
        <p style="color:var(--muted);margin-bottom:18px;font-size:0.92rem;">Choose your starting point and target destination.</p>
        <div class="form-group">
          <label class="form-label" for="inp-origin">Starting City</label>
          <input id="inp-origin" class="form-control" type="text" value="${state.origin}" placeholder="e.g., Delhi, Mumbai, Bengaluru">
        </div>
        <div class="form-group">
          <label class="form-label" for="inp-dest">Destination</label>
          <select id="inp-dest" class="form-control">
            ${DESTINATIONS.map(d => `<option value="${d.id}" ${d.id === state.destinationId ? 'selected' : ''}>${d.name} (${d.location}) — ~${formatINR(d.dailyBudget)}/day</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Journey Type</label>
          <div class="chip-group">
            ${['Round Trip', 'One-Way'].map(t => `<button type="button" class="chip ${state.tripType === t ? 'active' : ''}" data-trip-type="${t}">${t}</button>`).join('')}
          </div>
        </div>
      `;
    } else if (state.step === 2) {
      stepHtml = `
        <h2 style="margin-bottom:6px;">Step 2: Dates & Travellers</h2>
        <p style="color:var(--muted);margin-bottom:18px;font-size:0.92rem;">We calibrate pacing and attraction density to your group.</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div class="form-group">
            <label class="form-label" for="inp-start">Start Date</label>
            <input id="inp-start" class="form-control" type="date" value="${state.startDate}">
          </div>
          <div class="form-group">
            <label class="form-label" for="inp-end">End Date</label>
            <input id="inp-end" class="form-control" type="date" value="${state.endDate}">
          </div>
        </div>
        <p class="tag" style="margin-bottom:14px;">Trip Duration: ${state.days} Day${state.days > 1 ? 's' : ''}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div class="form-group">
            <label class="form-label" for="inp-adults">Adults (12+ yrs)</label>
            <input id="inp-adults" class="form-control" type="number" min="1" max="15" value="${state.adults}">
          </div>
          <div class="form-group">
            <label class="form-label" for="inp-children">Children</label>
            <input id="inp-children" class="form-control" type="number" min="0" max="10" value="${state.children}">
          </div>
        </div>
      `;
    } else if (state.step === 3) {
      stepHtml = `
        <h2 style="margin-bottom:6px;">Step 3: Budget & Comfort Tier</h2>
        <p style="color:var(--muted);margin-bottom:18px;font-size:0.92rem;">Set a target budget so TravelMind optimizes stays and activities.</p>
        <div class="form-group">
          <label class="form-label" for="inp-budget">Total Trip Budget (INR ₹)</label>
          <input id="inp-budget" class="form-control" type="number" min="3000" step="1000" value="${state.budgetLimit}">
        </div>
        <div class="form-group">
          <label class="form-label">Experience Tier</label>
          <div class="chip-group">
            ${['Economy', 'Standard', 'Luxury'].map(tier => `<button type="button" class="chip ${state.budgetTier === tier ? 'active' : ''}" data-tier="${tier}">${tier}</button>`).join('')}
          </div>
        </div>
      `;
    } else if (state.step === 4) {
      stepHtml = `
        <h2 style="margin-bottom:6px;">Step 4: Travel Interests</h2>
        <p style="color:var(--muted);margin-bottom:18px;font-size:0.92rem;">Select everything you enjoy. Matching attractions rank higher.</p>
        <div class="chip-group">
          ${PREF_OPTIONS.map(pref => `<button type="button" class="chip ${state.preferences.includes(pref) ? 'active' : ''}" data-pref="${pref}">${pref}</button>`).join('')}
        </div>
      `;
    } else if (state.step === 5) {
      const ranked = rankDestinations({
        preferences: state.preferences,
        dailyBudget: Math.round(state.budgetLimit / Math.max(1, state.days * state.adults)),
        travelStyle: state.travelStyle,
        days: state.days
      }).slice(0, 3);

      stepHtml = `
        <h2 style="margin-bottom:6px;">Step 5: Travel Style & AI Match</h2>
        <p style="color:var(--muted);margin-bottom:16px;font-size:0.92rem;">Who is travelling on this trip?</p>
        <div class="chip-group" style="margin-bottom:20px;">
          ${STYLES.map(st => `<button type="button" class="chip ${state.travelStyle === st ? 'active' : ''}" data-style="${st}">${st}</button>`).join('')}
        </div>
        <div style="background:var(--bg);padding:14px;border-radius:var(--radius-md);border:1px solid var(--border);">
          <strong style="font-size:0.9rem;display:block;margin-bottom:8px;">Top AI-Recommended Matches for Your Profile:</strong>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${ranked.map(r => `
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.88rem;background:var(--surface);padding:8px 12px;border-radius:8px;">
                <span><strong>${r.name}</strong> (${r.matchScore}% match)</span>
                <button type="button" class="btn btn-secondary btn-sm" data-switch-dest="${r.id}">Select</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span class="tag">Step ${state.step} of 5</span>
          <span style="font-size:0.85rem;color:var(--muted);">${Math.round((state.step / 5) * 100)}% Complete</span>
        </div>
        <div class="wizard-progress">${bars}</div>
        ${stepHtml}
        <div class="wizard-nav">
          ${state.step > 1 ? `<button type="button" class="btn btn-outline" id="prev-step-btn">Back</button>` : `<span></span>`}
          ${state.step < 5
            ? `<button type="button" class="btn btn-primary" id="next-step-btn">Continue</button>`
            : `<button type="button" class="btn btn-primary" id="generate-trip-btn"><i data-lucide="sparkles"></i> Generate Trip</button>`
          }
        </div>
      </div>
    `;

    bindStepEvents();
    if (window.lucide) window.lucide.createIcons();
  }

  function bindStepEvents() {
    document.getElementById('inp-origin')?.addEventListener('input', e => state.origin = e.target.value);
    document.getElementById('inp-dest')?.addEventListener('change', e => state.destinationId = e.target.value);
    document.querySelectorAll('[data-trip-type]').forEach(b => b.addEventListener('click', () => { state.tripType = b.dataset.tripType; render(); }));

    document.getElementById('inp-start')?.addEventListener('change', e => {
      state.startDate = e.target.value;
      state.days = calcDaysBetween(state.startDate, state.endDate);
      render();
    });
    document.getElementById('inp-end')?.addEventListener('change', e => {
      state.endDate = e.target.value;
      state.days = calcDaysBetween(state.startDate, state.endDate);
      render();
    });
    document.getElementById('inp-adults')?.addEventListener('change', e => state.adults = Math.max(1, Number(e.target.value)));
    document.getElementById('inp-children')?.addEventListener('change', e => state.children = Math.max(0, Number(e.target.value)));

    document.getElementById('inp-budget')?.addEventListener('input', e => state.budgetLimit = Number(e.target.value));
    document.querySelectorAll('[data-tier]').forEach(b => b.addEventListener('click', () => { state.budgetTier = b.dataset.tier; render(); }));

    document.querySelectorAll('[data-pref]').forEach(b => b.addEventListener('click', () => {
      const p = b.dataset.pref;
      state.preferences = state.preferences.includes(p)
        ? state.preferences.filter(x => x !== p)
        : [...state.preferences, p];
      render();
    }));

    document.querySelectorAll('[data-style]').forEach(b => b.addEventListener('click', () => { state.travelStyle = b.dataset.style; render(); }));
    document.querySelectorAll('[data-switch-dest]').forEach(b => b.addEventListener('click', () => {
      state.destinationId = b.dataset.switchDest;
      showToast('Destination switched!');
      render();
    }));

    document.getElementById('prev-step-btn')?.addEventListener('click', () => { state.step--; render(); });
    document.getElementById('next-step-btn')?.addEventListener('click', () => {
      if (state.step === 1 && !state.origin.trim()) {
        showToast('Please enter a starting city.', 'danger');
        return;
      }
      if (state.step === 4 && state.preferences.length === 0) {
        showToast('Select at least one travel interest.', 'danger');
        return;
      }
      state.step++;
      render();
    });

    document.getElementById('generate-trip-btn')?.addEventListener('click', () => {
      container.innerHTML = `
        <div class="card ai-loader">
          <div class="spinner"></div>
          <h3>Crafting Your Personalized Itinerary...</h3>
          <p style="color:var(--muted);max-width:380px;">Scoring attractions, balancing travel times, and estimating expenses for ${state.days} days.</p>
        </div>
      `;
      setTimeout(() => {
        const newTrip = generateSmartItinerary(state);
        saveTrip(newTrip);
        window.location.href = resolvePath('itinerary.html');
      }, 950);
    });
  }

  render();
}
