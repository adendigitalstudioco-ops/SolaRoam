import {
      Connection, Keypair, PublicKey, SystemProgram, Transaction,
      TransactionInstruction, LAMPORTS_PER_SOL, sendAndConfirmTransaction,
    } from "@solana/web3.js";
    import { existsSync, readFileSync, writeFileSync } from "node:fs";

    const RPC = process.env.SOLANA_RPC_URL || "http://127.0.0.1:8899";
    const conn = new Connection(RPC, "confirmed");
    const MEMO_PROGRAM = new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr");
    const KEY_FILE = new URL("./server-keypair.json", import.meta.url);

    export const server = existsSync(KEY_FILE)
      ? Keypair.fromSecretKey(Uint8Array.from(JSON.parse(readFileSync(KEY_FILE, "utf8"))))
      : (() => {
          const kp = Keypair.generate();
          writeFileSync(KEY_FILE, JSON.stringify(Array.from(kp.secretKey)));
          return kp;
        })();

    console.log("Server wallet (localnet):", server.publicKey.toBase58());

    export const explorer = (sig: string) =>
      `https://explorer.solana.com/tx/${sig}?cluster=custom&customUrl=${encodeURIComponent(RPC)}`;

    // Yerel ağda airdrop sınırsız: bakiye azsa 100 SOL yükle
    (async () => {
      try {
        const bal = await conn.getBalance(server.publicKey);
        if (bal < LAMPORTS_PER_SOL) {
          const s = await conn.requestAirdrop(server.publicKey, 100 * LAMPORTS_PER_SOL);
          await conn.confirmTransaction(s, "confirmed");
          console.log("Localnet airdrop: 100 SOL");
        }
      } catch (e: any) {
        console.error("Airdrop failed (is solana-test-validator running?):", e.message);
      }
    })();

    export async function getInfo() {
      const balance = (await conn.getBalance(server.publicKey)) / LAMPORTS_PER_SOL;
      return { address: server.publicKey.toBase58(), balance, rpc: RPC };
    }

    export async function getBalance(wallet: string) {
      const pubkey = new PublicKey(wallet);
      const lamports = await conn.getBalance(pubkey, "confirmed");
      return { wallet, balance: lamports / LAMPORTS_PER_SOL, lamports };
    }

    export async function airdrop(wallet: string, amountSol = 10) {
      const pubkey = new PublicKey(wallet);
      const sig = await conn.requestAirdrop(pubkey, Math.round(amountSol * LAMPORTS_PER_SOL));
      await conn.confirmTransaction(sig, "confirmed");
      const { balance } = await getBalance(wallet);
      return { signature: sig, explorerUrl: explorer(sig), balance };
    }

    export async function verifyIncomingTx(signature: string) {
      let tx = null;
      for (let i = 0; i < 6; i++) {
  	tx = await conn.getTransaction(signature, {
          commitment: "confirmed",
          maxSupportedTransactionVersion: 0,
        });
        if (tx) break;
  	await new Promise((r) => setTimeout(r, 500));
      }
      if (!tx || !tx.meta) throw new Error("Transaction not found on chain");
      if (tx.meta.err) throw new Error("Transaction failed on chain");

      const keys = tx.transaction.message.getAccountKeys().staticAccountKeys;
      const idx = keys.findIndex((k) => k.equals(server.publicKey));
      if (idx === -1) throw new Error("This transaction was not sent to the treasury wallet");

      const receivedLamports = tx.meta.postBalances[idx] - tx.meta.preBalances[idx];
      if (receivedLamports <= 0) throw new Error("No SOL transfer to the treasury wallet");

      return {
        signature,
        receivedSol: receivedLamports / LAMPORTS_PER_SOL,
		explorerUrl: explorer(signature),
      };
    }

    export async function sendWithMemo(wallet: string, memo: string, rewardSol: number) {
      const to = new PublicKey(wallet);
      const tx = new Transaction().add(
        new TransactionInstruction({ programId: MEMO_PROGRAM, keys: [], data: Buffer.from(memo, "utf8") }),
      );
  	if (rewardSol > 0) {
        tx.add(SystemProgram.transfer({
		fromPubkey: server.publicKey,
  	  toPubkey: to,
  		lamports: Math.round(rewardSol * LAMPORTS_PER_SOL),
        }));
      }
      const sig = await sendAndConfirmTransaction(conn, tx, [server]);
      return { signature: sig, explorerUrl: explorer(sig) };
    }
