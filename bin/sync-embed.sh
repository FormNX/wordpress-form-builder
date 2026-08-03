#!/usr/bin/env bash
#
# Sync the front-end embed scripts from the FormNX application repo into the
# plugin so they are bundled (WP.org forbids loading remote executable code).
#
# Usage: npm run sync-embed
# Override the repo location with FORMNX_REPO_PATH.
set -euo pipefail

REPO="${FORMNX_REPO_PATH:-$HOME/Sites/form-gen-ai}"
DEST="$(cd "$(dirname "$0")/.." && pwd)/assets/js"

if [ ! -d "$REPO" ]; then
	# CI / machines without the app repo: the synced copies in assets/js are
	# committed, so building without a fresh sync is safe.
	echo "FormNX repo not found at $REPO — skipping sync, using committed assets/js copies" >&2
	exit 0
fi

SHA=$(git -C "$REPO" rev-parse --short HEAD)

sync_one() {
	local src="$1" dst="$2"
	{
		echo "/* synced from form-gen-ai ($src) @ $SHA — do not edit here; run npm run sync-embed */"
		cat "$REPO/$src"
	} > "$DEST/$dst"
	echo "synced $src -> assets/js/$dst"
}

sync_one "public/js/iframeResizer.js" "iframe-resizer.parent.js"
sync_one "resources/js/widget.js" "formnx-widget.js"
sync_one "resources/js/formnx-popup.js" "formnx-popup.js"
