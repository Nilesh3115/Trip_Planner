// Predefined Realistic Indian Destinations Dataset & Sample Records

export const DESTINATIONS = [
  {
    id: "udaipur",
    name: "Udaipur",
    location: "Rajasthan",
    region: "West India",
    category: "Historical",
    tags: ["Historical places", "Photography", "Relaxation", "Food", "Shopping"],
    dailyBudget: 3800,
    season: "October – March",
    avgDuration: 3,
    popularity: 96,
    coords: [24.5854, 73.7125],
    description: "Known as the City of Lakes, Udaipur blends lakeside marble palaces, Aravalli hill views, and vibrant Mewari bazaars into an unforgettable heritage escape.",
    images: [
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Book sunset boat rides at Lake Pichola before 4:30 PM to avoid queues.",
      "Explore Old City lanes on foot or auto-rickshaw; narrow streets limit large cars.",
      "Try authentic Dal Baati Churma at rooftop lakeside cafes."
    ],
    attractions: [
      { id: "ud-1", name: "City Palace Complex", category: "Historical places", duration: 2.5, cost: 400, coords: [24.5764, 73.6835], image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80", desc: "Sprawling royal palace overlooking Lake Pichola with crystal galleries and courtyards." },
      { id: "ud-2", name: "Lake Pichola Sunset Boat Ride", category: "Relaxation", duration: 1.5, cost: 500, coords: [24.5720, 73.6790], image: "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=600&q=80", desc: "Scenic evening cruise past Jag Mandir and Taj Lake Palace." },
      { id: "ud-3", name: "Saheliyon-ki-Bari", category: "Nature", duration: 1.5, cost: 100, coords: [24.6029, 73.6853], image: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=600&q=80", desc: "Historic lotus pools, marble pavilions, and lush fountains." },
      { id: "ud-4", name: "Sajjangarh Monsoon Palace", category: "Photography", duration: 2.0, cost: 300, coords: [24.5936, 73.6394], image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80", desc: "Hilltop palace offering panoramic 360-degree sunset views over Udaipur." },
      { id: "ud-5", name: "Hathi Pol Bazaar Walk", category: "Shopping", duration: 2.0, cost: 600, coords: [24.5818, 73.6869], image: "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=600&q=80", desc: "Local miniature paintings, bandhani textiles, and silver handicrafts." },
      { id: "ud-6", name: "Bagore Ki Haveli Cultural Show", category: "Food", duration: 1.5, cost: 250, coords: [24.5796, 73.6820], image: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=600&q=80", desc: "Evening Rajasthani folk dance and puppet performances by Gangaur Ghat." }
    ]
  },
  {
    id: "jaipur",
    name: "Jaipur",
    location: "Rajasthan",
    region: "North India",
    category: "Historical",
    tags: ["Historical places", "Shopping", "Food", "Photography"],
    dailyBudget: 3500,
    season: "November – February",
    avgDuration: 3,
    popularity: 95,
    coords: [26.9124, 75.7873],
    description: "India's Pink City dazzles with hilltop sandstone forts, astronomical observatories, and bustling gemstone and block-print markets.",
    images: [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Visit Amber Fort at 8:00 AM opening to beat crowds and midday heat.",
      "Purchase a composite monument ticket for savings across 7 major sites.",
      "Sample Pyaaz Kachori and Lassiwala on MI Road."
    ],
    attractions: [
      { id: "jp-1", name: "Amber Fort & Palace", category: "Historical places", duration: 3.0, cost: 500, coords: [26.9855, 75.8513], image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=600&q=80", desc: "Majestic Maota Lake fortress famous for Sheesh Mahal mirror work." },
      { id: "jp-2", name: "Hawa Mahal Morning Photo Walk", category: "Photography", duration: 1.5, cost: 200, coords: [26.9239, 75.8267], image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80", desc: "Iconic 953-window honeycomb facade glowing in early morning light." },
      { id: "jp-3", name: "Jantar Mantar Observatory", category: "Historical places", duration: 1.5, cost: 200, coords: [26.9248, 75.8246], image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=600&q=80", desc: "UNESCO World Heritage collection of monumental stone astronomical instruments." },
      { id: "jp-4", name: "Nahargarh Fort Sunset Point", category: "Photography", duration: 2.0, cost: 200, coords: [26.9373, 75.8155], image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=600&q=80", desc: "Aravalli ridge fort overlooking the illuminated Pink City skyline." },
      { id: "jp-5", name: "Johari & Bapu Bazaar", category: "Shopping", duration: 2.0, cost: 800, coords: [26.9196, 75.8252], image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80", desc: "Traditional Jaipuri quilts, mojari footwear, and handcrafted jewelry." }
    ]
  },
  {
    id: "manali",
    name: "Manali",
    location: "Himachal Pradesh",
    region: "North India",
    category: "Mountains",
    tags: ["Adventure", "Nature", "Photography", "Relaxation"],
    dailyBudget: 4200,
    season: "March – June & Oct – Feb",
    avgDuration: 4,
    popularity: 94,
    coords: [32.2432, 77.1892],
    description: "Nestled in the Kullu Valley along the Beas River, Manali offers cedar forests, high-altitude mountain passes, and riverside cafe culture.",
    images: [
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Start early (before 7 AM) for Solang Valley or Atal Tunnel to skip highway traffic.",
      "Carry layered thermal wear even during spring evenings.",
      "Stay in Old Manali for quiet orchard views and walkable cafes."
    ],
    attractions: [
      { id: "mn-1", name: "Solang Valley Adventure Park", category: "Adventure", duration: 3.5, cost: 1200, coords: [32.3164, 77.1575], image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80", desc: "Paragliding, ropeway rides, and seasonal snow activities surrounded by peaks." },
      { id: "mn-2", name: "Hadimba Devi Cedar Temple", category: "Religious places", duration: 1.5, cost: 50, coords: [32.2484, 77.1809], image: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=600&q=80", desc: "16th-century pagoda-style wooden temple set inside towering deodar woods." },
      { id: "mn-3", name: "Atal Tunnel & Sissu Waterfall", category: "Nature", duration: 3.5, cost: 900, coords: [32.4083, 77.1322], image: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?auto=format&fit=crop&w=600&q=80", desc: "Engineering marvel leading into dramatic Lahaul Valley cliffs." },
      { id: "mn-4", name: "Old Manali Riverside Cafes", category: "Food", duration: 2.0, cost: 600, coords: [32.2571, 77.1822], image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80", desc: "Fresh Himalayan trout, wood-fired pizza, and acoustic live music." }
    ]
  },
  {
    id: "goa",
    name: "Goa",
    location: "Goa",
    region: "West India",
    category: "Beaches",
    tags: ["Beaches", "Nightlife", "Food", "Relaxation", "Historical places"],
    dailyBudget: 4500,
    season: "November – March",
    avgDuration: 4,
    popularity: 97,
    coords: [15.2993, 74.1240],
    description: "Golden Arabian Sea coastlines, Portuguese-era Latin quarters, spice plantations, and coastal seafood shacks tailored for both energy and calm.",
    images: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Split your stay: North Goa for cafes & forts, South Goa for serene white-sand coves.",
      "Rent a registered two-wheeler or pre-book airport transfers via GoaMiles.",
      "Visit Fontainhas in Panjim early morning for pastel heritage street photography."
    ],
    attractions: [
      { id: "ga-1", name: "Chapora Fort & Vagator Cliffs", category: "Photography", duration: 2.0, cost: 100, coords: [15.6064, 73.7366], image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80", desc: "Laterite coastal fort overlooking Arabian Sea waves and red cliffs." },
      { id: "ga-2", name: "Fontainhas Latin Quarter Walk", category: "Historical places", duration: 2.0, cost: 300, coords: [15.4989, 73.8313], image: "https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=600&q=80", desc: "Ochre and cobalt Portuguese villas, bakeries, and art galleries." },
      { id: "ga-3", name: "Palolem Cove Kayaking", category: "Beaches", duration: 3.0, cost: 700, coords: [15.0100, 74.0232], image: "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?auto=format&fit=crop&w=600&q=80", desc: "Crescent palm-fringed bay ideal for calm swimming and sunset kayaking." },
      { id: "ga-4", name: "Baga & Tito's Lane Nightlife", category: "Nightlife", duration: 3.0, cost: 1200, coords: [15.5553, 73.7517], image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80", desc: "Lively beachside music venues and coastal dining." }
    ]
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    location: "Uttarakhand",
    region: "North India",
    category: "Adventure",
    tags: ["Adventure", "Religious places", "Nature", "Relaxation"],
    dailyBudget: 2900,
    season: "September – April",
    avgDuration: 3,
    popularity: 91,
    coords: [30.0869, 78.2676],
    description: "Where the emerald Ganges emerges from the Himalayan foothills—famous for white-water rafting, suspension bridges, and evening Ganga Aarti.",
    images: [
      "https://images.unsplash.com/photo-1591018653367-9c01498b3320?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1626015365107-366941f915e4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Book certified 16km Shivpuri-to-Rishikesh rafting slots for morning sessions.",
      "Arrive at Triveni Ghat by 5:30 PM for front-row seating at Ganga Aarti.",
      "Tapovan is best for walkable yoga cafes and boutique stays."
    ],
    attractions: [
      { id: "rk-1", name: "Shivpuri White-Water Rafting", category: "Adventure", duration: 3.0, cost: 1000, coords: [30.1367, 78.3886], image: "https://images.unsplash.com/photo-1591018653367-9c01498b3320?auto=format&fit=crop&w=600&q=80", desc: "Grade II-III rapids along turquoise Himalayan river gorges." },
      { id: "rk-2", name: "Triveni Ghat Ganga Aarti", category: "Religious places", duration: 1.5, cost: 0, coords: [30.1033, 78.2948], image: "https://images.unsplash.com/photo-1626015365107-366941f915e4?auto=format&fit=crop&w=600&q=80", desc: "Soulful evening lamp ceremony with Vedic chants by the river." },
      { id: "rk-3", name: "Beatles Ashram (Chaurasi Kutia)", category: "Photography", duration: 2.0, cost: 150, coords: [30.1144, 78.3134], image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80", desc: "Forest meditation domes covered in vibrant mural art." },
      { id: "rk-4", name: "Neer Garh Waterfall Trek", category: "Nature", duration: 2.0, cost: 50, coords: [30.1436, 78.3278], image: "https://images.unsplash.com/photo-1591018653367-9c01498b3320?auto=format&fit=crop&w=600&q=80", desc: "Short rocky forest hike to tiered emerald plunge pools." }
    ]
  },
  {
    id: "kerala",
    name: "Kerala (Alleppey & Kochi)",
    location: "Kerala",
    region: "South India",
    category: "Nature",
    tags: ["Nature", "Relaxation", "Food", "Beaches", "Photography"],
    dailyBudget: 4400,
    season: "September – March",
    avgDuration: 4,
    popularity: 95,
    coords: [9.4981, 76.3388],
    description: "Palm-lined backwater canals, traditional Kettuvallam houseboats, spice-scented heritage ports, and tranquil Ayurveda retreats.",
    images: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1580818135730-ebd11086660b?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Choose a sunrise shikara canoe ride through narrow village canals in Alleppey.",
      "Walk Fort Kochi's Princess Street and Chinese Fishing Nets at golden hour.",
      "Order traditional Sadhya banana-leaf lunch for authentic Kerala flavors."
    ],
    attractions: [
      { id: "kl-1", name: "Alleppey Backwater Shikara Cruise", category: "Nature", duration: 3.0, cost: 900, coords: [9.5015, 76.3422], image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80", desc: "Glide past paddy fields, coconut groves, and village waterways." },
      { id: "kl-2", name: "Fort Kochi Heritage & Fishing Nets", category: "Photography", duration: 2.5, cost: 100, coords: [9.9658, 76.2421], image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80", desc: "Iconic cantilevered fishing nets, spice warehouses, and art cafes." },
      { id: "kl-3", name: "Marari Quiet Beach Sunset", category: "Beaches", duration: 2.0, cost: 0, coords: [9.6009, 76.2983], image: "https://images.unsplash.com/photo-1580818135730-ebd11086660b?auto=format&fit=crop&w=600&q=80", desc: "Unspoiled fishing village beach with soft sand and swaying palms." },
      { id: "kl-4", name: "Kerala Sadhya & Seafood Tasting", category: "Food", duration: 1.5, cost: 500, coords: [9.4981, 76.3388], image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80", desc: "Appam, coconut stew, and Karimeen Pollichathu pearl-spot fish." }
    ]
  },
  {
    id: "shimla",
    name: "Shimla",
    location: "Himachal Pradesh",
    region: "North India",
    category: "Mountains",
    tags: ["Mountains", "Nature", "Historical places", "Relaxation"],
    dailyBudget: 3600,
    season: "March – June & Dec – Feb",
    avgDuration: 3,
    popularity: 89,
    coords: [31.1048, 77.1734],
    description: "Classic Himalayan ridge town featuring colonial Neo-Gothic architecture, pine-scented toy train rides, and panoramic Jakhu viewpoints.",
    images: [
      "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Take the UNESCO Kalka–Shimla heritage toy train for scenic viaduct views.",
      "Mall Road is pedestrian-only; use the HPTDC lift from Cart Road."
    ],
    attractions: [
      { id: "sh-1", name: "The Ridge & Christ Church Walk", category: "Historical places", duration: 2.0, cost: 0, coords: [31.1046, 77.1752], image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=600&q=80", desc: "Open mountain promenade with sweeping snow-peak vistas." },
      { id: "sh-2", name: "Jakhu Hill & Temple Ropeway", category: "Religious places", duration: 2.0, cost: 450, coords: [31.1008, 77.1844], image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=600&q=80", desc: "Highest peak in Shimla reachable via cable car through pine canopy." },
      { id: "sh-3", name: "Kufri Cedar Trails", category: "Nature", duration: 3.0, cost: 500, coords: [31.0979, 77.2678], image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=600&q=80", desc: "High-altitude Himalayan nature park and apple orchard overlooks." }
    ]
  },
  {
    id: "mount-abu",
    name: "Mount Abu",
    location: "Rajasthan",
    region: "West India",
    category: "Nature",
    tags: ["Nature", "Religious places", "Relaxation", "Photography"],
    dailyBudget: 3100,
    season: "October – April",
    avgDuration: 2,
    popularity: 86,
    coords: [24.5926, 72.7156],
    description: "Rajasthan's only hill station, set on a cool granite plateau in the Aravalli Range with exquisite marble Dilwara Temples and Nakki Lake.",
    images: [
      "https://images.unsplash.com/photo-1623050804066-42b0b4b60b63?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Dilwara Temples open to tourists from 12:00 PM to 5:00 PM; phones/cameras stay outside.",
      "Reach Sunset Point 45 minutes early for golden horizon views."
    ],
    attractions: [
      { id: "ma-1", name: "Dilwara Jain Temples", category: "Religious places", duration: 2.0, cost: 0, coords: [24.6093, 72.7228], image: "https://images.unsplash.com/photo-1623050804066-42b0b4b60b63?auto=format&fit=crop&w=600&q=80", desc: "World-renowned 11th-century hand-carved white marble ceilings." },
      { id: "ma-2", name: "Nakki Lake Boating & Promenade", category: "Relaxation", duration: 1.5, cost: 250, coords: [24.5944, 72.7077], image: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=600&q=80", desc: "Serene boulder-rimmed hill lake ideal for evening pedal boating." },
      { id: "ma-3", name: "Guru Shikhar Peak", category: "Nature", duration: 2.0, cost: 100, coords: [24.6499, 72.7764], image: "https://images.unsplash.com/photo-1623050804066-42b0b4b60b63?auto=format&fit=crop&w=600&q=80", desc: "Highest point of the Aravalli Range at 1,722 meters." }
    ]
  },
  {
    id: "statue-of-unity",
    name: "Statue of Unity (Kevadia)",
    location: "Gujarat",
    region: "West India",
    category: "Historical",
    tags: ["Historical places", "Photography", "Nature", "Relaxation"],
    dailyBudget: 3200,
    season: "October – March",
    avgDuration: 2,
    popularity: 90,
    coords: [21.8380, 73.7191],
    description: "Home to the world's tallest statue (182m) overlooking the Narmada River, surrounded by Valley of Flowers, Jungle Safari, and laser projection shows.",
    images: [
      "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Pre-book Viewing Gallery tickets online; closed on Mondays for maintenance.",
      "Use free electric shuttle buses connecting all Ekta Nagar attractions."
    ],
    attractions: [
      { id: "su-1", name: "Statue of Unity Viewing Gallery", category: "Historical places", duration: 2.5, cost: 380, coords: [21.8380, 73.7191], image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=600&q=80", desc: "153m high observation deck gazing across Sardar Sarovar Dam." },
      { id: "su-2", name: "Valley of Flowers & Riverfront", category: "Nature", duration: 1.5, cost: 100, coords: [21.8422, 73.7225], image: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=600&q=80", desc: "17 km stretch of vibrant floral gardens along the Narmada bank." },
      { id: "su-3", name: "Evening Laser Projection Show", category: "Photography", duration: 1.0, cost: 0, coords: [21.8365, 73.7201], image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=600&q=80", desc: "Illuminated storytelling projected onto the monument after dusk." }
    ]
  },
  {
    id: "jaisalmer",
    name: "Jaisalmer",
    location: "Rajasthan",
    region: "West India",
    category: "Adventure",
    tags: ["Adventure", "Historical places", "Photography", "Food"],
    dailyBudget: 3700,
    season: "November – February",
    avgDuration: 3,
    popularity: 92,
    coords: [26.9157, 70.9083],
    description: "The Golden City rises out of the Thar Desert with a living honey-sandstone fort, intricate havelis, and starry desert dune camps.",
    images: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Choose Khuri or quiet non-touristy Sam dune zones for peaceful stargazing.",
      "Stay one night inside Jaisalmer Fort and one night in a desert camp."
    ],
    attractions: [
      { id: "js-1", name: "Sonar Quila (Jaisalmer Fort)", category: "Historical places", duration: 2.5, cost: 250, coords: [26.9124, 70.9126], image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80", desc: "Living 12th-century golden fortress filled with temples and rooftop cafes." },
      { id: "js-2", name: "Sam Sand Dunes Sunset Safari", category: "Adventure", duration: 3.5, cost: 1100, coords: [26.8286, 70.5364], image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80", desc: "Thar Desert jeep safari, sunset photography, and folk bonfire dinner." },
      { id: "js-3", name: "Patwon Ki Haveli", category: "Photography", duration: 1.5, cost: 200, coords: [26.9159, 70.9144], image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80", desc: "Cluster of five intricately carved merchant mansions." }
    ]
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    location: "West Bengal",
    region: "East India",
    category: "Mountains",
    tags: ["Nature", "Photography", "Relaxation", "Food"],
    dailyBudget: 3400,
    season: "March – May & Oct – Dec",
    avgDuration: 3,
    popularity: 88,
    coords: [27.0410, 88.2663],
    description: "Emerald terraced tea estates, misty Himalayan ridge walks, heritage steam locomotives, and sunrise views over Kangchenjunga.",
    images: [
      "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Leave at 4:00 AM for Tiger Hill sunrise so you don't miss Kangchenjunga's first glow.",
      "Book a guided tea-tasting tour at Happy Valley Tea Estate."
    ],
    attractions: [
      { id: "dj-1", name: "Tiger Hill Kangchenjunga Sunrise", category: "Photography", duration: 2.0, cost: 200, coords: [26.9951, 88.2847], image: "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=600&q=80", desc: "Iconic dawn viewpoint facing the world's third-highest peak." },
      { id: "dj-2", name: "Happy Valley Tea Estate Tour", category: "Nature", duration: 2.0, cost: 300, coords: [27.0475, 88.2572], image: "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=600&q=80", desc: "Walk lush organic tea slopes and sample first-flush Darjeeling brews." },
      { id: "dj-3", name: "Batasia Loop & Ghum Toy Train", category: "Historical places", duration: 2.0, cost: 800, coords: [27.0180, 88.2478], image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=600&q=80", desc: "Spiral railway track looping through landscaped mountain gardens." }
    ]
  },
  {
    id: "munnar",
    name: "Munnar",
    location: "Kerala",
    region: "South India",
    category: "Nature",
    tags: ["Nature", "Photography", "Relaxation", "Adventure"],
    dailyBudget: 3900,
    season: "September – May",
    avgDuration: 3,
    popularity: 93,
    coords: [10.0889, 77.0595],
    description: "Rolling velvet-green tea plantations, cloud-kissed Western Ghats peaks, cardamom forests, and serene reservoir lakes.",
    images: [
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80"
    ],
    tips: [
      "Morning mist clears between 8:30 AM and 11:30 AM—best window for Kolukkumalai & Eravikulam.",
      "Pick up fresh green cardamom and artisanal chocolate from local cooperatives."
    ],
    attractions: [
      { id: "mu-1", name: "Eravikulam National Park", category: "Nature", duration: 3.0, cost: 400, coords: [10.1983, 77.0504], image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80", desc: "Shola grasslands home to the endangered Nilgiri Tahr and Anamudi views." },
      { id: "mu-2", name: "Kolukkumalai Tea Estate Sunrise", category: "Photography", duration: 3.0, cost: 800, coords: [10.0792, 77.2194], image: "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=600&q=80", desc: "World's highest orthodox tea plantation above a sea of clouds." },
      { id: "mu-3", name: "Mattupetty Dam & Echo Point", category: "Relaxation", duration: 2.0, cost: 150, coords: [10.1066, 77.1238], image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80", desc: "Tranquil hill reservoir framed by eucalyptus woods." }
    ]
  }
];

export const BUDGET_MULTIPLIERS = {
  Economy: 0.78,
  Standard: 1.0,
  Luxury: 1.65
};

export const BUDGET_SPLIT_RATIOS = {
  Transportation: 0.24,
  Accommodation: 0.36,
  Food: 0.18,
  Activities: 0.14,
  Shopping: 0.05,
  Other: 0.03
};
