// LocalStorage Persistence Layer for TravelMind
import { DESTINATIONS } from './data.js';

const KEYS = {
  TRIPS: 'tm_trips_v1',
  ACTIVE_TRIP_ID: 'tm_active_trip_id_v1',
  WISHLIST: 'tm_wishlist_v1',
  RECENT: 'tm_recent_v1',
  PROFILE: 'tm_profile_v1',
  EXPENSES: 'tm_expenses_v1'
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.warn('LocalStorage write failed', e);
  }
}

// Seed initial realistic demo data on first visit so dashboard & pages feel alive immediately
export function ensureSeedData() {
  if (!localStorage.getItem(KEYS.TRIPS)) {
    const sampleTrip = {
      id: 'trip-demo-udaipur',
      status: 'upcoming',
      origin: 'Ahmedabad',
      destinationId: 'udaipur',
      destinationName: 'Udaipur',
      tripType: 'Round Trip',
      startDate: '2026-12-24',
      endDate: '2026-12-26',
      days: 3,
      adults: 2,
      children: 0,
      budgetLimit: 26000,
      budgetTier: 'Standard',
      travelStyle: 'Couple',
      preferences: ['Historical places', 'Photography', 'Relaxation', 'Food'],
      estimatedCost: {
        Transportation: 5600,
        Accommodation: 8400,
        Food: 4200,
        Activities: 3200,
        Shopping: 1200,
        Other: 800,
        total: 23400
      },
      itinerary: [
        {
          day: 1,
          slots: [
            { period: 'Morning', attractionId: 'ud-1', title: 'City Palace Complex', duration: 2.5, travelMins: 20, cost: 800, category: 'Historical places', image: DESTINATIONS[0].attractions[0].image, desc: DESTINATIONS[0].attractions[0].desc },
            { period: 'Afternoon', attractionId: 'ud-3', title: 'Saheliyon-ki-Bari', duration: 1.5, travelMins: 15, cost: 200, category: 'Nature', image: DESTINATIONS[0].attractions[2].image, desc: DESTINATIONS[0].attractions[2].desc },
            { period: 'Evening', attractionId: 'ud-2', title: 'Lake Pichola Sunset Boat Ride', duration: 1.5, travelMins: 15, cost: 1000, category: 'Relaxation', image: DESTINATIONS[0].attractions[1].image, desc: DESTINATIONS[0].attractions[1].desc }
          ]
        },
        {
          day: 2,
          slots: [
            { period: 'Morning', attractionId: 'ud-5', title: 'Hathi Pol Bazaar Walk', duration: 2.0, travelMins: 15, cost: 1200, category: 'Shopping', image: DESTINATIONS[0].attractions[4].image, desc: DESTINATIONS[0].attractions[4].desc },
            { period: 'Afternoon', attractionId: 'ud-4', title: 'Sajjangarh Monsoon Palace', duration: 2.0, travelMins: 30, cost: 600, category: 'Photography', image: DESTINATIONS[0].attractions[3].image, desc: DESTINATIONS[0].attractions[3].desc },
            { period: 'Evening', attractionId: 'ud-6', title: 'Bagore Ki Haveli Cultural Show', duration: 1.5, travelMins: 20, cost: 500, category: 'Food', image: DESTINATIONS[0].attractions[5].image, desc: DESTINATIONS[0].attractions[5].desc }
          ]
        },
        {
          day: 3,
          slots: [
            { period: 'Morning', attractionId: 'ud-1', title: 'Gangaur Ghat Lakeside Stroll', duration: 1.5, travelMins: 10, cost: 0, category: 'Relaxation', image: DESTINATIONS[0].attractions[1].image, desc: 'Peaceful morning coffee overlooking the ghats before departure.' }
          ]
        }
      ],
      createdAt: new Date().toISOString()
    };
    writeJSON(KEYS.TRIPS, [sampleTrip]);
    writeJSON(KEYS.ACTIVE_TRIP_ID, sampleTrip.id);
  }
  if (!localStorage.getItem(KEYS.WISHLIST)) {
    writeJSON(KEYS.WISHLIST, ['udaipur', 'munnar', 'manali']);
  }
  if (!localStorage.getItem(KEYS.RECENT)) {
    writeJSON(KEYS.RECENT, ['udaipur', 'goa', 'jaipur']);
  }
  if (!localStorage.getItem(KEYS.PROFILE)) {
    writeJSON(KEYS.PROFILE, {
      name: 'Aarav Mehta',
      email: 'aarav.mehta@example.com',
      travelStyle: 'Couple',
      budgetTier: 'Standard',
      favoriteCategories: ['Nature', 'Historical', 'Mountains'],
      loggedIn: true
    });
  }
  if (!localStorage.getItem(KEYS.EXPENSES)) {
    writeJSON(KEYS.EXPENSES, {
      'trip-demo-udaipur': [
        { id: 'exp-1', title: 'Train Tickets (Round Trip)', category: 'Transportation', amount: 3400, date: '2026-12-10' },
        { id: 'exp-2', title: 'Heritage Haveli Stay (2 Nights)', category: 'Accommodation', amount: 7800, date: '2026-12-12' },
        { id: 'exp-3', title: 'Lakeside Dinner Advance', category: 'Food', amount: 1450, date: '2026-12-14' }
      ]
    });
  }
}

export function getTrips() {
  return readJSON(KEYS.TRIPS, []);
}

export function saveTrip(trip) {
  const trips = getTrips();
  const idx = trips.findIndex(t => t.id === trip.id);
  if (idx >= 0) trips[idx] = trip;
  else trips.unshift(trip);
  writeJSON(KEYS.TRIPS, trips);
  writeJSON(KEYS.ACTIVE_TRIP_ID, trip.id);
  return trip;
}

export function deleteTrip(tripId) {
  const trips = getTrips().filter(t => t.id !== tripId);
  writeJSON(KEYS.TRIPS, trips);
  if (getActiveTripId() === tripId) {
    writeJSON(KEYS.ACTIVE_TRIP_ID, trips[0]?.id || null);
  }
}

export function getActiveTripId() {
  return readJSON(KEYS.ACTIVE_TRIP_ID, null);
}

export function setActiveTripId(id) {
  writeJSON(KEYS.ACTIVE_TRIP_ID, id);
}

export function getActiveTrip() {
  const trips = getTrips();
  const activeId = getActiveTripId();
  return trips.find(t => t.id === activeId) || trips[0] || null;
}

export function getWishlist() {
  return readJSON(KEYS.WISHLIST, []);
}

export function toggleWishlist(destId) {
  const list = getWishlist();
  const exists = list.includes(destId);
  const updated = exists ? list.filter(id => id !== destId) : [destId, ...list];
  writeJSON(KEYS.WISHLIST, updated);
  return !exists;
}

export function getRecentlyViewed() {
  return readJSON(KEYS.RECENT, []);
}

export function addRecentlyViewed(destId) {
  const list = getRecentlyViewed().filter(id => id !== destId);
  list.unshift(destId);
  writeJSON(KEYS.RECENT, list.slice(0, 6));
}

export function getProfile() {
  return readJSON(KEYS.PROFILE, {});
}

export function saveProfile(profile) {
  writeJSON(KEYS.PROFILE, profile);
}

export function getTripExpenses(tripId) {
  const all = readJSON(KEYS.EXPENSES, {});
  return all[tripId] || [];
}

export function saveTripExpenses(tripId, items) {
  const all = readJSON(KEYS.EXPENSES, {});
  all[tripId] = items;
  writeJSON(KEYS.EXPENSES, all);
}
