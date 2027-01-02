"""Le figure di comunicazione e sicurezza: teletrasporto, chiavi, reticoli, migrazione (3.24.0)."""

import math

from .applicazioni import porta
from .base import Piano, T, fig
from .circuiti import cnot, filo, tondo
from .neurali import freccia, riquadro, tratto
from .rumore import macchia
from .statistica import scritta

# ----------------------------------------------------------------- teletrasporto e codifica superdensa


def legame(x0, y0, x1, y1, c='accent', onde=9, alta=5, **altro):
    """Il filo ondulato che unisce due metà di una coppia."""
    d = math.hypot(x1 - x0, y1 - y0)
    ux, uy = (x1 - x0) / d, (y1 - y0) / d
    punti = []
    for k in range(onde * 8 + 1):
        s = k / (onde * 8)
        o = alta * math.sin(2 * math.pi * onde * s)
        punti.append([round(x0 + ux * d * s - uy * o, 1), round(y0 + uy * d * s + ux * o, 1)])
    return dict(t='poly', pts=punti, c=c, w=2, **altro)


@fig
def unqubitinviaggio(en):
    it = [legame(84, 150, 352, 150, 'accent', 13, 5, parte='c')]
    it.append(scritta(218, 182, T(en, 'coppia condivisa prima', 'pair shared beforehand'), 'accent', 14.5, parte='c'))
    for x, nome in ((66, 'Ada'), (370, 'Bruno')):
        it.append(riquadro(x - 40, 62, 80, 54, 'muted'))
        it.append(macchia(x, 150, 9, 'accent', parte='c'))
        it.append(tratto([x, 141, x, 116], 'muted', 1.4, dash='3 4'))
        it.append(scritta(x, 192, nome, 'muted', 15))
    it.append(scritta(66, 96, 'Zᵃ Xᵇ', 'force', 18, i=True, parte='p'))
    it.append(scritta(370, 96, 'M', 'force2', 18, i=True, parte='m'))
    it.append(freccia([110, 89, 326, 89], 'force', 3, parte='p'))
    it.append(macchia(206, 89, 8, 'force', parte='p'))
    it.append(scritta(218, 70, T(en, 'un qubit', 'one qubit'), 'force', 15, parte='p'))
    it.append(freccia([66, 34, 66, 58], 'ax', 2.2))
    it.append(scritta(66, 24, 'a b', 'ax', 17, i=True))
    it.append(freccia([370, 58, 370, 34], 'ax', 2.2))
    it.append(scritta(370, 24, 'a b', 'ax', 17, i=True))
    return dict(w=436, h=204, items=it)


@fig
def duecifrealtelefono(en):
    ys, it = (44, 96, 148), []
    for k, y in enumerate(ys):
        fine = 418 if k == 2 else 262
        it += filo(40, fine, y)
        it.append(scritta(22, y + 5, str(2 - k), 'muted', 15))
    it.append(scritta(66, 34, '|ψ⟩', 'force2', 15))
    it.append(legame(66, 104, 66, 140, 'accent', 3, 4, parte='c'))
    it.append(scritta(98, 128, T(en, 'coppia', 'pair'), 'accent', 14, parte='c'))
    it += cnot(144, ys[0], ys[1], 'force', parte='a')
    it += porta(194, ys[0], 'H', 'force', parte='a')
    for y in ys[:2]:
        it += porta(244, y, 'M', 'force', parte='a')
    for dx, y, x, s in ((0, ys[1], 308, 'X'), (0, ys[0], 364, 'Z')):
        for d in (-2.4, 2.4):
            it.append(tratto([264 + dx, y + d, x + d, y + d], 'force2', 1.5, parte='t'))
            it.append(tratto([x + d, y + d, x + d, 132], 'force2', 1.5, parte='t'))
        it += porta(x, ys[2], s, 'force2', parte='t')
    it.append(scritta(404, 138, '|ψ⟩', 'force2', 15))
    it.append(scritta(194, 184, T(en, 'Ada misura', 'Ada measures'), 'force', 14.5, parte='a'))
    it.append(scritta(340, 184, T(en, 'Bruno corregge', 'Bruno corrects'), 'force2', 14.5, parte='t'))
    return dict(w=436, h=196, items=it)


