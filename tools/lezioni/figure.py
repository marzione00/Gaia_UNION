"""Le figure delle lezioni della frontiera. Ogni funzione porta il nome che il sorgente richiama con {{fig:nome}} e
restituisce la figura nella lingua chiesta, nella forma che src/book/figures.js disegna (docs/didattica/LIBRO.md)."""

import math

FIGURE = {}


def fig(funzione):
    FIGURE[funzione.__name__] = funzione
    return funzione


def T(en, italiano, inglese):
    return inglese if en else italiano


CA, SA, CE, SE = math.cos(0.41), math.sin(0.41), math.cos(0.26), math.sin(0.26)


# --- algebra lineare (3.5.0)
def _P(o, sx, sy):
    return lambda x, y: [round(o[0] + x * sx, 1), round(o[1] - y * sy, 1)]


@fig
def colonne(en):
    o = [46, 250]
    sx, sy = 34, 8
    P = _P(o, sx, sy)
    a = P(6, 12)
    b = P(9, 27)
    return dict(
        w=460,
        h=278,
        items=[
            dict(
                t='axes',
                o=o,
                x=[390, 'volume'],
                y=[232, T(en, 'alcol', 'alcohol')],
                sx=sx,
                sy=sy,
                xt=[[3, '3'], [6, '6'], [9, '9']],
                yt=[[12, '12'], [27, '27']],
            ),
            *[dict(t='circle', p=[*P(k, 2 * k), 3.2], c='force', parte='x') for k in range(1, 6)],
            dict(t='arrow', p=[*o, *a], c='force', parte='x'),
            dict(t='arrow', p=[*a, *b], c='force2', parte='y'),
            *[dict(t='circle', p=[*P(6 + k, 12 + 5 * k), 3.2], c='force2', parte='y') for k in (1, 2)],
            dict(t='arrow', p=[*o, *P(1, 2)], c='force3', w=3.6, parte='a'),
            dict(t='text', p=[P(1, 2)[0] - 16, P(1, 2)[1] - 12], s='(1, 2)', size=14, c='force3', parte='a'),
            dict(t='arrow', p=[*a, *P(7, 17)], c='force4', w=3.6, parte='c'),
            dict(t='text', p=[P(7, 17)[0] + 30, P(7, 17)[1] + 16], s='(1, 5)', size=14, c='force4', parte='c'),
            dict(t='text', p=[P(3, 6)[0] - 14, P(3, 6)[1] - 14], s='6 ×', size=15, c='force', parte='x'),
            dict(t='text', p=[P(7.6, 20)[0] - 28, P(7.6, 20)[1] - 4], s='3 ×', size=15, c='force2', parte='y'),
            dict(t='circle', p=[*b, 6], c='accent', parte='b'),
            dict(t='text', p=[b[0] - 2, b[1] - 12], s='(9, 27)', size=15, c='accent', parte='b'),
        ],
    )


@fig
def gradini(en):
    M = [[1, 2, 0, 2, 3], [0, 0, 1, -1, 1], [0, 0, 0, 0, 0]]
    it = []
    X = lambda j: 86 + j * 62 + (26 if j == 4 else 0)
    Y = lambda i: 72 + i * 46
    piv = {(0, 0), (1, 2)}
    it.append(dict(t='poly', pts=[[56, 50], [56, 96], [180, 96], [180, 142], [390, 142]], c='accent', w=2.4))
    it.append(dict(t='line', p=[330, 40, 330, 186], c='muted'))
    for j in (1, 3):
        it.append(dict(t='rect', vuoto=True, p=[X(j) - 23, 46, 46, 136], c='force2', r=8, dash=True, parte='l'))
    for i in range(3):
        for j in range(5):
            p = 'p' if (i, j) in piv else 'z' if i == 2 else 'l' if j in (1, 3) else 'b' if j == 4 else None
            c = {'p': 'force', 'l': 'force2', 'b': 'force3', 'z': 'muted'}.get(p, 'ax')
            if (i, j) in piv:
                it.append(dict(t='circle', vuoto=True, p=[X(j), Y(i), 17], c='force', parte='p'))
            it.append(
                dict(
                    t='text',
                    p=[X(j), Y(i) + 6],
                    s=str(M[i][j]).replace('-', '−'),
                    size=19,
                    c=c,
                    **({'parte': p} if p else {}),
                )
            )
    for j, s in enumerate(['x₁', 'x₂', 'x₃', 'x₄', '']):
        if s:
            it.append(
                dict(
                    t='text',
                    p=[X(j), 32],
                    s=s,
                    size=16,
                    i=True,
                    c='force' if j in (0, 2) else 'force2',
                    parte='p' if j in (0, 2) else 'l',
                )
            )
    return dict(w=420, h=204, items=it)


@fig
def mossa(en):
    it = [
        dict(t='rect', vuoto=True, p=[22, 22, 196, 36], c='force2', r=8, parte='r'),
        dict(t='rect', vuoto=True, p=[22, 66, 196, 36], c='force3', r=8, parte='i'),
        dict(t='rect', vuoto=True, p=[276, 66, 196, 36], c='force3', r=8, parte='i'),
    ]
    for x0, R in ((44, [[2, 1, -1, 8], [4, 3, 1, 26]]), (298, [[2, 1, -1, 8], [0, 1, 3, 10]])):
        for i, r in enumerate(R):
            for j, v in enumerate(r):
                p = 'p' if (i, j) == (0, 0) else 'a' if (i, j) == (1, 0) and x0 == 44 else 'r' if i == 0 else 'i'
                c = {'p': 'force', 'a': 'accent'}.get(p, 'ax')
                it.append(
                    dict(
                        t='text',
                        p=[x0 + j * 44 + (14 if j == 3 else 0), 46 + i * 44],
                        s=str(v).replace('-', '−'),
                        size=19,
                        c=c,
                        parte=p,
                    )
                )
    for x in (166, 420):
        it.append(dict(t='line', p=[x + 4, 24, x + 4, 100], c='muted'))
    it += [
        dict(t='arrow', p=[228, 62, 268, 62], c='muted', w=2.4),
        dict(t='text', p=[248, 132], s='R₂ − 2 R₁', size=16, c='force3', parte='i'),
    ]
    return dict(w=494, h=148, items=it)


@fig
def rete(en):
    N = [(96, 66), (316, 66), (316, 206), (96, 206)]
    it = []
    L = [('x₁', 'u'), ('x₂', None), ('x₃', None), ('x₄', 'e')]
    for k in range(4):
        (x1, y1), (x2, y2) = N[k], N[(k + 1) % 4]
        s = 20
        dx = (x2 > x1) - (x2 < x1)
        dy = (y2 > y1) - (y2 < y1)
        n, p = L[k]
        c = {'u': 'force', 'e': 'force2'}.get(p, 'ax')
        q = {'parte': p} if p else {}
        it.append(dict(t='arrow', p=[x1 + dx * s, y1 + dy * s, x2 - dx * s, y2 - dy * s], c=c, **q))
        it.append(
            dict(
                t='text',
                p=[
                    (x1 + x2) / 2 + (20 if dy > 0 else -20 if dy < 0 else 0),
                    (y1 + y2) / 2 + (-10 if dx > 0 else 22 if dx < 0 else 5),
                ],
                s=n,
                size=18,
                i=True,
                c=c,
                **q,
            )
        )
    for k, (v, ex, ey, dentro) in enumerate(
        [('400', 28, 66, 1), ('250', 384, 66, 0), ('300', 384, 206, 1), ('450', 28, 206, 0)]
    ):
        x, y = N[k]
        s = 1 if ex < x else -1
        p = 's' if k == 0 else None
        q = {'parte': p} if p else {}
        c = 'force3' if k == 0 else 'muted'
        a, b = (ex, x - s * 20) if dentro else (x - s * 20, ex)
        it.append(dict(t='arrow', p=[a, y, b, y], c=c, w=2.6, **q))
        it.append(dict(t='text', p=[(ex + x) / 2 - s * 8, y - 11], s=v, size=15, c=c if k == 0 else 'ax', **q))
    for k, (x, y) in enumerate(N):
        it.append(dict(t='circle', p=[x, y, 17], c='body'))
        it.append(dict(t='text', p=[x, y + 6], s=str(k + 1), size=16, c='ax'))
    it.append(
        dict(
            t='poly',
            pts=[[156, 102], [256, 102], [256, 170], [156, 170], [156, 116]],
            c='accent',
            dash=True,
            w=2.2,
            parte='g',
        )
    )
    it.append(dict(t='text', p=[206, 141], s=T(en, 'giro', 'loop'), size=15, c='accent', parte='g'))
    return dict(w=412, h=246, items=it)


@fig
def area(en):
    o = [60, 214]
    s = 46
    P = _P(o, s, s)
    u = P(3, 1)
    v = P(1, 2)
    w = P(4, 3)
    return dict(
        w=360,
        h=250,
        items=[
            dict(
                t='axes', o=o, x=[232, 'x'], y=[176, 'y'], sx=s, sy=s, xt=[[1, '1'], [3, '3']], yt=[[1, '1'], [2, '2']]
            ),
            dict(t='poly', pts=[o, u, w, v], close=True, fill=True, c='body', parte='s'),
            dict(t='line', p=[*u, *w], c='muted', dash=True),
            dict(t='line', p=[*v, *w], c='muted', dash=True),
            dict(t='arrow', p=[*o, *u], c='force', parte='u'),
            dict(t='text', p=[u[0] + 30, u[1] + 8], s='(3, 1)', size=15, c='force', parte='u'),
            dict(t='arrow', p=[*o, *v], c='force2', parte='v'),
            dict(t='text', p=[v[0] - 4, v[1] - 14], s='(1, 2)', size=15, c='force2', parte='v'),
            dict(
                t='text',
                p=[(o[0] + w[0]) / 2, (o[1] + w[1]) / 2 + 5],
                s=T(en, 'area 5', 'area 5'),
                size=16,
                c='accent',
                parte='s',
            ),
        ],
    )


@fig
def laplace(en):
    it = []
    R = ['abc', 'def', 'ghi']
    for k in range(3):
        x0 = 30 + k * 150
        for i in range(3):
            for j in range(3):
                q = (i, j) == (0, k)
                m = i > 0 and j != k
                p = 'abc'[k] if q else 'm' if m and k == 0 else None
                c = ['force', 'force2', 'force3'][k] if q else 'accent' if m and k == 0 else 'ax' if m else 'muted'
                it.append(
                    dict(
                        t='text',
                        p=[x0 + j * 36, 56 + i * 38],
                        s=R[i][j],
                        size=20,
                        i=True,
                        c=c,
                        **({'parte': p} if p else {}),
                    )
                )
        it.append(
            dict(t='circle', vuoto=True, p=[x0 + k * 36, 50, 15], c=['force', 'force2', 'force3'][k], parte='abc'[k])
        )
        xs = [x0 + j * 36 for j in range(3) if j != k]
        it.append(
            dict(
                t='rect',
                vuoto=True,
                p=[min(xs) - 16, 66, max(xs) - min(xs) + 32, 82],
                c='accent' if k == 0 else 'muted',
                r=9,
                **({'parte': 'm'} if k == 0 else {}),
            )
        )
        it.append(
            dict(t='text', p=[x0 + 36, 24], s='+−+'[k], size=22, c=['force', 'force2', 'force3'][k], parte='abc'[k])
        )
    R2 = [x for x in it if x['t'] in ('rect', 'circle')]
    return dict(w=440, h=166, items=R2 + [x for x in it if x['t'] == 'text'])


@fig
def lacci(en):
    it = []
    X = [110, 250]
    Y = [34, 80, 126, 172]
    for i in range(3):
        it.append(dict(t='line', p=[X[0] + 20, Y[i] + 6, X[1] - 20, Y[i + 1] - 6], w=2.4, c='accent', parte='p'))
        it.append(
            dict(t='line', p=[X[1] - 20, Y[i] + 6, X[0] + 20, Y[i + 1] - 6], w=2.4, c='force3', parte='m', dash=True)
        )
    for i in range(4):
        for k, l in enumerate('xy'):
            it.append(
                dict(t='text', p=[X[k], Y[i] + 6], s=l + '₁₂₃₁'[i], size=20, i=True, c='muted' if i == 3 else 'ax')
            )
    it.append(dict(t='text', p=[34, 58], s='+', size=22, c='accent', parte='p'))
    it.append(dict(t='text', p=[326, 58], s='−', size=22, c='force3', parte='m'))
    return dict(w=360, h=200, items=it)


