"""Le figure dei fondamenti della meccanica quantistica: strade, misure, grandezze, coppie (3.16.0)."""

import math

from .base import Piano, T, cerchio, fig
from .neurali import cornice, freccia, riquadro, tratto
from .statistica import scritta, tacche

GRADI = math.pi / 180


def punta(cx, cy, r, gradi):
    """Il punto a distanza r dal centro, con l'angolo contato dalla verticale verso destra."""
    return [round(cx + r * math.sin(gradi * GRADI), 1), round(cy - r * math.cos(gradi * GRADI), 1)]


def raggio(cx, cy, r, gradi, c='force', w=3, **altro):
    """Una freccia dal centro, con l'angolo contato dalla verticale."""
    return freccia([cx, cy, *punta(cx, cy, r, gradi)], c, w, **altro)


def arco(cx, cy, r, da, a, c='muted', w=1.6, **altro):
    """Un arco fra due angoli contati dalla verticale."""
    return dict(t='poly', pts=cerchio(cx, cy, r, (90 - da) * GRADI, (90 - a) * GRADI, 30), c=c, w=w, **altro)


# ----------------------------------------------------------------- strade


@fig
def duefenditureunoschermo(en):
    # sorgente, parete con due aperture, schermo con la figura di frange messa di fianco
    alto, basso, meta = 24, 196, 110
    it = [
        dict(t='circle', p=[28, meta, 9], c='force'),
        scritta(12, meta + 32, T(en, 'sorgente', 'source'), 'muted', 14, a='start'),
        tratto([150, alto, 150, meta - 27], 'ax', 5),
        tratto([150, meta - 15, 150, meta + 15], 'ax', 5),
        tratto([150, meta + 27, 150, basso], 'ax', 5),
        freccia([38, meta - 3, 146, meta - 20], 'accent', 2, parte='u'),
        freccia([38, meta + 3, 146, meta + 20], 'accent', 2, parte='u'),
        freccia([155, meta - 21, 312, meta - 44], 'accent', 2, parte='u'),
        freccia([155, meta + 21, 312, meta - 42], 'accent', 2, parte='u'),
        tratto([130, meta - 21, 130, meta + 21], 'force2', 2, parte='d'),
        scritta(118, meta + 6, 'd', 'force2', 17, i=True, parte='d'),
        tratto([316, alto, 316, basso], 'ax', 3),
        tratto([155, basso + 10, 311, basso + 10], 'muted', 1.4),
        scritta(233, basso + 26, 'L', 'muted', 16, i=True),
    ]
    p = [
        (y, math.cos(math.pi * (y - meta) / 36) ** 2 * math.exp(-(((y - meta) / 62) ** 2)))
        for y in range(alto, basso + 1, 2)
    ]
    it += [
        dict(t='poly', pts=[[round(322 + 78 * v, 1), y] for y, v in p], c='force', w=2.8, parte='p'),
        tratto([408, meta - 36, 408, meta], 'force3', 2.2, parte='s'),
        scritta(422, meta - 13, 's', 'force3', 17, i=True, parte='s'),
        tratto([396, meta - 36, 412, meta - 36], 'force3', 1.4, parte='s'),
        tratto([402, meta, 412, meta], 'force3', 1.4, parte='s'),
    ]
    return dict(w=440, h=230, items=it)


@fig
def freccedicammini(en):
    # tre frecce in fila dalla coda alla punta, e la loro somma
    punti, a = [[46, 168]], 0
    for k in range(3):
        a = 34 * k
        x, y = punti[-1]
        punti.append([round(x + 78 * math.cos(a * GRADI), 1), round(y - 78 * math.sin(a * GRADI), 1)])
    it = [freccia([*punti[k], *punti[k + 1]], 'accent', 2.8, parte='a') for k in range(3)]
    it += [
        freccia([*punti[0], *punti[-1]], 'force', 3.6, parte='s'),
        tratto([*punti[1], punti[1][0] + 52, punti[1][1]], 'muted', 1.4, dash=True),
        dict(t='poly', pts=cerchio(*punti[1], 36, 0, 34 * GRADI, 16), c='force2', w=2, parte='f'),
        scritta(punti[1][0] + 48, punti[1][1] - 11, 'φ', 'force2', 17, i=True, parte='f'),
        scritta(86, 188, T(en, 'una strada', 'one path'), 'accent', 14.5, parte='a'),
        scritta(96, 96, T(en, 'la somma', 'the sum'), 'force', 15, parte='s'),
        dict(t='circle', p=[46, 168, 4], c='ax'),
    ]
    # il quadrato costruito sulla somma, in piccolo
    lato = 74
    it += [
        dict(t='rect', p=[322, 70, lato, lato], c='force', vuoto=True, w=2.4, parte='q'),
        scritta(359, 112, 'P', 'force', 20, i=True, parte='q'),
        scritta(359, 166, T(en, 'il suo quadrato', 'its square'), 'force', 14.5, parte='q'),
    ]
    return dict(w=440, h=204, items=it)


