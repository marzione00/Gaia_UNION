"""Le figure degli algoritmi: programmi, strutture dati, ordinamenti, costi, tecniche di progetto (3.10.0)."""

import math

from .base import T, fig
from .discreta import riquadro, scritta
from .sistemi import caselle, freccia


def nodo(x, y, s, c='ax', r=17, size=16, **altro):
    """Un cerchio con dentro un nome."""
    return [
        dict(t='circle', p=[x, y, r], c=c, w=2, vuoto=True, fill='none', **altro),
        scritta(x, y + size * 0.35, s, c, size, **altro),
    ]


def fra(x1, y1, x2, y2, r=18):
    """Gli estremi di un tratto fra due cerchi, fermi sul bordo."""
    d = math.hypot(x2 - x1, y2 - y1)
    ux, uy = (x2 - x1) / d, (y2 - y1) / d
    return [round(v, 1) for v in (x1 + ux * r, y1 + uy * r, x2 - ux * r, y2 - uy * r)]


@fig
def tracciato(en):
    x, y, largo, alto = 30, 44, 90, 34
    nomi = [T(en, 'resto', 'rest'), 'm', T(en, 'pezzi', 'coins')]
    it = [scritta(x + (k + 0.5) * largo, 34, n, 'muted', 15) for k, n in enumerate(nomi)]
    righe = [('87', '50', '0'), ('37', '50', '0'), ('37', '50', '1'), ('37', '20', '1')]
    for i, r in enumerate(righe):
        for k, v in enumerate(r):
            nuovo = i > 0 and righe[i - 1][k] != v
            c, parte = ('force2', 'd') if i == 1 and nuovo else ('force', 'p') if i == 0 else ('muted', None)
            altro = dict(parte=parte) if parte else {}
            it.append(riquadro(x + k * largo, y + i * alto, largo, alto, c, 2.2 if parte == 'd' else 1.4, **altro))
            it.append(scritta(x + (k + 0.5) * largo, y + i * alto + 23, v, c, 17, **altro))
    dette = [T(en, 'resto = resto − m', 'rest = rest − m'), T(en, 'pezzi = pezzi + 1', 'coins = coins + 1')]
    dette.append(T(en, 'm passa a 20', 'm moves on to 20'))
    for i, s in enumerate(dette):
        c, altro = ('force3', dict(parte='r')) if i == 0 else ('muted', {})
        it.append(
            freccia(x + 3 * largo + 8, y + (i + 0.5) * alto, x + 3 * largo + 8, y + (i + 1.5) * alto - 6, c, 2, **altro)
        )
        it.append(scritta(x + 3 * largo + 18, y + (i + 1) * alto + 4, s, c, 14, a='start', **altro))
    return dict(w=440, h=190, items=it)


@fig
def giroinvariante(en):
    it = [
        riquadro(150, 60, 120, 44, 'force2', 2.4, parte='i'),
        scritta(210, 88, 'I', 'force2', 20, parte='i'),
        riquadro(150, 170, 120, 44, 'force', 2, parte='g'),
        scritta(210, 198, T(en, 'un giro, S', 'one round, S'), 'force', 16, parte='g'),
        freccia(30, 82, 144, 82, 'force2', 2.4, parte='i'),
        scritta(34, 68, T(en, 'si arriva', 'we arrive'), 'force2', 14, a='start', parte='i'),
        freccia(180, 106, 180, 164, 'force', 2.2, parte='g'),
        scritta(172, 140, T(en, 'c è vera', 'c is true'), 'force', 14, a='end', parte='g'),
        freccia(240, 168, 240, 110, 'force', 2.2, parte='g'),
        scritta(250, 140, T(en, 'I vale ancora', 'I still holds'), 'force', 14, a='start', parte='g'),
        freccia(276, 82, 402, 82, 'force3', 2.4, parte='f'),
        scritta(340, 68, T(en, 'c è falsa', 'c is false'), 'force3', 14, parte='f'),
        scritta(340, 108, T(en, 'I e non c', 'I and not c'), 'force3', 15, parte='f'),
    ]
    return dict(w=420, h=232, items=it)


@fig
def duenomi(en):
    it = [
        scritta(74, 30, T(en, 'programma', 'program'), 'muted', 14),
        riquadro(40, 42, 68, 34, 'force2', 2, parte='a'),
        scritta(74, 65, 'a', 'force2', 18, parte='a'),
        scritta(74, 122, T(en, 'dentro la funzione', 'inside the function'), 'muted', 14),
        riquadro(40, 134, 68, 34, 'force4', 2, parte='v'),
        scritta(74, 157, 'v', 'force4', 18, parte='v'),
        freccia(112, 60, 222, 92, 'force2', 2.4, parte='a'),
        freccia(112, 150, 222, 118, 'force4', 2.4, parte='v'),
        scritta(228, 72, T(en, 'una lista sola', 'a single list'), 'force', 14, a='start', parte='o'),
    ]
    it += caselle(228, 84, 42, '35', 'force', 18, parte='o')
    it += caselle(228 + 84, 84, 42, '8', 'force3', 18, parte='m')
    it.append(scritta(333, 148, 'append(8)', 'force3', 15, parte='m'))
    return dict(w=400, h=184, items=it)


@fig
def dogana(en):
    it = [
        riquadro(108, 62, 64, 72, 'force2', 2.4, parte='d'),
        scritta(140, 92, T(en, 'legge', 'reads'), 'force2', 14, parte='d'),
        scritta(140, 112, T(en, 'e filtra', 'and filters'), 'force2', 12, parte='d'),
        riquadro(214, 48, 84, 100, 'force', 2.4, parte='n'),
        scritta(256, 92, T(en, 'nucleo', 'core'), 'force', 17, parte='n'),
        scritta(256, 114, T(en, 'calcola', 'calculates'), 'force', 13, parte='n'),
        riquadro(340, 62, 64, 72, 'force3', 2.4, parte='u'),
        scritta(372, 103, T(en, 'scrive', 'writes'), 'force3', 14, parte='u'),
        scritta(18, 84, T(en, 'testo', 'text'), 'muted', 15, a='start'),
        freccia(18, 98, 104, 98, 'muted', 2.4, parte='d'),
        freccia(176, 98, 210, 98, 'force2', 2.4, parte='d'),
        freccia(302, 98, 336, 98, 'force', 2.4, parte='n'),
        freccia(408, 98, 462, 98, 'force3', 2.4, parte='u'),
        freccia(140, 138, 140, 184, 'force4', 2.4, parte='e'),
        scritta(
            152,
            180,
            T(en, 'riga 4: importo illeggibile', 'line 4: unreadable amount'),
            'force4',
            14,
            a='start',
            parte='e',
        ),
        scritta(256, 36, T(en, 'dati sicuri', 'safe data'), 'force', 14, parte='n'),
    ]
    return dict(w=476, h=200, items=it)
