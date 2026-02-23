import { AlertTriangle } from 'lucide-react'

export const metadata = {
  title: 'Disclaimer - ITPDAQ',
}

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <AlertTriangle className="w-10 h-10 text-yellow-600" />
          <h1 className="text-4xl font-bold">Disclaimer</h1>
        </div>

        <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-300 dark:border-yellow-800 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-yellow-800 dark:text-yellow-400 mb-4">
            IMPORTANT: Risk Disclosure
          </h2>
          <p className="text-yellow-900 dark:text-yellow-300 text-lg">
            Trading and investing in financial markets involves substantial risk of loss and is not suitable for every investor. 
            Please carefully consider your financial situation and risk tolerance before making any investment decisions.
          </p>
        </div>

        <div className="bg-white dark:bg-fintech-card rounded-xl p-8 border border-gray-200 dark:border-fintech-border space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">Investment Risk</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              All investments carry risk of loss. The value of your investments can go down as well as up, and you may get back less than you invested. 
              Past performance is not indicative of future results. Market conditions can change rapidly and unpredictably.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Not Financial Advice</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Information provided on this platform is for informational and educational purposes only and should not be considered as financial, investment, tax, or legal advice. 
              We do not recommend specific securities or investment strategies. Always consult with qualified financial professionals before making investment decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Market Data Accuracy</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              While we strive to provide accurate and timely market data, we cannot guarantee the accuracy, completeness, or timeliness of any information displayed. 
              Market data may be delayed or contain errors. Always verify information before making trading decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">No Guaranteed Returns</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              There are no guaranteed returns in investing. All projections, estimates, and performance data are hypothetical and should not be relied upon as accurate predictions of future performance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Regulatory Compliance</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Users are responsible for ensuring their investment activities comply with applicable laws and regulations in their jurisdiction. 
              Tax implications vary by individual circumstances and location - consult with tax professionals as needed.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Trading Risks</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Trading in stocks, options, futures, forex, and other financial instruments involves significant risk. Leverage can amplify both gains and losses. 
              You should only trade with money you can afford to lose. Be aware of margin requirements, volatility risks, and liquidity constraints.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Third-Party Information</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Company names, stock tickers, logos, and trademarks referenced on this platform are the property of their respective owners. 
              Their use does not imply endorsement or affiliation with ITPDAQ.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              ITPDAQ and its affiliates shall not be held liable for any investment losses, damages, or consequences arising from the use of this platform or reliance on information provided herein. 
              Users acknowledge and accept all risks associated with their investment decisions.
            </p>
          </section>

          <div className="mt-8 pt-6 border-t-2 border-yellow-300 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-lg">
            <p className="text-yellow-900 dark:text-yellow-200 font-semibold">
              By using ITPDAQ, you acknowledge that you have read, understood, and agree to this disclaimer. 
              You understand that investing involves risk and that you are solely responsible for your investment decisions.
            </p>
          </div>

          <div className="text-sm text-gray-500 dark:text-gray-500">
            Last updated: February 17, 2026
          </div>
        </div>
      </div>
    </div>
  )
}