@fig
def sogliaduet(en):
    p = Piano(56, 196, 340 / 0.75, 160 / 0.6)
    X = lambda F: F - 0.25  # noqa: E731
    Y = lambda f: f - 0.45  # noqa: E731
    it = p.assi(0, 0.77, 0, 0.6)
    it.append(p.linea(0, Y(2 / 3), 0.75, Y(2 / 3), 'accent', 2, dash='6 5', parte='s'))
    it.append(p.linea(X(0.25), Y(0.5), X(1), Y(1), 'force', 3.4, parte='t'))
    it.append(p.punto(X(0.5), Y(2 / 3), 'accent', 6, parte='s'))
    it.append(p.punto(X(1), Y(1), 'force', 6, parte='t'))
    it.append(p.linea(X(0.5), 0, X(0.5), Y(2 / 3), 'muted', 1.4, dash='3 4'))
    for F in (0.25, 0.5, 0.75, 1):
        it.append(p.testo(X(F), 0, T(en, f'{F:g}'.replace('.', ','), f'{F:g}'), 'muted', 14, dy=18))
    for f, s in ((0.5, '1/2'), (2 / 3, '2/3'), (1, '1')):
        it.append(p.testo(0, Y(f), s, 'muted', 14, dx=-22, dy=5))
    it.append(scritta(394, 124, T(en, 'senza coppia', 'without a pair'), 'accent', 14.5, a='end', parte='s'))
    it.append(scritta(262, 66, T(en, 'teletrasporto', 'teleportation'), 'force', 15, a='end', parte='t'))
    it.append(scritta(398, 232, T(en, 'fedeltà della coppia', 'fidelity of the pair'), 'muted', 14, a='end'))
    return dict(w=420, h=242, items=it)


@fig
def unionealcentro(en):
    it = []
    for y, sopra in ((52, True), (150, False)):
        xs = (40, 200, 236, 396)
        if sopra:
            it += [legame(50, y, 190, y, 'force', 7, 5, parte='a'), legame(246, y, 386, y, 'force', 7, 5, parte='a')]
            it.append(riquadro(184, y - 24, 68, 48, 'accent', parte='m'))
            it.append(scritta(218, y - 32, T(en, 'misura di Bell', 'Bell measurement'), 'accent', 14.5, parte='m'))
        else:
            it.append(legame(50, y, 386, y, 'force2', 17, 5, parte='b'))
        for k, x in enumerate(xs):
            dentro = k in (1, 2)
            if sopra or not dentro:
                it.append(macchia(x, y, 9, 'force' if sopra else 'force2', parte='a' if sopra else 'b'))
    it.append(freccia([218, 84, 218, 126], 'muted', 2))
    for x, s in ((40, 'Ada'), (218, T(en, 'stazione', 'station')), (396, 'Bruno')):
        it.append(scritta(x, 186, s, 'muted', 15))
    it.append(scritta(236, 112, T(en, 'due cifre a Bruno', 'two digits to Bruno'), 'muted', 14, a='start'))
    return dict(w=436, h=198, items=it)


# ----------------------------------------------------------------- distribuzione di chiavi


def polarizzato(x, y, gradi, lungo=17, c='accent', **altro):
    """Un fotone: una doppia freccia nella direzione in cui oscilla."""
    a = math.radians(gradi)
    dx, dy = lungo * math.cos(a), lungo * math.sin(a)
    return [
        freccia([x, y, x + dx, y - dy], c, 2.6, **altro),
        freccia([x, y, x - dx, y + dy], c, 2.6, **altro),
    ]


