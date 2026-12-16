// Interactive Travel Map using Leaflet.js & OpenStreetMap
import { DESTINATIONS } from './data.js';

let mapInstance = null;
let layerGroup = null;

export function renderTripMap(containerId, trip, selectedDay = 'all') {
  const el = document.getElementById(containerId);
  if (!el || typeof window.L === 'undefined') return;

  const dest = DESTINATIONS.find(d => d.id === trip.destinationId) || DESTINATIONS[0];

  if (!mapInstance) {
    mapInstance = window.L.map(containerId, { zoomControl: true }).setView(dest.coords, 12);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(mapInstance);
    layerGroup = window.L.layerGroup().addTo(mapInstance);
  } else {
    layerGroup.clearLayers();
  }

  const points = [];
  const daysToPlot = selectedDay === 'all'
    ? trip.itinerary
    : trip.itinerary.filter(d => String(d.day) === String(selectedDay));

  daysToPlot.forEach(dayObj => {
    dayObj.slots.forEach((slot, idx) => {
      const attr = dest.attractions.find(a => a.id === slot.attractionId) || dest.attractions[idx % dest.attractions.length];
      const latlng = attr ? attr.coords : [dest.coords[0] + idx * 0.01, dest.coords[1] + idx * 0.01];
      points.push(latlng);

      const marker = window.L.marker(latlng).addTo(layerGroup);
      marker.bindPopup(`
        <strong>Day ${dayObj.day} • ${slot.period}</strong><br>
        ${slot.title}<br>
        <small>Est. visit: ${slot.duration} hrs | Est. transit: ~${slot.travelMins} mins</small>
      `);
    });
  });

  if (points.length > 1) {
    window.L.polyline(points, { color: '#234C3D', weight: 4, dashArray: '6, 8' }).addTo(layerGroup);
    mapInstance.fitBounds(points, { padding: [30, 30] });
  } else {
    window.L.marker(dest.coords).addTo(layerGroup).bindPopup(`<strong>${dest.name}</strong><br>${dest.location}`);
    mapInstance.setView(dest.coords, 12);
  }

  setTimeout(() => mapInstance.invalidateSize(), 200);
}
