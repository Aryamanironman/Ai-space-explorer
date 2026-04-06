import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { nameConstellation } from '../utils/ai';
import { playStarConnect, playPop } from '../utils/sound';

/**
 * ConstellationCanvas — users click/drag to connect star points
 * AI names and describes the resulting constellation
 */

const STARS = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: 8 + Math.random() * 84, // % of screen width
  y: 10 + Math.random() * 80,
  size: Math.random() * 4 + 2,
  brightness: Math.random() * 0.5 + 0.5,
}));

export default function ConstellationCanvas({ active, onToggle }) {
  const svgRef = useRef(null);
  const [connected, setConnected] = useState([]); // array of [star1Id, star2Id]
  const [selectedStars, setSelectedStars] = useState([]);
  const [hoveredStar, setHoveredStar] = useState(null);
  const [constellationName, setConstellationName] = useState('');
  const [loadingName, setLoadingName] = useState(false);
  const [drawMode, setDrawMode] = useState(true);

  const handleStarClick = useCallback(async (star) => {
    if (!active) return;
    setSelectedStars(prev => {
      if (prev.length === 0) {
        playStarConnect(0);
        return [star];
      }
      if (prev.find(s => s.id === star.id)) return prev;
      playStarConnect(prev.length);
      const last = prev[prev.length - 1];
      setConnected(c => [...c, [last.id, star.id]]);
      return [...prev, star];
    });
  }, [active]);

  const handleGetName = async () => {
    if (connected.length < 2) return;
    setLoadingName(true);
    try {
      const name = await nameConstellation(selectedStars.length);
      setConstellationName(name);
      window._cosmoAddMessage?.(name);
    } catch {
      setConstellationName("The Wanderer's Path — a trail of light across the eternal void 🌌");
    }
    setLoadingName(false);
  };

  const handleClear = () => {
    playPop();
    setConnected([]);
    setSelectedStars([]);
    setConstellationName('');
  };

  const getStarPos = (star) => ({
    x: (star.x / 100) * window.innerWidth,
    y: (star.y / 100) * window.innerHeight,
  });

  if (!active) {
    return (
      <motion.button
        onClick={() => { playPop(); onToggle(); }}
        className="fixed font-orbitron text-xs px-4 py-2 rounded-xl"
        style={{
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(10,0,37,0.8)',
          border: '1px solid rgba(0,212,255,0.4)',
          color: '#00d4ff',
          boxShadow: '0 0 20px rgba(0,212,255,0.2)',
          zIndex: 40,
          cursor: 'pointer',
        }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,212,255,0.4)' }}
        whileTap={{ scale: 0.95 }}
      >
        ✦ DRAW CONSTELLATIONS
      </motion.button>
    );
  }

  return (
    <>
      {/* Full-screen SVG constellation layer */}
      <svg
        ref={svgRef}
        className="fixed inset-0 w-full h-full"
        style={{ zIndex: 25, cursor: 'crosshair' }}
      >
        {/* Drawn lines */}
        {connected.map(([a, b], i) => {
          const starA = STARS.find(s => s.id === a);
          const starB = STARS.find(s => s.id === b);
          if (!starA || !starB) return null;
          const posA = getStarPos(starA);
          const posB = getStarPos(starB);
          return (
            <motion.line
              key={i}
              x1={posA.x} y1={posA.y}
              x2={posB.x} y2={posB.y}
              stroke="rgba(0, 212, 255, 0.6)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
            />
          );
        })}

        {/* Star points */}
        {STARS.map(star => {
          const pos = getStarPos(star);
          const isSelected = selectedStars.find(s => s.id === star.id);
          const isHovered = hoveredStar === star.id;
          return (
            <g key={star.id}>
              {/* Glow */}
              {(isSelected || isHovered) && (
                <circle
                  cx={pos.x} cy={pos.y}
                  r={star.size * 4}
                  fill={isSelected ? 'rgba(0,212,255,0.15)' : 'rgba(255,255,255,0.1)'}
                />
              )}
              <motion.circle
                cx={pos.x} cy={pos.y}
                r={isSelected ? star.size + 3 : star.size}
                fill={isSelected ? '#00d4ff' : `rgba(255,255,255,${star.brightness})`}
                stroke={isSelected ? 'rgba(0,212,255,0.8)' : 'none'}
                strokeWidth="1"
                style={{ cursor: 'pointer' }}
                onClick={() => handleStarClick(star)}
                onMouseEnter={() => setHoveredStar(star.id)}
                onMouseLeave={() => setHoveredStar(null)}
                animate={isSelected ? { r: [star.size + 3, star.size + 5, star.size + 3] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </g>
          );
        })}
      </svg>

      {/* Controls */}
      <motion.div
        className="fixed glass-panel"
        style={{
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          padding: '12px 20px',
          display: 'flex',
          gap: 12,
          alignItems: 'center',
        }}
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <span className="font-orbitron text-cyan-400 text-xs">✦ {selectedStars.length} stars linked</span>
        <button
          onClick={() => { playPop(); handleGetName(); }}
          disabled={connected.length < 2 || loadingName}
          className="font-orbitron text-xs px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-500/40 text-cyan-300 disabled:opacity-40 transition-colors"
        >
          {loadingName ? '🌌 Naming...' : '✨ AI Name It'}
        </button>
        <button
          onClick={handleClear}
          className="font-orbitron text-xs px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/40 border border-red-500/40 text-red-300 transition-colors"
        >
          ✗ Clear
        </button>
        <button
          onClick={() => { playPop(); onToggle(); }}
          className="font-orbitron text-xs px-3 py-1.5 rounded-lg bg-gray-500/20 hover:bg-gray-500/40 border border-gray-500/40 text-gray-300 transition-colors"
        >
          ✗ Exit
        </button>
      </motion.div>

      {/* Constellation Name reveal */}
      <AnimatePresence>
        {constellationName && (
          <motion.div
            className="fixed glass-panel-purple"
            style={{ top: 80, left: '50%', transform: 'translateX(-50%)', zIndex: 60, padding: '16px 24px', textAlign: 'center', minWidth: 300 }}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <p className="font-orbitron text-purple-400 text-xs mb-2">✨ COSMO NAMED YOUR CONSTELLATION</p>
            <p className="text-white font-semibold leading-relaxed">{constellationName}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hint */}
      {selectedStars.length === 0 && (
        <motion.div
          className="fixed font-orbitron text-xs text-cyan-400/60 text-center"
          style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 24, pointerEvents: 'none' }}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Click stars to connect them ✦ Build your constellation
        </motion.div>
      )}
    </>
  );
}
