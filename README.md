# 🗡️ Deal Slash Arena — Next-Gen Ecommerce Experience

A game-driven marketplace where **collective buyer behavior influences pricing** and sellers respond through **intelligent deal management tools**. Built with React + Vite.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🎮 Features

### Part A — Consumer Side: Deal Slash Arena
- **Product Detail Page** — Image display, live pricing, countdown timer, participant count
- **Slash Price Interaction** — Animated price reduction with coin reward feedback
- **Live Deal Feed** — Real-time activity stream (joins, slashes, purchases)
- **Coins Wallet** — Earn coins with every slash, boosted by seller multipliers

### Part B — Seller Side: Deal Control Center
- **Unlock More Buyers** — Simulate pricing impact with a slider, then apply live
- **Deal Booster Studio** — Flash Discounts (10% drop), Free Shipping toggle, 2x Reward Multiplier
- **Buyer Intent Map** — Visual breakdown: Ready to Buy, Waiting, Watching, Wishlisted
- **Active Boosts Banner** — Real-time indicator of all active deal modifications

### Bonus — Market Pulse
- **Dual-perspective view** of the same deal pool
  - 🛒 Consumer: *"Only 550 more people needed to unlock $1499!"*
  - 📊 Seller: *"Demand at $1699 has reached 950 buyers."*

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build Tool | Vite 8 |
| State Management | React Context API |
| Icons | Lucide React |
| Styling | Vanilla CSS (Glassmorphism, Gradients, Animations) |
| API | Mock API with simulated latency |

---

## 📁 Project Structure

```
src/
├── api.js                  # Mock API endpoints
├── App.jsx                 # Root component with view switcher
├── main.jsx                # Entry point with context provider
├── index.css               # Global design system & animations
├── context/
│   └── AppContext.jsx       # Centralized state management
└── components/
    ├── ConsumerView.jsx     # Consumer layout
    ├── ProductCard.jsx      # Product detail + slash interaction
    ├── LiveFeed.jsx         # Real-time activity feed
    ├── SellerView.jsx       # Seller layout
    ├── ControlCenter.jsx    # Pricing tools & deal boosters
    ├── IntentMap.jsx        # Buyer intent visualization
    └── MarketPulse.jsx      # Dual-perspective bonus screen
```

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/fungame-project.git
cd fungame-project

# Install dependencies
npm install

# Start dev server
npm run dev
```

---

## 🎯 Mock API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/product` | Fetch product details |
| GET | `/deal-status` | Get current deal state + activity |
| POST | `/join-deal` | Join the collective deal |
| POST | `/slash-price` | Slash the price (1-10 random) |
| POST | `/activate-deal` | Activate deal options |

---

## 📐 Architecture Decisions

- **Shared State via Context**: Both consumer and seller views read/write from the same `AppContext`, so seller actions (flash discounts, price changes) are **immediately reflected** in the consumer view.
- **Gamified UX**: Pulse animations on the Slash button, floating reward toasts, and gradient progress bars make the experience feel like a game, not a store.
- **Glassmorphism Design System**: Custom CSS variables with blur effects and subtle borders for a premium, modern aesthetic.

---

## 📝 License

MIT
