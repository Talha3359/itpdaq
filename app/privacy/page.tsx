export const metadata = {
  title: 'Privacy Policy - ITPDAQ',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        
        <div className="prose dark:prose-invert max-w-none bg-white dark:bg-fintech-card rounded-xl p-8 border border-gray-200 dark:border-fintech-border space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p className="text-gray-700 dark:text-gray-300">
              ITPDAQ (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              We collect the following types of information:
            </p>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
              <li>Account information (email address, name, password)</li>
              <li>Profile and preference settings</li>
              <li>Transaction and trading activity data</li>
              <li>Usage data and analytics</li>
              <li>Device and browser information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-700 dark:text-gray-300">
              We use your information to provide, maintain, and improve our services, including processing transactions, personalizing your experience, communicating with you, ensuring platform security, and complying with legal obligations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Data Storage and Security</h2>
            <p className="text-gray-700 dark:text-gray-300">
              We implement industry-standard security measures to protect your data. All sensitive data is encrypted both in transit and at rest. Passwords are hashed using bcrypt encryption for maximum security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Data Sharing and Disclosure</h2>
            <p className="text-gray-700 dark:text-gray-300">
              We do not sell your personal information. We may share data with service providers, legal authorities when required by law, or in connection with business transfers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Your Rights and Choices</h2>
            <p className="text-gray-700 dark:text-gray-300">
              You have the right to access, correct, or delete your personal data, export your data, opt-out of marketing communications, and request restrictions on data processing. Contact us to exercise these rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Cookies and Tracking</h2>
            <p className="text-gray-700 dark:text-gray-300">
              We use cookies and similar technologies to enhance user experience, maintain sessions, and analyze platform usage. You can control cookie preferences through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Changes to This Policy</h2>
            <p className="text-gray-700 dark:text-gray-300">
              We may update this Privacy Policy periodically. We will notify users of any significant changes via email or platform notification.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Contact Us</h2>
            <p className="text-gray-700 dark:text-gray-300">
              For questions about this Privacy Policy or to exercise your privacy rights, please contact us at support@itpdaq.com.
            </p>
          </section>

          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-fintech-border">
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Last updated: February 17, 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
