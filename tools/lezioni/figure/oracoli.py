"""Le figure degli algoritmi quantistici: scatole, ricerca, trasformata, fase, periodo (3.18.0)."""

import math

from .base import Piano, T, fig
from .circuiti import cnot, filo, misuratore, porta, tondo
from .neurali import freccia, riquadro, tratto
from .statistica import scritta, tacche

GIRO = 2 * math.pi


def scatola(x, y, largo, alto, nome, c='accent', size=20, **altro):
    """Un riquadro che copre i fili, con il suo nome al centro."""
    return [
        dict(t='rect', p=[x, y, largo, alto], c='body', r=6),
        riquadro(x, y, largo, alto, c, **altro),
        scritta(x + largo / 2, y + alto / 2 + 7, nome, 'ax', size, i=True, **altro),
    ]


def quadrante(cx, cy, r, giri, c='force', w=2.6, **altro):
    """Un quadrante con la lancetta: zero a destra, senso antiorario, angolo in giri."""
    x, y = cx + 0.84 * r * math.cos(GIRO * giri), cy - 0.84 * r * math.sin(GIRO * giri)
    return [
        dict(t='circle', p=[cx, cy, r], c='body'),
        dict(t='poly', pts=tondo(cx, cy, r, 40), c='muted', w=1.3),
        tratto([cx, cy, round(x, 1), round(y, 1)], c, w, **altro),
        dict(t='circle', p=[round(x, 1), round(y, 1), max(2.2, r / 9)], c=c, **altro),
    ]


def colonna(x, zero, alta, largo, c, **altro):
    """Una colonna da `zero` in su, o in giù se `alta` è negativa."""
    y, h = (zero - alta, alta) if alta >= 0 else (zero, -alta)
    return dict(t='rect', p=[round(x - largo / 2, 1), round(y, 1), largo, round(max(h, 0.8), 1)], c=c, r=1.5, **altro)


# ----------------------------------------------------------------- una domanda a una scatola


@fig
def scatoladideutsch(en):
    su, giu = 46, 106
    it = [*filo(46, 300, su, '1'), *filo(46, 300, giu, '0')]
    it += porta(76, su, 'H', parte='h') + porta(76, giu, 'X', 'muted') + porta(120, giu, 'H', 'muted')
    it += scatola(160, 24, 62, 104, 'U', parte='u')
    it.append(scritta(204, 88, 'f', 'accent', 14, i=True, parte='u'))
    it += porta(258, su, 'H', parte='h') + misuratore(312, su, 'force2', parte='l')
    it.append(scritta(306, giu + 5, '|−⟩', 'muted', 16))
    righe = ((40, '0', T(en, 'f(0) = f(1)', 'f(0) = f(1)')), (78, '1', T(en, 'f(0) ≠ f(1)', 'f(0) ≠ f(1)')))
    for y, esito, dice in righe:
        it += [
            scritta(362, y + 6, esito, 'force2', 20, parte='l'),
            scritta(384, y + 5, dice, 'ax', 15, a='start', parte='l'),
        ]
    it.append(scritta(191, 156, T(en, 'una sola volta', 'only once'), 'accent', 14.5, parte='u'))
    return dict(w=482, h=170, items=it)


@fig
def segnichesicancellano(en):
    it = []
    casi = (
        (44, (1,) * 8, T(en, 'costante', 'constant'), 'force', 'c'),
        (124, (1, -1, -1, 1, -1, 1, 1, -1), T(en, 'divisa a metà', 'split in half'), 'accent', 'b'),
    )
    for y, segni, nome, c, parte in casi:
        it.append(scritta(16, y - 26, nome, c, 14.5, a='start', parte=parte))
        for k, s in enumerate(segni):
            x = 30 + 27 * k
            it.append(freccia([x, y + 15 * s, x, y - 15 * s], c, 2.4, parte=parte))
        somma = sum(segni)
        it.append(scritta(262, y + 6, '=', 'ax', 20))
        if somma:
            it.append(freccia([300, y + 32, 300, y - 32], 'force2', 5, parte='s'))
        else:
            it.append(scritta(300, y + 7, '0', 'force2', 22, parte='s'))
        it.append(scritta(376, y + 6, ('1', '0')[somma == 0], 'force2', 20, parte='s'))
    it.append(scritta(376, 14, T(en, '000 esce con', '000 comes with'), 'muted', 13.5))
    return dict(w=440, h=164, items=it)


