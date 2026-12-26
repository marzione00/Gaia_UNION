"""Le figure dei sistemi di calcolo: bit, circuiti, processore, memoria, processi, reti, tabelle (3.9.0)."""

import math

from .base import Piano, T, cerchio, fig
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


def interruttore(x, y, acceso, nome, c, **altro):
    """Un interruttore largo 44 su un filo orizzontale, con il suo nome sopra."""
    leva = [x + 8, y, x + 36, y] if acceso else [x + 8, y, x + 33, y - 16]
    return [
        dict(t='circle', p=[x + 8, y, 3.5], c=c, **altro),
        dict(t='circle', p=[x + 36, y, 3.5], c=c, **altro),
        dict(t='line', p=leva, c=c, w=3, **altro),
        linea(x, y, x + 8, y, c=c, w=2, **altro),
        linea(x + 36, y, x + 44, y, c=c, w=2, **altro),
        scritta(x + 22, y - 22, nome, c, 16, **altro),
    ]


def lampada(x, y, accesa, c, **altro):
    r = 13
    it = [dict(t='circle', p=[x, y, r], c=c if accesa else 'body', **altro)]
    it.append(dict(t='poly', pts=cerchio(x, y, r), close=True, c=c, w=2, **altro))
    d = r * 0.7
    croce = 'body' if accesa else c
    it.append(linea(x - d, y - d, x + d, y + d, c=croce, w=1.8, **altro))
    it.append(linea(x - d, y + d, x + d, y - d, c=croce, w=1.8, **altro))
    return it


@fig
def interruttori(en):
    it = []
    y = 62
    it.append(scritta(20, 24, T(en, 'in fila: «e»', 'in a row: "and"'), 'force', 15, a='start', parte='e'))
    it.append(linea(24, y, 80, y, c='force', w=2, parte='e'))
    it += interruttore(80, y, True, 'a', 'force', parte='e')
    it.append(linea(124, y, 180, y, c='force', w=2, parte='e'))
    it += interruttore(180, y, False, 'b', 'force', parte='e')
    it.append(linea(224, y, 317, y, c='force', w=2, parte='e'))
    it += lampada(330, y, False, 'force', parte='e')
    it.append(scritta(382, y + 6, 'a ∧ b', 'force', 17, parte='e'))
    y = 170
    it.append(scritta(20, 116, T(en, 'affiancati: «o»', 'side by side: "or"'), 'force2', 15, a='start', parte='o'))
    it.append(linea(24, y, 90, y, c='force2', w=2, parte='o'))
    for dy, acceso, nome in ((-26, True, 'a'), (26, False, 'b')):
        it.append(dict(t='poly', pts=[[90, y], [90, y + dy], [130, y + dy]], c='force2', w=2, parte='o'))
        it += interruttore(130, y + dy, acceso, nome, 'force2', parte='o')
        it.append(dict(t='poly', pts=[[174, y + dy], [230, y + dy], [230, y]], c='force2', w=2, parte='o'))
    it.append(linea(230, y, 317, y, c='force2', w=2, parte='o'))
    it += lampada(330, y, True, 'force2', parte='o')
    it.append(scritta(382, y + 6, 'a ∨ b', 'force2', 17, parte='o'))
    return dict(w=420, h=212, items=it)


@fig
def riporti(en):
    a, b, r, s = '1011', '0110', '1110', '0001'
    it = []
    for k in range(4):
        x = 84 + k * 84
        it.append(riquadro(x, 70, 54, 48, 'ax', 2))
        it.append(scritta(x + 27, 101, '+', 'ax', 24))
        for dx, bit in ((14, a[k]), (40, b[k])):
            it.append(scritta(x + dx, 30, bit, 'force', 20, parte='a'))
            it.append(freccia(x + dx, 38, x + dx, 68, 'force', 2, parte='a'))
        it.append(freccia(x + 27, 120, x + 27, 150, 'force2', 2, parte='s'))
        it.append(scritta(x + 27, 172, s[k], 'force2', 20, parte='s'))
        it.append(freccia(x - 2, 94, x - 29, 94, 'force4', 2.4, parte='c'))
        it.append(scritta(x - 15, 84, r[k], 'force4', 17, parte='c'))
    it.append(freccia(417, 94, 392, 94, 'force4', 2.4, parte='c'))
    it.append(scritta(404, 84, '0', 'force4', 17, parte='c'))
    it.append(scritta(40, 101, '1', 'force2', 20, parte='s'))
    it.append(scritta(26, 30, '11', 'muted', 15))
    it.append(scritta(26, 50, '+ 6', 'muted', 15))
    it.append(scritta(30, 172, '= 17', 'muted', 15))
    return dict(w=420, h=186, items=it)


