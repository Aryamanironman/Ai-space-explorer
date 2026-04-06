/**
 * NASA API Utility
 * Uses DEMO_KEY for public access (rate limited: 30 req/hour, 50 req/day)
 * Set VITE_NASA_API_KEY in .env for higher limits
 */

const NASA_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY';
const NASA_BASE = 'https://api.nasa.gov';

/**
 * Astronomy Picture of the Day
 */
export async function getAPOD() {
  try {
    const res = await fetch(`${NASA_BASE}/planetary/apod?api_key=${NASA_KEY}`);
    if (!res.ok) throw new Error('NASA APOD fetch failed');
    return await res.json();
  } catch (e) {
    console.warn('NASA APOD failed:', e.message);
    return null;
  }
}

/**
 * Near Earth Objects (Asteroids) for today
 */
export async function getNearEarthObjects() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const res = await fetch(
      `${NASA_BASE}/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${NASA_KEY}`
    );
    if (!res.ok) throw new Error('NASA NEO fetch failed');
    const data = await res.json();
    const neos = data.near_earth_objects?.[today] || [];
    return neos.slice(0, 5).map(neo => ({
      id: neo.id,
      name: neo.name,
      diameter: neo.estimated_diameter?.kilometers?.estimated_diameter_max?.toFixed(2),
      speed: neo.close_approach_data?.[0]?.relative_velocity?.kilometers_per_hour,
      hazardous: neo.is_potentially_hazardous_asteroid
    }));
  } catch (e) {
    console.warn('NASA NEO failed:', e.message);
    return [];
  }
}

/**
 * Static planet data enriched with NASA imagery paths
 */
export const PLANETS = [
  {
    id: 'mercury',
    name: 'Mercury',
    color: '#b5b5b5',
    glowColor: 'rgba(181,181,181,0.6)',
    size: 40,
    orbitRadius: 120,
    orbitSpeed: 0.8,
    fact: 'Mercury is the smallest planet and closest to the Sun. A year on Mercury is just 88 Earth days!',
    emoji: '⚫',
    gradient: ['#8a8a8a', '#d4d4d4', '#6b6b6b'],
  },
  {
    id: 'venus',
    name: 'Venus',
    color: '#e8cda0',
    glowColor: 'rgba(232,205,160,0.6)',
    size: 58,
    orbitRadius: 200,
    orbitSpeed: 0.6,
    fact: 'Venus is the hottest planet with temperatures reaching 880°F (471°C). It rotates backwards!',
    emoji: '🟡',
    gradient: ['#c4a265', '#f0deb4', '#9e7d45'],
  },
  {
    id: 'earth',
    name: 'Earth',
    color: '#4fa3e0',
    glowColor: 'rgba(79,163,224,0.6)',
    size: 60,
    orbitRadius: 290,
    orbitSpeed: 0.45,
    fact: 'Earth is the only known planet harboring life. Over 70% of its surface is covered by water!',
    emoji: '🌍',
    gradient: ['#1a6d9e', '#4fa3e0', '#2fa851'],
  },
  {
    id: 'mars',
    name: 'Mars',
    color: '#c1440e',
    glowColor: 'rgba(193,68,14,0.6)',
    size: 50,
    orbitRadius: 380,
    orbitSpeed: 0.35,
    fact: 'Mars hosts Olympus Mons, the largest volcano in the solar system — nearly 3x the height of Everest!',
    emoji: '🔴',
    gradient: ['#8b2e08', '#c1440e', '#e05a1c'],
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    color: '#c88b3a',
    glowColor: 'rgba(200,139,58,0.6)',
    size: 90,
    orbitRadius: 490,
    orbitSpeed: 0.2,
    fact: 'Jupiter\'s Great Red Spot is a storm that has been raging for over 400 years. It\'s larger than Earth!',
    emoji: '🟠',
    gradient: ['#9e6520', '#e0a855', '#8e4b18'],
  },
  {
    id: 'saturn',
    name: 'Saturn',
    color: '#e4d191',
    glowColor: 'rgba(228,209,145,0.6)',
    size: 80,
    orbitRadius: 600,
    orbitSpeed: 0.15,
    fact: 'Saturn\'s rings are made of ice and rock, stretching up to 282,000 km wide but only ~10m thick!',
    emoji: '🪐',
    gradient: ['#c4a832', '#f0e4a0', '#a08828'],
    hasRings: true,
  },
];
