"""Le figure degli algoritmi: programmi, strutture dati, ordinamenti, costi, tecniche di progetto (3.10.0)."""

import math

from .base import T, fig
from .discreta import riquadro, scritta
from .sistemi import caselle, freccia, linea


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


def spezzata(punti, c='muted', w=2.8, **altro):
    """Una linea che passa per tutti i punti, per le curve campionate."""
    return dict(t='poly', pts=[[round(x, 1), round(y, 1)] for x, y in punti], c=c, w=w, **altro)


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


@fig
def inserire(en):
    # sopra l'array, con le caselle che si spostano; sotto la lista, con due frecce nuove
    it = [scritta(20, 24, T(en, 'array', 'array'), 'muted', 14, a='start')]
    it += caselle(20, 34, 38, 'ab', 'force2', 17)
    it += caselle(96, 34, 38, 'X', 'force', 17, parte='s')
    it += caselle(134, 34, 38, 'cdef', 'force4', 17, parte='s')
    it.append(freccia(140, 88, 280, 88, 'force4', 2.2, parte='s'))
    it.append(scritta(290, 92, T(en, 'tutti di un posto', 'all by one place'), 'force4', 13, a='start', parte='s'))
    it.append(scritta(20, 126, T(en, 'lista', 'list'), 'muted', 14, a='start'))
    for k, c in enumerate('abcd'):
        x = 20 + k * 92
        it += caselle(x, 136, 38, c, 'force2', 17)
        if k in (0, 2):
            it.append(freccia(x + 42, 155, x + 88, 155, 'force2', 2.2))
    it += caselle(158, 206, 38, 'X', 'force', 17, parte='r')
    it.append(freccia(136, 178, 162, 202, 'force3', 2.6, parte='r'))
    it.append(freccia(194, 202, 216, 178, 'force3', 2.6, parte='r'))
    it.append(scritta(222, 230, T(en, 'due frecce', 'two arrows'), 'force3', 14, a='start', parte='r'))
    return dict(w=420, h=256, items=it)


@fig
def caricotabella(en):
    x0, y0, w, h = 46, 176, 300, 144

    def punto(a, c):
        return x0 + a * w, y0 - (c - 1) / 6 * h

    it = [linea(x0, y0, x0 + w, y0), linea(x0, y0, x0, y0 - h)]
    for c in (1, 3, 5, 7):
        it.append(scritta(x0 - 8, punto(0, c)[1] + 5, str(c), 'muted', 13, a='end'))
    for a, testo in ((0.5, T(en, '0,5', '0.5')), (1, '1')):
        it.append(linea(punto(a, 1)[0], y0, punto(a, 1)[0], y0 + 5))
        it.append(scritta(punto(a, 1)[0], y0 + 20, testo, 'muted', 13, parte='a'))
    it.append(scritta(x0 + 0.75 * w, y0 + 20, T(en, 'carico', 'load'), 'force', 14, parte='a'))
    liste = [punto(k / 20, 1 + k / 40) for k in range(21)]
    vicini = [punto(k / 100, (1 + 1 / (1 - k / 100)) / 2) for k in range(0, 93)]
    it.append(spezzata(liste, 'force3', parte='l'))
    it.append(spezzata(vicini, 'force4', parte='v'))
    it.append(scritta(x0 + w + 6, liste[-1][1] + 4, T(en, 'liste', 'lists'), 'force3', 14, a='start', parte='l'))
    it.append(scritta(x0 + 0.86 * w, 62, T(en, 'vicini', 'neighbours'), 'force4', 14, a='end', parte='v'))
    it.append(scritta(x0 + 8, 26, T(en, 'confronti', 'comparisons'), 'muted', 13, a='start'))
    return dict(w=400, h=204, items=it)


def ramo(x, y, s, c, alto=46, **altro):
    """Un ramo intero disegnato come un triangolo con la sua lettera."""
    return [
        dict(t='poly', pts=[[x, y], [x - 20, y + alto], [x + 20, y + alto]], close=True, c=c, w=2, **altro),
        scritta(x, y + alto - 12, s, c, 15, **altro),
    ]