@fig
def fronte(en):
    it = []
    ore = [90, 170, 250, 330]
    pts, y1, y0 = [[40, 64]], 34, 64
    for x in ore:
        pts += [[x, y0], [x, y1], [x + 40, y1], [x + 40, y0]]
    pts.append([410, y0])
    it.append(dict(t='poly', pts=pts, c='force3', w=2.4, parte='k'))
    it.append(scritta(20, 56, 'k', 'force3', 17, parte='k'))
    for x in ore:
        it.append(linea(x, 20, x, 204, c='muted', w=1, dash=True))
    d = [
        [40, 124],
        [70, 124],
        [70, 94],
        [120, 94],
        [120, 124],
        [142, 124],
        [142, 94],
        [200, 94],
        [200, 124],
        [410, 124],
    ]
    it.append(dict(t='poly', pts=d, c='force', w=2.4, parte='d'))
    it.append(scritta(20, 116, 'd', 'force', 17, parte='d'))
    q = [[40, 184], [96, 184], [96, 154], [256, 154], [256, 184], [410, 184]]
    it.append(dict(t='poly', pts=q, c='force2', w=2.8, parte='q'))
    it.append(scritta(20, 176, 'q', 'force2', 17, parte='q'))
    for x in ore:
        it.append(riquadro(x - 14, 84, 18, 48, 'force4', 2, parte='t'))
    it.append(scritta(225, 224, T(en, 'd si guarda soltanto qui', 'd is looked at only here'), 'force4', 14, parte='t'))
    return dict(w=420, h=236, items=it)


@fig
def anello(en):
    it = [
        riquadro(120, 26, 180, 72, 'force', 2.4, parte='l'),
        scritta(210, 58, T(en, 'porte', 'gates'), 'force', 18, parte='l'),
        scritta(210, 80, T(en, 'che cosa viene dopo', 'what comes next'), 'force', 13, parte='l'),
        riquadro(150, 146, 120, 46, 'force2', 2.4, parte='m'),
        scritta(210, 175, T(en, 'memoria', 'memory'), 'force2', 18, parte='m'),
        freccia(22, 46, 118, 46, 'force3', 2.4, parte='i'),
        scritta(66, 36, T(en, 'ingressi', 'inputs'), 'force3', 15, parte='i'),
        freccia(302, 46, 400, 46, 'force4', 2.4, parte='u'),
        scritta(352, 36, T(en, 'uscite', 'outputs'), 'force4', 15, parte='u'),
        dict(t='poly', pts=[[300, 80], [350, 80], [350, 169], [276, 169]], c='force2', w=2.4, parte='m'),
        freccia(290, 169, 272, 169, 'force2', 2.4, parte='m'),
        scritta(384, 130, T(en, 'futuro', 'next'), 'force2', 15, parte='m'),
        dict(t='poly', pts=[[148, 169], [70, 169], [70, 80], [112, 80]], c='force2', w=2.4, parte='m'),
        freccia(104, 80, 118, 80, 'force2', 2.4, parte='m'),
        scritta(36, 130, T(en, 'presente', 'present'), 'force2', 15, parte='m'),
        dict(t='poly', pts=[[196, 192], [210, 178], [224, 192]], c='ax', w=0.1),
        freccia(210, 222, 210, 194, 'ax', 2, parte='k'),
        scritta(210, 240, T(en, 'orologio', 'clock'), 'ax', 15, parte='k'),
    ]
    return dict(w=420, h=250, items=it)


@fig
def anatomia(en):
    it = [
        scritta(120, 40, 'add', 'force', 26, parte='o'),
        scritta(192, 40, 'rax', 'force2', 26, parte='d'),
        scritta(220, 40, ',', 'muted', 26),
        scritta(258, 40, 'rsi', 'force3', 26, parte='s'),
        scritta(120, 64, T(en, 'che cosa', 'what'), 'force', 13, parte='o'),
        scritta(192, 64, T(en, 'dove', 'where'), 'force2', 13, parte='d'),
        scritta(258, 64, T(en, 'con che cosa', 'with what'), 'force3', 13, parte='s'),
        freccia(192, 72, 330, 134, 'force2', 1.8, parte='d'),
        freccia(258, 72, 282, 134, 'force3', 1.8, parte='s'),
        freccia(120, 72, 150, 134, 'force', 1.8, parte='o'),
    ]
    it += caselle(40, 138, 26, ['4', '8'], 'muted', 17, 34)
    it += caselle(122, 138, 26, ['0', '1'], 'force', 17, 34, parte='o')
    it += caselle(212, 138, 22, '11', 'muted', 15, 34)
    it += caselle(256, 138, 22, '110', 'force3', 15, 34, parte='s')
    it += caselle(322, 138, 22, '000', 'force2', 15, 34, parte='d')
    it.append(scritta(66, 194, T(en, '64 bit', '64 bits'), 'muted', 13))
    it.append(scritta(148, 194, T(en, 'somma', 'add'), 'force', 13, parte='o'))
    it.append(scritta(289, 194, 'rsi = 6', 'force3', 13, parte='s'))
    it.append(scritta(355, 194, 'rax = 0', 'force2', 13, parte='d'))
    it.append(scritta(300, 218, '1111 0000 = F0', 'muted', 14))
    return dict(w=420, h=230, items=it)