@fig
def interferometroaduestrade(en):
    x1, x2, su, giu = 104, 300, 46, 156

    def specchio(x, y, c, w=5, **altro):
        return tratto([x - 15, y - 15, x + 15, y + 15], c, w, **altro)

    it = [
        freccia([20, su, 88, su], 'force', 2.6),
        tratto([x1, su, x2, su], 'accent', 2.4, parte='a'),
        tratto([x2, su, x2, giu - 6], 'accent', 2.4, parte='a'),
        tratto([x1, su, x1, giu], 'force2', 2.4, parte='b'),
        tratto([x1, giu, x2 - 6, giu], 'force2', 2.4, parte='b'),
        specchio(x1, su, 'ax', 3, dash=True, parte='h'),
        specchio(x2, giu, 'ax', 3, dash=True, parte='h'),
        specchio(x2, su, 'muted'),
        specchio(x1, giu, 'muted'),
        riquadro(180, giu - 14, 44, 28, 'force3', r=5, parte='f'),
        scritta(202, giu + 6, 'φ', 'ax', 18, i=True, parte='f'),
        freccia([x2 + 8, giu, 372, giu], 'force', 2.6, parte='u'),
        freccia([x2, giu + 8, x2, 206], 'force', 2.6, parte='u'),
        scritta(388, giu + 6, 'A', 'force', 18, parte='u'),
        scritta(x2 + 16, 208, 'B', 'force', 18, parte='u'),
        scritta(202, su - 12, T(en, 'strada alta', 'upper path'), 'accent', 14.5, parte='a'),
        scritta(202, giu + 34, T(en, 'strada bassa', 'lower path'), 'force2', 14.5, parte='b'),
    ]
    return dict(w=420, h=220, items=it)


@fig
def giricherimandanoindietro(en):
    # tre quadranti: gira di poco, l'oggetto lo rimette sull'asse, di nuovo
    it = []
    passi = (
        (0, T(en, 'parte', 'start')),
        (15, T(en, 'gira di un passo', 'turns one step')),
        (0, T(en, 'l’oggetto tace', 'the object is silent')),
    )
    for k, (g, nome) in enumerate(passi):
        cx, cy = 34 + 146 * k, 158
        it += [
            tratto([cx, cy, cx, cy - 118], 'muted', 1.4),
            tratto([cx, cy, cx + 108, cy], 'muted', 1.4),
            raggio(cx, cy, 104, g, 'force', 3.4, parte='v'),
            scritta(cx + 46, 184, nome, 'muted', 14),
        ]
        if k == 1:
            x, y = punta(cx, cy, 104, 15)
            it += [
                arco(cx, cy, 62, 0, 15, 'force2', 2.2, parte='r'),
                tratto([x, y, x, cy], 'accent', 2, dash=True, parte='o'),
                tratto([cx, cy, x, cy], 'accent', 4, parte='o'),
            ]
        if k < 2:
            it.append(freccia([cx + 112, 94, cx + 136, 94], 'muted', 2))
    return dict(w=440, h=196, items=it)


# ----------------------------------------------------------------- misura


def barre(x, y, valori, nomi, tinte, parte=None):
    """Una colonna di barre orizzontali, una per configurazione."""
    it = []
    for k, (v, nome, c) in enumerate(zip(valori, nomi, tinte, strict=True)):
        yy = y + 30 * k
        it.append(dict(t='text', p=[x, yy + 15], s=nome, size=15, c='ax' if v else 'muted'))
        it.append(dict(t='rect', p=[x + 20, yy, 80, 20], c='muted', vuoto=True, r=3))
        if v:
            it.append(
                dict(t='rect', p=[x + 20, yy, round(80 * v, 1), 20], c=c, r=3, **({'parte': parte} if parte else {}))
            )
    return it


