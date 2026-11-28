import dotenv from "dotenv";
dotenv.config({ path: new URL("./.env", import.meta.url) });
import express from "express";
import cors from "cors";
import { readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { GoogleGenAI } from "@google/genai";

process.on("unhandledRejection", (e: any) => console.error("Unhandled:", e?.message ?? e));

const __dirname = dirname(fileURLToPath(import.meta.url));
const MOCK_DIR = join(__dirname, "..", "src", "mock");
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const REWARD = Number(process.env.STAMP_REWARD_SOL) || 0.01;

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.json({ ok: true, service: "Solaroam API" }));

// ---------- Mock verileri yukle ----------
const db: Record<string, Record<string, any>> = {};
for (const file of readdirSync(MOCK_DIR).filter((f) => f.endsWith(".ts"))) {
  const name = file.replace(/\.ts$/, "");
  try {
    const mod = await import(pathToFileURL(join(MOCK_DIR, file)).href);
    db[name] = JSON.parse(JSON.stringify({ ...mod }));
    console.log(`OK  ${name}: ${Object.keys(db[name]).join(", ")}`);
  } catch (e: any) {
    console.error(`ERR ${name}: ${e.message}`);
  }
}

// ---------- Genel veri API ----------
app.get("/api/data", (_req, res) =>
  res.json(Object.fromEntries(Object.entries(db).map(([k, v]) => [k, Object.keys(v)]))));

app.get("/api/data/:file", (req, res) => {
  const d = db[req.params.file];
  d ? res.json(d) : res.status(404).json({ error: "Unknown file" });
});

app.get("/api/data/:file/:key", (req, res) => {
  const d = db[req.params.file]?.[req.params.key];
  d !== undefined ? res.json(d) : res.status(404).json({ error: "Unknown key" });
});

app.post("/api/data/:file/:key", (req, res) => {
  const arr = db[req.params.file]?.[req.params.key];
  if (!Array.isArray(arr)) return res.status(400).json({ error: "Not a list" });
  const item = { id: `${req.params.key}-${Date.now()}`, ...req.body };
  arr.unshift(item);
  res.status(201).json(item);
});

app.patch("/api/data/:file/:key/:id", (req, res) => {
  const arr = db[req.params.file]?.[req.params.key];
  const item = Array.isArray(arr) && arr.find((x: any) => String(x.id) === req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  Object.assign(item, req.body);
  res.json(item);
});

app.delete("/api/data/:file/:key/:id", (req, res) => {
  const arr = db[req.params.file]?.[req.params.key];
  if (!Array.isArray(arr)) return res.status(404).json({ error: "Not found" });
  const i = arr.findIndex((x: any) => String(x.id) === req.params.id);
  if (i === -1) return res.status(404).json({ error: "Not found" });
  res.json(arr.splice(i, 1)[0]);
});

// ---------- Gemini ----------
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY, apiVersion: "v1beta" });
const toContents = (history: any[], message: string) => [
  ...history.map((h: any) => ({ role: h.role === "user" ? "user" : "model", parts: [{ text: String(h.text ?? "") }] })),
  { role: "user", parts: [{ text: message }] },
];

app.post("/api/guide", async (req, res) => {
  const { message, lang = "en", history = [] } = req.body;
  if (!message) return res.status(400).json({ error: "message required" });
  try {
    const r = await ai.models.generateContent({
      model: MODEL,
      contents: toContents(history, message),
      config: {
        systemInstruction: `You are a friendly local guide in Canakkale, Turkey (Troy, Gallipoli, Kilitbahir, Assos, the clock tower). Reply in language code "${lang}". Max 3 sentences.`,
      },
    });
    res.json({ reply: r.text ?? "" });
  } catch (e: any) {
    console.error("Guide error:", e.message);
    res.status(500).json({ reply: null, error: "Guide unavailable" });
  }
});

app.post("/api/language/chat", async (req, res) => {
  const { flowId, message, targetLang = "en", level = "A2", history = [] } = req.body;
  if (!message) return res.status(400).json({ error: "message required" });
  const flows = db.language?.AI_FLOWS ?? [];
  const flow = Array.isArray(flows) ? flows.find((f: any) => String(f.id) === String(flowId)) : flows[flowId];
  try {
    const r = await ai.models.generateContent({
      model: MODEL,
      contents: toContents(history, message),
      config: {
        systemInstruction: `You are a role-play partner for a tourist practicing a language in Canakkale, Turkey.
Scenario data: ${JSON.stringify(flow ?? { role: "friendly local" })}
Speak in language code "${targetLang}" at CEFR level ${level}. Stay in character, max 3 short sentences.
If the user's message has mistakes, give a short correction in English, otherwise null.
Respond ONLY with JSON: {"reply": string, "correction": string | null}`,
        responseMimeType: "application/json",
      },
    });
    let out: any;
    try { out = JSON.parse(r.text ?? "{}"); } catch { out = { reply: r.text ?? "", correction: null }; }
    res.json({ reply: out.reply ?? "", correction: out.correction ?? null });
  } catch (e: any) {
    console.error("Language chat error:", e.message);
    res.status(500).json({ reply: null, correction: null, error: "Practice unavailable" });
  }
});

