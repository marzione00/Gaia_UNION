"""Le figure delle reti neurali: neuroni, filtri, attenzione, modelli che generano, agenti, spiegazioni (3.15.0)."""

import math

from .apprendimento import nodo
from .base import Piano, T, fig
from .statistica import campana, riempi, scritta, tacche


def tratto(p, c='muted', w=1.6, **altro):
    """Un segmento in pixel."""
    return dict(t='line', p=p, c=c, w=w, **altro)


def freccia(p, c='force', w=2.6, **altro):
    """Una freccia in pixel."""
    return dict(t='arrow', p=p, c=c, w=w, **altro)


def riquadro(x, y, largo, alto, c='force', **altro):
    """Un rettangolo con gli angoli smussati, vuoto se non si dice altro."""
    return dict(t='rect', p=[x, y, largo, alto], c=c, r=altro.pop('r', 6), vuoto=altro.pop('vuoto', True), **altro)


def cornice(x, y, w, h, c='accent', spesso=3, **altro):
    """Un riquadro di sole righe, che lascia vedere ciò che contiene."""
    angoli = ((x, y), (x + w, y), (x + w, y + h), (x, y + h))
    return [tratto([*angoli[k], *angoli[(k + 1) % 4]], c, spesso, **altro) for k in range(4)]


# ----------------------------------------------------------------- gradiente e retropropagazione


@fig
def unneurone(en):
    # tre ingressi pesati, la somma con la soglia, l'attivazione, l'uscita
    it = []
    for k, y in enumerate((34, 92, 150)):
        it += [
            dict(t='circle', p=[40, y, 17], c='ax', vuoto=True),
            dict(t='text', p=[40, y + 6], s='x', sub=str(k + 1), size=17, i=True),
            freccia([58, y, 170, 92 + (y - 92) * 0.22], 'force2', 2.4, parte='w'),
            dict(
                t='text',
                p=[108, y + (-4, -10, 2)[k]],
                s='w',
                sub=str(k + 1),
                size=16,
                c='force2',
                i=True,
                parte='w',
            ),
        ]
    it += [
        dict(t='circle', p=[194, 92, 24], c='force', vuoto=True, w=2.6, parte='z'),
        scritta(194, 99, 'Σ', 'force', 22, parte='z'),
        freccia([194, 158, 194, 118], 'force', 2.2, parte='z'),
        scritta(194, 176, 'b', 'force', 17, i=True, parte='z'),
        freccia([219, 92, 262, 92], 'ax', 2.4),
        dict(t='text', p=[240, 82], s='z', size=16, c='force', i=True, parte='z'),
        riquadro(264, 62, 76, 60, 'force3', parte='f'),
        dict(
            t='poly',
            pts=[[272, 112], [288, 111], [296, 104], [302, 92], [308, 80], [316, 73], [332, 72]],
            c='force3',
            w=3,
            parte='f',
        ),
        freccia([341, 92, 392, 92], 'accent', 2.6, parte='a'),
        scritta(406, 98, 'a', 'accent', 19, i=True, parte='a'),
        scritta(302, 142, T(en, 'attivazione', 'activation'), 'force3', 14.5, parte='f'),
    ]
    return dict(w=424, h=188, items=it)


@fig
def treretteuntriangolo(en):
    # tre rette sfumate, ognuna con il suo lato buono, chiudono un triangolo attorno a un gruppo
    p = Piano(132, 104, 40)
    dentro = ((0, 0.1), (0.4, 0.3), (-0.4, 0.2), (0.1, -0.4), (-0.3, -0.3), (0.5, -0.2), (0.1, 0.6))
    fuori = [(1.95 * math.cos(t), 1.95 * math.sin(t)) for t in [0.15 + 2 * math.pi * k / 13 for k in range(13)]]
    vertici = [(1.42 * math.cos(t), 1.42 * math.sin(t)) for t in (math.pi / 2, math.pi * 7 / 6, math.pi * 11 / 6)]
    vertici = [(1.25 * a, 1.25 * b) for a, b in vertici]
    it = []
    for k in range(3):
        (a, b), (c, d) = vertici[k], vertici[(k + 1) % 3]
        g = 0.28
        it.append(
            p.linea(
                a - g * (c - a), b - g * (d - b), c + g * (c - a), d + g * (d - b), 'force2', 2.4, dash=True, parte='n'
            )
        )
    it += [dict(t='poly', pts=[p.p(*v) for v in vertici], close=True, w=3.2, c='accent', parte='u')]
    it += [p.punto(x, y, 'force', 5) for x, y in dentro]
    it += [p.punto(x, y, 'ax', 5) for x, y in fuori]
    it += [
        scritta(262, 62, T(en, 'una retta per neurone', 'one line per neuron'), 'force2', 15, a='start', parte='n'),
        scritta(262, 104, T(en, 'l’uscita accetta chi', 'the output accepts'), 'accent', 15, a='start', parte='u'),
        scritta(
            262, 123, T(en, 'le soddisfa tutte e tre', 'points good for all three'), 'accent', 15, a='start', parte='u'
        ),
    ]
    return dict(w=460, h=206, items=it)


@fig
def pieghechesimoltiplicano(en):
    # la funzione a tenda applicata una, due e tre volte: 2, 4 e 8 tratti
    def tenda(x):
        return 2 * x if x <= 0.5 else 2 - 2 * x

    it = []
    f = tenda
    for k in range(3):
        p = Piano(26 + 138 * k, 132, 112, 100)
        punti = []
        n = 2 ** (k + 1)
        for j in range(n + 1):
            x = v = j / n
            for _ in range(k + 1):
                v = f(v)
            punti.append((x, v))
        it += [*p.assi(0, 1.06, 0, 1.08), p.spezzata(punti, ('force', 'force2', 'accent')[k], 3, parte='t')]
        nome = T(en, ('uno strato', 'due strati', 'tre strati')[k], ('one layer', 'two layers', 'three layers')[k])
        it += [
            scritta(p.X(0.5), 156, nome, 'ax', 14.5),
            scritta(
                p.X(0.5), 176, T(en, f'{n} tratti', f'{n} pieces'), ('force', 'force2', 'accent')[k], 14.5, parte='t'
            ),
        ]
    return dict(w=430, h=188, items=it)


