import { Connection, Keypair, clusterApiUrl, LAMPORTS_PER_SOL } from "@solana/web3.js";
import { readFileSync } from "node:fs";
const kp = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(readFileSync(new URL("./server-keypair.json", import.meta.url), "utf8"))));
const conn = new Connection(clusterApiUrl("devnet"), "confirmed");
for (const amt of [1, 0.5, 0.2]) {
  try {
    const sig = await conn.requestAirdrop(kp.publicKey, amt * LAMPORTS_PER_SOL);
    await conn.confirmTransaction(sig);
    console.log("OK", amt, "SOL. Balance:", (await conn.getBalance(kp.publicKey)) / LAMPORTS_PER_SOL);
    break;
  } catch (e: any) { console.error("Failed", amt, ":", e.message); }
}
