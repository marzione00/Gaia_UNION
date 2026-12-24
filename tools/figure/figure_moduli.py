#!/usr/bin/env python3
"""Brings the figures of the book into the teaching modules of the same unit.

The chapters of the book (content/libro/<unit>.md) hold figures as `::: figura` specs and as SVG files; the
modules of the planets (content/moduli/<unit>/) are mostly text. This tool compares each figure (its caption and
the section of the chapter around it) with each section of the modules of the unit by the cosine of their tf-idf
vectors, keeps the pairs above a threshold and writes the figure at the end of the section. Rules:

  * at most MAX_MODULE figures per module, each figure in at most MAX_USES modules, never twice in one;
  * the modules of kind «capitolo» come first; the others need a stronger match (OTHER);
  * no figure without a caption, or whose caption leans on the text around it in the chapter (CONTEXT), or that
    breaks the rules of style of the modules (STYLE), or listed in EXCLUDED after reading the pairs;
  * nothing inside exercises, blocks or lists: the figure stands after the last line of the section, and the
    sections with exercises, the summaries and the lists of sources are left alone;
  * the exercises stay above MIN_SELF of the words of the planet, as tests/didattica/moduli.test.mjs asks.

An SVG is not copied: the module names the file of the book as `../../libro/fig/x.svg`. A spec is copied with the
identifier `libro-<id>`. These two forms tell the inserted figures from the text, so the tool takes them out before
it starts and gives the same files when it runs again. The choice is kept in tools/figure/figure-moduli.json, so that a
later edit of a module does not move the figures by itself.

  python3 tools/figure/figure_moduli.py            writes the figures of the saved choice into the modules
  python3 tools/figure/figure_moduli.py --check    exits with an error if the modules differ from the saved choice
  python3 tools/figure/figure_moduli.py --scegli   chooses again, saves the choice and writes the modules
  python3 tools/figure/figure_moduli.py --elenco   prints the chosen pairs with their scores, to read them

After writing, run `node scripts/indici/moduli.mjs` and `node scripts/documenti/varieta-moduli.mjs`. Only the standard library."""

import collections
import json
import math
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BOOK, MODULES, PLAN = ROOT / 'content/libro', ROOT / 'content/moduli', ROOT / 'tools/figure/figure-moduli.json'
THRESHOLD, OTHER, SECOND_USE = 0.28, 0.34, 0.42
MAX_MODULE, MAX_USES, MIN_SELF = 2, 2, 0.1205
FROM_BOOK = '../../libro/'
SVG = re.compile(r'^!\[(.*)\]\((fig/[\w-]+\.svg)(?: "\d{1,4}x\d{1,4}")?\)\s*$')
INSERTED_SVG = re.compile(r'^!\[.*\]\(\.\./\.\./libro/fig/[\w-]+\.svg(?: "\d{1,4}x\d{1,4}")?\)$')
HEADING = re.compile(r'^(#{2,3}) (.+?)(?:\s*\{#([\w-]+)\})?\s*$')
STYLE = [
    re.compile(p, re.I)
    for p in (
        r'—',
        r'\bnon (solo|soltanto)\b',
        r'\bnon\b[^.;:\n]{0,80}\bma\b',
        r'\bnon\b[^.;\n]{0,70}:',
        r', e non ',
        r', non ',
    )
]
# Words of a caption that point at something of the chapter the module does not show.
CONTEXT = re.compile(
    r"\b(quest[oa] (capitolo|sezione|paragrafo|figura|esempio)|nel (capitolo|testo|paragrafo)|del (capitolo|testo|paragrafo|problema)|capitol[oi] (precedent|successiv)\w+|(figura|tabella|sezione|esempio) (precedente|seguente|successiv[oa])|(figur[ae]|tabell[ae]|equazione|paragrafo|sezione) \(?\d|(dell|nell|all)['’](esempio|esercizio)|vist[oaie] (sopra|sotto|prima)|(qui|figura) (sopra|sotto)|del problema|stato dato|dat[oa] dal testo)",
    re.I,
)
# Sections of a module that take no figure: closing questions, summaries, sources.
SKIP = {'esercizi', 'controllo', 'fonti', 'riassunto', 'sintesi', 'verifica', 'portare', 'resta', 'griglia', 'consegna'}
SKIP_TITLE = re.compile(
    r'^(Che cosa (portare|resta)|Domande|Esercizi|In sintesi|Riassunto|Fonti|Per verificare|Da portare)', re.I
)
# Chapter sections whose words say little about a figure.
BOOK_SKIP = re.compile(r'^(esercizi|sintesi|fonti|apertura)$')
# Figures left out, or pairs left out («figure → module»), after reading them.
EXCLUDED = {
    'physics-05-08',  # a horizontal throw, matched to a section on the inclined one
    'physics-20-01',  # the adiabatic starts above the common initial state
    'disturbo → 02-pressione-volume',  # adding a substance, in a section on pressure
    'traduzione → 03-codice-genetico',  # the reading frame, in a section on degeneracy
}