@fig
def andataeritorno(en):
    # w, z, a, L in fila: sopra i valori vanno avanti, sotto le derivate tornano moltiplicandosi
    it = []
    nomi = ('w', 'z', 'a', 'L')
    xs = (46, 158, 270, 382)
    for x, s in zip(xs, nomi):
        it += [dict(t='circle', p=[x, 84, 22], c='ax', vuoto=True, w=2.2), scritta(x, 91, s, 'ax', 20, i=True)]
    sopra = ('· x', 'φ', T(en, 'perdita', 'loss'))
    for k in range(3):
        it += [
            freccia([xs[k] + 24, 76, xs[k + 1] - 24, 76], 'force', 2.4, parte='v'),
            scritta((xs[k] + xs[k + 1]) / 2, 62, sopra[k], 'force', 15.5, parte='v'),
            freccia([xs[k + 1] - 24, 94, xs[k] + 24, 94], 'force2', 2.6, parte='l'),
        ]
    locali = (('∂z', '∂w'), ('∂a', '∂z'), ('∂L', '∂a'))
    for k, (s, g) in enumerate(locali):
        x = (xs[k] + xs[k + 1]) / 2
        it += [
            scritta(x, 122, s, 'force2', 15.5, i=True, parte='l'),
            tratto([x - 13, 127, x + 13, 127], 'force2', 1.6, parte='l'),
            scritta(x, 143, g, 'force2', 15.5, i=True, parte='l'),
        ]
    it += [
        scritta(214, 24, T(en, 'i valori vanno avanti', 'the values go forwards'), 'force', 15, parte='v'),
        scritta(
            214,
            176,
            T(en, 'le derivate tornano, moltiplicandosi', 'the derivatives come back, multiplying'),
            'force2',
            15,
            parte='l',
        ),
    ]
    return dict(w=428, h=188, items=it)


@fig
def duestradeunsolopeso(en):
    # un peso usato in due posti: i due contributi che tornano si sommano
    it = [
        *nodo(56, 86, 'w', 'accent', 52, parte='s'),
        *nodo(190, 36, T(en, 'primo uso', 'first use'), 'force', 108),
        *nodo(190, 136, T(en, 'secondo uso', 'second use'), 'force', 108),
        *nodo(356, 86, 'L', 'ax', 52),
        freccia([330, 78, 246, 44], 'force2', 2.6),
        freccia([330, 94, 246, 128], 'force2', 2.6),
        freccia([135, 46, 83, 74], 'force2', 2.6, parte='s'),
        freccia([135, 126, 83, 98], 'force2', 2.6, parte='s'),
        scritta(104, 48, '0,8' if not en else '0.8', 'force2', 15.5, parte='s'),
        scritta(100, 134, '−0,3' if not en else '−0.3', 'force2', 15.5, parte='s'),
        scritta(56, 182, '0,8 − 0,3 = 0,5' if not en else '0.8 − 0.3 = 0.5', 'accent', 15.5, a='start', parte='s'),
    ]
    return dict(w=400, h=194, items=it)


def _discesa(passo, beta, passi, da=(-4, 0.6), k=64):
    """Il cammino sulla valle (x² + k y²)/2, con l'inerzia beta."""
    x, y = da
    vx = vy = 0.0
    via = [(x, y)]
    for _ in range(passi):
        vx, vy = beta * vx + x, beta * vy + k * y
        x, y = x - passo * vx, y - passo * vy
        via.append((x, y))
    return via


@fig
def vallestretta(en):
    # sopra il passo semplice che rimbalza, sotto lo stesso passo con l'inerzia
    it = []
    for j, (passo, beta, passi, c, parte, nome) in enumerate(
        (
            (0.0295, 0, 30, 'force2', 's', T(en, 'passo semplice', 'plain step')),
            (0.02, 0.8, 30, 'force', 'i', T(en, 'con l’inerzia', 'with momentum')),
        )
    ):
        p = Piano(262, 64 + 118 * j, 52, 56)
        for h in (0.5, 2, 5, 10, 18):
            a = math.sqrt(2 * h)
            punti = [
                p.p(a * math.cos(t), a / 8 * math.sin(t))
                for t in [2 * math.pi * k / 60 for k in range(61)]
                if -4.7 <= a * math.cos(t) <= 3
            ]
            if a <= 3:
                it.append(dict(t='poly', pts=punti, c='muted', w=1.1))
            else:
                su = [
                    p.p(x, math.sqrt(a * a - x * x) / 8)
                    for x in [-min(a, 4.7) + k * (min(a, 4.7) + 3) / 50 for k in range(51)]
                    if abs(x) <= a
                ]
                giu = [[u, round(2 * p.oy - v, 1)] for u, v in su]
                it += [dict(t='poly', pts=su, c='muted', w=1.1), dict(t='poly', pts=giu, c='muted', w=1.1)]
        via = _discesa(passo, beta, passi)
        it += [p.spezzata(via, c, 2.2, parte=parte)]
        it += [p.punto(*q, c, 2.8, parte=parte) for q in via]
        it += [p.punto(0, 0, 'accent', 5), scritta(410, 18 + 118 * j, nome, c, 15, a='end', parte=parte)]
    return dict(w=424, h=244, items=it)


