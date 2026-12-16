// Destination Cards Renderer & Discovery Filtering
import { DESTINATIONS } from './data.js';
import { getWishlist, toggleWishlist } from './storage.js';
import { formatINR, resolvePath, showToast } from './utils.js';

export function renderDestinationCard(dest) {
  const isFav = getWishlist().includes(dest.id);
  return `
    <article class="dest-card" data-id="${dest.id}">
      <div class="dest-card-media">
        <img src="${dest.images[0]}" alt="${dest.name}, ${dest.location}" loading="lazy">
        <span class="dest-badge">${dest.category}</span>
        <button class="dest-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${dest.id}" aria-label="Save ${dest.name} to wishlist">
          <i data-lucide="heart"></i>
        </button>
      </div>
      <div class="dest-card-body">
        <div>
          <div class="dest-meta">
            <span>${dest.location}</span>
            <span>~${formatINR(dest.dailyBudget)}/day</span>
          </div>
          <h3 style="font-size:1.18rem;margin-top:4px;">${dest.name}</h3>
        </div>
        <p style="font-size:0.88rem;color:var(--muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
          ${dest.description}
        </p>
        <div class="dest-meta" style="font-size:0.8rem;">
          <span>Best: ${dest.season}</span>
          <span>${dest.avgDuration} Days</span>
        </div>
        <div class="dest-actions">
          <a href="${resolvePath('destination.html')}?id=${dest.id}" class="btn btn-outline btn-sm">Details</a>
          <a href="${resolvePath('trip-generator.html')}?dest=${dest.id}" class="btn btn-primary btn-sm">Plan Trip</a>
        </div>
      </div>
    </article>
  `;
}

export function bindWishlistButtons(root = document) {
  root.querySelectorAll('[data-fav-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-fav-id');
      const added = toggleWishlist(id);
      btn.classList.toggle('active', added);
      showToast(added ? 'Saved to your Wishlist' : 'Removed from Wishlist');
    });
  });
  if (window.lucide) window.lucide.createIcons();
}

export function initExplorePage() {
  const grid = document.getElementById('explore-grid');
  if (!grid) return;

  const searchInput = document.getElementById('explore-search');
  const regionSelect = document.getElementById('filter-region');
  const budgetSelect = document.getElementById('filter-budget');
  const sortSelect = document.getElementById('sort-by');
  const catChips = document.querySelectorAll('[data-cat]');
  const countLabel = document.getElementById('results-count');

  let selectedCat = 'All';

  // Pre-fill from URL ?q=
  const urlQ = new URLSearchParams(window.location.search).get('q');
  if (urlQ && searchInput) searchInput.value = urlQ;

  function applyFilters() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const region = regionSelect?.value || 'All';
    const maxBudget = Number(budgetSelect?.value || 0);
    const sortBy = sortSelect?.value || 'popularity';

    let results = DESTINATIONS.filter(d => {
      const matchesQuery = !query || d.name.toLowerCase().includes(query) || d.location.toLowerCase().includes(query) || d.description.toLowerCase().includes(query);
      const matchesRegion = region === 'All' || d.region === region || d.location === region;
      const matchesBudget = !maxBudget || d.dailyBudget <= maxBudget;
      const matchesCat = selectedCat === 'All' || d.category === selectedCat || d.tags.includes(selectedCat);
      return matchesQuery && matchesRegion && matchesBudget && matchesCat;
    });

    if (sortBy === 'popularity') results.sort((a, b) => b.popularity - a.popularity);
    if (sortBy === 'budget-low') results.sort((a, b) => a.dailyBudget - b.dailyBudget);
    if (sortBy === 'budget-high') results.sort((a, b) => b.dailyBudget - a.dailyBudget);

    if (countLabel) countLabel.textContent = `${results.length} destination${results.length === 1 ? '' : 's'} found`;

    if (results.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h3>No matching destinations</h3>
          <p style="color:var(--muted);">Try clearing your budget or category filter to explore all curated places.</p>
          <button class="btn btn-secondary" id="reset-filters-btn">Reset Filters</button>
        </div>
      `;
      document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (regionSelect) regionSelect.value = 'All';
        if (budgetSelect) budgetSelect.value = '0';
        selectedCat = 'All';
        catChips.forEach(c => c.classList.toggle('active', c.dataset.cat === 'All'));
        applyFilters();
      });
      return;
    }

    grid.innerHTML = results.map(renderDestinationCard).join('');
    bindWishlistButtons(grid);
  }

  searchInput?.addEventListener('input', applyFilters);
  regionSelect?.addEventListener('change', applyFilters);
  budgetSelect?.addEventListener('change', applyFilters);
  sortSelect?.addEventListener('change', applyFilters);

  catChips.forEach(chip => {
    chip.addEventListener('click', () => {
      selectedCat = chip.dataset.cat;
      catChips.forEach(c => c.classList.toggle('active', c === chip));
      applyFilters();
    });
  });

  applyFilters();
}
