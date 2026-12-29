"""Le figure delle applicazioni del calcolo quantistico: simulazione, metodi variazionali, apprendimento (3.22.0)."""

import math

from .base import Piano, T, fig
from .circuiti import cnot, filo, tondo
from .neurali import freccia, riquadro, tratto
from .rumore import macchia
from .statistica import scritta


def porta(x, y, s, c='accent', largo=38, size=17, **altro):
    """Una porta su un filo, con il suo nome in corsivo."""
    return [riquadro(x - largo / 2, y - 16, largo, 32, c, **altro), scritta(x, y + 6, s, 'ax', size, i=True, **altro)]


# ----------------------------------------------------------------- simulazione


@fig
def catenadispin(en):
    it, y = [], 92
    su = (1, 1, -1, 1)
    for k, v in enumerate(su):
        x = 56 + 108 * k
        if k < 3:
            it.append(tratto([x + 24, y, x + 84, y], 'force', 4, parte='l'))
        it.append(dict(t='poly', pts=tondo(x, y, 22, 40), c='muted', w=1.6))
        it.append(freccia([x, y + 17 * v, x, y - 17 * v], 'ax', 3))
        it.append(freccia([x - 20, 150, x + 20, 150], 'accent', 2.6, parte='c'))
        it.append(scritta(x, 40, f'{3 - k}', 'muted', 15))
    it.append(scritta(218, 74, 'Z Z', 'force', 17, i=True, parte='l'))
    it.append(
        scritta(218, 182, T(en, 'il campo spinge di lato: X', 'the field pushes sideways: X'), 'accent', 15, parte='c')
    )
    return dict(w=436, h=196, items=it)


@fig
def passialternati(en):
    # due spinte che non si scambiano: insieme una curva, a turno una scala
    p = Piano(46, 206, 340, 170)
    curva = [[t, t**1.55] for t in (k / 30 for k in range(31))]
    it = p.assi(0, 1.04, 0, 1.06)
    it.append(p.spezzata(curva, 'force', 3.4, parte='e'))
    passi = 5
    scala = [[0.0, 0.0]]
    for k in range(passi):
        a, b = (k / passi), ((k + 1) / passi)
        scala += [[b, a**1.55 * 0.94], [b, b**1.55 * 0.94]]
    it.append(p.spezzata(scala, 'accent', 2.6, dash='6 4', parte='p'))
    it.append(p.punto(0, 0, 'ax', 5))
    it.append(p.punto(1, 1, 'force', 6, parte='e'))
    it.append(p.punto(1, 0.94, 'accent', 6, parte='p'))
    it.append(scritta(196, 74, T(en, 'le due spinte insieme', 'the two pushes together'), 'force', 15, parte='e'))
    it.append(
        scritta(322, 194, T(en, 'a turno, un poco per volta', 'in turn, a little at a time'), 'accent', 15, parte='p')
    )
    it.append(scritta(216, 228, T(en, 'legami', 'bonds'), 'muted', 14))
    it.append(scritta(54, 32, T(en, 'campo', 'field'), 'muted', 14, a='start'))
    return dict(w=436, h=240, items=it)


@fig
def scaladiparita(en):
    ys, it = (40, 92, 144), []
    for k, y in enumerate(ys):
        it += filo(34, 420, y)
        it.append(scritta(20, y + 5, str(2 - k), 'muted', 15))
    for x, a, b, parte in ((84, 0, 1, 'u'), (136, 1, 2, 'u'), (308, 1, 2, 'd'), (360, 0, 1, 'd')):
        it += cnot(x, ys[a], ys[b], 'force' if parte == 'u' else 'accent', parte=parte)
    it += porta(222, ys[2], 'Rz(θ)', 'force2', 66, parte='r')
    it.append(scritta(110, 186, T(en, 'raccoglie la parità', 'collects the parity'), 'force', 14.5, parte='u'))
    it.append(scritta(334, 186, T(en, 'la disfa', 'undoes it'), 'accent', 14.5, parte='d'))
    return dict(w=436, h=198, items=it)


@fig
def analogicoedigitale(en):
    it = [
        scritta(104, 24, T(en, 'analogico', 'analogue'), 'force', 16, parte='a'),
        scritta(328, 24, T(en, 'digitale', 'digital'), 'accent', 16, parte='d'),
        tratto([214, 34, 214, 186], 'muted', 1.2, dash='4 5'),
    ]
    for r in range(3):
        for c in range(4):
            x, y = 38 + 44 * c, 58 + 40 * r
            if c < 3:
                it.append(tratto([x + 9, y, x + 35, y], 'force', 2, parte='a'))
            if r < 2:
                it.append(tratto([x, y + 9, x, y + 31], 'force', 2, parte='a'))
            it.append(macchia(x, y, 8, 'force', parte='a'))
    for k in range(3):
        it += filo(240, 420, 58 + 40 * k)
    for x in (264, 346):
        it += cnot(x, 58, 98, 'accent', parte='d')
        it += cnot(x + 34, 98, 138, 'accent', parte='d')
    for x in (322, 406):
        for k in range(3):
            it.append(riquadro(x - 7, 51 + 40 * k, 14, 14, 'accent', parte='d'))
    it.append(scritta(104, 180, T(en, 'il sistema imita', 'the system imitates'), 'muted', 14))
    it.append(scritta(328, 180, T(en, 'le porte ricostruiscono', 'the gates rebuild'), 'muted', 14))
    return dict(w=436, h=194, items=it)


