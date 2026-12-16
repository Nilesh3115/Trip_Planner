// Utility helpers: currency formatting, dates, URL params, toasts

export function formatINR(amount) {
  const num = Math.round(Number(amount) || 0);
  return '₹' + num.toLocaleString('en-IN');
}

export function getParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

export function calcDaysBetween(startStr, endStr) {
  if (!startStr || !endStr) return 3;
  const s = new Date(startStr);
  const e = new Date(endStr);
  const diff = Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, Math.min(14, diff || 3));
}

export function addDaysToDate(startStr, offset) {
  const base = startStr ? new Date(startStr) : new Date();
  base.setDate(base.getDate() + offset);
  return base.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 250);
  }, 2800);
}

export function resolvePath(target) {
  const inPages = window.location.pathname.includes('/pages/');
  if (target === 'index.html') {
    return inPages ? '../index.html' : 'index.html';
  }
  return inPages ? target : `pages/${target}`;
}
