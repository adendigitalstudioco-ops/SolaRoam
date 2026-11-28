 import { Buffer } from 'buffer'
    import {
      Connection,
      Keypair,
      LAMPORTS_PER_SOL,
      PublicKey,
      SystemProgram,
      Transaction,
    } from '@solana/web3.js'

    if (typeof window !== 'undefined' && !(window as unknown as { Buffer?: typeof Buffer }).Buffer) {
      ;(window as unknown as { Buffer: typeof Buffer }).Buffer = Buffer
    }

    export const API_BASE = 'http://localhost:3000'
    const LOCAL_RPC = 'http://127.0.0.1:8899'
    const conn = new Connection(LOCAL_RPC, 'confirmed')
    const DEMO_KP_KEY = 'roamsol_demo_keypair_v1'

    type PhantomProvider = {
      isPhantom?: boolean
      publicKey?: { toBase58: () => string }
      connect: () => Promise<{ publicKey: { toBase58: () => string } }>
      signTransaction: (tx: Transaction) => Promise<Transaction>
    }

    function getPhantom(): PhantomProvider | null {
      const w = window as unknown as { solana?: PhantomProvider }
      return w.solana?.isPhantom ? w.solana : null
    }

    async function getOrCreateDemoKeypair(): Promise<Keypair> {
      const saved = localStorage.getItem(DEMO_KP_KEY)
      if (saved) return Keypair.fromSecretKey(Uint8Array.from(JSON.parse(saved)))
      const kp = await Keypair.generate()
      localStorage.setItem(DEMO_KP_KEY, JSON.stringify(Array.from(kp.secretKey)))
      return kp
    }

    export async function ensureWalletAddress(): Promise<string> {
      const phantom = getPhantom()
      if (phantom) {
        if (!phantom.publicKey) await phantom.connect()
        if (phantom.publicKey) return phantom.publicKey.toBase58()
      }
      return (await getOrCreateDemoKeypair()).publicKey.toBase58()
    }

    export async function getTreasuryAddress(): Promise<string> {
      const res = await fetch(`${API_BASE}/api/solana/info`)
      const data = await res.json()
      return data.address
    }

    export async function fetchWalletBalance(wallet: string): Promise<number> {
      const res = await fetch(`${API_BASE}/api/solana/balance/${wallet}`)
      const data = await res.json()
      return Number(data.balance ?? 0)
    }

    export async function requestDemoAirdrop(wallet: string, amountSol = 10): Promise<number> {
      const res = await fetch(`${API_BASE}/api/solana/airdrop`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallet, amountSol }),
      })
      const data = await res.json()
      if (!res.ok || data.ok === false) throw new Error(data.error || 'Airdrop failed')
      return Number(data.balance ?? data.newBalance ?? (await fetchWalletBalance(wallet)))
    }

    export async function sendSolToTreasury(amountSol: number): Promise<{ wallet: string; signature: string }> {
      const treasury = await getTreasuryAddress()
      const phantom = getPhantom()
      const lamports = Math.max(1, Math.round(amountSol * LAMPORTS_PER_SOL))
      const { blockhash, lastValidBlockHeight } = await conn.getLatestBlockhash('confirmed')

      if (phantom) {
        if (!phantom.publicKey) await phantom.connect()
        const fromPubkey = new PublicKey(phantom.publicKey!.toBase58())
        const tx = new Transaction({ recentBlockhash: blockhash, feePayer: fromPubkey }).add(
          SystemProgram.transfer({ fromPubkey, toPubkey: new PublicKey(treasury), lamports }),
        )
        const signed = await phantom.signTransaction(tx)
        const signature = await conn.sendRawTransaction(await signed.serialize())
        await conn.confirmTransaction({ signature, blockhash, lastValidBlockHeight }, 'confirmed')
	return {	wallet:	fromPubkey.toBase58(), signature }
      }

      const demoKp = await getOrCreateDemoKeypair()
      const tx = new Transaction({ recentBlockhash: blockhash, feePayer: demoKp.publicKey }).add(
        SystemProgram.transfer({ fromPubkey: demoKp.publicKey, toPubkey: new PublicKey(treasury), lamports }),
      )
      await tx.sign(demoKp)
      const signature = await conn.sendRawTransaction(await tx.serialize())
  	await conn.confirmTransaction({ signature, blockhash, lastValidBlockHeight }, 'confirmed')
      return { wallet: demoKp.publicKey.toBase58(), signature }
    }

    export async function payWithSolanaBackend(placeId: string, amountSol: number) {
      const { wallet, signature } = await sendSolToTreasury(amountSol)
      const res = await fetch(`${API_BASE}/api/solana/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallet, signature, placeId }),
      })
      const data = await res.json()
      if (!res.ok || data.ok === false) throw new Error(data.error || 'Payment could not be verified')
      return { wallet, signature, newBalance: Number(data.newBalance) }
    }

    export async function stakeWithSolanaBackend(goalId: string, goalTitle: string, amountSol: number) {
      const { wallet, signature } = await sendSolToTreasury(amountSol)
      const res = await fetch(`${API_BASE}/api/solana/stake`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallet, signature, goalId, goalTitle }),
      })
      const data = await res.json()
      if (!res.ok || data.ok === false) throw new Error(data.error || 'Stake could not be verified')
      return { wallet, signature, newBalance: Number(data.newBalance), stake: data.stake }
    }