@fig
def reticolo(en):
    o = [176, 226]
    s = 44
    P = lambda x, y: [round(o[0] + x * s, 1), round(o[1] - y * s, 1)]
    it = []
    for k in range(-2, 4):
        a = [k * 2 - (-2), k * 1 + (-2)]
        b = [k * 2 - 3, k * 1 + 3]
        it.append(dict(t='line', p=P(*a) + P(*b), c='muted', w=1))
        a = [-2 * 2 - k, -2 + k]
        b = [3 * 2 - k, 3 + k]
        it.append(dict(t='line', p=P(*a) + P(*b), c='muted', w=1))

    def cl(d):
        x0, y0, x1, y1 = d['p']
        t0, t1 = 0, 1
        dx, dy = x1 - x0, y1 - y0
        for p, q in ((-dx, x0 - 8), (dx, 432 - x0), (-dy, y0 - 8), (dy, 252 - y0)):
            if p == 0:
                continue
            r = q / p
            if p < 0:
                t0 = max(t0, r)
            else:
                t1 = min(t1, r)
        return (
            {**d, 'p': [round(v, 1) for v in (x0 + t0 * dx, y0 + t0 * dy, x0 + t1 * dx, y0 + t1 * dy)]}
            if t0 < t1
            else None
        )

    it = [x for x in map(cl, it) if x]
    it += [
        dict(t='arrow', p=P(0, 0) + P(2, 1), c='force', w=3.4, parte='b'),
        dict(t='arrow', p=P(2, 1) + P(4, 2), c='force', w=3.4, parte='b'),
        dict(t='arrow', p=P(4, 2) + P(3, 3), c='force2', w=3.4, parte='c'),
        dict(t='arrow', p=P(0, 0) + P(-1, 1), c='force2', w=2.2, parte='c'),
        dict(t='circle', p=[*P(3, 3), 6.5], c='accent', parte='v'),
        dict(t='circle', p=[*P(0, 0), 4], c='ax'),
        dict(t='text', p=[P(1, 0.5)[0] + 12, P(1, 0.5)[1] + 24], s='b₁', size=19, i=True, c='force', parte='b'),
        dict(t='text', p=[P(3, 1.5)[0] + 12, P(3, 1.5)[1] + 24], s='b₁', size=19, i=True, c='force', parte='b'),
        dict(t='text', p=[P(3.5, 2.5)[0] + 22, P(3.5, 2.5)[1] - 6], s='b₂', size=19, i=True, c='force2', parte='c'),
        dict(t='text', p=[P(3, 3)[0] - 22, P(3, 3)[1] - 6], s='v', size=20, i=True, c='accent', parte='v'),
        dict(t='text', p=[P(0, 0)[0] - 4, P(0, 0)[1] + 22], s='0', size=15, c='muted'),
    ]
    return dict(w=440, h=260, items=it)


@fig
def coordinate(en):
    it = []
    R = [
        (T(en, 'freccia', 'arrow'), '(3, 3)', '2, 1'),
        (T(en, 'polinomio', 'polynomial'), '3 + 4x + x²', '3, 4, 1'),
        (
            T(en, 'suono', 'sound'),
            '0,5 sin t + 2 sin 2t'.replace(',', '.' if en else ','),
            '0.5, 2' if en else '0,5; 2',
        ),
    ]
    it.append(dict(t='text', p=[104, 26], s=T(en, 'oggetto', 'object'), size=14, c='muted'))
    it.append(dict(t='text', p=[252, 26], s=T(en, 'base', 'basis'), size=14, c='muted'))
    it.append(dict(t='text', p=[384, 26], s=T(en, 'coordinate', 'coordinates'), size=14, c='muted'))
    B = ['b₁, b₂', '1, x, x²', 'sin t, sin 2t']
    for k, (n, o, c) in enumerate(R):
        y = 42 + k * 62
        it.append(dict(t='rect', vuoto=True, p=[20, y, 168, 46], c='accent', r=9, parte='v'))
        it.append(dict(t='text', p=[104, y + 19], s=n, size=12.5, c='muted'))
        it.append(dict(t='text', p=[104, y + 37], s=o, size=15, c='accent', parte='v'))
        it.append(dict(t='arrow', p=[194, y + 26, 322, y + 26], c='force', w=2.6, parte='b'))
        it.append(dict(t='text', p=[254, y + 17], s=B[k], size=14, i=True, c='force', parte='b'))
        it.append(dict(t='rect', vuoto=True, p=[328, y, 112, 46], c='force2', r=9, parte='c'))
        it.append(dict(t='text', p=[384, y + 29], s=c, size=16, c='force2', parte='c'))
    return dict(w=460, h=234, items=it)


@fig
def passaggio(en):
    it = []
    for x, c, p, n, l in (
        (18, 'force2', 'y', T(en, 'nuove coordinate', 'new coordinates'), 'y'),
        (286, 'accent', 'x', T(en, 'coordinate consuete', 'usual coordinates'), 'x'),
    ):
        it += [
            dict(t='rect', vuoto=True, p=[x, 54, 156, 76], c=c, r=10, parte=p),
            dict(t='text', p=[x + 78, 88], s=l, size=26, i=True, c=c, parte=p),
            dict(t='text', p=[x + 78, 114], s=n, size=13, c='muted'),
        ]
    it += [
        dict(t='arrow', p=[180, 74, 280, 74], c='force', w=3, parte='P'),
        dict(t='text', p=[230, 62], s='P', size=21, i=True, c='force', parte='P'),
        dict(t='arrow', p=[280, 112, 180, 112], c='force3', w=3, parte='i'),
        dict(t='text', p=[230, 140], s='P⁻¹', size=20, i=True, c='force3', parte='i'),
        dict(
            t='text',
            p=[230, 28],
            s=T(en, 'P ha i nuovi vettori in colonna', 'P has the new vectors as columns'),
            size=14,
            c='force',
            parte='P',
        ),
        dict(
            t='text',
            p=[230, 168],
            s=T(en, 'si risolve un sistema', 'we solve a system'),
            size=14,
            c='force3',
            parte='i',
        ),
    ]
    return dict(w=460, h=184, items=it)


@fig
def hamming(en):
    it = []
    r = '0110111'
    it.append(dict(t='text', p=[20, 40], s=T(en, 'posizione', 'position'), size=13, c='muted', a='start'))
    it.append(dict(t='text', p=[20, 79], s=T(en, 'ricevuta', 'received'), size=14, c='force2', a='start', parte='r'))
    it.append(dict(t='text', p=[20, 134], s=T(en, 'colonne di H', 'columns of H'), size=13, c='muted', a='start'))
    for j in range(1, 8):
        x = 128 + (j - 1) * 46
        b = f'{j:03b}'
        on = r[j - 1] == '1'
        it.append(
            dict(
                t='text',
                p=[x, 40],
                s=str(j),
                size=14,
                c='force3' if j == 4 else 'muted',
                **({'parte': 'c'} if j == 4 else {}),
            )
        )
        it.append(
            dict(
                t='rect',
                vuoto=True,
                p=[x - 17, 56, 34, 34],
                r=8,
                c='force' if j == 5 else 'force2' if on else 'muted',
                parte='r',
            )
        )
        it.append(
            dict(
                t='text',
                p=[x, 80],
                s=r[j - 1],
                size=20,
                c='force' if j == 5 else 'force2' if on else 'muted',
                parte='r',
            )
        )
        for k in range(3):
            it.append(
                dict(
                    t='text',
                    p=[x, 118 + k * 22],
                    s=b[k],
                    size=17,
                    c='force3' if j == 4 else 'ax' if on else 'muted',
                    **({'parte': 'c'} if j == 4 else {}),
                )
            )
        if on:
            it.append(dict(t='line', p=[x - 14, 168, x + 14, 168], c='accent', w=2.4, parte='s'))
    it.append(
        dict(
            t='text',
            p=[232, 196],
            s=T(en, 'somma delle colonne sottolineate:  1 0 1  = 5', 'sum of the underlined columns:  1 0 1  = 5'),
            size=16,
            c='accent',
            parte='s',
        )
    )
    return dict(w=440, h=212, items=it)


@fig
def immagini(en):
    it = []
    o1 = [40, 176]
    o2 = [250, 176]
    s = 42
    P = lambda o, x, y: [round(o[0] + x * s, 1), round(o[1] - y * s, 1)]
    for k in range(4):
        it.append(dict(t='line', p=P(o1, k, 0) + P(o1, k, 3), c='muted', w=1))
        it.append(dict(t='line', p=P(o1, 0, k) + P(o1, 3, k), c='muted', w=1))
    for k in range(4):
        it.append(dict(t='line', p=P(o2, k, 0) + P(o2, k + 2, 2), c='muted', w=1))
        if k < 3:
            it.append(dict(t='line', p=P(o2, k, k) + P(o2, k + 3, k), c='muted', w=1))
    it += [
        dict(t='arrow', p=[*o1, *P(o1, 1, 0)], c='force', w=3.4, parte='a'),
        dict(t='arrow', p=[*o1, *P(o1, 0, 1)], c='force2', w=3.4, parte='b'),
        dict(t='circle', p=[*P(o1, 2, 1), 6], c='accent', parte='x'),
        dict(t='text', p=[P(o1, 0.5, 0)[0], o1[1] + 22], s='e₁', size=17, i=True, c='force', parte='a'),
        dict(t='text', p=[o1[0] - 18, P(o1, 0, 0.5)[1] + 4], s='e₂', size=17, i=True, c='force2', parte='b'),
        dict(t='text', p=[P(o1, 2, 1)[0] + 4, P(o1, 2, 1)[1] - 12], s='x', size=18, i=True, c='accent', parte='x'),
        dict(t='arrow', p=[178, 112, 232, 112], c='ax', w=2.6),
        dict(t='text', p=[205, 100], s='T', size=18, i=True, c='ax'),
        dict(t='arrow', p=[*o2, *P(o2, 1, 0)], c='force', w=3.4, parte='a'),
        dict(t='arrow', p=[*o2, *P(o2, 1, 1)], c='force2', w=3.4, parte='b'),
        dict(t='circle', p=[*P(o2, 3, 1), 6], c='accent', parte='x'),
        dict(t='text', p=[P(o2, 0.5, 0)[0] + 4, o2[1] + 22], s='T(e₁)', size=16, i=True, c='force', parte='a'),
        dict(
            t='text',
            p=[P(o2, 0.5, 0.5)[0] - 20, P(o2, 0.5, 0.5)[1] - 14],
            s='T(e₂)',
            size=16,
            i=True,
            c='force2',
            parte='b',
        ),
        dict(t='text', p=[P(o2, 3, 1)[0] + 12, P(o2, 3, 1)[1] - 12], s='T(x)', size=17, i=True, c='accent', parte='x'),
        dict(t='text', p=[104, 226], s='x = 2 e₁ + 1 e₂', size=15, i=True, c='accent', parte='x'),
        dict(t='text', p=[344, 226], s='T(x) = 2 T(e₁) + 1 T(e₂)', size=15, i=True, c='accent', parte='x'),
    ]
    return dict(w=480, h=240, items=it)


@fig
def bilancio(en):
    it = [
        dict(t='rect', vuoto=True, p=[24, 40, 150, 150], c='accent', r=14, parte='v'),
        dict(t='rect', vuoto=True, p=[40, 138, 118, 38], c='force3', r=9, parte='k'),
        dict(t='rect', vuoto=True, p=[40, 56, 118, 70], c='force', r=9),
        dict(t='rect', vuoto=True, p=[300, 40, 150, 150], c='muted', r=14),
        dict(t='rect', vuoto=True, p=[316, 56, 118, 70], c='force', r=9, parte='i'),
        dict(t='text', p=[99, 28], s='V', size=20, i=True, c='accent', parte='v'),
        dict(t='text', p=[375, 28], s='W', size=20, i=True, c='muted'),
        dict(t='text', p=[99, 162], s='Ker T', size=16, i=True, c='force3', parte='k'),
        dict(t='text', p=[375, 96], s='Im T', size=17, i=True, c='force', parte='i'),
        dict(t='text', p=[99, 87], s=T(en, 'il resto', 'the rest'), size=14, c='ax'),
        dict(t='text', p=[99, 106], s=T(en, 'della base', 'of the basis'), size=14, c='ax'),
        dict(t='arrow', p=[164, 90, 308, 90], c='force', w=3, parte='i'),
        dict(t='arrow', p=[164, 157, 340, 157], c='force3', w=3, parte='k'),
        dict(t='circle', p=[352, 157, 5.5], c='force3', parte='k'),
        dict(t='text', p=[372, 163], s='0', size=17, c='force3', parte='k'),
        dict(t='text', p=[237, 80], s='T', size=18, i=True, c='force', parte='i'),
        dict(t='text', p=[237, 147], s='T', size=18, i=True, c='force3', parte='k'),
    ]
    return dict(w=474, h=206, items=it)