STOP = set(
    """il lo la i gli le un uno una di a da in con su per tra fra e o ma se che chi cui non piu meno come dove quando
del dello della dei degli delle al allo alla ai agli alle dal dallo dalla dai dagli dalle nel nello nella nei negli nelle sul sullo sulla
sui sugli sulle col ed ad anche questo questa questi queste quello quella quelli quelle quel sono era erano essere stato stata ha hanno
aveva si ne ci vi loro suo sua suoi sue ogni tutto tutti tutte tutta due tre quattro uno prima dopo poi cosi molto poco circa ancora
sempre mai solo soltanto stesso stessa altro altra altri altre qui qua li perche quindi cioe infatti invece mentre fino senza sotto sopra
puo possono deve devono viene vengono fa fanno va vanno dice modo parte caso valore valori volta volte primo secondo terzo figura capitolo
unit mathrm frac text cdot quad left right sqrt circ approx""".split()
)


def words(text):
    """Stems of a text: no accents, no stop words, long words cut so that the endings of Italian do not count."""
    text = re.sub(r'\\[a-zA-Z]+|\{\{[^}]*\}\}|\]\([^)]*\)', ' ', text)
    text = unicodedata.normalize('NFD', text.lower())
    text = ''.join(c for c in text if not unicodedata.combining(c))
    out = []
    for w in re.findall(r'[a-zα-ω]{3,}', text):
        if w in STOP:
            continue
        w = re.sub(r'(zioni|zione)$', 'zion', w)
        w = w[:7] if len(w) > 7 else re.sub(r'[aeiou]{1,2}$', '', w) if len(w) > 3 else w
        out.append(w)
    return out


def adapt(line):
    """A caption in the style of the modules, which leave out «, non …»."""
    return line.replace(', non in scala', ', con proporzioni indicative')


def caption_of(block):
    sep = next((k for k, l in enumerate(block) if l.strip() == '---'), len(block))
    return ' '.join(l.strip() for l in block[sep + 1 :]).strip(), '\n'.join(block[:sep])


def split_blocks(lines):
    """Marks each line with the kind of block it stands in, or None."""
    kind, out = None, []
    for l in lines:
        m = re.match(r'^::: (\w+)', l)
        if m and kind is None:
            kind = m[1]
            out.append(kind)
            continue
        out.append(kind)
        if l.strip() == ':::':
            kind = None
    return out


def chapter_figures(unit):
    """The figures of a chapter: id, kind, caption, the lines a module takes, words of the section around it."""
    lines = (BOOK / (unit + '.md')).read_text(encoding='utf8').split('\n')
    kinds, figures, sections = split_blocks(lines), [], [('', '', [])]
    k = 0
    while k < len(lines):
        l = lines[k]
        h = HEADING.match(l) if kinds[k] is None else None
        if h:
            sections.append((h[3] or '', h[2], []))
        elif kinds[k] == 'figura':
            end = k
            while lines[end].strip() != ':::':
                end += 1
            name = l[len('::: figura') :].strip()
            caption, spec = caption_of(lines[k + 1 : end])
            labels = ' '.join(re.findall(r'"s"\s*:\s*"([^"]*)"', spec))
            figures.append(
                {
                    'id': name,
                    'kind': 'spec',
                    'caption': adapt(caption),
                    'labels': labels,
                    'section': len(sections) - 1,
                    'exercise': False,
                    'lines': ['::: figura libro-' + name] + [adapt(x.rstrip()) for x in lines[k + 1 : end]] + [':::'],
                }
            )
            k = end + 1
            continue
        elif SVG.match(l):
            m = SVG.match(l)
            figures.append(
                {
                    'id': m[2][4:-4],
                    'kind': 'svg',
                    'caption': adapt(m[1]),
                    'labels': '',
                    'section': len(sections) - 1,
                    'exercise': kinds[k] == 'esercizio',
                    'lines': [adapt(l.rstrip()).replace('](fig/', '](' + FROM_BOOK + 'fig/')],
                }
            )
        else:
            sections[-1][2].append(l)
        k += 1
    # A caption shared by several figures was written for a series of problems and says nothing of each one.
    captions = collections.Counter(f['caption'] for f in figures)
    for f in figures:
        f['shared'] = captions[f['caption']] > 1
        ident, title, body = sections[f['section']]
        text = '' if f['exercise'] or BOOK_SKIP.match(ident) else '\n'.join(body)
        f['around'] = words(title) * 3 + words(text)
        f['title'] = title
        f['own'] = words(f['caption']) + words(f['labels'])
    return figures


