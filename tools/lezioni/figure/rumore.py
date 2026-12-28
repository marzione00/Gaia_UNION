"""Le figure di rumore e hardware: miscele, macchine, codici correttori (3.19.0)."""

import math

from .base import Piano, T, fig
from .circuiti import cnot, filo, misuratore, tondo
from .neurali import freccia, riquadro, tratto
from .statistica import scritta


def sezione(cx, cy, r, nomi=True):
    """La sezione verticale della sfera di Bloch: cerchio, due assi, i nomi dei quattro stati."""
    it = [
        dict(t='poly', pts=tondo(cx, cy, r, 60), c='muted', w=1.8),
        tratto([cx - r, cy, cx + r, cy], 'muted', 1),
        tratto([cx, cy - r, cx, cy + r], 'muted', 1),
    ]
    if nomi:
        for x, y, s in ((0, -r - 9, '|0⟩'), (0, r + 20, '|1⟩'), (r + 18, 5, '|+⟩'), (-r - 18, 5, '|−⟩')):
            it.append(scritta(cx + x, cy + y, s, 'muted', 14))
    return it


def sulbordo(cx, cy, r, gradi, quanto=1.0):
    """Il punto a un certo angolo dalla verticale."""
    a = math.radians(gradi)
    return [round(cx + quanto * r * math.sin(a), 1), round(cy - quanto * r * math.cos(a), 1)]


def macchia(x, y, r, c, **altro):
    return dict(t='circle', p=[x, y, r], c=c, **altro)


def ovale(cx, cy, a, b, passi=48):
    return [
        [round(cx + a * math.cos(2 * math.pi * k / passi), 1), round(cy + b * math.sin(2 * math.pi * k / passi), 1)]
        for k in range(passi + 1)
    ]


# ----------------------------------------------------------------- miscele


@fig
def duericetteunpunto(en):
    cx, cy, r = 134, 126, 92
    it = sezione(cx, cy, r)
    for (a, b), c, parte in (((60, -60), 'force', 'a'), ((0, 180), 'accent', 'b')):
        p, q = sulbordo(cx, cy, r, a), sulbordo(cx, cy, r, b)
        it.append(tratto([*p, *q], c, 2.4, dash='5 4', parte=parte))
        it += [macchia(*p, 6, c, parte=parte), macchia(*q, 6, c, parte=parte)]
    it.append(macchia(cx, cy - r / 2, 8, 'force2', parte='r'))
    for y, s, c, parte in (
        (66, T(en, 'metà e metà', 'half and half'), 'force', 'a'),
        (112, T(en, 'tre quarti |0⟩,', 'three quarters |0⟩,'), 'accent', 'b'),
        (132, T(en, 'un quarto |1⟩', 'one quarter |1⟩'), 'accent', 'b'),
        (178, T(en, 'lo stesso punto', 'the same point'), 'force2', 'r'),
    ):
        it.append(scritta(276, y, s, c, 15, a='start', parte=parte))
    return dict(w=432, h=256, items=it)


@fig
def righechesimoltiplicano(en):
    # la tabella delle ampiezze a sinistra, la matrice densità della metà di sinistra a destra
    it = [scritta(92, 26, T(en, 'ampiezze', 'amplitudes'), 'muted', 14)]
    righe = (('a', 'b', 'force', 'u'), ('c', 'd', 'accent', 'v'))
    for i, (p, q, c, parte) in enumerate(righe):
        y = 44 + 52 * i
        it.append(riquadro(38, y, 108, 44, c, parte=parte))
        for j, s in enumerate((p, q)):
            it.append(scritta(65 + 54 * j, y + 29, s, 'ax', 21, i=True, parte=parte))
        it.append(scritta(22, y + 28, str(i), 'muted', 15))
    it.append(freccia([162, 92, 206, 92], 'muted', 2))
    it.append(scritta(318, 26, T(en, 'metà di sinistra', 'left half'), 'muted', 14))
    celle = (
        (0, 0, 'a² + b²', 'force', 'u'),
        (0, 1, 'ac + bd', 'force2', 'm'),
        (1, 0, 'ac + bd', 'force2', 'm'),
        (1, 1, 'c² + d²', 'accent', 'v'),
    )
    for i, j, s, c, parte in celle:
        it.append(riquadro(222 + 98 * j, 44 + 52 * i, 92, 44, c, parte=parte))
        it.append(scritta(268 + 98 * j, 72 + 52 * i, s, 'ax', 17, i=True, parte=parte))
    return dict(w=428, h=160, items=it)