@fig
def rotazione(en):
    it = []
    # prima: y in alto, x a sinistra
    for ox, alto, basso, parti in ((112, 'y', 'x', 'yx'), (334, 'x', 'y', 'xy')):
        verso = -1 if alto == 'y' else 1
        bx = ox + verso * 46
        it.append(linea(*fra(ox, 30, bx, 82)))
        it += nodo(ox, 30, alto, 'force2' if alto == 'x' else 'force4', parte=parti[0])
        it += nodo(bx, 82, basso, 'force2' if basso == 'x' else 'force4', parte=parti[1])
        if alto == 'y':
            foglie = ((bx, 82, bx - 34, 134, 'A', 62), (bx, 82, bx + 34, 134, 'B', 46), (ox, 30, ox + 46, 82, 'C', 46))
        else:
            foglie = ((ox, 30, ox - 46, 82, 'A', 62), (bx, 82, bx - 34, 134, 'B', 46), (bx, 82, bx + 34, 134, 'C', 46))
        for x1, y1, x2, y2, s, quanto in foglie:
            colore = {'A': 'force3', 'B': 'force', 'C': 'accent2'}[s]
            it.append(linea(*fra(x1, y1, x2, y2)[:2], x2, y2, parte=s.lower()))
            it += ramo(x2, y2, s, colore, quanto, parte=s.lower())
    it.append(freccia(196, 58, 262, 58, 'ax', 2.4))
    it.append(scritta(229, 48, T(en, 'ruota', 'rotate'), 'muted', 14))
    return dict(w=440, h=208, items=it)


@fig
def mucchiofila(en):
    # il posto 1, con il genitore e i due figli in evidenza: sopra l'albero, sotto la fila
    v = [2, 5, 3, 9, 6, 8]
    dove = [(150, 28), (90, 78), (210, 78), (54, 128), (126, 128), (180, 128)]
    veste = {0: ('force3', 'g'), 1: ('force', 'k'), 3: ('force2', 'f'), 4: ('force2', 'f')}
    it = []
    for k in range(1, 6):
        g = (k - 1) // 2
        c, p = {1: ('force3', 'g'), 3: ('force2', 'f'), 4: ('force2', 'f')}.get(k, ('muted', None))
        it.append(linea(*fra(*dove[g], *dove[k]), c=c, w=2.4 if p else 1.6, **({'parte': p} if p else {})))
    for k, x in enumerate(v):
        c, p = veste.get(k, ('muted', None))
        altro = {'parte': p} if p else {}
        it += nodo(*dove[k], str(x), c, **altro)
        it += caselle(20 + k * 46, 172, 46, [str(x)], c, 17, alto=36, **altro)
        it.append(scritta(43 + k * 46, 226, str(k), c, 13, **altro))
    it.append(scritta(306, 195, T(en, 'i valori', 'the values'), 'muted', 13, a='start'))
    it.append(scritta(306, 226, T(en, 'i posti', 'the places'), 'muted', 13, a='start'))
    return dict(w=384, h=240, items=it)


