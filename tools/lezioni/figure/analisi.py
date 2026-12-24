"""Le figure dell'analisi (3.7.0)."""

import math

from .base import Piano, T, cerchio, fig


@fig
def incastrati(en):
    it = []
    R = 2**0.5
    L = [(1, 2, 'force', 'u', 1), (1.4, 1.5, 'force2', 'd', 1), (1.41, 1.42, 'force3', 'c', 2)]
    for k, (a, b, c, p, n) in enumerate(L):
        y = 44 + k * 74
        x0, x1 = 46, 374
        X = lambda v: round(x0 + (v - a) / (b - a) * (x1 - x0), 1)
        f = lambda v: f'{v:.{n if k else 0}f}' if en else f'{v:.{n if k else 0}f}'.replace('.', ',')
        it += [dict(t='line', p=[x0, y, x1, y], c=c, w=3.4, parte=p)]
        for j in range(11):
            it.append(
                dict(
                    t='line',
                    p=[
                        round(x0 + (x1 - x0) * j / 10, 1),
                        y - (9 if j in (0, 10) else 5),
                        round(x0 + (x1 - x0) * j / 10, 1),
                        y + (9 if j in (0, 10) else 5),
                    ],
                    c=c,
                    w=1.8,
                    parte=p,
                )
            )
        it += [
            dict(t='text', p=[x0, y - 16], s=f(a), size=15, c=c, parte=p),
            dict(t='text', p=[x1, y - 16], s=f(b), size=15, c=c, parte=p),
            dict(t='circle', p=[X(R), y, 5], c='force4'),
        ]
        if k < 2:
            u, v = L[k + 1][:2]
            it += [
                dict(
                    t='line', p=[X(w), y + 11, round(X(w) + (z - X(w)) * 0.56, 1), y + 38], c='muted', w=1.4, dash=True
                )
                for w, z in ((u, x0), (v, x1))
            ]
    return dict(w=420, h=212, items=it + [dict(t='text', p=[180, 18], s='√2', size=17, c='force4')])


@fig
def soffitto(en):
    y = lambda v: round(214 - v * 176, 1)
    it = [
        dict(t='line', p=[30, y(0), 392, y(0)], c='muted', w=1.4),
        dict(t='line', p=[30, y(1), 392, y(1)], c='force', w=3, parte='m'),
        dict(t='text', p=[44, y(1) - 9], s='s', size=18, i=True, c='force', parte='m'),
        dict(t='line', p=[30, y(0.8), 392, y(0.8)], c='force2', w=2.2, dash=True, parte='e'),
        dict(t='text', p=[34, y(0.8) - 7], s='s − ε', size=16, i=True, c='force2', a='start', parte='e'),
    ]
    for n in range(1, 13):
        v = n / (n + 1)
        it.append(
            dict(
                t='circle',
                p=[80 + n * 24, y(v), 4.6],
                c='force3' if v > 0.8 else 'ax',
                **({'parte': 'e'} if v > 0.8 else {'parte': 'm'}),
            )
        )
    return dict(w=412, h=232, items=it)


@fig
def radicicubiche(en):
    o = (206, 128)
    s = 48
    P = lambda r, a: [round(o[0] + r * s * math.cos(a), 1), round(o[1] - r * s * math.sin(a), 1)]
    it = [
        dict(t='line', p=[70, o[1], 342, o[1]], c='muted', w=1.4),
        dict(t='line', p=[o[0], 14, o[0], 242], c='muted', w=1.4),
        dict(t='poly', pts=[P(2, k * math.pi / 36) for k in range(73)], c='force', w=1.8, dash=True, parte='r'),
    ]
    A = [math.pi / 3, math.pi, 5 * math.pi / 3]
    it.append(dict(t='poly', pts=[P(2, a) for a in A], close=True, c='muted', w=1.4))
    for a in A:
        it.append(dict(t='arrow', p=[*o, *P(1.93, a)], c='force', w=3, parte='r'))
    it += [
        dict(t='poly', pts=[P(0.62, k * math.pi / 36) for k in range(13)], c='force2', w=2.6, parte='a'),
        dict(t='text', p=[o[0] + 44, o[1] - 14], s='π/3', size=15, c='force2', a='start', parte='a'),
        dict(t='poly', pts=[P(0.9, math.pi / 3 + k * math.pi / 36) for k in range(25)], c='force3', w=2.6, parte='g'),
        dict(t='text', p=[o[0] - 34, o[1] - 50], s='2π/3', size=15, c='force3', a='end', parte='g'),
        dict(t='text', p=[P(2, A[0])[0] + 12, P(2, A[0])[1] - 2], s='1 + i√3', size=16, c='ax', a='start'),
        dict(t='text', p=[P(2, A[1])[0] - 14, o[1] - 10], s='−2', size=16, c='ax', a='end'),
        dict(t='text', p=[P(2, A[2])[0] + 12, P(2, A[2])[1] + 10], s='1 − i√3', size=16, c='ax', a='start'),
    ]
    return dict(w=412, h=252, items=it)


@fig
def fasori(en):
    o = (50, 192)
    s = 42
    a = (3, 0)
    b = (2, 2 * math.sqrt(3))
    P = lambda x, y: [round(o[0] + x * s, 1), round(o[1] - y * s, 1)]
    c = (5, b[1])
    it = [
        dict(t='line', p=[24, o[1], 340, o[1]], c='muted', w=1.4),
        dict(t='arrow', p=[*o, *P(*a)], c='force', w=3.4, parte='a'),
        dict(t='arrow', p=[*P(*a), *P(*c)], c='force2', w=3.4, parte='b'),
        dict(t='arrow', p=[*o, *P(*c)], c='force3', w=3.8, parte='c'),
    ]
    it += [
        dict(
            t='poly',
            pts=[
                [
                    round(P(*a)[0] + 30 * math.cos(k * math.pi / 36), 1),
                    round(P(*a)[1] - 30 * math.sin(k * math.pi / 36), 1),
                ]
                for k in range(13)
            ],
            c='force2',
            w=2,
            parte='b',
        ),
        dict(t='text', p=[P(*a)[0] + 38, o[1] - 12], s='60°', size=15, c='force2', a='start', parte='b'),
        dict(t='text', p=[P(1.5, 0)[0], o[1] + 22], s='3', size=18, c='force', parte='a'),
        dict(
            t='text',
            p=[P(4, b[1] / 2)[0] + 14, P(4, b[1] / 2)[1] + 4],
            s='4',
            size=18,
            c='force2',
            a='start',
            parte='b',
        ),
        dict(
            t='text',
            p=[P(2.5, b[1] / 2)[0] - 12, P(2.5, b[1] / 2)[1] - 10],
            s=T(en, '6,08', '6.08'),
            size=18,
            c='force3',
            a='end',
            parte='c',
        ),
    ]
    return dict(w=380, h=222, items=it)