@fig
def vettore(en):
    v, x, lato = ['7', '4', '9', '6'], 62, 72
    it = []
    for k, s in sorted(enumerate(v), key=lambda q: q[0] == 2):
        c, parte = ('force2', 'e') if k == 2 else ('muted', 'v')
        it += caselle(x + k * lato, 74, lato, [s], c, 20, 42, parte=parte)
        it.append(scritta(x + (k + 0.5) * lato, 136, f'{4096 + 8 * k}', 'muted', 14))
    it.append(freccia(x, 34, x, 70, 'force', 2.4, parte='b'))
    it.append(scritta(x, 26, 'rdi = 4096', 'force', 16, parte='b'))
    it.append(freccia(x + 4, 160, x + 2 * lato - 4, 160, 'force3', 2.4, parte='i'))
    it.append(scritta(x + lato, 182, 'rcx = 2,  2 · 8 = 16', 'force3', 15, parte='i'))
    it.append(freccia(x + 2.5 * lato, 34, x + 2.5 * lato, 70, 'force2', 2.4, parte='e'))
    it.append(scritta(x + 2.5 * lato + 6, 26, '[rdi + 8*rcx] = 9', 'force2', 16, parte='e'))
    return dict(w=420, h=196, items=it)


@fig
def cornici(en):
    it = []
    colonne = [
        (T(en, 'prima', 'before'), []),
        (
            T(en, 'dopo call', 'after call'),
            [(T(en, 'ritorno', 'return'), 'force', 'r')],
        ),
        (
            T(en, 'al lavoro', 'working'),
            [
                (T(en, 'ritorno', 'return'), 'force', 'r'),
                (T(en, 'rbx salvo', 'saved rbx'), 'force3', 's'),
                (T(en, 'locale', 'local'), 'force2', 'l'),
            ],
        ),
        (T(en, 'dopo ret', 'after ret'), []),
    ]
    for k, (titolo, celle) in enumerate(colonne):
        x = 12 + k * 102
        it.append(scritta(x + 45, 24, titolo, 'ax', 15))
        it.append(dict(t='rect', p=[x, 40, 90, 34], c='muted', o=0.18))
        it.append(riquadro(x, 40, 90, 34, 'muted', 1.4))
        it.append(scritta(x + 45, 62, T(en, 'chi chiama', 'the caller'), 'ax', 13))
        for j, (s, c, parte) in enumerate(celle):
            y = 74 + j * 34
            it.append(riquadro(x, y, 90, 34, c, 2, parte=parte))
            it.append(scritta(x + 45, y + 22, s, c, 14, parte=parte))
        y = 74 + 34 * len(celle)
        it.append(freccia(x + 45, y + 30, x + 45, y + 3, 'force4', 2, parte='p'))
        it.append(scritta(x + 45, y + 46, 'rsp', 'force4', 14, parte='p'))
    return dict(w=420, h=232, items=it)


@fig
def condotta(en):
    fasi = [T(en, 'leggi', 'fetch'), T(en, 'decifra', 'decode'), T(en, 'esegui', 'execute'), T(en, 'scrivi', 'write')]
    x0, y0, W, H = 118, 40, 33, 30
    it = []
    nomi = ['cmp', 'jl', '?', '?', T(en, 'giusta', 'right')]
    for t in range(9):
        it.append(scritta(x0 + (t + 0.5) * W, 28, str(t + 1), 'muted', 14))
    for r, nome in enumerate(nomi):
        sbagliata = nome == '?'
        c = 'force4' if sbagliata else 'force'
        parte = 'x' if sbagliata else 'g' if r == 4 else 'c'
        it.append(
            scritta(
                14,
                y0 + r * H + 21,
                nome if not sbagliata else T(en, 'indovinata', 'guessed'),
                c,
                15,
                a='start',
                parte=parte,
            )
        )
        for f in range(4):
            t = r + f
            if sbagliata and t > 3:
                continue
            it.append(riquadro(x0 + t * W + 1, y0 + r * H + 3, W - 2, H - 6, c, 2, parte=parte))
            it.append(
                scritta(x0 + (t + 0.5) * W, y0 + r * H + 20, 'LDES'[f] if not en else 'FDEW'[f], c, 14, parte=parte)
            )
    it.append(linea(x0 + 4 * W, 34, x0 + 4 * W, 196, c='force3', w=2, dash=True, parte='s'))
    it.append(
        scritta(x0 + 4 * W + 6, 208, T(en, 'qui si sa dove andare', 'here the way is known'), 'force3', 14, parte='s')
    )
    iniziali = '  '.join(f'{i} = {f}' for i, f in zip('LDES' if not en else 'FDEW', fasi, strict=True))
    it.append(scritta(210, 236, iniziali, 'muted', 14))
    return dict(w=420, h=248, items=it)