@fig
def simili(en):
    it = []
    B = lambda x, y, s, n, c='body', tc='ax': [
        dict(t='rect', vuoto=True, p=[x, y, 136, 56], c=c, r=9),
        dict(t='text', p=[x + 68, y + 27], s=s, size=20, i=True, c=tc),
        dict(t='text', p=[x + 68, y + 46], s=n, size=12.5, c='muted'),
    ]
    u = T(en, 'consuete', 'usual')
    k = T(en, 'comode', 'convenient')
    it += B(20, 24, 'x', u) + B(304, 24, 'Ax', u) + B(20, 168, 'y', k) + B(304, 168, 'My', k)
    it += [
        dict(t='arrow', p=[162, 52, 298, 52], c='accent', w=3, parte='A'),
        dict(t='text', p=[230, 42], s='A', size=20, i=True, c='accent', parte='A'),
        dict(t='arrow', p=[88, 86, 88, 162], c='force3', w=3, parte='i'),
        dict(t='text', p=[118, 130], s='P⁻¹', size=18, i=True, c='force3', parte='i'),
        dict(t='arrow', p=[162, 196, 298, 196], c='force', w=3, parte='M'),
        dict(t='text', p=[230, 186], s='M', size=20, i=True, c='force', parte='M'),
        dict(t='arrow', p=[372, 162, 372, 86], c='force2', w=3, parte='P'),
        dict(t='text', p=[392, 130], s='P', size=19, i=True, c='force2', parte='P'),
    ]
    return dict(w=460, h=242, items=it)


@fig
def omogenee(en):
    it = []
    o = [70, 190]
    ux = (46, 0)
    uy = (22, -16)
    uz = (0, -92)
    P = lambda x, y, z: [
        round(o[0] + x * ux[0] + y * uy[0] + z * uz[0], 1),
        round(o[1] + x * ux[1] + y * uy[1] + z * uz[1], 1),
    ]

    def poly(z, c, dx=0, **k):
        q = [P(dx, 0, z), P(dx + 3, 0, z), P(dx + 3, 3, z), P(dx, 3, z)]
        return [dict(t='line', p=a + b, c=c, w=1.8, **k) for a, b in zip(q, q[1:] + q[:1])]

    it += poly(0, 'muted') + poly(1, 'force2', parte='t') + poly(1, 'force', 2.2, parte='t', dash=True)
    it += [
        dict(t='line', p=P(0, 0, 0) + P(0, 0, 1), c='muted', w=1.4, dash=True),
        dict(t='arrow', p=P(1.2, 1.4, 1) + P(3.4, 1.4, 1), c='force', w=3, parte='t'),
        dict(t='circle', p=[*P(1.2, 1.4, 1), 5.5], c='force2', parte='u'),
        dict(t='circle', p=[*P(3.4, 1.4, 1), 5.5], c='force', parte='u'),
        dict(t='line', p=P(1.2, 1.4, 0) + P(1.2, 1.4, 1), c='muted', w=1.2, dash=True),
        dict(t='line', p=P(0, 0, 0) + P(0, 0, 0), c='muted'),
        dict(
            t='text', p=[o[0] - 34, P(0, 0, 1)[1] + 5], s=T(en, 'quota 1', 'height 1'), size=13, c='force2', parte='u'
        ),
        dict(t='text', p=[o[0] - 34, o[1] + 5], s=T(en, 'quota 0', 'height 0'), size=13, c='muted'),
        dict(t='text', p=[P(2.3, 1.4, 1)[0], P(2.3, 1.4, 1)[1] - 10], s='t', size=19, i=True, c='force', parte='t'),
        dict(
            t='text',
            p=[250, 222],
            s=T(
                en,
                'la base resta ferma, il piano a quota 1 scorre',
                'the base stays still, the plane at height 1 slides',
            ),
            size=14,
            c='muted',
        ),
    ]
    return dict(w=470, h=236, items=it)


@fig
def proiezione(en):
    o = [50, 214]
    s = 58
    P = lambda x, y: [round(o[0] + x * s, 1), round(o[1] - y * s, 1)]
    b = P(1.7, 3.1)
    u = (3 / 10**0.5, 1 / 10**0.5)
    t = 1.7 * u[0] + 3.1 * u[1]
    p = P(t * u[0], t * u[1])
    q = 0.2
    A = (t * u[0] - q * u[0], t * u[1] - q * u[1])
    B = (A[0] - q * u[1], A[1] + q * u[0])
    C = (t * u[0] - q * u[1], t * u[1] + q * u[0])
    it = [
        dict(t='line', p=P(-0.5, -0.5 / 3) + P(6.2, 6.2 / 3), c='muted', w=1.6),
        dict(t='line', p=P(*A) + P(*B), c='ax', w=1.6),
        dict(t='line', p=P(*B) + P(*C), c='ax', w=1.6),
        dict(t='arrow', p=o + p, c='accent', w=3.6, parte='p'),
        dict(t='arrow', p=P(3.6, 1.2) + P(5.1, 1.7), c='force', w=3.4, parte='a'),
        dict(t='arrow', p=o + b, c='force2', w=3, parte='b'),
        dict(t='arrow', p=p + b, c='force3', w=3, parte='e'),
        dict(t='text', p=[P(0.7, 1.6)[0] - 14, P(0.7, 1.6)[1]], s='b', size=21, i=True, c='force2', parte='b'),
        dict(
            t='text', p=[(p[0] + b[0]) / 2 + 18, (p[1] + b[1]) / 2 + 2], s='e', size=21, i=True, c='force3', parte='e'
        ),
        dict(
            t='text',
            p=[P(1.2, 0.4)[0] + 8, P(1.2, 0.4)[1] + 26],
            s=T(en, 'proiezione', 'projection'),
            size=15,
            c='accent',
            parte='p',
        ),
        dict(t='text', p=[P(4.4, 1.45)[0] + 6, P(4.4, 1.45)[1] + 28], s='a', size=21, i=True, c='force', parte='a'),
        dict(t='circle', p=[*o, 4], c='ax'),
    ]
    return dict(w=430, h=246, items=it)


@fig
def piano(en):
    o = [96, 224]
    e1 = (64, 10)
    e2 = (40, -34)
    P = lambda x, y, z=0: [round(o[0] + x * e1[0] + y * e2[0], 1), round(o[1] + x * e1[1] + y * e2[1] - z, 1)]
    q = [P(-0.7, -0.6), P(3.6, -0.6), P(3.6, 2.3), P(-0.7, 2.3)]
    h = P(2.2, 1.4)
    b = P(2.2, 1.4, 162)
    it = [dict(t='line', p=a + c, c='muted', w=1.6) for a, c in zip(q, q[1:] + q[:1])]
    it += [
        dict(t='line', p=P(2.2, 0) + h, c='muted', w=1.4, dash=True),
        dict(t='line', p=P(0, 1.4) + h, c='muted', w=1.4, dash=True),
        dict(t='arrow', p=o + P(2.2, 0), c='force', w=2.6, parte='q'),
        dict(t='arrow', p=o + P(0, 1.4), c='force3', w=2.6, parte='r'),
        dict(t='arrow', p=o + h, c='accent', w=3.4, parte='p'),
        dict(t='arrow', p=o + b, c='force2', w=3, parte='b'),
        dict(t='line', p=h + b, c='ax', w=1.8, dash=True),
        dict(t='line', p=[h[0] - 14, h[1] - 2, h[0] - 14, h[1] - 16], c='ax', w=1.4),
        dict(t='line', p=[h[0] - 14, h[1] - 16, h[0], h[1] - 14], c='ax', w=1.4),
        dict(t='text', p=[P(1.2, 0)[0] + 6, P(1.2, 0)[1] + 26], s='(q₁·b) q₁', size=16, i=True, c='force', parte='q'),
        dict(t='text', p=[P(0, 1.4)[0] - 62, P(0, 1.4)[1] + 14], s='(q₂·b) q₂', size=16, i=True, c='force3', parte='r'),
        dict(t='text', p=[b[0] - 16, b[1] - 2], s='b', size=21, i=True, c='force2', parte='b'),
        dict(t='text', p=[h[0] + 46, h[1] + 4], s=T(en, 'proiezione', 'projection'), size=15, c='accent', parte='p'),
        dict(t='circle', p=[*o, 4], c='ax'),
    ]
    return dict(w=440, h=284, items=it)


@fig
def scarti(en):
    o = [52, 220]
    sx = 66
    sy = 36
    P = lambda x, y: [round(o[0] + x * sx, 1), round(o[1] - y * sy, 1)]
    Q = [(1, 1), (2, 3), (3, 2), (4, 5)]
    it = [
        dict(
            t='axes',
            o=o,
            x=[318, 'x'],
            y=[206, 'y'],
            sx=sx,
            sy=sy,
            xt=[[1, '1'], [2, '2'], [3, '3'], [4, '4']],
            yt=[[1, '1'], [2, '2'], [3, '3'], [5, '5']],
        ),
        dict(t='line', p=P(0, 0) + P(4.5, 4.95), c='accent', w=2.6, parte='m'),
    ]
    for x, y in Q:
        it.append(dict(t='line', p=P(x, y) + P(x, 1.1 * x), c='force3', w=2.6, parte='r'))
        it.append(dict(t='circle', p=[*P(x, y), 5.5], c='force2', parte='n'))
    it += [
        dict(t='circle', p=[*P(0, 0), 5], c='force', parte='q'),
        dict(t='text', p=[o[0] - 20, o[1] + 18], s='q', size=18, i=True, c='force', parte='q'),
        dict(t='text', p=[P(3, 2.6)[0] + 22, P(3, 2.6)[1] + 4], s='r₃', size=17, i=True, c='force3', parte='r'),
        dict(t='text', p=[P(2, 2.7)[0] - 20, P(2, 2.7)[1] + 2], s='r₂', size=17, i=True, c='force3', parte='r'),
        dict(
            t='text',
            p=[P(4.5, 4.6)[0] - 6, P(4.5, 3.5)[1]],
            s='y = q + m x',
            size=16,
            i=True,
            c='accent',
            a='middle',
            parte='m',
        ),
    ]
    return dict(w=420, h=250, items=it)


@fig
def leva(en):
    o = [44, 222]
    sx = 58
    sy = 30
    P = lambda x, y: [round(o[0] + x * sx, 1), round(o[1] - y * sy, 1)]
    Q = [(1, 2), (2, 3), (3, 4), (4, 5), (5, 2)]
    c = P(3, 3.2)
    it = [
        dict(
            t='axes',
            o=o,
            x=[330, 'x'],
            y=[204, 'y'],
            sx=sx,
            sy=sy,
            xt=[[1, '1'], [3, '3'], [5, '5']],
            yt=[[2, '2'], [4, '4'], [6, '6']],
        ),
        dict(t='line', p=P(0.2, 1.2) + P(5.3, 6.3), c='muted', w=2, dash=True),
        dict(t='line', p=P(0.2, 2.64) + P(5.5, 3.7), c='accent', w=3),
    ]
    for x, y in Q:
        it.append(dict(t='line', p=c + P(x, y), c='force', w=1.8, parte='s')) if x != 3 else None
    for x, y in Q:
        it.append(
            dict(
                t='circle',
                p=[*P(x, y), {1: 9, 2: 5.5, 3: 3.5, 4: 5.5, 5: 9}[x]],
                c='force3' if x == 5 else 'force2',
                parte='w',
            )
        )
    it += [
        dict(t='circle', p=[*c, 5.5], c='accent'),
        dict(
            t='text',
            p=[P(5, 2)[0] + 8, P(5, 2)[1] + 28],
            s=T(en, 'dato sbagliato', 'wrong value'),
            size=14,
            c='force3',
            parte='w',
        ),
        dict(t='text', p=[P(5.3, 6.3)[0] + 34, P(5.3, 6.3)[1] + 10], s='y = x + 1', size=14, i=True, c='muted'),
        dict(
            t='text',
            p=[P(5.5, 3.7)[0] + 32, P(5.5, 3.7)[1] + 2],
            s=T(en, 'm = 0,2', 'm = 0.2'),
            size=15,
            i=True,
            c='accent',
        ),
        dict(t='text', p=[c[0] + 4, c[1] + 24], s=T(en, 'medie', 'means'), size=13.5, c='accent'),
    ]
    return dict(w=440, h=252, items=[x for x in it if x])


