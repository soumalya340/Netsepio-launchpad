/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { executeSwap, createConnection } from "../utils/swapUtils";
import { getWalletBalances, WalletBalances } from "../utils/walletUtils";

export default function TradeTokens() {
  const { connected, publicKey, signTransaction } = useWallet();
  const [mounted, setMounted] = useState(false);
  const [swapData, setSwapData] = useState({
    poolAddress: "",
    solAmount: "",
    tokenAmount: "",
    slippage: "0.5",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [swapDirection, setSwapDirection] = useState<"buy" | "sell">("buy");
  const [swapResult, setSwapResult] = useState<unknown>(null);
  const [error, setError] = useState<string | null>(null);
  const [walletBalances, setWalletBalances] = useState<WalletBalances | null>(null);
  const [isLoadingBalances, setIsLoadingBalances] = useState(false);

  // Handle client-side mounting to prevent hydration errors
  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch wallet balances when pool address or wallet changes
  useEffect(() => {
    const fetchBalances = async () => {
      if (connected && publicKey && swapData.poolAddress) {
        setIsLoadingBalances(true);
        try {
          const connection = createConnection();
          const balances = await getWalletBalances(
            publicKey,
            swapData.poolAddress,
            connection
          );
          setWalletBalances(balances);
        } catch (error) {
          console.error("Failed to fetch wallet balances:", error);
          setWalletBalances(null);
        } finally {
          setIsLoadingBalances(false);
        }
      } else {
        setWalletBalances(null);
      }
    };

    const debounceTimer = setTimeout(fetchBalances, 500);
    return () => clearTimeout(debounceTimer);
  }, [connected, publicKey, swapData.poolAddress]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setSwapData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSwapDirection = (direction: "buy" | "sell") => {
    setSwapDirection(direction);
    setSwapData((prev) => ({
      ...prev,
      solAmount: "",
      tokenAmount: "",
    }));
    setError(null);
    setSwapResult(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!connected || !publicKey || !signTransaction) {
      alert("Please connect your wallet first!");
      return;
    }

    if (!swapData.poolAddress) {
      alert("Please enter the pool address!");
      return;
    }

    const inputAmount = swapDirection === "buy" ? swapData.solAmount : swapData.tokenAmount;
    if (!inputAmount || parseFloat(inputAmount) <= 0) {
      alert(`Please enter a valid ${swapDirection === "buy" ? "SOL" : "token"} amount!`);
      return;
    }

    setIsLoading(true);
    setError(null);
    setSwapResult(null);

    try {
      const connection = createConnection();
      
      // Convert amount to smallest units (assuming 9 decimals for tokens, 9 for SOL)
      const amountInSmallestUnits = Math.floor(parseFloat(inputAmount) * Math.pow(10, 9));
      
      // Set minimum amount out to 0 for now (can be enhanced later)
      const minimumAmountOut = 0;

      const swapParams = {
        poolAddress: swapData.poolAddress,
        amountIn: amountInSmallestUnits,
        minimumAmountOut: minimumAmountOut,
        swapBaseForQuote: swapDirection === "sell", // sell = base for quote (token for SOL)
        wallet: { publicKey, signTransaction },
        connection,
      };

      console.log("Executing swap with params:", swapParams);

      const result = await executeSwap(swapParams);

      if (result.success) {
        setSwapResult(result);
        console.log("Swap executed successfully:", result);
        // Reset form
        setSwapData(prev => ({
          ...prev,
          solAmount: "",
          tokenAmount: "",
        }));
      } else {
        throw new Error(result.error || "Failed to execute swap");
      }
    } catch (error) {
      console.error("Error swapping tokens:", error);
      setError(
        error instanceof Error ? error.message : "Failed to execute swap. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Prevent hydration errors by not rendering until mounted
  if (!mounted) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Loading...
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Initializing wallet connection
          </p>
        </div>
      </div>
    );
  }

  if (!connected) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Wallet Required
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Connect your Solana wallet to trade tokens
          </p>
          <WalletMultiButton className="!bg-gradient-to-r !from-purple-600 !to-pink-600 !text-white !px-6 !py-3 !rounded-xl !font-medium hover:!from-purple-700 hover:!to-pink-700 transition-all duration-300" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Token Trading
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Swap between SOL and tokens using bonding curve pools
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
          <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
            <span className="text-xl">❌</span>
            <span className="font-medium">Error: {error}</span>
          </div>
        </div>
      )}

      {!!swapResult && (
        <div className="mb-6 p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
          <div className="text-center mb-4">
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-xl font-semibold text-green-800 dark:text-green-200 mb-2">
              Swap Executed Successfully!
            </h3>
            <p className="text-green-700 dark:text-green-300">
              Your tokens have been swapped successfully
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-green-700 dark:text-green-300">Transaction:</span>
              <span className="font-mono text-green-800 dark:text-green-200 text-xs">
                {(swapResult as any).signature?.slice(0, 8)}...{(swapResult as any).signature?.slice(-8)}
              </span>
            </div>
            {(swapResult as any).explorerUrl && (
              <a
                href={(swapResult as any).explorerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors mt-4"
              >
                View Transaction on Explorer
              </a>
            )}
          </div>
        </div>
      )}

      {/* Pool Address Input */}
      <div className="mb-6 p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
        <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-4">
          🏊 Pool Configuration
        </h3>
        <div>
          <label className="block text-sm font-medium text-blue-700 dark:text-blue-300 mb-2">
            Pool Address *
          </label>
          <input
            type="text"
            name="poolAddress"
            value={swapData.poolAddress}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-blue-300 dark:border-blue-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-300"
            placeholder="Enter the bonding curve pool address"
            required
          />
          <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
            This is the pool address where you want to trade tokens
          </p>
        </div>
      </div>

      {/* Buy/Sell Toggle */}
      <div className="flex justify-center mb-6">
        <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-1">
          <button
            type="button"
            onClick={() => handleSwapDirection("buy")}
            className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 ${
              swapDirection === "buy"
                ? "bg-green-600 text-white shadow-lg transform scale-105"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
            }`}
          >
            🟢 BUY
          </button>
          <button
            type="button"
            onClick={() => handleSwapDirection("sell")}
            className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 ${
              swapDirection === "sell"
                ? "bg-red-600 text-white shadow-lg transform scale-105"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
            }`}
          >
            🔴 SELL
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {swapDirection === "buy" ? (
          /* BUY Section */
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
              <h3 className="text-xl font-bold text-green-800 dark:text-green-200 mb-4 flex items-center gap-2">
                <span className="text-2xl">🟢</span>
                Buy Meme Tokens with SOL
              </h3>
              
              <div className="space-y-4">
                {/* SOL Input */}
                <div>
                  <label className="block text-sm font-medium text-green-700 dark:text-green-300 mb-2">
                    How much SOL do you want to spend?
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="solAmount"
                      value={swapData.solAmount}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 text-lg border border-green-300 dark:border-green-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-300"
                      placeholder="0.0"
                      step="0.000001"
                      min="0"
                      required
                    />
                    <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-600 dark:text-green-400 font-medium">
                      SOL
                    </span>
                  </div>
                </div>

                {/* Wallet Balance Display */}
                {walletBalances && (
                  <div className="bg-white dark:bg-gray-700 rounded-lg p-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-green-700 dark:text-green-300 font-medium">
                          Available SOL:
                        </span>
                        <span className="text-lg font-bold text-green-800 dark:text-green-200">
                          {walletBalances.solBalance.toFixed(6)} SOL
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setSwapData(prev => ({ ...prev, solAmount: (walletBalances.solBalance * 0.25).toFixed(6) }))}
                          className="px-3 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 transition-colors"
                        >
                          25%
                        </button>
                        <button
                          type="button"
                          onClick={() => setSwapData(prev => ({ ...prev, solAmount: (walletBalances.solBalance * 0.5).toFixed(6) }))}
                          className="px-3 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 transition-colors"
                        >
                          50%
                        </button>
                        <button
                          type="button"
                          onClick={() => setSwapData(prev => ({ ...prev, solAmount: (walletBalances.solBalance * 0.75).toFixed(6) }))}
                          className="px-3 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 transition-colors"
                        >
                          75%
                        </button>
                        <button
                          type="button"
                          onClick={() => setSwapData(prev => ({ ...prev, solAmount: (walletBalances.solBalance * 0.9).toFixed(6) }))}
                          className="px-3 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 transition-colors"
                        >
                          MAX
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                
                {isLoadingBalances && (
                  <div className="bg-white dark:bg-gray-700 rounded-lg p-4">
                    <div className="text-center text-green-600 dark:text-green-400">
                      Loading wallet balance...
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* SELL Section */
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-red-200 dark:border-red-800">
              <h3 className="text-xl font-bold text-red-800 dark:text-red-200 mb-4 flex items-center gap-2">
                <span className="text-2xl">🔴</span>
                Sell Meme Tokens for SOL
              </h3>
              
              <div className="space-y-4">
                {/* Token Input */}
                <div>
                  <label className="block text-sm font-medium text-red-700 dark:text-red-300 mb-2">
                    How many tokens do you want to sell?
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="tokenAmount"
                      value={swapData.tokenAmount}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 text-lg border border-red-300 dark:border-red-600 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-300"
                      placeholder="0.0"
                      step="0.000001"
                      min="0"
                      required
                    />
                    <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-red-600 dark:text-red-400 font-medium">
                      TOKENS
                    </span>
                  </div>
                </div>

                {/* Token Balance Display */}
                {walletBalances && (
                  <div className="bg-white dark:bg-gray-700 rounded-lg p-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-red-700 dark:text-red-300 font-medium">
                          Available Tokens:
                        </span>
                        <span className="text-lg font-bold text-red-800 dark:text-red-200">
                          {walletBalances.tokenBalance.toFixed(6)} TOKENS
                        </span>
                      </div>
                      {walletBalances.tokenBalance > 0 && (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setSwapData(prev => ({ ...prev, tokenAmount: (walletBalances.tokenBalance * 0.25).toFixed(6) }))}
                            className="px-3 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition-colors"
                          >
                            25%
                          </button>
                          <button
                            type="button"
                            onClick={() => setSwapData(prev => ({ ...prev, tokenAmount: (walletBalances.tokenBalance * 0.5).toFixed(6) }))}
                            className="px-3 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition-colors"
                          >
                            50%
                          </button>
                          <button
                            type="button"
                            onClick={() => setSwapData(prev => ({ ...prev, tokenAmount: (walletBalances.tokenBalance * 0.75).toFixed(6) }))}
                            className="px-3 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition-colors"
                          >
                            75%
                          </button>
                          <button
                            type="button"
                            onClick={() => setSwapData(prev => ({ ...prev, tokenAmount: walletBalances.tokenBalance.toFixed(6) }))}
                            className="px-3 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition-colors"
                          >
                            MAX
                          </button>
                        </div>
                      )}
                      {walletBalances.tokenBalance === 0 && (
                        <div className="text-sm text-red-600 dark:text-red-400">
                          No tokens available to sell
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                {isLoadingBalances && (
                  <div className="bg-white dark:bg-gray-700 rounded-lg p-4">
                    <div className="text-center text-red-600 dark:text-red-400">
                      Loading wallet balance...
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Slippage Tolerance */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Slippage Tolerance
          </label>
          <div className="flex gap-2">
            {["0.1", "0.5", "1.0", "2.0"].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() =>
                  setSwapData((prev) => ({ ...prev, slippage: value }))
                }
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  swapData.slippage === value
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                {value}%
              </button>
            ))}
            <input
              type="number"
              name="slippage"
              value={swapData.slippage}
              onChange={handleInputChange}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-center"
              placeholder="Custom"
              step="0.1"
              min="0.1"
              max="50"
            />
          </div>
        </div>

        {/* Swap Details */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Rate:</span>
            <span className="text-gray-900 dark:text-white">
              1 SOL = 1000 TOKEN
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              Price Impact:
            </span>
            <span className="text-green-600 dark:text-green-400">0.12%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              Minimum Received:
            </span>
            <span className="text-gray-900 dark:text-white">990 TOKEN</span>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
              swapDirection === "buy"
                ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700"
                : "bg-gradient-to-r from-red-600 to-pink-600 text-white hover:from-red-700 hover:to-pink-700"
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                {swapDirection === "buy" ? "Buying..." : "Selling..."}
              </div>
            ) : (
              `${swapDirection === "buy" ? "🟢" : "🔴"} ${
                swapDirection === "buy" ? "Buy" : "Sell"
              } Tokens`
            )}
          </button>
        </div>
      </form>

      {/* Info Section */}
      <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <span className="text-blue-600">💡</span>
          Trading Tips
        </h4>
        <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
          <p>
            • Higher slippage tolerance increases success rate but may result in
            worse prices
          </p>
          <p>• Price impact increases with larger trade sizes</p>
          <p>• Always review transaction details before confirming</p>
        </div>
      </div>
    </div>
  );
}