@fig
def bloccoconscorciatoia(en):
    # un blocco: l'ingresso passa di lato e si somma a ciò che gli strati hanno calcolato
    y = 118
    it = [
        scritta(24, y + 6, 'a', 'ax', 20, i=True),
        freccia([36, y, 92, y], 'ax', 2.4),
        riquadro(94, y - 26, 182, 52, 'force', parte='f'),
        scritta(185, y - 2, T(en, 'due strati con pesi', 'two layers with weights'), 'force', 15, parte='f'),
        scritta(185, y + 17, 'F(a)', 'force', 16, i=True, parte='f'),
        freccia([277, y, 318, y], 'force', 2.4, parte='f'),
        dict(t='circle', p=[334, y, 15], c='accent', vuoto=True, w=2.4, parte='s'),
        scritta(334, y + 7, '+', 'accent', 22, parte='s'),
        freccia([350, y, 404, y], 'accent', 2.6, parte='s'),
        scritta(382, y - 12, 'a + F(a)', 'accent', 16, i=True, parte='s'),
        dict(t='poly', pts=[[60, y], [60, 40], [334, 40], [334, y - 24]], c='force2', w=2.6, parte='i'),
        freccia([334, 76, 334, y - 17], 'force2', 2.6, parte='i'),
        scritta(197, 30, T(en, 'l’ingresso, così com’è', 'the input, just as it is'), 'force2', 15, parte='i'),
    ]
    return dict(w=432, h=162, items=it)


# ----------------------------------------------------------------- reti convoluzionali


def griglia(x, y, valori, lato, bordo='muted'):
    """Un foglio di quadretti: pieni dove il valore è diverso da zero, con un'altra tinta per i negativi."""
    n, m = len(valori), len(valori[0])
    it = [dict(t='rect', p=[x, y, m * lato, n * lato], c=bordo, r=2, vuoto=True)]
    for i, r in enumerate(valori):
        for j, v in enumerate(r):
            if abs(v) > 0.02:
                it.append(
                    dict(
                        t='rect',
                        p=[x + j * lato + 1, y + i * lato + 1, lato - 2, lato - 2],
                        c='force' if v > 0 else 'force2',
                        r=1,
                    )
                )
    return it


@fig
def finestrasulfoglio(en):
    # un foglio di sette per sette, la finestra di tre per tre, il filtro, la mappa di cinque per cinque
    foglio = [[1 if 1 <= r <= 5 and 3 <= c <= 6 else 0 for c in range(7)] for r in range(7)]
    filtro = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]]
    mappa = [
        [sum(filtro[i][j] * foglio[r + i][c + j] for i in range(3) for j in range(3)) for c in range(5)]
        for r in range(5)
    ]
    u, x0, y0 = 20, 18, 34
    r, c = 2, 1
    it = griglia(x0, y0, foglio, u)
    it += [
        *cornice(x0 + c * u, y0 + r * u, 3 * u, 3 * u, parte='f'),
        scritta(x0 + 70, 24, T(en, 'immagine', 'image'), 'ax', 14.5),
    ]
    fx, fy = 188, 58
    for i in range(3):
        for j in range(3):
            v = filtro[i][j]
            it += [
                dict(t='rect', vuoto=True, p=[fx + 28 * j, fy + 28 * i, 27, 27], c='force3', r=2, parte='w'),
                scritta(fx + 28 * j + 13.5, fy + 28 * i + 19, str(v).replace('-', '−'), 'force3', 14.5, parte='w'),
            ]
    it += [
        scritta(fx + 42, 48, T(en, 'filtro', 'filter'), 'force3', 14.5, parte='w'),
        freccia([160, 104, 184, 104], 'ax', 2.2),
        freccia([276, 104, 300, 104], 'ax', 2.2),
        *griglia(306, 54, mappa, u),
        *cornice(306 + c * u, 54 + r * u, u, u, parte='m'),
        scritta(356, 44, T(en, 'mappa', 'map'), 'accent', 14.5, parte='m'),
        scritta(88, 196, '7 × 7', 'muted', 14),
        scritta(230, 196, '3 × 3', 'muted', 14),
        scritta(356, 196, '5 × 5', 'muted', 14),
    ]
    return dict(w=424, h=206, items=it)


@fig
def primaospostaofiltra(en):
    # spostare e poi filtrare dà lo stesso foglio di filtrare e poi spostare
    a = [[1 if (r, c) in ((1, 1), (2, 1), (3, 1), (3, 2)) else 0 for c in range(6)] for r in range(6)]

    def sposta(m):
        return [[m[r][c - 2] if c >= 2 else 0 for c in range(6)] for r in range(6)]

    def filtra(m):
        return [[m[r][c] - (m[r][c - 1] if c else 0) for c in range(6)] for r in range(6)]

    u = 13
    posti = {'a': (40, 24), 'b': (300, 24), 'c': (40, 134), 'd': (300, 134)}
    it = []
    for k, m in (('a', a), ('b', sposta(a)), ('c', filtra(a)), ('d', filtra(sposta(a)))):
        it += griglia(*posti[k], m, u)
    it += [
        freccia([128, 63, 290, 63], 'force3', 2.6, parte='s'),
        freccia([128, 173, 290, 173], 'force3', 2.6, parte='s'),
        freccia([79, 106, 79, 130], 'accent', 2.6, parte='f'),
        freccia([339, 106, 339, 130], 'accent', 2.6, parte='f'),
        scritta(209, 54, T(en, 'sposta di due', 'shift by two'), 'force3', 15, parte='s'),
        scritta(209, 164, T(en, 'sposta di due', 'shift by two'), 'force3', 15, parte='s'),
        scritta(92, 123, T(en, 'filtra', 'filter'), 'accent', 15, a='start', parte='f'),
        scritta(326, 123, T(en, 'filtra', 'filter'), 'accent', 15, a='end', parte='f'),
    ]
    return dict(w=420, h=222, items=it)


@fig
def zonevistedaunpunto(en):
    # tre strati di finestre larghe tre: un punto in cima vede 3, 5, 7 punti
    it = []
    ys = (30, 76, 122, 168)
    for k, y in enumerate(ys):
        for j in range(9):
            x = 40 + 30 * j
            vivo = abs(j - 4) <= k
            it.append(
                dict(
                    t='circle',
                    p=[x, y, 8],
                    c=('accent', 'force3', 'force2', 'force')[k] if vivo else 'muted',
                    **({} if vivo else {'vuoto': True}),
                    parte='v',
                )
            )
        if k:
            for j in range(9):
                if abs(j - 4) <= k - 1:
                    for d in (-1, 0, 1):
                        it.append(tratto([40 + 30 * j, ys[k - 1] + 9, 40 + 30 * (j + d), y - 9], 'muted', 1.2))
    nomi = (
        T(en, 'terzo strato', 'third layer'),
        T(en, 'secondo: vede 3', 'second: sees 3'),
        T(en, 'primo: vede 5', 'first: sees 5'),
        T(en, 'immagine: vede 7', 'image: sees 7'),
    )
    for y, s, c in zip(ys, nomi, ('accent', 'force3', 'force2', 'force')):
        it.append(scritta(306, y + 5, s, c, 14.5, a='start', parte='v'))
    return dict(w=428, h=188, items=it)