@fig
def trepalleschiacciate(en):
    r = 50
    it = []
    casi = (
        (74, (1.0, 0.45), 0, T(en, 'scambio', 'flip'), 'force', 'x'),
        (220, (0.45, 1.0), 0, T(en, 'segno', 'sign'), 'accent', 'z'),
        (366, (0.72, 0.52), 0.48, T(en, 'caduta', 'decay'), 'force2', 'c'),
    )
    for cx, (a, b), su, nome, c, parte in casi:
        it += sezione(cx, 78, r, nomi=False)
        it.append(dict(t='poly', pts=ovale(cx, 78 - su * r, a * r, b * r), c=c, w=3, parte=parte))
        it.append(scritta(cx, 20, '|0⟩', 'muted', 13.5))
        it.append(scritta(cx, 146, '|1⟩', 'muted', 13.5))
        it.append(scritta(cx, 172, nome, c, 15.5, parte=parte))
    return dict(w=440, h=184, items=it)


@fig
def ventagliochesirichiude(en):
    r, it = 44, []
    passi = (
        (62, (0,) * 5, T(en, 'partenza', 'start'), 'muted', None),
        (172, (-72, -36, 0, 36, 72), T(en, 'si aprono', 'they spread'), 'force', 'a'),
        (282, (72, 36, 0, -36, -72), T(en, 'si ribaltano', 'they flip'), 'accent', 'p'),
        (392, (0,) * 5, T(en, 'si ritrovano', 'they meet'), 'force2', 'r'),
    )
    for k, (cx, angoli, nome, c, parte) in enumerate(passi):
        altro = dict(parte=parte) if parte else {}
        it.append(dict(t='poly', pts=tondo(cx, 62, r, 40), c='muted', w=1.4))
        for j, a in enumerate(angoli):
            t = math.radians(a)
            punta = [round(cx + 0.9 * r * math.cos(t), 1), round(62 - 0.9 * r * math.sin(t), 1)]
            grossa = j in (0, 4) and a
            it.append(tratto([cx, 62, *punta], c if parte else 'ax', 3 if grossa else 2, **altro))
            if j == 4 and a:
                it.append(macchia(*punta, 5.5, c, **altro))
        it.append(scritta(cx, 130, nome, c if parte else 'ax', 14.5, **altro))
        if k < 3:
            it.append(freccia([cx + r + 5, 62, cx + r + 19, 62], 'muted', 1.8))
    return dict(w=454, h=146, items=it)


# ----------------------------------------------------------------- macchine


@fig
def saltoecalore(en):
    it = []
    casi = (
        (24, 30, 10, T(en, 'freddo: tutti in 0', 'cold: all in 0')),
        (240, 5, 96, T(en, 'caldo: metà e metà', 'hot: half and half')),
    )
    for x, sotto, calore, nome in casi:
        su, giu = 44, 136
        it += [tratto([x, su, x + 104, su], 'ax', 3), tratto([x, giu, x + 104, giu], 'ax', 3)]
        it += [scritta(x - 12, su + 5, '1', 'muted', 14), scritta(x - 12, giu + 5, '0', 'muted', 14)]
        it.append(freccia([x + 52, giu - 14, x + 52, su + 5], 'force', 2.4, parte='s'))
        it.append(scritta(x + 72, 94, 'hf', 'force', 16, i=True, parte='s'))
        it.append(dict(t='rect', p=[x + 126, giu - calore, 34, calore], c='accent', r=3, parte='k'))
        it.append(scritta(x + 143, giu + 20, 'kT', 'accent', 15, i=True, parte='k'))
        for k in range(10):
            sopra = k >= (10 if sotto == 30 else 5)
            it.append(macchia(x + 7 + 10 * k, (su if sopra else giu) - 7, 4, 'force2'))
        it.append(scritta(x + 78, 182, nome, 'ax', 14.5))
    return dict(w=428, h=194, items=it)


