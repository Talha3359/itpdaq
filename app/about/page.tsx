import { Users, Target, Award, Lightbulb } from 'lucide-react'

export const metadata = {
  title: 'About - ITPDAQ',
  description: 'Learn about ITPDAQ - Investment and Trading Platform',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About ITPDAQ</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            A modern fintech platform providing comprehensive investment and trading solutions. 
            Built with cutting-edge technology to deliver the best user experience.
          </p>
        </div>

        {/* Mission */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-xl text-primary-100">
              To empower investors with professional-grade trading tools and market insights, 
              making sophisticated financial services accessible to everyone.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard
              icon={<Users className="w-8 h-8" />}
              title="User-Focused"
              description="Building tools that put our users' needs first"
            />
            <ValueCard
              icon={<Target className="w-8 h-8" />}
              title="Transparency"
              description="Clear, honest communication and fair pricing"
            />
            <ValueCard
              icon={<Award className="w-8 h-8" />}
              title="Excellence"
              description="Delivering quality in every aspect of our platform"
            />
            <ValueCard
              icon={<Lightbulb className="w-8 h-8" />}
              title="Innovation"
              description="Modern technology stack and cutting-edge features"
            />
          </div>
        </div>

        {/* What We Offer */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">What We Offer</h2>
          <div className="space-y-6">
            <FeatureRow
              title="Real-Time Market Data"
              description="Access live market data and advanced charting tools to make informed investment decisions."
            />
            <FeatureRow
              title="Portfolio Management"
              description="Powerful tools to track, analyze, and optimize your investment portfolio."
            />
            <FeatureRow
              title="Educational Resources"
              description="Comprehensive learning materials covering investment strategies and market analysis."
            />
            <FeatureRow
              title="Modern Platform"
              description="Intuitive, responsive design that works seamlessly across all your devices."
            />
          </div>
        </div>

        {/* Tech Stack */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-fintech-card rounded-2xl p-8 border border-gray-200 dark:border-fintech-border">
            <h2 className="text-2xl font-bold mb-6 text-center">Built With Modern Technology</h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="font-bold mb-2">Next.js 14</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">React framework with App Router</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">TypeScript</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Type-safe development</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Tailwind CSS</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Utility-first styling</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Recharts</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Beautiful data visualization</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">SQLite</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Lightweight database</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Lucide React</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Beautiful icons</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border text-center">
      <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4">
        {icon}
      </div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
    </div>
  )
}

function FeatureRow({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
      <h3 className="font-bold text-xl mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  )
}