@fig
def mista(en):
    it = []
    C = [
        (82, 'force', (1, 0), T(en, 'valle', 'valley'), 'b = 0'),
        (230, 'force2', (1, 0.6), T(en, 'valle inclinata', 'tilted valley'), T(en, 'b = 0,6', 'b = 0.6')),
        (378, 'accent', (1, 2), T(en, 'sella', 'saddle'), 'b = 2'),
    ]
    s = 30
    cy = 92
    for cx, col, (a, b), n, t in C:
        l1, l2 = a + b, a - b
        it += [
            dict(t='line', p=[cx - 62, cy, cx + 62, cy], c='muted', w=1),
            dict(t='line', p=[cx, cy - 62, cx, cy + 62], c='muted', w=1),
        ]
        pt = lambda u, v: [round(cx + s * (u - v) / 2**0.5, 1), round(cy - s * (u + v) / 2**0.5, 1)]
        for k in (0.6, 1.4, 2.6):
            if l2 > 0:
                it.append(
                    dict(
                        t='poly',
                        pts=[
                            pt(
                                (k / l1) ** 0.5 * math.cos(i * math.pi / 18),
                                (k / l2) ** 0.5 * math.sin(i * math.pi / 18),
                            )
                            for i in range(36)
                        ],
                        close=True,
                        c=col,
                        w=1.8,
                    )
                )
            else:
                for sg in (1, -1):
                    for m in (0, 1):
                        P = []
                        for i in range(-14, 15):
                            h = i / 8
                            x, y = math.cosh(h), math.sinh(h)
                            u, v = (
                                ((k / l1) ** 0.5 * x, (k / -l2) ** 0.5 * y)
                                if m == 0
                                else ((k / l1) ** 0.5 * y, (k / -l2) ** 0.5 * x)
                            )
                            q = pt(sg * u, sg * v)
                            if abs(q[0] - cx) < 63 and abs(q[1] - cy) < 63:
                                P.append(q)
                        if len(P) > 2:
                            it.append(dict(t='poly', pts=P, c=col if m == 0 else 'force3', w=1.8))
        it += [
            dict(t='text', p=[cx, 182], s=n, size=15, c=col),
            dict(t='text', p=[cx, 202], s=t, size=14, i=True, c='muted', parte='b'),
        ]
    return dict(w=460, h=216, items=it)


@fig
def spettro(en):
    o = [78, 196]
    s = 62
    P = lambda x, y: [round(o[0] + x * s, 1), round(o[1] - y * s, 1)]
    r5 = 5**0.5
    # x = 1,2 q1 + 0,9 q2' con q1=(2,1)/√5, q2=(-1,2)/√5 ; Ax = 2.4·(1,2) q1 + 1·0,9 q2
    a, b = 1.25, 0.95
    l1, l2 = 2.6, 1.0
    q = (2 / r5, 1 / r5)
    w = (-1 / r5, 2 / r5)
    v = lambda m, n: P(m * q[0] + n * w[0], m * q[1] + n * w[1])
    it = [
        dict(t='line', p=v(-0.7, 0) + v(4.6, 0), c='muted', w=1.4),
        dict(t='line', p=v(0, -0.5) + v(0, 1.9), c='muted', w=1.4),
        dict(t='line', p=v(a, 0) + v(a, b), c='muted', w=1.4, dash=True),
        dict(t='line', p=v(0, b) + v(l1 * a, b), c='muted', w=1.4, dash=True),
        dict(t='line', p=v(l1 * a, 0) + v(l1 * a, b), c='muted', w=1.4, dash=True),
        dict(t='arrow', p=v(0, 0) + v(l1 * a, 0), c='force', w=2.6, parte='q'),
        dict(t='arrow', p=v(0, 0) + v(0, l2 * b), c='force3', w=2.6, parte='r'),
        dict(t='arrow', p=v(0, 0) + v(a, b), c='force2', w=3.2),
        dict(t='arrow', p=v(0, 0) + v(l1 * a, l2 * b), c='accent', w=3.4),
        dict(t='text', p=[v(a, b)[0] - 4, v(a, b)[1] - 10], s='x', size=20, i=True, c='force2'),
        dict(t='text', p=[v(l1 * a, b)[0] + 16, v(l1 * a, b)[1] - 4], s='Ax', size=20, i=True, c='accent'),
        dict(t='text', p=[v(2.5, 0)[0] + 14, v(2.5, 0)[1] + 24], s='× λ₁', size=17, i=True, c='force', parte='l'),
        dict(t='text', p=[v(0, b)[0] - 26, v(0, b)[1] + 4], s='× λ₂', size=17, i=True, c='force3', parte='l'),
        dict(t='text', p=[v(4.6, 0)[0] + 16, v(4.6, 0)[1] + 4], s='q₁', size=17, i=True, c='force', parte='q'),
        dict(t='text', p=[v(0, 1.9)[0] - 14, v(0, 1.9)[1] + 6], s='q₂', size=17, i=True, c='force3', parte='r'),
        dict(t='circle', p=[*v(0, 0), 4], c='ax'),
    ]
    return dict(w=390, h=236, items=it)


@fig
def ellisse(en):
    o = [206, 132]
    s = 38
    P = lambda x, y: [round(o[0] + x * s, 1), round(o[1] - y * s, 1)]
    r5 = 5**0.5
    v = lambda a, b: P(a * 2 / r5 - b / r5, a / r5 + b * 2 / r5)
    it = [
        dict(t='arrow', p=[20, o[1], 400, o[1]], c='muted', w=1.4, head=8),
        dict(t='arrow', p=[o[0], 252, o[0], 12], c='muted', w=1.4, head=8),
        dict(t='text', p=[394, o[1] + 18], s='x', size=15, i=True, c='muted'),
        dict(t='text', p=[o[0] - 12, 24], s='y', size=15, i=True, c='muted'),
        dict(
            t='poly',
            pts=[v(3 * math.cos(i * math.pi / 36), 2 * math.sin(i * math.pi / 36)) for i in range(72)],
            close=True,
            c='accent',
            w=2.6,
        ),
        dict(t='line', p=v(-4.2, 0) + v(4.2, 0), c='force', w=1.4, dash=True, parte='u'),
        dict(t='line', p=v(0, -2.9) + v(0, 2.9), c='force2', w=1.4, dash=True, parte='v'),
        dict(t='arrow', p=v(0, 0) + v(3, 0), c='force', w=3.2, parte='u'),
        dict(t='arrow', p=v(0, 0) + v(0, 2), c='force2', w=3.2, parte='v'),
        dict(t='text', p=[v(1.6, 0)[0] + 6, v(1.6, 0)[1] + 22], s='3', size=17, c='force', parte='u'),
        dict(t='text', p=[v(0, 1.1)[0] - 16, v(0, 1.1)[1] + 2], s='2', size=17, c='force2', parte='v'),
        dict(t='text', p=[v(4.2, 0)[0] + 12, v(4.2, 0)[1] + 2], s='u', size=18, i=True, c='force', parte='u'),
        dict(t='text', p=[v(0, 2.9)[0] - 14, v(0, 2.9)[1] + 10], s='v', size=18, i=True, c='force2', parte='v'),
    ]
    return dict(w=430, h=264, items=it)


@fig
def nuvola(en):
    o = [214, 136]
    s = 30
    P = lambda x, y: [round(o[0] + x * s, 1), round(o[1] - y * s, 1)]
    r5 = 5**0.5
    v = lambda a, b: P(a * 2 / r5 - b / r5, a / r5 + b * 2 / r5)
    D = [
        (-4.2, 0.4),
        (-3.3, -0.9),
        (-2.7, 0.8),
        (-2, -0.2),
        (-1.4, 1.2),
        (-0.9, -1.1),
        (-0.3, 0.5),
        (0.2, -0.6),
        (0.8, 1.1),
        (1.3, -0.3),
        (1.9, -1.2),
        (2.3, 0.7),
        (3.1, -0.5),
        (3.7, 0.9),
        (4.3, -0.3),
    ]
    it = [
        dict(t='line', p=v(-6, 0) + v(6, 0), c='force', w=1.6, dash=True, parte='m'),
        dict(t='line', p=v(0, -2.6) + v(0, 2.6), c='muted', w=1.4, dash=True),
    ]
    for a, b in (D[4], D[8], D[13], D[1]):
        it.append(dict(t='line', p=v(a, b) + v(a, 0), c='force3', w=1.8, parte='p'))
    for a, b in D:
        it.append(dict(t='circle', p=[*v(a, b), 4.6], c='force2'))
    for a, b in (D[4], D[8], D[13], D[1]):
        it.append(dict(t='circle', p=[*v(a, 0), 3.4], c='force3', parte='p'))
    it += [
        dict(t='arrow', p=v(0, 0) + v(2.7, 0), c='force', w=3.4, parte='m'),
        dict(t='arrow', p=v(0, 0) + v(0, 1), c='ax', w=2.6),
        dict(t='text', p=[v(6, 0)[0] - 22, v(6, 0)[1] + 30], s='q₁', size=18, i=True, c='force', parte='m'),
        dict(t='text', p=[v(0, 2.6)[0] - 16, v(0, 2.6)[1] + 8], s='q₂', size=18, i=True, c='ax'),
        dict(
            t='text',
            p=[318, 232],
            s=T(en, 'varianza massima lungo q₁', 'greatest variance along q₁'),
            size=14,
            c='force',
            parte='m',
        ),
    ]
    return dict(w=430, h=250, items=it)


@fig
def cerchio(en):
    s = 46
    o1 = [86, 118]
    o2 = [322, 118]
    _S1, _S2 = 1.618, 0.618
    t = math.radians(58.28)
    math.radians(31.72)
    P = lambda o, x, y: [round(o[0] + x * s, 1), round(o[1] - y * s, 1)]
    A = lambda x, y: (x + y, y)
    v1 = (math.cos(t), math.sin(t))
    v2 = (math.sin(t), -math.cos(t))
    w1 = A(*v1)
    w2 = A(*v2)
    it = []
    for o in (o1, o2):
        it += [
            dict(t='line', p=P(o, -1.65 if o is o1 else -2, 0) + P(o, 1.65 if o is o1 else 2.1, 0), c='muted', w=1),
            dict(t='line', p=P(o, 0, -1.6) + P(o, 0, 1.6), c='muted', w=1),
        ]
    it += [
        dict(
            t='poly',
            pts=[P(o1, math.cos(i * math.pi / 36), math.sin(i * math.pi / 36)) for i in range(72)],
            close=True,
            c='ax',
            w=2,
        ),
        dict(
            t='poly',
            pts=[P(o2, *A(math.cos(i * math.pi / 36), math.sin(i * math.pi / 36))) for i in range(72)],
            close=True,
            c='ax',
            w=2,
        ),
        dict(t='arrow', p=o1 + P(o1, *v1), c='force', w=3.2, parte='v'),
        dict(t='arrow', p=o1 + P(o1, *v2), c='force2', w=3.2, parte='w'),
        dict(t='arrow', p=o2 + P(o2, *w1), c='force', w=3.2, parte='u'),
        dict(t='arrow', p=o2 + P(o2, *w2), c='force2', w=3.2, parte='z'),
        dict(t='text', p=[P(o1, *v1)[0] + 4, P(o1, *v1)[1] - 10], s='v₁', size=17, i=True, c='force', parte='v'),
        dict(t='text', p=[P(o1, *v2)[0] + 17, P(o1, *v2)[1] + 8], s='v₂', size=17, i=True, c='force2', parte='w'),
        dict(t='text', p=[P(o2, *w1)[0] + 28, P(o2, *w1)[1] - 4], s='σ₁ u₁', size=17, i=True, c='force', parte='s'),
        dict(t='text', p=[P(o2, *w2)[0] + 26, P(o2, *w2)[1] + 16], s='σ₂ u₂', size=17, i=True, c='force2', parte='s'),
        dict(t='arrow', p=[176, 66, 232, 66], c='accent', w=2.8),
        dict(t='text', p=[204, 54], s='A', size=19, i=True, c='accent'),
    ]
    return dict(w=460, h=212, items=it)


