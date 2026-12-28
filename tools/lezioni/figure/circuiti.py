"""Le figure delle porte e dei circuiti: giri della sfera, registri, compilazione, programmi (3.17.0)."""

import math

from .base import Piano, T, fig
from .neurali import freccia, riquadro, tratto
from .quantistica import GRADI
from .statistica import scritta, tacche

CA, SA, CE, SE = math.cos(0.41), math.sin(0.41), math.cos(0.26), math.sin(0.26)


# ----------------------------------------------------------------- la sfera


class Sfera:
    """La sfera di Bloch vista di fronte, con la stessa proiezione di src/frontiera/bloch.js."""

    def __init__(self, cx, cy, r):
        self.cx, self.cy, self.r = cx, cy, r

    def p(self, v, k=1.0):
        x, y, z = v
        return [
            round(self.cx + k * self.r * (CA * y - SA * x), 1),
            round(self.cy - k * self.r * (CE * z - SE * (CA * x + SA * y)), 1),
        ]

    def via(self, punti, c='muted', w=1.2, **altro):
        return dict(t='poly', pts=[self.p(v) for v in punti], c=c, w=w, **altro)

    def fondo(self):
        giro = [k * math.pi / 24 for k in range(49)]
        return [
            dict(t='circle', p=[self.cx, self.cy, self.r], c='body'),
            self.via([(math.cos(t), math.sin(t), 0) for t in giro]),
            self.via([(0, math.sin(t), math.cos(t)) for t in giro]),
        ]

    def nome(self, v, s, k=1.2, c='ax', size=15, **altro):
        x, y = self.p(v, k)
        return scritta(x, y + 5, s, c, size, **altro)

    def freccia(self, v, c='force', w=3, **altro):
        return freccia([self.cx, self.cy, *self.p(v)], c, w, **altro)


def ruota(v, n, gradi):
    """Il punto v dopo un giro attorno all'asse n, lungo uno."""
    c, s = math.cos(gradi * GRADI), math.sin(gradi * GRADI)
    k = sum(a * b for a, b in zip(v, n, strict=True)) * (1 - c)
    croce = (n[1] * v[2] - n[2] * v[1], n[2] * v[0] - n[0] * v[2], n[0] * v[1] - n[1] * v[0])
    return tuple(a * c + b * s + e * k for a, b, e in zip(v, croce, n, strict=True))


def arco(v, n, gradi, passi=24):
    """I punti che v attraversa durante il giro."""
    return [ruota(v, n, gradi * k / passi) for k in range(passi + 1)]


# ----------------------------------------------------------------- i circuiti


def filo(x0, x1, y, nome=None, c='muted'):
    """Un filo, con il numero del qubit a sinistra."""
    it = [tratto([x0, y, x1, y], c, 1.8)]
    if nome is not None:
        it.append(scritta(x0 - 14, y + 5, nome, 'muted', 14.5))
    return it


def porta(x, y, nome, c='force', largo=34, size=16, i=True, **altro):
    """Una porta a un qubit: un quadrato con il suo nome."""
    return [
        dict(t='rect', p=[x - largo / 2, y - 16, largo, 32], c='body', r=5),
        riquadro(x - largo / 2, y - 16, largo, 32, c, r=5, **altro),
        scritta(x, y + 6, nome, 'ax', size, i=i, **altro),
    ]


def cnot(x, controllo, bersaglio, c='accent', altri=(), **altro):
    """Un CNOT, o una Toffoli se ci sono altri controlli: pallino pieno sul controllo, cerchio con la croce sul bersaglio."""
    r, estremo = 11, bersaglio + (11 if bersaglio > controllo else -11)
    punti = [dict(t='circle', p=[x, y, 5], c=c, **altro) for y in (controllo, *altri)]
    return [
        tratto([x, controllo, x, estremo], c, 2.2, **altro),
        *punti,
        dict(t='poly', pts=tondo(x, bersaglio, r), c=c, w=2.2, **altro),
        tratto([x - r, bersaglio, x + r, bersaglio], c, 2.2, **altro),
    ]


