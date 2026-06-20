#!/usr/bin/env python3
"""
synthesize-audio.py — Python-based TTS runner (no jq needed).

Reads audio-segments.json and calls minimax-tts.py for each segment.
Usage: python3 synthesize-audio.py [--voice <voice_id>] [--provider-dir <dir>]
"""
import json
import os
import subprocess
import sys
import time

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SCRIPT_DIR)
SEGMENTS_FILE = os.path.join(ROOT, "audio-segments.json")
OUT_DIR = os.path.join(ROOT, "public", "audio")
PROVIDER_SCRIPT = os.path.join(SCRIPT_DIR, "tts-providers", "minimax-tts.py")


def main():
    voice = sys.argv[2] if len(sys.argv) > 2 and sys.argv[1] == "--voice" else None

    if not os.path.isfile(SEGMENTS_FILE):
        print(f"✗ {SEGMENTS_FILE} not found. Run: npm run extract-narrations")
        sys.exit(1)

    if not os.path.isfile(PROVIDER_SCRIPT):
        print(f"✗ Provider script not found: {PROVIDER_SCRIPT}")
        sys.exit(1)

    with open(SEGMENTS_FILE, "r", encoding="utf-8") as f:
        segments = json.load(f)

    total = len(segments)
    synthesized = 0
    skipped = 0
    failed = 0

    for i, seg in enumerate(segments, 1):
        chapter = seg["chapter"]
        step = seg["step"]
        text = seg["text"]
        audio_rel = seg["audio"]

        out_path = os.path.join(OUT_DIR, audio_rel)

        if os.path.isfile(out_path):
            skipped += 1
            print(f"[{i:3d}/{total}] {audio_rel:<20} skip (exists)")
            continue

        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        start = time.time()

        cmd = [sys.executable, PROVIDER_SCRIPT, text, out_path]
        if voice:
            cmd.append(voice)

        result = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        elapsed = time.time() - start

        if result.returncode == 0 and os.path.isfile(out_path) and os.path.getsize(out_path) > 0:
            synthesized += 1
            print(f"[{i:3d}/{total}] {audio_rel:<20} OK {elapsed:.1f}s")
        else:
            failed += 1
            err = result.stderr.strip() or "unknown error"
            print(f"[{i:3d}/{total}] {audio_rel:<20} FAIL {err}")
            if result.stdout:
                print(f"    stdout: {result.stdout.strip()[:200]}")

    print(f"\n== Done: synthesized {synthesized}, skipped {skipped}, failed {failed}")
    sys.exit(0 if failed == 0 else 2)


if __name__ == "__main__":
    main()
