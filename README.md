# ITPDAQ - Investment and Trading Platform

A modern fintech platform for stock trading, market data visualization, and investment management.

**ITP** = Investment and Trading Platform  
**DAQ** = Dealers Automated Quotations

## 🚀 Features

- **Market Overview**: Real-time market data and indices
- **Stock Listings**: Browse stocks, ETFs, and cryptocurrencies
- **Portfolio Dashboard**: Track and manage your investments
- **Watchlist**: Monitor your favorite stocks
- **Educational Resources**: Learn about trading and investing
- **Dark/Light Mode**: Professional fintech UI theme
- **Responsive Design**: Works on desktop, tablet, and mobile

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Database**: SQLite (authentication only)
- **Icons**: Lucide React

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the platform.

## 📁 Project Structure

```
app/                    # Next.js app directory (routes)
├── layout.tsx         # Root layout
├── page.tsx           # Homepage
├── markets/           # Market overview
├── stocks/            # Stock listings
├── dashboard/         # Protected dashboard
├── login/             # Authentication
└── ...

components/            # Reusable React components
├── Navbar.tsx
├── Footer.tsx
├── StockCard.tsx
└── ...

data/                  # Data files
├── stocks.ts
├── indices.ts
└── portfolio.ts

lib/                   # Utilities and helpers
└── db.ts             # Database setup
```

## 🔐 Authentication

- Email + Password authentication
- SQLite database
- Session-based security
- Protected dashboard routes

## 🎨 Design

Modern fintech platform design with focus on:
- Clean, data-focused layouts
- Professional color palette
- Smooth animations and transitions
- Accessibility best practices

## 📄 License

MIT License

## 👨‍💻 About

A comprehensive investment and trading platform built with modern web technologies.