@fig
def segretocopiato(en):
    ys = [34 + 36 * k for k in range(5)]
    segreto = (1, 0, 1, 1)
    it = []
    for k, y in enumerate(ys):
        it += filo(34, 224, y, str(4 - k))
        it += filo(292, 408, y)
    for x in (58, 200):
        for y in ys[:4]:
            it += porta(x, y, 'H', 'force2', parte='h')
    it += porta(58, ys[4], '−', 'muted', i=False)
    acceso = [k for k in range(4) if segreto[k]]
    for j, k in enumerate(acceso):
        it += cnot(98 + 32 * j, ys[k], ys[4], 'accent', parte='c')
        it += cnot(316 + 30 * j, ys[4], ys[k], 'force', parte='r')
    it.append(scritta(256, ys[2] + 8, '=', 'ax', 24))
    for k in range(4):
        it.append(scritta(426, ys[k] + 6, str(segreto[k]), 'force', 19, parte='r'))
    it.append(scritta(426, ys[4] + 5, 'a', 'force', 17, i=True, parte='r'))
    return dict(w=446, h=200, items=it)


@fig
def coppiedisimon(en):
    # f(x) = f(x ⊕ 101): quattro coppie, ognuna con la sua lettera
    a, lettere = 5, {}
    for x in range(8):
        lettere[x] = lettere.get(x ^ a) or 'ABCD'[len({v for v in lettere.values()})]
    tinte = dict(A='force', B='accent', C='force2', D='force3')
    it = []
    for x in range(8):
        cx = 38 + 54 * x
        it += [
            scritta(cx, 26, f'{x:03b}', 'ax', 15),
            riquadro(cx - 17, 38, 34, 34, tinte[lettere[x]], r=5, parte='f'),
            scritta(cx, 62, lettere[x], tinte[lettere[x]], 19, parte='f'),
        ]
        y = x ^ a
        if x < y:
            dx, fondo = 38 + 54 * y, 84 + 14 * list('ABCD').index(lettere[x])
            it.append(
                dict(t='poly', pts=[[cx, 76], [cx, fondo], [dx, fondo], [dx, 76]], c=tinte[lettere[x]], w=2, parte='a')
            )
    it.append(
        scritta(227, 156, T(en, 'ogni coppia dista a = 101', 'each pair is a = 101 apart'), 'ax', 14.5, parte='a')
    )
    return dict(w=454, h=168, items=it)


# ----------------------------------------------------------------- la ricerca


@fig
def ribaltareattornoallamedia(en):
    # otto casi, una soluzione: partenza, segno, ribaltamento
    n, buono, h = 8, 5, 96
    a = [1 / math.sqrt(n)] * n
    segno = [-v if k == buono else v for k, v in enumerate(a)]
    m = sum(segno) / n
    dopo = [2 * m - v for v in segno]
    it, zero = [], 128
    titoli = (T(en, 'partenza', 'start'), T(en, 'il segno', 'the sign'), T(en, 'il ribaltamento', 'the flip'))
    for j, valori in enumerate((a, segno, dopo)):
        x0 = 18 + 152 * j
        it.append(tratto([x0, zero, x0 + 128, zero], 'muted', 1.4))
        for k, v in enumerate(valori):
            c = 'force' if k == buono else 'force2'
            it.append(colonna(x0 + 8 + 16 * k, zero, h * v, 11, c, parte='b' if k == buono else 'r'))
        if j:
            y = zero - h * m
            it.append(tratto([x0 - 2, y, x0 + 130, y], 'accent', 1.8, dash=True, parte='m'))
        it.append(scritta(x0 + 64, 194, titoli[j], 'muted', 14))
    return dict(w=470, h=206, items=it)


