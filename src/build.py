"""Bundle src/ into a single self-contained index.html at the repo root.
Run from anywhere:  python3 src/build.py"""
import re, pathlib
d = pathlib.Path(__file__).parent
css = ''.join((d / f).read_text() for f in ['app.css', 'app2.css', 'app3.css'])
js = '\n'.join((d / f).read_text() for f in ['content_a1.js', 'content_a2.js', 'content_new.js', 'content_more.js', 'core.js', 'ui.js', 'exercises.js', 'lesson.js', 'boot.js'])
logo = re.search(r'const LOGO = `(.*?)`;', (d / 'core.js').read_text(), re.S).group(1)
out = (d / 'template.html').read_text().replace('/*CSS*/', css).replace('/*JS*/', js).replace('/*LOGO*/', logo)
(d.parent / 'index.html').write_text(out)
print(f'Built index.html ({len(out):,} bytes)')