@fig
def meta(en):
    x, y, w, h = 106, 16, 200, 200
    it = [dict(t='rect', vuoto=True, p=[x, y, w, h], c='accent', r=1, parte='t')]
    col = ['force', 'force2', 'force3', 'force4', 'ax', 'muted']
    P = ['a', 'b', 'c']
    N = ['½', '¼', '⅛', '1/16']
    X, Y, W, H = x, y, w, h
    for k in range(7):
        r = [X, Y, W / 2, H] if k % 2 == 0 else [X, Y, W, H / 2]
        it.append(
            dict(
                t='rect',
                p=[round(v, 2) for v in r],
                c=col[k] if k < 6 else 'body',
                r=1,
                vuoto=True,
                **({'parte': P[k]} if k < 3 else {}),
            )
        )
        if k < 4:
            it.append(
                dict(
                    t='text',
                    p=[round(r[0] + r[2] / 2, 1), round(r[1] + r[3] / 2 + 6, 1)],
                    s=N[k],
                    size=[30, 26, 21, 13][k],
                    c=col[k],
                    **({'parte': P[k]} if k < 3 else {}),
                )
            )
        if k % 2 == 0:
            X += W / 2
            W /= 2
        else:
            Y += H / 2
            H /= 2
    return dict(w=412, h=232, items=it)


@fig
def fascia(en):
    L = 112
    e = 26
    x0 = 44
    it = [
        dict(t='poly', pts=[[x0, L - e], [392, L - e], [392, L + e], [x0, L + e]], close=True, fill=True, c='body'),
        dict(t='line', p=[x0, L, 392, L], c='force3', w=2, dash=True, parte='l'),
        dict(t='line', p=[x0, L - e, 392, L - e], c='force2', w=1.8, parte='e'),
        dict(t='line', p=[x0, L + e, 392, L + e], c='force2', w=1.8, parte='e'),
        dict(t='line', p=[x0, 204, 392, 204], c='muted', w=1.4),
    ]
    A = [lambda n: 92 * math.exp(-n / 5.2) * math.cos(n * 1.25 + 0.3)][0]
    N = max(n for n in range(1, 17) if abs(A(n)) >= e) + 1
    xN = x0 + N * 20
    for n in range(1, 17):
        it.append(
            dict(
                t='circle',
                p=[x0 + n * 20, round(L - A(n), 1), 4.8],
                c='force' if n >= N else 'force4',
                **({'parte': 'a'}),
            )
        )
    it += [
        dict(t='line', p=[xN, 14, xN, 204], c='accent', w=2.2, dash=True, parte='n'),
        dict(t='text', p=[xN, 224], s='N', size=18, i=True, c='accent', parte='n'),
        dict(t='text', p=[34, L + 6], s='L', size=18, i=True, c='force3', a='end', parte='l'),
        dict(t='arrow', p=[384, L, 384, L - e + 1], c='force2', w=2, parte='e'),
        dict(t='text', p=[374, L - 7], s='ε', size=17, i=True, c='force2', a='end', parte='e'),
    ]
    return dict(w=412, h=234, items=it)


@fig
def resto(en):
    y = 176
    x = 40
    l = 34
    it = [dict(t='line', p=[28, y, 398, y], c='muted', w=1.4)]
    a = [132, 76, 44]
    for k, h in enumerate(a):
        it += [dict(t='rect', p=[x + k * l, y - h, l - 6, h], c='ax', r=2, vuoto=True)]
    h = 44 * 0.56
    it.append(dict(t='line', p=[x + 3 * l - 3, 22, x + 3 * l - 3, y + 8], c='muted', w=1.6, dash=True))
    H = h
    for k in range(3, 10):
        it += [
            dict(t='rect', p=[x + k * l, round(y - H, 1), l - 6, round(H, 1)], c='force3', r=2, vuoto=True, parte='g')
        ]
        r = H * (0.86 ** (k - 3))
        it.append(
            dict(
                t='rect',
                p=[x + k * l, round(y - r, 1), l - 6, round(r, 1)],
                c='force' if k > 3 else 'force2',
                r=2,
                parte='r' if k > 3 else 'a',
            )
        )
        H *= 0.8
    it += [
        dict(t='text', p=[x + 1.5 * l - 3, 206], s=T(en, 'sommati', 'added'), size=14.5, c='ax'),
        dict(t='text', p=[x + 3.5 * l - 3, 206], s='aₙ₊₁', size=15, c='force2', parte='a'),
        dict(t='text', p=[x + 7 * l + 8, 206], s=T(en, 'il resto', 'the remainder'), size=14.5, c='force', parte='r'),
        dict(
            t='text',
            p=[x + 4 * l, 118],
            s=T(en, 'il tetto geometrico', 'the geometric ceiling'),
            size=14.5,
            c='force3',
            a='start',
            parte='g',
        ),
    ]
    return dict(w=412, h=218, items=it)


@fig
def ragnatela(en):
    o = (48, 218)
    s = 188
    P = lambda x, y: [round(o[0] + (x - 0.0) * s * 1.0, 1), round(o[1] - y * s, 1)]
    f = lambda x: math.cos(x)
    it = [
        dict(t='line', p=[*P(0, 0), *P(1.12, 0)], c='muted', w=1.4),
        dict(t='line', p=[*P(0, 0), *P(0, 1.04)], c='muted', w=1.4),
        dict(t='line', p=[*P(0, 0), *P(1.02, 1.02)], c='ax', w=2),
        dict(t='poly', pts=[P(k / 40 * 1.1, f(k / 40 * 1.1)) for k in range(41)], c='force3', w=2.6),
    ]
    x = 1.0
    L = [P(1, 0)]
    for k in range(6):
        y = f(x)
        L += [P(x, y), P(y, y)]
        x = y
    it += [
        dict(t='poly', pts=L, c='force', w=2),
        dict(t='circle', p=[*P(0.739085, 0.739085), 5], c='accent'),
        dict(t='line', p=[*P(0.739085, 0.739085), *P(0.739085, 0)], c='accent', w=1.8, dash=True, parte='m'),
        dict(t='text', p=[P(0.739, 0)[0], o[1] + 20], s='c', size=18, i=True, c='accent', parte='m'),
        dict(t='text', p=[P(1, 0)[0] + 4, o[1] + 20], s='x₀', size=16, i=True, c='force', parte='p'),
        dict(t='text', p=[P(0, 1)[0] + 12, P(0, 1)[1] - 6], s='y = f(x)', size=15, i=True, c='force3', a='start'),
        dict(t='text', p=[P(1.02, 1.02)[0] + 8, P(1.02, 1.02)[1] + 8], s='y = x', size=15, i=True, c='ax', a='start'),
        dict(t='arrow', p=[*P(0.5403, 0.06), *P(0.8576, 0.06)], c='force2', w=2.6, parte='p'),
        dict(
            t='text',
            p=[P(0.5403, 0.06)[0] - 6, P(0, 0.06)[1] + 5],
            s=T(en, 'un passo', 'one step'),
            size=14,
            c='force2',
            a='end',
            parte='p',
        ),
    ]
    return dict(w=330, h=250, items=it)