@fig
def scaffali(en):
    livelli = [
        (84, T(en, 'registri', 'registers'), '128 B', '0,3 ns', 'force', 'r'),
        (130, 'L1', '48 KiB', '1 ns', 'force2', 'c'),
        (176, 'L2', '2 MiB', '5 ns', 'force2', 'c'),
        (222, 'L3', T(en, 'decine di MiB', 'tens of MiB'), '20 ns', 'force2', 'c'),
        (274, T(en, 'memoria', 'memory'), T(en, 'decine di GiB', 'tens of GiB'), '100 ns', 'force3', 'm'),
        (330, T(en, 'disco', 'disk'), T(en, 'migliaia di GiB', 'thousands of GiB'), '0,1 ms', 'force4', 'd'),
    ]
    it = [
        scritta(10, 20, T(en, 'quanto ci sta', 'how much fits'), 'muted', 14, a='start'),
        scritta(410, 20, T(en, 'quanto si aspetta', 'how long we wait'), 'muted', 14, a='end'),
    ]
    for k, (w, nome, quanto, tempo, c, parte) in enumerate(livelli):
        y = 34 + k * 36
        it.append(riquadro(10, y, w, 30, c, 2, parte=parte))
        it.append(scritta(18, y + 20, nome, c, 15, a='start', parte=parte))
        dentro = w > 200
        it.append(scritta(w if dentro else w + 18, y + 20, quanto, 'muted', 13, a='end' if dentro else 'start'))
        it.append(scritta(410, y + 20, tempo.replace(',', '.') if en else tempo, 'ax', 14, a='end', parte=parte))
    return dict(w=420, h=256, items=it)


@fig
def trepezzi(en):
    it = [scritta(54, 32, '68 =', 'ax', 18)]
    x, y, L = 92, 14, 30
    it += caselle(x, y, L, '01', 'force', 17, 28, parte='e')
    it += caselle(x + 2 * L, y, L, '00', 'force2', 17, 28, parte='i')
    it += caselle(x + 4 * L, y, L, '0100', 'force3', 17, 28, parte='s')
    it.append(scritta(x + L, 62, T(en, 'etichetta', 'tag'), 'force', 14, parte='e'))
    it.append(scritta(x + 3 * L, 62, T(en, 'insieme', 'set'), 'force2', 14, parte='i'))
    it.append(scritta(x + 6 * L, 62, T(en, 'posto nel blocco', 'place in block'), 'force3', 14, parte='s'))
    for k in range(4):
        yy = 92 + k * 32
        c = 'force2' if k == 0 else 'muted'
        altro = dict(parte='i') if k == 0 else {}
        it.append(scritta(26, yy + 20, str(k), c, 16, **altro))
        it.append(riquadro(44, yy, 60, 28, c, 2 if k == 0 else 1.2, **altro))
        it.append(riquadro(104, yy, 256, 28, c, 2 if k == 0 else 1.2, **altro))
    it.append(scritta(74, 112, '01', 'force', 17, parte='e'))
    for j in range(1, 16):
        it.append(linea(104 + j * 16, 92, 104 + j * 16, 120, c='muted', w=0.8))
    it.append(dict(t='rect', p=[104 + 4 * 16 + 1, 94, 14, 24], c='force3', parte='s'))
    it.append(scritta(386, 112, '64…79', 'muted', 13))
    it.append(scritta(74, 144, '00', 'muted', 16))
    it.append(scritta(386, 144, '16…31', 'muted', 13))
    return dict(w=420, h=226, items=it)


@fig
def traversate(en):
    it = []
    nomi = [
        (T(en, 'per righe', 'by rows'), 'force3', 'r'),
        (T(en, 'per colonne', 'by columns'), 'force4', 'c'),
        (T(en, 'a quadretti', 'by tiles'), 'force2', 'q'),
    ]
    L, lato = 8, 15
    ordini = [
        [(i, j) for i in range(L) for j in range(L)],
        [(i, j) for j in range(L) for i in range(L)],
        [(r + i, c + j) for r in (0, 4) for c in (0, 4) for i in range(4) for j in range(4)],
    ]
    for k, (nome, c, parte) in enumerate(nomi):
        x0, y0 = 12 + k * 138, 34
        it.append(scritta(x0 + 60, 22, nome, c, 15, parte=parte))
        for i in range(L):
            for j in (0, 4):
                it.append(riquadro(x0 + j * lato, y0 + i * lato, 4 * lato, lato, 'muted', 1))
        punti = [[x0 + (j + 0.5) * lato, y0 + (i + 0.5) * lato] for i, j in ordini[k]]
        it.append(dict(t='poly', pts=punti, c=c, w=2, parte=parte))
        it.append(dict(t='circle', p=[*punti[0], 4], c=c, parte=parte))
    it.append(
        scritta(
            210,
            178,
            T(
                en,
                'ogni rettangolo è un blocco: quattro valori vicini',
                'every rectangle is a block: four neighbouring values',
            ),
            'muted',
            14,
        )
    )
    return dict(w=420, h=190, items=it)


