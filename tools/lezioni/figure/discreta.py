"""Le figure di logica e matematica discreta (3.8.0)."""

import math
from itertools import combinations

from .base import Piano, T, cerchio, fig


def riquadro(x, y, w, h, c='ax', spesso=2, **altro):
    """Il contorno di un rettangolo dato da un vertice e dai lati."""
    return dict(t='poly', pts=[[x, y], [x + w, y], [x + w, y + h], [x, y + h]], close=True, c=c, w=spesso, **altro)


def scritta(x, y, s, c='ax', size=16, **altro):
    return dict(t='text', p=[x, y], s=s, c=c, size=size, **altro)


def nodo(x, y, s, c='ax', r=17, pieno='body', size=16, **altro):
    """Un cerchio con il suo nome."""
    return [
        dict(t='circle', p=[x, y, r], c=pieno, **altro),
        dict(t='poly', pts=cerchio(x, y, r), close=True, c=c, w=2.2, **altro),
        scritta(x, y + 5.5, s, c, size, **altro),
    ]


def ramo(x1, y1, x2, y2, c='muted', w=2, r=17, **altro):
    """Il tratto fra due nodi, da bordo a bordo."""
    d = math.hypot(x2 - x1, y2 - y1)
    ux, uy = (x2 - x1) / d, (y2 - y1) / d
    p = [x1 + ux * r, y1 + uy * r, x2 - ux * r, y2 - uy * r]
    return dict(t='line', p=[round(v, 1) for v in p], c=c, w=w, **altro)


@fig
def dentro(en):
    q, p = cerchio(196, 122, 104), cerchio(172, 136, 54)
    goccia = lambda x, y, c, k: dict(t='circle', p=[x, y, 4.5], c=c, parte=k)
    it = [
        riquadro(12, 10, 396, 224, 'force3', 2, parte='f'),
        dict(t='poly', pts=q, close=True, c='force2', w=3, parte='q'),
        dict(t='poly', pts=p, close=True, c='force', w=3, parte='p'),
        scritta(172, 129, T(en, 'piove', 'rain'), 'force', 17, parte='p'),
        scritta(196, 44, T(en, 'bagnata', 'wet'), 'force2', 17, parte='q'),
        scritta(356, 38, T(en, 'asciutta', 'dry'), 'force3', 17, parte='f'),
        goccia(158, 156, 'force', 'p'),
        goccia(190, 152, 'force', 'p'),
        goccia(262, 98, 'force2', 'q'),
        goccia(258, 160, 'force2', 'q'),
        goccia(346, 128, 'force3', 'f'),
        goccia(62, 206, 'force3', 'f'),
        scritta(322, 212, T(en, 'autobotte', 'water truck'), 'force2', 14, parte='q'),
        dict(t='line', p=[290, 200, 264, 168], c='force2', w=1.4, dash=True, parte='q'),
    ]
    return dict(w=420, h=244, items=it)


@fig
def righeecolonne(en):
    it = []
    for ox, piene, c, k, titolo in (
        (54, [(0, 1), (1, 3), (2, 0), (3, 1)], 'force', 'r', '∀x ∃y'),
        (258, [(0, 2), (1, 2), (2, 2), (3, 2)], 'force2', 'c', '∃y ∀x'),
    ):
        lato, oy = 34, 56
        it.append(scritta(ox + 2 * lato, 20, titolo, c, 18, parte=k))
        for i in range(4):
            it.append(scritta(ox - 16, oy + i * lato + 23, 'x' + '₁₂₃₄'[i], 'muted', 15))
            it.append(scritta(ox + i * lato + 17, oy - 9, 'y' + '₁₂₃₄'[i], 'muted', 15))
            for j in range(4):
                it.append(riquadro(ox + j * lato, oy + i * lato, lato, lato, 'muted', 1.2))
        for i, j in piene:
            it.append(dict(t='rect', p=[ox + j * lato + 5, oy + i * lato + 5, lato - 10, lato - 10], c=c, parte=k))
        if k == 'c':
            it.append(riquadro(ox + 2 * lato - 3, oy - 3, lato + 6, 4 * lato + 6, c, 2.6, parte=k))
    return dict(w=420, h=208, items=it)


@fig
def trestrade(en):
    casella = lambda x, y, s, c, k, w=76: [
        riquadro(x - w / 2, y - 20, w, 40, c, 2.2, parte=k),
        scritta(x, y + 6, s, c, 18, i=True, parte=k),
    ]
    freccia = lambda x1, y1, x2, y2, c, k: dict(t='arrow', p=[x1, y1, x2, y2], c=c, w=3, parte=k)
    it = [
        *casella(150, 40, 'p', 'force', 'd'),
        *casella(330, 40, 'q', 'force', 'd'),
        freccia(192, 40, 286, 40, 'force', 'd'),
        scritta(16, 45, T(en, 'diretta', 'direct'), 'force', 15, a='start', parte='d'),
        *casella(150, 110, '¬p', 'force2', 'c'),
        *casella(330, 110, '¬q', 'force2', 'c'),
        freccia(288, 110, 194, 110, 'force2', 'c'),
        scritta(16, 106, T(en, 'contro-', 'contra-'), 'force2', 15, a='start', parte='c'),
        scritta(16, 124, T(en, 'nominale', 'positive'), 'force2', 15, a='start', parte='c'),
        *casella(150, 180, 'p', 'force3', 'a'),
        *casella(330, 180, '¬q', 'force3', 'a'),
        freccia(192, 184, 224, 206, 'force3', 'a'),
        freccia(288, 184, 256, 206, 'force3', 'a'),
        dict(t='line', p=[228, 208, 252, 232], c='force4', w=4, parte='a'),
        dict(t='line', p=[252, 208, 228, 232], c='force4', w=4, parte='a'),
        scritta(16, 176, T(en, 'per', 'contra-'), 'force3', 15, a='start', parte='a'),
        scritta(16, 194, T(en, 'assurdo', 'diction'), 'force3', 15, a='start', parte='a'),
    ]
    return dict(w=420, h=244, items=it)


