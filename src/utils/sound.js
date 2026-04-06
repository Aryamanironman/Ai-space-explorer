// sound.js - Web Audio API Synthesizer for procedural space sounds
const AudioContext = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioContext();

// Ensure audio context resumes after first user interaction
window.addEventListener('click', () => {
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}, { once: true });

function playTone(freq, type, duration, vol, envelope = 'fade') {
  if (audioCtx.state === 'suspended') return;

  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
  
  if (envelope === 'fade') {
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  } else if (envelope === 'bell') {
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(vol, audioCtx.currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  }

  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

export function playHoverSound() {
  playTone(400 + Math.random() * 200, 'sine', 0.1, 0.02, 'fade');
}

export function playClickSound() {
  playTone(200, 'sine', 0.4, 0.1, 'bell');
  setTimeout(() => playTone(300, 'triangle', 0.3, 0.05, 'fade'), 50);
}

export function playStarConnect(index = 0) {
  // Ascending musical scale for connecting stars
  const baseFreq = 440; // A4
  const scale = [0, 2, 4, 7, 9, 12, 14, 16]; // Major pentatonic + octave
  const noteIdx = index % scale.length;
  const freq = baseFreq * Math.pow(2, scale[noteIdx] / 12);
  
  playTone(freq, 'sine', 0.6, 0.05, 'bell');
  playTone(freq * 2, 'triangle', 0.3, 0.02, 'fade');
}

export function playAsteroidHit() {
  // Noise burst for explosion
  if (audioCtx.state === 'suspended') return;
  const bufferSize = audioCtx.sampleRate * 0.5; // 0.5 seconds
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noiseSource = audioCtx.createBufferSource();
  noiseSource.buffer = buffer;

  const lowpass = audioCtx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(800, audioCtx.currentTime);
  lowpass.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.5);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);

  noiseSource.connect(lowpass);
  lowpass.connect(gain);
  gain.connect(audioCtx.destination);
  
  noiseSource.start();
}

export function playOrbChatOpen() {
  playTone(600, 'sine', 0.5, 0.03, 'bell');
  setTimeout(() => playTone(800, 'sine', 0.6, 0.03, 'bell'), 100);
  setTimeout(() => playTone(1200, 'sine', 0.8, 0.02, 'fade'), 200);
}

export function playPop() {
  playTone(800 + Math.random() * 400, 'sine', 0.1, 0.03, 'bell');
}