def tondo(cx, cy, r, passi=32):
    return [
        [round(cx + r * math.cos(2 * math.pi * k / passi), 1), round(cy + r * math.sin(2 * math.pi * k / passi), 1)]
        for k in range(passi + 1)
    ]


# ----------------------------------------------------------------- porte a un qubit


@fig
def colonnediunaporta(en):
    # da ogni partenza due strade: le quattro ampiezze della radice di X
    su, giu, x0, x1 = 60, 188, 58, 322
    it = [
        freccia([x0 + 26, su, x1 - 28, su], 'force', 2.6, parte='u'),
        freccia([x0 + 26, su, x1 - 28, giu], 'force', 2.6, parte='u'),
        freccia([x0 + 26, giu, x1 - 28, su], 'accent', 2.6, parte='d'),
        freccia([x0 + 26, giu, x1 - 28, giu], 'accent', 2.6, parte='d'),
        scritta(180, su - 10, '(1+i)/2', 'force', 14.5, parte='u'),
        scritta(114, 117, '(1−i)/2', 'force', 14.5, parte='u'),
        scritta(114, 143, '(1−i)/2', 'accent', 14.5, parte='d'),
        scritta(180, giu + 22, '(1+i)/2', 'accent', 14.5, parte='d'),
        scritta(x0, su + 6, '|0⟩', 'force', 21, parte='u'),
        scritta(x0, giu + 6, '|1⟩', 'accent', 21, parte='d'),
        scritta(x0, 22, T(en, 'partenza', 'start'), 'muted', 14),
        scritta(x1, 22, T(en, 'arrivo', 'arrival'), 'muted', 14),
    ]
    for y, nome in ((su, '|0⟩'), (giu, '|1⟩')):
        it += [scritta(x1, y + 6, nome, 'ax', 21), scritta(388, y + 6, '50%', 'force2', 15, parte='q')]
    return dict(w=420, h=222, items=it)


@fig
def assedelgiro(en):
    S = Sfera(150, 148, 104)
    n = (0.42, 0.42, math.sqrt(1 - 2 * 0.42**2))
    v = (0.93, -0.2, math.sqrt(1 - 0.93**2 - 0.04))
    punti = arco(v, n, 115)
    centro = tuple(sum(p * q for p, q in zip(v, n, strict=True)) * q for q in n)
    piccolo = [tuple(c + 0.42 * (x - c) for x, c in zip(p, centro, strict=True)) for p in punti]
    tutto = arco(v, n, 360, 60)
    it = S.fondo()
    it += [
        S.via(tutto, 'muted', 1.4),
        tratto([*S.p(n, -1.25), *S.p(n, 1.0)], 'force', 1.8, dash=True, parte='n'),
        freccia([*S.p(n, 1.0), *S.p(n, 1.32)], 'force', 3, parte='n'),
        S.nome(n, 'n̂', 1.6, 'force', 19, parte='n'),
        S.via(punti, 'accent', 3.4, parte='p'),
        tratto([*S.p(centro), *S.p(punti[0])], 'force2', 1.6, parte='t'),
        tratto([*S.p(centro), *S.p(punti[-1])], 'force2', 1.6, parte='t'),
        S.via(piccolo, 'force2', 2.4, parte='t'),
        dict(t='circle', p=[*S.p(punti[0]), 5], c='accent', parte='p'),
        dict(t='circle', p=[*S.p(punti[-1]), 6.5], c='accent', parte='p'),
        scritta(300, 120, 'θ', 'force2', 22, i=True, a='start', parte='t'),
        scritta(322, 120, T(en, 'l’angolo del giro', 'the angle of the turn'), 'force2', 14.5, a='start', parte='t'),
        scritta(300, 82, T(en, 'l’asse resta fermo', 'the axis stays still'), 'force', 14.5, a='start', parte='n'),
        scritta(300, 158, T(en, 'la strada di un punto', 'the path of a point'), 'accent', 14.5, a='start', parte='p'),
    ]
    return dict(w=470, h=266, items=it)