@fig
def imbutodimappe(en):
    # le mappe diventano più piccole e più numerose, poi un elenco di punteggi
    it = []
    strati = ((20, 88, 1, 'force'), (126, 62, 3, 'force2'), (232, 40, 5, 'force3'), (332, 24, 7, 'accent'))
    for x, lato, quante, c in strati:
        passo = 7
        y = 100 - (lato + passo * (quante - 1)) / 2
        for k in range(quante):
            it.append(riquadro(x + passo * k, y + passo * k, lato, lato, c, r=3, parte='m'))
    it += [
        scritta(64, 184, T(en, 'toni', 'tones'), 'force', 14.5),
        scritta(164, 184, T(en, 'bordi', 'edges'), 'force2', 14.5),
        scritta(266, 184, T(en, 'pezzi', 'parts'), 'force3', 14.5),
        scritta(366, 184, T(en, 'oggetti', 'objects'), 'accent', 14.5),
        scritta(
            30,
            20,
            T(en, 'il lato si riduce, le mappe aumentano', 'the side shrinks, the maps multiply'),
            'muted',
            14.5,
            a='start',
            parte='m',
        ),
    ]
    return dict(w=420, h=196, items=it)


# ----------------------------------------------------------------- transformer


@fig
def pezzoepostosommati(en):
    # un pezzo di parola pesca la sua riga da una tabella, il posto porta il suo segno, i due si sommano
    pezzi = ('re', 'sam', 'pling_') if en else ('cam', 'pion', 'ato_')
    it = []
    for k, s in enumerate(pezzi):
        x = 26 + 74 * k
        vivo = k == 1
        it += [
            riquadro(x, 24, 68, 32, 'force' if vivo else 'muted', **({'parte': 'e'} if vivo else {})),
            scritta(x + 34, 46, s, 'force' if vivo else 'muted', 16, **({'parte': 'e'} if vivo else {})),
            scritta(x + 34, 16, str(k + 1), 'force2' if vivo else 'muted', 13.5, **({'parte': 'p'} if vivo else {})),
        ]
    e = (0.7, 0.2, 0.9, 0.4, 0.6, 0.1)
    q = (0.3, 0.8, 0.5, 0.6, 0.2, 0.9)

    def riga(x, y, v, c, parte):
        out = []
        for j, a in enumerate(v):
            out += [
                riquadro(x + 24 * j, y, 23, 30, c, r=2, parte=parte),
                dict(t='rect', p=[x + 24 * j + 4, y + 26 - 21 * min(a, 1), 15, 21 * min(a, 1)], c=c, r=1, parte=parte),
            ]
        return out

    it += [
        freccia([134, 58, 134, 84], 'force', 2.2, parte='e'),
        *riga(62, 88, e, 'force', 'e'),
        scritta(134, 142, '+', 'ax', 20),
        *riga(62, 152, q, 'force2', 'p'),
        freccia([212, 135, 252, 135], 'ax', 2.4),
        *riga(260, 120, [(a + b) / 2 for a, b in zip(e, q)], 'accent', 's'),
        scritta(332, 106, T(en, 'ingresso della rete', 'input of the network'), 'accent', 15, parte='s'),
        scritta(230, 84, T(en, 'riga del pezzo', 'row of the piece'), 'force', 15, a='start', parte='e'),
        scritta(230, 196, T(en, 'segno del posto', 'mark of the place'), 'force2', 15, a='start', parte='p'),
    ]
    return dict(w=424, h=208, items=it)


@fig
def domandachiavevalore(en):
    # una parola fa una domanda, le altre rispondono con le chiavi, i contenuti si sommano in proporzione
    parole = ('the cat', 'saw', 'an apple') if en else ('la gatta', 'vide', 'una mela')
    pesi = (0.09, 0.05, 0.86)
    it = [
        *nodo(66, 112, T(en, '«la»', '“it”'), 'force', 74, parte='q'),
        scritta(66, 86, T(en, 'domanda q', 'query q'), 'force', 15, parte='q'),
    ]
    for k, (s, w) in enumerate(zip(parole, pesi)):
        y = 44 + 68 * k
        it += [
            freccia([104, 112 + 10 * (k - 1), 172, y + 6 * (1 - k)], 'force', 1 + 4 * w, parte='q'),
            riquadro(176, y - 17, 92, 34, 'force2', parte='k'),
            scritta(222, y + 5, s, 'force2', 15, parte='k'),
            scritta(300, y + 5, f'{round(100 * w)}%', 'ax', 15.5, parte='a'),
            freccia([326, y, 366, 112 + 9 * (k - 1)], 'accent', 1 + 4 * w, parte='v'),
        ]
    it += [
        scritta(222, 18, T(en, 'chiavi k', 'keys k'), 'force2', 15, parte='k'),
        scritta(300, 18, T(en, 'pesi', 'weights'), 'ax', 15, parte='a'),
        dict(t='circle', p=[386, 112, 17], c='accent', vuoto=True, w=2.4, parte='v'),
        scritta(386, 119, '+', 'accent', 22, parte='v'),
        scritta(386, 152, T(en, 'valori v', 'values v'), 'accent', 15, parte='v'),
    ]
    return dict(w=428, h=206, items=it)


