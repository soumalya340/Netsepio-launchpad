"use client";

import Link from "next/link";
import Navbar from "./components/Navbar";
import WalletProvider from "./components/WalletProvider";
import ASCIIText from "./components/ASCIIText";

export default function Home() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <Navbar />
        
        {/* Main Content */}
        <main className="pt-24 pb-20 px-4">
          <div className="max-w-6xl mx-auto">
            {/* Hero Section with ASCII Text */}
            <div className="text-center mb-32 min-h-screen flex flex-col justify-center relative">
              {/* ASCII Text Background */}
              <div className="absolute inset-0 w-full h-full">
                <ASCIIText 
                  text="NETSEPIO"
                  enableWaves={true}
                  asciiFontSize={4}
                />
              </div>
              
            </div>

            {/* Features Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32 py-20">
              {/* Pool Launch Feature */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-10 border border-white/20 hover:shadow-2xl hover:bg-white/15 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-8">
                  <div className="text-8xl mb-6">🏊</div>
                  <h3 className="text-3xl font-bold text-white mb-6">
                    Pool Launch
                  </h3>
                </div>
                <div className="space-y-6">
                  <p className="text-blue-100 text-lg">
                    Create bonding curve pools with automated token deployment and instant liquidity.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-green-400 text-lg">✓</span>
                      <span className="text-white">Automated smart contract deployment</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-400 text-lg">✓</span>
                      <span className="text-white">Bonding curve mechanism</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-400 text-lg">✓</span>
                      <span className="text-white">Instant liquidity provision</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-400 text-lg">✓</span>
                      <span className="text-white">Fair launch pricing</span>
                    </div>
                  </div>
                  <Link
                    href="/pool-launch"
                    className="block w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 px-6 rounded-xl font-semibold text-center hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 mt-8 text-lg shadow-lg"
                  >
                    Launch Pool
                  </Link>
                </div>
              </div>

              {/* Pool Progress Feature */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-10 border border-white/20 hover:shadow-2xl hover:bg-white/15 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-8">
                  <div className="text-8xl mb-6">📊</div>
                  <h3 className="text-3xl font-bold text-white mb-6">
                    Pool Progress
                  </h3>
                </div>
                <div className="space-y-6">
                  <p className="text-blue-100 text-lg">
                    Monitor your bonding curve pool progress with real-time analytics and insights.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-blue-400 text-lg">✓</span>
                      <span className="text-white">Real-time progress tracking</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-blue-400 text-lg">✓</span>
                      <span className="text-white">Visual progress indicators</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-blue-400 text-lg">✓</span>
                      <span className="text-white">Pool health metrics</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-blue-400 text-lg">✓</span>
                      <span className="text-white">Historical data analysis</span>
                    </div>
                  </div>
                  <Link
                    href="/pool-progress"
                    className="block w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-6 rounded-xl font-semibold text-center hover:from-purple-600 hover:to-pink-600 transition-all duration-300 mt-8 text-lg shadow-lg"
                  >
                    Check Progress
                  </Link>
                </div>
              </div>

              {/* Token Swap Feature */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-10 border border-white/20 hover:shadow-2xl hover:bg-white/15 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-8">
                  <div className="text-8xl mb-6">💱</div>
                  <h3 className="text-3xl font-bold text-white mb-6">
                    Token Swap
                  </h3>
                </div>
                <div className="space-y-6">
                  <p className="text-blue-100 text-lg">
                    Buy and sell tokens seamlessly with integrated wallet support and optimal pricing.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400 text-lg">✓</span>
                      <span className="text-white">Wallet integration</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400 text-lg">✓</span>
                      <span className="text-white">Real-time balance tracking</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400 text-lg">✓</span>
                      <span className="text-white">Slippage protection</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400 text-lg">✓</span>
                      <span className="text-white">Low transaction fees</span>
                    </div>
                  </div>
                  <Link
                    href="/swap"
                    className="block w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 px-6 rounded-xl font-semibold text-center hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 mt-8 text-lg shadow-lg"
                  >
                    Start Trading
                  </Link>
                </div>
              </div>
            </div>

            {/* How It Works Section */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-16 border border-white/20 mb-32 min-h-screen flex flex-col justify-center">
              <h2 className="text-5xl font-bold text-white text-center mb-16">
                How It Works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                <div className="text-center">
                  <div className="bg-white/20 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8">
                    <span className="text-4xl">1️⃣</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-6">Create Pool</h3>
                  <p className="text-blue-100 text-lg leading-relaxed">
                    Launch your token with automated bonding curve mechanics and instant liquidity
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-white/20 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8">
                    <span className="text-4xl">2️⃣</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-6">Monitor Progress</h3>
                  <p className="text-blue-100 text-lg leading-relaxed">
                    Track your pool&apos;s performance with real-time analytics and progress indicators
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-white/20 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8">
                    <span className="text-4xl">3️⃣</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-6">Trade Tokens</h3>
                  <p className="text-blue-100 text-lg leading-relaxed">
                    Buy and sell tokens with optimal pricing and seamless wallet integration
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <footer className="text-center text-lg text-blue-200 py-8">
              <p>Built with Next.js, Solana Web3.js, and modern web technologies</p>
            </footer>
          </div>
        </main>
      </div>
    </WalletProvider>
  );
}