@fig
def fusione(en):
    corse = [['2', '7', '9'], ['1', '4', '8'], ['3', '5', '6']]
    it = [
        scritta(
            14,
            22,
            T(en, 'sul disco: pezzi già in ordine', 'on disk: pieces already sorted'),
            'force',
            14,
            a='start',
            parte='d',
        )
    ]
    for r, corsa in enumerate(corse):
        y = 34 + r * 44
        for j, v in enumerate(corsa):
            it += caselle(14 + j * 34, y, 34, [v], 'force' if j else 'force2', 17, 32, parte='d' if j else 't')
        it.append(freccia(118, y + 16, 196, 98, 'force2', 1.8, parte='t'))
    it.append(riquadro(200, 72, 90, 52, 'force2', 2.4, parte='m'))
    it.append(scritta(245, 94, T(en, 'memoria', 'memory'), 'force2', 14, parte='m'))
    it.append(scritta(245, 113, T(en, 'il minimo', 'the smallest'), 'force2', 13, parte='m'))
    it.append(freccia(292, 98, 330, 98, 'force3', 2.2, parte='u'))
    it += caselle(334, 82, 26, ['1', '2', '3'], 'force3', 16, 32, parte='u')
    it.append(scritta(373, 134, T(en, 'in ordine', 'sorted'), 'force3', 14, parte='u'))
    return dict(w=420, h=172, items=it)


@fig
def turnazioni(en):
    tinte = {'A': 'force', 'B': 'force2', 'C': 'force3', 'D': 'force4'}
    file = [
        (T(en, 'chi arriva prima', 'first come'), 'AAAAAAAABBBBCCD', 'a'),
        (T(en, 'chi ha meno da fare', 'least work left'), 'ABCCDBBBAAAAAAA', 'r'),
        (T(en, 'a turno', 'in turns'), 'AABBCCAADBBAAAA', 'g'),
    ]
    it = []
    L, x0 = 25, 24
    for r, (nome, fila, parte) in enumerate(file):
        y = 32 + r * 66
        it.append(scritta(x0, y - 8, nome, 'ax', 15, a='start', parte=parte))
        k = 0
        while k < 15:
            j = k
            while j < 15 and fila[j] == fila[k]:
                j += 1
            c = tinte[fila[k]]
            it.append(riquadro(x0 + k * L + 1, y, (j - k) * L - 2, 28, c, 2, parte=parte))
            it.append(scritta(x0 + (k + j) / 2 * L, y + 20, fila[k], c, 16, parte=parte))
            k = j
    for t in range(0, 16, 3):
        it.append(scritta(x0 + t * L, 214, str(t), 'muted', 13))
    arrivi = T(en, 'arrivi: A a 0, B a 1, C a 2, D a 3', 'arrivals: A at 0, B at 1, C at 2, D at 3')
    it.append(scritta(210, 236, arrivi, 'muted', 14))
    return dict(w=420, h=246, items=it)


@fig
def duecase(en):
    it = []
    L = 30
    for k, (nome, x, c, mappa, parte) in enumerate(
        (
            (T(en, 'programma 1', 'program 1'), 44, 'force', {0: 4, 1: 1, 3: 2}, 'u'),
            (T(en, 'programma 2', 'program 2'), 316, 'force2', {0: 0, 1: 5, 3: 2}, 'd'),
        )
    ):
        it.append(scritta(x + 30, 22, nome, c, 15, parte=parte))
        for p in range(5):
            y = 34 + p * L
            pieno = p in mappa
            it.append(riquadro(x, y, 60, L, c if pieno else 'muted', 2 if pieno else 1, parte=parte))
            it.append(scritta(x + 30, y + 20, str(p) if pieno else '·', c if pieno else 'muted', 15, parte=parte))
            if pieno:
                yy = 34 + mappa[p] * L + 15
                comune = mappa[p] == 2
                cc, pp = ('force3', 'c') if comune else (c, parte)
                p1 = [x + 62, y + 15, 176, yy] if k == 0 else [x - 2, y + 15, 244, yy]
                it.append(freccia(*p1, cc, 1.8, parte=pp))
    it.append(scritta(210, 22, T(en, 'memoria', 'memory'), 'ax', 15))
    tinte = {4: ('force', 'u'), 1: ('force', 'u'), 2: ('force3', 'c'), 0: ('force2', 'd'), 5: ('force2', 'd')}
    for q in range(6):
        c, parte = tinte.get(q, ('muted', None))
        altro = dict(parte=parte) if parte else {}
        it.append(riquadro(180, 34 + q * L, 60, L, c, 2 if parte else 1, **altro))
        it.append(scritta(210, 54 + q * L, str(q), c, 15, **altro))
    return dict(w=420, h=226, items=it)