@fig
def incroci(en):
    v, passo = [3, 1, 4, 2], 70
    it = [
        scritta(20, 58, T(en, "com'è", 'as it is'), 'muted', 14, a='start'),
        scritta(20, 178, T(en, 'in ordine', 'in order'), 'muted', 14, a='start'),
    ]
    alto = {x: (128 + k * passo, 52) for k, x in enumerate(v)}
    basso = {x: (128 + (x - 1) * passo, 172) for x in v}
    for x in v:
        parte = {'parte': 'p'} if x in (3, 2) else {}
        it.append(linea(*fra(*alto[x], *basso[x], 20), c='force2' if x in (3, 2) else 'muted', w=2.2, **parte))
        for posti in (alto, basso):
            it += nodo(*posti[x], str(x), 'force2' if x in (3, 2) else 'ax', r=18, size=17, **parte)
    # gli incroci: due fili si toccano dove la stessa frazione di strada li porta allo stesso punto
    for a in range(4):
        for b in range(a + 1, 4):
            if v[a] > v[b]:
                t = (b - a) / ((b - a) + (v[a] - v[b]))
                x = 128 + (a + t * (v[a] - 1 - a)) * passo
                p = 'x' if (v[a], v[b]) == (3, 2) else 'i'
                it.append(
                    dict(
                        t='circle',
                        p=[round(x, 1), round(52 + 120 * t, 1), 7],
                        c='force',
                        w=2.4,
                        vuoto=True,
                        fill='none',
                        parte=p,
                    )
                )
    it.append(scritta(368, 118, T(en, '3 incroci', '3 crossings'), 'force', 15, a='start', parte='i'))
    return dict(w=456, h=206, items=it)


@fig
def decisioni(en):
    # l'albero che ordina a, b, c: a sinistra chi risponde sì
    it = []
    nodi = {'1': (220, 26, 'a < b'), '2': (120, 82, 'b < c'), '3': (320, 82, 'a < c')}
    nodi |= {'4': (166, 138, 'a < c'), '5': (366, 138, 'b < c')}
    foglie = [('2', 44, 138, 'abc'), ('4', 120, 194, 'acb'), ('4', 196, 194, 'cab')]
    foglie += [('3', 274, 138, 'bac'), ('5', 328, 194, 'bca'), ('5', 404, 194, 'cba')]
    for a, b in ('12', '13', '24', '35'):
        it.append(linea(nodi[a][0], nodi[a][1] + 15, nodi[b][0], nodi[b][1] - 15, c='force2', w=2, parte='p'))
    for a, x, y, _ in foglie:
        it.append(linea(nodi[a][0], nodi[a][1] + 15, x, y - 15, w=1.8, parte='f'))
    for x, y, s in nodi.values():
        it.append(riquadro(x - 34, y - 15, 68, 30, 'force2', 2, parte='p'))
        it.append(scritta(x, y + 5, s, 'force2', 15, parte='p'))
    for _, x, y, s in foglie:
        it.append(riquadro(x - 24, y - 14, 48, 28, 'force', 2, parte='f'))
        it.append(scritta(x, y + 5, s, 'force', 15, parte='f'))
    it.append(scritta(158, 46, T(en, 'sì', 'yes'), 'muted', 13))
    it.append(scritta(284, 46, T(en, 'no', 'no'), 'muted', 13))
    it.append(scritta(14, 178, T(en, '3 domande', '3 questions'), 'force3', 14, a='start', parte='r'))
    return dict(w=440, h=218, items=it)


@fig
def perno(en):
    it = [scritta(20, 26, T(en, 'prima', 'before'), 'muted', 14, a='start')]
    it += caselle(20, 36, 46, '5', 'force', 18, parte='q')
    it += caselle(66, 36, 46, '274613', 'ax', 18)
    it.append(scritta(43, 104, T(en, 'il perno', 'the pivot'), 'force', 14, parte='q'))
    it.append(freccia(204, 92, 204, 134, 'muted', 2.2))
    it.append(scritta(216, 118, T(en, '6 confronti', '6 comparisons'), 'force4', 14, a='start', parte='c'))
    it.append(scritta(20, 142, T(en, 'dopo', 'after'), 'muted', 14, a='start'))
    it += caselle(20, 152, 46, '2413', 'force2', 18)
    it += caselle(204, 152, 46, '5', 'force', 18, parte='q')
    it += caselle(250, 152, 46, '76', 'force3', 18)
    it.append(scritta(112, 222, T(en, 'minori', 'smaller'), 'force2', 14))
    it.append(scritta(228, 222, T(en, 'a posto', 'in place'), 'force', 14, parte='q'))
    it.append(scritta(304, 222, T(en, 'maggiori', 'larger'), 'force3', 14))
    return dict(w=364, h=236, items=it)


