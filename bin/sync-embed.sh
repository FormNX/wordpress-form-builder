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
	local src="$1" dst="$2" extra="${3:-}"
	{
		[ -n "$extra" ] && echo "$extra"
		echo "/* synced from form-gen-ai ($src) @ $SHA — do not edit here; run npm run sync-embed */"
		cat "$REPO/$src"
	} > "$DEST/$dst"
	echo "synced $src -> assets/js/$dst"
}

# Third-party attribution required by WP.org guideline 4 (source must be findable).
IR_VERSION=$(grep -o '"@iframe-resizer/parent": "[^"]*"' "$REPO/package.json" | grep -o '[0-9][0-9.]*' || echo "5")
sync_one "public/js/iframeResizer.js" "iframe-resizer.parent.js" \
	"/*! iframe-resizer v$IR_VERSION (parent) — (c) David J. Bradshaw — GPLv3 — source: https://github.com/davidjbradshaw/iframe-resizer */"
sync_one "resources/js/widget.js" "formnx-widget.js"

# formnx-popup.js imports buildModal from popupModal.js (the app bundles them). Join the two files here instead of
# running a bundler, so the plugin ships readable source (WP.org guideline 4).
{
	echo "/* synced from form-gen-ai (resources/js/popupModal.js + resources/js/formnx-popup.js) @ $SHA — do not edit here; run npm run sync-embed */"
	echo "(function () {"
	sed -E 's/^export (function|const|var|let) /\1 /' "$REPO/resources/js/popupModal.js"
	echo
	sed -E "/^import \{ buildModal \} from '\.\/popupModal';$/d" "$REPO/resources/js/formnx-popup.js"
	echo "})();"
} > "$DEST/formnx-popup.js"
if grep -qE '^(import|export) ' "$DEST/formnx-popup.js"; then
	echo "formnx-popup.js has an import or export this script does not know: update bin/sync-embed.sh" >&2
	exit 1
fi
echo "synced popupModal.js + formnx-popup.js -> assets/js/formnx-popup.js"