@fig
def trepassidelmappamondo(en):
    # tre sfere: su se stessa, inclinata, girata in longitudine
    it = []
    lam, teta, fi = 50, 55, 70
    z, y = (0, 0, 1), (0, 1, 0)
    polo = [z, z, ruota(z, y, teta)]
    fine = ruota(polo[2], z, fi)
    passi = (
        ('λ', T(en, 'su se stesso', 'on itself'), 'force3', 'l'),
        ('θ', T(en, 'inclinazione', 'tilt'), 'force2', 't'),
        ('φ', T(en, 'longitudine', 'longitude'), 'accent', 'f'),
    )
    for k, (simbolo, nome, c, parte) in enumerate(passi):
        S = Sfera(78 + 150 * k, 92, 58)
        it += S.fondo()
        if k == 0:
            it.append(S.via(arco((0.45, 0, math.sqrt(1 - 0.45**2)), z, lam + 40), c, 3, parte=parte))
            dove = z
        elif k == 1:
            it.append(S.via(arco(z, y, teta), c, 3.4, parte=parte))
            dove = polo[2]
        else:
            it.append(S.via(arco(polo[2], z, fi), c, 3.4, parte=parte))
            dove = fine
        it += [
            S.freccia(dove, 'force', 2.8),
            scritta(78 + 150 * k, 178, simbolo, c, 20, i=True, parte=parte),
            scritta(78 + 150 * k, 200, nome, c, 14, parte=parte),
        ]
        if k < 2:
            it.append(freccia([144 + 150 * k, 92, 164 + 150 * k, 92], 'muted', 2))
    it.append(scritta(78, 18, '|0⟩', 'force', 15))
    return dict(w=456, h=212, items=it)


@fig
def trecolpieunerrore(en):
    p = Piano(222, 186, 640, 1500)
    uno, tre = (lambda e: math.sin(math.pi * e / 2) ** 2), (lambda e: math.sin(math.pi * e / 2) ** 4)
    it = p.assi(-0.24, 0.24)
    it += [
        p.linea(0, 0, 0, 0.105, 'muted', 1.2, dash=True),
        p.curva(uno, -0.2, 0.2, 'force', 3.2, parte='u'),
        p.curva(tre, -0.24, 0.24, 'accent', 3.2, parte='t'),
        p.linea(-0.2, 0.05, 0.2, 0.05, 'muted', 1),
        scritta(p.X(-0.2) - 8, p.Y(0.05) + 5, '5%', 'muted', 13.5, a='end'),
        scritta(p.X(0.16) - 4, p.Y(0.093), T(en, 'un colpo', 'one pulse'), 'force', 15, a='end', parte='u'),
        scritta(p.X(0.266), p.Y(0.023), T(en, 'tre colpi', 'three pulses'), 'accent', 15, a='end', parte='t'),
        scritta(222, 228, T(en, 'errore ε della spinta', 'error ε of the push'), 'force2', 14.5, parte='e'),
        scritta(28, 30, T(en, 'probabilità di fallire', 'probability of failing'), 'muted', 14, a='start'),
        *tacche(p, (-0.2, -0.1, 0, 0.1, 0.2), lambda v: f'{100 * v:.0f}%'.replace('-', '−')),
    ]
    return dict(w=444, h=240, items=it)


# ----------------------------------------------------------------- porte a più qubit


