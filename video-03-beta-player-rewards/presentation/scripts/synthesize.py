"""Direct MiniMax TTS synthesis — reads audio-segments.json, writes mp3s."""
import json
import subprocess
import sys
import os
import time
from pathlib import Path

API_KEY = "sk-api-FNoC4mewbIigHJ5Ig2qVVm-XsjqgwaSp8T0KOGV3MB_g9mN6LPM-XngBFf0gabgE-ZYZKTyC_-k6P_Is00vC0p3gmB6vLeOqdwappvnj0n3_oerDZMa1ksE"
VOICE_ID = "cc-flyff-clone-voice-2026"
SPEED = 0.95
API_URL = "https://api.minimax.chat/v1/t2a_v2"

ROOT = Path(__file__).resolve().parent.parent
SEGMENTS_FILE = ROOT / "audio-segments.json"
OUT_DIR = ROOT / "public" / "audio"


def synthesize(text: str, out_path: Path) -> bool:
    """Call MiniMax TTS API, decode hex audio, write to out_path."""
    payload = json.dumps({
        "model": "speech-2.8-hd",
        "text": text,
        "output_format": "hex",
        "voice_setting": {"voice_id": VOICE_ID, "speed": SPEED},
        "audio_setting": {"sample_rate": 32000, "format": "mp3"},
    })

    try:
        result = subprocess.run(
            [
                "curl", "-s", "-X", "POST", API_URL,
                "-H", f"Authorization: Bearer {API_KEY}",
                "-H", "Content-Type: application/json",
                "-d", payload,
            ],
            capture_output=True, text=True, timeout=60,
        )
        if result.returncode != 0:
            print(f"  curl error: {result.stderr}", file=sys.stderr)
            return False

        resp = json.loads(result.stdout)
    except (json.JSONDecodeError, subprocess.TimeoutExpired) as e:
        print(f"  API call failed: {e}", file=sys.stderr)
        return False

    status = resp.get("base_resp", {}).get("status_code", 999)
    if status != 0:
        msg = resp.get("base_resp", {}).get("status_msg", "unknown")
        print(f"  API error ({status}): {msg}", file=sys.stderr)
        return False

    hex_audio = resp.get("data", {}).get("audio", "")
    if not hex_audio:
        # Try URL fallback
        audio_url = resp.get("data", {}).get("url", "")
        if audio_url:
            print(f"  downloading from URL...")
            dl = subprocess.run(
                ["curl", "-s", "-o", str(out_path), audio_url],
                capture_output=True, timeout=30,
            )
            return dl.returncode == 0 and out_path.stat().st_size > 0
        print(f"  no audio in response", file=sys.stderr)
        return False

    try:
        raw = bytes.fromhex(hex_audio.strip())
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_bytes(raw)
        return out_path.stat().st_size > 0
    except ValueError as e:
        print(f"  hex decode failed: {e}", file=sys.stderr)
        return False


def main():
    if not SEGMENTS_FILE.exists():
        print(f"✗ {SEGMENTS_FILE} not found. Run: npm run extract-narrations")
        sys.exit(1)

    segments = json.loads(SEGMENTS_FILE.read_text(encoding="utf-8"))
    total = len(segments)
    ok = 0
    skip = 0
    fail = 0

    print(f"MiniMax TTS · voice={VOICE_ID} · speed={SPEED}")
    print(f"Segments: {total} · output: {OUT_DIR}\n")

    for i, seg in enumerate(segments, 1):
        chapter = seg["chapter"]
        step = seg["step"]
        text = seg["text"]
        out_path = OUT_DIR / seg["audio"]

        print(f"[{i:2d}/{total}] {chapter}/{step}.mp3 ... ", end="", flush=True)

        if out_path.exists():
            print("skip (exists)")
            skip += 1
            continue

        t0 = time.time()
        if synthesize(text, out_path):
            elapsed = time.time() - t0
            size_kb = out_path.stat().st_size / 1024
            print(f"OK {elapsed:.0f}s ({size_kb:.0f} KB)")
            ok += 1
        else:
            elapsed = time.time() - t0
            print(f"FAILED ({elapsed:.0f}s)")
            fail += 1

    print(f"\nDone — synthesized {ok}, skipped {skip}, failed {fail}")
    if fail > 0:
        sys.exit(2)


if __name__ == "__main__":
    main()