@fig
def concaconscalini(en):
    # livelli di un transmon con EJ/EC = 20: valori calcolati con src/frontiera/quantistica/macchine.js
    livelli, ej = (-3.484, -0.596, 1.929, 4.05), 5.0
    p = Piano(128, 128, 30, 17)
    it = [
        p.curva(lambda x: -ej + ej * x * x / 2, -1.99, 1.99, 'muted', 1.8, dash='5 4', parte='c'),
        p.curva(lambda x: -ej * math.cos(x), -math.pi, math.pi, 'ax', 2.6),
    ]
    for k, e in enumerate(livelli[:3]):
        m = math.acos(-e / ej)
        it.append(p.linea(-m, e, m, e, 'force' if k < 2 else 'muted', 3 if k < 2 else 2))
        it.append(p.testo(-m, e, str(k), 'ax', 14, dx=-12, dy=5))
    x = 252
    it += [
        freccia([x, p.Y(livelli[0]), x, p.Y(livelli[1])], 'force', 3, parte='a'),
        freccia([x, p.Y(livelli[1]), x, p.Y(livelli[2])], 'accent', 3, parte='b'),
        scritta(x + 14, (p.Y(livelli[0]) + p.Y(livelli[1])) / 2 + 5, '2,89 GHz', 'force', 15, a='start', parte='a'),
        scritta(x + 14, (p.Y(livelli[1]) + p.Y(livelli[2])) / 2 + 5, '2,52 GHz', 'accent', 15, a='start', parte='b'),
        scritta(262, 28, T(en, 'molla: scalini uguali', 'spring: equal steps'), 'muted', 14, a='start', parte='c'),
    ]
    for e in it:
        if en and e.get('s') in ('2,89 GHz', '2,52 GHz'):
            e['s'] = e['s'].replace(',', '.')
    return dict(w=428, h=226, items=it)


@fig
def livelloproibito(en):
    it = []
    casi = ((30, 46, T(en, 'lontani', 'far apart')), (244, 18, T(en, 'vicini', 'close')))
    for x, rr, nome in casi:
        lontani = x == 30
        gg, w = 170, 108
        it += [tratto([x + 30, gg, x + 96, gg], 'ax', 3), scritta(x + 12, gg + 5, 'gg', 'ax', 15, i=True)]
        it += [tratto([x + 30, w, x + 96, w], 'ax', 3), scritta(x + 12, w + 5, 'W', 'ax', 15, i=True)]
        it += [tratto([x + 30, rr, x + 96, rr], 'force3', 3), scritta(x + 12, rr + 5, 'rr', 'force3', 15, i=True)]
        it.append(freccia([x + 63, gg - 4, x + 63, w + 4], 'force', 3, parte='o'))
        it.append(scritta(x + 78, 144, '√2 Ω', 'force', 14.5, a='start', parte='o'))
        if lontani:
            it.append(freccia([x + 63, w - 4, x + 63, rr + 4], 'force', 3))
        else:
            it.append(tratto([x + 30, 46, x + 96, 46], 'muted', 1.6, dash='4 4'))
            it.append(freccia([x + 63, w - 4, x + 63, 50], 'muted', 2.4))
            it.append(freccia([x + 112, 46, x + 112, rr + 1], 'accent', 2.4, parte='v'))
            it.append(scritta(x + 124, 38, 'V = C₆/r⁶', 'accent', 15, i=True, a='start', parte='v'))
        it.append(scritta(x + 63, 204, nome, 'ax', 15))
    return dict(w=452, h=216, items=it)


