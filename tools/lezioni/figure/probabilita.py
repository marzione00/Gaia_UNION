"""Le figure della probabilità e dell'informazione (3.6.0)."""

import math

from .base import T, fig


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