@fig
def lancetta(en):
    cx, cy, r = 150, 124, 78
    posti = [('3', 1), ('7', 1), ('1', 0), ('9', 1), ('4', 0), ('6', 1)]
    it = []
    for k, (p, visto) in enumerate(posti):
        a = math.pi / 2 - 2 * math.pi * k / 6
        x, y = round(cx + r * math.cos(a), 1), round(cy - r * math.sin(a), 1)
        c = 'force4' if k == 2 else 'force'
        parte = 'x' if k == 2 else 'p'
        it.append(riquadro(x - 21, y - 19, 42, 38, c, 2.2, parte=parte))
        it.append(scritta(x, y + 6, p, c, 18, parte=parte))
        it.append(dict(t='circle', p=[x + 28, y - 16, 5], c='force3' if visto else 'body', parte='v'))
        it.append(dict(t='poly', pts=cerchio(x + 28, y - 16, 5), close=True, c='force3', w=1.6, parte='v'))
    it.append(freccia(cx, cy, cx, cy - 50, 'force2', 3, parte='l'))
    arco = cerchio(cx, cy, 34, math.pi * 0.42, -math.pi * 0.12, 20)
    it.append(dict(t='poly', pts=arco, c='force2', w=1.8, dash=True, parte='l'))
    it.append(freccia(*arco[-3], *arco[-1], 'force2', 1.8, parte='l'))
    righe = [
        (T(en, 'la lancetta parte qui', 'the hand starts here'), 'force2', 'l'),
        (T(en, 'segno: usata da poco', 'mark: used recently'), 'force3', 'v'),
        (T(en, 'esce la prima', 'the first without'), 'force4', 'x'),
        (T(en, 'senza segno', 'a mark leaves'), 'force4', 'x'),
    ]
    for k, (s, c, parte) in enumerate(righe):
        it.append(scritta(270, [44, 104, 164, 184][k], s, c, 14, a='start', parte=parte))
    return dict(w=420, h=244, items=it)


@fig
def nascita(en):
    it = []
    y1, y2 = 60, 146
    it.append(scritta(14, y1 - 38, T(en, 'il terminale', 'the terminal'), 'force', 15, a='start', parte='p'))
    it.append(linea(14, y1, 150, y1, c='force', w=3, parte='p'))
    it.append(linea(150, y1, 330, y1, c='force', w=1.6, dash=True, parte='w'))
    it.append(linea(330, y1, 408, y1, c='force', w=3, parte='p'))
    for x, s, parte in ((96, 'fork', 'f'), (150, 'wait', 'w')):
        it.append(dict(t='circle', p=[x, y1, 5], c='force3', parte=parte))
        it.append(scritta(x, y1 - 14, s, 'force3', 15, parte=parte))
    it.append(freccia(96, y1 + 6, 120, y2 - 8, 'force3', 2, parte='f'))
    it.append(linea(120, y2, 190, y2, c='force', w=3, parte='f'))
    it.append(scritta(130, y2 + 24, T(en, 'una copia', 'a copy'), 'force', 14, parte='f'))
    it.append(dict(t='circle', p=[190, y2, 5], c='force4', parte='e'))
    it.append(scritta(190, y2 - 14, 'exec', 'force4', 15, parte='e'))
    it.append(linea(195, y2, 300, y2, c='force2', w=3, parte='e'))
    it.append(scritta(265, y2 + 24, T(en, 'il programma nuovo', 'the new program'), 'force2', 14, parte='e'))
    it.append(dict(t='circle', p=[300, y2, 5], c='force4', parte='x'))
    it.append(scritta(322, y2 - 12, 'exit', 'force4', 15, a='start', parte='x'))
    it.append(freccia(304, y2 - 6, 328, y1 + 8, 'force4', 2, parte='x'))
    return dict(w=420, h=186, items=it)


@fig
def matrioska(en):
    strati = [
        (10, 400, T(en, 'trama', 'frame'), 'force4', 'c', '14', '4'),
        (62, 300, T(en, 'pacchetto', 'packet'), 'force3', 'r', '20', None),
        (124, 230, T(en, 'segmento', 'segment'), 'force2', 't', '20', None),
        (186, 160, T(en, 'messaggio', 'message'), 'force', 'm', '1000', None),
    ]
    it = []
    for k, (x, w, nome, c, parte, testa, coda) in enumerate(strati):
        y, h = 26 + k * 16, 150 - k * 32
        it.append(riquadro(x, y, w, h, c, 2.2, parte=parte))
        dentro = strati[k + 1][0] if k < 3 else None
        if dentro:
            it.append(scritta((x + dentro) / 2, 106, testa, c, 17, parte=parte))
        else:
            it.append(scritta(x + w / 2, 106, testa, c, 17, parte=parte))
        if coda:
            it.append(scritta(388, 106, coda, c, 17, parte=parte))
        yy = [196, 214, 196, 214][k]
        it.append(scritta([36, 93, 155, 266][k], yy, nome, c, 14, parte=parte))
    return dict(w=420, h=228, items=it)


@fig
def prefissi(en):
    righe = [
        ('0.0.0.0/0', 14, 406, 'muted', 'z'),
        ('10.0.0.0/8', 70, 370, 'force3', 'o'),
        ('10.1.0.0/16', 130, 310, 'force2', 's'),
        ('10.1.32.0/20', 180, 250, 'force', 'v'),
    ]
    it = []
    for k, (nome, a, b, c, parte) in enumerate(righe):
        y = 30 + k * 40
        it.append(linea(a, y, b, y, c=c, w=4, parte=parte))
        for x in (a, b):
            it.append(linea(x, y - 7, x, y + 7, c=c, w=2, parte=parte))
        dove = (b + 8, y + 5, 'start') if k == 3 else (b if k else 60, y - 10, 'end' if k else 'middle')
        it.append(scritta(*dove[:2], nome, c, 14, a=dove[2], parte=parte))
    it.append(linea(216, 14, 216, 176, c='force4', w=1.6, dash=True, parte='x'))
    it.append(dict(t='circle', p=[216, 178, 5], c='force4', parte='x'))
    it.append(scritta(216, 204, '10.1.37.5', 'force4', 16, parte='x'))
    return dict(w=420, h=216, items=it)


