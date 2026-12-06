#!/usr/bin/env bash
#
# generate-ascii.sh — thin wrapper around generate-ascii.py so the
# convention is preserved whichever runner you prefer.
#
# Usage:
#   scripts/generate-ascii.sh [source.jpg] [output.txt] [width]
#
# Defaults:
#   source  = pic.jpeg
#   output  = client/public/ascii_portrait.txt
#   width   = 80
#
# Requires: python3, Pillow (PIL)
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
exec python3 "$DIR/generate-ascii.py" "$@"
