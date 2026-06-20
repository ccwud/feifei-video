# ────────────────────────────────────────────────────────────────────
# curls-minimax — direct curl to MiniMax CN API (no mmx-cli needed).
#
# Uses the user's cloned voice + configurable speed.
# ────────────────────────────────────────────────────────────────────

tts_synthesize() {
  local text="$1"
  local out="$2"
  local voice="${3:-}"

  local voice_id="${voice:-cc-flyff-clone-voice-2026}"
  local speed="${PRESENTATION_TTS_SPEED:-0.95}"
  local api_key="sk-api-FNoC4mewbIigHJ5Ig2qVVm-XsjqgwaSp8T0KOGV3MB_g9mN6LPM-XngBFf0gabgE-ZYZKTyC_-k6P_Is00vC0p3gmB6vLeOqdwappvnj0n3_oerDZMa1ksE"

  # Build JSON payload — use hex output to avoid a second download hop
  local payload
  payload=$(jq -n \
    --arg text "$text" \
    --arg voice_id "$voice_id" \
    --argjson speed "$speed" \
    '{
      model: "speech-2.8-hd",
      text: $text,
      output_format: "hex",
      voice_setting: { voice_id: $voice_id, speed: $speed },
      audio_setting: { sample_rate: 32000, format: "mp3" }
    }')

  # Call MiniMax CN endpoint
  local response
  response=$(curl -s -X POST "https://api.minimax.chat/v1/t2a_v2" \
    -H "Authorization: Bearer ${api_key}" \
    -H "Content-Type: application/json" \
    -d "$payload" 2>&1) || {
      echo "curl request failed" >&2
      return 1
    }

  # Check for API error
  local status
  status=$(echo "$response" | jq -r '.base_resp.status_code // 999')
  if [[ "$status" != "0" ]]; then
    local msg
    msg=$(echo "$response" | jq -r '.base_resp.status_msg // "unknown error"')
    echo "MiniMax API error (status=$status): $msg" >&2
    echo "Response: $response" >&2
    return 1
  fi

  # Decode hex audio -> mp3 file (use python for portability)
  echo "$response" | jq -r '.data.audio' | python3 -c "
import sys
data = sys.stdin.read().strip()
if data:
    sys.stdout.buffer.write(bytes.fromhex(data))
" > "$out" 2>/dev/null || {
    # fallback: try perl
    echo "$response" | jq -r '.data.audio' | perl -pe 'chomp; print pack \"H*\", \$_' > "$out" 2>/dev/null || {
      echo "Failed to decode hex audio (no python3 or perl)" >&2
      return 1
    }
  }

  # Verify output file exists and is non-empty
  if [[ ! -f "$out" || ! -s "$out" ]]; then
    echo "Output file empty or missing: $out" >&2
    return 1
  fi
}