@fig
def scorrevole(en):
    it = []
    L, x0, y = 36, 12, 70
    for k in range(11):
        c, parte = (
            ('muted', 'c') if k < 3 else ('force2', 'v') if k < 6 else ('force3', 'p') if k < 8 else ('muted', 'b')
        )
        it += caselle(x0 + k * L, y, L, [str(k)], c, 17, 40, parte=parte)
    it.append(riquadro(x0 + 3 * L - 4, y - 10, 5 * L + 8, 60, 'force', 3, parte='f'))
    it.append(freccia(x0 + 8 * L + 10, y - 22, x0 + 8 * L + 60, y - 22, 'force', 2.4, parte='f'))
    it.append(scritta(x0 + 5.5 * L, y - 22, T(en, 'finestra', 'window') + ' W = 5', 'force', 16, parte='f'))
    for x, s, c, parte in (
        (x0 + 1.5 * L, T(en, 'confermati', 'confirmed'), 'muted', 'c'),
        (x0 + 4.5 * L, T(en, 'in viaggio', 'in flight'), 'force2', 'v'),
        (x0 + 7 * L, T(en, 'pronti', 'ready'), 'force3', 'p'),
        (x0 + 9.5 * L, T(en, 'fermi', 'held'), 'muted', 'b'),
    ):
        it.append(scritta(x, 144, s, c, 14, parte=parte))
    return dict(w=420, h=160, items=it)


@fig
def pianoequo(en):
    p = Piano(48, 262, 7.4)
    it = [
        freccia(48, 262, 306, 262, 'muted', 1.6),
        freccia(48, 262, 48, 14, 'muted', 1.6),
        p.linea(0, 30, 30, 0, 'force4', 2.4, parte='c'),
        p.linea(0, 0, 31, 31, 'force3', 1.8, dash=True, parte='e'),
    ]
    f, punti, tocca = [2.0, 20.0], [], []
    for _ in range(40):
        punti.append(f)
        pieno = sum(f) > 30
        if pieno:
            tocca.append(f)
        f = [x / 2 for x in f] if pieno else [x + 1 for x in f]
    it.append(p.spezzata(punti, 'force', 1.8, parte='t'))
    it.append(p.punto(*punti[0], 'force', 5, parte='t'))
    it.append(p.punto(15, 15, 'force2', 6, parte='q'))
    it.append(scritta(176, 284, T(en, 'finestra della prima', 'window of the first'), 'muted', 14))
    it.append(scritta(316, 60, T(en, 'finestra', 'the window'), 'muted', 14, a='start'))
    it.append(scritta(316, 78, T(en, 'della seconda', 'of the second'), 'muted', 14, a='start'))
    it.append(scritta(316, 96, T(en, 'in verticale', 'is vertical'), 'muted', 14, a='start'))
    it.append(scritta(278, 238, T(en, 'canale pieno', 'channel full'), 'force4', 14, a='start', parte='c'))
    it.append(scritta(286, 36, T(en, 'parti uguali', 'equal shares'), 'force3', 14, a='start', parte='e'))
    return dict(w=420, h=294, items=it)


@fig
def filtri(en):
    passi = [
        ('FROM', '7', T(en, 'righe', 'rows'), 'force', 'f', 165),
        ('JOIN', '7', T(en, 'righe più larghe', 'wider rows'), 'force', 'f', 165),
        ('GROUP BY', '4', T(en, 'gruppi', 'groups'), 'force2', 'g', 130),
        ('HAVING', '2', T(en, 'gruppi', 'groups'), 'force2', 'g', 80),
        ('SELECT', '2', T(en, 'righe nuove', 'new rows'), 'force3', 's', 80),
        ('ORDER BY', '2', T(en, 'in ordine', 'sorted'), 'force4', 'o', 80),
    ]
    it = []
    for k, (nome, n, cosa, c, parte, w) in enumerate(passi):
        y = 12 + k * 38
        it.append(scritta(104, y + 20, nome, c, 16, a='end', parte=parte))
        it.append(riquadro(120, y, w, 28, c, 2, parte=parte))
        it.append(scritta(132, y + 20, n, c, 16, a='start', parte=parte))
        it.append(scritta(120 + w + 10, y + 20, cosa, 'muted', 14, a='start'))
        if k < 5:
            it.append(freccia(60, y + 27, 60, y + 40, 'muted', 1.4))
    return dict(w=420, h=240, items=it)


