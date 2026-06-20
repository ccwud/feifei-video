# ────────────────────────────────────────────────────────────────────
# MiniMax direct-curl provider — uses the CN API endpoint directly.
#
# Delegates to minimax-tts.py for reliable JSON handling (avoids
# Git-Bash + jq / pipe / encoding issues on Windows).
#
# API key from memory, voice id from memory (cloned voice).
# ────────────────────────────────────────────────────────────────────

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PY_SCRIPT="$SCRIPT_DIR/minimax-tts.py"

MINIMAX_API_KEY="${MINIMAX_API_KEY:-sk-api-FNoC4mewbIigHJ5Ig2qVVm-XsjqgwaSp8T0KOGV3MB_g9mN6LPM-XngBFf0gabgE-ZYZKTyC_-k6P_Is00vC0p3gmB6vLeOqdwappvnj0n3_oerDZMa1ksE}"
MINIMAX_VOICE="${MINIMAX_VOICE:-cc-flyff-clone-voice-2026}"

tts_check() {
  if ! command -v python3 >/dev/null; then
    echo "✗ python3 not found." >&2
    return 1
  fi
  if [[ -z "$MINIMAX_API_KEY" ]]; then
    echo "✗ MINIMAX_API_KEY is not set." >&2
    return 1
  fi
  if [[ ! -f "$PY_SCRIPT" ]]; then
    echo "✗ minimax-tts.py not found at $PY_SCRIPT" >&2
    return 1
  fi
  # Quick connectivity test
  local code
  code=$(python3 -c "
import urllib.request;
try:
    r = urllib.request.urlopen('https://api.minimax.chat/v1/t2a_v2', timeout=5)
    print(r.status)
except urllib.error.HTTPError as e:
    print(e.code)
except Exception as e:
    print('000')
" 2>/dev/null)
  if [[ "$code" = "000" ]]; then
    echo "⚠  MiniMax CN endpoint unreachable — network issue?" >&2
    return 1
  fi
}

tts_install_help() {
  cat <<'EOF' >&2
This provider uses MiniMax CN API via Python 3.

  MINIMAX_API_KEY  API key (inline default from memory)
  MINIMAX_VOICE    voice id (default: cc-flyff-clone-voice-2026)

Requires: python3 (with urllib, json — all stdlib)
EOF
}

tts_synthesize() {
  local text="$1"
  local out="$2"
  local voice="${3:-$MINIMAX_VOICE}"

  mkdir -p "$(dirname "$out")"

  python3 "$PY_SCRIPT" "$text" "$out" "$voice" 2>&1
  local rc=$?

  if [[ $rc -eq 0 && -f "$out" && -s "$out" ]]; then
    return 0
  fi
  return 1
}
