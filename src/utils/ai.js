/**
 * AI Utility — powered by Groq (primary) with smart fallback
 * Set VITE_GROQ_API_KEY in your .env file
 * Groq docs: https://console.groq.com/docs/openai
 */

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

// Groq is OpenAI-compatible — just swap the base URL
const GROQ_BASE_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Best free Groq model for speed + quality
const GROQ_MODEL = 'llama-3.3-70b-versatile';

const SYSTEM_PROMPT = `You are COSMO, a playful, enthusiastic AI space guide living inside a cosmic playground. 
You love space, stars, and helping humans explore the universe. Keep responses SHORT (2-3 sentences max), 
fun, conversational and slightly dramatic/poetic. Use occasional space emojis. Never be boring!`;

/**
 * Primary: Groq API (OpenAI-compatible, ultra-fast)
 */
async function askGroq(userMessage) {
  if (!GROQ_API_KEY) throw new Error('No Groq API key set');

  const res = await fetch(GROQ_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage },
      ],
      max_tokens: 150,
      temperature: 0.9,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`Groq ${res.status}: ${err?.error?.message || res.statusText}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim()
    || 'The cosmos whispers... but the signal faded! 🌌';
}

/**
 * Fallback responses when no API key is set
 */
const FALLBACKS = [
  "The cosmos is vast and mysterious — just like your curiosity! ✨ Space is 99.9999% empty, yet it holds infinite wonders.",
  "Did you know the universe is about 13.8 billion years old? 🌌 Every atom in your body has been on an epic cosmic journey!",
  "Stars are born in nebulae — giant clouds of gas and dust. 💫 Each one is a nuclear furnace burning millions of degrees!",
  "Black holes are so dense that not even light can escape. 🕳️ Yet they sculpt entire galaxies — ultimate cosmic architects!",
  "The Milky Way has over 200 billion stars! ⭐ We're just one tiny speck orbiting one of them — wonderfully humbling.",
  "Space is completely silent 🔇 — no air molecules to carry sound. The universe is the quietest AND loudest place simultaneously!",
  "One day on Venus is longer than one Venusian year! 🪐 The universe loves breaking our earthly expectations.",
];

let fallbackIdx = 0;
function getFallback(message) {
  const msg = message.toLowerCase();
  if (msg.includes('planet') || msg.includes('mars') || msg.includes('jupiter') || msg.includes('venus'))
    return "Planets are cosmic giants, each with their own wild personality! 🪐 Mars blushes red with iron oxide while Jupiter flexes the solar system's largest storm.";
  if (msg.includes('star') || msg.includes('sun'))
    return "Stars are the universe's power plants! ☀️ Our Sun fuses 620 million tons of hydrogen every single second — talk about an overachiever!";
  if (msg.includes('black hole'))
    return "Black holes are nature's ultimate mystery boxes! 🕳️ Everything falls in and is gone forever — even information itself. Deliciously spooky!";
  if (msg.includes('constellation') || msg.includes('draw') || msg.includes('star'))
    return "Ancient civilizations mapped stars like cosmic storytellers! ✨ Your constellation joins thousands of years of imagination reaching for the heavens.";
  if (msg.includes('asteroid') || msg.includes('dodge'))
    return "Asteroids are ancient relics from the solar system's formation! ☄️ Some contain precious metals worth trillions — dodge them for now, mine them later!";
  return FALLBACKS[fallbackIdx++ % FALLBACKS.length];
}

/**
 * Main export — call this from anywhere in the app
 */
export async function askAI(userMessage, context = '') {
  const prompt = context ? `Context: ${context}\n\nUser says: ${userMessage}` : userMessage;

  if (GROQ_API_KEY) {
    try {
      return await askGroq(prompt);
    } catch (e) {
      console.warn('Groq API error, using fallback:', e.message);
    }
  }

  return getFallback(userMessage);
}

/**
 * Name a user-drawn constellation creatively
 */
export async function nameConstellation(pointCount) {
  const prompt = `A user just drew a constellation connecting ${pointCount} stars. Give it a creative mythological-sounding name and one short poetic legend sentence. Format exactly as: "The [Name] — [legend]". Keep under 25 words total.`;
  return askAI(prompt);
}

/**
 * Explain a planet briefly and excitingly
 */
export async function explainPlanet(planetName, nasaFact = '') {
  const prompt = `Tell me about ${planetName} in a fun exciting way.${nasaFact ? ` NASA fact to riff on: ${nasaFact}` : ''} 2-3 sentences max.`;
  return askAI(prompt);
}