@fig
def spezzare(en):
    it = []

    def tabella(x, y, nomi, larghe, c, parte, chiavi=()):
        px = x
        for nome, w in zip(nomi, larghe, strict=True):
            it.append(riquadro(px, y, w, 28, c, 2, parte=parte))
            it.append(scritta(px + w / 2, y + 19, nome, c, 14, parte=parte))
            if nome in chiavi:
                it.append(linea(px + 8, y + 23, px + w - 8, y + 23, c=c, w=1.6, parte=parte))
            px += w

    m, n = T(en, 'matricola', 'id'), T(en, 'nome', 'name')
    co, a, v = T(en, 'corso', 'course'), T(en, 'aula', 'room'), T(en, 'voto', 'grade')
    tabella(38, 34, [m, n, co, a, v], [84, 62, 66, 66, 66], 'muted', 't', (m, co))
    it.append(scritta(210, 22, T(en, 'una tabella, dati ripetuti', 'one table, repeated data'), 'muted', 14, parte='t'))
    tabella(20, 134, [m, n], [84, 62], 'force', 's', (m,))
    tabella(262, 134, [co, a], [66, 66], 'force2', 'c', (co,))
    tabella(104, 204, [m, co, v], [84, 66, 62], 'force3', 'e', (m, co))
    it.append(freccia(130, 66, 94, 130, 'force', 2, parte='s'))
    it.append(freccia(282, 66, 320, 130, 'force2', 2, parte='c'))
    it.append(freccia(206, 66, 210, 200, 'force3', 2, parte='e'))
    it.append(linea(146, 204, 84, 164, c='force', w=1.4, dash=True, parte='k'))
    it.append(linea(221, 204, 286, 164, c='force2', w=1.4, dash=True, parte='k'))
    it.append(
        scritta(210, 256, T(en, 'le colonne sottolineate sono chiavi', 'the underlined columns are keys'), 'muted', 14)
    )
    return dict(w=420, h=268, items=it)


@fig
def alberobi(en):
    it = []

    def blocco(x, y, chiavi, c, parte, lato=30):
        for k, v in enumerate(chiavi):
            it.append(riquadro(x + k * lato, y, lato, 30, c, 2, parte=parte))
            it.append(scritta(x + (k + 0.5) * lato, y + 20, str(v), c, 15, parte=parte))

    foglie = [[3, 5, 8], [12, 15, 18], [20, 25, 28], [30, 33, 40]]
    blocco(165, 34, [12, 20, 30], 'force', 'r')
    it.append(scritta(210, 24, T(en, 'radice: cartelli', 'root: signs'), 'force', 14, parte='r'))
    for k, f in enumerate(foglie):
        x = 10 + k * 104
        scelta = k == 2
        c, parte = ('force2', 'v') if scelta else ('muted', 'f')
        it.append(freccia(165 + k * 30, 66, x + 45, 124, c, 2.6 if scelta else 1.4, parte=parte))
        blocco(x, 128, f, c, parte)
        if k < 3:
            it.append(freccia(x + 91, 143, x + 103, 143, 'force3', 2, parte='l'))
    it.append(
        scritta(
            210,
            186,
            T(en, 'foglie: tutte le chiavi, in fila', 'leaves: all the keys, in a row'),
            'force3',
            14,
            parte='l',
        )
    )
    it.append(scritta(270, 54, T(en, '20 ≤ 28 < 30', '20 ≤ 28 < 30'), 'force2', 15, a='start', parte='v'))
    return dict(w=420, h=198, items=it)


@fig
def perduta(en):
    it = []
    ya, yb, yx = 44, 104, 164
    it.append(scritta(14, ya + 5, 'T₁', 'force', 17, a='start', parte='a'))
    it.append(scritta(14, yb + 5, 'T₂', 'force2', 17, a='start', parte='b'))
    it.append(scritta(14, yx + 5, 'x', 'ax', 17, a='start', parte='x'))
    for y in (ya, yb):
        it.append(linea(40, y, 410, y, c='muted', w=1.2))
    azioni = [
        (84, ya, T(en, 'legge 100', 'reads 100'), 'force', 'a'),
        (176, yb, T(en, 'legge 100', 'reads 100'), 'force2', 'b'),
        (268, ya, T(en, 'scrive 150', 'writes 150'), 'force', 'a'),
        (360, yb, T(en, 'scrive 70', 'writes 70'), 'force2', 'b'),
    ]
    for x, y, s, c, parte in azioni:
        it.append(dict(t='circle', p=[x, y, 6], c=c, parte=parte))
        it.append(scritta(x, y - 14, s, c, 14, parte=parte))
        it.append(linea(x, y + 6, x, yx - 18, c=c, w=1.2, dash=True, parte=parte))
    for x, v, c in ((84, '100', 'ax'), (176, '100', 'ax'), (268, '150', 'ax'), (360, '70', 'force4')):
        it.append(scritta(x, yx + 5, v, c, 18, parte='x'))
    it.append(
        scritta(
            210, 200, T(en, 'il più cinquanta è scomparso', 'the plus fifty has disappeared'), 'force4', 14, parte='x'
        )
    )
    return dict(w=420, h=212, items=it)
