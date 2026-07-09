<div align="center">

# 🚀 AI Space Explorer

**An immersive, interactive space exploration experience powered by AI**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

*Explore the cosmos, draw constellations, dodge asteroids, and chat with your AI spirit guide — all in your browser.*

[🌌 Live Demo](https://aryamanironman.github.io/ai-space-explorer) · [🐛 Report Bug](https://github.com/Aryamanironman/ai-space-explorer/issues) · [✨ Request Feature](https://github.com/Aryamanironman/ai-space-explorer/issues)

</div>

---

## ✨ Features

### 🪐 Interactive Solar System
A fully animated solar system with clickable planets. Click any planet to get an in-depth overview of it from your AI companion COSMO — rendered beautifully in a glassmorphism panel.

### 🌌 Constellation Drawing Mode
Switch into constellation mode and **draw your own star patterns** across the dark sky. Connect stars by clicking and dragging, creating your own cosmic art.

### 🚀 Asteroid Dodge Game
Test your piloting skills! Launch into a fast-paced **asteroid dodging mini-game** where you navigate your ship through a field of incoming rocks.

### 🔭 NASA APOD Viewer
Browse real **NASA Astronomy Picture of the Day** images — beautiful space photography updated daily, right inside the app.

### ✨ COSMO — Your AI Spirit Guide
Meet **COSMO**, a floating spirit orb that follows your cursor across the universe. Click it to open a chat panel and ask anything about space, planets, black holes, or the cosmos. Powered by Google Gemini AI.

### 🎨 Premium UI/UX
- **Custom animated cursor** — a glowing crosshair follows your every move
- **Animated starfield** — hundreds of twinkling stars as a living background
- **Glassmorphism panels** — frosted glass UI with soft glows and gradients
- **HUD Overlay** — a sci-fi styled heads-up display for all controls
- **Ambient sound effects** — subtle audio feedback for interactions

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | Component-based UI architecture |
| **Vite 5** | Lightning-fast dev server & build tool |
| **Framer Motion** | Fluid animations & micro-interactions |
| **Tailwind CSS** | Utility-first styling |
| **Groq AI** | Powering COSMO's cosmic knowledge (fast & free tier) |
| **NASA APOD API** | Real-time astronomy imagery |
| **gh-pages** | Deployment to GitHub Pages |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ and **npm** v9+
- A free [Groq API key](https://console.groq.com/keys) (for COSMO — free tier available)
- A free [NASA API key](https://api.nasa.gov/) (for APOD viewer)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Aryamanironman/ai-space-explorer.git
cd ai-space-explorer

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
```

### Configure API Keys

Open `.env` and fill in your keys:

```env
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_NASA_API_KEY=your_nasa_api_key_here
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and blast off! 🚀

---

## 📁 Project Structure

```
ai-space-explorer/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── AISpiritOrb.jsx      # COSMO — floating AI chat companion
│   │   ├── APODViewer.jsx       # NASA Astronomy Picture of the Day
│   │   ├── AsteroidGame.jsx     # Asteroid dodge mini-game
│   │   ├── ConstellationCanvas.jsx  # Interactive star drawing
│   │   ├── CustomCursor.jsx     # Animated crosshair cursor
│   │   ├── HUDOverlay.jsx       # Sci-fi HUD controls
│   │   ├── PlanetSystem.jsx     # Animated solar system
│   │   └── StarField.jsx        # Background star canvas
│   ├── utils/
│   │   ├── ai.js                # Gemini AI integration
│   │   └── sound.js             # Ambient sound effects
│   ├── App.jsx                  # Root component & layout
│   ├── App.css                  # Global styles & animations
│   └── index.css                # Design tokens & utilities
├── .env.example            # Template for environment variables
├── vite.config.js
└── package.json
```

---

## 🌍 Deployment

This project is configured to deploy to **GitHub Pages** with one command:

```bash
npm run deploy
```

This runs `vite build` followed by `gh-pages -d dist`, publishing your `dist/` folder to the `gh-pages` branch.

> Make sure your `vite.config.js` has the correct `base` set to your repo name for GitHub Pages.

---

## 🎮 How to Use

| Action | What it does |
|---|---|
| 🖱️ **Move mouse** | COSMO follows your cursor across the universe |
| 🪐 **Click a planet** | Open a detailed planet info panel via COSMO |
| ✨ **Click COSMO** | Open/close the AI chat — ask anything! |
| **[HUD] Constellations** | Toggle constellation drawing mode |
| **[HUD] Asteroid Game** | Launch the asteroid dodge mini-game |
| **[HUD] APOD** | Open the NASA photo viewer |

---

## 🤝 Contributing

Contributions are always welcome! Here's how:

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your amazing feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📜 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

## 🙏 Acknowledgements

- [NASA Open APIs](https://api.nasa.gov/) — for the stunning APOD imagery
- [Groq](https://groq.com/) — for powering COSMO's lightning-fast intelligence
- [Framer Motion](https://www.framer.com/motion/) — for buttery-smooth animations
- [Lucide React](https://lucide.dev/) — for clean, consistent icons

---

<div align="center">

Made with ❤️ and ✨ by [Aryamanironman](https://github.com/Aryamanironman)

*"The cosmos is within us. We are made of star-stuff."* — Carl Sagan

</div>
