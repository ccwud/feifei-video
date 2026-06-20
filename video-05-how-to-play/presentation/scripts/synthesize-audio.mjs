/**
 * synthesize-audio.mjs — MiniMax TTS synthesis via direct API call.
 *
 * Reads audio-segments.json, calls MiniMax TTS API for each segment,
 * downloads the mp3 to public/audio/<chapter>/<step>.mp3.
 *
 * Usage:
 *   node scripts/synthesize-audio.mjs
 *   node scripts/synthesize-audio.mjs --force
 */

import { readFileSync, existsSync, mkdirSync, writeFileSync, unlinkSync } from "fs";
import { execSync } from "child_process";
import { resolve, dirname } from "path";

const ROOT = resolve(import.meta.dirname, "..");
const SEGMENTS_FILE = resolve(ROOT, "audio-segments.json");
const OUT_DIR = resolve(ROOT, "public/audio");
const TMP_DIR = resolve(ROOT, "tmp-tts");
const FORCE = process.argv.includes("--force");

const API_KEY = "sk-api-FNoC4mewbIigHJ5Ig2qVVm-XsjqgwaSp8T0KOGV3MB_g9mN6LPM-XngBFf0gabgE-ZYZKTyC_-k6P_Is00vC0p3gmB6vLeOqdwappvnj0n3_oerDZMa1ksE";
const VOICE = "cc-flyff-clone-voice-2026";

mkdirSync(TMP_DIR, { recursive: true });

const segments = JSON.parse(readFileSync(SEGMENTS_FILE, "utf-8"));

console.log(`\n🎤 开始合成 ${segments.length} 段音频...\n`);

let ok = 0, skip = 0, fail = 0;

for (const seg of segments) {
  const outPath = resolve(OUT_DIR, seg.audio);
  const outDir = dirname(outPath);

  if (!FORCE && existsSync(outPath) && readFileSync(outPath).length > 0) {
    console.log(`  ⏭️  [${seg.chapter}/${seg.step}] 已存在，跳过`);
    skip++;
    continue;
  }

  const text = seg.text;
  if (!text) {
    console.log(`  ⏭️  [${seg.chapter}/${seg.step}] 空文本，跳过`);
    skip++;
    continue;
  }

  console.log(`  🎯  [${seg.chapter}/${seg.step}] 合成中... "${text.slice(0, 30)}..."`);

  try {
    // Write payload to temp file to avoid encoding issues with Chinese chars
    const payload = {
      model: "speech-2.8-hd",
      text: text,
      output_format: "url",
      voice_setting: { voice_id: VOICE, speed: 0.85 },
      audio_setting: { sample_rate: 32000, format: "mp3" },
    };

    const payloadPath = resolve(TMP_DIR, `payload-${seg.chapter}-${seg.step}.json`);
    writeFileSync(payloadPath, JSON.stringify(payload), "utf-8");

    // Step 1: Request TTS using @file syntax
    const curlCmd = `curl -s -X POST "https://api.minimax.chat/v1/t2a_v2" \
      -H "Authorization: Bearer ${API_KEY}" \
      -H "Content-Type: application/json" \
      -d @${JSON.stringify(payloadPath)}`;

    const resp = execSync(curlCmd, { encoding: "utf-8", timeout: 30000 });
    const data = JSON.parse(resp);

    if (data.base_resp?.status_code !== 0) {
      throw new Error(`API error: ${data.base_resp?.status_msg || "unknown"}`);
    }

    const audioUrl = data.data?.audio;
    if (!audioUrl) throw new Error("No audio URL in response");

    // Step 2: Download
    mkdirSync(outDir, { recursive: true });
    execSync(`curl -s -L ${JSON.stringify(audioUrl)} -o ${JSON.stringify(outPath)}`, {
      timeout: 60000,
    });

    const size = readFileSync(outPath).length;
    if (size === 0) throw new Error("Downloaded file is empty");

    console.log(`  ✅  [${seg.chapter}/${seg.step}] ${(size / 1024).toFixed(0)}KB`);
    ok++;

    // Cleanup temp file
    try { unlinkSync(payloadPath); } catch {}
  } catch (err) {
    console.error(`  ❌  [${seg.chapter}/${seg.step}] 失败: ${err.message}`);
    fail++;
  }
}

console.log(`\n📊 完成: ${ok} 成功, ${skip} 跳过, ${fail} 失败\n`);
