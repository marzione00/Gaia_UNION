"""Le figure dell'analisi in più variabili (3.7.0): mappe di curve di livello, superfici, campi."""

import math

from .base import Piano, T, cerchio, fig


def _livello(f, valore, x, y, nx=60, ny=44):
    """I tratti della curva f = valore nella finestra, cella per cella, riuniti in spezzate."""
    dx, dy = (x[1] - x[0]) / nx, (y[1] - y[0]) / ny
    vicini = {}
    for i in range(nx):
        for j in range(ny):
            a, b = x[0] + i * dx, y[0] + j * dy
            lati = [
                ((a, b), (a + dx, b)),
                ((a + dx, b), (a + dx, b + dy)),
                ((a, b + dy), (a + dx, b + dy)),
                ((a, b), (a, b + dy)),
            ]
            incroci = []
            for p, q in lati:
                u, v = f(*p) - valore, f(*q) - valore
                if (u < 0) != (v < 0):
                    t = u / (u - v)
                    incroci.append((round(p[0] + t * (q[0] - p[0]), 6), round(p[1] + t * (q[1] - p[1]), 6)))
            if len(incroci) >= 2:
                vicini.setdefault(incroci[0], []).append(incroci[1])
                vicini.setdefault(incroci[1], []).append(incroci[0])
    spezzate = []
    while vicini:
        capo = next((p for p, altri in vicini.items() if len(altri) == 1), next(iter(vicini)))
        via = [capo]
        while vicini.get(via[-1]):
            qui = via[-1]
            dopo = vicini[qui].pop()
            vicini[dopo].remove(qui)
            if not vicini[qui]:
                del vicini[qui]
            via.append(dopo)
        vicini.pop(via[-1], None)
        if len(via) > 1:
            spezzate.append(via)
    return spezzate


def _livelli(P, f, valori, x, y, **stile):
    return [P.spezzata(via, **stile) for v in valori for via in _livello(f, v, x, y)]


@fig
def mappa(en):
    """Le curve di livello di una conca, il gradiente perpendicolare e una direzione qualunque."""
    P = Piano(206, 128, 62)
    f = lambda x, y: x * x / 2 + y * y
    x, y = (-3.2, 3.2), (-1.95, 1.95)
    a, b = 1.5, 0.75
    g = (a, 2 * b)
    norma = math.hypot(*g)
    v = (g[0] / norma * 1.05, g[1] / norma * 1.05)
    t = (-g[1] / norma, g[0] / norma)
    return dict(
        w=412,
        h=256,
        items=[
            *_livelli(P, f, (0.2, 0.7, 2.6, 3.8), x, y, c='muted', w=1.7, parte='l'),
            *_livelli(P, f, (f(a, b),), x, y, c='force3', w=3, parte='l'),
            P.linea(a - 1.1 * t[0], b - 1.1 * t[1], a + 1.1 * t[0], b + 1.1 * t[1], c='muted', w=1.5, dash=True),
            P.freccia(a, b, a + v[0], b + v[1], c='force', w=3.6, parte='g'),
            P.freccia(a, b, a + 0.98, b - 0.2, c='force2', w=3.2, parte='u'),
            P.punto(a, b, c='accent', r=6),
            P.testo(a + v[0], b + v[1], '∇f', c='force', size=19, dx=14, dy=-4, parte='g'),
            P.testo(a + 0.98, b - 0.2, 'u', c='force2', size=19, dx=14, dy=8, v=True, parte='u'),
            P.testo(0, 0, T(en, 'fondo', 'bottom'), c='muted', size=14, dy=5),
            P.testo(0, 1.385, 'f = c', c='force3', size=15, parte='l'),
        ],
    )