@fig
def strati(en):
    it = []
    q = 24
    y = 52

    def griglia(x, n, m, c, **k):
        return (
            [dict(t='rect', vuoto=True, p=[x, y, m * q, n * q], c=c, r=3, **k)]
            + [dict(t='line', p=[x + i * q, y, x + i * q, y + n * q], c=c, w=1) for i in range(1, m)]
            + [dict(t='line', p=[x, y + i * q, x + m * q, y + i * q], c=c, w=1) for i in range(1, n)]
        )

    it += griglia(20, 4, 3, 'accent')
    it.append(dict(t='text', p=[56, 38], s='A', size=19, i=True, c='accent'))
    it.append(dict(t='text', p=[108, y + 53], s='=', size=20, c='ax'))
    for k, (x, c1, c2, o) in enumerate(((146, 'force2', 'force3', True), (306, 'muted', 'muted', False))):
        it.append(
            dict(
                t='text',
                p=[x - 10, y + 53],
                s=('σ₁' if k == 0 else '+ σ₂'),
                size=18,
                i=True,
                c='force' if k == 0 else 'muted',
                **({'parte': 's'} if o else {}),
            )
        )
        it += griglia(x + 14, 4, 1, c1, **({'parte': 'u'} if o else {}))
        it += griglia(x + 46, 1, 3, c2, **({'parte': 'v'} if o else {}))
        it.append(
            dict(t='text', p=[x + 26, y + 118], s='u' + '₁₂'[k], size=17, i=True, c=c1, **({'parte': 'u'} if o else {}))
        )
        it.append(
            dict(
                t='text',
                p=[x + 82, y + 46],
                s='v' + '₁₂'[k] + 'ᵀ',
                size=17,
                i=True,
                c=c2,
                **({'parte': 'v'} if o else {}),
            )
        )
    it.append(dict(t='text', p=[444, y + 53], s='+ …', size=18, c='muted'))
    return dict(w=470, h=186, items=it)


@fig
def ritorno(en):
    it = []
    R = [
        (44, 'force', '× σ₁', '÷ σ₁', 'v₁', 'u₁'),
        (98, 'force2', '× σ₂', '÷ σ₂', 'v₂', 'u₂'),
        (152, 'muted', '× 0', T(en, 'resta 0', 'stays 0'), 'v₃', 'u₃'),
    ]
    for k, (y, c, a, b, v, u) in enumerate(R):
        it += [
            dict(t='rect', vuoto=True, p=[24, y, 64, 36], c=c, r=8, **({'parte': 'v'} if k < 2 else {})),
            dict(t='text', p=[56, y + 24], s=v, size=18, i=True, c=c, **({'parte': 'v'} if k < 2 else {})),
            dict(t='rect', vuoto=True, p=[342, y, 64, 36], c=c, r=8, **({'parte': 'p'} if k < 2 else {})),
            dict(t='text', p=[374, y + 24], s=u, size=18, i=True, c=c, **({'parte': 'p'} if k < 2 else {})),
        ]
        if k < 2:
            it += [
                dict(t='arrow', p=[96, y + 10, 334, y + 10], c='muted', w=1.8),
                dict(t='arrow', p=[334, y + 28, 96, y + 28], c=c, w=3, parte='s'),
                dict(t='text', p=[170, y + 4], s=a, size=14, c='muted'),
                dict(t='text', p=[262, y + 46], s=b, size=16, c=c, parte='s'),
            ]
        else:
            it += [
                dict(t='line', p=[96, y + 18, 200, y + 18], c='muted', w=1.8, dash=True),
                dict(t='text', p=[215, y + 24], s='0', size=18, c='muted'),
                dict(t='line', p=[230, y + 18, 334, y + 18], c='muted', w=1.8, dash=True),
            ]
    it += [
        dict(t='text', p=[170, 24], s=T(en, 'andata, A', 'there, A'), size=14, c='muted'),
        dict(t='text', p=[300, 24], s=T(en, 'ritorno, A⁺', 'back, A⁺'), size=14, c='accent'),
    ]
    return dict(w=430, h=206, items=it)


@fig
def ago(en):
    it = []
    o1 = [92, 110]
    o2 = [336, 110]
    t = math.radians(-38)
    cer = [
        [round(o1[0] + 30 * math.cos(i * math.pi / 24), 1), round(o1[1] - 30 * math.sin(i * math.pi / 24), 1)]
        for i in range(48)
    ]
    rot = lambda a, b: [
        round(o2[0] + a * math.cos(t) - b * math.sin(t), 1),
        round(o2[1] - (a * math.sin(t) + b * math.cos(t)), 1),
    ]
    e = [rot(104 * math.cos(i * math.pi / 36), 7 * math.sin(i * math.pi / 36)) for i in range(72)]
    it += [
        dict(t='poly', pts=cer, close=True, c='force2', w=2.4, parte='b'),
        dict(t='circle', p=[*o1, 4.5], c='force2', parte='b'),
        dict(t='poly', pts=e, close=True, c='accent', w=2.4, parte='d'),
        dict(t='circle', p=[*o2, 4.5], c='accent', parte='d'),
        dict(t='arrow', p=[146, 110, 226, 110], c='ax', w=2.8),
        dict(t='text', p=[184, 98], s='A⁻¹', size=18, i=True, c='ax'),
        dict(t='text', p=[92, 166], s=T(en, 'errore su b', 'error on b'), size=14, c='force2', parte='b'),
        dict(t='text', p=[262, 204], s=T(en, 'errore su x', 'error on x'), size=14, c='accent', parte='d'),
        dict(t='text', p=[rot(60, 0)[0] + 34, rot(60, 0)[1] - 12], s='÷ σₙ', size=17, i=True, c='force3', parte='p'),
        dict(t='text', p=[rot(0, 0)[0] + 34, rot(0, 0)[1] - 22], s='÷ σ₁', size=17, i=True, c='force', parte='g'),
        dict(t='text', p=[92, 30], s=T(en, 'dati', 'data'), size=14, c='muted'),
        dict(t='text', p=[336, 30], s=T(en, 'soluzioni', 'solutions'), size=14, c='muted'),
    ]
    return dict(w=460, h=220, items=it)


@fig
def tabella(en):
    it = []
    x0, y0 = 150, 58
    w, h = 92, 46
    for j, b in enumerate(('b₁', 'b₂')):
        it += [
            dict(t='rect', vuoto=True, p=[x0 + j * w, 14, w - 8, 32], c='force2', r=7, parte='b'),
            dict(t='text', p=[x0 + j * w + (w - 8) / 2, 36], s=b, size=18, i=True, c='force2', parte='b'),
        ]
    for i, a in enumerate(('a₁', 'a₂')):
        it += [
            dict(t='rect', vuoto=True, p=[62, y0 + i * h, 70, h - 8], c='force', r=7, parte='a'),
            dict(t='text', p=[97, y0 + i * h + 25], s=a, size=18, i=True, c='force', parte='a'),
        ]
        for j, b in enumerate(('b₁', 'b₂')):
            it += [
                dict(t='rect', vuoto=True, p=[x0 + j * w, y0 + i * h, w - 8, h - 8], c='accent', r=5),
                dict(t='text', p=[x0 + j * w + (w - 8) / 2, y0 + i * h + 25], s=a + ' ' + b, size=17, i=True, c='ax'),
                dict(t='text', p=[x0 + j * w + w - 17, y0 + i * h + 13], s=str(2 * i + j + 1), size=11, c='muted'),
            ]
    it.append(
        dict(
            t='text',
            p=[200, 172],
            s=T(en, 'i numeri piccoli danno l’ordine nella lista', 'the small numbers give the order in the list'),
            size=13.5,
            c='muted',
        )
    )
    return dict(w=400, h=186, items=it)


@fig
def blocchi(en):
    it = []
    q = 34

    def m(x, y, v, c, **k):
        o = [dict(t='rect', vuoto=True, p=[x, y, 2 * q, 2 * q], c=c, r=6, **k)]
        for i in range(2):
            for j in range(2):
                o.append(
                    dict(
                        t='text',
                        p=[x + j * q + q / 2, y + i * q + q / 2 + 6],
                        s=v[2 * i + j],
                        size=17,
                        i=True,
                        c=c,
                        **k,
                    )
                )
        return o

    it += m(18, 74, 'abcd', 'force', parte='a')
    it.append(dict(t='text', p=[104, 114], s='⊗', size=22, c='ax'))
    it += [
        dict(t='rect', vuoto=True, p=[122, 86, 44, 44], c='force2', r=6, parte='b'),
        dict(t='text', p=[144, 115], s='B', size=21, i=True, c='force2', parte='b'),
        dict(t='text', p=[190, 115], s='=', size=22, c='ax'),
    ]
    for i in range(2):
        for j in range(2):
            x, y = 214 + j * 96, 14 + i * 96
            it += [
                dict(t='rect', vuoto=True, p=[x, y, 90, 90], c='force2', r=6, parte='b'),
                dict(t='line', p=[x + 45, y, x + 45, y + 90], c='muted', w=1),
                dict(t='line', p=[x, y + 45, x + 90, y + 45], c='muted', w=1),
                dict(t='rect', vuoto=True, p=[x + 24, y + 29, 42, 32], c='force2', r=6, parte='b'),
                dict(t='text', p=[x + 37, y + 51], s='abcd'[2 * i + j], size=19, i=True, c='force', parte='a'),
                dict(t='text', p=[x + 53, y + 51], s='B', size=19, i=True, c='force2', parte='b'),
            ]
    return dict(w=420, h=218, items=it)


@fig
def piega(en):
    it = []
    q = 40
    for k in range(4):
        x = 30 + k * q
        it += [
            dict(t='rect', vuoto=True, p=[x, 30, q - 4, 34], c='accent', r=5, parte='c'),
            dict(t='text', p=[x + q / 2 - 2, 53], s='c' + '₀₀₁₁'[k] + '₀₁₀₁'[k], size=15, i=True, c='ax'),
        ]
    it += [
        dict(t='arrow', p=[110, 76, 110, 108], c='muted', w=2.4),
        dict(t='text', p=[136, 96], s=T(en, 'piega', 'fold'), size=14, c='muted', a='start'),
    ]
    X, Y = 74, 120
    for i in range(2):
        for j in range(2):
            it += [
                dict(t='rect', vuoto=True, p=[X + j * q, Y + i * 38, q - 4, 34], c='accent', r=5, parte='c'),
                dict(
                    t='text',
                    p=[X + j * q + q / 2 - 2, Y + i * 38 + 23],
                    s='c' + '₀₁'[i] + '₀₁'[j],
                    size=15,
                    i=True,
                    c='ax',
                ),
            ]
    it += [
        dict(t='arrow', p=[40, Y + 4, 40, Y + 70], c='force', w=3, parte='a'),
        dict(t='text', p=[22, Y + 42], s='A', size=19, i=True, c='force', parte='a'),
        dict(t='arrow', p=[X + 2, Y + 90, X + 76, Y + 90], c='force2', w=3, parte='b'),
        dict(t='text', p=[X + 94, Y + 96], s='B', size=19, i=True, c='force2', parte='b'),
    ]
    it += [
        dict(
            t='text',
            p=[232, 52],
            s=T(en, 'la lista, con due indici', 'the list, with two indices'),
            size=14,
            c='muted',
            a='start',
        ),
        dict(
            t='text',
            p=[232, Y + 22],
            s=T(en, 'A combina le righe', 'A combines the rows'),
            size=15,
            c='force',
            a='start',
            parte='a',
        ),
        dict(
            t='text',
            p=[232, Y + 58],
            s=T(en, 'B combina le colonne', 'B combines the columns'),
            size=15,
            c='force2',
            a='start',
            parte='b',
        ),
    ]
    return dict(w=430, h=226, items=it)


@fig
def registro(en):
    it = []
    b = '010011'
    P = 'abccde'
    C = ['muted', 'force', 'muted', 'muted', 'force2', 'force3']
    q = 58
    it.append(dict(t='text', p=[14, 28], s=T(en, 'indice', 'index'), size=13, c='muted', a='start'))
    it.append(dict(t='text', p=[14, 80], s=T(en, 'cifra', 'digit'), size=13, c='muted', a='start'))
    it.append(dict(t='text', p=[14, 130], s=T(en, 'vale', 'worth'), size=13, c='muted', a='start'))
    for k in range(6):
        x = 70 + k * q
        c = C[k]
        it += [
            dict(
                t='text', p=[x + 24, 28], s='x' + '₅₄₃₂₁₀'[k], size=17, i=True, c=c if b[k] == '1' else 'ax', parte=P[k]
            ),
            dict(t='rect', vuoto=True, p=[x, 46, 48, 52], c=c, r=8, parte=P[k]),
            dict(t='text', p=[x + 24, 81], s=b[k], size=25, c=c if b[k] == '1' else 'muted', parte=P[k]),
            dict(t='text', p=[x + 24, 130], s=str(2 ** (5 - k)), size=16, c=c if b[k] == '1' else 'muted', parte=P[k]),
        ]
    it += [
        dict(t='text', p=[96, 160], s=T(en, 'filo in alto', 'top wire'), size=13.5, c='muted'),
        dict(t='text', p=[380, 160], s=T(en, 'filo in basso', 'bottom wire'), size=13.5, c='muted'),
        dict(t='text', p=[240, 160], s='16 + 2 + 1 = 19', size=16, c='accent'),
    ]
    return dict(w=430, h=176, items=it)


