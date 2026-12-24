"""Le domande di comprensione senza la risposta segnata, per risolverle una seconda volta alla cieca.

    python3 tools/lezioni/domande.py probabilita variabili        le domande delle lezioni con quei nomi
    python3 tools/lezioni/domande.py probabilita --chiavi         le risposte, nello stesso ordine

L'ordine delle alternative è rimescolato con un seme fisso, quindi le due uscite si corrispondono."""

import random
import re
import sys
from pathlib import Path

LEZIONI = Path(__file__).resolve().parents[2] / 'content/frontiera/lezioni'
DOMANDA = re.compile(r'^::: domanda [^\n]*\n(.*?)\n:::', re.S | re.M)
ALTERNATIVA = re.compile(r'^\((x| )\) (.*?) \| ')


def domande(testo):
    for m in DOMANDA.finditer(testo):
        righe = m.group(1).split('\n')
        scelte = [ALTERNATIVA.match(r).groups() for r in righe if ALTERNATIVA.match(r)]
        yield ' '.join(r for r in righe if r.strip() and not ALTERNATIVA.match(r)), scelte


def main():
    nomi = tuple(a for a in sys.argv[1:] if not a.startswith('--'))
    if not nomi:
        sys.exit(__doc__)
    caso, chiavi, numero = random.Random(7), [], 0
    for f in sorted(LEZIONI.glob('*.md')):
        if not f.stem.startswith(nomi):
            continue
        for domanda, scelte in domande(f.read_text(encoding='utf8')):
            caso.shuffle(scelte)
            numero += 1
            chiavi.append(f'{numero}{"ABC"[[segno for segno, _ in scelte].index("x")]}')
            if '--chiavi' not in sys.argv:
                print(f'{numero}. {domanda}', *(f'   {"ABC"[i]}) {t}' for i, (_, t) in enumerate(scelte)), sep='\n')
    if '--chiavi' in sys.argv:
        print(' '.join(chiavi))


if __name__ == '__main__':
    main()