@fig
def duebasiquattrofotoni(en):
    it = []
    for k, (nome, angoli, c, parte) in enumerate((('+', (0, 90), 'force', 'p'), ('×', (45, 135), 'force2', 'x'))):
        y = 72 + 74 * k
        it.append(riquadro(22, y - 30, 198, 60, c, parte=parte))
        it.append(scritta(46, y + 8, nome, c, 24, parte=parte))
        for j, g in enumerate(angoli):
            it += polarizzato(104 + 76 * j, y, g, c=c, parte=parte)
    for j in range(2):
        it.append(scritta(104 + 76 * j, 24, T(en, f'cifra {j}', f'digit {j}'), 'muted', 15))
    it.append(freccia([234, 72, 300, 72], 'muted', 2, parte='g'))
    it.append(freccia([234, 88, 300, 132], 'muted', 2, dash='5 4', parte='s'))
    for y, s, c, parte in (
        (62, T(en, 'stessa base:', 'same basis:'), 'ax', 'g'),
        (82, T(en, 'cifra giusta', 'right digit'), 'ax', 'g'),
        (136, T(en, 'base diversa:', 'other basis:'), 'muted', 's'),
        (156, T(en, 'una moneta', 'a coin'), 'muted', 's'),
    ):
        it.append(scritta(310, y, s, c, 15, a='start', parte=parte))
    return dict(w=420, h=190, items=it)


@fig
def unquartodierrori(en):
    it = []
    nodi = {'a': (40, 104), 'g': (164, 52), 's': (164, 156), 'gg': (300, 52), 'sg': (300, 124), 'ss': (300, 188)}
    rami = (
        ('a', 'g', '1/2', 'muted', None),
        ('a', 's', '1/2', 'force', 'e'),
        ('g', 'gg', '1', 'muted', None),
        ('s', 'sg', '1/2', 'muted', None),
        ('s', 'ss', '1/2', 'accent', 'q'),
    )
    for a, b, s, c, parte in rami:
        (x0, y0), (x1, y1) = nodi[a], nodi[b]
        altro = {'parte': parte} if parte else {}
        it.append(tratto([x0 + 20, y0, x1 - 20, y1], c, 2.6 if parte else 1.8, **altro))
        it.append(scritta((x0 + x1) / 2, (y0 + y1) / 2 - 9, s, c if parte else 'muted', 15, **altro))
    for k, g, c in (('a', 0, 'ax'), ('g', 0, 'muted'), ('s', 45, 'force'), ('gg', 0, 'muted'), ('sg', 0, 'muted')):
        it += polarizzato(*nodi[k], g, 14, c, **({'parte': 'e'} if k == 's' else {}))
    it += polarizzato(*nodi['ss'], 90, 14, 'accent', parte='q')
    for x, s in ((40, 'Ada'), (164, 'Eva' if not en else 'Eve'), (300, 'Bruno')):
        it.append(scritta(x, 22, s, 'muted', 15))
    it.append(scritta(332, 92, T(en, 'giusto', 'right'), 'muted', 15, a='start'))
    it.append(scritta(332, 193, T(en, 'errore', 'error'), 'accent', 15, a='start', parte='q'))
    return dict(w=420, h=216, items=it)


@fig
def chiavechesiaccorcia(en):
    it, x0, largo = [], 20, 380
    quote = (
        (1.0, T(en, 'cifre tenute', 'kept digits'), 'muted', None),
        (1 - 0.2423, T(en, 'meno le parità dette', 'minus the parities told'), 'force', 'c'),
        (1 - 2 * 0.2423, T(en, 'meno ciò che Eva può sapere', 'minus what Eve may know'), 'accent', 'e'),
    )
    for k, (q, s, c, parte) in enumerate(quote):
        y = 34 + 62 * k
        altro = {'parte': parte} if parte else {}
        it.append(riquadro(x0, y, largo, 24, 'muted'))
        it.append(dict(t='rect', p=[x0, y, round(largo * q, 1), 24], c=c, **altro))
        it.append(scritta(x0, y - 8, s, c, 15, a='start', **altro))
        if k:
            prima = quote[k - 1][0]
            it.append(tratto([x0 + largo * q, y - 38, x0 + largo * q, y - 23], c, 1.6, **altro))
            it.append(scritta(x0 + largo * (q + prima) / 2, y + 17, 'h(Q)', c, 15, i=True, **altro))
    it.append(scritta(x0 + largo * 0.2577, 202, T(en, 'chiave segreta', 'secret key'), 'ax', 15, parte='r'))
    return dict(w=420, h=214, items=it)