// ---------- ElevenLabs ----------
app.post("/api/tts", async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "text required" });
  if (!process.env.ELEVENLABS_API_KEY || !process.env.ELEVENLABS_VOICE_ID)
    return res.status(503).json({ error: "TTS not configured" });
  try {
    const r = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${process.env.ELEVENLABS_VOICE_ID}?output_format=mp3_44100_128`,
      {
        method: "POST",
        headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY, "Content-Type": "application/json", Accept: "audio/mpeg" },
        body: JSON.stringify({ text: String(text).slice(0, 500), model_id: process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2" }),
      },
    );
    if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
    res.set("Content-Type", "audio/mpeg");
    res.send(Buffer.from(await r.arrayBuffer()));
  } catch (e: any) {
    console.error("TTS error:", e.message);
    res.status(500).json({ error: "TTS unavailable" });
  }
});

// ---------- Solana (yuklenemezse sunucu yine calisir) ----------
let solana: any = null;
try {
  solana = await import("./solana.ts");
} catch (e: any) {
  console.error("Solana module not loaded:", e.message);
}

const stamps: Record<string, any[]> = {};

app.get("/api/solana/info", async (_req, res) => {
  if (!solana) return res.json({ ok: false, error: "Solana unavailable" });
  try { res.json({ ok: true, ...(await solana.getInfo()) }); }
  catch (e: any) { res.json({ ok: false, error: e.message }); }
});

app.get("/api/stamps", (req, res) => res.json(stamps[String(req.query.wallet || "demo")] ?? []));

app.post("/api/solana/stamp", async (req, res) => {
  const { wallet = "demo", placeId, placeName = placeId } = req.body;
  if (!placeId) return res.status(400).json({ error: "placeId required" });
  const list = (stamps[wallet] ??= []);
  const existing = list.find((s) => s.placeId === placeId);
  if (existing) return res.json({ ok: true, alreadyStamped: true, stamp: existing });

  const stamp: any = {
    id: `stamp-${Date.now()}`, placeId, placeName,
    date: new Date().toISOString(), signature: null, explorerUrl: null, reward: 0,
  };
  list.push(stamp);

  if (solana && wallet !== "demo") {
    try {
      Object.assign(stamp, await solana.sendWithMemo(wallet, `Solaroam|stamp|${placeId}`, REWARD), { reward: REWARD });
    } catch (e: any) {
      console.error("Stamp tx failed:", e.message);
      stamp.chainError = e.message;
    }
  }
  res.json({ ok: true, onChain: !!stamp.signature, stamp });
});

const usedSignatures = new Set<string>();
const stakes: Record<string, any[]> = {};

// Kullanıcı cüzdan bakiyesi
app.get("/api/solana/balance/:wallet", async (req, res) => {
      if (!solana) return res.status(503).json({ ok: false, error: "Solana unavailable" });
      try {
        res.json({ ok: true, ...(await solana.getBalance(req.params.wallet)) });
      } catch (e: any) {
        res.status(400).json({ ok: false, error: e.message });
      }
    });

    // Demo için tek tıkla Localnet SOL yükleme
    app.post("/api/solana/airdrop", async (req, res) => {
      const { wallet, amountSol = 10 } = req.body;
      if (!wallet) return res.status(400).json({ ok: false, error: "wallet required" });
      if (!solana) return res.status(503).json({ ok: false, error: "Solana unavailable" });
      try {
        res.json({ ok: true, ...(await solana.airdrop(wallet, Number(amountSol))) });
      } catch (e: any) {
        res.status(500).json({ ok: false, error: e.message });
      }
    });

    // Kafede/mekanda ödeme doğrula + otomatik cashback geri gönder
    app.post("/api/solana/pay", async (req, res) => {
      const { wallet, signature, placeId = "cafe", cashbackRate = 0.05 } = req.body;
      if (!wallet || !signature) return res.status(400).json({ ok: false, error: "wallet and signature required" });
      if (!solana) return res.status(503).json({ ok: false, error: "Solana unavailable" });
      if (usedSignatures.has(signature)) return res.status(409).json({ ok: false, error: "This transaction was already processed" });

      try {
        const verified = await solana.verifyIncomingTx(signature);
        usedSignatures.add(signature);

        const cashbackSol = Number((verified.receivedSol * Number(cashbackRate)).toFixed(6));
        let cashbackTx = null;
        if (cashbackSol > 0) {
          cashbackTx = await solana.sendWithMemo(wallet, `Solaroam|cashback|${placeId}`, cashbackSol);
        }
        const { balance: newBalance } = await solana.getBalance(wallet);
        res.json({
          ok: true,
          paidSol: verified.receivedSol,
          cashbackSol,
          paymentTx: verified,
          cashbackTx,
          newBalance,
        });
      } catch (e: any) {
        console.error("Pay verify failed:", e.message);
        res.status(400).json({ ok: false, error: e.message });
      }
    });

    // Kullanıcının aktif/geçmiş stake'lerini listele
    app.get("/api/solana/stakes", (req, res) => {
      res.json(stakes[String(req.query.wallet || "demo")] ?? []);
    });

    // Hedef için SOL kilitle (stake)
    app.post("/api/solana/stake", async (req, res) => {
      const { wallet, signature, goalId = "goal", goalTitle = "Language Goal" } = req.body;
      if (!wallet || !signature) return res.status(400).json({ ok: false, error: "wallet and signature required" });
      if (!solana) return res.status(503).json({ ok: false, error: "Solana unavailable" });
      if (usedSignatures.has(signature)) return res.status(409).json({ ok: false, error: "This transaction was already used" });

      try {
        const verified = await solana.verifyIncomingTx(signature);
        usedSignatures.add(signature);

	const stake = {
          id: `stake-${Date.now()}`,
          wallet,
          goalId,
          goalTitle,
	  amountSol: verified.receivedSol,
          status: "active",
          lockSignature: signature,
          explorerUrl: verified.explorerUrl,
  		createdAt: new Date().toISOString(),
        };
        (stakes[wallet] ??= []).unshift(stake);

        const { balance: newBalance }	= await solana.getBalance(wallet);
  	res.json({ ok: true, stake, newBalance });
  	} catch (e: any) {
  	console.error("Stake failed:", e.message);
        res.status(400).json({ ok: false, error: e.message });
      }
    });

    // Stake sonuçlandır (won: true -> SOL + bonus iade, won: false -> kasada/bağışta kalır)
    app.post("/api/solana/stake/resolve", async (req, res) => {
      const { wallet, stakeId, won = true } = req.body;
      if (!wallet || !stakeId) return res.status(400).json({ ok: false, error: "wallet and stakeId required" });
      if (!solana) return res.status(503).json({ ok: false, error: "Solana unavailable" });

      const list = stakes[wallet] ?? [];
      const stake = list.find((s) => s.id === stakeId);
      if (!stake) return res.status(404).json({ ok: false, error: "Stake not found" });
      if (stake.status !== "active") return res.status(400).json({ ok: false, error: "Stake already resolved" });

      try {
        let payout = null;
        if (won) {
          const returnSol = Number((stake.amountSol + REWARD).toFixed(6));
          payout = await solana.sendWithMemo(wallet, `Solaroam|stake-win|${stake.goalId}`, returnSol);
          stake.status = "won";
          stake.payoutSol = returnSol;
          stake.payoutSignature = payout.signature;
        } else {
          stake.status = "lost";
        }
        const { balance: newBalance } = await solana.getBalance(wallet);
        res.json({ ok: true, stake, payout, newBalance });
      } catch (e: any) {
        res.status(500).json({ ok: false, error: e.message });
      }
    });

app.post("/api/solana/cashback", async (req, res) => {
  const { wallet, amountSol = REWARD / 2, note = "cashback" } = req.body;
  if (!wallet) return res.status(400).json({ error: "wallet required" });
  if (!solana) return res.json({ ok: false, error: "Solana unavailable" });
  try {
    res.json({ ok: true, amountSol, ...(await solana.sendWithMemo(wallet, `Solaroam|cashback|${note}`, amountSol)) });
  } catch (e: any) {
    console.error("Cashback tx failed:", e.message);
    res.json({ ok: false, error: e.message });
  }
});

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, "0.0.0.0", () => console.log(`Backend: http://localhost:${PORT}`));