@fig
def tangente(en):
    """Una superficie a cupola tagliata lungo le due direzioni, e il piano che la tocca in un punto."""
    f = lambda x, y: 1.9 - 0.32 * x * x - 0.26 * y * y

    def P(x, y, z):
        return [round(196 + 74 * x - 46 * y, 1), round(214 + 24 * x + 30 * y - 74 * z, 1)]

    x0, y0 = 0.55, 0.45
    fx, fy = -0.64 * x0, -0.52 * y0
    piano = lambda x, y: f(x0, y0) + fx * (x - x0) + fy * (y - y0)
    lato = [k / 20 * 1.5 for k in range(-20, 21)]
    it = []
    for k in range(-3, 4):
        s = k / 2
        it.append(dict(t='poly', pts=[P(x, s, f(x, s)) for x in lato], c='muted', w=1.3, parte='z'))
        it.append(dict(t='poly', pts=[P(s, y, f(s, y)) for y in lato], c='muted', w=1.3, parte='z'))
    m = 0.95
    angoli = [(x0 - m, y0 - m), (x0 + m, y0 - m), (x0 + m, y0 + m), (x0 - m, y0 + m)]
    it += [
        dict(t='poly', pts=[P(x, y0, f(x, y0)) for x in lato], c='force', w=3, parte='x'),
        dict(t='poly', pts=[P(x0, y, f(x0, y)) for y in lato], c='force2', w=3, parte='y'),
        dict(t='poly', pts=[P(x, y, piano(x, y)) for x, y in angoli], close=True, c='force3', w=2.6, parte='p'),
        dict(
            t='line',
            p=[*P(x0 - m, y0, piano(x0 - m, y0)), *P(x0 + m, y0, piano(x0 + m, y0))],
            c='force',
            w=2,
            dash=True,
            parte='x',
        ),
        dict(
            t='line',
            p=[*P(x0, y0 - m, piano(x0, y0 - m)), *P(x0, y0 + m, piano(x0, y0 + m))],
            c='force2',
            w=2,
            dash=True,
            parte='y',
        ),
        dict(t='circle', p=[*P(x0, y0, f(x0, y0)), 6], c='accent'),
        dict(t='text', p=[356, 92], s=T(en, 'piano', 'plane'), c='force3', size=16, parte='p'),
        dict(t='text', p=[310, 198], s='f', sub='x', c='force', size=19, parte='x'),
        dict(t='text', p=[146, 200], s='f', sub='y', c='force2', size=19, parte='y'),
    ]
    return dict(w=412, h=262, items=it)


def _nodo(x, y, s, c, parte=None, largo=46):
    """Una casella con una scritta al centro, per i disegni di grandezze che dipendono una dall'altra."""
    legata = dict(parte=parte) if parte else {}
    return [
        dict(t='rect', p=[x - largo / 2, y - 20, largo, 40], c='body', r=9, **legata),
        dict(t='text', p=[x, y + 6], s=s, c=c, size=19, i=True, **legata),
    ]


@fig
def strade(en):
    """Le due strade per cui una variazione di t arriva a z."""
    return dict(
        w=412,
        h=212,
        items=[
            dict(t='arrow', p=[74, 92, 176, 52], c='force', w=3, parte='a'),
            dict(t='arrow', p=[234, 52, 336, 92], c='force', w=3, parte='a'),
            dict(t='arrow', p=[74, 120, 176, 160], c='force2', w=3, parte='b'),
            dict(t='arrow', p=[234, 160, 336, 120], c='force2', w=3, parte='b'),
            *_nodo(46, 106, 't', 'ax'),
            *_nodo(205, 44, 'x', 'force', 'a'),
            *_nodo(205, 168, 'y', 'force2', 'b'),
            *_nodo(366, 106, 'z', 'ax'),
            dict(t='text', p=[108, 56], s='dx/dt', c='force', size=16, parte='a'),
            dict(t='text', p=[306, 56], s='∂z/∂x', c='force', size=16, parte='a'),
            dict(t='text', p=[108, 168], s='dy/dt', c='force2', size=16, parte='b'),
            dict(t='text', p=[306, 168], s='∂z/∂y', c='force2', size=16, parte='b'),
        ],
    )


