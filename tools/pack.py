# python3 tools/pack.py DIR ESBUILD: كل ملفات index.html بملف واحد app.js، وتصغير الستايل
import re, subprocess, sys
from pathlib import Path
D, ES = Path(sys.argv[1]), sys.argv[2]
h = (D / 'index.html').read_text(encoding='utf8')
tag = re.compile(r'<script src="(js/[a-z0-9-]+\.js)"></script>\n?')
files = tag.findall(h)
run = lambda t, kind: subprocess.run([ES, '--minify', '--charset=utf8', '--loader=' + kind, '--log-level=error'], input=t, capture_output=True, text=True, encoding='utf8', check=True).stdout
# الأسامي العامة مشتركة بين الملفات، وesbuild ما بيغيّرها برّا الوحدات
(D / 'app.js').write_text(run('\n;\n'.join((D / f).read_text(encoding='utf8') for f in files), 'js'), encoding='utf8')
css = run((D / 'style.css').read_text(encoding='utf8'), 'css')
(D / 'style.css').write_text(css, encoding='utf8')
first = True
def one(m):
    global first
    r = '<script src="app.js"></script>\n' if first else ''
    first = False
    return r
h = tag.sub(one, h)
h = h.replace('<link rel="stylesheet" href="style.css">', '<link rel="preload" as="script" href="app.js">\n<link rel="stylesheet" href="style.css">\n<link rel="preload" as="font" type="font/woff" href="vendor/fonts/ahwa-pixel-600.woff" crossorigin>\n<link rel="preload" as="font" type="font/woff" href="vendor/fonts/ahwa-pixel-800.woff" crossorigin>')
(D / 'index.html').write_text(h, encoding='utf8')
for f in files: (D / f).unlink()
print('app.js', len(files), 'files', (D / 'app.js').stat().st_size // 1024, 'KB')