@fig
def treresidistanza(en):
    p = Piano(58, 20, 340 / 300, 19)
    plob = lambda L: math.log10(-math.log2(1 - 10 ** (-0.02 * max(L, 1))))  # noqa: E731
    it = [tratto([58, 20, 58, 20 + 19 * 9], 'muted', 1.4), tratto([58, 191, 400, 191], 'muted', 1.4)]
    it.append(dict(t='poly', pts=[p.p(x, plob(x)) for x in range(20, 301, 10)], c='muted', w=2.2, parte='m'))
    esca = ((0, -1.583), (50, -2.592), (100, -3.597), (150, -4.633), (180, -5.37), (200, -6.18), (207, -7.2))
    sola = ((0, -2.12), (20, -2.93), (40, -3.76), (60, -4.63), (75, -5.4), (84, -6.3), (87, -7.2))
    it.append(dict(t='poly', pts=[p.p(*q) for q in esca], c='force', w=3, parte='e'))
    it.append(dict(t='poly', pts=[p.p(*q) for q in sola], c='accent', w=3, parte='s'))
    for L in (0, 100, 200, 300):
        it.append(scritta(p.X(L), 210, f'{L} km' if L else '0', 'muted', 14))
    for v, s in ((0, '1'), (-3, '10⁻³'), (-6, '10⁻⁶'), (-9, '10⁻⁹')):
        it.append(scritta(50, p.Y(v) + 5, s, 'muted', 14, a='end'))
    it.append(scritta(330, 84, T(en, 'limite della fibra', 'limit of the fibre'), 'muted', 14, parte='m'))
    it.append(scritta(300, 156, T(en, 'stati esca', 'decoy states'), 'force', 15, a='start', parte='e'))
    it.append(scritta(138, 172, T(en, 'senza', 'without'), 'accent', 15, a='end', parte='s'))
    return dict(w=432, h=222, items=it)


# ----------------------------------------------------------------- reticoli


def reticolo(u, v, x0, x1, y0, y1):
    """I punti del reticolo generato da u e v che cadono nella finestra."""
    return [
        (i * u[0] + j * v[0], i * u[1] + j * v[1])
        for i in range(-20, 21)
        for j in range(-20, 21)
        if x0 <= i * u[0] + j * v[0] <= x1 and y0 <= i * u[1] + j * v[1] <= y1
    ]


@fig
def duebasiunreticolo(en):
    p = Piano(96, 176, 25)
    it = [p.punto(x, y, 'muted', 3) for x, y in reticolo((3, 1), (1, 2), -3.2, 13.2, -0.6, 5.6)]
    for (a, b), c, parte in ((((3, 1), (1, 2)), 'force', 'b'), (((10, 5), (7, 4)), 'accent', 'l')):
        s = (a[0] + b[0], a[1] + b[1])
        if parte == 'b':
            it.append(p.spezzata([a, s, b], c, 1.5, dash='4 4', parte=parte))
        for w in (a, b):
            it.append(p.freccia(0, 0, *w, c, 3, parte=parte))
    it.append(p.punto(0, 0, 'ax', 5))
    it.append(scritta(p.X(3) + 8, p.Y(1) + 20, T(en, 'base corta', 'short basis'), 'force', 15, a='start', parte='b'))
    it.append(scritta(p.X(4.5), p.Y(4.85), T(en, 'base lunga', 'long basis'), 'accent', 15, a='end', parte='l'))
    return dict(w=436, h=204, items=it)


