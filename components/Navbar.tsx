'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, Sun, Moon, User, LogOut, LayoutDashboard, Globe, Check } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { useTranslation } from 'react-i18next'
import { languages } from '@/lib/i18n'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [user, setUser] = useState<{ email: string } | null>(null)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Check if user is logged in
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.user) setUser(data.user)
      })
      .catch(() => {})
  }, [])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
    window.location.href = '/'
  }

  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode)
    setLangMenuOpen(false)
  }

  const currentLang = languages.find(lang => lang.code === i18n.language) || languages[0]

  const navLinks = [
    { href: '/markets', label: 'Markets', key: 'nav.markets' },
    { href: '/stocks', label: 'Stocks', key: 'nav.stocks' },
    { href: '/etfs', label: 'ETFs', key: 'nav.etfs' },
    { href: '/crypto', label: 'Crypto', key: 'nav.crypto' },
    { href: '/learn', label: 'Learn', key: 'nav.learn' },
    { href: '/pricing', label: 'Pricing', key: 'nav.pricing' },
  ]

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 dark:bg-fintech-dark/95 backdrop-blur-md shadow-lg' 
        : 'bg-white dark:bg-fintech-dark'
    } border-b border-gray-200 dark:border-fintech-border`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/itpdaq.png"
              alt="ITPDAQ Logo"
              width={160}
              height={40}
              className="h-10 w-auto group-hover:opacity-90 transition-opacity"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors hover:text-primary-600 dark:hover:text-primary-400 ${
                  pathname === link.href
                    ? 'text-primary-600 dark:text-primary-400'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {isMounted ? t(link.key) : link.label}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-fintech-card transition-colors flex items-center gap-2"
                aria-label="Change language"
              >
                <Globe className="w-5 h-5" />
                <span className="hidden sm:inline text-sm font-medium">{currentLang.flag}</span>
              </button>
              
              {langMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setLangMenuOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-fintech-card rounded-lg shadow-xl border border-gray-200 dark:border-fintech-border z-50 max-h-96 overflow-y-auto">
                    <div className="p-2">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => changeLanguage(lang.code)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                            i18n.language === lang.code
                              ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                              : 'hover:bg-gray-100 dark:hover:bg-fintech-darker'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-xl">{lang.flag}</span>
                            <span className="font-medium">{lang.name}</span>
                          </span>
                          {i18n.language === lang.code && (
                            <Check className="w-4 h-4" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-fintech-card transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>

            {/* User Menu or Auth Buttons */}
            {user ? (
              <div className="hidden lg:flex items-center gap-3">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  {isMounted ? t('nav.dashboard') : 'Dashboard'}
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-fintech-card rounded-lg transition-colors"
                  aria-label="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="hidden lg:flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-4 py-2 font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {isMounted ? t('nav.login') : 'Login'}
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
                >
                  {isMounted ? t('nav.signup') : 'Sign Up'}
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-fintech-card transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 dark:border-fintech-border">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                      : 'hover:bg-gray-100 dark:hover:bg-fintech-card'
                  }`}
                >
                  {isMounted ? t(link.key) : link.label}
                </Link>
              ))}
              
              <div className="border-t border-gray-200 dark:border-fintech-border my-2"></div>
              
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-3 bg-primary-600 text-white rounded-lg font-medium text-center"
                  >
                    {isMounted ? t('nav.dashboard') : 'Dashboard'}
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout()
                      setIsOpen(false)
                    }}
                    className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-fintech-card rounded-lg font-medium text-left"
                  >
                    {isMounted ? t('nav.logout') : 'Logout'}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-fintech-card rounded-lg font-medium"
                  >
                    {isMounted ? t('nav.login') : 'Login'}
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-3 bg-primary-600 text-white rounded-lg font-medium text-center"
                  >
                    {isMounted ? t('nav.signup') : 'Sign Up'}
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
