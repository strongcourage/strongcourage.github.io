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
cd "$OUT"
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C "$ROOT" config user.name)" \
    -c user.email="$(git -C "$ROOT" config user.email)" \
    commit -q -m "Deploy $(git -C "$ROOT" rev-parse --short HEAD) at $(date -u +%Y-%m-%dT%H:%MZ)"
# gh-pages holds only build output, so replacing its history each time is fine.
git push -q --force "$REMOTE" gh-pages

echo "Deployed. Live in ~1 minute at https://strongcourage.github.io/"
