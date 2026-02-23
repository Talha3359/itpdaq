import Link from 'next/link'
import Image from 'next/image'
import { Twitter, Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Platform',
      links: [
        { label: 'Markets', href: '/markets' },
        { label: 'Stocks', href: '/stocks' },
        { label: 'ETFs', href: '/etfs' },
        { label: 'Crypto', href: '/crypto' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Learn', href: '/learn' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Disclaimer', href: '/disclaimer' },
      ],
    },
  ]

  return (
    <footer className="bg-gray-50 dark:bg-fintech-darker border-t border-gray-200 dark:border-fintech-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/itpdaq.png"
                alt="ITPDAQ Logo"
                width={140}
                height={35}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-md">
              A modern fintech platform providing comprehensive investment and trading solutions. 
              Your gateway to global financial markets.
            </p>
            <div className="flex gap-3">
              <SocialLink href="#" icon={<Twitter className="w-5 h-5" />} label="Twitter" />
              <SocialLink href="#" icon={<Github className="w-5 h-5" />} label="GitHub" />
              <SocialLink href="#" icon={<Linkedin className="w-5 h-5" />} label="LinkedIn" />
              <SocialLink href="#" icon={<Mail className="w-5 h-5" />} label="Email" />
            </div>
          </div>

          {/* Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-fintech-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {currentYear} ITPDAQ. All rights reserved.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 text-center md:text-right">
              Trading and investing involves risk. See our <Link href="/disclaimer" className="underline hover:text-primary-600">disclaimer</Link> for more information.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-fintech-card hover:bg-primary-600 dark:hover:bg-primary-600 text-gray-700 dark:text-gray-300 hover:text-white flex items-center justify-center transition-colors"
      aria-label={label}
    >
      {icon}
    </a>
  )
}
