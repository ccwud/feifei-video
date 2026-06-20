/**
 * MiniMax TTS synthesizer (Node.js)
 * Reads audio-segments.json and calls MiniMax T2A v2 API for each segment.
 * Output: public/audio/<chapter>/<step>.mp3
 *
 * Usage:
 *   MINIMAX_API_KEY=sk-... node scripts/synthesize-node.mjs
 */

import { readFileSync, mkdirSync, writeFileSync, existsSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SEGMENTS_FILE = resolve(ROOT, "audio-segments.json");
const OUT_DIR = resolve(ROOT, "public/audio");

const API_URL = process.env.MINIMAX_API_URL || "https://api.minimaxi.com/v1/t2a_v2";
const API_KEY = process.env.MINIMAX_API_KEY;
const VOICE = process.env.PRESENTATION_TTS_VOICE || "male-qn-qingse";
const FORCE = process.argv.includes("--force");

if (!API_KEY) {
  console.error("✗ MINIMAX_API_KEY is not set.");
  process.exit(1);
}

const segments = JSON.parse(readFileSync(SEGMENTS_FILE, "utf-8"));
let total = segments.length;
let synthesized = 0;
let skipped = 0;
let failed = 0;

for (let i = 0; i < segments.length; i++) {
  const { chapter, step, text, audio } = segments[i];
  const outPath = resolve(OUT_DIR, audio);
  const label = `${chapter}/${step}.mp3`;

  // Skip if already exists
  if (!FORCE && existsSync(outPath)) {
    skipped++;
    console.log(`[${String(i + 1).padStart(3)}/${total}] ${label.padEnd(20)} skip (exists)`);
    continue;
  }

  // Prepare payload
  const payload = JSON.stringify({
    model: "speech-2.8-hd",
    text: text,
    voice_setting: {
      voice_id: VOICE,
      speed: 0.85,
      vol: 1,
      pitch: 0,
    },
    audio_setting: {
      sample_rate: 32000,
      bitrate: 128000,
      format: "mp3",
      channel: 1,
    },
    language_boost: "auto",
  });

  const start = Date.now();

  try {
    const resp = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: payload,
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => "unknown error");
      throw new Error(`HTTP ${resp.status}: ${errText.slice(0, 200)}`);
    }

    const data = await resp.json();

    // MiniMax returns hex-encoded audio in .data.audio
    const hexAudio = data?.data?.audio;
    if (!hexAudio) {
      throw new Error(`No audio data in response: ${JSON.stringify(data).slice(0, 200)}`);
    }

    // Convert hex to binary
    const audioBuffer = Buffer.from(hexAudio, "hex");

    // Ensure output directory exists
    mkdirSync(dirname(outPath), { recursive: true });

    // Write MP3 file
    writeFileSync(outPath, audioBuffer);

    const elapsed = ((Date.now() - start) / 1000).toFixed(1);
    synthesized++;
    console.log(`[${String(i + 1).padStart(3)}/${total}] ${label.padEnd(20)} ✓ ${elapsed}s`);
  } catch (err) {
    failed++;
    console.error(`[${String(i + 1).padStart(3)}/${total}] ${label.padEnd(20)} ✗ FAILED: ${err.message}`);
  }
}

console.log(`\n✓ done — synthesized ${synthesized}, skipped ${skipped}, failed ${failed}`);
if (failed > 0) process.exit(2);
