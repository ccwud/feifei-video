#!/usr/bin/env bash
# ────────────────────────────────────────────────────────────────────
# MiniMax provider — curl-based direct API call.
# Uses CN endpoint api.minimax.chat with Bearer token auth.
#
# Requires:
#   MINIMAX_API_KEY   env var (or hard-coded below)
# ────────────────────────────────────────────────────────────────────

API_KEY="${MINIMAX_API_KEY:-sk-api-FNoC4mewbIigHJ5Ig2qVVm-XsjqgwaSp8T0KOGV3MB_g9mN6LPM-XngBFf0gabgE-ZYZKTyC_-k6P_Is00vC0p3gmB6vLeOqdwappvnj0n3_oerDZMa1ksE}"
DEFAULT_VOICE="cc-flyff-clone-voice-2026"

tts_check() {
  if ! command -v curl >/dev/null; then
    echo "✗ curl not found." >&2
    return 1
  fi
  # Quick connectivity test
  local code
  code=$(curl -s -o /dev/null -w "%{http_code}" --connect-timeout 5 "https://api.minimax.chat/v1" 2>&1)
  if [[ "$code" == "308" || "$code" == "000" ]]; then
    : # CN endpoint returns 308 redirect — that's expected
  fi
}

tts_install_help() {
  cat <<'EOF' >&2
MiniMax curl provider:
  No install needed — uses curl + built-in API key.
EOF
}

tts_synthesize() {
  local text="$1"
  local out="$2"
  local voice="${3:-$DEFAULT_VOICE}"

  # Step 1: Request TTS and get audio URL
  local resp
  resp=$(curl -s -X POST "https://api.minimax.chat/v1/t2a_v2" \
    -H "Authorization: Bearer $API_KEY" \
    -H "Content-Type: application/json" \
    -d "$(cat <<JSON
{
  "model": "speech-2.8-hd",
  "text": $(echo "$text" | jq -Rs '.'),
  "output_format": "url",
  "voice_setting": {
    "voice_id": "$voice",
    "speed": 0.85
  },
  "audio_setting": {
    "sample_rate": 32000,
    "format": "mp3"
  }
}
JSON
  )")

  # Check for errors
  local status_code
  status_code=$(echo "$resp" | jq -r '.base_resp.status_code')
  if [[ "$status_code" != "0" ]]; then
    local msg
    msg=$(echo "$resp" | jq -r '.base_resp.status_msg')
    echo "✗ MiniMax TTS error ($status_code): $msg" >&2
    return 1
  fi

  # Step 2: Extract audio URL
  local audio_url
  audio_url=$(echo "$resp" | jq -r '.data.audio')
  if [[ -z "$audio_url" || "$audio_url" == "null" ]]; then
    echo "✗ No audio URL in response" >&2
    return 1
  fi

  # Step 3: Download the audio file
  mkdir -p "$(dirname "$out")"
  curl -s -L "$audio_url" -o "$out" 2>&1

  if [[ ! -f "$out" || ! -s "$out" ]]; then
    echo "✗ Failed to download audio to $out" >&2
    return 1
  fi
}