@fig
def equazionicondisturbo(en):
    # tre rette larghe nel piano dei segreti possibili: si incontrano in una sola zona
    it = []
    cx, cy, L = 128, 108, 104
    it.append(riquadro(cx - 92, cy - 84, 184, 168, 'muted'))
    for g, c, parte in ((20, 'force', 'a'), (82, 'force2', 'a'), (142, 'accent', 'a')):
        a = math.radians(g)
        dx, dy = math.cos(a), math.sin(a)
        mezza = 9
        q = [
            [round(cx + s * L * dx - t * mezza * dy, 1), round(cy - s * L * dy - t * mezza * dx, 1)]
            for s, t in ((-0.78, 1), (0.78, 1), (0.78, -1), (-0.78, -1), (-0.78, 1))
        ]
        it.append(dict(t='poly', pts=q, c=c, w=1.8, parte=parte))
    it.append(macchia(cx, cy, 6, 'ax', parte='s'))
    it.append(scritta(cx, 210, T(en, 'segreti possibili', 'possible secrets'), 'muted', 14.5))
    for y, s, c, parte in (
        (58, T(en, 'ogni equazione', 'every equation'), 'force', 'a'),
        (78, T(en, 'è una striscia', 'is a strip'), 'force', 'a'),
        (124, T(en, 'il segreto sta', 'the secret lies'), 'ax', 's'),
        (144, T(en, 'in tutte', 'in all of them'), 'ax', 's'),
    ):
        it.append(scritta(250, y, s, c, 15, a='start', parte=parte))
    return dict(w=420, h=222, items=it)


@fig
def mezzogiro(en):
    cx, cy, r = 128, 116, 84
    it = [dict(t='poly', pts=tondo(cx, cy, r, 72), c='muted', w=1.8)]
    it.append(tratto([cx - r - 10, cy, cx + r + 10, cy], 'muted', 1.4, dash='5 4'))

    def arco(da, a, c, parte):
        pts = [
            [round(cx + r * math.sin(math.radians(g)), 1), round(cy - r * math.cos(math.radians(g)), 1)]
            for g in range(da, a + 1, 3)
        ]
        return dict(t='poly', pts=pts, c=c, w=7, parte=parte)

    it.append(arco(-36, 36, 'force', 'z'))
    it.append(arco(144, 216, 'accent', 'u'))
    it.append(scritta(cx, cy - r + 28, '0', 'force', 17, parte='z'))
    it.append(scritta(cx, cy + r - 16, 'q/2', 'accent', 17, parte='u'))
    for y, s, c, parte in (
        (58, T(en, 'bit 0: soltanto', 'bit 0: only'), 'force', 'z'),
        (78, T(en, 'l’errore', 'the error'), 'force', 'z'),
        (160, T(en, 'bit 1: l’errore', 'bit 1: the error'), 'accent', 'u'),
        (180, T(en, 'più mezzo giro', 'plus half a turn'), 'accent', 'u'),
    ):
        it.append(scritta(252, y, s, c, 15, a='start', parte=parte))
    it.append(scritta(252, 121, T(en, 'confine: q/4 e 3q/4', 'border: q/4 and 3q/4'), 'muted', 14, a='start'))
    return dict(w=420, h=226, items=it)


@fig
def unacolonnabasta(en):
    n, L, it = 5, 30, []
    for (x0, struttura), s in zip(
        ((26, False), (236, True)),
        (T(en, 'matrice qualunque', 'any matrix'), T(en, 'matrice di un polinomio', 'matrix of a polynomial')),
        strict=True,
    ):
        for i in range(n):
            for j in range(n):
                giu = i >= j
                c = 'muted' if not struttura else ('force' if giu else 'accent')
                parte = {} if not struttura else {'parte': 'p' if giu else 'r'}
                x, y = x0 + L * j, 40 + L * i
                it.append(riquadro(x, y, L - 3, L - 3, c, **parte))
                if struttura:
                    k = (i - j) % n
                    nome = 'a' + '₀₁₂₃₄'[k]
                    it.append(scritta(x + 13.5, y + 18.5, nome if giu else '−' + nome, c, 12, **parte))
                else:
                    it.append(scritta(x + 13.5, y + 18.5, '48152 71936 25814 73951 60437'.split()[i][j], c, 13))
        it.append(scritta(x0 + 74, 26, s, 'ax', 14.5))
    it.append(scritta(100, 212, T(en, '25 numeri', '25 numbers'), 'muted', 15))
    it.append(scritta(310, 212, T(en, '5 numeri', '5 numbers'), 'force', 15, parte='p'))
    return dict(w=420, h=224, items=it)


