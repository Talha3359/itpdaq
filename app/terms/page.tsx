export const metadata = {
  title: 'Terms of Service - ITPDAQ',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        
        <div className="prose dark:prose-invert max-w-none bg-white dark:bg-fintech-card rounded-xl p-8 border border-gray-200 dark:border-fintech-border space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 dark:text-gray-300">
              By accessing and using ITPDAQ, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Platform Services</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              ITPDAQ provides:
            </p>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
              <li>Access to financial market data and analysis</li>
              <li>Portfolio management and tracking tools</li>
              <li>Educational content about trading and investing</li>
              <li>Market research and investment resources</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. User Responsibilities</h2>
            <p className="text-gray-700 dark:text-gray-300">
              Users agree to use ITPDAQ services responsibly and in compliance with all applicable laws. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Investment Disclaimer</h2>
            <p className="text-gray-700 dark:text-gray-300">
              Investment and trading involve substantial risk of loss. Information provided on this platform is for informational purposes only and should not be considered as investment advice. Always consult with qualified financial professionals before making investment decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Account Security</h2>
            <p className="text-gray-700 dark:text-gray-300">
              You are responsible for maintaining the security of your account credentials. ITPDAQ employs industry-standard security measures to protect user data and transactions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Intellectual Property</h2>
            <p className="text-gray-700 dark:text-gray-300">
              All content, features, and functionality on ITPDAQ, including but not limited to text, graphics, logos, and software, are the property of ITPDAQ and are protected by international copyright, trademark, and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Disclaimer of Warranties</h2>
            <p className="text-gray-700 dark:text-gray-300">
              The platform is provided on an &quot;as is&quot; and &quot;as available&quot; basis. ITPDAQ makes no warranties, expressed or implied, regarding the operation of the platform or the information, content, materials, or products included on the platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
            <p className="text-gray-700 dark:text-gray-300">
              ITPDAQ and its affiliates shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Changes to Terms</h2>
            <p className="text-gray-700 dark:text-gray-300">
              We reserve the right to modify these terms at any time. Changes become effective immediately upon posting. Continued use of the platform after changes constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Contact Information</h2>
            <p className="text-gray-700 dark:text-gray-300">
              For questions about these Terms, contact us at support@itpdaq.com.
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
