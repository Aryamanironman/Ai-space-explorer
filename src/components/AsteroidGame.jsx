import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playAsteroidHit, playPop } from '../utils/sound';

/**
 * AsteroidGame — asteroids fly across the screen, cursor is the ship
 * Detect cursor-asteroid collision, track score, show feedback
 */

const SPAWN_INTERVAL = 2500;
const ASTEROID_DURATION = 5500;

function randomBetween(a, b) { return a + Math.random() * (b - a); }

let nextId = 1;
function spawnAsteroid() {
  const size = randomBetween(20, 55);
  const yStart = randomBetween(10, window.innerHeight - 100);
  const yDrift = randomBetween(-60, 60);
  const speed = randomBetween(ASTEROID_DURATION * 0.6, ASTEROID_DURATION * 1.2);
  const type = Math.random() > 0.7 ? 'crystal' : 'rock';
  return {
    id: nextId++,
    size,
    yStart,
    yDrift,
    speed,
    type,
    rotation: randomBetween(0, 360),
    rotationSpeed: randomBetween(-180, 180),
  };
}

const JOKES = [
  "DODGE! 🚀", "CLOSE ONE! ⚡", "EVASIVE MANEUVERS! 🌀",
  "SPATIAL AWARENESS! 🎯", "ASTRONAUT INSTINCT! 🛸", "THE FORCE IS WITH YOU! ✨"
];

