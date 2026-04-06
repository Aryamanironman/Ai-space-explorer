import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PLANETS } from '../utils/nasa';
import { explainPlanet } from '../utils/ai';
import { playHoverSound, playClickSound } from '../utils/sound';

/**
 * PlanetSystem — renders orbiting planets around a sun
 * Clicking a planet zooms in and shows NASA data + AI explanation
 */
export default function PlanetSystem({ containerRef }) {
  const [center, setCenter] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [angles, setAngles] = useState(() => PLANETS.map(() => Math.random() * Math.PI * 2));
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [aiText, setAiText] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const [ripples, setRipples] = useState([]);

  // Animate orbits
  useEffect(() => {
    let rafId;
    const animate = () => {
      setAngles(prev => prev.map((angle, i) => angle + PLANETS[i].orbitSpeed * 0.003));
      rafId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Handle resize
  useEffect(() => {
    const onResize = () => setCenter({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handlePlanetClick = useCallback(async (planet, e) => {
    e.stopPropagation();
    playClickSound();
    
    // Ripple effect
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const id = Date.now();
    setRipples(prev => [...prev, { id, x: cx, y: cy, color: planet.glowColor }]);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 800);

    setSelectedPlanet(planet);
    setAiText('');
    setLoadingAI(true);
    try {
      const reply = await explainPlanet(planet.name, planet.fact);
      setAiText(reply);
      window._cosmoAddMessage?.(`I just learned about ${planet.name}! ${reply}`);
    } catch {
      setAiText("The cosmic signal is weak... but this planet is magnificent!");
    }
    setLoadingAI(false);
  }, []);

  return (
    <>
      {/* Ripple effects */}
      {ripples.map(r => (
        <motion.div
          key={r.id}
          className="fixed rounded-full pointer-events-none"
          style={{
            left: r.x,
            top: r.y,
            width: 20,
            height: 20,
            border: `2px solid ${r.color}`,
            transform: 'translate(-50%, -50%)',
            zIndex: 20,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 8, opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      ))}

      {/* Sun */}
      <motion.div
        className="fixed rounded-full pointer-events-none"
        style={{
          left: center.x,
          top: center.y,
          width: 60,
          height: 60,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle at 40% 40%, #fff7b0, #ffa500, #ff4500)',
          boxShadow: '0 0 40px rgba(255,165,0,0.8), 0 0 80px rgba(255,100,0,0.4), 0 0 120px rgba(255,50,0,0.2)',
          zIndex: 10,
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Sun corona rings */}
        {[80, 100, 130].map((size, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              inset: -(size - 60) / 2,
              border: `1px solid rgba(255, 140, 0, ${0.3 - i * 0.08})`,
            }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.1, 0.5] }}
            transition={{ duration: 2 + i * 0.5, repeat: Infinity }}
          />
        ))}
      </motion.div>

      {/* Orbit rings */}
      {PLANETS.map((planet) => (
        <div
          key={`orbit-${planet.id}`}
          className="fixed rounded-full pointer-events-none"
          style={{
            left: center.x - planet.orbitRadius,
            top: center.y - planet.orbitRadius,
            width: planet.orbitRadius * 2,
            height: planet.orbitRadius * 2,
            border: '1px solid rgba(255,255,255,0.06)',
            zIndex: 5,
          }}
        />
      ))}

      {/* Planets */}
      {PLANETS.map((planet, i) => {
        const x = center.x + Math.cos(angles[i]) * planet.orbitRadius;
        const y = center.y + Math.sin(angles[i]) * planet.orbitRadius;

        return (
          <motion.div
            key={planet.id}
            className="fixed planet-hover"
            style={{
              left: x,
              top: y,
              zIndex: 15,
              transform: 'translate(-50%, -50%)',
            }}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            onMouseEnter={() => playHoverSound()}
            onClick={(e) => handlePlanetClick(planet, e)}
          >
            {/* Planet body */}
            <div
              style={{
                width: planet.size,
                height: planet.size,
                borderRadius: '50%',
                background: `radial-gradient(circle at 35% 30%, ${planet.gradient[1]}, ${planet.gradient[0]} 50%, ${planet.gradient[2]})`,
                boxShadow: `0 0 ${planet.size * 0.4}px ${planet.glowColor}, 0 0 ${planet.size * 0.8}px ${planet.glowColor.replace('0.6', '0.2')}`,
                position: 'relative',
              }}
            >
              {/* Saturn rings */}
              {planet.hasRings && (
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%) rotateX(70deg)',
                    width: planet.size * 2.2,
                    height: planet.size * 2.2,
                    borderRadius: '50%',
                    border: `${planet.size * 0.12}px solid rgba(228,209,145,0.5)`,
                    boxShadow: `0 0 10px rgba(228,209,145,0.3)`,
                    pointerEvents: 'none',
                  }}
                />
              )}
              {/* Planet shine */}
              <div
                style={{
                  position: 'absolute',
                  top: '15%',
                  left: '15%',
                  width: '30%',
                  height: '25%',
                  background: 'rgba(255,255,255,0.25)',
                  borderRadius: '50%',
                  filter: 'blur(4px)',
                }}
              />
            </div>

            {/* Planet label */}
            <div
              className="absolute left-1/2 font-orbitron text-xs whitespace-nowrap"
              style={{
                top: planet.size + 6,
                transform: 'translateX(-50%)',
                color: planet.color,
                textShadow: `0 0 8px ${planet.color}`,
                opacity: 0.8,
                fontSize: '10px',
              }}
            >
              {planet.name}
            </div>
          </motion.div>
        );
      })}

      {/* Planet Info Panel */}
      <AnimatePresence>
        {selectedPlanet && (
          <motion.div
            key="planet-panel"
            className="fixed glass-panel planet-card"
            style={{
              top: 80,
              right: 24,
              width: 320,
              zIndex: 60,
              padding: '20px',
              borderColor: selectedPlanet.glowColor.replace('0.6', '0.4'),
              boxShadow: `0 0 30px ${selectedPlanet.glowColor.replace('0.6', '0.3')}`,
            }}
            initial={{ opacity: 0, x: 40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedPlanet(null)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors text-xl"
            >×</button>

            {/* Planet preview */}
            <div className="flex items-center gap-4 mb-4">
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: `radial-gradient(circle at 35% 30%, ${selectedPlanet.gradient[1]}, ${selectedPlanet.gradient[0]} 50%, ${selectedPlanet.gradient[2]})`,
                  boxShadow: `0 0 20px ${selectedPlanet.glowColor}`,
                  flexShrink: 0,
                }}
              />
              <div>
                <h2
                  className="font-orbitron text-xl font-bold"
                  style={{ color: selectedPlanet.color, textShadow: `0 0 10px ${selectedPlanet.color}` }}
                >
                  {selectedPlanet.name}
                </h2>
                <p className="text-gray-400 text-xs mt-1">Solar System Planet</p>
              </div>
            </div>

            {/* NASA Fact */}
            <div
              className="mb-4 p-3 rounded-xl text-sm text-gray-300 leading-relaxed"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <p className="text-xs text-cyan-400 font-orbitron mb-1">📡 NASA FACT</p>
              {selectedPlanet.fact}
            </div>

            {/* AI Explanation */}
            <div
              className="p-3 rounded-xl text-sm text-purple-200 leading-relaxed min-h-[80px] flex items-start"
              style={{ background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.2)' }}
            >
              <p className="text-xs text-purple-400 font-orbitron mb-1 shrink-0 mr-2">✨ COSMO:</p>
              {loadingAI ? (
                <div className="flex gap-1 pt-1">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              ) : (
                <span>{aiText}</span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
