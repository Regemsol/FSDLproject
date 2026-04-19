# 🌿 EcoMart — Sustainable Marketplace

A modern, fully responsive eco-friendly product marketplace built with **React + Vite**. Features a clean nature-inspired design with earthy tones, component-based architecture, and a complete e-commerce flow.

## ✨ Features

- **Home Page** — Hero section, impact metrics, category navigation, featured products, blog preview
- **Product Listing** — Filterable grid with eco score, certification, price, and category filters
- **Product Detail** — Gallery, variants, sustainability profile panel, certifications, reviews
- **Cart & Checkout** — Multi-step flow (Cart → Checkout → Review), promo codes, eco savings summary
- **User Dashboard** — Login/signup, profile, order history, wishlist, eco impact tracker, EcoBox subscription, vendor dashboard
- **Wishlist** — Save and manage favourite products

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Vite | Build tool |
| CSS Modules | Scoped component styles |
| Context API | Cart & wishlist state |

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .module.css
│   ├── Footer.jsx / .module.css
│   ├── ProductCard.jsx / .module.css
│   └── Notification.jsx / .module.css
├── context/
│   └── CartContext.jsx
├── data/
│   └── products.js
├── pages/
│   ├── Home.jsx / .module.css
│   ├── Shop.jsx / .module.css
│   ├── ProductDetail.jsx / .module.css
│   ├── Cart.jsx / .module.css
│   ├── Account.jsx / .module.css
│   └── Wishlist.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ecomart.git
cd ecomart

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## 🌍 Pages & Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/shop` | Product listing with filters |
| `/shop?q=bamboo` | Search results |
| `/shop?category=Zero+Waste` | Category filtered |
| `/product/:id` | Product detail |
| `/cart` | Cart & checkout |
| `/account` | User dashboard |
| `/wishlist` | Saved products |

## 🎨 Design System

- **Fonts**: DM Serif Display (headings) + DM Sans (body)
- **Primary**: `#5a9e2f` (eco green)
- **Dark**: `#1e4209` (forest green)
- **Earth tones**: `#a07850`, `#f7f3ee`
- **Eco scores**: A+ (excellent), A (very good), B+ (good), B (fair)

## 📦 Deploying to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# Add to vite.config.js:
# base: '/ecomart/'

npm run deploy
```

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

## 📄 License

MIT