export default function AsteroidGame({ active, onToggle }) {
  const [asteroids, setAsteroids] = useState([]);
  const [cursPos, setCursPos] = useState({ x: -999, y: -999 });
  const [hitCount, setHitCount] = useState(0);
  const [score, setScore] = useState(0);
  const [dodgeMessages, setDodgeMessages] = useState([]);
  const [shieldActive, setShieldActive] = useState(false);
  const spawnerRef = useRef(null);
  const timeoutRef = useRef(null);

  // Track cursor
  useEffect(() => {
    if (!active) return;
    const onMove = (e) => setCursPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [active]);

  // Spawn asteroids
  useEffect(() => {
    if (!active) { setAsteroids([]); return; }
    spawnerRef.current = setInterval(() => {
      setAsteroids(prev => [...prev, spawnAsteroid()]);
    }, SPAWN_INTERVAL);
    // Initial batch
    setAsteroids([spawnAsteroid(), spawnAsteroid()]);
    return () => clearInterval(spawnerRef.current);
  }, [active]);

  // Remove expired asteroids & increment score
  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setAsteroids(prev => {
        const now = Date.now();
        const filtered = prev.filter(a => now - a._spawned < a.speed + 1000);
        if (filtered.length < prev.length) {
          setScore(s => s + (prev.length - filtered.length) * 10);
        }
        return filtered;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [active]);

  // Stamp spawn time when asteroid added
  useEffect(() => {
    setAsteroids(prev => prev.map(a => a._spawned ? a : { ...a, _spawned: Date.now() }));
  }, [asteroids.length]);

  // Collision detection
  useEffect(() => {
    if (!active || shieldActive) return;
    const interval = setInterval(() => {
      setAsteroids(prev => {
        let hit = false;
        const surviving = prev.filter(a => {
          // Estimate asteroid's current x position based on animation progress
          if (!a._spawned) return true;
          const elapsed = (Date.now() - a._spawned) / a.speed;
          const currentX = -70 + elapsed * (window.innerWidth + 140);
          const currentY = a.yStart + elapsed * a.yDrift;
          const dx = currentX - cursPos.x;
          const dy = currentY - cursPos.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < a.size / 2 + 12) {
            hit = true;
            return false; // remove hit asteroid
          }
          return true;
        });
        if (hit) {
          playAsteroidHit();
          setHitCount(c => c + 1);
          setShieldActive(true);
          const msg = JOKES[Math.floor(Math.random() * JOKES.length)];
          const mid = Date.now();
          setDodgeMessages(prev => [...prev, { id: mid, text: msg, x: cursPos.x, y: cursPos.y }]);
          setTimeout(() => setDodgeMessages(prev => prev.filter(m => m.id !== mid)), 1500);
          clearTimeout(timeoutRef.current);
          timeoutRef.current = setTimeout(() => setShieldActive(false), 1200);
        }
        return surviving;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [active, cursPos, shieldActive]);

  if (!active) {
    return (
      <motion.button
        onClick={() => { playPop(); onToggle(); }}
        className="fixed font-orbitron text-xs px-4 py-2 rounded-xl"
        style={{
          bottom: 24,
          right: 24,
          background: 'rgba(10,0,37,0.8)',
          border: '1px solid rgba(236,72,153,0.4)',
          color: '#ec4899',
          boxShadow: '0 0 20px rgba(236,72,153,0.2)',
          zIndex: 40,
          cursor: 'pointer',
        }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(236,72,153,0.4)' }}
        whileTap={{ scale: 0.95 }}
      >
        🚀 ASTEROID DODGE
      </motion.button>
    );
  }

  return (
    <>
      {/* Asteroid flash on hit */}
      {shieldActive && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{ background: 'rgba(255,50,50,0.08)', zIndex: 30 }}
        />
      )}

      {/* Flying asteroids */}
      {asteroids.map(a => (
        <motion.div
          key={a.id}
          className="fixed pointer-events-none"
          style={{
            left: -80,
            top: a.yStart,
            zIndex: 22,
            fontSize: a.size,
            lineHeight: 1,
            userSelect: 'none',
          }}
          animate={{
            x: window.innerWidth + 160,
            y: a.yDrift,
            rotate: a.rotationSpeed,
          }}
          transition={{ duration: a.speed / 1000, ease: 'linear' }}
        >
          {a.type === 'crystal' ? '💎' : '☄️'}
        </motion.div>
      ))}

      {/* HUD */}
      <motion.div
        className="fixed glass-panel font-orbitron"
        style={{ top: 24, left: 24, zIndex: 50, padding: '10px 18px', display: 'flex', gap: 20, alignItems: 'center' }}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div>
          <p className="text-xs text-pink-400">SCORE</p>
          <p className="text-xl text-white">{score}</p>
        </div>
        <div>
          <p className="text-xs text-red-400">HITS</p>
          <p className="text-xl text-white">{hitCount}</p>
        </div>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
          style={{
            background: shieldActive ? 'rgba(255,0,0,0.3)' : 'rgba(0,212,255,0.2)',
            border: `1px solid ${shieldActive ? 'rgba(255,0,0,0.6)' : 'rgba(0,212,255,0.4)'}`,
            transition: 'all 0.3s',
          }}
        >
          {shieldActive ? '💥' : '🛸'}
        </div>
        <button
          onClick={() => { onToggle(); setScore(0); setHitCount(0); setAsteroids([]); }}
          className="text-xs text-gray-400 hover:text-white ml-2 transition-colors"
        >
          [EXIT]
        </button>
      </motion.div>

      {/* Dodge messages */}
      {dodgeMessages.map(m => (
        <motion.div
          key={m.id}
          className="fixed font-orbitron text-sm font-bold text-pink-400 pointer-events-none score-pop"
          style={{ left: m.x, top: m.y, zIndex: 70, transform: 'translate(-50%, -50%)' }}
        >
          {m.text}
        </motion.div>
      ))}

      {/* Cursor ship indicator */}
      <motion.div
        className="fixed pointer-events-none text-2xl"
        style={{
          left: cursPos.x,
          top: cursPos.y,
          zIndex: 60,
          transform: 'translate(-50%, -50%)',
          filter: shieldActive ? 'hue-rotate(180deg)' : 'none',
          transition: 'filter 0.3s',
        }}
        animate={shieldActive ? { scale: [1, 1.3, 1] } : { scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        🚀
      </motion.div>
    </>
  );
}