@fig
def unbloccoditrasformatore(en):
    # un blocco: attenzione, poi strato denso, ognuno con la sua normalizzazione e la sua scorciatoia
    y = 112
    it = [freccia([14, y, 46, y], 'force2', 2.4, parte='i')]
    x = 46
    for nome, c, parte in (
        (T(en, 'attenzione', 'attention'), 'force', 'a'),
        (T(en, 'strato denso', 'dense layer'), 'force3', 'd'),
    ):
        it += [
            riquadro(x + 22, y - 24, 102, 48, c, parte=parte),
            scritta(x + 73, y + 5, nome, c, 15, parte=parte),
            freccia([x, y, x + 20, y], 'force2', 2.4, parte='i'),
            freccia([x + 126, y, x + 142, y], c, 2.4, parte=parte),
            dict(t='circle', p=[x + 154, y, 11], c='accent', vuoto=True, w=2.2),
            scritta(x + 154, y + 6, '+', 'accent', 18),
            dict(
                t='poly', pts=[[x + 8, y], [x + 8, 60], [x + 154, 60], [x + 154, y - 18]], c='force2', w=2.4, parte='i'
            ),
            freccia([x + 154, 80, x + 154, y - 12], 'force2', 2.4, parte='i'),
        ]
        x += 166
    it += [
        freccia([x, y, x + 34, y], 'force2', 2.4, parte='i'),
        scritta(
            210,
            40,
            T(
                en,
                'le scorciatoie portano avanti la riga di ogni posto',
                'the shortcuts carry forward the row of every place',
            ),
            'force2',
            14.5,
            parte='i',
        ),
        scritta(119, 162, T(en, 'fra posti diversi', 'between places'), 'force', 14.5, parte='a'),
        scritta(285, 162, T(en, 'dentro ogni posto', 'inside each place'), 'force3', 14.5, parte='d'),
    ]
    return dict(w=424, h=176, items=it)


@fig
def quotetagliate(en):
    # le quote delle parole possibili: come sono, più fredde, tagliate alle prime
    parole = ('mean', 'line', 'curve', 'road', 'cat') if en else ('media', 'retta', 'curva', 'strada', 'gatta')
    p = [0.4, 0.25, 0.18, 0.12, 0.05]
    freddo = [v**2 for v in p]
    freddo = [v / sum(freddo) for v in freddo]
    tenute = [v / sum(p[:3]) if k < 3 else 0 for k, v in enumerate(p)]
    it = []
    for j, (nome, v, c, parte) in enumerate(
        (
            (T(en, 'come sono', 'as they are'), p, 'force', 'o'),
            (T(en, 'temperatura ½', 'temperature ½'), freddo, 'force2', 't'),
            (T(en, 'prime tre', 'top three'), tenute, 'accent', 'k'),
        )
    ):
        x = 66 + 122 * j
        it.append(scritta(x + 46, 20, nome, c, 15, parte=parte))
        for k, a in enumerate(v):
            y = 34 + 30 * k
            if a:
                it += [
                    dict(t='rect', p=[x, y, round(100 * a, 1), 20], c=c, r=2, parte=parte),
                    scritta(x + 100 * a + 6, y + 15, f'{round(100 * a)}%', c, 13.5, a='start', parte=parte),
                ]
            else:
                it.append(scritta(x + 4, y + 15, '×', 'muted', 15, a='start', parte=parte))
    it += [scritta(56, 49 + 30 * k, s, 'ax', 14.5, a='end') for k, s in enumerate(parole)]
    return dict(w=432, h=190, items=it)


# ----------------------------------------------------------------- modelli che generano


ZERO = (
    (0, 0, 1, 1, 1, 1, 0, 0),
    (0, 1, 1, 0, 0, 1, 1, 0),
    (0, 1, 0, 0, 0, 0, 1, 0),
    (0, 1, 0, 0, 0, 0, 1, 0),
    (0, 1, 0, 0, 0, 0, 1, 0),
    (0, 1, 0, 0, 0, 0, 1, 0),
    (0, 1, 1, 0, 0, 1, 1, 0),
    (0, 0, 1, 1, 1, 1, 0, 0),
)


def toni(x, y, valori, lato, c='force', **altro):
    """Una figura a quadretti in cui il lato del quadretto pieno dice quanto è forte il tono."""
    n, m = len(valori), len(valori[0])
    it = [riquadro(x, y, m * lato, n * lato, 'muted', r=2)]
    for i, r in enumerate(valori):
        for j, v in enumerate(r):
            u = (lato - 1) * max(0, min(1, v))
            if u > 1.2:
                it.append(
                    dict(
                        t='rect',
                        p=[
                            round(x + (j + 0.5) * lato - u / 2, 1),
                            round(y + (i + 0.5) * lato - u / 2, 1),
                            round(u, 1),
                            round(u, 1),
                        ],
                        c=c,
                        r=1,
                        **altro,
                    )
                )
    return it


@fig
def clessidradidue(en):
    # sessantaquattro toni, due numeri, sessantaquattro toni
    it = [
        *toni(18, 48, ZERO, 11),
        dict(t='poly', pts=[[118, 44], [184, 78], [184, 106], [118, 140]], close=True, c='force2', w=2.6, parte='c'),
        scritta(148, 97, 'c', 'force2', 19, i=True, parte='c'),
        dict(t='circle', p=[206, 80, 9], c='accent', parte='z'),
        dict(t='circle', p=[206, 104, 9], c='accent', parte='z'),
        dict(t='poly', pts=[[228, 78], [294, 44], [294, 140], [228, 106]], close=True, c='force3', w=2.6, parte='d'),
        scritta(264, 97, 'g', 'force3', 19, i=True, parte='d'),
        *toni(310, 48, [[0.85 * v + 0.08 for v in r] for r in ZERO], 11, 'force3', parte='d'),
        scritta(62, 32, T(en, '64 toni', '64 tones'), 'force', 15),
        scritta(206, 56, T(en, '2 numeri', '2 numbers'), 'accent', 15, parte='z'),
        scritta(354, 32, T(en, 'rifatta', 'rebuilt'), 'force3', 15, parte='d'),
        scritta(148, 166, T(en, 'codifica', 'encoder'), 'force2', 15, parte='c'),
        scritta(264, 166, T(en, 'disegna', 'decoder'), 'force3', 15, parte='d'),
    ]
    return dict(w=416, h=178, items=it)


