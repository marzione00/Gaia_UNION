"""Le figure delle reti neurali: neuroni, filtri, attenzione, modelli che generano, agenti, spiegazioni (3.15.0)."""

import math

from .apprendimento import nodo
from .base import Piano, T, fig
from .statistica import scritta


def tratto(p, c='muted', w=1.6, **altro):
    """Un segmento in pixel."""
    return dict(t='line', p=p, c=c, w=w, **altro)


def freccia(p, c='force', w=2.6, **altro):
    """Una freccia in pixel."""
    return dict(t='arrow', p=p, c=c, w=w, **altro)


def riquadro(x, y, w, h, c='force', **altro):
    """Un rettangolo con gli angoli smussati, vuoto se non si dice altro."""
    return dict(t='rect', p=[x, y, w, h], c=c, r=altro.pop('r', 6), vuoto=altro.pop('vuoto', True), **altro)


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
        scritta(286, 104, T(en, 'l’uscita accetta chi', 'the output accepts'), 'accent', 15, a='start', parte='u'),
        scritta(
            262, 123, T(en, 'le soddisfa tutte e tre', 'who satisfies all three'), 'accent', 15, a='start', parte='u'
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