def usable(f):
    text = '\n'.join(f['lines'])
    if f['shared']:
        return False
    if not f['caption'] or len(f['caption'].split()) < 5 or CONTEXT.search(f['caption']):
        return False
    if any(p.search(text) for p in STYLE) or '{{' in text or '}}' in re.sub(r'\$[^$]+\$', '', text):
        return False
    return '](' not in f['caption'] and f['id'] not in EXCLUDED


def strip_figures(lines):
    """A module without the figures of this tool and the blank line before each."""
    out, k = [], 0
    while k < len(lines):
        end = None
        if INSERTED_SVG.match(lines[k]):
            end = k + 1
        elif re.match(r'^::: figura libro-', lines[k]):
            end = k
            while lines[end].strip() != ':::':
                end += 1
            end += 1
        if end is None:
            out.append(lines[k])
            k += 1
            continue
        if out and not out[-1]:
            out.pop()
        k = end
    return out


def module_sections(lines):
    """The sections of a module that may take a figure: index, title and the line after their last one."""
    start = lines.index('---', 1) + 1
    kinds, heads = split_blocks(lines), []
    for k in range(start, len(lines)):
        h = HEADING.match(lines[k]) if kinds[k] is None else None
        if h:
            heads.append((k, h[3] or '', h[2]))
    out = []
    for n, (k, ident, title) in enumerate(heads):
        end = heads[n + 1][0] if n + 1 < len(heads) else len(lines)
        if ident in SKIP or SKIP_TITLE.match(title) or 'esercizio' in kinds[k:end]:
            continue
        while end > k + 1 and not lines[end - 1].strip():
            end -= 1
        out.append({'id': ident, 'title': title, 'at': end, 'body': '\n'.join(lines[k + 1 : end])})
    return out


def read_module(path):
    lines = strip_figures(path.read_text(encoding='utf8').split('\n'))
    meta = dict(re.match(r'^([\w-]+):\s*(.*)$', l).groups() for l in lines[1 : lines.index('---', 1)])
    return {
        'path': path,
        'name': path.stem,
        'lines': lines,
        'type': meta['tipo'],
        'title': meta['titolo'],
        'sections': module_sections(lines),
    }


def module_files(unit):
    return sorted(p for p in (MODULES / unit).glob('[0-9][0-9]-*.md'))


def units():
    return sorted(p.name for p in MODULES.iterdir() if p.is_dir() and (BOOK / (p.name + '.md')).exists())


def vector(tokens, idf):
    c = collections.Counter(tokens)
    v = {t: (1 + math.log(n)) * idf.get(t, 0) for t, n in c.items()}
    norm = math.sqrt(sum(x * x for _, x in sorted(v.items()))) or 1
    return {t: x / norm for t, x in v.items()}


def cosine(a, b):
    if len(b) < len(a):
        a, b = b, a
    return sum(a[t] * b[t] for t in sorted(a) if t in b)


