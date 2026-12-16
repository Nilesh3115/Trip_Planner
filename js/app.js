// Shared Layout (Header, Drawer, Bottom Nav, Footer) & Global Bootstrapping
import { ensureSeedData, getWishlist } from './storage.js';
import { resolvePath } from './utils.js';

ensureSeedData();

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', file: 'dashboard.html', icon: 'layout-dashboard' },
  { id: 'explore', label: 'Explore', file: 'explore.html', icon: 'compass' },
  { id: 'generator', label: 'Plan Trip', file: 'trip-generator.html', icon: 'sparkles' },
  { id: 'itinerary', label: 'Itinerary', file: 'itinerary.html', icon: 'map-pin' },
  { id: 'budget', label: 'Budget', file: 'budget.html', icon: 'wallet' },
  { id: 'assistant', label: 'AI Assistant', file: 'assistant.html', icon: 'message-circle' },
  { id: 'trips', label: 'My Trips', file: 'my-trips.html', icon: 'briefcase' },
  { id: 'wishlist', label: 'Wishlist', file: 'wishlist.html', icon: 'heart' },
  { id: 'profile', label: 'Profile', file: 'profile.html', icon: 'user' }
];

const BOTTOM_ITEMS = [
  { id: 'dashboard', label: 'Home', file: 'dashboard.html', icon: 'home' },
  { id: 'explore', label: 'Explore', file: 'explore.html', icon: 'compass' },
  { id: 'generator', label: 'Plan', file: 'trip-generator.html', icon: 'plus-circle' },
  { id: 'itinerary', label: 'Itinerary', file: 'itinerary.html', icon: 'calendar' },
  { id: 'assistant', label: 'AI Chat', file: 'assistant.html', icon: 'sparkles' }
];

export function initLayout(activeId = '') {
  const isPublic = document.body.classList.contains('public-landing');
  const wishlistCount = getWishlist().length;

  // Render Header
  const headerEl = document.getElementById('app-header');
  if (headerEl) {
    headerEl.className = 'app-header';
    headerEl.innerHTML = `
      <div class="container header-inner">
        <a href="${resolvePath('index.html')}" class="brand-logo" aria-label="TravelMind Home">
          <span class="brand-icon"><i data-lucide="compass"></i></span>
          <span>TravelMind</span>
        </a>
        <nav class="desktop-nav" aria-label="Primary Navigation">
          ${NAV_ITEMS.slice(0, 7).map(item => `
            <a href="${resolvePath(item.file)}" class="${activeId === item.id ? 'active' : ''}">${item.label}</a>
          `).join('')}
        </nav>
        <div class="header-actions">
          <a href="${resolvePath('wishlist.html')}" class="icon-btn" aria-label="Wishlist (${wishlistCount})">
            <i data-lucide="heart"></i>
          </a>
          <a href="${resolvePath('profile.html')}" class="icon-btn" aria-label="Profile">
            <i data-lucide="user"></i>
          </a>
          <button class="hamburger-btn" id="open-drawer-btn" aria-label="Open Navigation Menu">
            <i data-lucide="menu"></i>
          </button>
        </div>
      </div>
    `;
  }

  // Render Mobile Drawer
  const drawerContainer = document.createElement('div');
  drawerContainer.innerHTML = `
    <div class="drawer-backdrop" id="drawer-backdrop"></div>
    <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation">
      <div class="drawer-header">
        <span class="brand-logo">
          <span class="brand-icon"><i data-lucide="compass"></i></span>
          <span>TravelMind</span>
        </span>
        <button class="icon-btn" id="close-drawer-btn" aria-label="Close Menu">
          <i data-lucide="x"></i>
        </button>
      </div>
      <div class="drawer-links">
        <a href="${resolvePath('index.html')}" class="drawer-link ${activeId === 'landing' ? 'active' : ''}">
          <i data-lucide="globe"></i> Landing Home
        </a>
        ${NAV_ITEMS.map(item => `
          <a href="${resolvePath(item.file)}" class="drawer-link ${activeId === item.id ? 'active' : ''}">
            <i data-lucide="${item.icon}"></i> ${item.label}
          </a>
        `).join('')}
      </div>
    </aside>
  `;
  document.body.appendChild(drawerContainer);

  // Render Bottom Nav (on app pages)
  if (!isPublic) {
    const bottomNav = document.createElement('nav');
    bottomNav.className = 'bottom-nav';
    bottomNav.setAttribute('aria-label', 'Mobile Bottom Navigation');
    bottomNav.innerHTML = BOTTOM_ITEMS.map(item => `
      <a href="${resolvePath(item.file)}" class="bottom-nav-item ${activeId === item.id ? 'active' : ''}">
        <i data-lucide="${item.icon}"></i>
        <span>${item.label}</span>
      </a>
    `).join('');
    document.body.appendChild(bottomNav);
  }

  // Render Footer
  const footerEl = document.getElementById('app-footer');
  if (footerEl) {
    footerEl.className = 'app-footer';
    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand-logo" style="color:#fff;margin-bottom:10px;">
              <span class="brand-icon" style="background:#6E947F;"><i data-lucide="compass"></i></span>
              <span>TravelMind</span>
            </div>
            <p style="opacity:0.86;max-width:340px;font-size:0.92rem;">Plan Less. Explore More. Intelligent multi-day itineraries, transparent budget tracking, and curated Indian escapes.</p>
          </div>
          <div>
            <h4 style="color:#fff;margin-bottom:10px;font-size:1rem;">Explore</h4>
            <div class="footer-links">
              <a href="${resolvePath('explore.html')}">All Destinations</a>
              <a href="${resolvePath('trip-generator.html')}">AI Trip Planner</a>
              <a href="${resolvePath('itinerary.html')}">Smart Itinerary</a>
              <a href="${resolvePath('budget.html')}">Budget Planner</a>
            </div>
          </div>
          <div>
            <h4 style="color:#fff;margin-bottom:10px;font-size:1rem;">Workspace</h4>
            <div class="footer-links">
              <a href="${resolvePath('dashboard.html')}">Dashboard</a>
              <a href="${resolvePath('my-trips.html')}">My Trips</a>
              <a href="${resolvePath('wishlist.html')}">Saved Wishlist</a>
              <a href="${resolvePath('assistant.html')}">Travel Assistant</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 TravelMind. Frontend Smart Travel Architecture.</span>
          <span>Sample destination pricing & route times are estimates.</span>
        </div>
      </div>
    `;
  }

  // Wire Drawer Events
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const openBtn = document.getElementById('open-drawer-btn');
  const closeBtn = document.getElementById('close-drawer-btn');

  const closeDrawer = () => {
    drawer?.classList.remove('open');
    backdrop?.classList.remove('open');
  };
  openBtn?.addEventListener('click', () => {
    drawer?.classList.add('open');
    backdrop?.classList.add('open');
  });
  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