@fig
def unamisuraduemucchi(en):
    # le quattro probabilità di un registro, divise dalla misura del qubit di sinistra
    nomi = ('00', '01', '10', '11')
    p = (0.36, 0.12, 0.13, 0.39)
    it = barre(20, 72, p, nomi, ('accent', 'accent', 'force', 'force'))
    zero, uno = p[0] + p[1], p[2] + p[3]
    it += [scritta(80, 52, T(en, 'prima', 'before'), 'ax', 15)]
    it += [
        freccia([132, 96, 176, 60], 'accent', 2.6, parte='z'),
        freccia([132, 156, 176, 182], 'force', 2.6, parte='u'),
    ]
    it += barre(208, 22, (p[0] / zero, p[1] / zero), nomi[:2], ('accent', 'accent'), 'z')
    it += barre(208, 158, (p[2] / uno, p[3] / uno), nomi[2:], ('force', 'force'), 'u')
    it += [
        scritta(322, 50, T(en, 'esce 0', '0 comes out'), 'accent', 15, a='start', parte='z'),
        scritta(322, 186, T(en, 'esce 1', '1 comes out'), 'force', 15, a='start', parte='u'),
    ]
    return dict(w=420, h=226, items=it)


@fig
def ombresudueassi(en):
    cx, cy, r, g, b = 200, 158, 128, 62, 24
    it = [
        raggio(cx, cy, r + 14, b, 'accent', 2.4, parte='b'),
        raggio(cx, cy, r + 14, b - 90, 'force2', 2.4, parte='c'),
        raggio(cx, cy, r, g, 'force', 3.6, parte='v'),
    ]
    a, s = math.cos((g - b) * GRADI), -math.sin((g - b) * GRADI)
    v = punta(cx, cy, r, g)
    p, q = punta(cx, cy, r * a, b), punta(cx, cy, r * s, b - 90)
    it += [
        tratto([*v, *p], 'muted', 1.6, dash=True),
        tratto([*v, *q], 'muted', 1.6, dash=True),
        tratto([cx, cy, *p], 'accent', 6, parte='b'),
        tratto([cx, cy, *q], 'force2', 6, parte='c'),
        tratto([cx, cy, *punta(cx, cy, r + 14, b + 90)], 'force2', 1.6, dash=True, parte='c'),
        scritta(punta(cx, cy, r + 32, b)[0], punta(cx, cy, r + 32, b)[1] + 6, 'b₀', 'accent', 18, i=True, parte='b'),
        scritta(
            punta(cx, cy, r + 34, b - 90)[0],
            punta(cx, cy, r + 34, b - 90)[1] + 6,
            'b₁',
            'force2',
            18,
            i=True,
            parte='c',
        ),
        scritta(v[0] + 18, v[1] + 4, 'ψ', 'force', 20, i=True, parte='v'),
    ]
    return dict(w=420, h=232, items=it)


@fig
def duestatiunasse(en):
    cx, cy, r = 210, 176, 128
    apre = 45
    asse = -22.5
    it = [
        tratto([cx, cy, *punta(cx, cy, r + 20, asse)], 'muted', 1.8, dash=True, parte='m'),
        tratto([cx, cy, *punta(cx, cy, r + 20, asse + 90)], 'muted', 1.8, dash=True, parte='m'),
        raggio(cx, cy, r, 0, 'accent', 3.4, parte='a'),
        raggio(cx, cy, r, apre, 'force', 3.4, parte='b'),
        arco(cx, cy, 46, 0, apre, 'force2', 2.2, parte='t'),
        scritta(*punta(cx, cy - 4, 64, 22), 'ϑ', 'force2', 17, i=True, parte='t'),
        scritta(cx + 4, cy - r - 12, T(en, 'primo', 'first'), 'accent', 15, parte='a'),
        scritta(cx + 118, cy - 96, T(en, 'secondo', 'second'), 'force', 15, parte='b'),
        scritta(cx - 92, cy - 146, T(en, 'risposta 1', 'answer 1'), 'muted', 14, parte='m'),
        scritta(cx + 176, cy - 66, T(en, 'risposta 2', 'answer 2'), 'muted', 14, parte='m'),
    ]
    return dict(w=430, h=196, items=it)


