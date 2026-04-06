import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAPOD } from '../utils/nasa';
import { playPop } from '../utils/sound';

/**
 * APODViewer — NASA Astronomy Picture of the Day
 * Shown as a floating cinematic card
 */
export default function APODViewer() {
  const [apod, setApod] = useState(null);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    getAPOD().then(data => {
      if (data) setApod(data);
    });
  }, []);

  if (!apod) return null;

  return (
    <>
      {/* Trigger button */}
      <motion.button
        onClick={() => { playPop(); setOpen(o => !o); }}
        className="fixed font-orbitron text-xs px-4 py-2 rounded-xl"
        style={{
          top: 24,
          right: 24,
          background: 'rgba(10,0,37,0.8)',
          border: '1px solid rgba(255,165,0,0.4)',
          color: '#ffa500',
          boxShadow: '0 0 20px rgba(255,165,0,0.15)',
          zIndex: 40,
          cursor: 'pointer',
        }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,165,0,0.3)' }}
        whileTap={{ scale: 0.95 }}
        animate={{ boxShadow: ['0 0 15px rgba(255,165,0,0.15)', '0 0 25px rgba(255,165,0,0.3)', '0 0 15px rgba(255,165,0,0.15)'] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        📡 NASA APOD
      </motion.button>

      {/* APOD Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed glass-panel overflow-hidden"
            style={{
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: Math.min(600, window.innerWidth - 40),
              maxHeight: '80vh',
              zIndex: 70,
              display: 'flex',
              flexDirection: 'column',
            }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            {/* Close */}
            <button
              onClick={() => { playPop(); setOpen(false); }}
              className="absolute top-4 right-4 z-10 text-gray-400 hover:text-white transition-colors text-2xl leading-none"
            >×</button>

            {/* Image */}
            {apod.media_type === 'image' && !imgError ? (
              <div className="relative overflow-hidden" style={{ height: 280, flexShrink: 0 }}>
                {!loaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-8 h-8 border-2 border-orange-400 border-t-transparent rounded-full"
                    />
                  </div>
                )}
                <img
                  src={apod.url}
                  alt={apod.title}
                  className="w-full h-full object-cover"
                  style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.5s' }}
                  onLoad={() => setLoaded(true)}
                  onError={() => setImgError(true)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020010] via-transparent to-transparent" />
              </div>
            ) : (
              <div
                className="flex items-center justify-center text-6xl"
                style={{ height: 120, background: 'rgba(255,165,0,0.05)', flexShrink: 0 }}
              >
                🌌
              </div>
            )}

            {/* Content */}
            <div className="p-6 overflow-y-auto flex-1">
              <p className="font-orbitron text-orange-400 text-xs mb-2">📡 NASA · ASTRONOMY PICTURE OF THE DAY</p>
              <h2 className="font-orbitron text-white text-lg font-bold mb-1">{apod.title}</h2>
              <p className="text-gray-400 text-xs mb-3">{apod.date} {apod.copyright && `· © ${apod.copyright}`}</p>
              <p className="text-gray-300 text-sm leading-relaxed line-clamp-6">{apod.explanation}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0"
            style={{ background: 'rgba(2,0,16,0.6)', zIndex: 69, backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
