// Smart Budget Planner with Dynamic Calculations & Chart.js
import { getActiveTrip, getTripExpenses, saveTripExpenses } from './storage.js';
import { formatINR, resolvePath, showToast } from './utils.js';

const CATEGORIES = ['Transportation', 'Accommodation', 'Food', 'Activities', 'Shopping', 'Other'];
let chartRef = null;

export function initBudgetPage() {
  const root = document.getElementById('budget-root');
  if (!root) return;

  const trip = getActiveTrip();
  if (!trip) {
    root.innerHTML = `
      <div class="empty-state">
        <h2>No Trip Selected</h2>
        <p style="color:var(--muted);">Create or select a trip to track expenses and visualize budget breakdowns.</p>
        <a href="${resolvePath('trip-generator.html')}" class="btn btn-primary">Plan a Trip</a>
      </div>
    `;
    return;
  }

  function render() {
    const expenses = getTripExpenses(trip.id);
    const estTotal = trip.budgetLimit || trip.estimatedCost.total;
    const spentTotal = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const remaining = estTotal - spentTotal;
    const isOver = remaining < 0;

    const byCat = {};
    CATEGORIES.forEach(c => byCat[c] = 0);
    expenses.forEach(e => {
      byCat[e.category] = (byCat[e.category] || 0) + Number(e.amount || 0);
    });

    root.innerHTML = `
      <div style="margin-bottom:18px;">
        <span class="tag">${trip.destinationName} • ${trip.days} Days</span>
        <h1 style="font-size:1.7rem;margin-top:6px;">Smart Budget Planner</h1>
      </div>

      ${isOver ? `
        <div class="card" style="background:#FDECEA;border-color:#F5C2BC;margin-bottom:18px;color:var(--danger);">
          <strong>Budget Alert:</strong> Actual spending exceeds your ${formatINR(estTotal)} budget by ${formatINR(Math.abs(remaining))}.
        </div>
      ` : ''}

      <div class="stats-grid">
        <div class="stat-card">
          <span class="stat-label">Target Budget</span>
          <span class="stat-value">${formatINR(estTotal)}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Actual Spent</span>
          <span class="stat-value">${formatINR(spentTotal)}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Remaining</span>
          <span class="stat-value" style="color:${isOver ? 'var(--danger)' : 'var(--success)'};">${formatINR(remaining)}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">AI Est. Baseline</span>
          <span class="stat-value">${formatINR(trip.estimatedCost.total)}</span>
        </div>
      </div>

      <div class="two-col-layout">
        <div>
          <div class="card" style="margin-bottom:20px;">
            <h2 style="font-size:1.2rem;margin-bottom:12px;">Add New Expense</h2>
            <form id="expense-form">
              <div class="form-group">
                <label class="form-label" for="exp-title">Expense Description</label>
                <input id="exp-title" class="form-control" type="text" placeholder="e.g., Cab to Airport, Lunch at Cafe" required>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <div class="form-group">
                  <label class="form-label" for="exp-cat">Category</label>
                  <select id="exp-cat" class="form-control">
                    ${CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="exp-amt">Amount (₹)</label>
                  <input id="exp-amt" class="form-control" type="number" min="1" placeholder="1200" required>
                </div>
              </div>
              <button type="submit" class="btn btn-primary btn-block">Record Expense</button>
            </form>
          </div>

          <div class="section-head">
            <h2 style="font-size:1.2rem;">Recorded Expenses (${expenses.length})</h2>
          </div>
          ${expenses.length === 0 ? `<div class="empty-state"><p style="color:var(--muted);">No expenses logged yet.</p></div>` : ''}
          ${expenses.map(exp => `
            <div class="expense-row-card">
              <div>
                <strong>${exp.title}</strong>
                <div style="font-size:0.82rem;color:var(--muted);">${exp.category} • ${exp.date}</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <strong style="color:var(--primary);">${formatINR(exp.amount)}</strong>
                <button class="icon-btn" data-del-exp="${exp.id}" aria-label="Delete expense">
                  <i data-lucide="trash-2"></i>
                </button>
              </div>
            </div>
          `).join('')}
        </div>

        <aside class="card">
          <h2 style="font-size:1.2rem;margin-bottom:12px;">Category Breakdown</h2>
          <div class="chart-box">
            <canvas id="budget-chart"></canvas>
          </div>
          <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px;">
            ${CATEGORIES.map(cat => `
              <div style="display:flex;justify-content:space-between;font-size:0.88rem;padding-bottom:6px;border-bottom:1px solid var(--border);">
                <span>${cat}</span>
                <span><strong>${formatINR(byCat[cat])}</strong> <span style="color:var(--muted);">/ est ${formatINR(trip.estimatedCost[cat] || 0)}</span></span>
              </div>
            `).join('')}
          </div>
        </aside>
      </div>
    `;

    // Bind form & delete
    document.getElementById('expense-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const title = document.getElementById('exp-title').value.trim();
      const category = document.getElementById('exp-cat').value;
      const amount = Number(document.getElementById('exp-amt').value);
      if (!title || amount <= 0) return;
      const next = [{ id: 'exp-' + Date.now(), title, category, amount, date: new Date().toISOString().slice(0, 10) }, ...expenses];
      saveTripExpenses(trip.id, next);
      showToast('Expense added');
      render();
    });

    document.querySelectorAll('[data-del-exp]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delExp;
        saveTripExpenses(trip.id, expenses.filter(x => x.id !== id));
        showToast('Expense deleted');
        render();
      });
    });

    // Render Chart.js
    const canvas = document.getElementById('budget-chart');
    if (canvas && window.Chart) {
      if (chartRef) chartRef.destroy();
      const dataValues = CATEGORIES.map(c => byCat[c] || 0);
      const hasData = dataValues.some(v => v > 0);
      chartRef = new window.Chart(canvas, {
        type: 'doughnut',
        data: {
          labels: CATEGORIES,
          datasets: [{
            data: hasData ? dataValues : CATEGORIES.map(c => trip.estimatedCost[c] || 500),
            backgroundColor: ['#234C3D', '#6E947F', '#A3C4B1', '#D9822B', '#4B6B5D', '#9CA39B'],
            borderWidth: 2,
            borderColor: '#FFFFFF'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
          }
        }
      });
    }

    if (window.lucide) window.lucide.createIcons();
  }

  render();
}