# ----------------------------------------------------------------- standard e migrazione


@fig
def treduratesuunalinea(en):
    x = lambda t: 30 + 18.4 * t  # noqa: E731
    it = [freccia([x(0), 150, x(20.6), 150], 'muted', 2)]
    for a, b, y, s, c, parte in (
        (0, 8, 42, T(en, 'migrazione', 'migration'), 'force', 'm'),
        (8, 18, 82, T(en, 'segreto', 'secrecy'), 'force2', 's'),
    ):
        it.append(dict(t='rect', p=[x(a), y, round(x(b) - x(a), 1), 22], c=c, parte=parte))
        it.append(scritta(x(a), y - 8, s, c, 15, a='start', parte=parte))
    it.append(tratto([x(13), 24, x(13), 158], 'accent', 2.4, dash='6 4', parte='q'))
    it.append(
        scritta(x(13) + 8, 34, T(en, 'arriva la macchina', 'the machine arrives'), 'accent', 15, a='start', parte='q')
    )
    it.append(dict(t='rect', p=[x(13), 122, round(x(18) - x(13), 1), 14], c='accent', parte='e'))
    it.append(scritta(x(18) + 6, 134, T(en, 'esposto', 'exposed'), 'accent', 14.5, a='start', parte='e'))
    for t, s in ((0, T(en, 'oggi', 'today')), (8, 'm'), (13, 'q'), (18, 'm + s')):
        it.append(tratto([x(t), 145, x(t), 155], 'muted', 1.6))
        it.append(scritta(x(t), 174, s, 'muted', 14.5, i=t > 0))
    return dict(w=440, h=188, items=it)


@fig
def lavoroeprofondita(en):
    p = Piano(64, 196, 340 / 70, 160 / 90)
    X = lambda d: d - 30  # noqa: E731
    Y = lambda g: g - 60  # noqa: E731
    it = [tratto([64, 196, 408, 196], 'muted', 1.4), tratto([64, 196, 64, 22], 'muted', 1.4)]
    it.append(p.linea(0, Y(143), 70, Y(143), 'force', 2.6, parte='o'))
    it.append(p.spezzata([(X(30), Y(127)), (X(78.5), Y(78.5)), (X(100), Y(78.5))], 'accent', 3, parte='g'))
    it.append(p.punto(X(78.5), Y(78.5), 'accent', 6, parte='u'))
    for d in (40, 64, 96):
        it.append(tratto([p.X(X(d)), 192, p.X(X(d)), 200], 'muted', 1.4))
        it.append(scritta(p.X(X(d)), 215, '2' + ''.join('⁰¹²³⁴⁵⁶⁷⁸⁹'[int(c)] for c in str(d)), 'muted', 15))
    for g in (80, 110, 143):
        it.append(scritta(56, p.Y(Y(g)) + 5, '2' + ''.join('⁰¹²³⁴⁵⁶⁷⁸⁹'[int(c)] for c in str(g)), 'muted', 15, a='end'))
    it.append(
        scritta(400, p.Y(Y(143)) - 9, T(en, 'attacco ordinario', 'ordinary attack'), 'force', 15, a='end', parte='o')
    )
    it.append(scritta(168, 96, T(en, 'ricerca di Grover', 'Grover search'), 'accent', 15, a='start', parte='g'))
    it.append(scritta(404, 236, T(en, 'porte in fila', 'gates in a row'), 'muted', 14, a='end'))
    it.append(scritta(70, 18, T(en, 'porte in tutto', 'gates in all'), 'muted', 14, a='start'))
    return dict(w=424, h=246, items=it)


