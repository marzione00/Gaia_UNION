"""Le domande di comprensione senza la risposta segnata, per risolverle una seconda volta alla cieca.

    python3 tools/lezioni/domande.py probabilita variabili        le domande delle lezioni con quei nomi
    python3 tools/lezioni/domande.py probabilita --chiavi         le risposte, nello stesso ordine
    python3 tools/lezioni/domande.py probabilita --mescola        cambia l'ordine delle alternative nei sorgenti

Nelle prime due l'ordine delle alternative è rimescolato con un seme fisso, quindi le uscite si corrispondono. La terza si usa
una volta, su lezioni appena scritte: chi scrive tende a mettere la risposta giusta sempre allo stesso posto."""

import random
import re
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]
LEZIONI = RADICE / 'content/frontiera/lezioni'
SORGENTI = RADICE / 'sources/frontiera/lezioni'
DOMANDA = re.compile(r'^::: domanda [^\n]*\n(.*?)\n:::', re.S | re.M)
ALTERNATIVA = re.compile(r'^\((x| )\) (.*?) \| ')


def domande(testo):
    for m in DOMANDA.finditer(testo):
        righe = m.group(1).split('\n')
        scelte = [ALTERNATIVA.match(r).groups() for r in righe if ALTERNATIVA.match(r)]
        yield ' '.join(r for r in righe if r.strip() and not ALTERNATIVA.match(r)), scelte


def mescola(testo, caso):
    """Il sorgente con le alternative delle domande in un altro ordine; ogni riga porta con sé la sua traduzione."""

    def nuova(m):
        righe = m.group(0).split('\n')
        inizi = [k for k, r in enumerate(righe) if re.match(r'\((x| )\) ', r)]
        fine = inizi[-1] + 1
        while righe[fine].startswith('@ '):
            fine += 1
        scelte = [righe[a:b] for a, b in zip(inizi, [*inizi[1:], fine], strict=True)]
        caso.shuffle(scelte)
        return '\n'.join([*righe[: inizi[0]], *(r for s in scelte for r in s), *righe[fine:]])

    return re.sub(r'^::: domanda.*?^:::$', nuova, testo, flags=re.S | re.M)


def main():
    nomi = tuple(a for a in sys.argv[1:] if not a.startswith('--'))
    if not nomi:
        sys.exit(__doc__)
    if '--mescola' in sys.argv:
        for f in sorted(SORGENTI.glob('*.txt')):
            if f.stem.startswith(nomi):
                f.write_text(mescola(f.read_text(encoding='utf8'), random.Random('ordine ' + f.stem)), encoding='utf8')
        return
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
