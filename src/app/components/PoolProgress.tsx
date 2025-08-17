"use client";

import { useState } from "react";
import { Connection, PublicKey } from "@solana/web3.js";
import { DynamicBondingCurveClient } from "@meteora-ag/dynamic-bonding-curve-sdk";

interface PoolProgressResponse {
  poolAddress: string;
  progress: number;
  progressInPercent: string;
  timestamp: string;
}

export default function PoolProgress() {
  const [poolAddress, setPoolAddress] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [poolProgress, setPoolProgress] = useState<PoolProgressResponse | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!poolAddress.trim()) {
      setError("Please enter a pool address");
      return;
    }

    setIsLoading(true);
    setError(null);
    setPoolProgress(null);

    try {
      // Validate pool address format
      let poolPublicKey: PublicKey;
      try {
        poolPublicKey = new PublicKey(poolAddress);
      } catch (pubkeyError) {
        throw new Error("Invalid pool address format. Please check and try again.");
      }

      const connection = new Connection(
        "https://devnet.helius-rpc.com/?api-key=7d2734a8-f8b4-4c00-ade1-4034d4d3eb75",
        "confirmed"
      );

      console.log("Connecting to Solana network...");
      
      // Test connection first
      try {
        await connection.getSlot();
      } catch (connectionError) {
        throw new Error("Failed to connect to Solana network. Please try again later.");
      }

      console.log("Creating bonding curve client...");
      const client = new DynamicBondingCurveClient(connection, "confirmed");

      console.log("Fetching pool progress for:", poolAddress);
      
      // Get pool progress directly from pool address
      const progress = await client.state.getPoolCurveProgress(poolPublicKey);
      
      console.log("Raw progress value:", progress);
      
      if (progress === null || progress === undefined || typeof progress !== 'number') {
        throw new Error("Invalid progress data received. The pool address might not exist or be invalid.");
      }
      
      // Convert decimal to percentage
      const progressInPercent = (progress * 100).toFixed(4) + "%";
      
      const poolProgressData: PoolProgressResponse = {
        poolAddress: poolAddress,
        progress: progress,
        progressInPercent: progressInPercent,
        timestamp: new Date().toISOString(),
      };

      setPoolProgress(poolProgressData);
      console.log("Pool progress retrieved successfully:", poolProgressData);
    } catch (error) {
      console.error("Error retrieving pool progress:", error);
      
      let errorMessage = "Failed to retrieve pool progress";
      
      if (error instanceof Error) {
        if (error.message.includes("Invalid pool address")) {
          errorMessage = error.message;
        } else if (error.message.includes("Failed to connect")) {
          errorMessage = error.message;
        } else if (error.message.includes("Invalid progress data")) {
          errorMessage = error.message;
        } else if (error.message.includes("Failed to fetch")) {
          errorMessage = "Network error: Unable to fetch data. Please check your connection and try again.";
        } else {
          errorMessage = `Error: ${error.message}`;
        }
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          📊 Check Pool Progress
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor the progress of your bonding curve pool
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

      {poolProgress && (
        <div className="mb-6 p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
          <div className="text-center mb-4">
            <div className="text-4xl mb-2">📈</div>
            <h3 className="text-xl font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Pool Progress Retrieved
            </h3>
          </div>

          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-700 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-blue-700 dark:text-blue-300 font-medium">
                  Progress:
                </span>
                <span className="text-2xl font-bold text-blue-800 dark:text-blue-200">
                  {poolProgress.progressInPercent}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                  style={{
                    width: `${poolProgress.progress * 100}%`,
                  }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-blue-700 dark:text-blue-300">
                    Pool Address:
                  </span>
                  <span className="font-mono text-blue-800 dark:text-blue-200 text-xs">
                    {poolProgress.poolAddress.slice(0, 8)}...
                    {poolProgress.poolAddress.slice(-8)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-700 dark:text-blue-300">
                    Last Updated:
                  </span>
                  <span className="text-blue-800 dark:text-blue-200 text-xs">
                    {new Date(poolProgress.timestamp).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Pool Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Pool Address *
          </label>
          <input
            type="text"
            value={poolAddress}
            onChange={(e) => setPoolAddress(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-300"
            placeholder="Enter the bonding curve pool address"
            required
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            This is the pool address where you want to check progress
          </p>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Checking Progress...
              </div>
            ) : (
              "📊 Check Progress"
            )}
          </button>
        </div>
      </form>

      {/* Info Section */}
      <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <span className="text-blue-600">💡</span>
          How to Use
        </h4>
        <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
          <p>
            • <strong>Pool Address:</strong> Use the direct pool address for
            progress tracking
          </p>
          <p>
            • <strong>Real-time Updates:</strong> Check progress anytime to
            monitor your pool
          </p>
          <p>
            • <strong>Progress Tracking:</strong> Visual progress bar shows
            completion percentage
          </p>
          <p>
            • <strong>Direct Access:</strong> No need for config address - works
            directly with pool
          </p>
        </div>
      </div>
    </div>
  );
}