@fig
def mosaico(en):
    x0, y0, w, h = 40, 26, 300, 190
    a = 0.2
    s = 0.9
    f = 0.25
    xa = x0 + w * a
    return dict(
        w=440,
        h=262,
        items=[
            dict(t='rect', vuoto=True, p=[x0, y0, w, h], c='muted', r=2),
            dict(
                t='poly',
                pts=[[x0, y0 + h], [x0, y0 + h - h * s], [xa, y0 + h - h * s], [xa, y0 + h]],
                close=True,
                fill=True,
                c='accent',
                parte='s',
            ),
            dict(
                t='poly',
                pts=[[xa, y0 + h], [xa, y0 + h - h * f], [x0 + w, y0 + h - h * f], [x0 + w, y0 + h]],
                close=True,
                fill=True,
                c='force3',
                parte='f',
            ),
            dict(t='line', p=[xa, y0, xa, y0 + h], c='muted', w=1.6),
            dict(t='line', p=[x0 + 2, y0 + h + 13, xa - 2, y0 + h + 13], c='force', w=4, parte='a'),
            dict(t='text', p=[(x0 + xa) / 2, y0 + h + 33], s=T(en, 'malati', 'ill'), size=15, c='force', parte='a'),
            dict(t='text', p=[(xa + x0 + w) / 2, y0 + h + 33], s=T(en, 'sani', 'healthy'), size=15, c='muted'),
            dict(t='text', p=[(xa + x0 + w) / 2, y0 + h * 0.4], s=T(en, 'negativi', 'negatives'), size=15, c='muted'),
            dict(
                t='text',
                p=[xa + 10, y0 + 20],
                s=T(en, 'malati positivi', 'ill and positive'),
                size=15,
                c='accent',
                a='start',
                parte='s',
            ),
            dict(
                t='text',
                p=[352, y0 + h - h * f / 2 + 5],
                s=T(en, 'sani positivi', 'healthy, positive') if False else T(en, 'sani', 'healthy'),
                size=15,
                c='force3',
                a='start',
                parte='f',
            ),
            dict(
                t='text',
                p=[352, y0 + h - h * f / 2 + 23],
                s=T(en, 'positivi', 'positive'),
                size=15,
                c='force3',
                a='start',
                parte='f',
            ),
        ],
    )


def lente(a, b, y, r):
    d = (b - a) / 2
    f = math.acos(d / r)
    n = 14
    return [
        [round(a + r * math.cos(-f + 2 * f * k / n), 1), round(y + r * math.sin(-f + 2 * f * k / n), 1)]
        for k in range(n + 1)
    ] + [
        [round(b - r * math.cos(-f + 2 * f * k / n), 1), round(y - r * math.sin(-f + 2 * f * k / n), 1)]
        for k in range(1, n)
    ]


@fig
def venn(en):
    return dict(
        w=420,
        h=232,
        items=[
            dict(t='rect', vuoto=True, p=[16, 14, 388, 204], c='muted', r=10),
            dict(t='circle', vuoto=True, p=[162, 116, 78], c='force', parte='a'),
            dict(t='circle', vuoto=True, p=[258, 116, 78], c='force2', parte='b'),
            dict(t='poly', pts=lente(162, 258, 116, 78), close=True, fill=True, c='accent', parte='c'),
            dict(t='text', p=[124, 122], s='A', size=24, i=True, c='force', parte='a'),
            dict(t='text', p=[296, 122], s='B', size=24, i=True, c='force2', parte='b'),
            dict(t='text', p=[210, 33], s='A ∩ B', size=15.5, i=True, c='accent', parte='c'),
            dict(t='text', p=[380, 42], s='Ω', size=20, c='muted'),
        ],
    )


@fig
def porte(en):
    it = []
    o = (46, 132)
    Y = [44, 132, 220]
    N = T(en, ['auto dietro 1', 'auto dietro 2', 'auto dietro 3'], ['car behind 1', 'car behind 2', 'car behind 3'])
    for y, n in zip(Y, N):
        it += [
            dict(t='line', p=[*o, 150, y], c='force', w=2.4, parte='p'),
            dict(t='text', p=[206, y + 5], s=n, size=14.5, c='ax'),
        ]
    for y in (74, 132, 190):
        pass
    it += [dict(t='text', p=[92, y], s='1/3', size=14, c='force', parte='p') for y in (74, 124, 198)] + [
        dict(t='circle', p=[*o, 5], c='ax')
    ]
    rami = [
        (44, 16, '1/2', T(en, 'apre 2', 'opens 2'), 'muted', None),
        (44, 72, '1/2', T(en, 'apre 3', 'opens 3'), 'accent', 'm'),
        (132, 132, '1', T(en, 'apre 3', 'opens 3'), 'force3', 'v'),
        (220, 220, '1', T(en, 'apre 2', 'opens 2'), 'muted', None),
    ]
    for a, b, p, n, c, q in rami:
        k = {'parte': q} if q else {}
        it += [
            dict(t='line', p=[262, a, 352, b], c=c, w=2.6 if q else 1.8, **k),
            dict(t='text', p=[308, (a + b) / 2 - 7 if b <= a else (a + b) / 2 + 18], s=p, size=14, c=c, **k),
            dict(t='text', p=[362, b + 5], s=n, size=14.5, c=c, a='start', **k),
        ]
    return dict(w=440, h=242, items=it)


@fig
def voti(en):
    s = 58
    o = 170
    X = lambda v: round(o + v * s, 1)
    t = math.log(2 / 3)
    g = math.log(15)
    r = -math.log(10)
    it = [dict(t='line', p=[14, 196, 408, 196], c='muted', w=1.6)]
    for v in (-2, -1, 0, 1, 2, 3):
        it += [
            dict(t='line', p=[X(v), 191, X(v), 201], c='muted', w=1.6),
            dict(t='text', p=[X(v), 218], s=str(v).replace('-', '−'), size=13, c='muted'),
        ]
    it += [
        dict(t='line', p=[X(0), 24, X(0), 196], c='muted', w=1.4, dash=True),
        dict(t='arrow', p=[X(0), 52, X(t), 52], c='force', w=4, parte='t'),
        dict(t='text', p=[X(t) - 10, 57], s=T(en, 'partenza', 'start'), size=14.5, c='force', a='end', parte='t'),
        dict(t='arrow', p=[X(t), 100, X(t + g), 100], c='force3', w=4, parte='g'),
        dict(t='text', p=[X(t + g / 2) + 12, 89], s=T(en, '«gratis»', '“free”'), size=14.5, c='force3', parte='g'),
        dict(t='arrow', p=[X(t + g), 148, X(t + g + r) + 3, 148], c='force2', w=4, parte='r'),
        dict(
            t='text', p=[X(t + g / 2) + 22, 137], s=T(en, '«riunione»', '“meeting”'), size=14.5, c='force2', parte='r'
        ),
        dict(t='text', p=[52, 240], s=T(en, 'buoni', 'good'), size=14, c='muted'),
        dict(t='text', p=[364, 240], s=T(en, 'indesiderati', 'unwanted'), size=14, c='muted'),
    ]
    return dict(w=422, h=252, items=it)


@fig
def asta(en):
    o = 62
    s = 6.7
    X = lambda v: round(o + v * s, 1)
    y = 96
    it = [dict(t='rect', p=[o - 12, y - 4, s * 50 + 26, 8], c='body', r=4)]
    for v, w, h, c, q, l in (
        (0, 48, 44, 'force', 'z', '0,94'),
        (10, 22, 22, 'force2', 'd', '0,05'),
        (50, 13, 13, 'force3', 'c', '0,01'),
    ):
        l = T(en, l, l.replace(',', '.'))
        dentro = v == 0
        it += [
            dict(t='line', p=[X(v), y, X(v), y + 26], c=c, w=2, parte=q),
            dict(t='rect', vuoto=True, p=[X(v) - w / 2, y + 26, w, h], c=c, r=3, parte=q),
            dict(
                t='text',
                p=[X(v) if dentro else X(v) - w / 2 - 7 if v == 50 else X(v) + w / 2 + 7, y + 53 if dentro else y + 43],
                s=l,
                size=14,
                c=c,
                **({} if dentro else {'a': 'end' if v == 50 else 'start'}),
                parte=q,
            ),
            dict(
                t='text',
                p=[X(v) - 10 if dentro else X(v), y - 13],
                s=f'{v} €',
                size=15,
                c=c,
                **({'a': 'end'} if dentro else {}),
                parte=q,
            ),
        ]
    it += [
        dict(t='arrow', p=[X(1), 34, X(1), y - 6], c='accent', w=3, parte='m'),
        dict(
            t='text',
            p=[X(1) + 10, 36],
            s=T(en, 'equilibrio in 1', 'balance at 1'),
            size=14.5,
            c='accent',
            a='start',
            parte='m',
        ),
    ]
    return dict(w=430, h=182, items=it)


@fig
def prove(en):
    it = []
    S = T(en, 'sì', 'yes')
    N = 'no'
    R = [(1, 0, 0, 1, 0), (0, 1, 1, 0, 0), (0, 0, 1, 0, 1)]
    for r, seq in enumerate(R):
        for k, v in enumerate(seq):
            it += [
                dict(
                    t='rect',
                    vuoto=True,
                    p=[28 + k * 58, 24 + r * 50, 48, 36],
                    c='force' if v else 'force2',
                    r=7,
                    parte='s' if v else 'f',
                ),
                dict(
                    t='text',
                    p=[52 + k * 58, 47 + r * 50],
                    s=S if v else N,
                    size=15,
                    c='force' if v else 'force2',
                    parte='s' if v else 'f',
                ),
            ]
    it += [dict(t='text', p=[52 + k * 58, 196], s='…', size=20, c='muted') for k in range(5)]
    it += [
        dict(t='line', p=[330, 26, 330, 196], c='accent', w=2.4, parte='c'),
        dict(t='text', p=[342, 106], s=T(en, '10 sequenze', '10 sequences'), size=15, c='accent', a='start', parte='c'),
        dict(t='text', p=[342, 126], s=T(en, 'con due sì', 'with two yes'), size=15, c='accent', a='start', parte='c'),
    ]
    return dict(w=450, h=214, items=it)


@fig
def album(en):
    it = []
    V = [1, 1.2, 1.5, 2, 3, 6]
    x0 = 46
    y0 = 196
    s = 27
    for k, v in enumerate(V):
        x = x0 + k * 60
        q = 'a' if k == 0 else 'z' if k == 5 else 't'
        c = {'a': 'force', 'z': 'force3', 't': 'accent'}[q]
        it += [
            dict(t='rect', vuoto=True, p=[x, round(y0 - v * s, 1), 40, round(v * s, 1)], c=c, r=3, parte=q),
            dict(
                t='text',
                p=[x + 20, round(y0 - v * s - 8, 1)],
                s=T(en, str(v).replace('.', ','), str(v)),
                size=15,
                c=c,
                parte=q,
            ),
            dict(
                t='text',
                p=[x + 20, y0 + 19],
                s=f'{k + 1}ª' if not en else ['1st', '2nd', '3rd', '4th', '5th', '6th'][k],
                size=14,
                c='muted',
            ),
        ]
    it += [
        dict(t='line', p=[30, y0, 410, y0], c='ax', w=1.6),
        dict(
            t='text',
            p=[36, y0 + 41],
            s=T(en, 'pacchi in media per ogni figurina nuova', 'mean packets for each new sticker'),
            size=14,
            c='muted',
            a='start',
        ),
    ]
    return dict(w=430, h=248, items=it)


@fig
def bloom(en):
    acc = [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0]
    it = []
    x0 = 22
    w = 28
    y = 128
    for k, b in enumerate(acc):
        it += [
            dict(t='rect', vuoto=True, p=[x0 + k * w, y, w - 3, 30], c='force' if b else 'body', r=4),
            dict(t='text', p=[x0 + k * w + 12.5, y + 21], s=str(b), size=15, c='force' if b else 'muted'),
        ]

    def par(x, n, P, c, q):
        r = [dict(t='text', p=[x, 38], s=n, size=15, c=c, parte=q)]
        for p in P:
            r.append(dict(t='arrow', p=[x, 50, x0 + p * w + 12.5, y - 4], c=c, w=2.4, parte=q))
        return r

    it += par(110, T(en, 'parola vista', 'word seen'), (1, 4, 8), 'accent', 'k') + par(
        300, T(en, 'parola nuova', 'new word'), (6, 10, 12), 'force3', 'v'
    )
    it += [
        dict(
            t='text',
            p=[214, 186],
            s=T(en, 'un bit spento basta a dire «nuova»', 'one bit off is enough to say “new”'),
            size=14,
            c='muted',
        )
    ]
    return dict(w=430, h=202, items=it)