@fig
def rotture(en):
    it = []
    Y = 150

    def assi(x0):
        it.extend(
            [
                dict(t='line', p=[x0, Y, x0 + 118, Y], c='muted', w=1.4),
                dict(t='line', p=[x0 + 59, Y - 4, x0 + 59, Y + 5], c='muted', w=1.6),
                dict(t='text', p=[x0 + 59, Y + 21], s='1', size=14.5, c='muted'),
            ]
        )

    for k in range(3):
        assi(12 + k * 134)
    x0 = 12
    it += [
        dict(
            t='poly',
            pts=[[x0 + 4 + i * 5.5, round(120 - i * 3 - 10 * __import__('math').sin(i / 3.2), 1)] for i in range(21)],
            c='force',
            w=2.8,
            parte='a',
        ),
        dict(
            t='circle',
            p=[x0 + 59, round(120 - 30 - 10 * __import__('math').sin(10 / 3.2), 1), 5],
            c='force',
            vuoto=True,
            parte='a',
        ),
        dict(t='circle', p=[x0 + 59, 44, 5], c='force', parte='a'),
    ]
    x0 = 146
    it += [
        dict(t='poly', pts=[[x0 + 4, 118], [x0 + 30, 112], [x0 + 56, 100]], c='force2', w=2.8, parte='b'),
        dict(t='poly', pts=[[x0 + 62, 52], [x0 + 88, 46], [x0 + 114, 34]], c='force2', w=2.8, parte='b'),
        dict(t='circle', p=[x0 + 59, 99, 5], c='force2', vuoto=True, parte='b'),
        dict(t='circle', p=[x0 + 59, 53, 5], c='force2', parte='b'),
    ]
    x0 = 280
    for s in (-1, 1):
        it.append(
            dict(
                t='poly',
                pts=[
                    [round(x0 + 59 + s * d, 1), round(Y - 10 - 2300 / (d * d) * 5.0 / 5, 1)]
                    for d in (4.3, 4.7, 5.2, 5.8, 6.6, 7.6, 9, 11, 14, 18, 24, 32, 42, 54)
                ],
                c='force3',
                w=2.8,
                parte='c',
            )
        )
    it.append(dict(t='line', p=[x0 + 59, 14, x0 + 59, Y], c='force3', w=1.4, dash=True, parte='c'))
    for k, (a, b, c, p) in enumerate(
        [
            ('un punto fuori posto', 'one point out of place', 'force', 'a'),
            ('un salto', 'a jump', 'force2', 'b'),
            ('una fuga', 'an escape', 'force3', 'c'),
        ]
    ):
        it.append(dict(t='text', p=[71 + k * 134, Y + 44], s=T(en, a, b), size=13, c=c, parte=p))
    return dict(w=410, h=208, items=it)


@fig
def epsilondelta(en):
    ox, oy = 58, 212
    sx, sy = 62, 20
    X = lambda x: round(ox + (x - 0.4) * sx, 1)
    Y = lambda y: round(oy - y * sy, 1)
    c, e = 2.6, 1.15
    f = lambda x: 0.62 * x * x
    L = f(c)
    a, b = math.sqrt((L - e) / 0.62), math.sqrt((L + e) / 0.62)
    d = min(c - a, b - c)
    it = [
        dict(
            t='poly',
            pts=[[ox - 14, Y(L - e)], [396, Y(L - e)], [396, Y(L + e)], [ox - 14, Y(L + e)]],
            close=True,
            fill=True,
            c='body',
        ),
        dict(t='line', p=[ox - 14, Y(L - e), 396, Y(L - e)], c='force2', w=1.8, parte='e'),
        dict(t='line', p=[ox - 14, Y(L + e), 396, Y(L + e)], c='force2', w=1.8, parte='e'),
        dict(t='line', p=[X(c - d), Y(L + e) - 18, X(c - d), oy], c='force', w=1.8, parte='d'),
        dict(t='line', p=[X(c + d), Y(L + e) - 18, X(c + d), oy], c='force', w=1.8, parte='d'),
        dict(t='line', p=[ox - 14, oy, 396, oy], c='muted', w=1.4),
        dict(t='poly', pts=[[X(0.4 + k * 0.1), Y(f(0.4 + k * 0.1))] for k in range(38)], c='ax', w=2.8),
        dict(t='line', p=[ox - 14, Y(L), X(c), Y(L)], c='force3', w=1.8, dash=True, parte='l'),
        dict(t='line', p=[X(c), Y(L), X(c), oy], c='accent', w=1.8, dash=True, parte='c'),
        dict(t='circle', p=[X(c), Y(L), 5.5], c='ax', vuoto=True),
        dict(t='text', p=[ox - 22, Y(L) + 6], s='L', size=17, i=True, c='force3', a='end', parte='l'),
        dict(t='text', p=[X(c), oy + 20], s='c', size=17, i=True, c='accent', parte='c'),
        dict(t='arrow', p=[384, Y(L), 384, Y(L + e) + 1], c='force2', w=2, parte='e'),
        dict(t='text', p=[374, Y(L + e / 2) + 5], s='ε', size=17, i=True, c='force2', a='end', parte='e'),
        dict(t='arrow', p=[X(c), oy - 14, X(c + d) - 1, oy - 14], c='force', w=2, parte='d'),
        dict(t='text', p=[X(c + d) + 7, oy - 10], s='δ', size=17, i=True, c='force', a='start', parte='d'),
    ]
    return dict(w=412, h=240, items=it)


@fig
def equivalenti(en):
    it = []

    def q(x0, f, g, c, p, t, ym):
        o = (x0 + 58, 122)
        X = lambda x: round(o[0] + x * 56, 1)
        Y = lambda y: round(o[1] - y * ym, 1)
        R = [k / 24 - 1 for k in range(49)]
        dentro = lambda y: -52 <= y * ym <= 104
        it.extend(
            [
                dict(t='line', p=[x0, o[1], x0 + 118, o[1]], c='muted', w=1.4),
                dict(t='poly', pts=[[X(x), Y(g(x))] for x in R if dentro(g(x))], c='ax', w=1.8, dash=True, parte=p),
                dict(t='poly', pts=[[X(x), Y(f(x))] for x in R if dentro(f(x))], c=c, w=3, parte=p),
                dict(t='circle', p=[o[0], o[1], 4], c=c, parte=p),
                dict(t='text', p=[x0 + 58, 196], s=t, size=14, c=c, parte=p),
            ]
        )

    q(8, lambda x: math.sin(3 * x), lambda x: 3 * x, 'force', 'a', 'sin 3x ~ 3x', 50)
    q(144, lambda x: math.exp(2 * x) - 1, lambda x: 2 * x, 'force2', 'b', 'e²ˣ − 1 ~ 2x', 20)
    q(280, lambda x: 1 - math.cos(2.2 * x), lambda x: (2.2 * x) ** 2 / 2, 'force3', 'c', '1 − cos x ~ x²/2', 62)
    return dict(w=406, h=210, items=it)