def choose():
    """The pairs figure, section of every unit, by greedy choice from the best score down."""
    data = {u: (chapter_figures(u), [read_module(p) for p in module_files(u)]) for u in units()}
    df, total = collections.Counter(), 0
    for figures, modules in data.values():
        for m in modules:
            for s in m['sections']:
                s['words'] = words(s['title']) * 3 + words(s['body'])
                df.update(set(s['words']))
                total += 1
    idf = {t: math.log(total / n) for t, n in df.items()}
    index = json.loads((MODULES / 'index.json').read_text(encoding='utf8'))['pianeti']
    plan = {}
    for unit, (figures, modules) in data.items():
        for m in modules:
            for s in m['sections']:
                s['vector'] = vector(s['words'], idf)
        pairs = []
        for f in figures:
            if not usable(f):
                continue
            own, around = vector(f['own'], idf), vector(f['around'], idf) if f['around'] else None
            for m in modules:
                if m['type'] == 'problemi' or f['id'] + ' → ' + m['name'] in EXCLUDED:
                    continue
                best = None
                for s in m['sections']:
                    # The caption says what the figure shows and weighs more than the section around it.
                    a = cosine(own, s['vector'])
                    score = 0.65 * a + 0.35 * cosine(around, s['vector']) if around else 0.9 * a
                    if best is None or score > best[0]:
                        best = (score, s)
                if best and best[0] >= (THRESHOLD if m['type'] == 'capitolo' else OTHER):
                    pairs.append(
                        (round(best[0], 4) + (0.05 if m['type'] == 'capitolo' else 0), f, m, best[1], round(best[0], 4))
                    )
        pairs.sort(key=lambda p: (-p[0], p[1]['id'], p[2]['name']))
        # Words that the captions may add before the exercises fall under the share the tests ask for.
        room = index[unit]['autovalutazione'] / MIN_SELF - sum(count(m['lines']) for m in modules)
        per, uses, taken = collections.Counter(), collections.Counter(), []
        for _, f, m, s, score in pairs:
            size = len(re.findall(r'\w+', re.sub(r'\$[^$]+\$', ' ', f['caption'])))
            if (
                per[m['name']] >= MAX_MODULE
                or uses[f['id']] >= MAX_USES
                or (uses[f['id']] and score < SECOND_USE)
                or size > room
            ):
                continue
            if any(x['modulo'] == m['name'] and x['figura'] == f['id'] for x in taken):
                continue
            per[m['name']] += 1
            uses[f['id']] += 1
            room -= size
            taken.append({'modulo': m['name'], 'sezione': s['id'], 'figura': f['id'], 'punteggio': score})
        plan[unit] = sorted(taken, key=lambda x: (x['modulo'], x['sezione'], x['figura']))
    return plan


def count(lines):
    """Words of a module as src/moduli/moduli.js counts them, to within the numbers filled in later."""
    body = '\n'.join(lines[lines.index('---', 1) + 1 :])
    body = re.sub(r'\$\$[\s\S]*?\$\$|\$[^$]+\$', ' ', re.sub(r'\{#[\w-]+\}', '', body))
    return len(re.findall(r'[^\W_]+', body))


def written(unit, chosen):
    """The text of every module of a unit with its chosen figures, by path."""
    figures = {f['id']: f for f in chapter_figures(unit)} if chosen else {}
    out = {}
    for path in module_files(unit):
        m = read_module(path)
        lines, sections = m['lines'], {s['id']: s for s in m['sections']}
        mine = [c for c in chosen if c['modulo'] == m['name']]
        for c in mine:
            if c['sezione'] not in sections or c['figura'] not in figures:
                raise SystemExit(
                    f'{unit}/{m["name"]}: la scelta «{c["figura"]}» in «{c["sezione"]}» non corrisponde più ai file: usare --scegli'
                )
        for c in sorted(mine, key=lambda c: (-sections[c['sezione']]['at'], c['figura']), reverse=False):
            at = sections[c['sezione']]['at']
            lines[at:at] = [''] + figures[c['figura']]['lines']
        out[path] = '\n'.join(lines)
    return out


def main(args):
    if '--scegli' in args:
        plan = choose()
        PLAN.write_text(
            '{\n'
            + ',\n'.join(
                f' {json.dumps(u)}: [\n' + ',\n'.join('  ' + json.dumps(c, ensure_ascii=False) for c in l) + '\n ]'
                for u, l in plan.items()
                if l
            )
            + '\n}\n',
            encoding='utf8',
        )
    plan = json.loads(PLAN.read_text(encoding='utf8'))
    if '--elenco' in args:
        for u, l in plan.items():
            figures = {f['id']: f for f in chapter_figures(u)}
            for c in l:
                f, m = figures[c['figura']], read_module(MODULES / u / (c['modulo'] + '.md'))
                s = next(s for s in m['sections'] if s['id'] == c['sezione'])
                print(
                    f'{u} {c["punteggio"]:.2f} {m["type"]} {c["modulo"][:2]} «{m["title"]} / {s["title"]}» <- {c["figura"]} [{f["title"]}]: {f["caption"]}'
                )
        return 0
    stale = []
    for u in units():
        for path, text in written(u, plan.get(u, [])).items():
            if path.read_text(encoding='utf8') != text:
                stale.append(path)
                if '--check' not in args:
                    path.write_text(text, encoding='utf8')
    if '--check' in args and stale:
        print(
            'Da rigenerare con python3 tools/figure/figure_moduli.py: '
            + ', '.join(str(p.relative_to(ROOT)) for p in stale[:10]),
            file=sys.stderr,
        )
        return 1
    pairs = [c for l in plan.values() for c in l]
    print(
        f'{len(pairs)} figure in {len({(u, c["modulo"]) for u, l in plan.items() for c in l})} moduli'
        + ('' if '--check' in args else f', {len(stale)} file scritti')
    )
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
