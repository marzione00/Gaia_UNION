"""Le figure della statistica: riassunti, stime, intervalli, verifiche, modelli, gruppi, serie (3.13.0)."""

import math

from .base import Piano, T, fig


def campana(m=0.0, s=1.0):
    """La densità normale."""
    return lambda x: math.exp(-(((x - m) / s) ** 2) / 2) / (s * math.sqrt(2 * math.pi))


def riempi(p, f, a, b, c, passi=40, **altro):
    """L'area sotto una curva fra a e b."""
    punti = [p.p(a + (b - a) * k / passi, f(a + (b - a) * k / passi)) for k in range(passi + 1)]
    return dict(t='poly', pts=[p.p(a, 0), *punti, p.p(b, 0)], close=True, fill=True, c=c, **altro)


def scritta(x, y, s, c='ax', size=15, **altro):
    return dict(t='text', p=[x, y], s=s, size=size, c=c, **altro)


def tacche(p, valori, scrivi=str, dy=20):
    """I segni di un asse orizzontale con i loro numeri."""
    it = []
    for v in valori:
        it.append(dict(t='line', p=[p.X(v), p.Y(0) - 4, p.X(v), p.Y(0) + 4], c='muted', w=1.4))
        it.append(scritta(p.X(v), p.Y(0) + dy, scrivi(v), 'muted', 13.5))
    return it


def scatola(p, y, h, cinque, c='force', **altro):
    """Una scatola con i baffi attorno all'altezza `y`, in pixel."""
    a, q1, q2, q3, b = (p.X(v) for v in cinque)
    return [
        dict(t='line', p=[a, y, q1, y], c=c, w=2, **altro),
        dict(t='line', p=[q3, y, b, y], c=c, w=2, **altro),
        dict(t='rect', vuoto=True, p=[q1, y - h / 2, q3 - q1, h], c=c, **altro),
        dict(t='line', p=[q2, y - h / 2, q2, y + h / 2], c=c, w=4, **altro),
    ]


@fig
def bilancia(en):
    # dieci attese su un'asta: il perno sotto la media, la linea della mediana
    p = Piano(24, 118, 7.4, 1)
    it = [dict(t='rect', p=[20, 114, 392, 7], c='body', r=3)]
    conta = {}
    for v in (2, 2, 3, 4, 5, 5, 6, 8, 15, 50):
        k = conta.get(v, 0)
        conta[v] = k + 1
        it.append(dict(t='circle', p=[p.X(v), 107 - 14 * k, 6.5], c='force2' if v == 50 else 'force', parte='x'))
    it += tacche(Piano(24, 128, 7.4), (0, 10, 20, 30, 40, 50))
    x = p.X(10)
    it += [
        dict(t='poly', pts=[[x, 152], [x - 13, 176], [x + 13, 176]], close=True, fill=True, c='accent', parte='m'),
        scritta(x + 22, 172, T(en, 'media 10', 'mean 10'), 'accent', 16, a='start', parte='m'),
        dict(t='line', p=[p.X(5), 40, p.X(5), 120], c='force3', w=2.6, dash=True, parte='d'),
        scritta(p.X(5) + 8, 46, T(en, 'mediana 5', 'median 5'), 'force3', 16, a='start', parte='d'),
    ]
    return dict(w=432, h=190, items=it)


@fig
def cinquenumeri(en):
    # la fila ordinata, la scatola sotto, i nomi
    p = Piano(30, 60, 17)
    v = (2, 4, 5, 7, 8, 9, 11, 12, 22)
    it = [dict(t='circle', p=[p.X(x), 34, 6.5], c='force2' if x == 22 else 'force', parte='d') for x in v]
    it += scatola(p, 84, 34, (2, 5, 8, 11, 12), 'force3', parte='q')
    it += [dict(t='circle', vuoto=True, p=[p.X(22), 84, 6], c='force2', parte='l')]
    for x, s in ((5, 'Q₁'), (8, 'Q₂'), (11, 'Q₃')):
        it += [scritta(p.X(x), 124, s, 'force3', 17, i=True, parte='q')]
    it += [
        dict(t='line', p=[p.X(5), 142, p.X(11), 142], c='accent', w=3, parte='i'),
        scritta(p.X(8), 162, T(en, 'scarto fra quartili 6', 'interquartile range 6'), 'accent', 15, parte='i'),
        scritta(p.X(22), 112, T(en, 'lontano', 'far off'), 'force2', 15, parte='l'),
    ]
    return dict(w=430, h=176, items=it)


@fig
def dueclassi(en):
    # gli stessi quaranta intervalli fra due eruzioni con classi di 10 e di 25 minuti
    it = []
    for x0, largo, conti, da, titolo, c, parte in (
        (16, 10, (3, 10, 4, 12, 10, 1), 40, T(en, 'classi di 10', 'classes of 10'), 'force', 's'),
        (236, 25, (3, 18, 19), 25, T(en, 'classi di 25', 'classes of 25'), 'force2', 'g'),
    ):
        p = Piano(x0 - 25 * 2.6, 168, 2.6, 260)
        for k, n in enumerate(conti):
            a = da + k * largo
            h = n / 40 / largo
            it.append(
                dict(
                    t='rect',
                    vuoto=True,
                    p=[p.X(a), p.Y(h * 16), largo * 2.6 - 1.5, 168 - p.Y(h * 16)],
                    c=c,
                    parte=parte,
                )
            )
        it += [
            dict(t='line', p=[x0, 168, x0 + 195, 168], c='muted', w=1.4),
            scritta(x0 + 98, 20, titolo, c, 15.5, parte=parte),
            *[scritta(p.X(v), 188, str(v), 'muted', 13.5) for v in (40, 60, 80)],
        ]
    it += [scritta(222, 208, T(en, 'minuti di attesa', 'minutes of waiting'), 'muted', 14)]
    return dict(w=446, h=218, items=it)


@fig
def assetagliato(en):
    # gli stessi due valori con l'asse intero e con l'asse che parte da 95
    it = []
    for x0, base, titolo, c, parte in (
        (30, 0, T(en, 'asse da 0', 'axis from 0'), 'force', 'z'),
        (250, 95, T(en, 'asse da 95', 'axis from 95'), 'force2', 't'),
    ):
        alto = 118
        cima = 104
        for k, v in enumerate((100, 103)):
            h = alto * (v - base) / (cima - base)
            it += [
                dict(t='rect', vuoto=True, p=[x0 + 26 + k * 66, 168 - h, 44, h], c=c, parte=parte),
                scritta(x0 + 48 + k * 66, 160 - h, str(v), c, 15, parte=parte),
                scritta(x0 + 48 + k * 66, 188, ('A', 'B')[k], 'muted', 15),
            ]
        it += [
            dict(t='line', p=[x0, 168, x0 + 158, 168], c='muted', w=1.6),
            dict(t='line', p=[x0, 168, x0, 34], c='muted', w=1.6),
            scritta(x0 + 80, 16, titolo, c, 15.5, parte=parte),
            scritta(x0 - 5, 172, str(base), 'muted', 13.5, a='end'),
        ]
    return dict(w=430, h=202, items=it)