@fig
def coprireoscegliere(en):
    # due gobbe, la campana larga che le copre, quella stretta che ne sceglie una
    p = Piano(210, 162, 38, 180)

    def due(x):
        return 0.5 * campana(-2, 0.6)(x) + 0.5 * campana(2, 0.6)(x)

    it = [
        riempi(p, due, -5, 5, 'force', parte='p'),
        *p.assi(-5.2, 5.2),
        p.curva(due, -5, 5, 'force', 2.8, passi=120, parte='p'),
        p.curva(campana(0, 2.088), -5, 5, 'force2', 3, passi=90, parte='a'),
        p.curva(campana(-2, 0.605), -4.6, 0.6, 'accent', 3, passi=90, parte='b'),
        *tacche(p, (-4, -2, 0, 2, 4), lambda v: str(v).replace('-', '−')),
        scritta(306, 60, T(en, 'forma vera', 'true shape'), 'force', 15, a='start', parte='p'),
        scritta(214, 114, T(en, 'copre', 'covers'), 'force2', 15, parte='a'),
        scritta(152, 34, T(en, 'sceglie', 'chooses'), 'accent', 15, a='start', parte='b'),
    ]
    return dict(w=420, h=192, items=it)


@fig
def rumoreandataeritorno(en):
    # una cifra che si riempie di rumore, e la strada del ritorno
    from random import Random

    it = []
    for k, resta in enumerate((1.0, 0.7, 0.35, 0.0)):
        r = Random(11)
        v = [
            [max(0, min(1, resta * a + math.sqrt(1 - resta**2) * (0.45 + 0.32 * r.gauss(0, 1)))) for a in riga]
            for riga in ZERO
        ]
        x = 14 + 104 * k
        it += toni(x, 52, v, 10.5, 'force' if k < 3 else 'muted')
        nome = ('x₀', 'x₁', 'x₂', 'x₃')[k]
        it.append(scritta(x + 42, 160, nome, 'ax', 16, i=True))
        if k < 3:
            it += [
                freccia([x + 60, 38, x + 128, 38], 'force2', 2.4, parte='a'),
                freccia([x + 128, 176, x + 60, 176], 'accent', 2.6, parte='r'),
            ]
    it += [
        scritta(212, 24, T(en, 'si aggiunge rumore', 'noise is added'), 'force2', 15, parte='a'),
        scritta(
            212, 200, T(en, 'una rete impara a toglierlo', 'a network learns to remove it'), 'accent', 15, parte='r'
        ),
    ]
    return dict(w=424, h=212, items=it)


@fig
def oltrelarichiesta(en):
    # il passo senza richiesta, quello con la richiesta, e il passo che esagera la differenza
    o, u, c = (40, 156), (150, 70), (222, 96)
    g = (u[0] + 2.4 * (c[0] - u[0]), u[1] + 2.4 * (c[1] - u[1]))
    it = [
        freccia([*o, *u], 'force2', 2.8, parte='u'),
        freccia([*o, *c], 'force', 2.8, parte='c'),
        freccia([*u, c[0] - 4, c[1] - 1.5], 'muted', 1.8),
        dict(t='line', p=[*c, *g], c='accent', w=1.8, dash=True, parte='g'),
        freccia([*o, *g], 'accent', 3.2, parte='g'),
        dict(t='circle', p=[*o, 5], c='ax'),
        scritta(o[0] - 6, o[1] + 24, 'x', 'ax', 17, i=True),
        scritta(120, 50, T(en, 'senza richiesta', 'without the request'), 'force2', 15, parte='u'),
        scritta(236, 90, T(en, 'con la richiesta', 'with the request'), 'force', 15, a='start', parte='c'),
        scritta(240, 172, T(en, 'insistendo', 'insisting'), 'accent', 15.5, a='start', parte='g'),
    ]
    return dict(w=420, h=190, items=it)


# ----------------------------------------------------------------- apprendimento per rinforzo


@fig
def girodellagente(en):
    # l'agente sceglie una mossa, l'ambiente risponde con un premio e un nuovo stato
    it = [
        riquadro(40, 72, 116, 52, 'force', w=2.6),
        scritta(98, 104, T(en, 'agente', 'agent'), 'force', 17),
        riquadro(268, 72, 116, 52, 'force3', w=2.6),
        scritta(326, 104, T(en, 'ambiente', 'environment'), 'force3', 16),
        dict(t='poly', pts=[[98, 71], [98, 40], [326, 40]], c='force2', w=2.6, parte='a'),
        freccia([326, 40, 326, 70], 'force2', 2.6, parte='a'),
        scritta(212, 30, T(en, 'mossa a', 'action a'), 'force2', 15.5, parte='a'),
        dict(t='poly', pts=[[300, 125], [300, 156], [118, 156]], c='accent', w=2.8, parte='r'),
        freccia([118, 156, 118, 126], 'accent', 2.8, parte='r'),
        scritta(209, 148, T(en, 'premio r', 'reward r'), 'accent', 15.5, parte='r'),
        dict(t='poly', pts=[[352, 125], [352, 188], [70, 188]], c='ax', w=2.2, parte='s'),
        freccia([70, 188, 70, 126], 'ax', 2.2, parte='s'),
        scritta(209, 206, T(en, 'stato nuovo s′', 'new state s′'), 'ax', 15.5, parte='s'),
    ]
    return dict(w=424, h=216, items=it)


