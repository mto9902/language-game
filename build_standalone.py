from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent
MODULES = (
    'lesson_helpers',
    'n5_c1',
    'n5_c2',
    'n5_c3',
    'n5_c4',
    'n5_c5',
    'n5_c6',
    'n5_lessons',
    'curriculum',
    'graphics',
    'audio',
    'lessons',
    'app',
)


def bundle_module(name):
    source = (ROOT / 'src' / f'{name}.js').read_text(encoding='utf-8')
    source = re.sub(
        r"^import\s*\{([^}]+)\}\s*from\s*'\./(\w+)\.js';\n",
        lambda match: f'const {{{match[1]}}} = {match[2]};\n',
        source,
        flags=re.M,
    )
    reexports = []

    def collect_reexport(match):
        reexports.extend(item.strip() for item in match[1].split(',') if item.strip())
        return ''

    source = re.sub(r'^export\s*\{([^}]+)\};\n?', collect_reexport, source, flags=re.M)
    exports = re.findall(r'^export (?:const|function) (\w+)', source, re.M) + reexports
    source = re.sub(r'^export ', '', source, flags=re.M)
    if re.search(r'^(?:import|export)\s|import\.meta|</script', source, re.M | re.I):
        raise ValueError(f'Cannot inline {name}.js')
    if exports:
        source += '\nreturn {' + ', '.join(exports) + '};'
    return f'const {name} = (() => {{\n{source}\n}})();'


def build():
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    html = re.sub(r'^  <link [^\n]*https://fonts\.[^\n]*\n', '', html, flags=re.M)
    html = re.sub(
        r'  <link rel="stylesheet" href="\./(styles/[^\"]+)" />',
        lambda match: '<style>\n' + (ROOT / match[1]).read_text(encoding='utf-8') + '\n</style>',
        html,
    )
    entry = '<script type="module" src="./src/app.js"></script>'
    if html.count(entry) != 1:
        raise ValueError('Could not find the app entry point')
    modules = '\n'.join(bundle_module(name) for name in MODULES)
    script = '<script>\n(() => {\n"use strict";\n' + modules + '\n})();\n</script>'
    (ROOT / 'Kotoba.html').write_text(html.replace(entry, script), encoding='utf-8')


if __name__ == '__main__':
    build()