@fig
def frecciachesale(en):
    cx, cy, r = 60, 214, 176
    teta = math.radians(12)
    p = lambda t, m=1.0: [round(cx + m * r * math.cos(t), 1), round(cy - m * r * math.sin(t), 1)]
    it = [
        tratto([cx - 10, cy, cx + r + 24, cy], 'muted', 1.4),
        tratto([cx, cy + 10, cx, cy - r - 18], 'muted', 1.4),
        dict(t='poly', pts=[p(k * math.pi / 60) for k in range(31)], c='muted', w=1.2),
    ]
    for k, c in ((0, 'force2'), (1, 'force'), (2, 'force')):
        it.append(freccia([cx, cy, *p((2 * k + 1) * teta)], c, 3, parte='t' if not k else 'g'))
    archi = (
        (0, teta, 0.42, 'force2', 't', 'θ'),
        (teta, 3 * teta, 0.56, 'force', 'g', '2θ'),
        (3 * teta, 5 * teta, 0.7, 'force', 'g', '2θ'),
    )
    for da, a, m, c, parte, nome in archi:
        it.append(dict(t='poly', pts=[p(da + (a - da) * k / 16, m) for k in range(17)], c=c, w=1.8, parte=parte))
        x, y = p((da + a) / 2, m + 0.11)
        it.append(scritta(x, y + 5, nome, c, 15, i=True, parte=parte))
    nomi = (T(en, 'partenza', 'start'), T(en, 'un passo', 'one step'), T(en, 'due passi', 'two steps'))
    for k, nome in enumerate(nomi):
        x, y = p((2 * k + 1) * teta, 1.05)
        it.append(scritta(x + 4, y + 5, nome, 'ax', 14, a='start'))
    it += [
        scritta(cx, 18, T(en, 'soluzioni', 'solutions'), 'accent', 14.5, parte='b'),
        scritta(cx + r + 30, cy + 5, T(en, 'il resto', 'the rest'), 'muted', 14.5, a='start'),
    ]
    return dict(w=360, h=232, items=it)


@fig
def scatoladaunaformula(en):
    ys = [40, 96, 152]
    nomi = (T(en, 'variabili', 'variables'), T(en, 'servizio', 'service'))
    it = []
    for y, nome in zip(ys[:2], nomi, strict=True):
        it += filo(96, 420, y)
        it += [tratto([96, y + 5, 420, y + 5], 'muted', 1.8), scritta(86, y + 7, nome, 'muted', 14, a='end')]
    for x, nome, c, parte in ((140, 'V', 'force', 'v'), (322, 'V†', 'force2', 'w')):
        it += scatola(x, 18, 62, 104, nome, c, parte=parte)
    it += scatola(236, 76, 52, 46, 'Z', 'accent', parte='z')
    it += [
        scritta(171, ys[2], T(en, 'calcola', 'compute'), 'force', 14.5, parte='v'),
        scritta(262, ys[2], T(en, 'segna', 'mark'), 'accent', 14.5, parte='z'),
        scritta(353, ys[2], T(en, 'disfa', 'undo'), 'force2', 14.5, parte='w'),
    ]
    return dict(w=436, h=166, items=it)