@fig
def indice(en):
    liste = [
        ('a', T(en, 'mare', 'sea'), [2, 5, 8, 12, 19], 'force2', 40),
        ('b', T(en, 'vento', 'wind'), [3, 5, 12, 13, 19, 20], 'force4', 130),
    ]
    it, posti = [], {}
    for parte, parola, pagine, c, y in liste:
        it.append(riquadro(16, y, 74, 34, c, 2, parte=parte))
        it.append(scritta(53, y + 22, parola, c, 16, parte=parte))
        it.append(freccia(94, y + 17, 122, y + 17, c, 2.2, parte=parte))
        for k, p in enumerate(pagine):
            comune = p in (5, 12, 19)
            x = 128 + k * 40
            posti[parte, p] = x + 20
            it += caselle(x, y, 40, [str(p)], 'force' if comune else c, 16, alto=34, parte='x' if comune else parte)
    for p in (5, 12, 19):
        it.append(linea(posti['a', p], 78, posti['b', p], 126, c='force', w=2.2, dash=True, parte='x'))
    return dict(w=384, h=186, items=it)


def griglia(x, y, righe, colonne, lato, c, w=1.6, **altro):
    """Quadretti disegnati con le sole linee, per contare a occhio."""
    larga, alta = colonne * lato, righe * lato
    it = [linea(x, y + r * lato, x + larga, y + r * lato, c=c, w=w, **altro) for r in range(righe + 1)]
    return it + [linea(x + k * lato, y, x + k * lato, y + alta, c=c, w=w, **altro) for k in range(colonne + 1)]


@fig
def raddoppio(en):
    it = [scritta(74, 22, 'n = 3', 'muted', 15), scritta(272, 22, 'n = 6', 'muted', 15)]
    righe = [
        ('a', 'n', 'force2', 40, (1, 3), (1, 6), '3', '6'),
        ('q', 'n²', 'force', 80, (3, 3), (6, 6), '9', '36'),
        ('e', '2ⁿ', 'force4', 192, (2, 4), (4, 16), '8', '64'),
    ]
    lato = 16
    for parte, nome, c, y, prima, dopo, quanti, poi in righe:
        it.append(scritta(16, y + 14, nome, c, 17, a='start', parte=parte))
        it += griglia(52, y, *prima, lato, c, parte=parte)
        it.append(scritta(52 + prima[1] * lato + 10, y + 13, quanti, c, 15, a='start', parte=parte))
        passo = lato if dopo[1] < 10 else 10
        it += griglia(212, y, *dopo, passo if dopo[1] < 10 else 10, c, parte=parte)
        it.append(scritta(212 + dopo[1] * passo + 10, y + 13, poi, c, 15, a='start', parte=parte))
        it.append(freccia(150, y + 8, 200, y + 8, 'muted', 2))
    return dict(w=424, h=248, items=it)


@fig
def fasciacosto(en):
    x0, y0, w, h = 40, 190, 300, 158

    def P(n, y):
        return x0 + n / 10 * w, y0 - y / 100 * h

    def costo(n):
        # un costo con una partenza alta e qualche irregolarità, poi fra 0,45 e 0,9 volte n al quadrato
        return 24 * math.exp(-n / 1.4) + 0.62 * n * n + 6 * math.sin(2.1 * n) * min(1, n / 5)

    n0 = 5.6
    tratti = [k / 10 for k in range(0, 101)]
    it = [linea(x0, y0, x0 + w + 8, y0), linea(x0, y0, x0, y0 - h - 6)]
    it.append(spezzata([P(n, 0.9 * n * n) for n in tratti], 'force4', 2.2, parte='a'))
    it.append(spezzata([P(n, 0.45 * n * n) for n in tratti], 'force3', 2.2, parte='b'))
    it.append(spezzata([P(n, costo(n)) for n in tratti], 'force2', 3, parte='f'))
    it.append(linea(P(n0, 0)[0], y0, P(n0, 0)[0], y0 - h * 0.62, c='muted', w=1.6, dash=True, parte='n'))
    it.append(scritta(P(n0, 0)[0], y0 + 19, 'n₀', 'force', 15, parte='n'))
    it.append(scritta(x0 + w + 4, y0 + 19, 'n', 'muted', 15))
    it.append(scritta(x0 + w + 8, P(10, 90)[1] + 4, 'c₂ g', 'force4', 15, a='start', parte='a'))
    it.append(scritta(x0 + w + 8, P(10, costo(10))[1] + 4, 'f', 'force2', 17, a='start', parte='f'))
    it.append(scritta(x0 + w + 8, P(10, 45)[1] + 8, 'c₁ g', 'force3', 15, a='start', parte='b'))
    return dict(w=400, h=220, items=it)