@fig
def catenaasensounico(en):
    it, y = [], 84
    nomi = ('x₀', 'x₁', 'x₂', 'x₃', 'x₄')
    for k, s in enumerate(nomi):
        x = 40 + 86 * k
        c, parte = ('muted', None) if k < 2 else ('force', 'f') if k == 2 else ('force2', 'v')
        altro = {'parte': parte} if parte else {}
        it.append(riquadro(x - 24, y - 20, 48, 40, c, **altro))
        it.append(scritta(x, y + 6, s, c if parte else 'muted', 17, i=True, **altro))
        if k < 4:
            it.append(freccia([x + 27, y, x + 58, y], 'muted', 2.2))
            it.append(scritta(x + 42, y - 10, 'H', 'muted', 14, i=True))
    it.append(scritta(40, 128, T(en, 'segreto', 'secret'), 'muted', 14.5))
    it.append(scritta(212, 128, T(en, 'firma', 'signature'), 'force', 15, parte='f'))
    it.append(scritta(384, 128, T(en, 'pubblico', 'public'), 'force2', 15, parte='v'))
    it.append(freccia([222, 46, 370, 46], 'force2', 2.4, parte='v'))
    it.append(scritta(298, 36, T(en, 'chiunque', 'anyone'), 'force2', 14.5, parte='v'))
    it.append(freccia([198, 46, 60, 46], 'accent', 2.4, dash='6 4', parte='n'))
    it.append(scritta(126, 36, T(en, 'nessuno', 'nobody'), 'accent', 14.5, parte='n'))
    return dict(w=424, h=140, items=it)


@fig
def alberodiimpronte(en):
    it = []
    X = lambda liv, k: 32 + (k + 0.5) * 360 / 2**liv  # noqa: E731
    Y = lambda liv: 34 + 48 * liv  # noqa: E731
    cammino = {(3, 2), (2, 1), (1, 0), (0, 0)}
    fratelli = {(3, 3), (2, 0), (1, 1)}
    for liv in range(3):
        for k in range(2**liv):
            for f in (2 * k, 2 * k + 1):
                su = (liv + 1, f) in cammino
                altro = {'parte': 'c'} if su else {}
                it.append(
                    tratto(
                        [X(liv, k), Y(liv), X(liv + 1, f), Y(liv + 1)],
                        'force' if su else 'muted',
                        2.6 if su else 1.3,
                        **altro,
                    )
                )
    for liv in range(4):
        for k in range(2**liv):
            q = (liv, k)
            c, parte = ('force', 'c') if q in cammino else ('accent', 's') if q in fratelli else ('muted', None)
            it.append(macchia(X(liv, k), Y(liv), 9, c, **({'parte': parte} if parte else {})))
    it.append(scritta(X(0, 0) + 18, 32, T(en, 'radice pubblica', 'public root'), 'force', 15, a='start', parte='c'))
    it.append(scritta(X(3, 2), 204, T(en, 'chiave usata', 'key used'), 'force', 14.5, parte='c'))
    it.append(
        scritta(392, 204, T(en, 'impronte allegate', 'attached fingerprints'), 'accent', 14.5, a='end', parte='s')
    )
    return dict(w=424, h=216, items=it)


@fig
def duesegretiunachiave(en):
    it = []
    for y, s, c, parte in ((28, 'X25519', 'force', 'x'), (104, 'ML-KEM-768', 'accent', 'k')):
        it.append(riquadro(18, y, 126, 44, c, parte=parte))
        it.append(scritta(81, y + 28, s, c, 15, parte=parte))
        it.append(freccia([150, y + 22, 212, 88 if y < 60 else 92], c, 2.6, parte=parte))
    it.append(riquadro(220, 68, 62, 44, 'muted'))
    it.append(scritta(251, 97, 'H', 'ax', 19, i=True))
    it.append(freccia([288, 90, 338, 90], 'force2', 3, parte='c'))
    it.append(scritta(374, 96, 'K', 'force2', 22, i=True, parte='c'))
    it.append(scritta(81, 18, T(en, 'cade con Shor', 'falls to Shor'), 'force', 14, parte='x'))
    it.append(scritta(81, 168, T(en, 'giovane', 'young'), 'accent', 14, parte='k'))
    it.append(
        scritta(
            300,
            142,
            T(en, 'basta che uno dei due regga', 'it is enough that either holds'),
            'force2',
            14.5,
            parte='c',
        )
    )
    return dict(w=424, h=180, items=it)