@fig
def trecnotescambio(en):
    su, giu = 58, 128
    xs = (110, 220, 330)
    it = [*filo(44, 412, su, '1'), *filo(44, 412, giu, '0')]
    it += cnot(xs[0], su, giu, parte='d') + cnot(xs[1], giu, su, parte='b') + cnot(xs[2], su, giu, parte='c')
    alto = (('x', 'force', 'a'), ('x', 'force', 'a'), ('y', 'accent', 'b'), ('y', 'accent', 'b'))
    basso = (('y', 'accent', 'a'), ('x⊕y', 'force2', 'd'), ('x⊕y', 'force2', 'd'), ('x', 'force', 'c'))
    for k, x in enumerate((68, 165, 275, 385)):
        it += [
            scritta(x, su - 12, alto[k][0], alto[k][1], 18, i=True, parte=alto[k][2]),
            scritta(x, giu + 26, basso[k][0], basso[k][1], 18, i=True, parte=basso[k][2]),
        ]
    it += [
        scritta(68, 190, T(en, 'prima', 'before'), 'muted', 14),
        scritta(385, 190, T(en, 'scambiati', 'swapped'), 'muted', 14),
    ]
    return dict(w=430, h=204, items=it)


@fig
def cnotrovesciato(en):
    su, giu = 48, 122
    it = [*filo(38, 222, su, '1'), *filo(38, 222, giu, '0')]
    for x in (72, 188):
        it += porta(x, su, 'H', 'force2', parte='h') + porta(x, giu, 'H', 'force2', parte='h')
    it += cnot(130, su, giu, 'accent', parte='c')
    it.append(scritta(252, 92, '=', 'ax', 26))
    it += [*filo(298, 404, su, '1'), *filo(298, 404, giu, '0')]
    it += cnot(351, giu, su, 'force', parte='r')
    it += [
        scritta(130, 168, T(en, 'comanda il qubit 1', 'qubit 1 controls'), 'accent', 14.5, parte='c'),
        scritta(351, 168, T(en, 'comanda il qubit 0', 'qubit 0 controls'), 'force', 14.5, parte='r'),
    ]
    return dict(w=430, h=184, items=it)


@fig
def calcolacopiadisfa(en):
    ys = (44, 100, 156)
    nomi = ('x', '0', 'y')
    it = []
    for y, nome in zip(ys, nomi, strict=True):
        it += filo(46, 392, y)
        it.append(scritta(28, y + 6, f'|{nome}⟩', 'ax', 17))
    for x, nome, c, parte in ((112, 'V', 'force', 'v'), (324, 'V†', 'force2', 'w')):
        it += [
            dict(t='rect', p=[x - 30, ys[0] - 22, 60, ys[1] - ys[0] + 44], c='body', r=6),
            riquadro(x - 30, ys[0] - 22, 60, ys[1] - ys[0] + 44, c, parte=parte),
            scritta(x, 78, nome, c, 22, i=True, parte=parte),
        ]
    it += cnot(218, ys[1], ys[2], 'accent', parte='c')
    it += [
        scritta(176, ys[1] - 10, 'f, g', 'force', 15, i=True, parte='v'),
        scritta(266, ys[1] - 10, 'f, g', 'force', 15, i=True, parte='v'),
        scritta(414, ys[0] + 6, '|x⟩', 'ax', 17),
        scritta(414, ys[1] + 6, '|0⟩', 'force2', 17, parte='w'),
        scritta(425, ys[2] + 6, '|y⊕f⟩', 'accent', 16, parte='c'),
        scritta(112, 200, T(en, 'calcola', 'compute'), 'force', 14.5, parte='v'),
        scritta(218, 200, T(en, 'copia', 'copy'), 'accent', 14.5, parte='c'),
        scritta(324, 200, T(en, 'disfa', 'undo'), 'force2', 14.5, parte='w'),
    ]
    return dict(w=456, h=212, items=it)


@fig
def tuttiivaloriinunostato(en):
    ys = (38, 78, 118, 172)
    it = []
    for y in ys:
        it += filo(46, 268, y)
        it.append(scritta(28, y + 6, '|0⟩', 'ax', 16))
    for y in ys[:3]:
        it += porta(86, y, 'H', 'force', parte='h')
    it += [
        dict(t='rect', p=[150, 18, 66, 174], c='body', r=6),
        riquadro(150, 18, 66, 174, 'accent', parte='u'),
        scritta(178, 112, 'U', 'accent', 24, i=True, parte='u'),
        scritta(193, 118, 'f', 'accent', 15, i=True, parte='u'),
    ]
    valori = (0, 1, 1, 0, 1, 0, 0, 1)
    for k, v in enumerate(valori):
        y = 34 + 21.5 * k
        it += [
            scritta(296, y, f'|{k:03b}⟩', 'ax', 14.5, a='start'),
            scritta(346, y, f'|{v}⟩', 'force2', 14.5, a='start', parte='f'),
            tratto([382, y - 5, 414, y - 5], 'force2', 5, parte='f'),
        ]
    it.append(scritta(398, 206, '1/8', 'muted', 14))
    it.append(scritta(330, 206, 'x, f(x)', 'muted', 14, i=True))
    return dict(w=436, h=216, items=it)


