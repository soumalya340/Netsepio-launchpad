"use client";

import TradeTokens from "../components/TradeTokens";
import Navbar from "../components/Navbar";
import WalletProvider from "../components/WalletProvider";

export default function SwapPage() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <Navbar />
        
        {/* Main Content */}
        <main className="pt-24 pb-12 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-4">
                💱 Token Trading
              </h1>
              <p className="text-blue-100 text-lg">
                Swap between SOL and tokens using bonding curve pools
              </p>
            </div>

            {/* Trading Component */}
            <TradeTokens />
          </div>
        </main>
      </div>
    </WalletProvider>
  );
}