@fig
def zeri(en):
    ax = 132
    X = lambda t: round(44 + t * 318, 1)
    f = lambda t: -84 * (1 - t) ** 2.2 + 150 * t * (1 - t) * (0.35 - t) * 2.6 + 86 * t**1.6
    pts = [[X(k / 48), round(ax - f(k / 48), 1)] for k in range(49)]
    z = [k / 480 for k in range(480) if f(k / 480) * f((k + 1) / 480) <= 0]
    it = [
        dict(t='line', p=[24, ax, 392, ax], c='muted', w=1.6),
        dict(t='poly', pts=pts, c='ax', w=3),
        dict(t='line', p=[X(0), ax, X(0), round(ax - f(0), 1)], c='force', w=2, dash=True, parte='a'),
        dict(t='circle', p=[X(0), round(ax - f(0), 1), 6], c='force', parte='a'),
        dict(t='text', p=[X(0), ax - 10], s='a', size=18, i=True, c='force', parte='a'),
        dict(t='text', p=[X(0) + 14, round(ax - f(0) + 6, 1)], s='f(a) < 0', size=15, c='force', a='start', parte='a'),
        dict(t='line', p=[X(1), ax, X(1), round(ax - f(1), 1)], c='force2', w=2, dash=True, parte='b'),
        dict(t='circle', p=[X(1), round(ax - f(1), 1), 6], c='force2', parte='b'),
        dict(t='text', p=[X(1), ax + 20], s='b', size=18, i=True, c='force2', parte='b'),
        dict(t='text', p=[X(1) - 14, round(ax - f(1) + 2, 1)], s='f(b) > 0', size=15, c='force2', a='end', parte='b'),
    ]
    for t in z:
        it.append(dict(t='circle', p=[X(t), ax, 6], c='accent', parte='c'))
    it.append(dict(t='text', p=[X(z[-1]), ax + 24], s='c', size=18, i=True, c='accent', parte='c'))
    return dict(w=412, h=232, items=it)


@fig
def secante(en):
    f = lambda x: 0.42 * x * x + 0.35
    ox, oy = 40, 210
    X = lambda x: round(ox + x * 92, 1)
    Y = lambda y: round(oy - y * 42, 1)
    c = 1.1
    m = 0.84 * c
    it = [
        dict(t='line', p=[24, oy, 392, oy], c='muted', w=1.4),
        dict(t='poly', pts=[[X(k * 0.1), Y(f(k * 0.1))] for k in range(34)], c='ax', w=3),
        dict(t='line', p=[X(0.35), Y(f(c) + m * (0.35 - c)), X(3.6), Y(f(c) + m * (3.6 - c))], c='force3', w=2.2),
    ]
    for k, h in enumerate((1.9, 1.1)):
        s = (f(c + h) - f(c)) / h
        it.append(
            dict(
                t='line',
                p=[
                    X(0.6),
                    Y(f(c) + s * (0.6 - c)),
                    X(min(3.45, c + h + 0.35)),
                    Y(f(c) + s * (min(3.45, c + h + 0.35) - c)),
                ],
                c='accent',
                w=1.7,
                dash=k == 1,
            )
        )
    h = 1.9
    it += [
        dict(t='arrow', p=[X(c), Y(f(c)), X(c + h) - 2, Y(f(c))], c='force', w=2.8, parte='h'),
        dict(t='arrow', p=[X(c + h), Y(f(c)), X(c + h), Y(f(c + h)) + 6], c='force2', w=2.8, parte='s'),
        dict(t='text', p=[X(c + h / 2), Y(f(c)) + 20], s='h', size=18, i=True, c='force', parte='h'),
        dict(
            t='text',
            p=[X(c + h) + 10, Y((f(c) + f(c + h)) / 2) + 22],
            s=T(en, 'salita', 'rise'),
            size=15,
            c='force2',
            a='start',
            parte='s',
        ),
        dict(t='circle', p=[X(c), Y(f(c)), 5.5], c='ax'),
        dict(t='circle', p=[X(c + h), Y(f(c + h)), 5.5], c='ax'),
        dict(t='line', p=[X(c), Y(f(c)), X(c), oy], c='muted', w=1.4, dash=True),
        dict(t='text', p=[X(c), oy + 20], s='c', size=17, i=True, c='muted'),
        dict(
            t='text',
            p=[X(3.6) + 22, Y(f(c) + m * (3.6 - c)) - 9],
            s=T(en, 'tangente', 'tangent'),
            size=14,
            c='force3',
            a='end',
        ),
    ]
    return dict(w=412, h=238, items=it)


@fig
def catena(en):
    it = []
    for k, (t, c, p) in enumerate([('x', 'ax', None), ('x²', 'force2', 'g'), ('sin(x²)', 'force', 'f')]):
        x = 22 + k * 140
        P = {'parte': p} if p else {}
        it += [
            dict(t='rect', vuoto=True, p=[x, 56, 92, 54], c=c, r=12, **P),
            dict(t='text', p=[x + 46, 90], s=t, size=19, i=True, c=c, **P),
        ]
    it += [
        dict(t='arrow', p=[118, 83, 158, 83], c='force2', w=3, parte='g'),
        dict(t='arrow', p=[258, 83, 298, 83], c='force', w=3, parte='f'),
        dict(t='text', p=[138, 42], s='× 2x', size=17, i=True, c='force2', parte='g'),
        dict(t='text', p=[278, 42], s='× cos(x²)', size=17, i=True, c='force', parte='f'),
        dict(t='line', p=[68, 120, 68, 142], c='accent', w=2),
        dict(t='line', p=[348, 120, 348, 142], c='accent', w=2),
        dict(t='line', p=[68, 142, 348, 142], c='accent', w=2),
        dict(t='text', p=[208, 164], s=T(en, 'le rapidità si moltiplicano', 'the rates multiply'), size=15, c='accent'),
    ]
    return dict(w=416, h=176, items=it)


