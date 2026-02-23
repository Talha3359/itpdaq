'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, TrendingUp, Shield, BarChart3, Zap, Award, Globe } from 'lucide-react'
import MarketTicker from '@/components/MarketTicker'
import StockCard from '@/components/StockCard'
import { topStocks, marketIndices } from '@/data/stocks'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const { t } = useTranslation()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])
  
  return (
    <>
      {/* Market Ticker */}
      <MarketTicker />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-fintech-dark via-fintech-darker to-fintech-dark dark:from-fintech-darker dark:via-fintech-dark dark:to-fintech-darker text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-700/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fadeIn">
              {isMounted ? t('hero.title') : 'Invest Smarter with'}{' '}
              <span className="gradient-text">ITPDAQ</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-fadeIn">
              {isMounted ? t('hero.subtitle') : 'Your comprehensive investment and trading platform. Explore markets, build portfolios, and achieve your financial goals.'}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeIn">
              <Link 
                href="/signup" 
                className="group px-8 py-4 bg-primary-600 hover:bg-primary-700 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/50 flex items-center justify-center gap-2"
              >
                {isMounted ? t('hero.startButton') : 'Start Exploring'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/markets" 
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg font-semibold text-lg transition-all duration-300 border border-white/20"
              >
                {isMounted ? t('hero.marketsButton') : 'View Markets'}
              </Link>
            </div>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {marketIndices.slice(0, 4).map((index) => (
                <div key={index.symbol} className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div className="text-gray-400 text-sm mb-1">{index.name}</div>
                  <div className="text-xl font-bold">{index.value.toLocaleString()}</div>
                  <div className={`text-sm font-semibold ${index.change >= 0 ? 'text-success-light' : 'text-danger-light'}`}>
                    {index.change >= 0 ? '+' : ''}{index.changePercent}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-fintech-darker">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose ITPDAQ?</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A comprehensive platform designed for modern investors and traders
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<TrendingUp className="w-8 h-8" />}
              title="Real-Time Market Data"
              description="Live market data visualization with interactive charts and analytics"
            />
            <FeatureCard 
              icon={<Shield className="w-8 h-8" />}
              title="Secure Platform"
              description="Enterprise-grade security with advanced authentication and session management"
            />
            <FeatureCard 
              icon={<BarChart3 className="w-8 h-8" />}
              title="Advanced Charts"
              description="Professional trading charts and technical analysis tools"
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8" />}
              title="Lightning Fast"
              description="Built with Next.js for optimal performance and user experience"
            />
            <FeatureCard 
              icon={<Award className="w-8 h-8" />}
              title="Educational"
              description="Learn trading concepts with comprehensive resources and guides"
            />
            <FeatureCard 
              icon={<Globe className="w-8 h-8" />}
              title="Global Markets"
              description="Browse stocks, ETFs, and crypto from around the world"
            />
          </div>
        </div>
      </section>

      {/* Top Stocks Section */}
      <section className="py-20 dark:bg-fintech-dark">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Trending Stocks</h2>
              <p className="text-gray-600 dark:text-gray-400">Most active stocks today</p>
            </div>
            <Link 
              href="/stocks" 
              className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-2"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topStocks.slice(0, 8).map((stock) => (
              <StockCard key={stock.symbol} stock={stock} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Create your free account and start trading today
          </p>
          <Link 
            href="/signup"
            className="inline-block px-8 py-4 bg-white text-primary-600 hover:bg-gray-100 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-gray-100 dark:bg-fintech-card border-t dark:border-fintech-border">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            <strong>Disclaimer:</strong> Investment and trading involve risk of loss. 
            Past performance does not guarantee future results. Please see our full disclaimer for more information.
          </p>
        </div>
      </section>
    </>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="card-hover bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
      <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  )
}