@fig
def valoredaivicini(en):
    # una casella, la mossa voluta e le due scivolate, con i valori delle caselle di arrivo
    u, cx, cy = 62, 208, 146
    it = []

    def casella(x, y, s, c='muted', w=1.6, size=17, **altro):
        return [
            riquadro(x - u / 2, y - u / 2, u, u, c, w=w, **altro),
            scritta(x, y + 6, s, 'ax' if c == 'muted' else c, size, **altro),
        ]

    it += casella(cx, cy - 104, '0.92' if en else '0,92')
    it += casella(cx + 118, cy, '−1')
    it += casella(cx - 118, cy, T(en, 'muro', 'wall'), size=15)
    it += casella(cx, cy, 'V', 'accent', 3, 21, parte='v')
    it += [
        freccia([cx, cy - 33, cx, cy - 71], 'force2', 4.4, parte='p'),
        freccia([cx + 33, cy, cx + 85, cy], 'force2', 2, parte='p'),
        freccia([cx - 33, cy, cx - 85, cy], 'force2', 2, parte='p'),
        scritta(cx + 12, cy - 46, '80%', 'force2', 15.5, a='start', parte='p'),
        scritta(cx + 58, cy - 9, '10%', 'force2', 14.5, parte='p'),
        scritta(cx - 58, cy - 9, '10%', 'force2', 14.5, parte='p'),
        scritta(270, 34, T(en, 'mossa voluta: su', 'chosen move: up'), 'force2', 15, a='start', parte='p'),
        scritta(270, 54, T(en, 'una volta su cinque', 'one time in five'), 'force2', 15, a='start', parte='p'),
        scritta(270, 73, T(en, 'si scivola di lato', 'we slip sideways'), 'force2', 15, a='start', parte='p'),
    ]
    return dict(w=424, h=188, items=it)


@fig
def duestradesullorlo(en):
    # la griglia del precipizio, la strada corta sull'orlo e quella larga
    u = 32
    x0, y0 = 20, 36
    it = []
    for r in range(4):
        for c in range(12):
            x, y = x0 + c * u, y0 + r * u
            orlo = r == 3 and 0 < c < 11
            it.append(riquadro(x, y, u - 2, u - 2, 'force2' if orlo else 'muted', r=3, w=1.2, vuoto=not orlo))

    def centro(r, c):
        return [x0 + c * u + u / 2 - 1, y0 + r * u + u / 2 - 1]

    corta = [(3, 0), (2, 0), (2, 11), (3, 11)]
    larga = [(3, 0), (0, 0), (0, 11), (3, 11)]
    for via, c, parte, d in ((larga, 'force3', 'f', -4), (corta, 'accent', 'm', 4)):
        pts = [[p[0] + d, p[1]] for p in (centro(*q) for q in via)]
        it += [
            dict(t='poly', pts=pts, c=c, w=3.4, parte=parte),
            freccia([*pts[-2], pts[-1][0], pts[-1][1] + 6], c, 3.4, parte=parte),
        ]
    it += [
        scritta(60, 24, T(en, 'al largo: 17 passi', 'keeping clear: 17 steps'), 'force3', 15, a='start', parte='f'),
        scritta(236, 24, T(en, 'sull’orlo: 13 passi', 'along the edge: 13 steps'), 'accent', 15, a='start', parte='m'),
        scritta(212, 184, T(en, 'precipizio: −100 e si riparte', 'cliff: −100 and back to the start'), 'force2', 15),
    ]
    return dict(w=424, h=196, items=it)


@fig
def daiconfrontialpremio(en):
    # coppie di risposte confrontate da persone, un modello del premio, un modello che scrive e si corregge
    it = []
    for k, (alto, nome) in enumerate(((True, 'A'), (False, 'B'))):
        y = 44 + 62 * k
        c = 'accent' if alto else 'muted'
        it += [riquadro(16, y, 92, 48, c, w=2.4 if alto else 1.6, parte='c')]
        for j, largo in enumerate((66, 72, 44)):
            it.append(tratto([28, y + 14 + 10 * j, 28 + largo * 0.92, y + 14 + 10 * j], c, 3, parte='c'))
        it.append(scritta(122, y + 30, '✓' if alto else '', 'accent', 18, parte='c'))
    it += [
        freccia([134, 98, 172, 98], 'ax', 2.4),
        riquadro(176, 70, 94, 56, 'force2', w=2.4, parte='r'),
        scritta(223, 94, T(en, 'modello', 'reward'), 'force2', 15, parte='r'),
        scritta(223, 113, T(en, 'del premio', 'model'), 'force2', 15, parte='r'),
        freccia([272, 86, 316, 86], 'force2', 2.6, parte='r'),
        freccia([316, 112, 272, 112], 'force', 2.6, parte='p'),
        riquadro(320, 70, 92, 56, 'force', w=2.4, parte='p'),
        scritta(366, 94, T(en, 'modello', 'writing'), 'force', 15, parte='p'),
        scritta(366, 113, T(en, 'che scrive', 'model'), 'force', 15, parte='p'),
        scritta(16, 28, T(en, 'una persona sceglie', 'a person chooses'), 'accent', 14.5, a='start', parte='c'),
        scritta(294, 60, T(en, 'voto', 'score'), 'force2', 14.5, parte='r'),
        scritta(294, 146, T(en, 'risposta', 'answer'), 'force', 14.5, parte='p'),
    ]
    return dict(w=428, h=176, items=it)


# ----------------------------------------------------------------- spiegabilità e limiti


@fig
def colonnamescolata(en):
    # una tabella con una colonna rimescolata, il modello fermo, la quota di giuste prima e dopo
    toni_ = [[0.9, 0.3, 0.6], [0.2, 0.8, 0.4], [0.6, 0.5, 0.95], [0.35, 0.15, 0.7], [0.75, 0.65, 0.2]]
    giro = [2, 4, 0, 1, 3]
    u, x0, y0 = 28, 26, 46
    it = []
    for r in range(5):
        for c in range(3):
            v = toni_[giro[r] if c == 1 else r][c]
            col = 'accent' if c == 1 else 'force3'
            it.append(
                riquadro(
                    x0 + c * (u + 12), y0 + r * u, u - 4, u - 4, 'muted', w=1, **({'parte': 'm'} if c == 1 else {})
                )
            )
            q = (u - 8) * v
            m = (u - 4 - q) / 2
            it.append(
                dict(
                    t='rect',
                    p=[x0 + c * (u + 12) + m, y0 + r * u + m, q, q],
                    c=col,
                    r=2,
                    **({'parte': 'm'} if c == 1 else {}),
                )
            )
    it += [
        scritta(78, 32, T(en, 'rimescolata', 'shuffled'), 'accent', 15, parte='m'),
        freccia([150, 116, 186, 116], 'ax', 2.6),
        riquadro(190, 90, 96, 52, 'force', w=2.6, parte='f'),
        scritta(238, 113, T(en, 'modello', 'model'), 'force', 15.5, parte='f'),
        scritta(238, 132, T(en, 'fermo', 'unchanged'), 'force', 15.5, parte='f'),
        freccia([288, 116, 324, 116], 'ax', 2.6),
        dict(t='rect', p=[334, 60, 24, 126], c='force3', r=3),
        dict(t='rect', p=[376, 88, 24, 98], c='accent', r=3, parte='d'),
        scritta(346, 50, '97%', 'force3', 15),
        scritta(394, 78, '75%', 'accent', 15, parte='d'),
        scritta(346, 204, T(en, 'prima', 'before'), 'force3', 14.5),
        scritta(394, 204, T(en, 'dopo', 'after'), 'accent', 14.5, parte='d'),
    ]
    return dict(w=428, h=214, items=it)


