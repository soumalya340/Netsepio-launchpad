import { Connection, PublicKey } from "@solana/web3.js";
import { DynamicBondingCurveClient } from "@meteora-ag/dynamic-bonding-curve-sdk";

export interface PoolProgressData {
  poolAddress: string;
  progress: number;
  progressInPercent: string;
}

export async function getPoolProgress(configAddress: string): Promise<PoolProgressData> {
  const connection = new Connection(
    "https://devnet.helius-rpc.com/?api-key=7d2734a8-f8b4-4c00-ade1-4034d4d3eb75",
    "confirmed"
  );

  const client = new DynamicBondingCurveClient(connection, "confirmed");

  try {
    const configPublicKey = new PublicKey(configAddress);
    
    // Get pools by config
    const pools = await client.state.getPoolsByConfig(configPublicKey);
    
    if (!pools || pools.length === 0) {
      throw new Error("No pools found for this config address");
    }
    
    const pool = pools[0];
    const poolAddress = pool.publicKey.toBase58();
    
    // Get pool progress
    const progress = await client.state.getPoolCurveProgress(pool.publicKey);
    
    // Convert decimal to percentage
    const progressInPercent = (progress * 100).toFixed(4) + "%";
    
    return {
      poolAddress,
      progress,
      progressInPercent,
    };
  } catch (error) {
    console.error("Failed to get pool progress:", error);
    throw error;
  }
}

export async function getPoolAddressFromConfig(configAddress: string): Promise<string> {
  const connection = new Connection(
    "https://devnet.helius-rpc.com/?api-key=7d2734a8-f8b4-4c00-ade1-4034d4d3eb75",
    "confirmed"
  );

  const client = new DynamicBondingCurveClient(connection, "confirmed");

  try {
    const configPublicKey = new PublicKey(configAddress);
    
    // Get pools by config
    const pools = await client.state.getPoolsByConfig(configPublicKey);
    
    if (!pools || pools.length === 0) {
      throw new Error("No pools found for this config address");
    }
    
    const pool = pools[0];
    return pool.publicKey.toBase58();
  } catch (error) {
    console.error("Failed to get pool address:", error);
    throw error;
  }
}