@fig
def ritroso(en):
    """Un neurone: in alto il calcolo in avanti, in basso le derivate che tornano indietro."""
    nodi = ((44, 'w'), (152, 'z'), (260, 'a'), (368, 'E'))
    it = []
    for (x0, _), (x1, _) in zip(nodi, nodi[1:], strict=False):
        it.append(dict(t='arrow', p=[x0 + 28, 62, x1 - 28, 62], c='force2', w=3, parte='a'))
        it.append(dict(t='arrow', p=[x1 - 28, 158, x0 + 28, 158], c='force', w=3, parte='r'))
    for x, s in nodi:
        it += _nodo(x, 62, s, 'force2', 'a')
        it += _nodo(x, 158, s + '̄' if s != 'E' else '1', 'force', 'r')
    it += [
        dict(
            t='text', p=[206, 24], s=T(en, 'avanti: i valori', 'forwards: the values'), c='force2', size=15.5, parte='a'
        ),
        dict(
            t='text',
            p=[206, 206],
            s=T(en, 'indietro: le derivate di E', 'backwards: the derivatives of E'),
            c='force',
            size=15.5,
            parte='r',
        ),
        dict(t='text', p=[98, 50], s='x', c='force2', size=15, i=True, parte='a'),
        dict(t='text', p=[206, 50], s='σ', c='force2', size=15, i=True, parte='a'),
        dict(t='text', p=[98, 146], s='x', c='force', size=15, i=True, parte='r'),
        dict(t='text', p=[206, 146], s='σ′', c='force', size=15, i=True, parte='r'),
        dict(t='text', p=[314, 146], s='2(a−t)', c='force', size=14, parte='r'),
    ]
    return dict(w=412, h=220, items=it)


@fig
def trepunti(en):
    """Le curve di livello attorno a tre punti critici: un minimo, una sella, una valle piatta."""
    casi = (
        ('m', lambda x, y: x * x + y * y, (0.15, 0.5, 1, 1.6), 'force2', T(en, 'minimo', 'minimum')),
        ('s', lambda x, y: x * x - y * y, (-0.9, -0.3, 0.3, 0.9), 'force', T(en, 'sella', 'saddle')),
        ('v', lambda x, y: x * x, (0.1, 0.4, 0.9), 'force3', T(en, 'valle piatta', 'flat valley')),
    )
    it = []
    for k, (parte, f, valori, c, nome) in enumerate(casi):
        P = Piano(72 + k * 134, 78, 46)
        x = y = (-1.3, 1.3)
        it += _livelli(P, f, valori, x, y, c=c, w=2, parte=parte)
        if parte == 's':
            it += [P.linea(-1.3, -1.3, 1.3, 1.3, c=c, w=2.8, parte=parte)]
            it += [P.linea(-1.3, 1.3, 1.3, -1.3, c=c, w=2.8, parte=parte)]
        if parte == 'v':
            it += [P.linea(0, -1.3, 0, 1.3, c=c, w=2.8, dash=True, parte=parte)]
        it += [P.punto(0, 0, c='accent', r=5.5), P.testo(0, -1.3, nome, c=c, size=16, dy=26, parte=parte)]
    return dict(w=412, h=172, items=it)


@fig
def convessa(en):
    """Una funzione convessa fra la corda che le sta sopra e la tangente che le sta sotto."""
    P = Piano(196, 206, 78, 60)
    f = lambda x: 0.55 * x * x + 0.12 * x**3 / 3 + 0.35
    df = lambda x: 1.1 * x + 0.12 * x * x
    a, b, p = -1.9, 1.75, 0.5
    return dict(
        w=412,
        h=232,
        items=[
            P.assi(-2.4, 2.6)[0],
            P.linea(a, f(a), b, f(b), c='force2', w=3, parte='c'),
            P.curva(f, -2.15, 2.05, c='ax', w=3.6, parte='f'),
            P.linea(-0.75, f(p) + df(p) * (-0.75 - p), 2.3, f(p) + df(p) * (2.3 - p), c='force', w=2.8, parte='t'),
            P.punto(a, f(a), c='force2', parte='c'),
            P.punto(b, f(b), c='force2', parte='c'),
            P.punto(p, f(p), c='accent', r=5.5, parte='t'),
            P.testo(-0.2, f(a) + (f(b) - f(a)) * (1.7 / 3.65), T(en, 'corda', 'chord'), c='force2', dy=-12, parte='c'),
            P.testo(2.05, f(2.05), 'f', c='ax', size=19, dx=14, i=True, parte='f'),
            P.testo(2.3, f(p) + df(p) * (2.3 - p), T(en, 'tangente', 'tangent'), c='force', dx=-6, dy=42, parte='t'),
            P.testo(p, 0, 'p', size=17, dy=20, i=True, c='accent'),
        ],
    )


