"""Le figure dei sistemi di calcolo: bit, circuiti, processore, memoria, processi, reti, tabelle (3.9.0)."""

import math

from .base import T, cerchio, fig
from .discreta import riquadro, scritta


def freccia(x1, y1, x2, y2, c='muted', w=2, **altro):
    return dict(t='arrow', p=[x1, y1, x2, y2], c=c, w=w, **altro)


def linea(*p, c='muted', w=1.6, **altro):
    return dict(t='line', p=list(p), c=c, w=w, **altro)


def caselle(x, y, lato, segni, c='ax', size=18, alto=None, **altro):
    """Una fila di caselle, una per segno; restituisce gli elementi da disegnare."""
    alto = alto or lato
    it = []
    for k, s in enumerate(segni):
        it.append(riquadro(x + k * lato, y, lato, alto, c, 1.8, **altro))
        it.append(scritta(x + (k + 0.5) * lato, y + alto / 2 + size * 0.35, s, c, size, **altro))
    return it


def graffa(x1, x2, y, s, c, giu=True, size=16, **altro):
    """Un tratto con due denti sotto (o sopra) un gruppo di caselle, e la sua scritta."""
    d = 6 if giu else -6
    return [
        dict(t='poly', pts=[[x1, y], [x1, y + d], [x2, y + d], [x2, y]], c=c, w=1.8, **altro),
        scritta((x1 + x2) / 2, y + (24 if giu else -14), s, c, size, **altro),
    ]


@fig
def filapesata(en):
    x, lato, bit = 34, 44, '10110110'
    it = [scritta(x + (k + 0.5) * lato, 34, str(2 ** (7 - k)), 'force', 16, parte='p') for k in range(8)]
    for k, b in enumerate(bit):
        c = 'force2' if b == '1' else 'muted'
        it += caselle(x + k * lato, 48, lato, b, c, 20, parte='b')
    it += graffa(x + 3, x + 4 * lato - 3, 100, 'B  (11)', 'force3', parte='h')
    it += graffa(x + 4 * lato + 3, x + 8 * lato - 3, 100, '6  (6)', 'force3', parte='h')
    it.append(scritta(210, 158, '128 + 32 + 16 + 4 + 2 = 182', 'force2', 17, parte='v'))
    return dict(w=420, h=172, items=it)


@fig
def ruota(en):
    cx, cy, r = 210, 172, 112
    it = [dict(t='poly', pts=cerchio(cx, cy, r), close=True, c='muted', w=1.4)]
    for k in range(16):
        a = math.pi / 2 - 2 * math.pi * k / 16
        c, parte = ('force', 'p') if k < 8 else ('force4', 'n')
        px = lambda d, a=a: [round(cx + d * math.cos(a), 1), round(cy - d * math.sin(a), 1)]
        v = k if k < 8 else k - 16
        it.append(dict(t='circle', p=[*px(r), 4.5], c=c, parte=parte))
        q = px(r + 24)
        it.append(scritta(q[0], q[1] + 5, str(v).replace('-', '−'), c, 17, parte=parte))
        q = px(r - 27)
        it.append(scritta(q[0], q[1] + 5, format(k, '04b'), 'muted', 13))
    it.append(scritta(cx, cy - 4, '+1', 'force2', 18, parte='u'))
    arco = cerchio(cx, cy, 34, math.pi * 0.8, math.pi * 0.2, 24)
    it.append(dict(t='poly', pts=arco, c='force2', w=2.4, parte='u'))
    it.append(freccia(*arco[-3], *arco[-1], 'force2', 2.4, parte='u'))
    it.append(linea(cx, cy + r - 12, cx, cy + r + 12, c='force3', w=3, parte='s'))
    it[-1]['p'] = [cx + 22, cy + r - 14, cx + 22, cy + r + 10]
    it.append(scritta(cx, cy + 44, T(en, 'qui si salta', 'the jump'), 'force3', 14, parte='s'))
    return dict(w=420, h=334, items=it)


@fig
def seiemezzo(en):
    x, lato, y = 34, 44, 44
    it = caselle(x, y, lato, '0', 'force4', 20, parte='s')
    it += caselle(x + lato, y, lato, '1001', 'force2', 20, parte='e')
    it += caselle(x + 5 * lato, y, lato, '101', 'force', 20, parte='f')
    it.append(scritta(x + lato / 2, 32, T(en, 'segno', 'sign'), 'force4', 14, parte='s'))
    it.append(scritta(x + 3 * lato, 32, T(en, 'esponente', 'exponent'), 'force2', 14, parte='e'))
    it.append(scritta(x + 6.5 * lato, 32, T(en, 'frazione', 'fraction'), 'force', 14, parte='f'))
    it += graffa(x + lato + 3, x + 5 * lato - 3, 96, '9 − 7 = 2', 'force2', parte='e')
    it += graffa(x + 5 * lato + 3, x + 8 * lato - 3, 96, T(en, '1,101', '1.101'), 'force', parte='f')
    it.append(scritta(210, 158, T(en, '1,101 → 110,1 = 6,5', '1.101 → 110.1 = 6.5'), 'ax', 18))
    return dict(w=420, h=172, items=it)


@fig
def utfotto(en):
    lato = 20
    it = [
        scritta(14, 34, 'è', 'ax', 24, a='start'),
        scritta(48, 34, 'U+00E8 = 232', 'muted', 16, a='start'),
    ]
    x = 190
    it += caselle(x, 16, lato, '00011', 'force', 15, 26, parte='a')
    it += caselle(x + 5 * lato, 16, lato, '101000', 'force2', 15, 26, parte='b')
    y = 100
    it += caselle(30, y, lato, '110', 'force4', 15, 28, parte='g')
    it += caselle(30 + 3 * lato, y, lato, '00011', 'force', 15, 28, parte='a')
    it += caselle(230, y, lato, '10', 'force4', 15, 28, parte='g')
    it += caselle(230 + 2 * lato, y, lato, '101000', 'force2', 15, 28, parte='b')
    it.append(freccia(x + 2.5 * lato, 46, 30 + 5.5 * lato, y - 6, 'force', 2, parte='a'))
    it.append(freccia(x + 8 * lato, 46, 230 + 5 * lato, y - 6, 'force2', 2, parte='b'))
    it.append(scritta(30 + 4 * lato, y + 52, 'C3', 'ax', 18, parte='x'))
    it.append(scritta(230 + 4 * lato, y + 52, 'A8', 'ax', 18, parte='x'))
    return dict(w=420, h=166, items=it)
