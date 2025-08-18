/* eslint-disable @typescript-eslint/no-explicit-any */
import { Connection, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js";
// import { TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { DynamicBondingCurveClient } from "@meteora-ag/dynamic-bonding-curve-sdk";

export interface WalletBalances {
  solBalance: number;
  tokenBalance: number;
  tokenMint?: string;
}

export async function getWalletBalances(
  walletAddress: PublicKey,
  poolAddress: string,
  connection: Connection
): Promise<WalletBalances> {
  try {
    // Get SOL balance
    const solBalance = await connection.getBalance(walletAddress);
    const solBalanceInSol = solBalance / LAMPORTS_PER_SOL;

    // Get token balance
    let tokenBalance = 0;
    let tokenMint: string | undefined;

    try {
      // Get pool info to find the token mint
      const client = new DynamicBondingCurveClient(connection, "confirmed");
      const poolPublicKey = new PublicKey(poolAddress);

      // Get pool state to find token mint
      const poolState = await client.state.getPool(poolPublicKey);
      if (poolState && (poolState as any).tokenMint) {
        tokenMint = (poolState as any).tokenMint.toString();

        // Get token accounts for this wallet
        const tokenAccounts = await connection.getTokenAccountsByOwner(
          walletAddress,
          { mint: (poolState as any).tokenMint }
        );

        if (tokenAccounts.value.length > 0) {
          // Get the balance from the first token account
          const tokenAccount = tokenAccounts.value[0];
          const tokenAccountInfo = await connection.getTokenAccountBalance(
            tokenAccount.pubkey
          );

          if (tokenAccountInfo.value) {
            tokenBalance =
              parseFloat(tokenAccountInfo.value.amount) /
              Math.pow(10, tokenAccountInfo.value.decimals);
          }
        }
      }
    } catch (tokenError) {
      console.warn("Could not fetch token balance:", tokenError);
      // Continue with tokenBalance = 0
    }

    return {
      solBalance: solBalanceInSol,
      tokenBalance,
      tokenMint,
    };
  } catch (error) {
    console.error("Failed to fetch wallet balances:", error);
    throw error;
  }
}

export async function getTokenAccountsByMint(
  walletAddress: PublicKey,
  tokenMint: PublicKey,
  connection: Connection
): Promise<{ address: PublicKey; balance: number }[]> {
  try {
    const tokenAccounts = await connection.getTokenAccountsByOwner(
      walletAddress,
      { mint: tokenMint }
    );

    const accounts = [];
    for (const tokenAccount of tokenAccounts.value) {
      const balance = await connection.getTokenAccountBalance(
        tokenAccount.pubkey
      );
      if (balance.value) {
        accounts.push({
          address: tokenAccount.pubkey,
          balance:
            parseFloat(balance.value.amount) /
            Math.pow(10, balance.value.decimals),
        });
      }
    }

    return accounts;
  } catch (error) {
    console.error("Failed to fetch token accounts:", error);
    return [];
  }
}