@fig
def livelliricorrenza(en):
    casi = [
        (64, 0.5, 'force2', T(en, 'vince la radice', 'the root wins'), 'a < bᵖ'),
        (200, 1, 'force', T(en, 'pareggio', 'a tie'), 'a = bᵖ'),
        (336, 2, 'force4', T(en, 'vincono le foglie', 'the leaves win'), 'a > bᵖ'),
    ]
    it = []
    for x, r, c, nome, confronto in casi:
        massimo = max(1, r**3)
        for k in range(4):
            lung = 108 * r**k / massimo
            it.append(dict(t='rect', p=[round(x - lung / 2, 1), 44 + 26 * k, round(lung, 1), 18], c=c, r=3, parte='k'))
        it.append(scritta(x, 168, nome, c, 14, parte='r'))
        it.append(scritta(x, 190, confronto, 'ax', 15, parte='r'))
    it.append(scritta(8, 22, T(en, 'il lavoro di ogni piano', 'the work of every level'), 'muted', 14, a='start'))
    return dict(w=400, h=204, items=it)


@fig
def rettalog(en):
    x0, y0, px, py = 58, 196, 58, 20
    it = [linea(x0, y0, x0 + 5 * px, y0), linea(x0, y0, x0, y0 - 8.6 * py)]
    for k in range(1, 5):
        it.append(linea(x0 + k * px, y0, x0 + k * px, y0 + 5))
        it.append(scritta(x0 + k * px, y0 + 20, T(en, f'{2 ** (k - 1)} mila', f'{2 ** (k - 1)}k'), 'muted', 13))
    for k in range(0, 5):
        it.append(linea(x0, y0 - (1 + k * 1.75) * py, x0 - 5, y0 - (1 + k * 1.75) * py))
    # tempi quasi quadratici, un poco fuori dalla retta
    misure = [(1, 1.15), (2, 3.3), (3, 5.2), (4, 7.3)]
    inizio, pendenza = -0.85, 2.03
    it.append(
        spezzata([(x0 + x * px, y0 - (inizio + pendenza * x) * py) for x in (0.5, 4.5)], 'force2', 2.6, parte='y')
    )
    for x, y in misure:
        it.append(dict(t='circle', p=[x0 + x * px, round(y0 - y * py, 1), 5], c='ax', parte='y'))
    ax, ay = x0 + 2 * px, y0 - (inizio + pendenza * 2) * py
    it.append(linea(ax, ay, ax + px, ay, c='force', w=2.4, parte='p'))
    it.append(linea(ax + px, ay, ax + px, ay - pendenza * py, c='force', w=2.4, parte='p'))
    it.append(scritta(ax + px / 2, ay + 18, '1', 'force', 15, parte='p'))
    it.append(scritta(ax + px + 9, ay - 14, 'p = 2', 'force', 15, a='start', parte='p'))
    it.append(scritta(x0 + 8, 22, 'log T', 'muted', 14, a='start'))
    it.append(scritta(x0 + 5 * px + 4, y0 + 5, 'log n', 'muted', 14, a='start'))
    return dict(w=400, h=224, items=it)


