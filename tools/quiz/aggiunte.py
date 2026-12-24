"""I modelli aggiunti alle banche dopo la prima stesura (2.7.0), scritti in un formato di testo breve in tools/quiz/aggiunte/.

`# unità` apre un'unità; `@id | argomento | concetti; … | difficoltà | parametri; …` un modello; poi F: figura, Q: quesito,
E: spiegazione, `+` alternativa esatta, `- errata :: motivo`. `[expr|cifre unità]` diventa il valore con la sua unità.
Un `!` dopo la difficoltà segna un argomento avanzato. `python3 tools/quiz/aggiunte.py` riscrive tutte le banche toccate."""

import json
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import banca
from figure_quiz import FIGURE

SECONDI = {'base': 60, 'media': 75, 'alta': 90}


def tex(s):
    def uno(m):
        e, u = m.group(1), m.group(2)
        n = '{{' + e + '}}'
        if not u:
            return '\\(' + n + '\\)'
        u = u.replace('°C', '^\\circ\\mathrm{C}').replace('ohm', '\\Omega')
        if '\\' not in u:
            u = '\\mathrm{' + u.replace('um', '\\mu m') + '}'
        elif 'k\\Omega' in u:
            u = '\\mathrm{k}\\Omega'
        return '\\(' + n + '\\ ' + u + '\\)'

    return re.sub(r'\[([A-Za-z0-9(][^\]\s]*)(?: ([^\]]+))?\]', uno, s.strip()).replace(' % ', '\\% ')


def leggi():
    out, unita, m = {}, None, None
    for f in sorted((banca.RADICE / 'tools/quiz/aggiunte').glob('*.txt')):
        for r in f.read_text(encoding='utf8').split('\n'):
            if not r.strip():
                continue
            if r.startswith('# '):
                unita = r[2:].strip()
                out.setdefault(unita, [])
                continue
            if r.startswith('@'):
                p = [x.strip() for x in r[1:].split(' | ')]
                m = {
                    'id': p[0],
                    'topic': p[1],
                    'concetti': [c.strip() for c in p[2].split(';')],
                    'diff': p[3].rstrip('!'),
                    'avanzato': p[3].endswith('!'),
                    'vars': p[4].split(';'),
                    'alt': [],
                }
                out[unita].append(m)
                continue
            k, v = r[:2], r[2:].strip()
            if k == 'F:':
                m['figura'] = v
            elif k == 'Q:':
                m['q'] = v
            elif k == 'E:':
                m['e'] = v
            elif k == '+ ':
                m['alt'].insert(0, (tex(v), None))
            elif k == '- ':
                a, w = v.split(' :: ')
                m['alt'].append((tex(a), tex(w)))
            else:
                raise ValueError(f'{f.name}: riga estranea «{r[:60]}»')
    return out


def variabile(s):
    n, *v = s.split()
    return banca.v(n, *[float(x) if '.' in x else int(x) for x in v])


def applica(b, elenco=None):
    """Aggiunge a una banca i modelli della sua unità, al posto di eventuali copie precedenti."""
    unita = b.dati['unit']
    elenco = (elenco or leggi()).get(unita, [])
    if not elenco:
        return
    pre = 'ag-' + unita[0] + unita.split('-')[1] + '-'
    b.dati['templates'] = [t for t in b.dati['templates'] if not t['id'].startswith(pre)]
    carta = banca.carta(unita)
    for m in elenco:
        vs = [variabile(x) for x in m['vars']]
        if len(m['alt']) != 5:
            raise ValueError(unita + ' ' + m['id'] + ': cinque alternative attese')
        b.modello(
            pre + m['id'],
            m['topic'],
            [banca.cerca(carta, c) for c in m['concetti']],
            m['diff'],
            SECONDI[m['diff']],
            vs,
            [],
            '1',
            '0',
            tex(m['q']),
            tex(m['e']),
            choices=m['alt'],
            avanzato=m['avanzato'],
            figura=FIGURE[m['figura']] if m.get('figura') else None,
        )


if __name__ == '__main__':
    elenco = leggi()
    n = 0
    for unita in elenco:
        p = banca.RADICE / 'content/quiz-modelli' / (unita + '.json')
        b = banca.Banca.__new__(banca.Banca)
        b.dati = json.loads(p.read_text())
        applica(b, elenco)
        p.write_text(json.dumps(b.dati, ensure_ascii=False, indent=1) + '\n')
        n += len(elenco[unita])
    print('modelli aggiunti:', n, 'in', len(elenco), 'unità')