@fig
def duerettedaconfrontare(en):
    p = Piano(48, 186, 15.5, 7.4)
    # ascisse: log10 dei casi; ordinate: log10 dei secondi, più sei
    o, q = (lambda x: x - 0.3 - 9 + 6), (lambda x: x / 2 - 0.1 - 4 + 6)
    k = 2 * (9 - 4 + 0.2)
    it = p.assi(0, 24.4, 0, 21.5)
    it += [
        p.linea(3.3, 0, 24, o(24), 'force2', 3.2, parte='o'),
        p.linea(0, q(0), 24, q(24), 'force', 3.2, parte='q'),
        p.linea(k, 0, k, o(k), 'muted', 1.2, dash=True),
        p.punto(k, o(k), 'accent', 6, parte='p'),
        scritta(p.X(17.2), p.Y(19), T(en, 'ordinaria', 'ordinary'), 'force2', 15, a='end', parte='o'),
        scritta(p.X(24), p.Y(8.4), T(en, 'quantistica', 'quantum'), 'force', 15, a='end', parte='q'),
        scritta(p.X(k) + 8, p.Y(3.2), T(en, 'pareggio', 'break-even'), 'accent', 15, a='start', parte='p'),
        scritta(p.X(12), 226, T(en, 'casi possibili N', 'possible cases N'), 'muted', 14),
        scritta(16, 18, T(en, 'durata', 'duration'), 'muted', 14, a='start'),
    ]
    for v, s in ((0, '1'), (10, '10¹⁰'), (20, '10²⁰')):
        it += [
            tratto([p.X(v), p.Y(0) - 4, p.X(v), p.Y(0) + 4], 'muted', 1.4),
            scritta(p.X(v), p.Y(0) + 20, s, 'muted', 13.5),
        ]
    return dict(w=440, h=238, items=it)


# ----------------------------------------------------------------- la trasformata di Fourier


