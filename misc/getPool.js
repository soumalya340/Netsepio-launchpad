// import { Connection, PublicKey } from "@solana/web3.js";
// import { DynamicBondingCurveClient } from "@meteora-ag/dynamic-bonding-curve-sdk";

// // Get Pool Address and It's Progress
// async function getConfig() {
//   const connection = new Connection(
//     "https://devnet.helius-rpc.com/?api-key=7d2734a8-f8b4-4c00-ade1-4034d4d3eb75",
//     "confirmed"
//   );

//   const client = new DynamicBondingCurveClient(connection, "confirmed");

//   // Using the same config address as in createPool.js

//   try {
//     const configAddress = new PublicKey(
//       "CLotnkKMsutqjTi9iQaadhEamyZEaC7sQfbtcbDTuKcd"
//     );
//     // Get Pool Address and It's Progress
//     console.log("Getting Pool Address and It's Progress......");
//     const pools = await client.state.getPoolsByConfig(configAddress);

//     const pool = pools[0];

//     console.log("Pool Address", pool.publicKey.toBase58());

//     const progress = await client.state.getPoolCurveProgress(pool.publicKey);

//     console.log("The Progress rate :", progress);

//     // Convert decimal to percentage (0-1 becomes 0%-100%)
//     const progressInPercent = progress * 100;
//     console.log(
//       "The Progress rate in percent :",
//       progressInPercent.toFixed(4) + "%"
//     );
//   } catch (error) {
//     console.error("Failed to get pool configuration:", error);
//     throw error;
//   }
// }

// getConfig()
//   .then(() => process.exit(0))
//   .catch((error) => {
//     console.error(error);
//     process.exit(1);
//   });