@fig
def copiaacroce(en):
    # due tabelle due per due: ciò che la macchina produce e le due copie che si volevano
    it = []
    for k, (nome, c, piene, parte) in enumerate(
        (
            (T(en, 'ottenuto', 'obtained'), 'accent', ('α', '0', '0', 'β'), 'o'),
            (T(en, 'due copie', 'two copies'), 'force', ('α²', 'αβ', 'αβ', 'β²'), 'v'),
        )
    ):
        x = 62 + 192 * k
        it.append(scritta(x + 58, 24, nome, c, 15.5, parte=parte))
        for j, s in enumerate(piene):
            cx, cy = x + 58 * (j % 2), 52 + 58 * (j // 2)
            it += [
                dict(t='rect', p=[cx, cy, 58, 58], c=c if s != '0' else 'muted', vuoto=True, r=4, parte=parte),
                scritta(cx + 29, cy + 35, s, 'ax' if s != '0' else 'muted', 18, i=s != '0', parte=parte),
            ]
        for j in range(2):
            it += [
                scritta(x + 29 + 58 * j, 46, str(j), 'muted', 14),
                scritta(x - 12, 86 + 58 * j, str(j), 'muted', 14),
            ]
    return dict(w=420, h=184, items=it)


# ----------------------------------------------------------------- grandezze


@fig
def duemacchie(en):
    # il fascio di atomi, il magnete, lo schermo con le due macchie e la striscia attesa
    it = [
        riquadro(16, 88, 62, 44, 'muted'),
        scritta(47, 115, T(en, 'forno', 'oven'), 'muted', 14.5),
        tratto([78, 110, 140, 110], 'force', 2.6),
        dict(t='rect', p=[140, 54, 96, 30], c='force2', vuoto=True, r=4, parte='m'),
        dict(t='rect', p=[140, 136, 96, 30], c='force2', vuoto=True, r=4, parte='m'),
        scritta(188, 74, T(en, 'magnete', 'magnet'), 'force2', 14.5, parte='m'),
        freccia([140, 110, 306, 66], 'force', 2.4, parte='d'),
        freccia([140, 110, 306, 154], 'force', 2.4, parte='d'),
        tratto([312, 26, 312, 194], 'ax', 3),
        dict(t='circle', p=[322, 64, 7], c='force', parte='d'),
        dict(t='circle', p=[322, 156, 7], c='force', parte='d'),
        scritta(334, 69, '+1', 'force', 15, a='start', parte='d'),
        scritta(334, 161, '−1', 'force', 15, a='start', parte='d'),
        dict(t='rect', p=[372, 58, 12, 104], c='muted', r=5, parte='a'),
        scritta(378, 184, T(en, 'atteso', 'expected'), 'muted', 14, parte='a'),
    ]
    return dict(w=440, h=210, items=it)


@fig
def bilancinodeivalori(en):
    p = Piano(210, 96, 78)
    it = [
        tratto([p.X(-2.1), 96, p.X(2.1), 96], 'ax', 3),
        *tacche(p, (-1, 0, 1), lambda v: str(v).replace('-', '−'), 26),
        dict(t='circle', p=[p.X(1), 74, 21], c='force', parte='a'),
        dict(t='circle', p=[p.X(-1), 83, 12], c='accent', parte='b'),
        dict(
            t='poly',
            pts=[[p.X(0.5), 98], [p.X(0.5) - 15, 126], [p.X(0.5) + 15, 126]],
            close=True,
            fill=True,
            c='force3',
            parte='m',
        ),
        scritta(p.X(1), 42, '75%', 'force', 15, parte='a'),
        scritta(p.X(-1), 62, '25%', 'accent', 15, parte='b'),
        scritta(
            p.X(0.5),
            146,
            T(en, 'media 0,5', 'mean 0.5'),
            'force3',
            15.5,
            parte='m',
        ),
    ]
    return dict(w=420, h=160, items=it)


@fig
def tredomandeinfila(en):
    it = [freccia([14, 70, 52, 70], 'force', 2.6)]
    for k, (nome, c, parte) in enumerate((('A', 'accent', 'a'), ('B', 'force2', 'b'), ('A', 'accent', 'c'))):
        x = 56 + 128 * k
        it += [
            riquadro(x, 40, 60, 60, c, parte=parte),
            scritta(x + 30, 80, nome, c, 26, parte=parte),
            freccia([x + 62, 70, x + (122 if k < 2 else 104), 70], 'force', 2.6),
        ]
    it += [
        scritta(150, 58, '+', 'accent', 22, parte='a'),
        scritta(278, 58, '+ −', 'force2', 19, parte='b'),
        scritta(400, 58, '+ −', 'accent', 19, parte='c'),
        scritta(86, 128, T(en, 'fissa un asse', 'sets one axis'), 'accent', 14, parte='a'),
        scritta(214, 128, T(en, 'ne fissa un altro', 'sets another'), 'force2', 14, parte='b'),
        scritta(342, 128, T(en, 'ritrova il caso', 'finds chance again'), 'accent', 14, parte='c'),
    ]
    return dict(w=430, h=144, items=it)


@fig
def spintegiusteesbagliate(en):
    p = Piano(46, 150, 122, 112)

    def giusta(t):
        return math.sin(math.pi * t) ** 2

    def storta(t):
        w = math.hypot(1, 1.5)
        return (math.sin(math.pi * w * t) / w) ** 2

    it = [
        *p.assi(0, 3.05, 0, 1.12),
        *tacche(p, (1, 2, 3)),
        p.linea(0, 1, 3.05, 1, 'muted', 1.2, dash=True),
        p.curva(giusta, 0, 3, 'force', 3, 120, parte='g'),
        p.curva(storta, 0, 3, 'accent', 2.6, 160, parte='s'),
        scritta(34, p.Y(1) + 5, '1', 'muted', 14),
        p.punto(0.5, 1, 'force3', 6, parte='x'),
        scritta(p.X(0.5), p.Y(1) - 14, 'X', 'force3', 17, parte='x'),
        scritta(
            p.X(1.5) + 16,
            p.Y(1) - 12,
            T(en, 'frequenza giusta', 'right frequency'),
            'force',
            14.5,
            a='start',
            parte='g',
        ),
        scritta(p.X(2), p.Y(0.62), T(en, 'sbagliata', 'wrong'), 'accent', 14.5, parte='s'),
        scritta(p.X(3.05), p.Y(0) + 36, T(en, 'tempo', 'time'), 'muted', 14, a='end'),
    ]
    return dict(w=440, h=194, items=it)


# ----------------------------------------------------------------- coppie


def tabella2(x, y, voci, c, lato=54, **altro):
    """Una tabella due per due con le sue scritte."""
    it = []
    for j, s in enumerate(voci):
        cx, cy = x + lato * (j % 2), y + lato * (j // 2)
        it += [
            dict(t='rect', p=[cx, cy, lato, lato], c=c, vuoto=True, r=4, **altro),
            scritta(cx + lato / 2, cy + lato / 2 + 6, s, 'ax', 17, i=True, **altro),
        ]
    return it


@fig
def tavoladiquattro(en):
    x, y, lato = 150, 60, 62
    it = tabella2(x, y, ('a', 'b', 'c', 'd'), 'force', lato)
    it += [
        scritta(x + lato, 24, T(en, 'qubit 0, a destra', 'qubit 0, on the right'), 'accent', 15, parte='d'),
        scritta(x + lato / 2, 50, '0', 'accent', 16, parte='d'),
        scritta(x + 1.5 * lato, 50, '1', 'accent', 16, parte='d'),
        scritta(74, y + lato - 6, 'qubit 1,', 'force2', 15, parte='s'),
        scritta(74, y + lato + 14, T(en, 'a sinistra', 'on the left'), 'force2', 15, parte='s'),
        scritta(x - 16, y + lato / 2 + 6, '0', 'force2', 16, parte='s'),
        scritta(x - 16, y + 1.5 * lato + 6, '1', 'force2', 16, parte='s'),
        *cornice(x - 4, y - 4, 2 * lato + 8, lato + 8, 'force2', 2.6, parte='r'),
        freccia([x + 2 * lato + 10, y + lato / 2, x + 2 * lato + 46, y + lato / 2], 'force2', 2.2, parte='r'),
        scritta(x + 2 * lato + 52, y + lato / 2 - 4, 'qubit 1', 'force2', 14.5, a='start', parte='r'),
        scritta(x + 2 * lato + 52, y + lato / 2 + 14, T(en, 'dà 0', 'gives 0'), 'force2', 14.5, a='start', parte='r'),
    ]
    return dict(w=430, h=200, items=it)


@fig
def duetavoleaconfronto(en):
    it = [
        *tabella2(66, 44, ('½', '½', '½', '½'), 'accent', 52, parte='p'),
        *tabella2(262, 44, ('1/√2', '0', '0', '1/√2'), 'force', 52, parte='e'),
        scritta(118, 28, T(en, 'righe uguali', 'equal rows'), 'accent', 15, parte='p'),
        scritta(314, 28, T(en, 'righe diverse', 'different rows'), 'force', 15, parte='e'),
        scritta(
            118,
            178,
            T(en, 'due qubit, ognuno col suo stato', 'two qubits, each with its state'),
            'muted',
            13.5,
            parte='p',
        ),
        scritta(314, 178, T(en, 'uno stato per la coppia', 'one state for the pair'), 'muted', 13.5, parte='e'),
    ]
    return dict(w=430, h=192, items=it)


@fig
def guantiofrecce(en):
    p = Piano(56, 104, 1.9, 72)
    it = [
        tratto([p.X(0), p.Y(0), p.X(188), p.Y(0)], 'muted', 1.4),
        tratto([p.X(0), p.Y(-1.1), p.X(0), p.Y(1.15)], 'muted', 1.4),
        *[
            el
            for v in (45, 90, 135, 180)
            for el in (
                tratto([p.X(v), p.Y(0) - 4, p.X(v), p.Y(0) + 4], 'muted', 1.4),
                scritta(p.X(v), p.Y(0) + 20, f'{v}°', 'muted', 13),
            )
        ],
        scritta(p.X(0) - 12, p.Y(1) + 5, '1', 'muted', 14),
        scritta(p.X(0) - 14, p.Y(-1) + 5, '−1', 'muted', 14),
        p.linea(0, 1, 180, -1, 'accent', 2.8, parte='c'),
        p.curva(lambda g: math.cos(g * GRADI), 0, 180, 'force', 3.2, 60, parte='q'),
        p.linea(45, 0.5, 45, math.cos(math.pi / 4), 'force3', 4, parte='d'),
        scritta(p.X(66), p.Y(0.72), T(en, 'due qubit', 'two qubits'), 'force', 15, a='start', parte='q'),
        scritta(p.X(98), p.Y(-0.78), T(en, 'frecce nascoste', 'hidden arrows'), 'accent', 15, a='end', parte='c'),
    ]
    return dict(w=430, h=196, items=it)


@fig
def quattroassiaventaglio(en):
    cx, cy, r = 176, 168, 122
    assi = ((0, 'a₀', 'accent', 'a'), (90, 'a₁', 'accent', 'a'), (45, 'b₀', 'force', 'b'), (-45, 'b₁', 'force', 'b'))
    it = []
    for g, nome, c, parte in assi:
        x, y = punta(cx, cy, r + 18, g)
        it += [raggio(cx, cy, r, g, c, 3.2, parte=parte), scritta(x, y + 6, nome, c, 18, i=True, parte=parte)]
    it += [
        arco(cx, cy, 54, -45, 0, 'force2', 2, parte='t'),
        arco(cx, cy, 60, 0, 45, 'force2', 2, parte='t'),
        arco(cx, cy, 54, 45, 90, 'force2', 2, parte='t'),
        arco(cx, cy, 34, -45, 90, 'force3', 2.4, parte='g'),
        scritta(*punta(cx, cy + 5, 76, 22), '45°', 'force2', 14, parte='t'),
        scritta(330, 96, 'Ada: a₀, a₁', 'accent', 15, a='start', parte='a'),
        scritta(330, 120, 'Bruno: b₀, b₁', 'force', 15, a='start', parte='b'),
    ]
    return dict(w=440, h=192, items=it)