# ----------------------------------------------------------------- universalità e compilazione


@fig
def scattichenonsiripetono(en):
    # gli arrivi di HT ripetuta, e quante T servono per una certa distanza
    cx, cy, r, scatto = 116, 118, 82, 148.6
    dove = lambda k, m=1.0: (cx + m * r * math.cos(k * scatto * GRADI), cy - m * r * math.sin(k * scatto * GRADI))
    it = [dict(t='circle', p=[cx, cy, r], c='body'), dict(t='poly', pts=tondo(cx, cy, r, 60), c='muted', w=1.4)]
    for k in range(4):
        a, b = dove(k), dove(k + 1)
        it.append(freccia([*a, *(p + 0.94 * (q - p) for p, q in zip(a, b, strict=True))], 'muted', 1.4))
    it += [dict(t='circle', p=[*dove(k), 4.4], c='accent', parte='p') for k in range(30)]
    for k in range(5):
        x, y = dove(k, 1.2)
        it.append(scritta(x, y + 5, str(k), 'ax', 14, parte='p'))
    p = Piano(286, 196, 17.4, 1.55)
    it += p.assi(0, 10.6, 0, 106)
    it += [
        p.linea(0, 0, 10, 99.7, 'force', 3.2, parte='t'),
        p.linea(6, 0, 6, 59.8, 'muted', 1.2, dash=True),
        p.linea(0, 59.8, 6, 59.8, 'muted', 1.2, dash=True),
        p.punto(6, 59.8, 'force', 5.5, parte='t'),
        scritta(278, p.Y(59.8) + 5, '60', 'force', 14.5, a='end', parte='t'),
        scritta(278, p.Y(100) + 5, 't', 'force', 17, a='end', i=True, parte='t'),
    ]
    for d, s in ((2, '10⁻²'), (6, '10⁻⁶'), (10, '10⁻¹⁰')):
        it += [
            tratto([p.X(d), p.Y(0) - 4, p.X(d), p.Y(0) + 4], 'muted', 1.4),
            scritta(p.X(d), p.Y(0) + 21, s, 'force2', 14, parte='e'),
        ]
    it.append(scritta(p.X(5), 240, T(en, 'precisione ε', 'precision ε'), 'force2', 14.5, parte='e'))
    it.append(scritta(cx, 240, T(en, 'gli arrivi di HT', 'the arrivals of HT'), 'accent', 14.5, parte='p'))
    return dict(w=490, h=252, items=it)


@fig
def trepezziduecnot(en):
    su, giu = 44, 104
    xs = (92, 146, 200, 254, 308)
    it = [*filo(44, 380, su, '1'), *filo(44, 380, giu, '0')]
    for x, nome in zip(xs[::2], 'CBA', strict=True):
        it += porta(x, giu, nome, 'force')
    for x in xs[1::2]:
        it += cnot(x, su, giu, 'accent', parte='u')
    it += porta(346, su, 'P', 'force2', parte='p')
    it.append(scritta(372, su - 12, 'α', 'force2', 16, i=True, parte='p'))
    righe = (
        (166, T(en, 'controllo a 0', 'control at 0'), 'C·B·A', T(en, 'nulla', 'nothing'), 'force', 'z'),
        (206, T(en, 'controllo a 1', 'control at 1'), 'C·XBX·A', 'U', 'accent', 'u'),
    )
    for y, nome, dentro, esito, c, parte in righe:
        passi = dentro.split('·')
        it.append(scritta(20, y + 5, nome, c, 14.5, a='start', parte=parte))
        for x, s in zip((150, 214, 278), passi, strict=True):
            largo = 34 if len(s) == 1 else 58
            it += [
                riquadro(x - largo / 2, y - 15, largo, 30, c if len(s) > 1 or parte == 'z' else 'force', parte=parte),
                scritta(x, y + 6, s, 'ax', 16, i=True, parte=parte),
            ]
        it += [
            freccia([306, y, 334, y], c, 2.2, parte=parte),
            scritta(344, y + 6, esito, c, 16, a='start', parte=parte),
        ]
    return dict(w=412, h=232, items=it)


