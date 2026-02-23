export interface Article {
  id: string
  title: string
  excerpt: string
  category: string
  readTime: string
  date: string
  slug: string
}

export const learningArticles: Article[] = [
  {
    id: '1',
    title: 'Getting Started with Stock Trading',
    excerpt: 'Learn the basics of stock trading, including how to read stock charts, understand market orders, and make your first trade.',
    category: 'Beginner',
    readTime: '5 min',
    date: '2024-02-10',
    slug: 'getting-started-stock-trading',
  },
  {
    id: '2',
    title: 'Understanding ETFs: A Comprehensive Guide',
    excerpt: 'Discover what ETFs are, how they work, and why they might be a good addition to your investment portfolio.',
    category: 'Intermediate',
    readTime: '8 min',
    date: '2024-02-08',
    slug: 'understanding-etfs-guide',
  },
  {
    id: '3',
    title: 'Technical Analysis: Reading Stock Charts',
    excerpt: 'Master the art of technical analysis by learning how to read candlestick patterns, trend lines, and key indicators.',
    category: 'Advanced',
    readTime: '12 min',
    date: '2024-02-05',
    slug: 'technical-analysis-reading-charts',
  },
  {
    id: '4',
    title: 'Diversification: Building a Balanced Portfolio',
    excerpt: 'Learn why diversification is crucial and how to build a well-balanced investment portfolio across different sectors.',
    category: 'Intermediate',
    readTime: '7 min',
    date: '2024-02-03',
    slug: 'diversification-balanced-portfolio',
  },
  {
    id: '5',
    title: 'Risk Management Strategies for Traders',
    excerpt: 'Understand essential risk management techniques to protect your capital and maximize long-term returns.',
    category: 'Advanced',
    readTime: '10 min',
    date: '2024-02-01',
    slug: 'risk-management-strategies',
  },
  {
    id: '6',
    title: 'Understanding Market Indices',
    excerpt: 'Explore what market indices are, how they are calculated, and what they tell us about the overall market.',
    category: 'Beginner',
    readTime: '6 min',
    date: '2024-01-28',
    slug: 'understanding-market-indices',
  },
]

export const categories = ['All', 'Beginner', 'Intermediate', 'Advanced']