@fig
def scambio(en):
    def barra(x, w, y, s, c, **altro):
        return [riquadro(x, y, w, 30, c, 2.2, **altro), scritta(x + w / 2, y + 21, s, c, 16, **altro)]

    it = [scritta(16, 30, T(en, 'un ottimo', 'an optimum'), 'muted', 14, a='start')]
    it += barra(66, 92, 42, 'o₁', 'force2', parte='o')
    it += barra(176, 80, 42, 'o₂', 'force3', parte='r') + barra(276, 96, 42, 'o₃', 'force3', parte='r')
    it.append(scritta(16, 104, T(en, 'il goloso', 'the greedy one'), 'muted', 14, a='start'))
    it += barra(44, 74, 116, 'g₁', 'force', parte='g')
    it.append(linea(118, 148, 118, 164, c='force', w=1.6, dash=True, parte='g'))
    it.append(linea(158, 74, 158, 190, c='force2', w=1.6, dash=True, parte='o'))
    it.append(scritta(16, 180, T(en, 'dopo lo scambio', 'after the exchange'), 'muted', 14, a='start'))
    it += barra(44, 74, 192, 'g₁', 'force', parte='g')
    it += barra(176, 80, 192, 'o₂', 'force3', parte='r') + barra(276, 96, 192, 'o₃', 'force3', parte='r')
    it.append(freccia(24, 240, 384, 240, 'muted', 1.8))
    it.append(scritta(384, 258, T(en, 'tempo', 'time'), 'muted', 13, a='end'))
    return dict(w=400, h=266, items=it)


@fig
def trevicine(en):
    lato = 62
    x0, y0 = 118, 40
    it = [
        scritta(x0 + lato * 0.5, 28, 'j − 1', 'muted', 14),
        scritta(x0 + lato * 1.9, 28, 'j', 'muted', 14),
        scritta(x0 - 16, y0 + lato * 0.58, 'i − 1', 'muted', 14, a='end'),
        scritta(x0 - 16, y0 + lato * 1.98, 'i', 'muted', 14, a='end'),
    ]
    passo = 88
    quadri = [(0, 0, 'c', 'force3', '2'), (1, 0, 't', 'force4', '3'), (0, 1, 'm', 'force', '2')]
    for a, b, parte, c, valore in quadri:
        it.append(riquadro(x0 + a * passo, y0 + b * passo, lato, lato, c, 2.4, parte=parte))
        it.append(scritta(x0 + a * passo + lato / 2, y0 + b * passo + 38, valore, c, 20, parte=parte))
    it.append(riquadro(x0 + passo, y0 + passo, lato, lato, 'force2', 3))
    it.append(scritta(x0 + passo + lato / 2, y0 + passo + 38, '2', 'force2', 22))
    X, Y = x0 + passo, y0 + passo
    it.append(freccia(x0 + lato + 3, y0 + lato + 3, X - 3, Y - 3, 'force3', 2.6, parte='c'))
    it.append(freccia(X + lato / 2, y0 + lato + 3, X + lato / 2, Y - 3, 'force4', 2.4, parte='t'))
    it.append(freccia(x0 + lato + 3, Y + lato / 2, X - 3, Y + lato / 2, 'force', 2.4, parte='m'))
    it.append(
        scritta(
            X + lato + 12, y0 + lato / 2 + 5, T(en, 'togli: 3 + 1', 'remove: 3 + 1'), 'force4', 14, a='start', parte='t'
        )
    )
    it.append(scritta(x0 + lato / 2 - 18, Y + lato + 22, T(en, 'metti: 2 + 1', 'add: 2 + 1'), 'force', 14, parte='m'))
    it.append(
        scritta(
            X + lato + 12,
            Y + lato / 2 - 6,
            T(en, 'lettere uguali:', 'equal letters:'),
            'force3',
            14,
            a='start',
            parte='c',
        )
    )
    it.append(scritta(X + lato + 12, Y + lato / 2 + 14, '2 + 0', 'force3', 14, a='start', parte='c'))
    return dict(w=400, h=226, items=it)


