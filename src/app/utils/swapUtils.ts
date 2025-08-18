/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Connection,
  PublicKey,
} from "@solana/web3.js";
import { DynamicBondingCurveClient } from "@meteora-ag/dynamic-bonding-curve-sdk";
import { BN } from "bn.js";

export interface SwapParams {
  poolAddress: string;
  amountIn: number;
  minimumAmountOut?: number;
  swapBaseForQuote: boolean;
  wallet: unknown; // Wallet adapter wallet
  connection: Connection;
}

export interface SwapResult {
  success: boolean;
  signature?: string;
  explorerUrl?: string;
  error?: string;
}

function getClusterUrl(cluster: string = "DEVNET"): string {
  switch (cluster.toUpperCase()) {
    case "DEVNET":
      return "https://devnet.helius-rpc.com/?api-key=7d2734a8-f8b4-4c00-ade1-4034d4d3eb75";
    case "TESTNET":
      return "https://api.testnet.solana.com";
    case "LOCALNET":
      return "http://127.0.0.1:8899";
    default:
      return "https://devnet.helius-rpc.com/?api-key=7d2734a8-f8b4-4c00-ade1-4034d4d3eb75";
  }
}

export function createConnection(cluster: string = "DEVNET"): Connection {
  return new Connection(getClusterUrl(cluster), "confirmed");
}

export async function executeSwap(params: SwapParams): Promise<SwapResult> {
  try {
    console.log("Executing swap with params:", params);

    if (!params.wallet || !(params.wallet as any).publicKey) {
      throw new Error("Wallet not connected");
    }

    const client = new DynamicBondingCurveClient(params.connection, "confirmed");

    const poolPublicKey = new PublicKey(params.poolAddress);

    // Validate and convert amount to BN (ensure it's an integer)
    if (!params.amountIn || params.amountIn <= 0 || !Number.isFinite(params.amountIn)) {
      throw new Error("Invalid amount input");
    }
    
    const amountInInteger = Math.floor(params.amountIn);
    const minimumAmountOutInteger = Math.floor(params.minimumAmountOut || 0);
    
    const amountInBN = new BN(amountInInteger.toString());
    const minimumAmountOutBN = new BN(minimumAmountOutInteger.toString());

    console.log("Creating swap transaction...");

    // Create swap transaction
    const transaction = await client.pool.swap({
      owner: (params.wallet as any).publicKey,
      amountIn: amountInBN,
      minimumAmountOut: minimumAmountOutBN,
      swapBaseForQuote: params.swapBaseForQuote,
      pool: poolPublicKey,
      referralTokenAccount: null,
      payer: (params.wallet as any).publicKey,
    });

    // Get the latest blockhash
    const { blockhash } = await params.connection.getLatestBlockhash("confirmed");
    transaction.recentBlockhash = blockhash;
    transaction.feePayer = (params.wallet as any).publicKey;

    console.log("Signing transaction...");

    // Sign the transaction using wallet adapter
    const signedTransaction = await (params.wallet as any).signTransaction(transaction);

    console.log("Sending transaction...");

    // Send the signed transaction
    const signature = await params.connection.sendRawTransaction(
      signedTransaction.serialize(),
      {
        skipPreflight: true,
        preflightCommitment: "confirmed",
      }
    );

    console.log("Confirming transaction...");

    // Confirm the transaction
    await params.connection.confirmTransaction(signature, "confirmed");

    const explorerUrl = `https://solscan.io/tx/${signature}?cluster=devnet`;

    console.log("Swap successful!");
    console.log(`Transaction: ${explorerUrl}`);

    return {
      success: true,
      signature,
      explorerUrl,
    };
  } catch (error) {
    console.error("Failed to execute swap:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to execute swap",
    };
  }
}

export async function getPoolsByConfig(
  configAddress: string,
  connection?: Connection
): Promise<PublicKey[]> {
  try {
    const conn = connection || createConnection();
    const client = new DynamicBondingCurveClient(conn, "confirmed");
    const configPublicKey = new PublicKey(configAddress);
    
    const pools = await client.state.getPoolsByConfig(configPublicKey);
    return pools.map(pool => pool.publicKey);
  } catch (error) {
    console.error("Failed to get pools by config:", error);
    throw error;
  }
}

// Helper function to estimate swap output (mock implementation)
export async function estimateSwapOutput(
  poolAddress: string,
  amountIn: number,
  swapBaseForQuote: boolean
): Promise<number> {
  try {
    // This is a simplified estimation - in a real implementation,
    // you would query the bonding curve to get accurate pricing
    const estimatedOutput = swapBaseForQuote 
      ? amountIn * 1000 // Mock: 1 SOL = 1000 tokens
      : amountIn / 1000; // Mock: 1000 tokens = 1 SOL
    
    return estimatedOutput;
  } catch (error) {
    console.error("Failed to estimate swap output:", error);
    return 0;
  }
}