# ----------------------------------------------------------------- metodi variazionali


@fig
def sopralafondo(en):
    p = Piano(40, 128, 370 / 6.4, 58)
    f = lambda x: 0.35 - 1.35 * math.cos(x - 2.6) * 0.9  # noqa: E731
    it = p.assi(0, 6.4, -1.4, 1.8)
    it.append(p.linea(0, -1.08, 6.4, -1.08, 'accent', 2.2, dash='6 5', parte='v'))
    it.append(p.curva(f, 0, 6.3, 'force', 3.2, parte='m'))
    for x in (0.7, 1.7):
        it.append(p.punto(x, f(x), 'force', 5.5, parte='m'))
    it.append(p.punto(2.6, f(2.6), 'force2', 7, parte='b'))
    it.append(scritta(262, 36, T(en, 'energia media', 'mean energy'), 'force', 15, parte='m'))
    it.append(scritta(404, 210, T(en, 'energia più bassa', 'lowest energy'), 'accent', 15, a='end', parte='v'))
    it.append(scritta(p.X(2.6), 154, T(en, 'il migliore', 'the best'), 'force2', 15, parte='b'))
    it.append(scritta(404, 122, 'θ', 'muted', 17, i=True))
    return dict(w=436, h=222, items=it)


@fig
def duespostamenti(en):
    p = Piano(218, 104, 62, 72)
    f = math.sin
    a = 0.6
    q = math.pi / 2
    it = p.assi(-3.2, 3.2)
    it.append(p.curva(f, -3.14, 3.14, 'muted', 2.6))
    # la corda fra i due spostamenti vale due volte la pendenza
    for x, parte in ((a - q, 's'), (a + q, 's')):
        it.append(p.linea(x, 0, x, f(x), 'accent', 1.8, dash='4 4', parte=parte))
        it.append(p.punto(x, f(x), 'accent', 6.5, parte=parte))
    m = math.cos(a)
    it.append(p.linea(a - 0.95, f(a) - 0.95 * m, a + 0.95, f(a) + 0.95 * m, 'force', 3, parte='t'))
    it.append(p.punto(a, f(a), 'force', 6.5, parte='t'))
    it.append(scritta(p.X(a) - 12, p.Y(f(a)) - 26, T(en, 'pendenza', 'slope'), 'force', 15, a='end', parte='t'))
    it.append(scritta(p.X(a - q), 200, 'θ − π/2', 'accent', 15, i=True, parte='s'))
    it.append(scritta(p.X(a + q), 128, 'θ + π/2', 'accent', 15, i=True, parte='s'))
    it.append(scritta(p.X(a), 124, 'θ', 'force', 16, i=True, parte='t'))
    return dict(w=436, h=212, items=it)


@fig
def stratidiqaoa(en):
    ys, it = (40, 88, 136), []
    for y in ys:
        it += filo(22, 424, y)
        it += porta(50, y, 'H', 'muted', 32)
    for k, x in enumerate((92, 252)):
        it.append(riquadro(x, 22, 76, 132, 'force', parte='t'))
        it.append(scritta(x + 38, 94, f'γ{"₁₂"[k]}', 'force', 21, i=True, parte='t'))
        for y in ys:
            it += porta(x + 108, y, f'β{"₁₂"[k]}', 'accent', 38, parte='g')
    it.append(scritta(130, 180, T(en, 'fase secondo il taglio', 'phase by the cut'), 'force', 14.5, parte='t'))
    it.append(scritta(330, 180, T(en, 'giro di ogni qubit', 'turn of every qubit'), 'accent', 14.5, parte='g'))
    return dict(w=436, h=192, items=it)


@fig
def prolungarelacurva(en):
    p = Piano(62, 178, 102, 150)
    f = lambda x: 0.9 * math.exp(-0.32 * x)  # noqa: E731
    it = p.assi(-0.2, 3.5, 0, 1.08)
    it.append(p.linea(0, 0.9, 3.4, 0.9, 'muted', 1.6, dash='5 5'))
    it.append(p.curva(f, 1, 3.2, 'force', 3, parte='m'))
    it.append(p.curva(f, 0, 1, 'force2', 3, dash='6 5', parte='z'))
    for x in (1, 2, 3):
        it.append(p.punto(x, f(x), 'force', 6, parte='m'))
        it.append(scritta(p.X(x), 200, f'{x}×', 'muted', 15))
    it.append(p.punto(0, 0.9, 'force2', 7, parte='z'))
    it.append(scritta(p.X(0), 200, '0', 'muted', 15))
    it.append(scritta(330, 88, T(en, 'misurati', 'measured'), 'force', 15, parte='m'))
    it.append(scritta(76, 24, T(en, 'prolungato', 'extended'), 'force2', 15, a='start', parte='z'))
    it.append(scritta(404, 34, T(en, 'valore vero', 'true value'), 'muted', 14.5, a='end'))
    return dict(w=436, h=212, items=it)


