#!/bin/sh
# sh tools/deploy.sh [build]   — WRANGLER=مسار البرنامج إذا مو بالـPATH
set -e
cd "$(dirname "$0")/.."
rm -rf .site; mkdir .site; cp -r index.html manifest.webmanifest style.css js art vendor .site/
# ملف واحد مضغوط بدل خمسين (إذا في esbuild). الملفات الكبيرة تبع المندل بتضل لحالها، وبتنحمّل وقت اللزوم
ES=${ESBUILD:-esbuild}
if command -v "$ES" >/dev/null 2>&1; then python3 -I tools/pack.py .site "$ES"; fi
# رقم النسخة من محتوى الملفات: بينحط ع كل رابط، والمتصفح بيجيب الجديد دغري
V=$(find .site -type f | LC_ALL=C sort | xargs cat | sha256sum | cut -c1-10)
sed -i "s/name=\"ver\" content=\"dev\"/name=\"ver\" content=\"$V\"/; s/\(src=\"js\/[a-z0-9-]*\.js\)\"/\1?v=$V\"/g; s/href=\"style.css\"/href=\"style.css?v=$V\"/; s/\(src=\"app\.js\)\"/\1?v=$V\"/; s/\(href=\"app\.js\)\"/\1?v=$V\"/" .site/index.html
sed -i "s/url(art\/\([a-z0-9-]*\.png\))/url(art\/\1?v=$V)/g" .site/style.css
echo "$V" > .site/version.txt
# الروابط فيها رقم النسخة، فالمتصفح بيخبّيها وما بيسأل عنها كل مرة
printf '/app.js\n  Cache-Control: public, max-age=31536000, immutable\n/style.css\n  Cache-Control: public, max-age=31536000, immutable\n/js/*\n  Cache-Control: public, max-age=31536000, immutable\n/vendor/*\n  Cache-Control: public, max-age=31536000, immutable\n/art/*\n  Cache-Control: public, max-age=86400, stale-while-revalidate=2592000\n' > .site/_headers
[ "$1" = build ] && exit 0
W=${WRANGLER:-wrangler}
"$W" deploy -c server/wrangler.toml
"$W" pages deploy --branch main --commit-dirty=true
