#!/bin/sh
# sh tools/deploy.sh [build]   — WRANGLER=مسار البرنامج إذا مو بالـPATH
set -e
cd "$(dirname "$0")/.."
rm -rf .site; mkdir .site; cp -r index.html style.css js art vendor .site/
[ "$1" = build ] && exit 0
W=${WRANGLER:-wrangler}
"$W" deploy -c server/wrangler.toml
"$W" pages deploy --branch main --commit-dirty=true