# ----------------------------------------------------------------- apprendimento


@fig
def datointornoalqubit(en):
    cx, cy, r = 330, 108, 74
    it = [tratto([24, 108, 212, 108], 'muted', 1.8)]
    dati = ((-2.4, 'force'), (-1.2, 'force'), (0.2, 'accent'), (1.1, 'accent'), (2.5, 'force'))
    w = 0.95
    for x, c in dati:
        px = 118 + 34 * x
        it.append(macchia(px, 108, 6, c, parte='a' if c == 'force' else 'b'))
        t = w * x
        it.append(
            macchia(
                round(cx + r * math.sin(t), 1), round(cy - r * math.cos(t), 1), 6, c, parte='a' if c == 'force' else 'b'
            )
        )
    it.append(dict(t='poly', pts=tondo(cx, cy, r, 60), c='muted', w=1.8))
    it.append(tratto([cx - r - 12, cy, cx + r + 12, cy], 'force2', 2, dash='6 5', parte='l'))
    it.append(freccia([222, 84, 246, 84], 'muted', 2.2))
    it.append(scritta(118, 144, T(en, 'i dati, su una linea', 'the data, on a line'), 'muted', 14.5))
    it.append(scritta(cx, 24, '|0⟩', 'muted', 15))
    it.append(scritta(cx, 204, '|1⟩', 'muted', 15))
    it.append(scritta(234, 72, 'w x', 'ax', 15, i=True))
    return dict(w=436, h=212, items=it)


@fig
def andataperunritornoperlaltro(en):
    it = []
    for k in range(2):
        y = 56 + 56 * k
        it += filo(56, 404, y)
        it.append(scritta(34, y + 6, '|0⟩', 'ax', 17))
        it.append(riquadro(362, y - 15, 32, 30, 'muted'))
        it.append(scritta(378, y + 6, '0?', 'ax', 15))
    for x, s, c, parte in ((84, 'U(x)', 'force', 'a'), (222, 'U†(y)', 'accent', 'r')):
        it.append(riquadro(x, 30, 104, 108, c, parte=parte))
        it.append(scritta(x + 52, 91, s, c, 22, i=True, parte=parte))
    it.append(scritta(136, 164, T(en, 'scrive il primo dato', 'writes the first datum'), 'force', 14.5, parte='a'))
    it.append(scritta(290, 164, T(en, 'cancella il secondo', 'erases the second'), 'accent', 14.5, parte='r'))
    return dict(w=436, h=178, items=it)


@fig
def ricarichealternate(en):
    y, it = 48, []
    it += filo(20, 424, y)
    for k, x in enumerate((50, 150, 250, 350)):
        it += porta(x, y, 'W', 'accent', 36, parte='w')
        if k < 3:
            it += porta(x + 50, y, 'S(x)', 'force', 46, 15, parte='s')
    # le frequenze disponibili dopo una, due, tre ricariche
    for k in range(3):
        yy = 112 + 32 * k
        it.append(tratto([140, yy, 412, yy], 'muted', 1.2))
        it.append(
            scritta(
                24,
                yy + 5,
                T(
                    en,
                    ('una ricarica', 'due ricariche', 'tre ricariche')[k],
                    ('one loading', 'two loadings', 'three loadings')[k],
                ),
                'muted',
                14,
                a='start',
            )
        )
        for f in range(k + 2):
            it.append(macchia(160 + 74 * f, yy, 6, 'force', parte='s'))
    for f in range(4):
        it.append(scritta(160 + 74 * f, 202, str(f), 'muted', 14.5))
    it.append(scritta(412, 222, T(en, 'frequenze', 'frequencies'), 'muted', 14, a='end'))
    return dict(w=436, h=232, items=it)


@fig
def pianuraepozzo(en):
    it = []
    for ox, larga, c, nome, parte in (
        (24, 0.95, 'force', T(en, 'pochi qubit', 'few qubits'), 'p'),
        (232, 0.13, 'accent', T(en, 'tanti qubit', 'many qubits'), 't'),
    ):
        p = Piano(ox + 90, 60, 44, 96)
        it.append(p.curva(lambda x, s=larga: -math.exp(-(x**2) / (2 * s * s)), -2, 2, c, 3.2, 160, parte=parte))
        it.append(scritta(ox + 90, 30, nome, c, 15.5, parte=parte))
    p = Piano(114, 60, 44, 96)
    x = -1.1
    y = -math.exp(-(x**2) / (2 * 0.95**2))
    it.append(p.punto(x, y - 0.0, 'force', 6.5, parte='p'))
    it.append(p.freccia(x + 0.1, y - 0.12, x + 0.62, y - 0.52, 'force', 2.4, parte='p'))
    q = Piano(322, 60, 44, 96)
    it.append(q.punto(-1.1, 0, 'accent', 6.5, parte='t'))
    it.append(scritta(q.X(-1.1), 88, '?', 'accent', 18, parte='t'))
    return dict(w=436, h=176, items=it)