@fig
def triangolo(en):
    o = [48, 206]
    sx = 78
    sy = 330
    P = lambda x, y: [round(o[0] + x * sx, 1), round(o[1] - y * sy, 1)]
    return dict(
        w=440,
        h=250,
        items=[
            dict(
                t='axes',
                o=o,
                x=[350, 'x'],
                y=[190, 'f'],
                sx=sx,
                sy=sy,
                xt=[[1, '1'], [2, '2'], [3, '3'], [4, '4']],
                yt=[[0.25, '1/4'], [0.5, '1/2']],
            ),
            dict(
                t='poly', pts=[P(2, 0), P(2, 0.25), P(3, 0.375), P(3, 0)], close=True, fill=True, c='accent', parte='p'
            ),
            dict(t='line', p=P(0, 0) + P(4, 0.5), c='force', w=3.2, parte='f'),
            dict(t='line', p=P(4, 0.5) + P(4, 0), c='force', w=1.6, dash=True),
            dict(t='line', p=P(2, 0) + P(2, 0.25), c='force3', w=3, parte='a'),
            dict(t='line', p=P(3, 0) + P(3, 0.375), c='force3', w=3, parte='a'),
            dict(
                t='text', p=[P(3.12, 0)[0], P(2.5, 0.12)[1] + 5], s='5/16', size=16.5, c='accent', a='start', parte='p'
            ),
            dict(
                t='text',
                p=[P(2.9, 0.45)[0] - 34, P(2.9, 0.45)[1]],
                s='f(x) = x / 8',
                size=15.5,
                i=True,
                c='force',
                a='end',
                parte='f',
            ),
        ],
    )


@fig
def campana(en):
    s = 58
    h = 390
    f = lambda z: math.exp(-z * z / 2) / math.sqrt(2 * math.pi)
    X = lambda z: round(214 + z * s, 1)
    Y = lambda y: round(196 - y * h, 1)
    pts = [[X(z / 10), Y(f(z / 10))] for z in range(-32, 33)]
    Z = 1.6
    area = [[X(-3.2), 196]] + [p for p in pts if p[0] <= X(Z)] + [[X(Z), Y(f(Z))], [X(Z), 196]]
    return dict(
        w=430,
        h=256,
        items=[
            dict(t='poly', pts=area, close=True, fill=True, c='body'),
            dict(t='poly', pts=pts, c='ax', w=2.6),
            dict(t='line', p=[22, 196, 408, 196], c='muted', w=1.6),
            dict(t='line', p=[X(0), 196, X(0), Y(f(0))], c='force', w=2.4, dash=True, parte='m'),
            dict(t='text', p=[X(0), 216], s='μ', size=18, i=True, c='force', parte='m'),
            dict(t='arrow', p=[X(0), Y(f(1)), X(1), Y(f(1))], c='force2', w=3, parte='s'),
            dict(t='text', p=[X(0.5), Y(f(1)) - 9], s='σ', size=18, i=True, c='force2', parte='s'),
            dict(t='line', p=[X(Z), 196, X(Z), Y(f(Z))], c='force3', w=2.6, parte='z'),
            dict(t='text', p=[X(Z), 216], s='x', size=18, i=True, c='force3', parte='z'),
            dict(t='arrow', p=[X(0), 232, X(Z), 232], c='force3', w=3, parte='z'),
            dict(t='text', p=[X(Z / 2), 250], s='z · σ', size=16, i=True, c='force3', parte='z'),
        ],
    )


@fig
def inversa(en):
    o = [52, 206]
    sx = 44
    sy = 170
    P = lambda x, y: [round(o[0] + x * sx, 1), round(o[1] - y * sy, 1)]
    pts = [P(t / 5, 1 - math.exp(-t / 10)) for t in range(0, 41)]
    it = [
        dict(
            t='axes',
            o=o,
            x=[362, 'x'],
            y=[190, 'u'],
            sx=sx,
            sy=sy,
            xt=[[2, '2'], [4, '4'], [6, '6']],
            yt=[[0.5, T(en, '0,5', '0.5')], [1, '1']],
        ),
        dict(t='poly', pts=pts, c='ax', w=3),
    ]
    for k, u in enumerate((0.3, 0.5, 0.8)):
        x = -2 * math.log(1 - u)
        it += [
            dict(t='arrow', p=P(0, u) + [P(x, u)[0] - 2, P(x, u)[1]], c='force', w=2.4, parte='u'),
            dict(t='arrow', p=P(x, u) + [P(x, 0)[0], P(x, 0)[1] - 2], c='force3', w=2.4, parte='x'),
        ]
    it += [
        dict(
            t='text',
            p=[P(4.6, 0.62)[0], P(4.6, 0.62)[1]],
            s=T(en, 'media 2', 'mean 2'),
            size=15,
            c='accent',
            a='start',
            parte='m',
        )
    ]
    return dict(w=440, h=250, items=it)


@fig
def intervalli(en):
    it = []
    x0 = 26
    L = 380

    def riga(y, tagli, c, q, nome):
        r = [
            dict(t='text', p=[x0, y - 20], s=nome, size=14.5, c=c, a='start', parte=q),
            dict(t='line', p=[x0, y, x0 + L, y], c=c, w=2.4, parte=q),
        ]
        for t in tagli:
            r.append(dict(t='line', p=[round(x0 + L * t, 1), y - 9, round(x0 + L * t, 1), y + 9], c=c, w=2.4, parte=q))
        return r

    it += riga(50, [0, 0.2, 0.4, 0.6, 0.8, 1], 'force', 'm', T(en, 'puntuali', 'punctual')) + riga(
        128, [0, 0.05, 0.13, 0.62, 0.7, 1], 'force3', 'v', T(en, 'a caso, stessa media', 'random, same mean')
    )
    it += [
        dict(t='arrow', p=[round(x0 + L * 0.38, 1), 178, round(x0 + L * 0.38, 1), 136], c='accent', w=3),
        dict(
            t='text',
            p=[round(x0 + L * 0.38, 1), 197],
            s=T(en, 'chi arriva a caso cade qui', 'a random arrival falls here'),
            size=14.5,
            c='accent',
        ),
    ]
    return dict(w=432, h=212, items=it)


@fig
def pioggia(en):
    it = []
    x0 = 118
    y0 = 48
    w = 66
    h = 42
    V = [['0,50', '0,15', '0,05', '0,70'], ['0,05', '0,10', '0,15', '0,30'], ['0,55', '0,25', '0,20', '1']]
    f = lambda s: s if not en else s.replace(',', '.')
    for j, t in enumerate((T(en, '0 min', '0 min'), '10 min', '20 min')):
        it.append(dict(t='text', p=[x0 + j * w + w / 2, y0 - 12], s=t, size=14, c='muted'))
    it.append(dict(t='text', p=[x0 + 3 * w + 14 + w / 2, y0 - 12], s=T(en, 'totale', 'total'), size=14, c='muted'))
    for i, t in enumerate((T(en, 'asciutto', 'dry'), T(en, 'pioggia', 'rain'), T(en, 'totale', 'total'))):
        it.append(
            dict(t='text', p=[x0 - 12, y0 + i * h + (12 if i == 2 else 0) + 27], s=t, size=14, c='muted', a='end')
        )
    for i in range(3):
        for j in range(4):
            k = (
                {'parte': 'c'}
                if (i, j) == (1, 2)
                else {'parte': 'r'}
                if (i, j) == (1, 3)
                else {'parte': 'm'}
                if (i, j) == (2, 2)
                else {}
            )
            c = {'c': 'accent', 'r': 'force', 'm': 'force3'}.get(
                k.get('parte'), 'muted' if i == 2 or j == 3 else 'body'
            )
            x = x0 + j * w + (14 if j == 3 else 0)
            y = y0 + i * h + (12 if i == 2 else 0)
            it += [
                dict(t='rect', vuoto=True, p=[x + 2, y + 2, w - 4, h - 4], c=c, r=5, **k),
                dict(t='text', p=[x + w / 2, y + 27], s=f(V[i][j]), size=15.5, c=c if k else 'ax', **k),
            ]
    return dict(w=420, h=204, items=it)


@fig
def quadranti(en):
    import random

    r = random.Random(3)
    o = (206, 126)
    it = [
        dict(t='text', p=[334, 48], s='+', size=30, c='accent', parte='p'),
        dict(t='text', p=[78, 222], s='+', size=30, c='accent', parte='p'),
        dict(t='text', p=[78, 48], s='−', size=30, c='force4', parte='n'),
        dict(t='text', p=[334, 222], s='−', size=30, c='force4', parte='n'),
        dict(t='line', p=[28, o[1], 388, o[1]], c='muted', w=1.6, dash=True),
        dict(t='line', p=[o[0], 14, o[0], 236], c='muted', w=1.6, dash=True),
    ]
    for _ in range(46):
        a, b = r.gauss(0, 1), r.gauss(0, 1)
        x = o[0] + a * 52
        y = o[1] - (0.75 * a + 0.66 * b) * 36
        if 30 < x < 384 and 16 < y < 234:
            it.append(
                dict(
                    t='circle',
                    p=[round(x, 1), round(y, 1), 3.6],
                    c='accent' if (x - o[0]) * (o[1] - y) > 0 else 'force4',
                    parte='p' if (x - o[0]) * (o[1] - y) > 0 else 'n',
                )
            )
    P = (o[0] + 96, o[1] - 66)
    it += [
        dict(t='circle', p=[*P, 6.5], c='ax'),
        dict(t='arrow', p=[o[0], P[1], P[0] - 8, P[1]], c='force', w=3.2, parte='x'),
        dict(t='arrow', p=[P[0], o[1], P[0], P[1] + 8], c='force2', w=3.2, parte='y'),
        dict(t='text', p=[o[0] + 8, 234], s=T(en, 'medie', 'means'), size=13.5, c='muted', a='start'),
    ]
    return dict(w=412, h=248, items=it)


@fig
def tappe(en):
    import random

    r = random.Random(5)
    it = []
    y0 = 210
    K = [(82, 25, 0.375), (206, 40, 0.6), (330, 55, 0.825)]
    it += [dict(t='line', p=[24, y0, 400, y0], c='ax', w=1.6)]
    for x, n, m in K:
        c = y0 - m * 200
        for _ in range(17):
            it.append(
                dict(
                    t='circle',
                    p=[round(x + r.uniform(-20, 20), 1), round(min(y0 - 6, max(12, c + r.gauss(0, 21))), 1), 3.4],
                    c='force2',
                    parte='d',
                )
            )
        it += [
            dict(t='line', p=[x - 34, c, x + 34, c], c='force', w=3.4, parte='f'),
            dict(t='text', p=[x, y0 + 20], s=f'{n} ' + T(en, 'clienti', 'customers'), size=14.5, c='muted'),
        ]
    it += [
        dict(t='line', p=[116, y0 - 75, 172, y0 - 120], c='force', w=1.8, dash=True, parte='f'),
        dict(t='line', p=[240, y0 - 120, 296, y0 - 165], c='force', w=1.8, dash=True, parte='f'),
        dict(t='text', p=[30, 24], s=T(en, 'incasso', 'takings'), size=14.5, c='muted', a='start'),
    ]
    return dict(w=424, h=242, items=it)


@fig
def simpson(en):
    it = []
    y0 = 196
    X = [
        (70, 0.931, 0.867, 87, 270, T(en, 'piccoli', 'small'), 'p'),
        (200, 0.730, 0.688, 263, 80, T(en, 'grandi', 'large'), 'g'),
        (334, 0.78, 0.826, 350, 350, T(en, 'totale', 'total'), None),
    ]
    it.append(dict(t='line', p=[20, y0, 424, y0], c='ax', w=1.6))
    s = 165
    for x, a, b, na, nb, n, q in X:
        k = {'parte': q} if q else {}
        for d, v, m, c in ((-27, a, na, 'force'), (27, b, nb, 'force2')):
            w = 14 + 34 * m / 350
            it += [
                dict(
                    t='rect',
                    vuoto=True,
                    p=[round(x + d - w / 2, 1), round(y0 - v * s, 1), round(w, 1), round(v * s, 1)],
                    c=c,
                    r=3,
                    **(k if d < 0 else {}),
                ),
                dict(
                    t='text',
                    p=[x + d, round(y0 - v * s - 8, 1)],
                    s=f'{round(v * 100)}%',
                    size=14,
                    c=c,
                    **(k if d < 0 else {}),
                ),
                dict(t='text', p=[x + d, y0 - 8], s='A' if d < 0 else 'B', size=14, c=c),
            ]
        it.append(dict(t='text', p=[x, y0 + 20], s=n, size=14.5, c='muted'))
    it.append(
        dict(
            t='text',
            p=[222, y0 + 42],
            s=T(en, 'la larghezza è il numero di pazienti', 'the width is the number of patients'),
            size=13.5,
            c='muted',
        )
    )
    return dict(w=440, h=248, items=it)