@fig
def vincolata(en):
    """Una strada che attraversa le curve di livello e ne sfiora una nel punto più alto."""
    P = Piano(120, 168, 66)
    f = lambda x, y: 0.7 * x + 1.25 * y - 0.09 * x * x
    strada = lambda x: 1.55 - 0.3 * (x - 1.1) ** 2
    x, y = (-1.6, 4.2), (-0.7, 2.35)
    # il punto più alto della strada: df/dx + df/dy · strada′ = 0
    m = max((k / 1000 * 4 for k in range(1001)), key=lambda t: f(t, strada(t)))
    n = strada(m)
    grad_f, grad_g = (0.7 - 0.18 * m, 1.25), (0.6 * (m - 1.1), 1)
    lungo = lambda v, l: (m + v[0] / math.hypot(*v) * l, n + v[1] / math.hypot(*v) * l)
    c = f(m, n)
    F, G = lungo(grad_f, 0.92), lungo(grad_g, 0.52)
    return dict(
        w=412,
        h=224,
        items=[
            *_livelli(P, f, (c - 2.4, c - 1.6, c - 0.8, c + 0.7), x, y, c='muted', w=1.6, parte='l'),
            *_livelli(P, f, (c,), x, y, c='force3', w=3, parte='l'),
            P.curva(strada, -1.45, 3.65, c='force2', w=3.6, parte='v'),
            P.freccia(m, n, *F, c='force', w=4, parte='f'),
            P.freccia(m, n, *G, c='accent', w=4, parte='g'),
            P.punto(m, n, c='accent', r=6),
            P.testo(*F, '∇f', c='force', size=19, dx=22, dy=6, parte='f'),
            P.testo(*G, '∇g', c='accent', size=19, dx=-26, dy=6, parte='g'),
            P.testo(-1.1, strada(-1.1), 'g = 0', c='force2', size=16, dx=40, dy=8, parte='v'),
        ],
    )


@fig
def canalone(en):
    """La stessa valle stretta percorsa dalla discesa semplice e da quella con inerzia."""
    P = Piano(206, 106, 62)
    k = 14
    f = lambda x, y: (x * x + k * y * y) / 2
    partenza = (-3.0, 0.95)

    def cammino(eta, beta, passi):
        x, y, vx, vy = *partenza, 0.0, 0.0
        via = [(x, y)]
        for _ in range(passi):
            vx, vy = beta * vx - eta * x, beta * vy - eta * k * y
            x, y = x + vx, y + vy
            via.append((x, y))
        return via

    semplice, inerzia = cammino(0.131, 0, 12), cammino(0.15, 0.34, 12)
    return dict(
        w=412,
        h=212,
        items=[
            *_livelli(P, f, (0.25, 1, 2.4, 4.4, 7), (-3.2, 3.2), (-1.4, 1.4), c='muted', w=1.5),
            P.spezzata(semplice, c='force', w=2.4, parte='g'),
            *[P.punto(*q, c='force', r=3, parte='g') for q in semplice[1:]],
            P.spezzata(inerzia, c='force2', w=3, parte='i'),
            *[P.punto(*q, c='force2', r=3.4, parte='i') for q in inerzia[1:]],
            P.punto(*partenza, c='ax', r=5.5),
            P.punto(0, 0, c='accent', r=5),
            P.testo(-1.5, -1.35, T(en, 'semplice', 'plain'), c='force', size=16, dy=14, parte='g'),
            P.testo(0.9, -1.35, T(en, 'con inerzia', 'with momentum'), c='force2', size=16, dy=14, parte='i'),
        ],
    )


