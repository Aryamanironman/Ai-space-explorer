import { motion } from 'framer-motion';

/**
 * HUD Overlay — persistent top-bar with title and mode indicators
 */
export default function HUDOverlay({ constellationActive, asteroidActive }) {
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-30 flex items-center px-6 py-4 pointer-events-none"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Title */}
      <div className="flex items-baseline gap-3">
        <h1 className="font-orbitron font-black text-2xl neon-text-blue tracking-widest">
          COSMIC
        </h1>
        <h1 className="font-orbitron font-black text-2xl neon-text-purple tracking-widest">
          PLAYGROUND
        </h1>
      </div>

      {/* Mode badges */}
      <div className="ml-6 flex gap-2">
        {constellationActive && (
          <motion.span
            className="font-orbitron text-xs px-2 py-1 rounded-lg"
            style={{ background: 'rgba(0,212,255,0.15)', border: '1px solid rgba(0,212,255,0.4)', color: '#00d4ff' }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            ✦ CONSTELLATION MODE
          </motion.span>
        )}
        {asteroidActive && (
          <motion.span
            className="font-orbitron text-xs px-2 py-1 rounded-lg"
            style={{ background: 'rgba(236,72,153,0.15)', border: '1px solid rgba(236,72,153,0.4)', color: '#ec4899' }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            🚀 DODGE MODE
          </motion.span>
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Live indicator */}
      <div className="flex items-center gap-2">
        <motion.div
          className="w-2 h-2 rounded-full bg-green-400"
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span className="font-orbitron text-xs text-green-400">LIVE</span>
      </div>
    </motion.div>
  );
}