@fig
def unoallavolta(en):
    # dalla media di tutti alla risposta: tre misure entrano in un ordine, ognuna sposta il valore
    P = Piano(50, 176, 81, 1.72)
    v = [32.3, 75.4, 45.4, 44.9]
    nomi = [
        T(en, 'media', 'mean'),
        T(en, 'donna', 'woman'),
        T(en, 'terza cl.', 'third cl.'),
        T(en, 'adulta', 'adult'),
        T(en, 'risposta', 'answer'),
    ]
    it = []

    def barra(k, a, b, c, **altro):
        x = P.X(k) - 26
        y = P.Y(max(a, b))
        return dict(t='rect', p=[x, y, 52, max(3, abs(P.Y(a) - P.Y(b)))], c=c, r=2, **altro)

    it += [
        barra(0, 0, v[0], 'muted', parte='b'),
        barra(1, v[0], v[1], 'force3', parte='s'),
        barra(2, v[1], v[2], 'force2', parte='s'),
        barra(3, v[2], v[3], 'force2', parte='s'),
        barra(4, 0, v[3], 'accent', parte='r'),
    ]
    for k in range(4):
        h = P.Y(v[k])
        it.append(tratto([P.X(k) + 26, h, P.X(k + 1) - 26, h], 'ax', 1.4, dash=True))
    scritti = [
        ('32,3', 0, v[0], 'ax', 'b'),
        ('+43,1', 1, v[1], 'force3', 's'),
        ('−30,0', 2, v[1], 'force2', 's'),
        ('−0,5', 3, v[2], 'force2', 's'),
        ('44,9', 4, v[3], 'accent', 'r'),
    ]
    for t, k, alto, c, parte in scritti:
        it.append(scritta(P.X(k), P.Y(alto) - 7, t.replace(',', '.') if en else t, c, 15.5, parte=parte))
    for k, n in enumerate(nomi):
        it.append(scritta(P.X(k), 196, n, 'ax', 14.5))
    return dict(w=424, h=206, items=it)


@fig
def unpassoobliquo(en):
    # un esempio dentro la sua zona: a caso resta dentro, nel verso peggiore esce, con lo stesso riquadro
    it = [
        dict(t='line', p=[262, 14, 146, 200], c='ax', w=2.6),
        scritta(70, 34, T(en, 'è un gatto', 'it is a cat'), 'force3', 15.5),
        scritta(348, 34, T(en, 'è un cane', 'it is a dog'), 'force2', 15.5),
        *cornice(92, 64, 104, 104, 'muted', 2, parte='e'),
        freccia([144, 116, 108, 80], 'force3', 2.6, parte='c'),
        freccia([144, 116, 116, 156], 'force3', 2.6, parte='c'),
        freccia([144, 116, 195, 167], 'accent', 3.8, parte='g'),
        dict(t='circle', p=[144, 116, 6], c='force', fill=True),
        scritta(48, 118, T(en, 'a caso', 'at random'), 'force3', 15, parte='c'),
        scritta(206, 178, T(en, 'nel verso peggiore', 'in the worst direction'), 'accent', 15, a='start', parte='g'),
        freccia([120, 182, 144, 182], 'muted', 1.8, parte='e'),
        freccia([120, 182, 92, 182], 'muted', 1.8, parte='e'),
        scritta(118, 200, 'ε', 'muted', 16, i=True, parte='e'),
    ]
    return dict(w=424, h=208, items=it)


@fig
def ungruppoeunaltro(en):
    # due gruppi con frequenze diverse, la stessa soglia: a destra si sceglie, in azzurro i falsi allarmi
    it = []
    for k, (a, b, B, nome) in enumerate(((2, 6, 42, 'A'), (3, 4, 60, 'B'))):
        p = Piano(34, 96 + 94 * k, 352, 24)

        def f(x, a=a, b=b, B=B):
            return B * x ** (a - 1) * (1 - x) ** (b - 1)

        def falsi(x, f=f):
            return f(x) * (1 - x)

        it += [
            riempi(p, f, 0.4, 1, 'force3', parte='a' if k == 0 else 'b'),
            riempi(p, falsi, 0.4, 1, 'force2', parte='f'),
            p.curva(f, 0, 1, 'ax', 2.4),
            p.linea(0, 0, 1, 0, 'ax', 1.6),
            p.linea(0.4, 0, 0.4, 2.9, 'accent', 2.8),
            scritta(16, p.Y(0) - 4, nome, 'ax', 17),
        ]
    it += [
        scritta(182, 24, T(en, 'soglia 0,4', 'threshold 0.4'), 'accent', 14.5, a='start'),
        scritta(290, 64, T(en, 'scelti: 16%', 'chosen: 16%'), 'force3', 15, a='start', parte='a'),
        scritta(312, 140, T(en, 'scelti: 54%', 'chosen: 54%'), 'force3', 15, a='start', parte='b'),
        scritta(
            212,
            212,
            T(en, 'in azzurro chi viene scelto per errore', 'in blue those chosen by mistake'),
            'force2',
            14.5,
            parte='f',
        ),
    ]
    return dict(w=424, h=222, items=it)