@fig
def colonnina(en):
    """Un tetto sopra una base quadrettata: una colonna e, più in là, una fetta intera."""
    f = lambda x, y: 1.55 + 0.35 * math.sin(1.1 * x + 0.4) + 0.3 * math.cos(1.3 * y)

    def P(x, y, z):
        return [round(66 + 74 * x + 38 * y, 1), round(216 - 27 * y - 66 * z + 13 * x, 1)]

    X, Y = 3.0, 2.0
    it = [dict(t='poly', pts=[P(0, 0, 0), P(X, 0, 0), P(X, Y, 0), P(0, Y, 0)], close=True, c='muted', w=1.6)]
    for k in range(1, 6):
        it.append(dict(t='line', p=[*P(k / 2, 0, 0), *P(k / 2, Y, 0)], c='muted', w=1))
    for k in range(1, 4):
        it.append(dict(t='line', p=[*P(0, k / 2, 0), *P(X, k / 2, 0)], c='muted', w=1))
    # la fetta a x = 2,25
    s = 2.25
    orlo = [P(s, Y * k / 24, f(s, Y * k / 24)) for k in range(25)]
    it.append(dict(t='poly', pts=[P(s, 0, 0), *orlo, P(s, Y, 0)], close=True, c='force2', w=2.8, parte='s'))
    for k in range(1, 8):
        y = Y * k / 8
        it.append(dict(t='line', p=[*P(s, y, 0), *P(s, y, f(s, y))], c='force2', w=1, parte='s'))
    # la colonna sopra la cella [0,5; 1] × [0,5; 1]
    a, b, h = 0.5, 1.0, f(0.75, 0.75)
    base = [(a, a), (b, a), (b, b), (a, b)]
    it.append(dict(t='poly', pts=[P(x, y, 0) for x, y in base], close=True, c='force3', w=2.8, parte='b'))
    it.append(dict(t='poly', pts=[P(x, y, h) for x, y in base], close=True, c='force', w=2.8, parte='h'))
    for x, y in base:
        it.append(dict(t='line', p=[*P(x, y, 0), *P(x, y, h)], c='force', w=2.4, parte='h'))
    # il tetto, soltanto il bordo e poche linee
    for k in range(5):
        y = Y * k / 4
        it.append(dict(t='poly', pts=[P(X * j / 30, y, f(X * j / 30, y)) for j in range(31)], c='muted', w=1.3))
    for k in range(5):
        x = X * k / 4
        it.append(dict(t='poly', pts=[P(x, Y * j / 20, f(x, Y * j / 20)) for j in range(21)], c='muted', w=1.3))
    it += [
        dict(t='text', p=[116, 236], s='Δx Δy', c='force3', size=16, parte='b'),
        dict(t='text', p=[84, 128], s='f', c='force', size=19, i=True, parte='h'),
        dict(t='text', p=[330, 176], s='A(x)', c='force2', size=17, parte='s'),
        dict(t='text', p=[300, 272], s='x', c='muted', size=17, i=True),
        dict(t='text', p=[380, 214], s='y', c='muted', size=17, i=True),
    ]
    return dict(w=412, h=282, items=it)


@fig
def dominio(en):
    """La regione fra una parabola e una retta, attraversata in verticale e in orizzontale."""
    P = Piano(96, 206, 210, 176)
    su = [k / 40 for k in range(41)]
    a, b = 0.62, 0.3
    return dict(
        w=412,
        h=240,
        items=[
            *P.assi(-0.12, 1.32, -0.08, 1.12),
            P.curva(lambda x: x * x, 0, 1.06, c='ax', w=3),
            P.linea(0, 0, 1.08, 1.08, c='ax', w=3),
            P.freccia(a, a * a - 0.2, a, a + 0.2, c='force', w=3, parte='v'),
            P.linea(a, a * a, a, a, c='force', w=6, parte='v'),
            P.freccia(b - 0.24, b, b**0.5 + 0.26, b, c='force2', w=3, parte='o'),
            P.linea(b, b, b**0.5, b, c='force2', w=6, parte='o'),
            *[P.punto(*q, c='force', r=5, parte='v') for q in ((a, a * a), (a, a))],
            *[P.punto(*q, c='force2', r=5, parte='o') for q in ((b, b), (b**0.5, b))],
            P.punto(1, 1, c='accent', r=5),
            P.testo(su[36], su[36] ** 2, 'y = x²', c='ax', size=15, dx=48, dy=16),
            P.testo(0.92, 0.92, 'y = x', c='ax', size=15, dx=-46, dy=-8),
            P.testo(a, 0, 'x', c='force', size=17, dy=20, i=True, parte='v'),
            P.testo(0, b, 'y', c='force2', size=17, dx=-16, dy=6, i=True, parte='o'),
        ],
    )