@fig
def curvachescende(en):
    p = Piano(56, 182, 0.62, 150)
    it = p.assi(0, 520, 0, 1.06)
    for v, s in ((0.5, '½'), (1, '1')):
        it.append(scritta(40, p.Y(v) + 5, s, 'muted', 14))
    it.append(p.linea(0, 0.5, 520, 0.5, 'muted', 1.2, dash='4 4'))
    for r, c, parte, y in ((0.0008, 'force', 'a', 0.86), (0.005, 'accent', 'b', 0.62)):
        it.append(p.curva(lambda m, r=r: 0.5 + 0.42 * (1 - 2 * r) ** m, 0, 520, c, 3, parte=parte))
        for m in range(0, 521, 65):
            sale = 0.012 * math.sin(m * 1.7 + 40 * r)
            it.append(p.punto(m, 0.5 + 0.42 * (1 - 2 * r) ** m + sale, c, 4, parte=parte))
        it.append(
            p.testo(528, 0.5 + 0.42 * (1 - 2 * r) ** 520, f'r = {r}', c, 14.5, dx=2, dy=5, a='start', parte=parte)
        )
    it.append(tratto([p.X(0), p.Y(1), p.X(60), p.Y(1)], 'force2', 1.6, dash='4 3', parte='l'))
    it.append(freccia([p.X(9), p.Y(1), p.X(9), p.Y(0.925)], 'force2', 2.4, parte='l'))
    it.append(
        scritta(p.X(68), p.Y(1) + 5, T(en, 'errore di lettura', 'reading error'), 'force2', 14, a='start', parte='l')
    )
    it.append(scritta(p.X(260), 206, T(en, 'porte in fila', 'gates in a row'), 'muted', 14))
    for e in it:
        if not en and str(e.get('s', '')).startswith('r = '):
            e['s'] = e['s'].replace('.', ',')
    return dict(w=468, h=218, items=it)


# ----------------------------------------------------------------- codici


@fig
def dueparita(en):
    ys = [34, 74, 114, 164, 204]
    it = []
    for k, y in enumerate(ys):
        it += filo(40, 398 if k < 3 else 336, y, ('2', '1', '0', 'a', 'b')[k])
    it += cnot(74, ys[0], ys[1], 'force', parte='c') + cnot(104, ys[0], ys[2], 'force', parte='c')
    it.append(dict(t='rect', p=[134, 18, 40, 112], c='body', r=6))
    it.append(riquadro(134, 18, 40, 112, 'force3', parte='e'))
    it.append(scritta(154, 80, '?', 'force3', 22, parte='e'))
    for x, da, su in ((206, 0, 3), (234, 1, 3), (270, 1, 4), (298, 2, 4)):
        it += cnot(x, ys[da], ys[su], 'accent', parte='d')
    it += misuratore(336, ys[3], 'force2', parte='m') + misuratore(336, ys[4], 'force2', parte='m')
    it.append(scritta(366, ys[3] + 5, '2 ⊕ 1', 'force2', 15, a='start', parte='m'))
    it.append(scritta(366, ys[4] + 5, '1 ⊕ 0', 'force2', 15, a='start', parte='m'))
    return dict(w=430, h=228, items=it)


@fig
def treblocchiditre(en):
    it = []
    for b in range(3):
        y = 44 + 62 * b
        it.append(riquadro(26, y - 24, 210, 48, 'muted', r=10))
        for k in range(3):
            x = 58 + 73 * k
            if k < 2:
                it.append(tratto([x + 16, y, x + 57, y], 'force', 3, parte='i'))
            it.append(dict(t='circle', p=[x, y, 15], c='body'))
            it.append(dict(t='poly', pts=tondo(x, y, 15), c='ax', w=1.8))
            it.append(scritta(x, y + 5, str(8 - 3 * b - k), 'ax', 14.5))
    for k in range(2):
        y = 44 + 62 * k
        it.append(
            dict(t='poly', pts=[[240, y + 8], [262, y + 8], [262, y + 54], [240, y + 54]], c='accent', w=3, parte='f')
        )
    for y, s, c, parte in (
        (40, T(en, 'uguali?', 'equal?'), 'force', 'i'),
        (60, T(en, 'due volte per blocco', 'twice per block'), 'force', 'i'),
        (126, T(en, 'stesso segno?', 'same sign?'), 'accent', 'f'),
        (146, T(en, 'due volte in tutto', 'twice in all'), 'accent', 'f'),
    ):
        it.append(scritta(282, y, s, c, 14.5, a='start', parte=parte))
    return dict(w=436, h=212, items=it)


