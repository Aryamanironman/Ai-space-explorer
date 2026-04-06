import { useState } from 'react';
import StarField from './components/StarField';
import CustomCursor from './components/CustomCursor';
import HUDOverlay from './components/HUDOverlay';
import PlanetSystem from './components/PlanetSystem';
import AISpiritOrb from './components/AISpiritOrb';
import ConstellationCanvas from './components/ConstellationCanvas';
import AsteroidGame from './components/AsteroidGame';
import APODViewer from './components/APODViewer';

export default function App() {
  const [constellationMode, setConstellationMode] = useState(false);
  const [asteroidMode, setAsteroidMode] = useState(false);

  const toggleConstellation = () => {
    setConstellationMode(v => !v);
    if (asteroidMode) setAsteroidMode(false);
  };

  const toggleAsteroid = () => {
    setAsteroidMode(v => !v);
    if (constellationMode) setConstellationMode(false);
  };

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ cursor: 'none', background: '#020010' }}
    >
      {/* Layer 0 — Background */}
      <StarField />

      {/* Layer 1 — Solar System (always visible unless in asteroid mode full attention) */}
      {!asteroidMode && (
        <PlanetSystem />
      )}

      {/* Layer 2 — Constellation drawing mode */}
      <ConstellationCanvas
        active={constellationMode}
        onToggle={toggleConstellation}
      />

      {/* Layer 3 — Asteroid dodge game */}
      <AsteroidGame
        active={asteroidMode}
        onToggle={toggleAsteroid}
      />

      {/* Layer 4 — NASA APOD viewer */}
      <APODViewer />

      {/* Layer 5 — AI Spirit Orb (always on top) */}
      <AISpiritOrb />

      {/* Layer 6 — HUD */}
      <HUDOverlay
        constellationActive={constellationMode}
        asteroidActive={asteroidMode}
      />

      {/* Layer 7 — Custom Cursor */}
      <CustomCursor />

      {/* Intro hint — fades after 5s */}
      <IntroHint hidden={constellationMode || asteroidMode} />
    </div>
  );
}

function IntroHint({ hidden }) {
  const [visible, setVisible] = useState(true);

  // Auto-hide after 7 seconds
  useState(() => {
    const t = setTimeout(() => setVisible(false), 7000);
    return () => clearTimeout(t);
  });

  if (!visible || hidden) return null;

  return (
    <div
      className="fixed bottom-16 left-1/2 -translate-x-1/2 text-center pointer-events-none"
      style={{ zIndex: 35, animation: 'slideInUp 0.6s ease 1s both' }}
    >
      <div className="glass-panel px-6 py-3 flex gap-6">
        <Hint icon="🪐" text="Click planets to explore" />
        <Hint icon="✦" text="Draw constellations" />
        <Hint icon="🚀" text="Dodge asteroids" />
        <Hint icon="✨" text="Chat with COSMO" />
      </div>
    </div>
  );
}

function Hint({ icon, text }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xl">{icon}</span>
      <span className="font-orbitron text-xs text-gray-400">{text}</span>
    </div>
  );
}
