// Smart Itinerary Viewer, Interactive Editor, Map Integration & PDF Export
import { DESTINATIONS } from './data.js';
import { generateSmartItinerary } from './recommendations.js';
import { getActiveTrip, saveTrip } from './storage.js';
import { renderTripMap } from './map.js';
import { addDaysToDate, formatINR, resolvePath, showToast } from './utils.js';

export function initItineraryPage() {
  const root = document.getElementById('itinerary-root');
  if (!root) return;

  let trip = getActiveTrip();
  let selectedDayFilter = 'all';

  if (!trip) {
    root.innerHTML = `
      <div class="empty-state">
        <h2>No Active Itinerary Yet</h2>
        <p style="color:var(--muted);">Generate your first AI-powered trip plan in under 60 seconds.</p>
        <a href="${resolvePath('trip-generator.html')}" class="btn btn-primary">Create Smart Trip</a>
      </div>
    `;
    return;
  }

  function render() {
    const dest = DESTINATIONS.find(d => d.id === trip.destinationId) || DESTINATIONS[0];
    const totalActivityCost = trip.itinerary.reduce((sum, d) => sum + d.slots.reduce((s, x) => s + (Number(x.cost) || 0), 0), 0);

    root.innerHTML = `
      <div class="card" style="margin-bottom:20px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px;">
          <div>
            <span class="tag">${trip.travelStyle} • ${trip.budgetTier}</span>
            <h1 style="font-size:1.75rem;margin-top:8px;">${trip.destinationName} (${trip.days} Days)</h1>
            <p style="color:var(--muted);font-size:0.92rem;">From ${trip.origin} • ${trip.adults} Adult${trip.adults > 1 ? 's' : ''}${trip.children ? `, ${trip.children} Child` : ''}</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button class="btn btn-secondary btn-sm" id="regen-btn"><i data-lucide="refresh-cw"></i> Regenerate</button>
            <button class="btn btn-outline btn-sm" id="replace-dest-btn">Switch City</button>
            <button class="btn btn-primary btn-sm" id="export-pdf-btn"><i data-lucide="download"></i> PDF</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
          <div><span class="stat-label">Est. Total Budget</span><div style="font-weight:700;color:var(--primary);font-size:1.1rem;">${formatINR(trip.estimatedCost.total)}</div></div>
          <div><span class="stat-label">Activity Costs</span><div style="font-weight:700;font-size:1.1rem;">${formatINR(totalActivityCost)}</div></div>
          <div><span class="stat-label">Best Season</span><div style="font-weight:600;font-size:0.95rem;">${dest.season}</div></div>
        </div>
      </div>

      <div class="two-col-layout">
        <div>
          <div class="section-head">
            <h2>Day-by-Day Schedule</h2>
            <button class="btn btn-primary btn-sm" id="open-add-modal"><i data-lucide="plus"></i> Add Activity</button>
          </div>
          ${trip.itinerary.map((dayObj, dIdx) => `
            <section class="day-block">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <h3 style="font-size:1.15rem;">Day ${dayObj.day} — ${addDaysToDate(trip.startDate, dIdx)}</h3>
                <span class="tag">${dayObj.slots.length} stops</span>
              </div>
              ${dayObj.slots.map((slot, sIdx) => `
                <div class="slot-card">
                  <img class="slot-media" src="${slot.image || dest.images[0]}" alt="${slot.title}">
                  <div style="flex:1;">
                    <div class="slot-header">
                      <span class="tag">${slot.period}</span>
                      <span style="font-size:0.82rem;color:var(--muted);">Est. transit: ~${slot.travelMins}m</span>
                    </div>
                    <h4 style="font-size:1.05rem;margin:6px 0 4px;">${slot.title}</h4>
                    <p style="font-size:0.86rem;color:var(--muted);margin-bottom:8px;">${slot.desc}</p>
                    <div style="display:flex;gap:12px;font-size:0.84rem;font-weight:600;margin-bottom:8px;">
                      <span>Visit: ${slot.duration} hrs</span>
                      <span>Est. Cost: ${formatINR(slot.cost)}</span>
                    </div>
                    <div class="slot-controls">
                      <button class="btn btn-outline btn-sm" data-move-up="${dIdx}-${sIdx}" ${sIdx === 0 ? 'disabled' : ''}>↑ Up</button>
                      <button class="btn btn-outline btn-sm" data-move-down="${dIdx}-${sIdx}" ${sIdx === dayObj.slots.length - 1 ? 'disabled' : ''}>↓ Down</button>
                      <button class="btn btn-outline btn-sm" data-edit-dur="${dIdx}-${sIdx}">Edit Hrs</button>
                      <button class="btn btn-danger btn-sm" data-del-slot="${dIdx}-${sIdx}">Remove</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </section>
          `).join('')}
        </div>

        <aside>
          <div class="card" style="margin-bottom:16px;">
            <div class="section-head">
              <h3 style="font-size:1.1rem;">Interactive Route Map</h3>
            </div>
            <div class="tabs-bar" style="margin-bottom:10px;">
              <button class="tab-btn ${selectedDayFilter === 'all' ? 'active' : ''}" data-map-day="all">All Days</button>
              ${trip.itinerary.map(d => `<button class="tab-btn ${String(selectedDayFilter) === String(d.day) ? 'active' : ''}" data-map-day="${d.day}">Day ${d.day}</button>`).join('')}
            </div>
            <div id="trip-map" class="map-wrapper"></div>
            <p style="font-size:0.78rem;color:var(--muted);margin-top:8px;">* Route lines and travel durations are straight-line/heuristic estimates for planning purposes.</p>
          </div>
          <div class="card">
            <h3 style="font-size:1.08rem;margin-bottom:8px;">Next Steps</h3>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <a href="${resolvePath('budget.html')}" class="btn btn-primary btn-block">Manage Trip Budget</a>
              <a href="${resolvePath('assistant.html')}" class="btn btn-secondary btn-block">Ask AI Travel Assistant</a>
            </div>
          </div>
        </aside>
      </div>
    `;

    bindItineraryActions(dest);
    renderTripMap('trip-map', trip, selectedDayFilter);
    if (window.lucide) window.lucide.createIcons();
  }

  function bindItineraryActions(dest) {
    document.querySelectorAll('[data-map-day]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedDayFilter = btn.dataset.mapDay;
        render();
      });
    });

    document.querySelectorAll('[data-del-slot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [dIdx, sIdx] = btn.dataset.delSlot.split('-').map(Number);
        trip.itinerary[dIdx].slots.splice(sIdx, 1);
        saveTrip(trip);
        showToast('Activity removed');
        render();
      });
    });

    document.querySelectorAll('[data-move-up]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [dIdx, sIdx] = btn.dataset.moveUp.split('-').map(Number);
        if (sIdx > 0) {
          const arr = trip.itinerary[dIdx].slots;
          [arr[sIdx - 1], arr[sIdx]] = [arr[sIdx], arr[sIdx - 1]];
          saveTrip(trip);
          render();
        }
      });
    });

    document.querySelectorAll('[data-move-down]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [dIdx, sIdx] = btn.dataset.moveDown.split('-').map(Number);
        const arr = trip.itinerary[dIdx].slots;
        if (sIdx < arr.length - 1) {
          [arr[sIdx + 1], arr[sIdx]] = [arr[sIdx], arr[sIdx + 1]];
          saveTrip(trip);
          render();
        }
      });
    });

    document.querySelectorAll('[data-edit-dur]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [dIdx, sIdx] = btn.dataset.editDur.split('-').map(Number);
        const slot = trip.itinerary[dIdx].slots[sIdx];
        const nextHrs = prompt(`Update visit duration (hours) for ${slot.title}:`, slot.duration);
        if (nextHrs && !isNaN(Number(nextHrs))) {
          slot.duration = Math.max(0.5, Math.min(8, Number(nextHrs)));
          saveTrip(trip);
          showToast('Duration updated');
          render();
        }
      });
    });

    document.getElementById('regen-btn')?.addEventListener('click', () => {
      const updated = generateSmartItinerary(trip);
      updated.id = trip.id;
      trip = saveTrip(updated);
      showToast('Fresh itinerary suggestions generated!');
      render();
    });

    document.getElementById('replace-dest-btn')?.addEventListener('click', () => {
      openReplaceModal();
    });

    document.getElementById('open-add-modal')?.addEventListener('click', () => {
      openAddActivityModal(dest);
    });

    document.getElementById('export-pdf-btn')?.addEventListener('click', () => {
      exportTripPDF(trip);
    });
  }

  function openAddActivityModal(dest) {
    const modal = document.getElementById('itinerary-modal');
    if (!modal) return;
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <h3>Add Custom Activity</h3>
          <button class="icon-btn" id="close-modal-btn"><i data-lucide="x"></i></button>
        </div>
        <div class="form-group">
          <label class="form-label">Select Day</label>
          <select id="add-day" class="form-control">
            ${trip.itinerary.map((d, i) => `<option value="${i}">Day ${d.day}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Time Slot</label>
          <select id="add-period" class="form-control">
            <option>Morning</option><option>Afternoon</option><option>Evening</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Activity Title</label>
          <input id="add-title" class="form-control" type="text" placeholder="e.g., Sunset Cafe & Local Market">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="form-group">
            <label class="form-label">Duration (hrs)</label>
            <input id="add-dur" class="form-control" type="number" step="0.5" value="2">
          </div>
          <div class="form-group">
            <label class="form-label">Est. Cost (₹)</label>
            <input id="add-cost" class="form-control" type="number" step="100" value="500">
          </div>
        </div>
        <button class="btn btn-primary btn-block" id="save-new-act">Add to Itinerary</button>
      </div>
    `;
    modal.classList.add('open');
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('close-modal-btn')?.addEventListener('click', () => modal.classList.remove('open'));
    document.getElementById('save-new-act')?.addEventListener('click', () => {
      const title = document.getElementById('add-title').value.trim();
      if (!title) return showToast('Enter an activity title', 'danger');
      const dIdx = Number(document.getElementById('add-day').value);
      trip.itinerary[dIdx].slots.push({
        period: document.getElementById('add-period').value,
        attractionId: 'custom-' + Date.now(),
        title,
        duration: Number(document.getElementById('add-dur').value) || 1.5,
        travelMins: 15,
        cost: Number(document.getElementById('add-cost').value) || 0,
        category: 'Custom',
        image: dest.images[0],
        desc: 'Custom added stop in your itinerary.'
      });
      saveTrip(trip);
      modal.classList.remove('open');
      showToast('Activity added!');
      render();
    });
  }

  function openReplaceModal() {
    const modal = document.getElementById('itinerary-modal');
    if (!modal) return;
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <h3>Switch Destination</h3>
          <button class="icon-btn" id="close-modal-btn"><i data-lucide="x"></i></button>
        </div>
        <div class="form-group">
          <label class="form-label">Choose New Destination</label>
          <select id="new-dest-select" class="form-control">
            ${DESTINATIONS.map(d => `<option value="${d.id}" ${d.id === trip.destinationId ? 'selected' : ''}>${d.name} (${d.location})</option>`).join('')}
          </select>
        </div>
        <button class="btn btn-primary btn-block" id="confirm-switch-dest">Rebuild Itinerary</button>
      </div>
    `;
    modal.classList.add('open');
    if (window.lucide) window.lucide.createIcons();
    document.getElementById('close-modal-btn')?.addEventListener('click', () => modal.classList.remove('open'));
    document.getElementById('confirm-switch-dest')?.addEventListener('click', () => {
      const nextId = document.getElementById('new-dest-select').value;
      const rebuilt = generateSmartItinerary({ ...trip, destinationId: nextId });
      rebuilt.id = trip.id;
      trip = saveTrip(rebuilt);
      modal.classList.remove('open');
      showToast(`Switched destination to ${trip.destinationName}`);
      render();
    });
  }

  render();
}

export function exportTripPDF(trip) {
  if (!window.jspdf) {
    showToast('PDF library loading, try again in a moment.', 'danger');
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text(`TravelMind Itinerary: ${trip.destinationName}`, 14, 20);
  doc.setFontSize(11);
  doc.text(`From ${trip.origin} | ${trip.days} Days | ${trip.travelStyle} (${trip.budgetTier})`, 14, 28);
  doc.text(`Estimated Total Budget: INR ${trip.estimatedCost.total.toLocaleString('en-IN')}`, 14, 35);

  let y = 46;
  trip.itinerary.forEach(d => {
    if (y > 265) { doc.addPage(); y = 20; }
    doc.setFontSize(13);
    doc.text(`Day ${d.day}`, 14, y);
    y += 7;
    doc.setFontSize(10);
    d.slots.forEach(s => {
      if (y > 275) { doc.addPage(); y = 20; }
      doc.text(`- [${s.period}] ${s.title} (${s.duration} hrs, Est. INR ${s.cost})`, 18, y);
      y += 6;
    });
    y += 4;
  });

  doc.save(`TravelMind_${trip.destinationName.replace(/\s+/g, '_')}.pdf`);
  showToast('Itinerary PDF downloaded!');
}
