"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { getPoolAddressFromConfig } from "../utils/poolUtils";

interface PoolCreationResponse {
  success: boolean;
  message: string;
  data: {
    wallet: string;
    feeclaimer: string;
    config: {
      config_address: string;
      transactionSignature: string;
      explorerUrl: string;
    };
    pool: {
      address?: string;
      transactionSignature: string;
      explorerUrl: string;
    };
    solSpent: number;
  };
}

export default function PoolCreator() {
  const { connected, publicKey } = useWallet();
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    tokenName: "",
    tokenSymbol: "",
    metadataUri: "",
    feeclaimer: "",
    quoteThreshold: "15",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [poolResult, setPoolResult] = useState<PoolCreationResponse | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  // Handle client-side mounting to prevent hydration errors
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!connected || !publicKey) {
      alert("Please connect your wallet first!");
      return;
    }

    setIsLoading(true);
    setError(null);
    setPoolResult(null);

    try {
      const payload = {
        feeclaimer: formData.feeclaimer || publicKey.toString(),
        quoteThreshold: parseInt(formData.quoteThreshold),
        poolData: {
          name: formData.tokenName,
          symbol: formData.tokenSymbol,
          uri:
            formData.metadataUri ||
            `https://example.com/metadata/${formData.tokenSymbol.toLowerCase()}.json`,
        },
      };

      console.log("Creating pool with payload:", payload);

      const response = await fetch(
        "https://pool-creation-api.onrender.com/api/launchpad/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: PoolCreationResponse = await response.json();

      if (result.success) {
        // Fetch the pool address using the config address
        try {
          const poolAddress = await getPoolAddressFromConfig(result.data.config.config_address);
          result.data.pool.address = poolAddress;
          console.log("Pool address fetched:", poolAddress);
        } catch (poolError) {
          console.warn("Could not fetch pool address:", poolError);
          // Continue without pool address
        }
        
        setPoolResult(result);
        console.log("Pool created successfully:", result);
      } else {
        throw new Error(result.message || "Failed to create pool");
      }
    } catch (error) {
      console.error("Error creating pool:", error);
      setError(
        error instanceof Error ? error.message : "Failed to create pool"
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
            Connect your Solana wallet to create bonding curve pools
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
          Create Bonding Curve Pool
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Launch your token with a bonding curve mechanism using the Netsepio
          API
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

      {poolResult && (
        <div className="mb-6 p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
          <div className="text-center mb-4">
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-xl font-semibold text-green-800 dark:text-green-200 mb-2">
              Pool Created Successfully!
            </h3>
            <p className="text-green-700 dark:text-green-300">
              Your bonding curve pool has been deployed on Solana
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-4">
              <div>
                <span className="text-green-700 dark:text-green-300 font-medium block mb-1">
                  Config Address:
                </span>
                <span className="font-mono text-green-800 dark:text-green-200 text-xs bg-green-100 dark:bg-green-800/20 p-2 rounded block break-all">
                  {poolResult.data.config?.config_address || 'N/A'}
                </span>
              </div>
              <div>
                <span className="text-green-700 dark:text-green-300 font-medium block mb-1">
                  Pool Address:
                </span>
                <span className="font-mono text-green-800 dark:text-green-200 text-xs bg-green-100 dark:bg-green-800/20 p-2 rounded block break-all">
                  {poolResult.data.pool?.address || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-green-700 dark:text-green-300 font-medium">
                  SOL Spent:
                </span>
                <span className="font-mono text-green-800 dark:text-green-200 text-lg font-bold">
                  {poolResult.data.solSpent || 0} SOL
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {poolResult.data.config?.explorerUrl && (
                <a
                  href={poolResult.data.config.explorerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                  View Config Transaction
                </a>
              )}
              {poolResult.data.pool?.explorerUrl && (
                <a
                  href={poolResult.data.pool.explorerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                  View Pool Transaction
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Token Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Token Name *
            </label>
            <input
              type="text"
              name="tokenName"
              value={formData.tokenName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-300"
              placeholder="e.g., My Awesome Token"
              required
            />
          </div>

          {/* Token Symbol */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Token Symbol *
            </label>
            <input
              type="text"
              name="tokenSymbol"
              value={formData.tokenSymbol}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-300"
              placeholder="e.g., MAT"
              maxLength={10}
              required
            />
          </div>

          {/* Fee Claimer */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Fee Claimer Address
            </label>
            <input
              type="text"
              name="feeclaimer"
              value={formData.feeclaimer}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-300"
              placeholder={publicKey?.toString() || "Enter Solana address"}
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Leave empty to use your connected wallet address
            </p>
          </div>

          {/* Quote Threshold */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Quote Threshold *
            </label>
            <input
              type="number"
              name="quoteThreshold"
              value={formData.quoteThreshold}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-300"
              placeholder="15"
              min="1"
              max="100"
              required
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Migration threshold value (1-100)
            </p>
          </div>
        </div>

        {/* Metadata URI */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Metadata URI
          </label>
          <input
            type="url"
            name="metadataUri"
            value={formData.metadataUri}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-300"
            placeholder="https://example.com/metadata.json"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Leave empty to auto-generate a placeholder URI
          </p>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Creating Pool...
              </div>
            ) : (
              "🚀 Create Pool"
            )}
          </button>
        </div>
      </form>

      {/* Info Section */}
      <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <span className="text-purple-600">💡</span>
          API Integration
        </h4>
        <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
          <p>
            • <strong>Netsepio API:</strong> This form integrates with the
            official Netsepio Launchpad API
          </p>
          <p>
            • <strong>Automatic Deployment:</strong> Creates both config and
            pool in sequence
          </p>
          <p>
            • <strong>Transaction Tracking:</strong> Get explorer links for all
            transactions
          </p>
          <p>
            • <strong>Fee Management:</strong> Set custom fee claimer address or
            use your wallet
          </p>
        </div>
      </div>
    </div>
  );
}