@fig
def triangolodisette(en):
    posti = [(236, 206), (40, 206), (138, 206), (138, 28), (187, 117), (89, 117), (138, 147)]
    zone = (((4, 5, 7, 6), 'force', 'a'), ((2, 6, 7, 3), 'accent', 'b'), ((1, 3, 7, 5), 'force3', 'c'))
    it = []
    for z, c, parte in zone:
        pts = [list(posti[n - 1]) for n in z]
        it.append(dict(t='poly', pts=[*pts, pts[0]], c=c, fill=True, parte=parte))
    for k, (x, y) in enumerate(posti):
        it.append(dict(t='circle', p=[x, y, 14], c='body'))
        it.append(dict(t='poly', pts=tondo(x, y, 14), c='ax', w=1.8))
        it.append(scritta(x, y + 5, str(k + 1), 'ax', 14.5))
    for k, (riga, c, parte) in enumerate(
        (('4 5 6 7', 'force', 'a'), ('2 3 6 7', 'accent', 'b'), ('1 3 5 7', 'force3', 'c'))
    ):
        y = 72 + 44 * k
        it.append(scritta(290, y, riga, c, 17, a='start', parte=parte))
        it.append(scritta(372, y, ('1··', '·1·', '··1')[k], 'muted', 17, a='start', parte=parte))
    return dict(w=420, h=232, items=it)


@fig
def filadierrori(en):
    # superficie di distanza 5: una fila di tre X accende soltanto le domande ai due capi
    d, passo, x0, y0 = 5, 46, 40, 34
    posto = lambda r, c: (x0 + passo * c, y0 + passo * r)  # noqa: E731
    it, errori = [], ((1, 1), (2, 2), (3, 2))
    luci = []
    for i in range(d + 1):
        for j in range(d + 1):
            pari = (i + j) % 2 == 0
            dentro = 0 < i < d and 0 < j < d
            fianco = j in (0, d) and 0 < i < d
            if not (pari and (dentro or fianco)):
                continue
            (xa, ya), (xb, yb) = posto(i - 1, max(0, j - 1)), posto(i, min(d - 1, j))
            xa, xb = xa - (18 if j == 0 else 0), xb + (18 if j == d else 0)
            vicini = [(i - 1, j - 1), (i - 1, j), (i, j - 1), (i, j)]
            accesa = sum(v in errori for v in vicini) % 2
            it.append(riquadro(xa, ya, xb - xa, yb - ya, 'force', r=2, vuoto=False, parte='d'))
            if accesa:
                luci.append(((xa + xb) / 2, (ya + yb) / 2))
    for r in range(d):
        for c in range(d):
            x, y = posto(r, c)
            guasto = (r, c) in errori
            it.append(dict(t='circle', p=[x, y, 12], c='body'))
            if guasto:
                it.append(dict(t='poly', pts=tondo(x, y, 12), c='force3', w=3.4, parte='x'))
                it.append(scritta(x, y + 5, 'X', 'force3', 15, parte='x'))
            else:
                it.append(dict(t='poly', pts=tondo(x, y, 12), c='ax', w=1.6))
    for x, y in luci:
        it.append(macchia(x, y, 8, 'accent', parte='l'))
    for y, s, c, parte in (
        (66, T(en, 'una domanda', 'one question'), 'force', 'd'),
        (86, T(en, 'ogni quattro qubit', 'every four qubits'), 'force', 'd'),
        (128, T(en, 'una fila di errori', 'a chain of errors'), 'force3', 'x'),
        (170, T(en, 'due luci, ai capi', 'two lights, at the ends'), 'accent', 'l'),
    ):
        it.append(scritta(272, y, s, c, 14.5, a='start', parte=parte))
    return dict(w=432, h=252, items=it)