@fig
def settore(en):
    """Una cella polare: due archi e due raggi."""
    ox, oy, r, dr, t, dt = 46, 214, 176, 66, 0.42, 0.44
    punto = lambda q, a: [round(ox + q * math.cos(a), 1), round(oy - q * math.sin(a), 1)]
    bordo = [*cerchio(ox, oy, r, t, t + dt, 20), *reversed(cerchio(ox, oy, r + dr, t, t + dt, 20))]
    it = [dict(t='line', p=[ox, oy, 388, oy], c='muted', w=1.4)]
    for q in (88, r, r + dr):
        it.append(dict(t='poly', pts=cerchio(ox, oy, q, 0, 0.98, 40), c='muted', w=1.3))
    for a in (t, t + dt):
        it.append(dict(t='line', p=[ox, oy, *punto(r + dr + 34, a)], c='muted', w=1.3))
    it += [
        dict(t='poly', pts=bordo, close=True, c='force3', w=2),
        dict(t='poly', pts=cerchio(ox, oy, r, t, t + dt, 20), c='force', w=4.5, parte='a'),
        dict(t='line', p=[*punto(r, t), *punto(r + dr, t)], c='force2', w=4.5, parte='r'),
        dict(t='poly', pts=cerchio(ox, oy, 52, t, t + dt, 16), c='accent', w=2.4),
        dict(t='text', p=[*punto(74, t + dt / 2)], s='dθ', c='accent', size=16),
        dict(t='text', p=[*punto(r - 30, t + dt / 2)], s='r dθ', c='force', size=17, parte='a'),
        dict(
            t='text',
            p=[punto(r + dr / 2, t)[0] + 14, punto(r + dr / 2, t)[1] + 22],
            s='dr',
            c='force2',
            size=17,
            parte='r',
        ),
        dict(t='text', p=[*punto(r + dr / 2, t + dt / 2)], s='dA', c='force3', size=17),
        dict(t='text', p=[ox + 100, oy + 20], s='r', c='muted', size=17, i=True),
    ]
    return dict(w=412, h=242, items=it)


@fig
def vassoio(en):
    """Mezzo disco, una striscia ad altezza y e il punto di equilibrio."""
    P = Piano(206, 190, 158)
    y, spesso, G = 0.62, 0.07, 4 / (3 * math.pi)
    lungo = (1 - y * y) ** 0.5
    return dict(
        w=412,
        h=226,
        items=[
            dict(t='poly', pts=cerchio(206, 190, 158, 0, math.pi, 60), close=True, c='ax', w=3),
            P.linea(0, 0, 0, 1, c='muted', w=1.3, dash=True),
            dict(
                t='poly',
                pts=[
                    P.p(-lungo, y - spesso / 2),
                    P.p(lungo, y - spesso / 2),
                    P.p(lungo, y + spesso / 2),
                    P.p(-lungo, y + spesso / 2),
                ],
                close=True,
                c='force2',
                w=2.8,
                parte='s',
            ),
            P.freccia(0.42, 0, 0.42, y - spesso / 2, c='force', w=2.8, parte='h'),
            P.testo(0.42, y / 2, 'y', c='force', size=18, dx=14, dy=6, i=True, parte='h'),
            P.punto(0, G, c='accent', r=7, parte='g'),
            P.testo(0, G, 'G', c='accent', size=19, dx=-20, dy=6, i=True, parte='g'),
            P.testo(0, 0, 'R', c='muted', size=17, dx=-80, dy=22, i=True),
            P.testo(-0.36, y, '2√(R² − y²)', c='force2', size=15, dy=-14, parte='s'),
        ],
    )