@fig
def alberoricerca(en):
    v, f = T(en, 'V', 'T'), 'F'
    it = [
        ramo(210, 32, 104, 108, 'force', 3, parte='v'),
        ramo(210, 32, 300, 122, 'force2', 3, parte='f'),
        *nodo(210, 32, 'a'),
        scritta(140, 62, v, 'force', 18, parte='v'),
        scritta(274, 62, f, 'force2', 18, parte='f'),
        scritta(104, 114, 'c  ∧  ¬c', 'force4', 18, parte='x'),
        dict(t='line', p=[90, 128, 118, 156], c='force4', w=4, parte='x'),
        dict(t='line', p=[118, 128, 90, 156], c='force4', w=4, parte='x'),
        scritta(104, 182, T(en, 'si torna indietro', 'go back'), 'force4', 14, parte='x'),
        *nodo(300, 122, 'b', 'force2', parte='f'),
        ramo(300, 122, 300, 188, 'force3', 3, parte='s'),
        scritta(318, 160, v, 'force3', 18, parte='s'),
        *nodo(300, 202, 'c', 'force3', parte='s'),
        scritta(330, 207, v, 'force3', 18, parte='s'),
        scritta(300, 242, T(en, 'soluzione', 'solution'), 'force3', 15, parte='s'),
        dict(t='arrow', p=[148, 150, 226, 60], c='muted', w=1.6, dash=True, parte='x'),
    ]
    return dict(w=420, h=252, items=it)


@fig
def ottozone(en):
    centri = {'A': (170, 100, 'force', 'a'), 'B': (250, 100, 'force2', 'b'), 'C': (210, 166, 'force3', 'c')}
    zone = {
        '100': (128, 84),
        '010': (292, 84),
        '001': (210, 212),
        '110': (210, 70),
        '101': (158, 146),
        '011': (262, 146),
        '111': (210, 122),
        '000': (356, 226),
    }
    it = [dict(t='poly', pts=cerchio(x, y, 78), close=True, c=c, w=3, parte=k) for x, y, c, k in centri.values()]
    it += [
        scritta(84, 40, 'A', 'force', 22, i=True, parte='a'),
        scritta(336, 40, 'B', 'force2', 22, i=True, parte='b'),
        scritta(116, 228, 'C', 'force3', 22, i=True, parte='c'),
    ]
    it += [scritta(x, y + 6, z, 'ax' if z in ('110', '101', '111') else 'muted', 17) for z, (x, y) in zone.items()]
    return dict(w=420, h=252, items=it)


