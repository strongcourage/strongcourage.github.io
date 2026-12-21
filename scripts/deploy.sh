#!/usr/bin/env bash
# Build the site locally (pulling the latest content from Notion) and publish
# the result to the gh-pages branch, which GitHub Pages serves as-is.
#
# Used instead of the GitHub Actions workflow because Actions minutes are
# billed for this private repo. Usage: npm run deploy
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT=$(pwd)
REMOTE=$(git remote get-url origin)

# When launched via `npm run deploy` from an older Node, the parent npm leaks
# its node path into the env; drop it so the nvm-selected Node is used.
unset NODE npm_node_execpath npm_execpath
# Never publish drafts: the draft-preview flag is for local builds only.
unset INCLUDE_DRAFTS_COLLECTION
if [ -s "$HOME/.nvm/nvm.sh" ]; then
  # shellcheck disable=SC1091
  . "$HOME/.nvm/nvm.sh"
  nvm use >/dev/null
fi

if ! grep -q '^NOTION_API_SECRET=.' .env 2>/dev/null; then
  echo "NOTION_API_SECRET missing from .env" >&2
  exit 1
fi
# Astro's integration hooks run before Vite loads .env, so export it ourselves.
set -a
# shellcheck disable=SC1091
. ./.env
set +a

npm run build

# Pages would otherwise run Jekyll over the output and drop _astro/ etc.
touch dist/.nojekyll

OUT=$(mktemp -d)
trap 'rm -rf "$OUT"' EXIT
cp -R dist/. "$OUT"

# Asset names are content-hashed, so each build renames its CSS/JS. Browsers
# may still hold a page from the previous deploy (Pages caches HTML for 10
# min), and that page would load unstyled if its assets were gone. So keep the
# previous deploy's own assets for one more deploy. _astro/.build-assets lists
# each build's own files, so older carried-over files drop out next time.
(cd "$OUT/_astro" && ls -A) > "$OUT/_astro/.build-assets"
PREV=$(mktemp -d)
trap 'rm -rf "$OUT" "$PREV"' EXIT
if git -C "$ROOT" fetch -q "$REMOTE" gh-pages 2>/dev/null &&
  git -C "$ROOT" archive FETCH_HEAD _astro | tar -x -C "$PREV" 2>/dev/null; then
  if [ -f "$PREV/_astro/.build-assets" ]; then
    KEEP=$(cat "$PREV/_astro/.build-assets")
  else
    KEEP=$(cd "$PREV/_astro" && ls -A)
  fi
  carried=0
  while IFS= read -r f; do
    if [ -n "$f" ] && [ "$f" != ".build-assets" ] && [ -f "$PREV/_astro/$f" ] && [ ! -e "$OUT/_astro/$f" ]; then
      cp "$PREV/_astro/$f" "$OUT/_astro/$f"
      carried=$((carried + 1))
    fi
  done <<<"$KEEP"
  echo "Kept $carried asset(s) from the previous deploy."
fi

cd "$OUT"
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C "$ROOT" config user.name)" \
    -c user.email="$(git -C "$ROOT" config user.email)" \
    commit -q -m "Deploy $(git -C "$ROOT" rev-parse --short HEAD) at $(date -u +%Y-%m-%dT%H:%MZ)"
# gh-pages holds only build output, so replacing its history each time is fine.
git push -q --force "$REMOTE" gh-pages

echo "Deployed. Live in ~1 minute at https://strongcourage.github.io/"