@fig
def ritmoepettine(en):
    n, r = 32, 4
    it = []
    righe = (
        (74, [0.9 if k % r == 1 else 0 for k in range(n)], 'force2', 'r', T(en, 'passo r = 4', 'step r = 4')),
        (
            170,
            [0.9 if k % (n // r) == 0 else 0 for k in range(n)],
            'force',
            'p',
            T(en, 'picchi ogni N/r = 8', 'peaks every N/r = 8'),
        ),
    )
    for zero, valori, c, parte, nome in righe:
        it += [
            tratto([20, zero, 420, zero], 'muted', 1.4),
            scritta(20, zero - 54, nome, c, 14.5, a='start', parte=parte),
        ]
        for k, v in enumerate(valori):
            if v:
                it.append(colonna(28 + 12.4 * k, zero, 44 * v, 8, c, parte=parte))
    it += [
        freccia([444, 60, 444, 142], 'accent', 2.6, parte='f'),
        scritta(470, 107, 'QFT', 'accent', 15, parte='f'),
        scritta(28 + 12.4 * 5, 92, '5', 'muted', 13.5),
        scritta(28 + 12.4, 92, '1', 'muted', 13.5),
        *(scritta(28 + 12.4 * k, 188, str(k), 'muted', 13.5) for k in (0, 8, 16, 24)),
    ]
    return dict(w=494, h=198, items=it)


@fig
def lancettedeiqubit(en):
    # x = 3 su quattro qubit: ogni lancetta fa il doppio della precedente
    x, n = 3, 4
    it = []
    for k in range(n):
        cx = 392 - 108 * k
        giri = x * 2**k / 2**n
        it += quadrante(cx, 78, 38, giri % 1, ('force', 'accent', 'force2', 'force3')[k], 3.4, parte='abcd'[k])
        it += [
            scritta(cx, 26, T(en, f'qubit {k}', f'qubit {k}'), 'muted', 14.5),
            scritta(
                cx,
                142,
                ('3/16', '3/8', '3/4', '1/2')[k],
                ('force', 'accent', 'force2', 'force3')[k],
                17,
                parte='abcd'[k],
            ),
        ]
        if k:
            it += [
                freccia([cx + 66, 78, cx + 44, 78], 'muted', 1.8),
                scritta(cx + 55, 68, '×2', 'muted', 13.5),
            ]
    return dict(w=450, h=156, items=it)


@fig
def circuitodifourier(en):
    ys = [36, 86, 136, 186]
    it = []
    for k, y in enumerate(ys):
        it += filo(34, 454, y, str(3 - k))
    x = 56
    for q in range(4):
        it += porta(x, ys[q], 'H', 'force', 30, 15, parte='h')
        x += 36
        for k in range(q + 1, 4):
            d = k - q
            nome, c, parte = (('S', 'accent', 'p'), ('T', 'accent', 'p'), ('√T', 'force2', 'c'))[d - 1]
            it += [
                tratto([x, ys[q], x, ys[k]], c, 2, parte=parte),
                dict(t='circle', p=[x, ys[k], 4.6], c=c, parte=parte),
                *porta(x, ys[q], nome, c, 30, 14, parte=parte),
            ]
            x += 36
    for a, b, dx in ((0, 3, 0), (1, 2, 22)):
        px = x + dx - 8
        it.append(tratto([px, ys[a], px, ys[b]], 'force3', 2, parte='s'))
        for y in (ys[a], ys[b]):
            it += [
                tratto([px - 6, y - 6, px + 6, y + 6], 'force3', 2.2, parte='s'),
                tratto([px - 6, y + 6, px + 6, y - 6], 'force3', 2.2, parte='s'),
            ]
    return dict(w=470, h=212, items=it)


@fig
def sommadilancette(en):
    x, b, n = 5, 6, 4
    it = []
    for j, k in enumerate((3, 2, 1, 0)):
        cx = 62 + 108 * j
        da, giro = x * 2**k / 2**n % 1, b * 2**k / 2**n % 1
        it += quadrante(cx, 70, 40, da, 'force2', 2.6, parte='x')
        fine = (da + giro) % 1
        px, py = cx + 0.84 * 40 * math.cos(GIRO * fine), 70 - 0.84 * 40 * math.sin(GIRO * fine)
        it += [
            tratto([cx, 70, round(px, 1), round(py, 1)], 'force', 3.4, parte='s'),
            dict(t='circle', p=[round(px, 1), round(py, 1), 4.6], c='force', parte='s'),
        ]
        if giro:
            pts = [
                [
                    round(cx + 20 * math.cos(GIRO * (da + giro * m / 20)), 1),
                    round(70 - 20 * math.sin(GIRO * (da + giro * m / 20)), 1),
                ]
                for m in range(21)
            ]
            it.append(dict(t='poly', pts=pts, c='accent', w=2, parte='b'))
        it += [
            scritta(cx, 20, f'qubit {k}', 'muted', 14),
            scritta(cx, 134, ('+' + ('0', '1/2', '3/4', '3/8')[j]), 'accent', 15.5, parte='b'),
        ]
    return dict(w=448, h=148, items=it)


# ----------------------------------------------------------------- la fase


@fig
def controllofradueh(en):
    su, giu = 44, 108
    it = [*filo(40, 250, su), *filo(40, 262, giu)]
    it += [scritta(22, su + 6, '|0⟩', 'ax', 17), scritta(22, giu + 6, '|u⟩', 'ax', 17)]
    it += porta(74, su, 'H', 'force2', parte='h') + porta(202, su, 'H', 'force2', parte='h')
    it += [
        tratto([138, su, 138, giu], 'accent', 2.2, parte='u'),
        dict(t='circle', p=[138, su, 5], c='accent', parte='u'),
        *porta(138, giu, 'U', 'accent', parte='u'),
        *misuratore(250, su, 'force', parte='p'),
        scritta(276, giu + 6, '|u⟩', 'ax', 17),
    ]
    p = Piano(322, 128, 116, 92)
    it += p.assi(0, 1.04, 0, 1.08)
    it += [
        p.curva(lambda v: (1 + math.cos(GIRO * v)) / 2, 0, 1, 'force', 3, parte='p'),
        scritta(p.X(0.5), 16, 'P(0)', 'force', 15, i=True, parte='p'),
        *tacche(p, (0, 0.5, 1), lambda v: ('0', '1/2', '1')[int(2 * v)]),
        scritta(p.X(0.76), 150, 'φ', 'ax', 16, i=True),
    ]
    return dict(w=452, h=162, items=it)


@fig
def cifredallultima(en):
    # φ = 0,1011: i giri con 8, 4, 2, 1 porte, letti da destra
    cifre = (1, 0, 1, 1)
    grezze = (11 / 16, 3 / 8, 3 / 4, 1 / 2)
    it = []
    for j in range(4):
        cx = 58 + 108 * j
        nota = sum(c / 2 ** (k + 2) for k, c in enumerate(cifre[j + 1 :]))
        it += quadrante(cx, 78, 38, grezze[j], 'muted', 2, parte='g')
        giusta = (grezze[j] - nota) % 1
        x, y = cx + 0.84 * 38 * math.cos(GIRO * giusta), 78 - 0.84 * 38 * math.sin(GIRO * giusta)
        c = 'force' if cifre[j] else 'force2'
        it += [
            tratto([cx, 78, round(x, 1), round(y, 1)], c, 4, parte='c'),
            dict(t='circle', p=[round(x, 1), round(y, 1), 4.8], c=c, parte='c'),
            scritta(
                cx,
                26,
                T(
                    en,
                    ('una porta', '2 porte', '4 porte', '8 porte')[j],
                    ('one gate', '2 gates', '4 gates', '8 gates')[j],
                ),
                'muted',
                14,
            ),
            scritta(cx, 152, str(cifre[j]), c, 24, parte='c'),
        ]
    it += [
        scritta(16, 151, '0,' if not en else '0.', 'ax', 24),
        freccia([392, 178, 48, 178], 'accent', 2.2, parte='o'),
        scritta(220, 198, T(en, 'si legge da destra', 'read from the right'), 'accent', 14.5, parte='o'),
    ]
    return dict(w=446, h=210, items=it)


@fig
def duepostivicini(en):
    n, fase = 16, 0.34
    quota = lambda y: (math.sin(math.pi * n * (fase - y / n)) / (n * math.sin(math.pi * (fase - y / n)))) ** 2
    x = lambda y: 36 + 25.4 * y
    zero, h = 170, 200
    it = [tratto([20, zero, 432, zero], 'muted', 1.4)]
    for y in range(n):
        vicino = y in (5, 6)
        it.append(colonna(x(y), zero, h * quota(y), 17, 'force' if vicino else 'force2', parte='v' if vicino else 'r'))
        it.append(scritta(x(y), zero + 18, str(y), 'muted', 13))
    it += [
        tratto([x(n * fase), zero, x(n * fase), 24], 'accent', 2, dash=True, parte='f'),
        scritta(
            x(n * fase) + 8,
            30,
            T(en, 'la fase vera: 16φ = 5,44', 'the true phase: 16φ = 5.44'),
            'accent',
            14.5,
            a='start',
            parte='f',
        ),
        scritta(x(5) - 13, zero - h * quota(5) + 14, f'{100 * quota(5):.0f}%', 'force', 14.5, a='end', parte='v'),
        scritta(x(6) + 14, zero - h * quota(6) + 6, f'{100 * quota(6):.0f}%', 'force', 14.5, a='start', parte='v'),
    ]
    return dict(w=446, h=200, items=it)


@fig
def dueversidelpasso(en):
    # il passo di Grover gira di 2θ in un verso o nell'altro: due picchi simmetrici
    cx, cy, r = 92, 104, 66
    it = [dict(t='circle', p=[cx, cy, r], c='body'), dict(t='poly', pts=tondo(cx, cy, r, 60), c='muted', w=1.4)]
    a = 0.13
    for s, c, parte in ((1, 'force', 'p'), (-1, 'accent', 'm')):
        x, y = cx + r * math.cos(GIRO * a), cy - s * r * math.sin(GIRO * a)
        it += [
            freccia([cx, cy, round(x, 1), round(y, 1)], c, 3, parte=parte),
            scritta(x + 12, y + (-2 if s > 0 else 14), ('+2θ', '−2θ')[s < 0], c, 15, i=True, a='start', parte=parte),
        ]
    p = Piano(222, 164, 220, 150)
    it += p.assi(0, 1.02)
    n = 32
    quota = lambda y, f: (
        (math.sin(math.pi * n * (f - y / n)) / (n * math.sin(math.pi * (f - y / n)))) ** 2
        if abs(f - y / n) > 1e-9
        else 1
    )
    for y in range(n):
        for f, c, parte in ((a, 'force', 'p'), (1 - a, 'accent', 'm')):
            v = quota(y, f) / 2
            if v > 0.004:
                it.append(colonna(p.X(y / n), 164, 260 * v, 5, c, parte=parte))
    it += [
        scritta(p.X(0), 184, '0', 'muted', 13.5),
        scritta(p.X(1), 184, '1', 'muted', 13.5),
        scritta(p.X(0.5), 184, T(en, 'fase letta', 'phase read'), 'muted', 14),
        scritta(
            p.X(0.5),
            26,
            T(en, 'da qui il numero di soluzioni', 'from here the number of solutions'),
            'force2',
            14.5,
            parte='n',
        ),
    ]
    return dict(w=460, h=196, items=it)


# ----------------------------------------------------------------- il periodo


@fig
def potenzeincerchio(en):
    cx, cy, r = 104, 100, 66
    valori = (1, 7, 4, 13)
    it = [dict(t='poly', pts=tondo(cx, cy, r, 60), c='muted', w=1.3)]
    dove = [(cx + r * math.cos(t), cy - r * math.sin(t)) for t in (math.pi / 2 - k * math.pi / 2 for k in range(4))]
    for k, v in enumerate(valori):
        x, y = dove[k]
        c = {0: 'force', 2: 'accent'}.get(k, 'force2')
        parte = {0: 'u', 2: 'm'}.get(k, 'g')
        it += [
            dict(t='circle', p=[round(x, 1), round(y, 1), 18], c='body'),
            dict(t='poly', pts=tondo(x, y, 18), c=c, w=2.4, parte=parte),
            scritta(x, y + 6, str(v), c, 17, parte=parte),
        ]
    it.append(scritta(cx, cy + 6, '×7', 'muted', 16))
    it += [
        scritta(
            214,
            52,
            T(en, 'il giro ha 4 tappe: r = 4', 'the round has 4 stops: r = 4'),
            'force',
            15,
            a='start',
            parte='u',
        ),
        scritta(214, 84, T(en, 'a metà strada: 7² = 4', 'halfway: 7² = 4'), 'accent', 15, a='start', parte='m'),
        scritta(214, 122, T(en, 'MCD(4 − 1, 15) = 3', 'GCD(4 − 1, 15) = 3'), 'force3', 16, a='start', parte='f'),
        scritta(214, 148, T(en, 'MCD(4 + 1, 15) = 5', 'GCD(4 + 1, 15) = 5'), 'force3', 16, a='start', parte='f'),
    ]
    return dict(w=440, h=200, items=it)


@fig
def dueregistri(en):
    su, giu = 48, 122
    it = []
    for y in (su, giu):
        it += [*filo(52, 408, y), tratto([52, y + 5, 408, y + 5], 'muted', 1.8)]
    it += [scritta(30, su + 8, '|0⟩', 'ax', 17), scritta(30, giu + 8, '|0⟩', 'ax', 17)]
    it += porta(86, su + 2, 'H', 'force2', parte='h')
    it += scatola(132, 22, 92, 130, 'aˣ', 'accent', 22, parte='u')
    it += misuratore(262, giu + 2, 'force3', parte='s')
    it += scatola(288, 26, 62, 50, 'QFT', 'force', 17, parte='q')
    it += misuratore(388, su + 2, 'force', parte='q')
    it += [
        scritta(178, 176, T(en, 'le potenze', 'the powers'), 'accent', 14.5, parte='u'),
        scritta(276, 176, T(en, 'un valore', 'one value'), 'force3', 14.5, parte='s'),
        scritta(376, 104, T(en, 'i picchi', 'the peaks'), 'force', 14.5, parte='q'),
    ]
    return dict(w=430, h=188, items=it)


@fig
def frazionivicine(en):
    # 427/512 e le sue ridotte 0, 1, 5/6
    X = lambda v: 28 + 392 * v
    it = [tratto([X(0), 92, X(1), 92], 'muted', 1.6)]
    for j in range(7):
        it.append(tratto([X(j / 6), 84, X(j / 6), 100], 'muted', 1.6))
        it.append(
            scritta(
                X(j / 6),
                120,
                ('0', '1/6', '2/6', '3/6', '4/6', '5/6', '1')[j],
                'force2' if j == 5 else 'muted',
                14.5,
                parte='r' if j == 5 else 'a',
            )
        )
    y = 427 / 512
    it += [
        dict(t='circle', p=[round(X(y), 1), 92, 6.5], c='force', parte='y'),
        scritta(X(y), 26, '427/512', 'force', 15.5, parte='y'),
        tratto([X(y), 34, X(y), 84], 'force', 1.4, dash=True, parte='y'),
    ]
    archi = ((0, 1, 40, '0'), (1, 5 / 6, 22, '1'))
    for da, a, alto, _ in archi:
        pts = [
            [round(X(da + (a - da) * k / 20), 1), round(92 - 6 - alto * math.sin(math.pi * k / 20), 1)]
            for k in range(21)
        ]
        it.append(dict(t='poly', pts=pts, c='accent', w=2, parte='p'))
    it += [
        scritta(
            X(0.32),
            30,
            T(en, 'prima ridotta, seconda, terza', 'first convergent, second, third'),
            'accent',
            14.5,
            parte='p',
        ),
        scritta(X(5 / 6), 146, T(en, 'denominatore: il periodo', 'denominator: the period'), 'force2', 14.5, parte='r'),
    ]
    return dict(w=448, h=158, items=it)


@fig
def duecrescite(en):
    ln = lambda b: b * math.log(2)
    crivello = lambda b: (64 / 9) ** (1 / 3) * ln(b) ** (1 / 3) * math.log(ln(b)) ** (2 / 3) / math.log(10)
    base = crivello(829) - math.log10(2700)
    p = Piano(52, 178, 0.092, 3.9)
    it = p.assi(0, 4300, 0, 38)
    it += [
        p.curva(lambda b: crivello(b) - base + 4, 560, 4200, 'force2', 3.2, parte='o'),
        p.curva(lambda b: math.log10(0.3 * b**3 / 1e5 / 3.156e7) + 6, 700, 4200, 'force', 3.2, parte='q'),
        scritta(p.X(1960), p.Y(31), T(en, 'metodo ordinario', 'ordinary method'), 'force2', 15, a='end', parte='o'),
        scritta(p.X(4200), p.Y(8.2), T(en, 'periodo quantistico', 'quantum period'), 'force', 15, a='end', parte='q'),
        p.linea(2048, 0, 2048, 36, 'accent', 1.6, dash=True, parte='c'),
        scritta(p.X(2048), 200, '2048', 'accent', 14.5, parte='c'),
        scritta(p.X(1024), 200, '1024', 'muted', 13.5),
        scritta(p.X(4096), 200, '4096', 'muted', 13.5),
        scritta(16, 18, T(en, 'anni di lavoro', 'years of work'), 'muted', 14, a='start'),
        scritta(p.X(2100), 222, T(en, 'bit della chiave', 'bits of the key'), 'muted', 14),
    ]
    return dict(w=460, h=232, items=it)