@fig
def osculatore(en):
    """Una curva con la velocità, le due parti dell'accelerazione e il cerchio che la segue da vicino."""
    P = Piano(206, 196, 74)
    f, df, ddf = lambda x: 0.55 * x * x, lambda x: 1.1 * x, 1.1
    x = 0.75
    y, d = f(x), df(x)
    norma = math.hypot(1, d)
    T_, N = (1 / norma, d / norma), (-d / norma, 1 / norma)
    raggio = norma**3 / ddf
    cx, cy = x + raggio * N[0], y + raggio * N[1]
    arco = [(cx + raggio * math.cos(a / 60), cy + raggio * math.sin(a / 60)) for a in range(-176, 30)]
    lungo = lambda v, l: (x + v[0] * l, y + v[1] * l)
    return dict(
        w=412,
        h=236,
        items=[
            P.spezzata([q for q in arco if q[1] < 2.5], c='force3', w=2, dash=True),
            P.curva(f, -2.1, 2.15, c='ax', w=3.4),
            P.linea(x, y, cx, cy, c='force3', w=1.6, dash=True),
            P.punto(cx, cy, c='force3', r=4),
            P.freccia(x, y, *lungo(T_, 1.35), c='force2', w=3.4, parte='v'),
            P.freccia(x, y, *lungo(T_, 0.62), c='accent', w=4.6, parte='t'),
            P.freccia(x, y, *lungo(N, 0.9), c='force', w=4, parte='n'),
            P.punto(x, y, c='ax', r=6),
            P.testo(*lungo(T_, 1.35), 'v', c='force2', size=19, dx=14, dy=-2, v=True, parte='v'),
            P.testo(*lungo(T_, 0.62), 'T', c='accent', size=17, dx=16, dy=12, v=True, parte='t'),
            P.testo(*lungo(N, 0.9), 'N', c='force', size=17, dx=16, dy=0, v=True, parte='n'),
            P.testo(cx, cy, 'R', c='force3', size=17, dx=-8, dy=26, i=True),
        ],
    )


@fig
def pezzetto(en):
    """Un quadratino dei parametri portato su una superficie, con i due lati e la freccia perpendicolare."""
    f = lambda x, y: 1.15 - 0.16 * (x - 0.3) ** 2 - 0.2 * (y - 0.2) ** 2

    def P(x, y, z):
        return [round(206 + 84 * x - 46 * y, 1), round(222 + 22 * x + 32 * y - 92 * z, 1)]

    lato = [k / 24 * 3 - 1.5 for k in range(25)]
    it = []
    for k in range(-3, 4):
        s = k / 2
        it.append(dict(t='poly', pts=[P(x, s, f(x, s)) for x in lato], c='muted', w=1.3))
        it.append(dict(t='poly', pts=[P(s, y, f(s, y)) for y in lato], c='muted', w=1.3))
    a, b, p = 0, 0, 0.5
    O = P(a, b, f(a, b))
    U, V = P(a + p, b, f(a + p, b)), P(a, b + p, f(a, b + p))
    bordo = (
        [P(a + p * k / 8, b, f(a + p * k / 8, b)) for k in range(9)]
        + [P(a + p, b + p * k / 8, f(a + p, b + p * k / 8)) for k in range(9)]
        + [P(a + p - p * k / 8, b + p, f(a + p - p * k / 8, b + p)) for k in range(9)]
        + [P(a, b + p - p * k / 8, f(a, b + p - p * k / 8)) for k in range(9)]
    )
    it += [
        dict(t='poly', pts=bordo, close=True, c='accent', w=2.6),
        dict(t='arrow', p=[*O, 2 * U[0] - O[0], 2 * U[1] - O[1]], c='force', w=3.6, parte='u'),
        dict(t='arrow', p=[*O, 2 * V[0] - O[0], 2 * V[1] - O[1]], c='force2', w=3.6, parte='v'),
        dict(t='arrow', p=[*O, O[0] - 14, O[1] - 92], c='force3', w=3.8, parte='n'),
        dict(t='circle', p=[*O, 5.5], c='ax'),
        dict(
            t='text',
            p=[2 * U[0] - O[0] + 18, 2 * U[1] - O[1] - 4],
            s='r',
            sub='u',
            c='force',
            size=18,
            v=True,
            parte='u',
        ),
        dict(
            t='text',
            p=[2 * V[0] - O[0] - 20, 2 * V[1] - O[1] + 8],
            s='r',
            sub='v',
            c='force2',
            size=18,
            v=True,
            parte='v',
        ),
        dict(t='text', p=[O[0] + 32, O[1] - 74], s='rᵤ × rᵥ', c='force3', size=17, parte='n'),
    ]
    return dict(w=412, h=262, items=it)


