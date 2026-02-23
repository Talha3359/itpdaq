'use client'

import { useState } from 'react'
import { learningArticles, categories } from '@/data/learn'
import { BookOpen, Clock } from 'lucide-react'

export default function LearnPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredArticles = selectedCategory === 'All'
    ? learningArticles
    : learningArticles.filter((article) => article.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Learn Trading</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Educational resources to help you understand markets and make informed investment decisions
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-fintech-card border border-gray-300 dark:border-fintech-border hover:bg-gray-50 dark:hover:bg-fintech-darker'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="card-hover bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  article.category === 'Beginner'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : article.category === 'Intermediate'
                    ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                }`}>
                  {article.category}
                </span>
              </div>

              <h2 className="text-xl font-bold mb-3">{article.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                {article.excerpt}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-fintech-border">
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500">
                  <Clock className="w-4 h-4" />
                  {article.readTime}
                </div>
                <button className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center gap-2">
                  Read More
                  <BookOpen className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Educational Notice */}
        <div className="mt-16 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-xl p-8 text-center">
          <BookOpen className="w-12 h-12 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Educational Content Only</h3>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            All learning materials are for educational purposes only and do not constitute financial advice. 
            Always do your own research and consult with financial professionals before making investment decisions.
          </p>
        </div>
      </div>
    </div>
  )
}