@fig
def caselle(en):
    colori = ['force', 'force2', 'force3']
    x = lambda n: 34 + n * 44
    cx = lambda r: 80 + r * 130
    it = []
    for n in range(9):
        c = colori[n % 3]
        it.append(dict(t='arrow', p=[x(n), 58, round(cx(n % 3) + (n // 3 - 1) * 26, 1), 142], c=c, w=2, parte='f'))
        it += nodo(x(n), 40, str(n), c, parte='a')
    for r in range(3):
        it.append(riquadro(cx(r) - 52, 146, 104, 46, colori[r], 2.6, parte='q'))
        it.append(scritta(cx(r), 175, '  '.join(str(r + 3 * k) for k in range(3)), colori[r], 18, parte='q'))
        it.append(scritta(cx(r), 216, T(en, 'resto ', 'remainder ') + str(r), colori[r], 15, parte='q'))
    return dict(w=420, h=230, items=it)


@fig
def diagonale(en):
    righe = ['0110100', '1101001', '0001110', '1011010', '0100101', '1110011']
    lato, ox, oy = 38, 84, 14
    it = []
    for i, r in enumerate(righe):
        y = oy + i * 30
        it.append(scritta(50, y + 20, 's' + '₀₁₂₃₄₅'[i], 'force2', 18, i=True, parte='r'))
        for j, z in enumerate(r):
            diag = i == j
            x = ox + j * lato
            if diag:
                it.append(dict(t='poly', pts=cerchio(x + 19, y + 14, 14), close=True, c='force', w=2.6, parte='d'))
            it.append(scritta(x + 19, y + 20, z, 'force' if diag else 'force2', 18, parte='d' if diag else 'r'))
        it.append(scritta(ox + 7 * lato + 20, y + 18, '…', 'muted', 18))
    y = oy + 6 * 30 + 14
    it.append(dict(t='line', p=[36, y - 6, 384, y - 6], c='muted', w=1.4))
    it.append(scritta(50, y + 20, 't', 'force3', 20, i=True, parte='t'))
    for i, r in enumerate(righe):
        it.append(scritta(ox + i * lato + 19, y + 20, '10'[int(r[i])], 'force3', 20, parte='t'))
    it.append(scritta(ox + 6 * lato + 19, y + 18, '…', 'force3', 18, parte='t'))
    return dict(w=420, h=240, items=it)


@fig
def divisori(en):
    posti = {1: (210, 224), 2: (150, 164), 3: (270, 164), 4: (90, 100), 6: (210, 100), 12: (150, 36)}
    parti = {
        1: ('force', 'm'),
        2: ('ax', 'i'),
        3: ('ax', 'i'),
        4: ('force4', 'n'),
        6: ('force4', 'n'),
        12: ('force2', 'x'),
    }
    tratti = [(1, 2), (1, 3), (2, 4), (2, 6), (3, 6), (4, 12), (6, 12)]
    it = [ramo(*posti[a], *posti[b], 'force3', 2.6, 19, parte='i') for a, b in tratti]
    it.append(dict(t='line', p=[112, 100, 188, 100], c='force4', w=1.8, dash=True, parte='n'))
    for d, (x, y) in posti.items():
        it += nodo(x, y, str(d), parti[d][0], 19, size=18, parte=parti[d][1])
    it += [
        scritta(182, 42, T(en, 'massimo', 'maximum'), 'force2', 15, a='start', parte='x'),
        scritta(246, 230, T(en, 'minimo', 'minimum'), 'force', 15, a='start', parte='m'),
    ]
    return dict(w=420, h=256, items=it)


@fig
def strato(en):
    n, lato, ox, oy = 5, 32, 60, 14
    it = []
    for i in range(n + 1):
        for j in range(n + 1):
            nuovo = i == n or j == n
            x, y = ox + i * lato, oy + (n - j) * lato
            colore, parte = ('force2', 's') if nuovo else ('force', 'q')
            it.append(dict(t='rect', p=[x + 2, y + 2, lato - 4, lato - 4], c=colore, parte=parte))
    d = lato * (n + 1)
    it += [
        riquadro(ox - 3, oy - 3, d + 6, d + 6, 'force3', 2.4, parte='t'),
        scritta(ox + n * lato / 2, oy + d + 24, 'n', 'force', 18, i=True, parte='q'),
        scritta(ox - 20, oy + lato + n * lato / 2 + 6, 'n', 'force', 18, i=True, parte='q'),
        scritta(ox + d + 22, oy + 28, T(en, 'due bracci da n', 'two arms of n'), 'force2', 15, a='start', parte='s'),
        scritta(ox + d + 22, oy + 48, T(en, 'e un angolo', 'and a corner'), 'force2', 15, a='start', parte='s'),
        scritta(ox + d + 22, oy + 96, T(en, 'lato n + 1', 'side n + 1'), 'force3', 15, a='start', parte='t'),
    ]
    return dict(w=420, h=236, items=it)


@fig
def francobolli(en):
    x = lambda n: 40 + (n - 12) * 48
    y = 96
    it = []
    for n in range(12, 20):
        base = n < 16
        c = 'force' if base else 'force2'
        it += nodo(x(n), y, str(n), c, 19, size=16, parte='b' if base else 'n')
        if not base:
            arco = [
                [x(n) - 96 + 96 * math.cos(t), y - 24 - 44 * math.sin(t)] for t in [math.pi * k / 24 for k in range(25)]
            ]
            it.append(
                dict(t='poly', pts=[[round(a, 1), round(b, 1)] for a, b in arco[:-1]], c='force3', w=1.8, parte='i')
            )
            it.append(scritta(x(n) - 96, 22, '+4', 'force4', 15, parte='q'))
    for n, s in zip(range(12, 16), ('4 4 4', '4 4 5', '4 5 5', '5 5 5'), strict=True):
        for k, z in enumerate(s.split()):
            it.append(riquadro(x(n) - 12, 126 + k * 27, 24, 22, 'force', 1.6, parte='b'))
            it.append(scritta(x(n), 142 + k * 27, z, 'force', 14, parte='b'))
    for n in range(16, 20):
        it.append(riquadro(x(n) - 12, 126, 24, 22, 'force4', 1.6, parte='q'))
        it.append(scritta(x(n), 142, '4', 'force4', 14, parte='q'))
        it.append(scritta(x(n), 172, f'+ {n - 4}', 'force3', 14, parte='i'))
    return dict(w=420, h=214, items=it)


@fig
def binet(en):
    r5 = math.sqrt(5)
    phi, psi = (1 + r5) / 2, (1 - r5) / 2
    P = Piano(44, 176, 48, 19)
    fibonacci = [0, 1, 1, 2, 3, 5, 8]
    it = [
        *P.assi(-0.3, 7.4, -1.6, 8.8),
        P.curva(lambda t: phi**t / r5, 0, 6.15, 'force', 3, parte='f'),
        dict(t='line', p=[*P.p(0, 0), *P.p(7, 0)], c='muted', w=1.4),
    ]
    for n, f in enumerate(fibonacci):
        it.append(P.linea(n, phi**n / r5, n, f, 'force2', 3, parte='s'))
        it.append(P.punto(n, f, 'force4', 5.5, parte='p'))
        it.append(P.testo(n, 0, str(n), 'muted', 14, 0, 20))
        if f > 1:
            it.append(P.testo(n, f, str(f), 'force4', 15, -14, -4, parte='p'))
        # la correzione, da sola, sotto l'asse
        it.append(P.linea(n, -2.4, n, -2.4 - 2.2 * psi**n / r5, 'force2', 5, parte='s'))
    it += [
        P.linea(-0.3, -2.4, 6.6, -2.4, 'force2', 1.2, parte='s'),
        P.testo(4.1, 5.9, 'φⁿ/√5', 'force', 18, 0, 0, parte='f'),
        P.testo(6.9, -2.4, T(en, 'correzione', 'correction'), 'force2', 14, 0, -8, parte='s'),
    ]
    return dict(w=420, h=246, items=it)


@fig
def rata(en):
    D, i, N = 150000.0, 0.0025, 300
    R = D * i / (1 - (1 + i) ** -N)
    interessi = []
    for _ in range(N):
        interessi.append(D * i)
        D = D * (1 + i) - R
    ox, oy, w, h = 44, 188, 340, 150
    x = lambda n: round(ox + w * n / N, 1)
    y = lambda v: round(oy - h * v / R, 1)
    curva = [[x(n), y(interessi[min(n, N - 1)])] for n in range(0, N + 1, 6)]
    it = [
        riquadro(ox, oy - h, w, h, 'force', 2.6, parte='r'),
        dict(t='poly', pts=curva, c='force2', w=3, parte='i'),
        scritta(ox + 74, oy - 28, T(en, 'interessi', 'interest'), 'force2', 17, parte='i'),
        scritta(ox + 216, oy - 104, T(en, 'riduce il debito', 'reduces the debt'), 'force3', 17, parte='c'),
        scritta(ox + w / 2, oy - h - 10, T(en, 'rata costante', 'constant instalment'), 'force', 15, parte='r'),
    ]
    for n in range(12, N, 24):
        # sotto la scritta le righe cominciano più in basso
        alto = oy - 92 if 128 < n < 260 else y(R) + 2
        if y(interessi[n]) > alto:
            it.append(
                dict(t='line', p=[x(n), alto, x(n), y(interessi[n]) - 2], c='force3', w=1.6, dash=True, parte='c')
            )
    for k in range(0, 26, 5):
        it.append(scritta(x(12 * k), oy + 20, str(k), 'muted', 14))
    it.append(scritta(ox + w / 2, oy + 40, T(en, 'anni', 'years'), 'muted', 14))
    return dict(w=420, h=236, items=it)


@fig
def quoziente(en):
    ordini = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA']
    it = []
    for k, s in enumerate(ordini):
        x, y = 20 + (k % 2) * 92, 22 + (k // 2) * 56
        it.append(riquadro(x, y, 80, 40, 'force', 2, parte='f'))
        it.append(scritta(x + 40, y + 27, ' '.join(s), 'force', 19, parte='f'))
    it += [
        dict(t='arrow', p=[204, 98, 276, 98], c='force3', w=3, parte='d'),
        scritta(240, 82, ': 6', 'force3', 19, parte='d'),
        dict(t='poly', pts=cerchio(338, 98, 52), close=True, c='force2', w=3, parte='g'),
        scritta(338, 80, 'A', 'force2', 19, parte='g'),
        scritta(316, 118, 'B', 'force2', 19, parte='g'),
        scritta(360, 118, 'C', 'force2', 19, parte='g'),
        scritta(106, 212, T(en, 'sei file', 'six lines'), 'force', 15, parte='f'),
        scritta(338, 212, T(en, 'un gruppo solo', 'a single group'), 'force2', 15, parte='g'),
    ]
    return dict(w=420, h=224, items=it)


@fig
def sbarre(en):
    fila = 'oo|o||oo'
    colori = ['force', 'force2', 'force3', 'force4']
    it, gusto = [], 0
    for k, z in enumerate(fila):
        x = 49 + k * 46
        it.append(riquadro(x - 20, 40, 40, 56, 'muted', 1.2, parte='r'))
        if z == 'o':
            it.append(dict(t='circle', p=[x, 68, 14], c=colori[gusto], parte='p'))
        else:
            it.append(dict(t='line', p=[x, 46, x, 90], c='ax', w=5, parte='s'))
            gusto += 1
        it.append(scritta(x, 28, str(k + 1), 'muted', 13, parte='r'))
    for g, (nome, quante) in enumerate(
        zip(
            T(en, ['limone', 'menta', 'caffè', 'fragola'], ['lemon', 'mint', 'coffee', 'strawberry']),
            '2102',
            strict=True,
        )
    ):
        x = 60 + g * 100
        it.append(scritta(x, 138, nome, colori[g], 16, parte='p'))
        it.append(scritta(x, 164, quante, colori[g], 20, parte='p'))
    return dict(w=420, h=180, items=it)


@fig
def saldi(en):
    centri = [(152, 106, 'force'), (248, 106, 'force2'), (200, 188, 'force3')]
    it = [dict(t='poly', pts=cerchio(x, y, 92), close=True, c=c, w=2.6, parte='u') for x, y, c in centri]
    # per ogni tipo di zona: quante volte entra, quante esce, quante rientra
    it += [scritta(x, y, '1', 'ax', 20, parte='u') for x, y in ((104, 92), (296, 92), (200, 248))]
    for x, y in ((200, 66), (136, 168), (264, 168)):
        it.append(scritta(x - 12, y + 4, '2', 'force', 17, parte='s'))
        it.append(scritta(x + 12, y + 4, '−1', 'force4', 17, parte='d'))
    it += [
        scritta(174, 139, '3', 'force', 17, parte='s'),
        scritta(198, 139, '−3', 'force4', 17, parte='d'),
        scritta(225, 139, '+1', 'force3', 17, parte='t'),
    ]
    return dict(w=400, h=290, items=it)


@fig
def collaudi(en):
    terne = list(combinations(range(5), 3))
    lato, ox, oy = 28, 76, 30
    it = [
        scritta(ox + lato * 5, 18, T(en, 'dieci opzioni', 'ten options'), 'muted', 14),
        scritta(38, oy + 19, T(en, 'prova 1', 'trial 1'), 'force3', 14, parte='z'),
    ]
    for r in range(5):
        it.append(scritta(38, oy + (r + 1) * lato + 19, T(en, 'prova ', 'trial ') + str(r + 2), 'muted', 14))
    for c, t in enumerate(terne):
        x = ox + c * lato
        it.append(riquadro(x + 2, oy + 2, lato - 4, lato - 4, 'force3', 1.6, parte='z'))
        for r in range(5):
            y = oy + (r + 1) * lato
            if r in t:
                # la riga comune alle prime due colonne è l'incontro 11
                comune = c < 2 and r in terne[0] and r in terne[1]
                colore, parte = ('force4', 'u') if comune else ('force', 'c')
                it.append(dict(t='rect', p=[x + 2, y + 2, lato - 4, lato - 4], c=colore, parte=parte))
            else:
                it.append(riquadro(x + 2, y + 2, lato - 4, lato - 4, 'muted', 1.2))
    it.append(riquadro(ox - 2, oy - 2, 2 * lato + 4, 6 * lato + 4, 'force4', 2.2, parte='u'))
    return dict(w=380, h=210, items=it)


@fig
def spirale(en):
    cx, cy, n = 206, 138, 5
    raggio = lambda k: 28 + k * 6.8
    angolo = lambda k: math.pi / 2 - 2 * math.pi * k / n
    posto = lambda k: (round(cx + raggio(k) * math.cos(angolo(k)), 1), round(cy - raggio(k) * math.sin(angolo(k)), 1))
    it = []
    for r in range(n):
        t = angolo(r)
        it.append(
            dict(
                t='line',
                p=[
                    round(v, 1)
                    for v in (
                        cx + 16 * math.cos(t),
                        cy - 16 * math.sin(t),
                        cx + 124 * math.cos(t),
                        cy - 124 * math.sin(t),
                    )
                ],
                c='force3',
                w=1.2,
                dash=True,
                parte='n',
            )
        )
    it.append(dict(t='poly', pts=[list(posto(k / 6)) for k in range(6 * 15 - 5)], c='muted', w=2))
    for k in range(15):
        x, y = posto(k)
        if k % n == 2:
            colore, parte = ('force', 'b') if k == 2 else ('force2', 'a') if k == 12 else ('force4', 'c')
        else:
            colore, parte = 'ax', None
        altro = {'parte': parte} if parte else {}
        it += nodo(x, y, str(k), colore, 11.5, size=13, **altro)
    x, y = cx + 150 * math.cos(angolo(2)), cy - 150 * math.sin(angolo(2))
    it.append(scritta(round(x + 26), round(y), '2, 7, 12', 'force4', 15, parte='c'))
    return dict(w=420, h=274, items=it)


@fig
def bezout(en):
    righe = [
        ('43', '', '1', '0'),
        ('17', '2', '0', '1'),
        ('9', '1', '1', '−2'),
        ('8', '1', '−1', '3'),
        ('1', '8', '2', '−5'),
    ]
    colonne = [
        (92, T(en, 'resto', 'remainder'), 'force', 'r', 0),
        (178, 'q', 'muted', None, 1),
        (258, 'x · 43', 'force2', 'x', 2),
        (344, 'y · 17', 'force3', 'y', 3),
    ]
    it = [dict(t='line', p=[40, 44, 392, 44], c='muted', w=1.4)]
    for x, nome, c, k, i in colonne:
        altro = {'parte': k} if k else {}
        it.append(scritta(x, 30, nome, c, 16, **altro))
        for j, r in enumerate(righe):
            it.append(scritta(x, 72 + j * 34, r[i], c, 19, **altro))
    it.append(riquadro(44, 184, 344, 34, 'force4', 2.2))
    return dict(w=420, h=228, items=it)


@fig
def quadrati(en):
    dati = [('3¹', '3', 1), ('3²', '9', 0), ('3⁴', '31', 1), ('3⁸', '11', 1)]
    it = []
    for k, (nome, valore, acceso) in enumerate(dati):
        x = 62 + k * 98
        c = 'force2' if acceso else 'muted'
        it.append(riquadro(x - 32, 54, 64, 48, c, 2.6 if acceso else 1.4, parte='q'))
        it.append(scritta(x, 86, valore, c, 22, parte='q'))
        it.append(scritta(x, 40, nome, c, 18, parte='q'))
        it.append(scritta(x, 134, str(acceso), 'force' if acceso else 'muted', 22, parte='b'))
        if k < 3:
            it.append(dict(t='arrow', p=[x + 35, 78, x + 63, 78], c='ax', w=2, parte='q'))
            it.append(scritta(x + 48, 68, '( )²', 'ax', 13, parte='q'))
        if acceso:
            it.append(dict(t='arrow', p=[x, 144, round(209 + (x - 209) * 0.3, 1), 178], c='force3', w=1.8, parte='r'))
    it.append(scritta(209, 204, '3 · 31 · 11  →  23', 'force3', 20, parte='r'))
    return dict(w=420, h=218, items=it)


@fig
def chiavi(en):
    it = []
    for x, s, c, k in ((70, '42', 'force', 'm'), (210, '189', 'force4', 'c'), (350, '42', 'force', 'm')):
        it.append(riquadro(x - 42, 74, 84, 56, c, 2.8, parte=k))
        it.append(scritta(x, 110, s, c, 24, parte=k))
    it += [
        dict(t='arrow', p=[116, 102, 164, 102], c='force3', w=3.4, parte='e'),
        dict(t='arrow', p=[256, 102, 304, 102], c='force2', w=3.4, parte='d'),
        scritta(140, 60, 'e = 3', 'force3', 18, parte='e'),
        scritta(280, 60, 'd = 235', 'force2', 18, parte='d'),
        scritta(140, 38, T(en, 'pubblica', 'public'), 'force3', 15, parte='e'),
        scritta(280, 38, T(en, 'segreta', 'secret'), 'force2', 15, parte='d'),
        scritta(70, 154, T(en, 'messaggio', 'message'), 'force', 14, parte='m'),
        scritta(210, 154, T(en, 'in viaggio', 'in transit'), 'force4', 14, parte='c'),
        scritta(350, 154, T(en, 'messaggio', 'message'), 'force', 14, parte='m'),
        scritta(210, 188, 'n = 17 · 23 = 391', 'muted', 16),
    ]
    return dict(w=420, h=204, items=it)


def quadrato(cx, cy, vertici, c='ax', r=30, **altro):
    """Un quadrato appoggiato su una punta, con i nomi dei vertici in senso orario a partire dall'alto."""
    posti = [(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)]
    it = [dict(t='poly', pts=[list(p) for p in posti], close=True, c=c, w=2.4, **altro)]
    fuori = [(0, -8), (13, 6), (0, 20), (-13, 6)]
    colori = {'A': 'force', 'B': 'force2', 'C': 'force3', 'D': 'force4'}
    it += [
        scritta(x + dx, y + dy, v, colori[v], 17, **altro)
        for (x, y), (dx, dy), v in zip(posti, fuori, vertici, strict=True)
    ]
    return it


@fig
def duestrade(en):
    gira, ribalta = T(en, 'gira', 'turn'), T(en, 'ribalta', 'flip')
    it = [
        *quadrato(56, 124, 'ABCD'),
        *quadrato(210, 52, 'ADCB', parte='a'),
        *quadrato(210, 196, 'BCDA', parte='b'),
        *quadrato(364, 124, 'BADC'),
        dict(t='arrow', p=[96, 100, 162, 66], c='force', w=3, parte='a'),
        dict(t='arrow', p=[258, 66, 324, 100], c='force', w=3, parte='a'),
        dict(t='arrow', p=[96, 148, 162, 182], c='force2', w=3, parte='b'),
        dict(t='arrow', p=[258, 182, 324, 148], c='force2', w=3, parte='b'),
        scritta(118, 68, f's  {ribalta}', 'force', 15, parte='a'),
        scritta(304, 68, f'r  {gira}', 'force', 15, parte='a'),
        scritta(112, 190, f'r⁻¹  {gira}', 'force2', 15, parte='b'),
        scritta(310, 190, f's  {ribalta}', 'force2', 15, parte='b'),
    ]
    return dict(w=420, h=250, items=it)


@fig
def lagrange(en):
    colori = ['force', 'force2', 'force3']
    cx, cy, R = 128, 126, 96
    posto = lambda k: (
        round(cx + R * math.sin(math.pi * k / 6), 1),
        round(cy - R * math.cos(math.pi * k / 6), 1),
    )
    it = []
    for c in range(3):
        parte = 'h' if c == 0 else 'c'
        it.append(
            dict(t='poly', pts=[list(posto(c + 3 * j)) for j in range(4)], close=True, c=colori[c], w=2.2, parte=parte)
        )
    for k in range(12):
        it += nodo(*posto(k), str(k), colori[k % 3], 15, size=15, parte='h' if k % 3 == 0 else 'c')
    for c, nome in enumerate(('H', '1 + H', '2 + H')):
        parte = 'h' if c == 0 else 'c'
        y = 58 + c * 62
        it.append(riquadro(254, y - 16, 156, 34, colori[c], 2, parte=parte))
        it.append(scritta(332, y + 7, '   '.join(str(c + 3 * j) for j in range(4)), colori[c], 17, parte=parte))
        it.append(scritta(332, y - 23, nome, colori[c], 14, parte=parte))
    it.append(scritta(332, 238, '12 = 3 · 4', 'ax', 18, parte='n'))
    return dict(w=420, h=250, items=it)


@fig
def riduzione(en):
    lato, destra = 34, 268
    x = lambda posto: destra - posto * lato
    # ogni riga: le cifre, il posto della più a destra, il colore, la parte e la nota
    copia, somma, meno = T(en, 'copia', 'copy'), T(en, 'somma', 'sum'), T(en, 'riduci', 'reduce')
    righe = [
        ('101', 0, 'force', 'a', 'x² + 1'),
        ('110', 0, 'force2', 'b', 'x² + x'),
        None,
        ('101', 1, 'force', 'a', copia + ' · x'),
        ('101', 2, 'force', 'a', copia + ' · x²'),
        None,
        ('11110', 0, 'ax', 'g', somma),
        ('1011', 1, 'force4', 'f', meno),
        ('1011', 0, 'force4', 'f', meno),
        None,
        ('011', 0, 'force3', 'r', 'x + 1'),
    ]
    it, y = [], 8
    for r in righe:
        if r is None:
            it.append(dict(t='line', p=[x(4) - 18, y + 8, destra + 18, y + 8], c='muted', w=1.4))
            y += 14
            continue
        cifre, sposta, c, k, nota = r
        y += 24
        for j, z in enumerate(reversed(cifre)):
            it.append(scritta(x(j + sposta), y, z, c, 19, parte=k))
        it.append(scritta(destra + 34, y, nota, c, 15, a='start', parte=k))
    return dict(w=420, h=y + 14, items=it)


@fig
def rettaguasta(en):
    P = Piano(54, 226, 52, 30)
    giusti, arrivati = [3, 5, 0, 2, 4, 6], [3, 1, 0, 2, 0, 6]
    it = []
    for v in range(7):
        it.append(P.linea(-0.3, v, 5.4, v, 'muted', 0.8))
        it.append(P.testo(-0.3, v, str(v), 'muted', 14, -14, 5))
    for x in range(6):
        it.append(P.linea(x, -0.3, x, 6.3, 'muted', 0.8))
        it.append(P.testo(x, -0.3, str(x), 'muted', 14, 0, 18))
    # la retta esce in alto a metà fra un punto e l'altro e rientra in basso
    for x0, x1, b in ((-0.2, 1.65, 3), (1.85, 5.2, -4)):
        it.append(P.linea(x0, b + 2 * x0, x1, b + 2 * x1, 'force2', 2.6, parte='f'))
    for x, (g, a) in enumerate(zip(giusti, arrivati, strict=True)):
        if g == a:
            it.append(P.punto(x, a, 'force3', 8, parte='b'))
        else:
            it.append(P.linea(x, g, x, a, 'force4', 2, dash=True, parte='e'))
            it.append(dict(t='poly', pts=cerchio(*P.p(x, g), 7), close=True, c='force4', w=2, parte='e'))
            it.append(P.punto(x, a, 'force4', 8, parte='e'))
    it += [
        scritta(372, 60, T(en, 'giusto', 'right'), 'force3', 15, parte='b'),
        scritta(372, 100, T(en, 'sbagliato', 'wrong'), 'force4', 15, parte='e'),
        scritta(372, 140, '3 + 2x', 'force2', 17, parte='f'),
    ]
    return dict(w=420, h=256, items=it)


def curva(x1, y1, x2, y2, piega, c='muted', w=2, **altro):
    """Un tratto che si piega di lato di `piega` unità, per due archi fra gli stessi nodi."""
    d = math.hypot(x2 - x1, y2 - y1)
    mx, my = (x1 + x2) / 2 - (y2 - y1) / d * piega * 2, (y1 + y2) / 2 + (x2 - x1) / d * piega * 2
    punti = []
    for k in range(25):
        t = k / 24
        a, b, e = (1 - t) ** 2, 2 * t * (1 - t), t * t
        punti.append([round(a * x1 + b * mx + e * x2, 1), round(a * y1 + b * my + e * y2, 1)])
    return dict(t='poly', pts=punti, c=c, w=w, **altro)


@fig
def ponti(en):
    terra = lambda x, y, w, h, s, tx, ty: [
        dict(t='rect', p=[x, y, w, h], c='body', parte='n'),
        riquadro(x, y, w, h, 'force2', 1.8, parte='n'),
        scritta(tx, ty, s, 'force2', 17, parte='n'),
    ]
    it = [
        *terra(8, 10, 192, 44, 'B', 32, 38),
        *terra(8, 190, 192, 44, 'C', 32, 218),
        *terra(28, 96, 84, 52, 'A', 70, 128),
        *terra(148, 96, 52, 52, 'D', 174, 128),
    ]
    # i sette ponti: dalla mappa al disegno
    for p in ([46, 54, 46, 96], [94, 54, 94, 96], [46, 148, 46, 190], [94, 148, 94, 190]):
        it.append(dict(t='line', p=p, c='force', w=7, parte='a'))
    for p in ([112, 122, 148, 122], [174, 54, 174, 96], [174, 148, 174, 190]):
        it.append(dict(t='line', p=p, c='force', w=7, parte='a'))
    A, B, C, D = (250, 122), (318, 34), (318, 210), (392, 122)
    it += [
        curva(*A, *B, 13, 'force', 3, parte='a'),
        curva(*A, *B, -13, 'force', 3, parte='a'),
        curva(*A, *C, 13, 'force', 3, parte='a'),
        curva(*A, *C, -13, 'force', 3, parte='a'),
        dict(t='line', p=[*A, *D], c='force', w=3, parte='a'),
        dict(t='line', p=[*B, *D], c='force', w=3, parte='a'),
        dict(t='line', p=[*C, *D], c='force', w=3, parte='a'),
    ]
    for (x, y), s in ((A, 'A'), (B, 'B'), (C, 'C'), (D, 'D')):
        it += nodo(x, y, s, 'force2', 17, parte='n')
    for x, y, s in ((224, 127, '5'), (348, 26, '3'), (348, 226, '3'), (392, 158, '3')):
        it.append(scritta(x, y, s, 'force3', 17, parte='g'))
    return dict(w=420, h=244, items=it)


@fig
def adiacenza(en):
    posti = {1: (40, 60), 2: (40, 176), 3: (108, 118), 4: (150, 52), 5: (190, 118)}
    archi = [(1, 2), (1, 3), (2, 3), (3, 4), (4, 5)]
    it = []
    for a, b in archi:
        c, k, w = ('force', 'r', 3.4) if 3 in (a, b) else ('force2', 's', 2.4)
        it.append(ramo(*posti[a], *posti[b], c, w, parte=k))
    for v, (x, y) in posti.items():
        k = 'r' if v == 3 else 'n'
        it += nodo(x, y, str(v), 'force' if v == 3 else 'ax', 17, parte=k)
    lato, ox, oy = 32, 240, 42
    it.append(riquadro(ox - 2, oy + 2 * lato - 2, 5 * lato + 4, lato + 4, 'force', 2.6, parte='r'))
    for i in range(1, 6):
        it.append(scritta(ox - 14, oy + i * lato - 10, str(i), 'muted', 14))
        it.append(scritta(ox + i * lato - 16, oy - 9, str(i), 'muted', 14))
        for j in range(1, 6):
            uno = (min(i, j), max(i, j)) in archi
            c, k = ('force', 'r') if i == 3 else ('force2', 's')
            casella = dict(parte=k) if uno else {}
            it.append(
                scritta(
                    ox + j * lato - 16, oy + i * lato - 10, '1' if uno else '0', c if uno else 'muted', 17, **casella
                )
            )
    it.append(scritta(ox + 5 * lato / 2, 232, '1 + 1 + 0 + 1 + 0 = 3', 'force', 15, parte='r'))
    return dict(w=420, h=244, items=it)


@fig
def ondate(en):
    posti = {'A': (46, 122), 'B': (150, 66), 'C': (150, 178)}
    posti |= {'D': (262, 122), 'E': (262, 40), 'F': (262, 204), 'G': (374, 66), 'H': (374, 178)}
    albero = ['AB', 'AC', 'BD', 'BE', 'CF', 'DG', 'FH']
    altri = ['BC', 'CD', 'DE', 'DF', 'EG', 'FG', 'GH']
    it = []
    for k, x in enumerate((46, 150, 262, 374)):
        it.append(dict(t='rect', p=[x - 32, 12, 64, 220], c='body', parte='d'))
        it.append(scritta(x, 252, str(k), 'force3', 18, parte='d'))
    for a in altri:
        it.append(ramo(*posti[a[0]], *posti[a[1]], 'muted', 1.8, dash=True, parte='x'))
    for a in albero:
        it.append(ramo(*posti[a[0]], *posti[a[1]], 'force2', 3.2, parte='t'))
    for v, (x, y) in posti.items():
        it += nodo(x, y, v, 'force' if v == 'A' else 'force2', 17)
    return dict(w=420, h=262, items=it)


@fig
def pagine(en):
    posti = {
        'A': (76, 122, 38, '32%'),
        'B': (210, 44, 28, '18%'),
        'C': (344, 122, 38, '32%'),
        'D': (210, 204, 28, '18%'),
    }
    frecce = [('A', 'B', '½', 0), ('A', 'C', '½', -9), ('B', 'C', '1', 0), ('C', 'D', '½', 0)]
    it = []

    def freccia(da, a, quota, lato, c, k):
        (x1, y1, r1, _), (x2, y2, r2, _) = posti[da], posti[a]
        d = math.hypot(x2 - x1, y2 - y1)
        ux, uy = (x2 - x1) / d, (y2 - y1) / d
        x1, y1, x2, y2 = x1 + ux * r1, y1 + uy * r1 + lato, x2 - ux * (r2 + 4), y2 - uy * (r2 + 4) + lato
        it.append(dict(t='arrow', p=[round(v, 1) for v in (x1, y1, x2, y2)], c=c, w=2.8, parte=k))
        # la quota accanto alla freccia, dalla parte esterna
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        fuori = -13 if my < 122 else 22
        it.append(
            scritta(
                round(mx + (0 if uy == 0 else math.copysign(8, mx - 210))), round(my + fuori), quota, c, 16, parte=k
            )
        )

    for da, a, quota, lato in frecce:
        freccia(da, a, quota, lato, 'force2', 'u')
    freccia('C', 'A', '½', 9, 'force', 'i')
    freccia('D', 'A', '1', 0, 'force', 'i')
    for v, (x, y, r, parte) in posti.items():
        k = dict(parte='c') if v == 'A' else {}
        it.append(dict(t='circle', p=[x, y, r], c='body', **k))
        it.append(dict(t='poly', pts=cerchio(x, y, r), close=True, c='force3' if v == 'A' else 'ax', w=2.4, **k))
        it.append(scritta(x, y - 2, v, 'force3' if v == 'A' else 'ax', 18, **k))
        it.append(scritta(x, y + 16, parte, 'force3' if v == 'A' else 'ax', 14, **k))
    return dict(w=420, h=244, items=it)
