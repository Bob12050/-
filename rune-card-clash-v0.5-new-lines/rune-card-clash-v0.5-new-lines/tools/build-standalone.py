from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT.parent / 'rune-card-clash-v0.5-standalone.html'

html = (ROOT / 'index.html').read_text(encoding='utf-8')
css = (ROOT / 'css/style.css').read_text(encoding='utf-8')

scripts = [
    'js/core/config.js',
    'js/core/helpers.js',
    'js/data/elements.js',
    'js/data/commands.js',
    'js/data/commands-extra.js',
    'js/data/monsters/monster-lines-core.js',
    'js/data/monsters/monster-lines-wave-01.js',
    'js/data/monsters/monster-lines-wave-02.js',
    'js/data/monsters/monster-lines-wave-03.js',
    'js/data/monsters/monster-standalone.js',
    'js/data/monsters/monster-legacy.js',
    'js/data/monsters/monster-taxonomy.js',
    'js/data/stages/stage-main.js',
    'js/data/index.js',
    'js/dev/data-validator.js',
    'js/game.js',
]

html = html.replace('<link rel="stylesheet" href="css/style.css" />', f'<style>\n{css}\n</style>')
for script in scripts:
    tag = f'<script src="{script}"></script>'
    code = (ROOT / script).read_text(encoding='utf-8')
    html = html.replace(tag, f'<script>\n{code}\n</script>')

OUT.write_text(html, encoding='utf-8')
print(OUT)