@fig
def sondaggio(en):
    X = lambda v: round(206 + (v - 0.5) * 2300, 1)
    y = 176
    s = 0.0158
    f = lambda v: math.exp(-(((v - 0.5) / s) ** 2) / 2)
    it = []
    pts = [[X(0.5 + k * s / 10), round(y - 128 * f(0.5 + k * s / 10), 1)] for k in range(-40, 41)]
    mid = [p for p in pts if X(0.5 - 2 * s) - 0.5 <= p[0] <= X(0.5 + 2 * s) + 0.5]
    it += [
        dict(t='poly', pts=[[mid[0][0], y]] + mid + [[mid[-1][0], y]], close=True, fill=True, c='body'),
        dict(t='poly', pts=pts, c='ax', w=2.6),
        dict(t='line', p=[40, y, 372, y], c='muted', w=1.6),
    ]
    for v in (0.46, 0.48, 0.5, 0.52, 0.54):
        it += [
            dict(t='line', p=[X(v), y, X(v), y + 6], c='muted', w=1.6),
            dict(t='text', p=[X(v), y + 22], s=f'{round(v * 100)}%', size=13.5, c='muted'),
        ]
    it += [
        dict(t='arrow', p=[206, 212, X(0.5 + 2 * s), 212], c='force', w=3, parte='d'),
        dict(t='arrow', p=[206, 212, X(0.5 - 2 * s), 212], c='force', w=3, parte='d'),
        dict(
            t='text',
            p=[206, 234],
            s=T(en, 'due deviazioni per parte: 3,2 punti', 'two standard deviations each side: 3.2 points'),
            size=14,
            c='force',
            parte='d',
        ),
        dict(t='text', p=[X(0.5 + s) + 10, y - 92], s='n = 1000', size=15, c='force3', a='start', parte='n'),
    ]
    return dict(w=412, h=246, items=it)


@fig
def ingrandire(en):
    it = []
    f = lambda z: math.exp(-z * z / 2)
    C = [(1, 46, 30, 'n = 10'), (2, 23, 60, 'n = 40'), (3, 11.5, 120, 'n = 160')]
    for k, (q, w, h, n) in enumerate(C):
        cx = 72 + k * 128
        y = 150
        it += [
            dict(t='line', p=[cx - 58, y, cx + 58, y], c='muted', w=1.4),
            dict(
                t='poly',
                pts=[[round(cx + z / 8 * w / 1.0 * 0.42, 1), round(y - h * f(z / 8), 1)] for z in range(-24, 25)],
                c='force',
                w=2.4,
                parte='d',
            ),
            dict(t='text', p=[cx, y + 20], s=n, size=14, c='muted'),
        ]
        y = 258
        it += [
            dict(t='line', p=[cx - 58, y, cx + 58, y], c='muted', w=1.4),
            dict(
                t='poly',
                pts=[[round(cx + z / 8 * 18, 1), round(y - 52 * f(z / 8), 1)] for z in range(-24, 25)],
                c='accent',
                w=2.4,
                parte='z',
            ),
        ]
        it.append(dict(t='arrow', p=[cx, 176, cx, 198], c='force3', w=2.6, parte='s'))
    it += [
        dict(
            t='text',
            p=[14, 18],
            s=T(en, 'l’errore della media', 'the error of the mean'),
            size=14,
            c='force',
            a='start',
            parte='d',
        ),
        dict(
            t='text',
            p=[14, 280],
            s=T(en, 'lo stesso errore, ingrandito di √n', 'the same error, magnified by √n'),
            size=14,
            c='accent',
            a='start',
            parte='z',
        ),
    ]
    return dict(w=400, h=290, items=it)


@fig
def reti(en):
    import random

    random.Random(12)
    it = [dict(t='line', p=[212, 16, 212, 196], c='force3', w=2.4, dash=True)]
    y = 26
    D = [-14, 9, 22, -5, -31, 12, 3, 58, -20, 17, -9, 26, -2, -24]
    for k, d in enumerate(D):
        x = 212 + d
        ok = abs(d) < 44
        yy = y + k * 12.2
        it += [
            dict(
                t='line',
                p=[x - 44, round(yy, 1), x + 44, round(yy, 1)],
                c='force' if ok else 'force4',
                w=2.4,
                parte='e',
            ),
            dict(t='circle', p=[x, round(yy, 1), 3.4], c='force' if ok else 'force4', parte='s'),
        ]
    it += [
        dict(t='text', p=[212, 214], s=T(en, 'valore vero', 'true value'), size=14.5, c='force3'),
        dict(t='text', p=[330, 115], s=T(en, 'mancato', 'missed'), size=14.5, c='force4', a='start', parte='z'),
    ]
    return dict(w=412, h=226, items=it)


@fig
def montecarlo(en):
    import random

    r = random.Random(8)
    x0 = 34
    y0 = 214
    s = 190
    it = [dict(t='rect', vuoto=True, p=[x0, y0 - s, s, s], c='muted', r=1)]
    d = 0
    N = 90
    it.append(
        dict(
            t='poly',
            pts=[
                [round(x0 + s * math.cos(a * math.pi / 40), 1), round(y0 - s * math.sin(a * math.pi / 40), 1)]
                for a in range(21)
            ],
            c='ax',
            w=2.4,
        )
    )
    for _ in range(N):
        a, b = r.random(), r.random()
        k = a * a + b * b <= 1
        d += k
        it.append(
            dict(
                t='circle',
                p=[round(x0 + a * s, 1), round(y0 - b * s, 1), 3.2],
                c='force' if k else 'force2',
                parte='d' if k else 'n',
            )
        )
    p = f'{4 * d / N:.2f}'
    it += [
        dict(t='text', p=[250, 84], s=T(en, f'{d} dentro', f'{d} inside'), size=16, c='force', a='start', parte='d'),
        dict(
            t='text', p=[250, 110], s=T(en, f'{N} in tutto', f'{N} in all'), size=16, c='force2', a='start', parte='n'
        ),
        dict(
            t='text',
            p=[250, 142],
            s=f'4 · {d} / {N} ≈ ' + (p if en else p.replace('.', ',')),
            size=16,
            c='accent',
            a='start',
            parte='q',
        ),
    ]
    return dict(w=420, h=232, items=it)


@fig
def sorpresa(en):
    x0 = 44
    y = 222
    W = 310
    s = 58
    it = [dict(t='line', p=[x0 - 6, y, x0 + W + 10, y], c='muted', w=1.6)]
    x = x0
    for k, (p, l) in enumerate([(0.5, '½'), (0.25, '¼'), (0.125, '⅛'), (0.125, '⅛')]):
        w = p * W
        h = [1, 2, 3, 3][k] * s
        it.append(
            dict(
                t='rect',
                p=[round(x, 1), y - h, round(w, 1), h],
                c=['force', 'force2', 'force3', 'accent'][k],
                r=2,
                parte='t',
            )
        )
        it += [
            dict(t='line', p=[round(x, 1), y + 8, round(x + w - 3, 1), y + 8], c='force', w=4, parte='p'),
            dict(t='text', p=[round(x + w / 2, 1), y + 30], s=l, size=18, c='force', parte='p'),
            dict(
                t='text',
                p=[round(x + w / 2, 1), y - h - 8],
                s=str(h // s) + (T(en, ' bit', ' bit' if h == s else ' bits') if k < 2 else ''),
                size=16,
                c='force2',
                parte='s',
            ),
        ]
        x += w
    return dict(w=400, h=264, items=it)


@fig
def sovrapposte(en):
    k = 150
    x0 = 46
    hx, hy, hp = 0.881, 1.439, 2.085
    X = lambda v: round(x0 + v * k, 1)
    it = []

    def b(y, a, z, c, p, t, **u):
        it.extend(
            [
                dict(t='rect', p=[X(a), y, round((z - a) * k, 1), 38], c=c, r=4, parte=p),
                dict(
                    t='text',
                    p=[X(0) if p == 'x' else X((a + z) / 2), y - 9],
                    s=t,
                    size=16,
                    c=c,
                    parte=p,
                    **({'a': 'start'} if p == 'x' else {}),
                ),
            ]
        )

    b(34, 0, hx, 'force', 'x', 'H(X) = ' + T(en, '0,881', '0.881'))
    b(100, hp - hy, hp, 'force2', 'y', 'H(Y) = ' + T(en, '1,439', '1.439'))
    b(208, 0, hp, 'force3', 'c', 'H(X, Y) = ' + T(en, '2,085', '2.085'))
    a, z = X(hp - hy), X(hx)
    it += [
        dict(t='line', p=[a, 30, a, 150], c='accent', w=1.8, dash=True),
        dict(t='line', p=[z, 30, z, 150], c='accent', w=1.8, dash=True),
        dict(t='text', p=[round((a + z) / 2, 1), 170], s='I(X; Y) = ' + T(en, '0,235', '0.235'), size=16, c='accent'),
    ]
    return dict(w=404, h=262, items=it)


@fig
def codice(en):
    N = {
        '': (200, 28),
        '0': (92, 88),
        '1': (290, 88),
        '10': (220, 148),
        '11': (344, 148),
        '110': (302, 208),
        '111': (384, 208),
    }
    F = {'0': ('A', 'force', 'a'), '10': ('B', 'force2', 'b'), '110': ('C', 'force3', 'c'), '111': ('D', 'accent', 'd')}
    it = []
    for c, (x, y) in N.items():
        if c:
            u = N[c[:-1]]
            f = F.get(c)
            it += [
                dict(t='line', p=[*u, x, y], c=f[1] if f else 'muted', w=2.6, **({'parte': f[2]} if f else {})),
                dict(
                    t='text',
                    p=[(u[0] + x) / 2 + (-14 if c[-1] == '0' else 14), (u[1] + y) / 2 + 3],
                    s=c[-1],
                    size=16,
                    c='muted',
                ),
            ]
    for c, (x, y) in N.items():
        f = F.get(c)
        if f:
            it += [
                dict(t='circle', p=[x, y, 15], c=f[1], vuoto=True, parte=f[2]),
                dict(t='text', p=[x, y + 6], s=f[0], size=16, c=f[1], parte=f[2]),
                dict(t='text', p=[x, y + 34], s=c, size=15, c=f[1], parte=f[2]),
            ]
        else:
            it.append(dict(t='circle', p=[x, y, 5], c='muted'))
    return dict(w=420, h=252, items=it)


@fig
def canale(en):
    A = (70, 56)
    B = (70, 176)
    C = (330, 56)
    D = (330, 176)
    it = [
        dict(t='arrow', p=[A[0] + 22, A[1], C[0] - 24, C[1]], c='force3', parte='u'),
        dict(t='arrow', p=[B[0] + 22, B[1], D[0] - 24, D[1]], c='force3', parte='u'),
        dict(t='arrow', p=[A[0] + 20, A[1] + 10, D[0] - 22, D[1] - 12], c='force4', w=2.4, parte='r'),
        dict(t='arrow', p=[B[0] + 20, B[1] - 10, C[0] - 22, C[1] + 12], c='force4', w=2.4, parte='r'),
        dict(t='text', p=[200, 44], s='1 − p', size=17, c='force3', parte='u'),
        dict(t='text', p=[200, 200], s='1 − p', size=17, c='force3', parte='u'),
        dict(t='text', p=[160, 86], s='p', size=18, i=True, c='force4', parte='r'),
        dict(t='text', p=[160, 158], s='p', size=18, i=True, c='force4', parte='r'),
    ]
    for (x, y), s in ((A, '0'), (B, '1'), (C, '0'), (D, '1')):
        it += [dict(t='circle', p=[x, y, 18], c='ax', vuoto=True), dict(t='text', p=[x, y + 7], s=s, size=19, c='ax')]
    it += [
        dict(t='text', p=[70, 226], s=T(en, 'spedito', 'sent'), size=14.5, c='muted'),
        dict(t='text', p=[330, 226], s=T(en, 'ricevuto', 'received'), size=14.5, c='muted'),
    ]
    return dict(w=400, h=240, items=it)
