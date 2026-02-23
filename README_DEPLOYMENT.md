# ITPDAQ - Investment and Trading Platform

A modern, full-stack fintech platform built with Next.js 14, featuring real-time market data, comprehensive admin dashboard, Stripe payment integration, and multi-language support.

## Features

### User Features
- 📈 **Real-time Market Data** - Live market data visualization with interactive charts
- 💼 **Portfolio Management** - Build and track investment portfolios
- 🔐 **Secure Authentication** - User registration and login with session management
- 💳 **Stripe Integration** - Secure payment processing for subscriptions
- 🌍 **20 Languages** - Full multilingual support with automatic language detection
- 🌓 **Dark/Light Mode** - Theme switching for comfortable viewing
- 📱 **Responsive Design** - Optimized for all screen sizes

### Admin Portal
- 👥 **User Management** - View and manage all registered users
- 💰 **Payment Records** - Track all transactions and revenue
- 📊 **Analytics Dashboard** - Real-time statistics and insights
- 🔒 **Secure Access** - Dedicated admin authentication system
- 📥 **Data Export** - Export users and payments to CSV

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, SQLite (better-sqlite3)
- **Authentication**: iron-session, bcryptjs
- **Payments**: Stripe
- **Internationalization**: i18next, react-i18next
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd itpdaq
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```bash
cp .env.example .env.local
```

4. Update environment variables in `.env.local`:
```env
SESSION_SECRET=your_super_secret_session_password_at_least_32_characters_long
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Admin Access

The admin portal is available at `/admin`. Default credentials are automatically created:

- **Email**: admin@itpdaq.com
- **Password**: @Abc123456

**⚠️ IMPORTANT**: Change these credentials in production by modifying `lib/db.ts`

## Project Structure

```
itpdaq/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard pages
│   ├── api/               # API routes
│   │   ├── admin/        # Admin API endpoints
│   │   ├── auth/         # User authentication
│   │   └── stripe/       # Stripe integration
│   ├── dashboard/         # User dashboard
│   ├── login/            # Login page
│   └── signup/           # Registration page
├── components/            # React components
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── ThemeProvider.tsx
│   └── I18nProvider.tsx
├── lib/                   # Utility libraries
│   ├── db.ts             # Database setup
│   ├── session.ts        # Session management
│   └── i18n.ts           # Internationalization
├── locales/              # Translation files (20 languages)
├── public/               # Static assets
│   ├── itpdaq.png       # Main logo
│   └── adminpanel.png   # Admin logo
└── data/                 # Mock data for development
```

## Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint
```

## Supported Languages

English, Spanish, French, German, Italian, Portuguese, Russian, Chinese, Japanese, Korean, Arabic, Hindi, Dutch, Swedish, Turkish, Polish, Vietnamese, Thai, Indonesian, Hebrew

## Stripe Integration

### Setup Webhook

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Login to Stripe CLI: `stripe login`
3. Forward webhooks to local: `stripe listen --forward-to localhost:3000/api/stripe/webhook`
4. Copy the webhook signing secret to `.env.local`

### Test Cards

- Success: 4242 4242 4242 4242
- Decline: 4000 0000 0000 0002

## Database

The application uses SQLite with better-sqlite3. The database file (`itpdaq.db`) is automatically created on first run.

### Schema

- **users**: User accounts with subscription info
- **payments**: Payment transaction records

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy

**Note**: SQLite is not suitable for serverless environments. For production, migrate to PostgreSQL, MySQL, or MongoDB.

### Manual Deployment

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## Security Considerations

- [ ] Change admin credentials before deploying
- [ ] Use strong SESSION_SECRET (32+ characters)
- [ ] Use production Stripe keys
- [ ] Enable HTTPS in production
- [ ] Configure proper CORS policies
- [ ] Implement rate limiting
- [ ] Regular security audits

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For support, email support@itpdaq.com or open an issue in the repository.

---

Built with ❤️ using Next.js and TypeScript