def _girotondo(x, y, r, c, w, parte, da=0.5):
    """Un giro antiorario quasi completo, con la punta di una freccia."""
    a = da + 1.62 * math.pi
    q = [x + r * math.cos(a), y - r * math.sin(a)]
    dopo = [x + r * math.cos(a + 0.5), y - r * math.sin(a + 0.5)]
    return [
        dict(t='poly', pts=cerchio(x, y, r, da, a, 28), c=c, w=w, parte=parte),
        dict(t='arrow', p=[*(round(v, 1) for v in q), *(round(v, 1) for v in dopo)], c=c, w=w, parte=parte),
    ]


@fig
def mulinelli(en):
    """Una griglia di piccoli giri: sui lati in comune i versi si oppongono, e resta il bordo."""
    x0, y0, a, nx, ny = 74, 26, 66, 4, 3
    it = []
    for i in range(nx):
        for j in range(ny):
            it += _girotondo(x0 + (i + 0.5) * a, y0 + (j + 0.5) * a, 19, 'force2', 2.4, 'm')
    for i in range(1, nx):
        it.append(dict(t='line', p=[x0 + i * a, y0, x0 + i * a, y0 + ny * a], c='muted', w=2, dash=True, parte='c'))
    for j in range(1, ny):
        it.append(dict(t='line', p=[x0, y0 + j * a, x0 + nx * a, y0 + j * a], c='muted', w=2, dash=True, parte='c'))
    X, Y = x0 + nx * a, y0 + ny * a
    it.append(dict(t='poly', pts=[[x0, y0], [X, y0], [X, Y], [x0, Y]], close=True, c='force', w=4, parte='b'))
    for p in (
        [x0 + 100, Y, x0 + 160, Y],
        [X, Y - 70, X, Y - 130],
        [X - 100, y0, X - 160, y0],
        [x0, y0 + 70, x0, y0 + 130],
    ):
        it.append(dict(t='arrow', p=p, c='force', w=4.6, parte='b'))
    it.append(dict(t='text', p=[X + 24, y0 + 20], s='C', c='force', size=20, i=True, parte='b'))
    return dict(w=412, h=250, items=it)


@fig
def sorgente(en):
    """A sinistra un campo che esce da un cerchio, a destra uno che gli gira attorno."""
    it = []
    y, r = 104, 50
    for cx, parte, c in ((106, 'd', 'force'), (306, 'r', 'force2')):
        it.append(dict(t='poly', pts=cerchio(cx, y, r), close=True, c='ax', w=2, dash=True))
        for k in range(8):
            a = k * math.pi / 4 + math.pi / 8
            n = (math.cos(a), -math.sin(a))
            p = (cx + r * n[0], y + r * n[1])
            # verso fuori a sinistra; lungo il bordo, in senso antiorario, a destra
            v = n if parte == 'd' else (n[1], -n[0])
            da, a_ = (0, 34) if parte == 'd' else (-17, 19)
            it.append(
                dict(
                    t='arrow',
                    p=[round(z, 1) for z in (p[0] + da * v[0], p[1] + da * v[1], p[0] + a_ * v[0], p[1] + a_ * v[1])],
                    c=c,
                    w=3.4,
                    parte=parte,
                )
            )
        it.append(dict(t='circle', p=[cx, y, 5], c='accent'))
    it += [
        dict(t='text', p=[106, 214], s='div F > 0', c='force', size=17, parte='d'),
        dict(t='text', p=[306, 214], s=T(en, 'rot F > 0', 'curl F > 0'), c='force2', size=17, parte='r'),
    ]
    return dict(w=412, h=230, items=it)
