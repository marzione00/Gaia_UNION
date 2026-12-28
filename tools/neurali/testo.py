#!/usr/bin/env python3
"""Il testo su cui il laboratorio «Attenzione» conta le parole: le frasi di sola prosa delle ventotto lezioni di statistica,
una lezione per riga. Si fissa una volta, così i numeri delle lezioni restano gli stessi anche se la statistica cambia.

Uso: python3 tools/neurali/testo.py"""

import re
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]
STAZIONI = [
    'statistica-descrittiva',
    'stima',
    'intervalli-di-confidenza',
    'test-di-ipotesi',
    'regressione',
    'anova-e-test-non-parametrici',
    'serie-temporali',
]


def frasi(testo):
    testo = re.sub(r'^---\n.*?\n---\n', '', testo, count=1, flags=re.S)
    testo = re.sub(r'```.*?```', '', testo, flags=re.S)
    for riga in testo.split('\n'):
        riga = riga.strip()
        if not riga or re.match(r'[:#|{$\[>\-(@]|\d+\.|\*\*\(', riga):
            continue
        riga = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', riga).replace('*', '')
        for f in re.split(r'(?<=[.!?])\s+', riga):
            if re.fullmatch(r'[A-ZÈÀÉ][^$`:\d]*[.!?]', f):
                yield f


if __name__ == '__main__':
    for cartella in ('content/frontiera', 'lingue/en/contenuti/frontiera'):
        base = RADICE / cartella
        righe = [
            ' '.join(frasi((base / f'lezioni/{s}-{k}.md').read_text())) for s in STAZIONI for k in range(1, 5)
        ]
        fuori = base / 'testi/statistica.md'
        fuori.parent.mkdir(exist_ok=True)
        fuori.write_text('\n\n'.join(righe) + '\n')
        print(fuori.relative_to(RADICE), len(' '.join(righe).split()), 'parole')