@fig
def quattroforme(en):
    it = []
    F = [
        (lambda t: t**2.4, 'force', 'a'),
        (lambda t: 1 - (1 - t) ** 2.4, 'force2', 'b'),
        (lambda t: 1 - t**2.4, 'force3', 'c'),
        (lambda t: (1 - t) ** 2.4, 'accent', 'd'),
    ]
    N = [
        ('sale, accelera', 'up, faster'),
        ('sale, rallenta', 'up, slower'),
        ('scende, accelera', 'down, faster'),
        ('scende, rallenta', 'down, slower'),
    ]
    for k, (f, c, p) in enumerate(F):
        x = 26 + (k % 2) * 200
        y = 100 + (k // 2) * 122
        it += [
            dict(t='line', p=[x - 6, y, x + 160, y], c='muted', w=1.4),
            dict(
                t='poly',
                pts=[[round(x + t / 24 * 150, 1), round(y - 8 - f(t / 24) * 70, 1)] for t in range(25)],
                c=c,
                w=3.4,
                parte=p,
            ),
            dict(t='text', p=[x + 76, y + 20], s=T(en, *N[k]), size=14.5, c=c, parte=p),
        ]
    return dict(w=412, h=250, items=it)


@fig
def newton(en):
    f = lambda x: 0.34 * x * x - 0.9
    ox, oy = 20, 168
    X = lambda x: round(ox + x * 88, 1)
    Y = lambda y: round(oy - y * 32, 1)
    a = 3.7
    d = 0.68 * a
    b = a - f(a) / d
    d2 = 0.68 * b
    e = b - f(b) / d2
    it = [
        dict(t='line', p=[24, oy, 392, oy], c='muted', w=1.6),
        dict(t='poly', pts=[[X(k * 0.1), Y(f(k * 0.1))] for k in range(6, 41)], c='ax', w=3),
        dict(t='line', p=[X(b - 0.12), Y(-0.12 * d), X(a + 0.18), Y(f(a) + 0.18 * d)], c='force3', w=2.4, parte='p'),
        dict(t='line', p=[X(a), oy, X(a), Y(f(a))], c='force2', w=2.4, dash=True, parte='f'),
        dict(t='line', p=[X(b), oy, X(b), Y(f(b))], c='muted', w=1.6, dash=True),
        dict(t='line', p=[X(e), oy, X(b), Y(f(b))], c='force3', w=1.6, dash=True),
    ]
    it += [
        dict(t='circle', p=[X(a), Y(f(a)), 5.5], c='ax'),
        dict(t='circle', p=[X(b), Y(f(b)), 5], c='ax'),
        dict(t='circle', p=[X(a), oy, 5.5], c='force', parte='x'),
        dict(t='circle', p=[X(b), oy, 5.5], c='accent', parte='n'),
        dict(t='text', p=[X(a), oy + 22], s='xₙ', size=17, i=True, c='force', parte='x'),
        dict(t='text', p=[X(b) + 4, oy + 22], s='xₙ₊₁', size=17, i=True, c='accent', parte='n'),
        dict(t='text', p=[X(a) + 8, Y(f(a) / 2) + 5], s='f(xₙ)', size=15, i=True, c='force2', a='start', parte='f'),
        dict(t='text', p=[X(2.72), Y(2.3)], s=T(en, 'tangente', 'tangent'), size=14.5, c='force3', a='end', parte='p'),
    ]
    return dict(w=412, h=212, items=it)


@fig
def taylor(en):
    ox, oy = 206, 140
    X = lambda x: round(ox + x * 46, 1)
    Y = lambda y: round(oy - y * 84, 1)
    R = [k / 10 for k in range(-38, 39)]
    it = [dict(t='line', p=[24, oy, 390, oy], c='muted', w=1.4)]
    for g, c, p, n in (
        (lambda x: 1, 'force', 'a', '1'),
        (lambda x: 1 - x * x / 2, 'force2', 'b', '1 − x²/2'),
        (lambda x: 1 - x * x / 2 + x**4 / 24, 'force3', 'c', '1 − x²/2 + x⁴/24'),
    ):
        it.append(dict(t='poly', pts=[[X(x), Y(g(x))] for x in R if -1.12 <= g(x) <= 1.42], c=c, w=2.4, parte=p))
    it += [
        dict(t='poly', pts=[[X(x), Y(math.cos(x))] for x in R], c='ax', w=3.4),
        dict(t='circle', p=[ox, Y(1), 5], c='accent'),
        dict(t='text', p=[X(3.15), Y(1) - 8], s='1', size=16, c='force', parte='a'),
        dict(t='text', p=[X(-2.1), Y(-1.0) + 24], s='1 − x²/2', size=15, i=True, c='force2', parte='b'),
        dict(
            t='text', p=[X(-3.32), Y(1) - 10], s='1 − x²/2 + x⁴/24', size=15, i=True, c='force3', a='start', parte='c'
        ),
        dict(t='text', p=[X(3.55), Y(-0.93) + 22], s='cos x', size=15, i=True, c='ax'),
    ]
    return dict(w=412, h=256, items=it)


@fig
def imbuto(en):
    """Il polinomio con il suo tetto d'errore: una striscia chiusa in c che si apre allontanandosi."""
    P = Piano(206, 138, 62, 52)
    f = math.sin
    p = lambda x: x - x**3 / 6
    largo = lambda x: abs(x) ** 5 / 60
    lato = [k / 20 * 2.5 for k in range(-20, 21)]
    sopra = [P.p(x, p(x) + largo(x)) for x in lato]
    sotto = [P.p(x, p(x) - largo(x)) for x in reversed(lato)]
    return dict(
        w=412,
        h=272,
        items=[
            dict(t='poly', pts=sopra + sotto, close=True, fill=True, c='body', parte='d'),
            dict(t='poly', pts=sopra, c='force2', w=2, parte='d'),
            dict(t='poly', pts=list(reversed(sotto)), c='force2', w=2, parte='d'),
            *P.assi(-3.1, 3.1),
            P.curva(p, -2.5, 2.5, c='force', w=2.6, dash=True, parte='p'),
            P.curva(f, -3, 3),
            P.punto(0, 0, c='accent'),
            P.testo(0, 0, 'c', c='accent', size=17, dx=10, dy=20, i=True),
            P.freccia(2.2, p(2.2), 2.2, p(2.2) + largo(2.2) - 0.04, c='force3', w=2.2, parte='m'),
            P.freccia(2.2, p(2.2), 2.2, p(2.2) - largo(2.2) + 0.04, c='force3', w=2.2, parte='m'),
            P.testo(2.2, 1.4, 'M', c='force3', size=17, dy=-8, i=True, parte='m'),
            P.linea(-1.3, 1.75, -0.9, 1.75, c='ax', w=3),
            P.testo(-0.8, 1.75, T(en, 'funzione', 'function'), size=15, dy=5, a='start'),
            P.linea(-1.3, 1.3, -0.9, 1.3, c='force', w=2.6, dash=True, parte='p'),
            P.testo(-0.8, 1.3, T(en, 'polinomio', 'polynomial'), c='force', size=15, dy=5, a='start', parte='p'),
        ],
    )


@fig
def gerarchia(en):
    """x, x² e x³ vicino a zero, con i valori in un decimo ingranditi a parte."""
    P = Piano(40, 214, 178)
    Q = Piano(268, 214, 1200)
    it = [*P.assi(-0.05, 1.1, -0.05, 1.12)]
    for k, (c, parte) in enumerate((('force', 'a'), ('force2', 'b'), ('force3', 'c')), 1):
        it += [
            P.curva(lambda x, k=k: x**k, 0, 1, c=c, w=3, parte=parte),
            dict(t='rect', p=[268 + (k - 1) * 44, Q.Y(0.1**k), 30, round(214 - Q.Y(0.1**k), 1)], c=c, r=2, parte=parte),
            dict(t='text', p=[283 + (k - 1) * 44, 234], s=('x', 'x²', 'x³')[k - 1], size=16, i=True, c=c, parte=parte),
        ]
    it += [
        dict(t='line', p=[256, 214, 400, 214], c='muted', w=1.4),
        dict(t='text', p=[328, 78], s=T(en, 'in x = 0,1', 'at x = 0.1'), size=14.5, c='muted'),
        P.testo(1, 0, '1', c='muted', size=15, dy=20),
        P.testo(0.38, 0.38, 'x', c='force', size=17, dx=-12, dy=-6, i=True, parte='a'),
        P.testo(0.66, 0.4356, 'x²', c='force2', size=17, dx=-14, dy=-2, i=True, parte='b'),
        P.testo(0.72, 0.373, 'x³', c='force3', size=17, dx=18, dy=8, i=True, parte='c'),
    ]
    return dict(w=412, h=244, items=it)


@fig
def duerrori(en):
    """L'errore di una derivata numerica al variare del passo, con le due scale in potenze di dieci."""
    P = Piano(392, 62, 26, 13)
    tronca = lambda x: x - 0.3
    arrotonda = lambda x: -15.7 - x
    totale = lambda x: math.log10(10 ** tronca(x) + 10 ** arrotonda(x))
    it = [
        dict(t='line', p=[P.X(-13), P.Y(-11.4), P.X(-0.6), P.Y(-11.4)], c='muted', w=1.4),
        dict(t='line', p=[P.X(-13), P.Y(-11.4), P.X(-13), P.Y(0.6)], c='muted', w=1.4),
        P.curva(totale, -12.6, -1),
        P.linea(-10.6, tronca(-10.6), -1, tronca(-1), c='force', w=2.4, dash=True, parte='t'),
        P.linea(-12.6, arrotonda(-12.6), -4.8, arrotonda(-4.8), c='force2', w=2.4, dash=True, parte='a'),
        P.linea(-7.7, -11.4, -7.7, totale(-7.7), c='accent', w=1.8, dash=True, parte='m'),
        P.punto(-7.7, totale(-7.7), c='accent', r=5.5, parte='m'),
        P.testo(-0.8, -5.6, T(en, 'troncamento', 'truncation'), c='force', size=15, a='end', parte='t'),
        P.testo(-11.2, -3.4, T(en, 'arrotondamento', 'rounding'), c='force2', size=15, a='start', dy=-6, parte='a'),
        P.testo(-13, 0.6, T(en, 'errore', 'error'), c='muted', size=14.5, a='start', dx=8, dy=6),
    ]
    for k in (-12, -8, -4):
        it.append(P.testo(k, -11.4, f'10{"⁻¹²" if k == -12 else "⁻⁸" if k == -8 else "⁻⁴"}', c='muted', size=14, dy=20))
    it.append(P.testo(-1.2, -11.4, T(en, 'passo h', 'step h'), c='muted', size=14.5, dy=20))
    return dict(w=412, h=236, items=it)


@fig
def strisce(en):
    """Una curva riempita di strisce, con una messa in evidenza: altezza letta al centro e base."""
    P = Piano(34, 214, 58, 40)
    f = lambda x: 2.1 + 1.15 * math.sin(0.95 * x - 0.5) + 0.16 * x
    n, a, b = 9, 0.5, 5.9
    d = (b - a) / n
    it = []
    for k in range(n):
        x = a + k * d
        scelta = k == 5
        y = f(x + d / 2)
        forma = [P.p(x, 0), P.p(x, y), P.p(x + d, y), P.p(x + d, 0)]
        it.append(
            dict(
                t='poly',
                pts=forma,
                close=True,
                fill=True,
                c='force' if scelta else 'body',
                parte='f' if scelta else 's',
            )
        )
        it.append(
            dict(
                t='poly',
                pts=forma,
                c='force' if scelta else 'force2',
                w=2.6 if scelta else 1.5,
                parte='f' if scelta else 's',
            )
        )
    x = a + 5 * d
    y = f(x + d / 2)
    it += [
        *P.assi(-0.1, 6.35, -0.2, 4.3),
        P.curva(f, 0.2, 6.2),
        P.punto(x + d / 2, y, c='force', r=5, parte='f'),
        P.testo(x + d / 2, y, 'f(xₖ)', c='force', size=17, dx=20, dy=-14, a='start', i=True, parte='f'),
        P.linea(x, -0.25, x + d, -0.25, c='force3', w=3.4, parte='d'),
        P.testo(x + d / 2, -0.25, 'Δx', c='force3', size=16, dy=20, parte='d'),
        P.testo(a, 0, 'a', c='muted', size=16, dy=20, i=True),
        P.testo(b, 0, 'b', c='muted', size=16, dy=20, i=True),
    ]
    return dict(w=412, h=252, items=it)


@fig
def accumulo(en):
    """L'area da a fino a x, e la striscia che si aggiunge quando x avanza di h."""
    P = Piano(34, 208, 58, 40)
    f = lambda x: 2.0 + 1.05 * math.sin(0.9 * x - 0.3) + 0.12 * x
    a, x, h = 0.5, 3.9, 0.62
    sotto = lambda u, v: [
        P.p(u, 0),
        *[P.p(u + (v - u) * k / 40, f(u + (v - u) * k / 40)) for k in range(41)],
        P.p(v, 0),
    ]
    it = [
        dict(t='poly', pts=sotto(a, x), close=True, fill=True, c='body', parte='a'),
        dict(t='poly', pts=sotto(x, x + h), close=True, fill=True, c='force', parte='s'),
        dict(t='poly', pts=sotto(x, x + h), close=True, c='force', w=2.4, parte='s'),
        *P.assi(-0.1, 6.35, -0.2, 4.1),
        P.curva(f, 0.2, 6.2),
        P.testo(2.2, 1.25, 'A(x)', c='force2', size=20, i=True, parte='a'),
        P.linea(x, 0, x, f(x), c='force3', w=3.4, parte='f'),
        P.testo(x, f(x) / 2, 'f(x)', c='force3', size=17, dx=-26, dy=6, i=True, parte='f'),
        P.testo(a, 0, 'a', c='muted', size=16, dy=21, i=True),
        P.testo(x, 0, 'x', c='ax', size=16, dy=21, i=True),
        P.testo(x + h, 0, 'x + h', c='force', size=16, dy=21, dx=14, i=True, parte='s'),
    ]
    return dict(w=412, h=242, items=it)


@fig
def parti(en):
    """L'integrazione per parti: due aree che insieme fanno il rettangolo grande meno quello piccolo."""
    P = Piano(46, 226, 78, 50)
    v = lambda t: 0.9 + 2.9 * t
    u = lambda t: 0.75 + 2.6 * t**1.7
    passi = [k / 40 for k in range(41)]
    curva = [P.p(v(t), u(t)) for t in passi]
    (v1, u1), (v2, u2) = (v(0), u(0)), (v(1), u(1))
    return dict(
        w=412,
        h=262,
        items=[
            dict(t='poly', pts=[P.p(v1, 0), *curva, P.p(v2, 0)], close=True, fill=True, c='force2', parte='v'),
            dict(t='poly', pts=[P.p(0, u1), *curva, P.p(0, u2)], close=True, fill=True, c='force', parte='u'),
            *P.assi(-0.1, 4.5, -0.15, 4),
            dict(t='poly', pts=curva, c='ax', w=3),
            dict(t='poly', pts=[P.p(0, u2), P.p(v2, u2), P.p(v2, 0)], c='force3', w=2.6, parte='r'),
            dict(t='poly', pts=[P.p(0, u1), P.p(v1, u1), P.p(v1, 0)], c='force3', w=2.6, dash=True, parte='r'),
            dict(t='rect', p=[P.X(2.75) - 40, P.Y(0.62) - 23, 80, 32], c='body', r=6, parte='v'),
            dict(t='rect', p=[P.X(1.15) - 40, P.Y(2.25) - 23, 80, 32], c='body', r=6, parte='u'),
            P.testo(2.75, 0.62, '∫ u dv', c='force2', size=19, parte='v'),
            P.testo(1.15, 2.25, '∫ v du', c='force', size=19, parte='u'),
            P.testo(v1, 0, 'v₁', c='muted', size=16, dy=21, i=True),
            P.testo(v2, 0, 'v₂', c='muted', size=16, dy=21, i=True),
            P.testo(0, u1, 'u₁', c='muted', size=16, dx=-20, dy=6, i=True),
            P.testo(0, u2, 'u₂', c='muted', size=16, dx=-20, dy=6, i=True),
        ],
    )


@fig
def coda(en):
    """L'area sotto 1/x² divisa in due da b: quella raccolta e la coda che continua."""
    P = Piano(26, 216, 52, 152)
    f = lambda x: 1 / x**2
    sotto = lambda a, b: [
        P.p(a, 0),
        *[P.p(a + (b - a) * k / 60, f(a + (b - a) * k / 60)) for k in range(61)],
        P.p(b, 0),
    ]
    return dict(
        w=412,
        h=250,
        items=[
            dict(t='poly', pts=sotto(1, 3.4), close=True, fill=True, c='force2', parte='a'),
            dict(t='poly', pts=sotto(3.4, 7.2), close=True, fill=True, c='force', parte='c'),
            *P.assi(-0.1, 7.3, -0.06, 1.25),
            P.curva(f, 0.9, 7.2),
            P.linea(3.4, -0.05, 3.4, 0.62, c='force3', w=2.6, dash=True, parte='b'),
            P.testo(3.4, 0, 'b', c='force3', size=18, dy=24, i=True, parte='b'),
            P.testo(1, 0, '1', c='muted', size=16, dy=21),
            P.testo(2.05, 0.55, '1 − 1/b', c='force2', size=17, dx=22, a='start', dy=-20, parte='a'),
            P.testo(4.7, 0.2, '1/b', c='force', size=17, dx=4, parte='c'),
            P.testo(6.1, 0.2, T(en, 'coda', 'tail'), c='force', size=15, dx=2, parte='c'),
        ],
    )


@fig
def raggio(en):
    """Il logaritmo e tre suoi polinomi: vicini dentro la zona buona, dispersi fuori."""
    P = Piano(172, 150, 118, 52)
    f = lambda x: math.log(1 + x)
    p = lambda n: lambda x: sum((-1) ** (k + 1) * x**k / k for k in range(1, n + 1))
    it = [
        dict(t='rect', p=[P.X(-1), 16, 2 * 118, 226], c='body', parte='r'),
        *P.assi(-1.35, 1.95),
        P.linea(1, 2.55, 1, -1.75, c='force2', w=2, dash=True, parte='r'),
        P.linea(-1, 2.55, -1, -1.75, c='force2', w=2, dash=True, parte='r'),
    ]
    for n, c in ((3, 'force3'), (4, 'force4'), (9, 'force')):
        g = p(n)
        x = 1
        while x < 1.58 and -1.7 < g(x + 0.01) < 2.3:
            x += 0.01
        it += [P.curva(g, -0.88, 1, c=c, w=2, parte='r'), P.curva(g, 1, x, c=c, w=2.6, parte='o')]
        it.append(P.testo(x, g(x), f'n = {n}', c=c, size=14, a='start', dx=5, dy=16 if n == 9 else 5, parte='o'))
    it += [
        P.curva(f, -0.83, 1.9, w=3.2),
        P.punto(0, 0, c='accent', r=5.5, parte='c'),
        P.testo(0, 0, '0', c='accent', size=16, dx=-13, dy=20, parte='c'),
        P.testo(1, 0, '1', c='force2', size=16, dx=12, dy=20, parte='r'),
        P.testo(-1, 0, '−1', c='force2', size=16, dx=-17, dy=20, parte='r'),
        P.testo(0, 2.1, T(en, 'converge', 'converges'), c='force2', size=15, parte='r'),
        P.testo(1.5, -1.6, T(en, 'diverge', 'diverges'), c='force', size=15, parte='o'),
    ]
    return dict(w=412, h=250, items=it)


@fig
def disco(en):
    """I due guasti ±i di 1/(1 + z²) e i dischi di convergenza da due centri."""
    P = Piano(150, 142, 72)
    r2 = 2**0.5
    return dict(
        w=412,
        h=284,
        items=[
            dict(t='circle', p=[*P.p(0, 0), 72], c='body', parte='a'),
            *P.assi(-1.75, 3.2, -1.8, 1.8),
            dict(t='poly', pts=cerchio(*P.p(0, 0), 72), c='force2', w=2.8, parte='a'),
            dict(t='poly', pts=cerchio(*P.p(1, 0), 72 * r2), c='force3', w=2.4, dash=True, parte='b'),
            P.linea(0, 0, 0, 1, c='force2', w=2.6, parte='a'),
            P.linea(1, 0, 0, 1, c='force3', w=2.6, parte='b'),
            P.punto(0, 0, c='force2', r=5, parte='a'),
            P.punto(1, 0, c='force3', r=5, parte='b'),
            P.punto(0, 1, c='force', r=6.5, parte='p'),
            P.punto(0, -1, c='force', r=6.5, parte='p'),
            P.testo(0, 1, 'i', c='force', size=20, dx=-14, dy=-8, i=True, parte='p'),
            P.testo(0, -1, '−i', c='force', size=20, dx=-18, dy=20, i=True, parte='p'),
            P.testo(0, 0.5, '1', c='force2', size=17, dx=-11, dy=6, parte='a'),
            P.testo(0.3, 0.32, '√2', c='force3', size=17, parte='b'),
            P.testo(0, 0, '0', c='force2', size=16, dx=-11, dy=20, parte='a'),
            P.testo(1, 0, '1', c='force3', size=16, dx=10, dy=20, parte='b'),
        ],
    )


@fig
def armoniche(en):
    """Le prime tre armoniche dell'onda quadra, una sotto l'altra, e la loro somma."""
    righe = (('a', 'force', 1), ('b', 'force2', 3), ('c', 'force3', 5))
    it = []
    for k, (parte, c, n) in enumerate(righe):
        P = Piano(20, 34 + 58 * k, 23, 17)
        it += [
            *P.assi(0, 4 * math.pi + 0.1),
            P.curva(
                lambda x, n=n: 4 / math.pi / n * math.sin(n * x), 0, 4 * math.pi, c=c, w=2.6, passi=300, parte=parte
            ),
            dict(t='text', p=[360, 39 + 58 * k], s=f'n = {n}', c=c, size=15, parte=parte),
        ]
    P = Piano(20, 226, 23, 30)
    quadra = [q for k in range(4) for q in ((k * math.pi, (-1) ** k), ((k + 1) * math.pi, (-1) ** k))]
    it += [
        P.spezzata(quadra, c='muted', w=1.8, dash=True),
        *P.assi(0, 4 * math.pi + 0.1),
        P.curva(
            lambda x: sum(4 / math.pi / n * math.sin(n * x) for n in (1, 3, 5)),
            0,
            4 * math.pi,
            w=3,
            passi=300,
            parte='s',
        ),
        dict(t='text', p=[360, 231], s=T(en, 'somma', 'sum'), c='ax', size=15, parte='s'),
    ]
    return dict(w=412, h=276, items=it)


@fig
def campioni(en):
    """Un'onda veloce e una lenta che coincidono in ogni istante di campionamento."""
    P = Piano(26, 96, 360, 58)
    return dict(
        w=412,
        h=196,
        items=[
            *P.assi(-0.02, 1.04),
            P.curva(lambda t: math.cos(2 * math.pi * 9 * t), 0, 1, c='muted', w=1.8, passi=500, parte='a'),
            P.curva(lambda t: math.cos(2 * math.pi * t), 0, 1, c='force2', w=3.2, passi=100, parte='b'),
            *[P.punto(j / 10, math.cos(2 * math.pi * j / 10), c='force', r=5.5, parte='c') for j in range(11)],
            dict(t='text', p=[78, 184], s=T(en, 'onda vera', 'true wave'), c='muted', size=15, parte='a'),
            dict(t='text', p=[196, 184], s=T(en, 'campioni', 'samples'), c='force', size=15, parte='c'),
            dict(t='text', p=[322, 184], s=T(en, 'onda apparente', 'apparent wave'), c='force2', size=15, parte='b'),
        ],
    )


@fig
def retta_fase(en):
    """Il grafico di f(y) = y(1 − y) e, sull'asse, le frecce che dicono dove vanno le soluzioni."""
    P = Piano(110, 132, 178, 300)
    f = lambda y: y * (1 - y)
    it = [*P.assi(-0.5, 1.6), P.curva(f, -0.3, 1.32, c='force2', w=3, parte='f')]
    for da, a in ((-0.12, -0.42), (0.18, 0.42), (0.56, 0.8), (1.42, 1.16)):
        it.append(P.freccia(da, 0, a, 0, c='force3', w=3.2, parte='f'))
    it += [
        P.punto(0, 0, c='force', r=7.5, parte='i'),
        dict(t='circle', p=[*P.p(0, 0), 3.6], c='body', parte='i'),
        P.punto(1, 0, c='accent', r=7.5, parte='s'),
        P.testo(0, 0, '0', c='force', size=17, dx=16, dy=26, parte='i'),
        P.testo(1, 0, '1', c='accent', size=17, dx=-16, dy=26, parte='s'),
        P.testo(0, 0, T(en, 'instabile', 'unstable'), c='force', size=14.5, dx=-48, dy=-22, parte='i'),
        P.testo(1, 0, T(en, 'stabile', 'stable'), c='accent', size=14.5, dx=44, dy=-22, parte='s'),
        P.testo(0.5, 0.25, 'y′ = y(1 − y)', c='force2', size=16, dy=-12, parte='f'),
        P.testo(1.58, 0, 'y', c='muted', size=16, dy=-12, i=True),
    ]
    return dict(w=412, h=248, items=it)


@fig
def bivio(en):
    """Le soluzioni di y' = 2√y che partono da zero: una resta ferma, le altre si staccano quando vogliono."""
    P = Piano(50, 206, 82, 44)
    it = [*P.assi(-0.3, 4.2, -0.2, 4.3)]
    for c in (0, 0.7, 1.4, 2.1):
        it.append(P.curva(lambda x, c=c: (x - c) ** 2, c, c + 2.02, c='force', w=2.4, parte='c'))
        it.append(P.punto(c, 0, c='force', r=4.5, parte='c'))
    it += [
        P.linea(-0.3, 0, 4.1, 0, c='force2', w=3.2, parte='z'),
        P.punto(0, 0, c='accent', r=6),
        P.testo(1.4, 0, 'c', c='force', size=17, dy=24, i=True, parte='c'),
        P.testo(3.65, 0, 'y = 0', c='force2', size=15.5, dy=-10, i=True, parte='z'),
        P.testo(3.42, 0.95, '(x − c)²', c='force', size=16, a='start', i=True, parte='c'),
        P.testo(0, 0, '(0, 0)', c='accent', size=14.5, dx=-22, dy=22),
    ]
    return dict(w=412, h=240, items=it)


@fig
def regimi(en):
    """Un oscillatore che parte da 1 con tre smorzamenti: poco, critico, molto."""
    P = Piano(40, 128, 40, 96)
    poco = lambda t: math.exp(-0.25 * t) * (math.cos(0.968 * t) + 0.258 * math.sin(0.968 * t))
    critico = lambda t: (1 + t) * math.exp(-t)
    a, b = 0.2679, 3.7321
    molto = lambda t: (b * math.exp(-a * t) - a * math.exp(-b * t)) / (b - a)
    return dict(
        w=412,
        h=232,
        items=[
            *P.assi(-0.15, 9.1, -0.95, 1.15),
            P.curva(lambda t: math.exp(-0.25 * t), 0, 9, c='muted', w=1.5, dash=True, parte='a'),
            P.curva(lambda t: -math.exp(-0.25 * t), 0, 5.4, c='muted', w=1.5, dash=True, parte='a'),
            P.curva(poco, 0, 9, c='force', w=3, passi=160, parte='a'),
            P.curva(molto, 0, 9, c='force3', w=3, parte='c'),
            P.curva(critico, 0, 9, c='force2', w=3, parte='b'),
            P.punto(0, 1, c='accent', r=5.5),
            P.testo(3.2, -0.44, 'γ < ω', c='force', size=16, dy=24, parte='a'),
            P.testo(4.3, 0.36, 'γ > ω', c='force3', size=16, dx=8, dy=-10, parte='c'),
            P.testo(6.5, 0, 'γ = ω', c='force2', size=16, dy=24, parte='b'),
            P.testo(9.05, 0, 't', c='muted', size=16, dx=-2, dy=20, i=True),
        ],
    )


@fig
def epidemia(en):
    """Suscettibili, contagiosi e guariti nel modello SIR con R₀ = 3."""
    P = Piano(34, 208, 3.5, 178)
    R0, g, h = 3, 0.1, 0.25
    s, i = 0.999, 0.001
    S, I, R = [], [], []
    for k in range(421):
        if k % 4 == 0:
            S.append((k * h, s))
            I.append((k * h, i))
            R.append((k * h, 1 - s - i))
        a, b = -R0 * g * s * i, R0 * g * s * i - g * i
        u, v = s + h / 2 * a, i + h / 2 * b
        s, i = s - h * R0 * g * u * v, i + h * (R0 * g * u * v - g * v)
    cima = max(I, key=lambda q: q[1])
    return dict(
        w=412,
        h=246,
        items=[
            *P.assi(-1, 107, -0.03, 1.12),
            P.linea(0, 1 / R0, cima[0], 1 / R0, c='accent', w=1.8, dash=True, parte='p'),
            P.linea(cima[0], 0, cima[0], 1 / R0, c='accent', w=1.8, dash=True, parte='p'),
            P.spezzata(S, c='force2', w=3, parte='s'),
            P.spezzata(R, c='force3', w=3, parte='r'),
            P.spezzata(I, c='force', w=3, parte='i'),
            P.punto(*cima, c='accent', r=5.5, parte='p'),
            P.testo(14, 0.99, 'S', c='force2', size=18, dy=24, dx=2, i=True, parte='s'),
            P.testo(64, 0.2, 'I', c='force', size=18, dx=6, dy=2, i=True, parte='i'),
            P.testo(72, 0.86, 'R', c='force3', size=18, dy=-20, i=True, parte='r'),
            P.testo(0, 1 / R0, '1/R₀', c='accent', size=15, dx=26, dy=-8, parte='p'),
            P.testo(97, 0, T(en, 'giorni', 'days'), c='muted', size=14.5, dy=22),
            P.testo(cima[0], 0, T(en, 'picco', 'peak'), c='accent', size=14.5, dy=22, parte='p'),
        ],
    )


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
