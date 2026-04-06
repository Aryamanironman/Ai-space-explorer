import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { askAI } from '../utils/ai';
import { playOrbChatOpen, playPop, playHoverSound } from '../utils/sound';

/**
 * AISpiritOrb — the floating AI companion that follows cursor
 * Click to open chat; it responds conversationally
 */
export default function AISpiritOrb() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hey! I'm COSMO ✨ Your cosmic guide. Click a planet, draw a constellation, or just ask me anything about the universe!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [orbPos, setOrbPos] = useState({ x: window.innerWidth - 100, y: window.innerHeight / 2 });
  const targetRef = useRef({ x: window.innerWidth - 100, y: window.innerHeight / 2 });
  const currentPosRef = useRef({ x: window.innerWidth - 100, y: window.innerHeight / 2 });
  const orbRef = useRef(null);
  const chatEndRef = useRef(null);
  const rafRef = useRef(null);

  // Orb follows cursor slowly
  useEffect(() => {
    const onMove = (e) => {
      const dx = e.clientX - targetRef.current.x;
      const dy = e.clientY - targetRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      // Only follow if cursor is nearby
      if (dist > 150) {
        targetRef.current = {
          x: e.clientX - dx / dist * 120,
          y: e.clientY - dy / dist * 120,
        };
      }
    };
    window.addEventListener('mousemove', onMove);

    const animate = () => {
      currentPosRef.current.x += (targetRef.current.x - currentPosRef.current.x) * 0.03;
      currentPosRef.current.y += (targetRef.current.y - currentPosRef.current.y) * 0.03;
      setOrbPos({ ...currentPosRef.current });
      rafRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Auto scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = useCallback(async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    playPop();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    try {
      const reply = await askAI(userMsg);
      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'ai', text: "The cosmic signal got disrupted! 🌌 Try again?" }]);
    }
    setLoading(false);
  }, [input, loading]);

  const handleKey = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  // Expose addMessage for other components to use
  useEffect(() => {
    window._cosmoAddMessage = (text) => {
      setMessages(prev => [...prev, { role: 'ai', text }]);
      setChatOpen(true);
    };
    return () => { delete window._cosmoAddMessage; };
  }, []);

  return (
    <>
      {/* Spirit Orb */}
      <motion.div
        style={{
          position: 'fixed',
          left: orbPos.x,
          top: orbPos.y,
          zIndex: 50,
          transform: 'translate(-50%, -50%)',
        }}
        animate={{ scale: chatOpen ? 0.9 : 1 }}
      >
        <motion.div
          className="spirit-orb relative"
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, #e879f9, #a855f7, #4c1d95)',
            cursor: 'pointer',
          }}
          onMouseEnter={() => playHoverSound()}
          onClick={() => {
            if (!chatOpen) playOrbChatOpen();
            else playPop();
            setChatOpen(o => !o);
          }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Inner glow rings */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.4), transparent 60%)' }}
          />
          <motion.div
            className="absolute rounded-full"
            style={{
              inset: -8,
              border: '1px solid rgba(168,85,247,0.4)',
              borderRadius: '50%',
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute rounded-full"
            style={{
              inset: -16,
              border: '1px solid rgba(168,85,247,0.2)',
              borderRadius: '50%',
            }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.1, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
          {/* Face */}
          <div className="absolute inset-0 flex items-center justify-center text-2xl select-none">
            ✨
          </div>
        </motion.div>

        {/* Label */}
        {!chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-orbitron text-purple-300"
          >
            COSMO
          </motion.div>
        )}
      </motion.div>

      {/* Chat Panel */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            key="chat"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', damping: 20 }}
            className="glass-panel-purple fixed z-50"
            style={{
              bottom: 100,
              right: 24,
              width: 340,
              maxHeight: 440,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-purple-500/20">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-purple-700 flex items-center justify-center text-sm">✨</div>
              <div>
                <p className="font-orbitron text-sm text-purple-300">COSMO</p>
                <p className="text-xs text-gray-500">Your Space Spirit Guide</p>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="ml-auto text-gray-500 hover:text-white transition-colors text-lg"
              >×</button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ maxHeight: 300 }}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'ai' ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'ai'
                        ? 'bg-purple-900/50 border border-purple-500/30 text-purple-100'
                        : 'bg-blue-600/50 border border-blue-400/30 text-white'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex gap-1 pl-2">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-purple-500/20 flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask the cosmos..."
                className="flex-1 bg-purple-900/30 border border-purple-500/30 rounded-xl px-3 py-2 text-sm text-white placeholder-purple-400/50 outline-none focus:border-purple-400/60 transition-colors"
                style={{ cursor: 'text' }}
              />
              <motion.button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                whileTap={{ scale: 0.9 }}
                className="px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-sm transition-colors"
              >
                ✦
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