@fig
def chipassaattraverso(en):
    su, giu = 62, 122
    it = []
    scene = (
        (0, su, 'T', 'force', 'z', T(en, 'passa', 'passes')),
        (152, giu, 'X', 'force2', 'x', T(en, 'passa', 'passes')),
        (304, su, 'H', 'muted', 'n', T(en, 'resta bloccata', 'stays blocked')),
    )
    for dx, y, nome, c, parte, esito in scene:
        it += [*filo(dx + 18, dx + 142, su), *filo(dx + 18, dx + 142, giu)]
        it += cnot(dx + 80, su, giu, 'accent')
        it += porta(dx + 42, y, nome, c, parte=parte)
        sopra = -1 if y == su else 1
        if parte == 'n':
            x, h = dx + 80, y - 38
            it += [
                freccia([dx + 46, h, dx + 70, h], c, 2.2, parte=parte),
                tratto([x, h - 9, x, h + 9], c, 3, parte=parte),
            ]
        else:
            punti = [
                [round(dx + 42 + 76 * k / 16, 1), round(y + sopra * (22 + 18 * math.sin(math.pi * k / 16)), 1)]
                for k in range(16)
            ]
            it += [
                dict(t='poly', pts=punti, c=c, w=2.2, parte=parte),
                freccia([*punti[-2], dx + 118, y + sopra * 20], c, 2.2, parte=parte),
                dict(t='rect', p=[dx + 101, y - 16, 34, 32], c='body', r=5),
                riquadro(dx + 101, y - 16, 34, 32, c, r=5, dash=True, parte=parte),
                scritta(dx + 118, y + 6, nome, c, 16, i=True, parte=parte),
            ]
        it.append(scritta(dx + 80, 196, esito, c if parte != 'n' else 'ax', 14.5, parte=parte))
    return dict(w=462, h=208, items=it)


