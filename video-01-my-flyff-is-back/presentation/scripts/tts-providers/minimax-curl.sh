# ────────────────────────────────────────────────────────────────────
# MiniMax TTS provider — uses the T2A v2 REST API via curl.
#
# Endpoint: https://api.minimaxi.com/v1/t2a_v2 (China region)
#           https://api.minimax.io/v1/t2a_v2   (Global region)
# Env:     MINIMAX_API_KEY=sk-...     required
#          MINIMAX_API_URL=https://api.minimaxi.com/v1/t2a_v2   optional
# Voices:  male-qn-qingse / audiobook_male_1 / female-voice-qingse /
#          Chinese (Mandarin)_Warm_Bestie
#          (default: male-qn-qingse for Chinese TTS)
# Model:   speech-2.8-hd (default)
# ────────────────────────────────────────────────────────────────────

tts_check() {
  if ! command -v curl >/dev/null; then
    echo "✗ curl not found in PATH." >&2
    return 1
  fi
  if ! command -v jq >/dev/null; then
    echo "✗ jq is required to parse the response." >&2
    return 1
  fi
  if ! command -v xxd >/dev/null; then
    echo "✗ xxd is required to decode hex audio." >&2
    return 1
  fi
  if [[ -z "${MINIMAX_API_KEY:-}" ]]; then
    echo "✗ MINIMAX_API_KEY is not set." >&2
    return 1
  fi
}

tts_install_help() {
  cat <<'EOF' >&2
To use the MiniMax curl provider:

  Set your key:    export MINIMAX_API_KEY=sk-...
                   (get one at https://platform.minimaxi.com)
  Optional:        export MINIMAX_API_URL=https://api.minimaxi.com/v1/t2a_v2
                   (China endpoint, default)
                   export MINIMAX_API_URL=https://api.minimax.io/v1/t2a_v2
                   (Global endpoint)

Install deps (only if missing):
  curl — already preinstalled on most systems
  jq   — brew install jq / apt-get install jq
  xxd  — part of vim-common / xxd package
EOF
}

tts_synthesize() {
  local text="$1"
  local out="$2"
  local voice="${3:-male-qn-qingse}"

  local api_url="${MINIMAX_API_URL:-https://api.minimaxi.com/v1/t2a_v2}"

  local payload
  payload=$(jq -n \
    --arg t "$text" \
    --arg v "$voice" \
    '{
      model: "speech-2.8-hd",
      text: $t,
      voice_setting: {
        voice_id: $v,
        speed: 0.85,
        vol: 1,
        pitch: 0
      },
      audio_setting: {
        sample_rate: 32000,
        bitrate: 128000,
        format: "mp3",
        channel: 1
      },
      language_boost: "auto"
    }')

  local tmp_out
  tmp_out=$(mktemp)

  curl -fsS -o "$tmp_out" -X POST "$api_url" \
    -H "Authorization: Bearer $MINIMAX_API_KEY" \
    -H "Content-Type: application/json" \
    -d "$payload" 2>/dev/null

  local rc=$?
  if [[ $rc -ne 0 ]]; then
    rm -f "$tmp_out"
    return $rc
  fi

  # Extract hex audio string from JSON response and convert to binary MP3
  jq -r '.data.audio // empty' "$tmp_out" | xxd -r -p - "$out"

  local exit_code=$?
  rm -f "$tmp_out"

  if [[ $exit_code -ne 0 || ! -s "$out" ]]; then
    return 1
  fi
}
