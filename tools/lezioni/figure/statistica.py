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


@fig
def numeriserie(en):
    # quattro numeri di serie dividono la fila in cinque tratti di lunghezza media uguale
    p = Piano(22, 96, 4.95)
    it = [dict(t='line', p=[p.X(0), 96, p.X(78), 96], c='muted', w=2)]
    it += tacche(p, (0, 20, 40, 60))
    for v in (19, 40, 42, 60):
        it += [
            dict(t='circle', p=[p.X(v), 96, 7], c='force', parte='x'),
            scritta(p.X(v) + (9 if v == 42 else -9 if v == 40 else 0), 78, str(v), 'force', 15, parte='x'),
        ]
    it += [
        dict(t='line', p=[p.X(60), 140, p.X(74), 140], c='accent', w=4, parte='g'),
        scritta(p.X(67), 162, T(en, 'tratto medio 14', 'mean stretch 14'), 'accent', 15, parte='g'),
        dict(t='line', p=[p.X(74), 46, p.X(74), 140], c='force3', w=2.6, dash=True, parte='n'),
        scritta(p.X(74), 36, '74', 'force3', 18, parte='n'),
        dict(t='line', p=[p.X(60), 104, p.X(60), 140], c='accent', w=1.4, dash=True, parte='g'),
    ]
    return dict(w=426, h=176, items=it)


@fig
def bersagli(en):
    # due modi di sbagliare: raccolti lontano dal centro, sparsi attorno al centro
    it = []
    raccolti = ((34, -22), (42, -30), (29, -33), (39, -17), (47, -23), (33, -27))
    sparsi = ((-44, 18), (30, 42), (8, -50), (-22, -28), (52, -6), (-24, 24))
    for cx, colpi, c, nome, parte in (
        (106, raccolti, 'force2', T(en, 'distorto, poco disperso', 'biased, little spread'), 'b'),
        (322, sparsi, 'force', T(en, 'centrato, molto disperso', 'centred, much spread'), 'v'),
    ):
        it += [dict(t='circle', vuoto=True, p=[cx, 88, r], c='muted') for r in (72, 46, 20)]
        it += [dict(t='circle', p=[cx + x, 88 + y, 5], c=c, parte=parte) for x, y in colpi]
        mx = cx + sum(x for x, _ in colpi) / 6
        my = 88 + sum(y for _, y in colpi) / 6
        if parte == 'b':
            it.append(dict(t='arrow', p=[cx, 88, round(mx - 5, 1), round(my + 4, 1)], c='accent', w=2.6, parte='d'))
        it.append(scritta(cx, 184, nome, c, 15, parte=parte))
    return dict(w=428, h=196, items=it)


@fig
def duecurvature(en):
    # il logaritmo della verosimiglianza di una quota 0,7 con dieci e con quaranta prove, misurato dal massimo
    p = Piano(-34, 34, 440, 30)

    def curva(n):
        return lambda q: n * (0.7 * math.log(q / 0.7) + 0.3 * math.log((1 - q) / 0.3))

    it = [dict(t='line', p=[p.X(0.2), 178, p.X(0.98), 178], c='muted', w=1.6)]
    for v in (0.3, 0.5, 0.7, 0.9):
        it.append(scritta(p.X(v), 197, T(en, str(v).replace('.', ','), str(v)), 'muted', 13.5))
    y = -1.92
    it += [
        p.curva(curva(10), 0.262, 0.965, 'force', 3, parte='d'),
        p.curva(curva(40), 0.478, 0.872, 'force2', 3, parte='q'),
        dict(t='line', p=[p.X(0.24), p.Y(y), p.X(0.97), p.Y(y)], c='accent', w=1.8, dash=True, parte='s'),
        dict(t='line', p=[p.X(0.7), 34, p.X(0.7), 178], c='force3', w=1.8, dash=True, parte='m'),
        scritta(p.X(0.36), 78, 'n = 10', 'force', 16, parte='d'),
        scritta(p.X(0.47), 150, 'n = 40', 'force2', 16, a='end', parte='q'),
        scritta(p.X(0.7), 22, '0,7' if not en else '0.7', 'force3', 16, parte='m'),
    ]
    return dict(w=420, h=208, items=it)


@fig
def contrazione(en):
    # tre comuni piccoli e uno grande: ogni tasso si sposta verso la media generale, i piccoli di più
    p = Piano(30, 160, 16, 1)
    it = [dict(t='line', p=[p.X(0), 160, p.X(24), 160], c='muted', w=1.6)]
    it += tacche(p, (0, 5, 10, 15, 20))
    it += [
        dict(t='line', p=[p.X(10), 22, p.X(10), 160], c='force3', w=2.2, dash=True, parte='m'),
        scritta(p.X(10) + 8, 20, T(en, 'media di tutti', 'overall mean'), 'force3', 15, a='start', parte='m'),
    ]
    for y, a, b, c, parte, s in (
        (56, 22, 14, 'force', 'p', T(en, '500 abitanti', '500 people')),
        (90, 2, 7.3, 'force', 'p', T(en, '500 abitanti', '500 people')),
        (124, 14, 13.6, 'force2', 'g', T(en, '10 000 abitanti', '10,000 people')),
    ):
        it.append(dict(t='circle', p=[p.X(a), y, 6.5], c=c, parte=parte))
        if abs(a - b) > 1:
            segno = 8 if a < b else -8
            it.append(dict(t='arrow', p=[p.X(a) + segno, y, p.X(b), y], c=c, w=2.8, parte=parte))
        else:
            it.append(dict(t='circle', vuoto=True, p=[p.X(b) - 6, y, 6.5], c=c, parte=parte))
        dove = (
            (p.X(a) + 4, y - 14, 'end')
            if a > 20
            else (p.X(a) - 8, y + 24, 'start')
            if a < 5
            else (p.X(a) + 14, y + 5, 'start')
        )
        it.append(scritta(dove[0], dove[1], s, c, 14.5, a=dove[2], parte=parte))
    return dict(w=424, h=190, items=it)
