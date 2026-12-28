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