@fig
def lariganonbasta(en):
    # le lettere come frecce: S porta X su Y, T la lascia a metà
    cx, cy, r = 122, 116, 72
    dove = lambda g, m=1.0: (cx + m * r * math.cos(g * GRADI), cy - m * r * math.sin(g * GRADI))
    it = [dict(t='circle', p=[cx, cy, r], c='body'), dict(t='poly', pts=tondo(cx, cy, r, 60), c='muted', w=1.4)]
    for g, nome in ((0, 'X'), (90, 'Y'), (180, '−X'), (270, '−Y')):
        x, y = dove(g, 1.33 if g == 180 else 1.27)
        it += [
            dict(t='circle', p=[*dove(g), 5], c='force', parte='s'),
            scritta(x, y + 6, nome, 'force', 18, i=True, parte='s'),
        ]
    archetto = [[round(v, 1) for v in dove(5 + 74 * k / 20, 0.8)] for k in range(21)]
    it += [
        dict(t='poly', pts=archetto, c='force', w=2, parte='s'),
        freccia([*archetto[-1], *dove(84, 0.8)], 'force', 2, parte='s'),
        scritta(cx + 38, cy - 9, 'S', 'force', 17, i=True, parte='s'),
        freccia([cx, cy, *dove(45, 0.97)], 'accent', 3.2, parte='t'),
        scritta(*dove(45, 1.3), 'T', 'accent', 18, i=True, parte='t'),
    ]
    xs, passo = (262, 330, 398), 132
    for livello, x in enumerate(xs):
        quanti = 2**livello
        for k in range(quanti):
            y = 116 + (k - (quanti - 1) / 2) * passo / quanti
            if livello:
                prima = 116 + (k // 2 - (quanti / 2 - 1) / 2) * 2 * passo / quanti
                it.append(tratto([xs[livello - 1] + 24, prima, x - 24, y], 'accent', 1.6, parte='r'))
            it.append(riquadro(x - 24, y - 11, 48, 22, 'force2', r=4, parte='r'))
            it += [tratto([x - 15 + 11 * j, y, x - 7 + 11 * j, y], 'force2', 2.4, parte='r') for j in range(3)]
        it.append(scritta(x, 222, (T(en, 'nessuna T', 'no T'), '1 T', '2 T')[livello], 'muted', 14, parte='r'))
    return dict(w=440, h=234, items=it)


# ----------------------------------------------------------------- programmi ed esecuzioni


def misuratore(x, y, c='force2', **altro):
    """Il simbolo della misura: un quadrante con la sua lancetta."""
    archetto = [
        [round(x + 10 * math.cos(t), 1), round(y + 6 - 10 * math.sin(t), 1)]
        for t in (k * math.pi / 12 for k in range(13))
    ]
    return [
        dict(t='rect', p=[x - 17, y - 16, 34, 32], c='body', r=5),
        riquadro(x - 17, y - 16, 34, 32, c, r=5, **altro),
        dict(t='poly', pts=archetto, c=c, w=1.8, **altro),
        tratto([x, y + 6, x + 8, y - 8], c, 1.8, **altro),
    ]


@fig
def programmaecircuito(en):
    it = [dict(t='rect', p=[10, 26, 150, 108], c='body', r=6), riquadro(10, 26, 150, 108, 'muted')]
    righe = (
        ('qc.h(2)', 'force', 'h', 22),
        ('for k in (2, 1):', 'accent', 'c', 22),
        ('qc.cx(k, k-1)', 'accent', 'c', 40),
    )
    for k, (s, c, parte, x) in enumerate(righe):
        it.append(scritta(x, 56 + 28 * k, s, c, 14.5, a='start', parte=parte))
    ys = (44, 84, 124)
    for k, y in enumerate(ys):
        it += filo(222, 344, y, str(2 - k))
    it += porta(246, ys[0], 'H', 'force', parte='h')
    it += cnot(288, ys[0], ys[1], parte='c') + cnot(322, ys[1], ys[2], parte='c')
    for k, (s, alto) in enumerate((('000', 1), ('…', 0), ('111', 1))):
        x = 404 + 34 * k
        if alto:
            it.append(dict(t='rect', p=[x - 10, 52, 20, 76], c='force2', r=3, parte='e'))
        it.append(scritta(x, 146, s, 'muted', 13.5))
    it += [
        tratto([388, 128, 490, 128], 'muted', 1.4),
        freccia([166, 80, 200, 80], 'muted', 2.4),
        freccia([352, 80, 382, 80], 'muted', 2.4),
        scritta(85, 178, T(en, 'il programma', 'the program'), 'ax', 14.5),
        scritta(283, 178, T(en, 'il circuito', 'the circuit'), 'ax', 14.5),
        scritta(438, 178, T(en, 'i conteggi', 'the counts'), 'force2', 14.5, parte='e'),
    ]
    return dict(w=500, h=192, items=it)


@fig
def ordinedellecifre(en):
    ys = (40, 84, 128)
    colori = ('force', 'accent', 'force2')
    parti = ('a', 'b', 'c')
    it = []
    for k, y in enumerate(ys):
        it += filo(46, 112, y)
        it += [
            scritta(28, y + 5, f'q{k}', colori[k], 16, i=True, parte=parti[k]),
            *misuratore(112, y, colori[k], parte=parti[k]),
        ]
        it.append(scritta(146, y + 6, str((1, 1, 0)[k]), colori[k], 18, parte=parti[k]))
    file = ((62, 'Qiskit', (2, 1, 0)), (134, 'Q#', (0, 1, 2)))
    for y, nome, ordine in file:
        it.append(scritta(222, y + 6, nome, 'ax', 16, a='start'))
        for j, q in enumerate(ordine):
            x = 304 + 44 * j
            it += [
                riquadro(x - 17, y - 18, 34, 36, colori[q], r=5, parte=parti[q]),
                scritta(x, y + 7, str((1, 1, 0)[q]), colori[q], 19, parte=parti[q]),
                scritta(x, y - 25, f'q{q}', colori[q], 13.5, i=True, parte=parti[q]),
            ]
    it += [freccia([162, 78, 210, 66], 'muted', 2), freccia([162, 96, 210, 126], 'muted', 2)]
    return dict(w=426, h=166, items=it)


@fig
def campanechesistringono(en):
    p = Piano(-14, 178, 640, 8.2)
    media, prima, dopo = 0.3, math.sqrt(0.21 / 100), math.sqrt(0.21 / 400)
    gauss = lambda s: lambda x: math.exp(-(((x - media) / s) ** 2) / 2) / (s * math.sqrt(2 * math.pi))
    it = p.assi(0.12, 0.5)
    it += [
        p.linea(media, 0, media, 18.4, 'muted', 1.2, dash=True),
        p.curva(gauss(prima), 0.14, 0.46, 'force', 3, 90, parte='n'),
        p.curva(gauss(dopo), 0.2, 0.4, 'accent', 3, 90, parte='q'),
        p.linea(
            media, gauss(prima)(media + prima), media + prima, gauss(prima)(media + prima), 'force', 2.2, parte='n'
        ),
        p.linea(media, gauss(dopo)(media + dopo), media + dopo, gauss(dopo)(media + dopo), 'accent', 2.2, parte='q'),
        scritta(p.X(0.37), p.Y(6.4), T(en, '100 esecuzioni', '100 runs'), 'force', 14.5, a='start', parte='n'),
        scritta(p.X(0.335), p.Y(13.6), T(en, '400 esecuzioni', '400 runs'), 'accent', 14.5, a='start', parte='q'),
        scritta(p.X(media), 18, 'p', 'ax', 17, i=True),
        *tacche(p, (0.2, 0.3, 0.4), lambda v: f'{100 * v:.0f}%'),
        scritta(p.X(0.31), 220, T(en, 'frequenza misurata', 'measured frequency'), 'muted', 14),
    ]
    return dict(w=360, h=232, items=it)


@fig
def giocosuunamacchina(en):
    su, giu = 42, 98
    it = [*filo(44, 318, su, '1'), *filo(44, 318, giu, '0')]
    it += porta(74, su, 'H', 'accent', parte='c') + cnot(118, su, giu, 'accent', parte='c')
    it += porta(186, su, 'Ry(−a)', 'force', 72, 15, parte='a') + porta(186, giu, 'Ry(−b)', 'force', 72, 15, parte='a')
    it += misuratore(270, su, parte='m') + misuratore(270, giu, parte='m')
    X = lambda v: 40 + 116 * v
    y = 182
    it += [
        tratto([X(0), y, X(3.1), y], 'muted', 1.6),
        *(tratto([X(v), y - 14, X(v), y + 14], c, 2.4) for v, c in ((2, 'force'), (2 * math.sqrt(2), 'force2'))),
        scritta(X(2), y + 32, '2', 'force', 15),
        scritta(X(2 * math.sqrt(2)), y + 32, '2√2', 'force2', 15),
        scritta(X(0), y + 24, '0', 'muted', 14),
        tratto([X(2.21), y, X(2.55), y], 'accent', 6, parte='s'),
        dict(t='circle', p=[X(2.38), y, 6.5], c='accent', parte='s'),
        scritta(X(2.38), y - 18, 'S ± 2σ', 'accent', 15, i=True, parte='s'),
    ]
    return dict(w=412, h=226, items=it)