@fig
def taglio(en):
    dove = {'S': (30, 112), 'A': (138, 44), 'B': (138, 180), 'C': (262, 44), 'D': (262, 180), 'T': (370, 112)}
    archi = [
        ('S', 'A', '8', '8'),
        ('S', 'B', '2', '6'),
        ('A', 'D', '4', '5'),
        ('A', 'C', '4', '4'),
        ('B', 'D', '2', '4'),
    ]
    archi += [('C', 'T', '4', '4'), ('D', 'T', '6', '6')]
    it = []
    for a, b, passa, tiene in archi:
        x1, y1, x2, y2 = fra(*dove[a], *dove[b], 19)
        tagliato = (a, b) in (('A', 'C'), ('D', 'T'))
        c, p = ('force4', 't') if tagliato else ('force2', 'f')
        it.append(freccia(x1, y1, x2, y2, c, 3 if tagliato else 2.2, parte=p))
        # la scritta sta accanto al tratto, dalla parte libera
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        dx, dy = {
            'SA': (-16, -8),
            'SB': (-16, 18),
            'AD': (-22, 14),
            'AC': (-16, -9),
            'BD': (0, 20),
            'CT': (18, -8),
            'DT': (20, 16),
        }[a + b]
        it.append(scritta(mx + dx, my + dy, f'{passa}/{tiene}', c, 15, parte=p))
    for n, (x, y) in dove.items():
        it += nodo(x, y, n, 'force3' if n in 'SABD' else 'ax')
    # la linea del taglio passa fra A e C, poi fra D e T
    it.append(spezzata([(214, 12), (216, 74), (262, 128), (316, 172), (336, 214)], 'force4', 2, dash=True, parte='t'))
    it.append(scritta(330, 232, T(en, 'il taglio: 4 + 6', 'the cut: 4 + 6'), 'force4', 14, parte='t'))
    return dict(w=400, h=244, items=it)


@fig
def alberogiro(en):
    punti = [(36, 110), (90, 88), (100, 150), (118, 34), (172, 96)]
    rami = [(0, 1), (0, 2), (1, 3), (1, 4)]
    giro = [0, 1, 3, 4, 2]
    it = []
    for ox, nome, c, parte in (
        (-16, T(en, "l'albero", 'the tree'), 'force3', 'a'),
        (208, T(en, 'il giro', 'the tour'), 'force', 'g'),
    ):
        P = [(x + ox, y) for x, y in punti]
        for a, b in rami:
            tratto = dict(c=c, w=3) if parte == 'a' else dict(c='muted', w=1.6, dash=True)
            it.append(linea(*fra(*P[a], *P[b], 9), **tratto, parte='a'))
        if parte == 'g':
            for a, b in zip(giro, giro[1:] + giro[:1]):
                if (a, b) in rami:
                    # il tratto del giro corre accanto al ramo
                    x1, y1, x2, y2 = fra(*P[a], *P[b], 10)
                    d = math.hypot(x2 - x1, y2 - y1)
                    sx, sy = (y2 - y1) / d * 5, -(x2 - x1) / d * 5
                    it.append(freccia(x1 + sx, y1 + sy, x2 + sx, y2 + sy, c, 2.4, parte='g'))
                else:
                    it.append(freccia(*fra(*P[a], *P[b], 11), c, 2.4, parte='g'))
        for x, y in P:
            it.append(dict(t='circle', p=[x, y, 6], c='ax', w=2, vuoto=True, fill='none'))
        it.append(scritta(ox + 104, 182, nome, c, 15, parte=parte))
    it.append(freccia(178, 100, 226, 100, 'muted', 2.2, parte='d'))
    return dict(w=400, h=196, items=it)
