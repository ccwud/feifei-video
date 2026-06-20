#!/usr/bin/env python3
"""
MiniMax TTS synthesis — called from minimax-curl.sh
Usage: python3 minimax-tts.py "<text>" <out_path> [voice_id]

Uses the CN API endpoint directly.
API returns audio URL at data.audio.
"""
import json
import os
import sys
import urllib.request
import urllib.error

API_KEY = os.environ.get(
    "MINIMAX_API_KEY",
    "sk-api-FNoC4mewbIigHJ5Ig2qVVm-XsjqgwaSp8T0KOGV3MB_g9mN6LPM-XngBFf0gabgE-ZYZKTyC_-k6P_Is00vC0p3gmB6vLeOqdwappvnj0n3_oerDZMa1ksE",
)
VOICE_ID = os.environ.get("MINIMAX_VOICE", "cc-flyff-clone-voice-2026")
SPEED = float(os.environ.get("MINIMAX_SPEED", "0.85"))
API_URL = "https://api.minimax.chat/v1/t2a_v2"


def synthesize(text: str, out_path: str, voice_id: str | None = None) -> bool:
    payload = {
        "model": "speech-2.8-hd",
        "text": text,
        "output_format": "url",
        "voice_setting": {
            "voice_id": voice_id or VOICE_ID,
            "speed": SPEED,
        },
        "audio_setting": {
            "sample_rate": 32000,
            "format": "mp3",
        },
    }

    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        API_URL,
        data=body,
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except Exception as e:
        print(f"✗ MiniMax API request failed: {e}", file=sys.stderr)
        return False

    # Check base response status
    base = data.get("base_resp", {})
    status_code = base.get("status_code", -1)
    if status_code != 0:
        msg = base.get("status_msg", "unknown error")
        print(f"✗ MiniMax API error ({status_code}): {msg}", file=sys.stderr)
        return False

    # Extract audio URL — API v2 returns data.audio
    audio_url = data.get("data", {}).get("audio", "")
    if not audio_url:
        print(
            f"✗ No audio URL in response: {json.dumps(data, ensure_ascii=False)[:300]}",
            file=sys.stderr,
        )
        return False

    # Download the audio file
    try:
        urllib.request.urlretrieve(audio_url, out_path)
        if os.path.isfile(out_path) and os.path.getsize(out_path) > 0:
            return True
        print(f"✗ Downloaded file is empty: {out_path}", file=sys.stderr)
        return False
    except Exception as e:
        print(f"✗ Failed to download audio: {e}", file=sys.stderr)
        return False


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(f"Usage: {sys.argv[0]} <text> <out_path> [voice_id]", file=sys.stderr)
        sys.exit(1)

    text = sys.argv[1]
    out_path = sys.argv[2]
    voice_id = sys.argv[3] if len(sys.argv) > 3 else None

    success = synthesize(text, out_path, voice_id)
    sys.exit(0 if success else 1)
