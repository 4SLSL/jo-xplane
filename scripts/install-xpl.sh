#!/usr/bin/env bash
# Install a built Jo/JoinFS X-Plane plugin into Resources/plugins/Jo/
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "Usage: $0 <X-Plane-root> <path-to.xpl>"
  exit 1
fi

XPLANE="$1"
XPL="$2"
DEST="$XPLANE/Resources/plugins/Jo"

mkdir -p "$DEST"
case "$(basename "$XPL")" in
  mac.xpl|lin.xpl|win.xpl) cp "$XPL" "$DEST/$(basename "$XPL")" ;;
  *)
    echo "Expected mac.xpl, lin.xpl, or win.xpl"
    exit 1
    ;;
esac

echo "Installed to $DEST/$(basename "$XPL")"
