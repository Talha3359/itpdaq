# ITPDAQ Setup Guide

Complete setup instructions for the ITPDAQ fintech platform.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn**
- **Git** (optional, for version control)

## 🚀 Quick Start

### 1. Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Recharts (for charts)
- bcryptjs (for password hashing)
- better-sqlite3 (for database)
- iron-session (for authentication)
- Lucide React (for icons)

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and set your session secret:

```env
SESSION_SECRET=your_secure_random_string_at_least_32_characters_long
NODE_ENV=development
```

> **Important:** Generate a strong random string for `SESSION_SECRET` in production.

### 3. Run Development Server

```bash
npm run dev
```

The application will start at [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
itpdaq/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles
│   ├── api/                 # API routes
│   │   └── auth/           # Authentication endpoints
│   ├── markets/            # Markets page
│   ├── stocks/             # Stocks pages
│   ├── etfs/               # ETFs page
│   ├── crypto/             # Crypto page
│   ├── learn/              # Learning resources
│   ├── pricing/            # Pricing page
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   ├── login/              # Login page
│   ├── signup/             # Signup page
│   ├── dashboard/          # Protected dashboard
│   │   ├── portfolio/      # Portfolio view
│   │   ├── watchlist/      # Watchlist
│   │   └── activity/       # Activity/transactions
│   ├── search/             # Search page
│   ├── privacy/            # Privacy policy
│   ├── terms/              # Terms of service
│   └── disclaimer/         # Disclaimer
├── components/              # React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ThemeProvider.tsx
│   ├── MarketTicker.tsx
│   ├── StockCard.tsx
│   └── StockChart.tsx
├── data/                    # Data files
│   ├── stocks.ts
│   ├── etfs.ts
│   ├── crypto.ts
│   ├── portfolio.ts
│   └── learn.ts
├── lib/                     # Utilities
│   ├── db.ts               # Database functions
│   └── session.ts          # Session management
├── public/                  # Static assets
│   └── images/             # Images (add your own)
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript config
├── next.config.js          # Next.js config
└── package.json            # Dependencies

```

## 🔐 Authentication

The platform uses SQLite for user authentication:

- **Database:** `itpdaq.db` (auto-created on first run)
- **Password Hashing:** bcryptjs
- **Session Management:** iron-session

### Create an Account

1. Navigate to `/signup`
2. Enter email, password, and name
3. Submit the form
4. You'll be automatically logged in and redirected to dashboard

### Login

1. Navigate to `/login`
2. Enter your email and password
3. Submit to access your dashboard

## 📊 Features

### Public Pages
- **Homepage:** Hero section, features, trending stocks
- **Markets:** Market indices, top gainers/losers, most active
- **Stocks:** Browse and search stocks with filtering
- **ETFs:** View popular ETFs with categories
- **Crypto:** Top cryptocurrencies (UI only)
- **Learn:** Educational articles about trading
- **Pricing:** Subscription pricing plans

### Dashboard (Protected)
- **Overview:** Portfolio summary, charts, quick actions
- **Portfolio:** Detailed holdings view with performance
- **Watchlist:** Track favorite stocks
- **Activity:** Transaction history

### Features
- 🌓 Dark/Light mode toggle
- 📱 Fully responsive design
- 📊 Interactive charts (Recharts)
- 🔍 Search functionality
- 🎨 Modern fintech UI/UX
- ♿ Accessible components

## 🎨 Customization

### Colors

Edit [tailwind.config.ts](tailwind.config.ts#L11-L30) to customize the color palette:

```typescript
colors: {
  primary: { /* Your brand colors */ },
  fintech: { /* Dark theme colors */ },
}
```

### Data Files

Update data in the `data/` directory:
- `stocks.ts` - Stock listings and market indices
- `etfs.ts` - ETF data
- `crypto.ts` - Cryptocurrency data
- `portfolio.ts` - Portfolio holdings and transactions
- `learn.ts` - Educational articles

### Images

Add your images to `public/images/` and reference them using Next.js `<Image />`:

```tsx
import Image from 'next/image'

<Image src="/images/your-image.jpg" alt="Description" width={500} height={300} />
```

## 🚨 Important Notes

### Security

For production deployment:
1. Use a strong `SESSION_SECRET`
2. Enable HTTPS
3. Set `NODE_ENV=production`
4. Review security settings in `next.config.js`
5. Consider additional security measures

## 🐛 Troubleshooting

### Database Errors

If you encounter SQLite errors:
```bash
# Delete the database and restart
rm itpdaq.db
npm run dev
```

### Port Already in Use

If port 3000 is taken:
```bash
# Run on a different port
npm run dev -- -p 3001
```

### Build Errors

Clear Next.js cache:
```bash
rm -rf .next
npm run dev
```

### Module Not Found

Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📝 Development Tips

### Hot Reload

Next.js automatically reloads when you save files. If it doesn't:
1. Check the terminal for errors
2. Restart the dev server
3. Clear browser cache

### TypeScript

The project uses TypeScript for type safety. If you see type errors:
- Check [tsconfig.json](tsconfig.json)
- Run `npm run build` to see all type errors

### Styling

Uses Tailwind CSS utility classes. Key classes:
- `bg-fintech-dark` - Dark background
- `text-primary-600` - Primary color text
- `card-hover` - Card hover effect
- See [globals.css](app/globals.css) for custom classes

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to:
- Netlify
- Railway
- Render
- Digital Ocean
- AWS
- Self-hosted server

Make sure to:
- Set environment variables
- Configure build command: `npm run build`
- Set start command: `npm start`
- Ensure Node.js 18+ is available

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [Recharts](https://recharts.org)

## 🤝 Support

For questions or issues:
- Review the code and comments
- Check Next.js documentation
- Examine the data structure in `data/` folder

## ⚖️ License

MIT License. Use responsibly.

---

**Note:** Always ensure compliance with financial regulations when operating a trading platform.
