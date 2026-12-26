"""Le figure dell'informatica teorica: grammatiche, macchine di Turing, limiti, classi, lambda calcolo e prove (3.11.0)."""

import math

from .algoritmi import fra, nodo
from .base import T, fig
from .discreta import riquadro, scritta
from .sistemi import caselle, freccia, linea


def albero(n, x, y, largo, passo=46, r=14, size=16):
    """Un albero `(nome, figli, colore, parte)`: ogni figlio prende spazio in proporzione alle sue foglie."""

    def foglie(m):
        return sum(foglie(f) for f in m[1]) if m[1] else 1

    def disegna(m, x0, x1, y0):
        nome, figli, *resto = m
        c, parte = [*resto, None, None][:2]
        altro = dict(parte=parte) if parte else {}
        cx, it, posto = (x0 + x1) / 2, [], x0
        for f in figli:
            largo_f = (x1 - x0) * foglie(f) / foglie(m)
            fx = posto + largo_f / 2
            cf, pf = [*f[2:], None, None][:2]
            it.append(
                linea(*fra(cx, y0, fx, y0 + passo, r + 1), c=cf or 'muted', w=1.8, **(dict(parte=pf) if pf else {}))
            )
            it += disegna(f, posto, posto + largo_f, y0 + passo)
            posto += largo_f
        return it + nodo(round(cx, 1), y0, nome, c or 'ax', r, size, **altro)

    return disegna(n, x - largo / 2, x + largo / 2, y)


@fig
def passoderiva(en):
    S = ('S', [])
    prima = (
        'S',
        [('(', [], 'force', 'u'), ('S', [], 'force2', 'a'), (')', [], 'force4', 'v'), ('S', [], 'force4', 'v')],
    )
    dopo = [(s, [], 'force3', 'r') for s in '(S)S']
    poi = ('S', [('(', [], 'force', 'u'), ('S', dopo, 'force2', 'a'), (')', [], 'force4', 'v'), S + ('force4', 'v')])
    it = albero(prima, 92, 30, 150)
    it += [freccia(180, 60, 222, 60, 'muted', 2.4)]
    it += albero(poi, 340, 30, 230)
    return dict(w=470, h=146, items=it)


@fig
def duealberi(en):
    basso = ('E', [('E', [('8', [])]), ('−', []), ('E', [('4', [])])])
    sinistra = ('E', [(*basso, 'force2', 's'), ('−', []), ('E', [('2', [])])])
    basso2 = ('E', [('E', [('4', [])]), ('−', []), ('E', [('2', [])])])
    destra = ('E', [('E', [('8', [])]), ('−', []), (*basso2, 'force3', 'd')])
    it = albero(sinistra, 108, 26, 190) + albero(destra, 348, 26, 190)
    it += [scritta(60, 206, '(8 − 4) − 2', 'force2', 17, parte='s')]
    it += [scritta(396, 206, '8 − (4 − 2)', 'force3', 17, parte='d')]
    return dict(w=456, h=218, items=it)


@fig
def cellatabella(en):
    # in alto la pila con A in cima e il simbolo che arriva; sotto le due ragioni per scegliere la regola
    it = [scritta(60, 24, T(en, 'pila', 'stack'), 'muted', 14)]
    it += [riquadro(32, 34 + k * 30, 56, 28, 'ax' if k == 0 else 'muted', 2.2 if k == 0 else 1.4) for k in range(3)]
    it += [scritta(60, 54, 'A', 'ax', 17), scritta(60, 84, 'B', 'muted', 16), scritta(60, 114, '$', 'muted', 16)]
    it += [scritta(118, 24, T(en, 'in arrivo', 'arriving'), 'muted', 14, a='start')]
    it += caselle(118, 34, 28, 'a…', 'ax', 17)
    it += [freccia(214, 40, 262, 30, 'force2', 2.4, parte='p'), freccia(214, 72, 262, 104, 'force4', 2.4, parte='e')]
    it += [riquadro(268, 8, 196, 50, 'force2', 2.2, parte='p')]
    it += [scritta(366, 30, T(en, 'α comincia con a', 'α starts with a'), 'force2', 15, parte='p')]
    it += [scritta(366, 49, 'A → α', 'force2', 15, parte='p')]
    it += [riquadro(268, 80, 196, 52, 'force4', 2.2, parte='e')]
    it += [scritta(366, 102, T(en, 'α sparisce, e dopo', 'α vanishes, and after'), 'force4', 14, parte='e')]
    it += [scritta(366, 121, T(en, 'A può venire a', 'A there can be a'), 'force4', 14, parte='e')]
    return dict(w=476, h=142, items=it)


@fig
def macchinapila(en):
    # parola con la testina, stati, pila
    it = [scritta(20, 24, T(en, 'parola', 'word'), 'muted', 14, a='start')]
    it += caselle(20, 34, 32, 'aabb', 'force2', 17, parte='l')
    it += [freccia(100, 96, 100, 72, 'force2', 2.4, parte='l')]
    it += nodo(212, 70, 'q', 'ax', 22, 18) + nodo(300, 70, 'r', 'ax', 22, 18)
    it += [freccia(236, 70, 274, 70, 'force3', 2.6, parte='r')]
    it += [scritta(256, 30, T(en, 'legge b,', 'reads b,'), 'force3', 14, parte='r')]
    it += [scritta(256, 47, T(en, 'toglie A', 'pops A'), 'force3', 14, parte='r')]
    it += [scritta(400, 24, T(en, 'pila', 'stack'), 'muted', 14)]
    it += [riquadro(374, 34, 52, 28, 'force', 2.6, parte='c'), scritta(400, 54, 'A', 'force', 17, parte='c')]
    it += [riquadro(374, 64, 52, 28, 'muted', 1.5), scritta(400, 84, 'A', 'muted', 16)]
    it += [riquadro(374, 94, 52, 28, 'muted', 1.5), scritta(400, 114, '$', 'muted', 16)]
    return dict(w=446, h=136, items=it)


@fig
def mossaturing(en):
    # lo stesso nastro prima e dopo la mossa, con la testina
    it = []
    for y, celle, testa, c, parte in ((58, '1011', 2, 'force2', 'a'), (152, '1010', 1, 'force3', 'b')):
        it += caselle(110, y, 40, celle, 'muted', 19)
        k = 3 if parte == 'a' else 3
        it += [riquadro(110 + k * 40, y, 40, 40, c, 2.8, parte=parte)]
        it += [scritta(130 + k * 40, y + 27, celle[k], c, 19, parte=parte)]
        x = 130 + (testa + 1) * 40
        it += [freccia(x, y - 26, x, y - 4, 'force', 2.6, parte='q')]
        it += [scritta(x + 8, y - 14, T(en, 'riporto', 'carry'), 'force', 15, a='start', parte='q')]
    it += [freccia(250, 114, 214, 114, 'force4', 2.6, parte='m')]
    it += [scritta(20, 84, T(en, 'prima', 'before'), 'muted', 15, a='start')]
    it += [scritta(20, 178, T(en, 'dopo', 'after'), 'muted', 15, a='start')]
    return dict(w=340, h=202, items=it)


@fig
def duenastri(en):
    # sopra i due nastri con le testine, sotto il nastro unico con i simboli segnati da un punto
    it = [scritta(20, 24, T(en, 'due nastri', 'two tapes'), 'muted', 14, a='start')]
    for y, celle, testa in ((34, '0110', 1), (92, 'bab', 2)):
        it += caselle(120, y, 32, celle, 'force2', 17, parte='t')
        x = 120 + (testa + 0.5) * 32
        it += [freccia(x, y + 52, x, y + 34, 'force', 2.4, parte='t')]
    it += [scritta(20, 172, T(en, 'uno solo', 'just one'), 'muted', 14, a='start')]
    it += caselle(120, 158, 32, '0110#bab#', 'force3', 17, parte='s')
    for k in (1, 7):
        it += [dict(t='circle', p=[120 + (k + 0.5) * 32, 163, 3], c='force', parte='s')]
    it += [freccia(124, 206, 404, 206, 'force3', 2.2, parte='s')]
    it += [scritta(264, 226, T(en, 'una passata per ogni passo', 'one pass for every step'), 'force3', 14, parte='s')]
    return dict(w=430, h=238, items=it)


@fig
def universale(en):
    # la macchina universale con tre zone: tabella di M, nastro di M, stato di M
    it = [riquadro(16, 34, 108, 96, 'ax', 2.4), scritta(70, 88, 'U', 'ax', 26)]
    righe = (
        (20, 'A 1 : 1 > A', 'force2', 'm', T(en, 'la tabella di M', 'the table of M')),
        (78, '1 1 1 + 1 1', 'force3', 'w', T(en, 'il nastro di M', 'the tape of M')),
        (136, 'A', 'force', 'q', T(en, 'lo stato di M', 'the state of M')),
    )
    for y, s, c, p, nome in righe:
        it += [riquadro(196, y, 148, 34, c, 2, parte=p), scritta(270, y + 23, s, c, 16, parte=p)]
        it += [freccia(128, 82, 190, y + 17, c, 2, parte=p)]
        it += [scritta(352, y + 23, nome, c, 14, a='start', parte=p)]
    return dict(w=478, h=186, items=it)


@fig
def regolacentodieci(en):
    # le otto terne con sotto la risposta
    it = []
    for k in range(8):
        terna, x = 7 - k, 14 + k * 57
        vale = (110 >> terna) & 1
        c, parte = ('force3', 'b') if vale else ('force4', 'a')
        for j, bit in enumerate((4, 2, 1)):
            it += [riquadro(x + j * 16, 20, 15, 15, 'force2' if terna & bit else 'muted', 1.6)]
            if terna & bit:
                it += [dict(t='circle', p=[x + j * 16 + 7.5, 27.5, 4], c='force2')]
        it += [freccia(x + 23.5, 40, x + 23.5, 56, 'muted', 1.6)]
        it += [riquadro(x + 16, 60, 15, 15, c, 2, parte=parte)]
        if vale:
            it += [dict(t='circle', p=[x + 23.5, 67.5, 4], c=c, parte=parte)]
        it += [scritta(x + 23.5, 98, str(vale), c, 17, parte=parte)]
    return dict(w=470, h=110, items=it)


@fig
def dispettoso(en):
    it = [scritta(14, 86, 'x', 'ax', 20, a='start'), freccia(32, 80, 66, 80, 'muted', 2.4)]
    it += [riquadro(56, 14, 382, 134, 'ax', 2.2, parte='d'), scritta(74, 38, 'D', 'ax', 20, parte='d')]
    it += [riquadro(72, 54, 100, 52, 'force', 2.4, parte='g'), scritta(122, 86, 'G(x, x)', 'force', 17, parte='g')]
    for y, risposta, fa, c, p in (
        (46, T(en, 'ferma', 'halts'), T(en, 'gira per sempre', 'run for ever'), 'force4', 'c'),
        (114, T(en, 'gira', 'runs'), T(en, 'si ferma', 'halt'), 'force3', 'f'),
    ):
        it += [freccia(176, 80, 282, y, c, 2.4, parte=p)]
        it += [scritta(222, y + (4 if y < 80 else 8), risposta, c, 15, parte=p)]
        it += [riquadro(288, y - 18, 138, 36, c, 2.2, parte=p), scritta(357, y + 6, fa, c, 15, parte=p)]
    return dict(w=452, h=160, items=it)


@fig
def tabellaprogrammi(en):
    # righe: programmi; colonne: testi; la diagonale e la riga contraria
    righe = ('1011', '0101', '1110', '0001')
    it = [scritta(150 + k * 52, 24, f'⟨P{"₁₂₃₄"[k]}⟩', 'muted', 16) for k in range(4)]
    for i, r in enumerate(righe):
        it += [scritta(84, 62 + i * 38, f'P{"₁₂₃₄"[i]}', 'force2', 18, parte='r')]
        for k, v in enumerate(r):
            c, altro = ('force', dict(parte='g')) if i == k else ('muted', {})
            it += [riquadro(126 + k * 52, 38 + i * 38, 48, 34, c, 2.6 if i == k else 1.2, **altro)]
            it += [scritta(150 + k * 52, 61 + i * 38, v, c if i == k else 'ax', 17, **altro)]
    it += [scritta(84, 226, 'D', 'force3', 20, parte='c')]
    for k in range(4):
        v = '10'[int(righe[k][k])]
        it += [riquadro(126 + k * 52, 202, 48, 34, 'force3', 2.4, parte='c')]
        it += [scritta(150 + k * 52, 225, v, 'force3', 17, parte='c')]
    it += [scritta(352, 62, T(en, '1: si ferma', '1: halts'), 'muted', 14, a='start')]
    it += [scritta(352, 84, T(en, '0: gira', '0: runs'), 'muted', 14, a='start')]
    return dict(w=440, h=250, items=it)


@fig
def giudiceprestato(en):
    it = [riquadro(58, 14, 338, 118, 'ax', 2.2)]
    it += [scritta(227, 126, T(en, 'giudice di A', 'judge of A'), 'ax', 15)]
    it += [scritta(16, 72, 'w', 'force2', 20, a='start', parte='w'), freccia(36, 66, 82, 66, 'force2', 2.4, parte='w')]
    it += [riquadro(88, 40, 84, 52, 'force', 2.4, parte='f'), scritta(130, 73, 'f', 'force', 22, parte='f')]
    it += [freccia(176, 66, 240, 66, 'force', 2.4, parte='f'), scritta(208, 54, 'f(w)', 'force', 16, parte='f')]
    it += [riquadro(246, 40, 130, 52, 'force3', 2.4, parte='b')]
    it += [scritta(311, 73, T(en, 'giudice di B', 'judge of B'), 'force3', 16, parte='b')]
    it += [freccia(380, 66, 430, 66, 'force3', 2.4, parte='b')]
    it += [scritta(438, 72, T(en, 'sì/no', 'yes/no'), 'force3', 16, a='start', parte='b')]
    return dict(w=500, h=144, items=it)


@fig
def calcoloaintervalli(en):
    def x(v):
        return 60 + v * 30

    it = [freccia(40, 176, 448, 176, 'muted', 1.6)]
    it += [scritta(x(k), 194, str(k), 'muted', 13) for k in range(0, 13, 2)]
    righe = (
        (34, 1, 4, 'x', 'force2', 'x'),
        (70, 6, 8, 'y', 'force', 'y'),
        (106, 7, 12, 'x + y', 'force3', 's'),
        (142, 1, 8, 'x ∪ y', 'force4', 'u'),
    )
    for y, a, b, nome, c, p in righe:
        it += [linea(x(a), y, x(b), y, c=c, w=7, parte=p)]
        it += [linea(x(v), y - 9, x(v), y + 9, c=c, w=2.4, parte=p) for v in (a, b)]
        it += [scritta(8, y + 5, nome, c, 15, a='start', parte=p)]
    it += [linea(x(4), 142, x(6), 142, c='body', w=3), scritta(x(5), 132, '?', 'force4', 15, parte='u')]
    return dict(w=460, h=204, items=it)


@fig
def verificatore(en):
    it = [riquadro(14, 18, 156, 44, 'force2', 2.2, parte='x')]
    it += [
        scritta(92, 37, '14 23 31 45', 'force2', 14, parte='x'),
        scritta(92, 54, '52 68 77 90 → 150', 'force2', 14, parte='x'),
    ]
    it += [
        riquadro(14, 98, 156, 44, 'force', 2.2, parte='c'),
        scritta(92, 126, '14, 23, 45, 68', 'force', 16, parte='c'),
    ]
    it += [scritta(92, 86, T(en, 'certificato', 'certificate'), 'force', 13, parte='c')]
    it += [freccia(174, 44, 232, 68, 'force2', 2.4, parte='x'), freccia(174, 116, 232, 92, 'force', 2.4, parte='c')]
    it += [riquadro(238, 48, 132, 64, 'ax', 2.4), scritta(304, 76, 'V', 'ax', 20)]
    it += [scritta(304, 98, T(en, 'somma e confronta', 'adds and compares'), 'muted', 12)]
    it += [freccia(374, 80, 420, 80, 'force3', 2.6, parte='s')]
    it += [scritta(430, 87, T(en, 'sì', 'yes'), 'force3', 20, a='start', parte='s')]
    return dict(w=474, h=156, items=it)


def ovale(cx, cy, rx, ry, c, w=2.2, **altro):
    """Il contorno di un ovale."""
    punti = [[cx + rx * math.cos(k * math.pi / 36), cy + ry * math.sin(k * math.pi / 36)] for k in range(72)]
    return dict(t='poly', pts=[[round(x, 1), round(y, 1)] for x, y in punti], close=True, c=c, w=w, **altro)


@fig
def geografianp(en):
    it = [ovale(226, 118, 208, 104, 'force2', parte='n'), scritta(226, 42, 'NP', 'force2', 20, parte='n')]
    it += [ovale(110, 130, 72, 52, 'force3', parte='p'), scritta(110, 122, 'P', 'force3', 20, parte='p')]
    it += [scritta(110, 146, T(en, 'ordinare, cammini', 'sorting, paths'), 'force3', 12, parte='p')]
    it += [ovale(332, 130, 84, 52, 'force4', parte='c')]
    it += [scritta(332, 116, T(en, 'NP-completi', 'NP-complete'), 'force4', 16, parte='c')]
    it += [scritta(332, 138, T(en, 'copertura, cricca,', 'cover, clique,'), 'force4', 12, parte='c')]
    it += [scritta(332, 154, T(en, 'giri, formule', 'tours, formulas'), 'force4', 12, parte='c')]
    it += [scritta(222, 194, 'A', 'ax', 17), dict(t='circle', p=[222, 170, 4], c='ax')]
    it += [freccia(228, 164, 256, 150, 'ax', 2)]
    return dict(w=452, h=236, items=it)


@fig
def tabellone(en):
    # la storia di un calcolo: una riga per istante, lo stato scritto nella casella della testina
    righe = (
        ('A1', '0', '1', '_'),
        ('1', 'A0', '1', '_'),
        ('1', '0', 'A1', '_'),
        ('1', '0', '1', 'A_'),
        ('1', '0', '1', T(en, 'sì', 'yes')),
    )
    it = []
    for k, riga in enumerate(righe):
        y = 14 + 36 * k
        colore, parte = ('force', 'i') if k == 0 else ('ax', None)
        it += [scritta(34, y + 23, f't = {k}', 'muted', 14)]
        it += caselle(74, y, 36, riga, colore, 15, **(dict(parte=parte) if parte else {}))
    it += [riquadro(74, 50, 108, 72, 'force2', 3.4, parte='f'), riquadro(182, 158, 36, 36, 'force3', 3.4, parte='s')]
    it += [
        scritta(
            236,
            38,
            T(en, "l'ingresso e il certificato", 'the input and the certificate'),
            'force',
            14,
            a='start',
            parte='i',
        )
    ]
    it += [scritta(236, 82, T(en, 'una finestra 2 × 3:', 'a 2 × 3 window:'), 'force2', 14, a='start', parte='f')]
    it += [scritta(236, 102, T(en, 'un passo permesso', 'an allowed step'), 'force2', 14, a='start', parte='f')]
    it += [scritta(236, 182, T(en, 'lo stato che accetta', 'the accepting state'), 'force3', 14, a='start', parte='s')]
    return dict(w=440, h=206, items=it)


@fig
def ramidicopertura(en):
    # l'albero delle prove: a ogni bivio si prende un capo dell'arco scoperto
    it = []
    livelli = [[(226, 34)], [(122, 92), (330, 92)], [(68, 150), (176, 150), (276, 150), (384, 150)]]
    for su, giu in zip(livelli, livelli[1:]):
        for k, p in enumerate(giu):
            it += [linea(*fra(*su[k // 2], *p, 14), c='force2', w=2.4, parte='r')]
    for k, (x, y) in enumerate([p for riga in livelli for p in riga]):
        colore = 'force' if k in (0, 1, 2) else 'force3' if k == 4 else 'muted'
        it += [dict(t='circle', p=[x, y, 9], c=colore, fill=colore, parte='m')]
    for (x, y, a), s in zip([(158, 58, 'end'), (296, 58, 'start')], ('a', 'b')):
        it += [scritta(x, y, T(en, f'prendo {s}', f'take {s}'), 'force2', 15, a=a, parte='r')]
    for x, s, a in ((82, 'c', 'end'), (164, 'd', 'start'), (290, 'c', 'end'), (374, 'd', 'start')):
        it += [scritta(x, 122, s, 'force2', 15, a=a, parte='r')]
    it += [scritta(226, 18, T(en, 'arco ab scoperto', 'edge ab uncovered'), 'force', 14, parte='m')]
    it += [scritta(176, 178, T(en, 'tutti coperti', 'all covered'), 'force3', 14)]
    it += [freccia(430, 34, 430, 150, 'force4', 2.4, parte='k'), scritta(446, 98, 'k', 'force4', 18, parte='k')]
    return dict(w=464, h=190, items=it)


@fig
def lavagna(en):
    # una memoria di sei caselle con la testina e lo stato: i tre numeri che contano le situazioni
    it = caselle(120, 60, 44, '011010', 'force2', 22, parte='c')
    it += [
        freccia(274, 146, 274, 108, 'force', 2.8, parte='p'),
        scritta(286, 142, T(en, 'testina', 'head'), 'force', 14, a='start', parte='p'),
    ]
    it += [freccia(120, 44, 384, 44, 'force2', 2), freccia(384, 44, 120, 44, 'force2', 2)]
    it += [scritta(252, 32, T(en, 's caselle', 's cells'), 'force2', 15, parte='c')]
    it += [riquadro(20, 58, 68, 48, 'force3', 2.4, parte='q'), scritta(54, 90, 'q', 'force3', 22, parte='q')]
    it += [scritta(54, 126, T(en, 'stato', 'state'), 'force3', 14, parte='q')]
    return dict(w=400, h=156, items=it)


@fig
def maggioranza(en):
    # la legge binomiale con 21 prove che sbagliano una volta su tre: a destra gli errori sono la maggioranza
    k, p, x0, basso, passo = 21, 1 / 3, 26, 150, 19
    it = [linea(x0 - 6, basso, x0 + passo * (k + 1), basso, c='ax', w=1.8)]
    for j in range(k + 1):
        alta = math.comb(k, j) * p**j * (1 - p) ** (k - j) * 640
        colore, parte = ('force4', 'e') if 2 * j > k else ('force2', 'p')
        x = x0 + passo * j
        it += [
            dict(
                t='poly',
                pts=[
                    [x, basso],
                    [x, round(basso - max(alta, 0.6), 1)],
                    [x + 14, round(basso - max(alta, 0.6), 1)],
                    [x + 14, basso],
                ],
                close=True,
                c=colore,
                fill=colore,
                w=1,
                parte=parte,
            )
        ]
        if j % 3 == 0:
            it += [scritta(x + 7, basso + 18, str(j), 'muted', 12)]
    it += [linea(x0 + passo * 11 - 3, 30, x0 + passo * 11 - 3, basso + 4, c='force', w=2.2, dash=[5, 4], parte='k')]
    it += [
        scritta(
            x0 + passo * 11 + 6,
            42,
            T(en, 'da 11 errori in su', 'from 11 errors up'),
            'force4',
            14,
            a='start',
            parte='e',
        )
    ]
    it += [
        scritta(
            x0 + passo * 11 + 6,
            62,
            T(en, 'la maggioranza sbaglia', 'the majority is wrong'),
            'force4',
            14,
            a='start',
            parte='e',
        )
    ]
    it += [scritta(238, basso + 38, T(en, 'errori su 21 prove', 'errors out of 21 trials'), 'muted', 13)]
    return dict(w=460, h=196, items=it)


@fig
def mezzastrada(en):
    # il cammino da a a b, diviso a metà a ogni livello, e la colonna di ciò che si ricorda
    it = []
    for livello, (punti, colore) in enumerate(
        ((('a', 'm', 'b'), 'force'), (('a', 'm′', 'm'), 'force2'), (('a', 'm″', 'm′'), 'force3'))
    ):
        y, larga = 32 + 56 * livello, (256, 166, 112)[livello]
        xs = [24 + larga * t for t in (0, 0.5, 1)]
        it += [
            linea(xs[0] + 14, y, xs[1] - 16, y, c=colore, w=2.6, parte='r'),
            linea(xs[1] + 16, y, xs[2] - 14, y, c='muted', w=2.2, dash=[5, 5]),
        ]
        for x, s in zip(xs, punti):
            suo = dict(parte='m') if s.startswith('m') and x == xs[1] else {}
            it += [scritta(x, y + 6, s, colore if suo else 'ax', 19, **suo)]
    it += [riquadro(316, 12, 118, 152, 'ax', 2)]
    it += [scritta(375, 184, T(en, 'da ricordare', 'to remember'), 'muted', 14)]
    for k, (s, c) in enumerate((('a, b, m', 'force'), ('a, m, m′', 'force2'), ('a, m′, m″', 'force3'))):
        it += [scritta(375, 38 + 56 * k, s, c, 17, parte='m')]
        if k:
            it += [linea(316, 12 + 50.7 * k, 434, 12 + 50.7 * k, c='muted', w=1.4)]
    return dict(w=446, h=196, items=it)


@fig
def sedicicammini(en):
    # i pesi degli otto cammini verso 0 e degli otto verso 1: frecce in su e in giù, a destra la somma
    it = []
    for k, (piu, meno) in enumerate(((6, 2), (4, 4))):
        y = 58 + 92 * k
        it += [scritta(22, y + 7, str(k), 'ax', 22), linea(44, y, 312, y, c='muted', w=1.2)]
        for j in range(piu + meno):
            su, x = j < piu, 62 + 32 * j
            it += [
                freccia(x, y, x, y - 30 if su else y + 30, 'force2' if su else 'force4', 3, parte='p' if su else 'm')
            ]
        it += [scritta(338, y + 7, '=', 'muted', 20)]
        if piu > meno:
            it += [linea(362, y, 426, y, c='muted', w=1.2), freccia(394, y, 394, y - 46, 'force3', 5)]
        else:
            it += [scritta(394, y + 8, '0', 'force3', 24)]
    return dict(w=442, h=196, items=it)


@fig
def betapasso(en):
    # il termine (λx. x x) A come albero, e il risultato: ogni foglia x diventa una copia di A
    corpo = ('·', [('x', [], 'force', 'x'), ('x', [], 'force', 'x')])
    prima = ('·', [('λx', [corpo], 'force', 'x'), ('A', [], 'force2', 'a')])
    dopo = ('·', [('A', [], 'force2', 'a'), ('A', [], 'force2', 'a')])
    it = albero(prima, 116, 26, 190, passo=48, r=15)
    it += [freccia(222, 74, 276, 74, 'muted', 2.6)]
    it += albero(dopo, 356, 50, 110, passo=52, r=15)
    return dict(w=430, h=192, items=it)


@fig
def legami(en):
    # sopra il termine con i nomi e gli archi verso le lambda, sotto lo stesso termine con i numeri
    it, y = [], 96
    for x, s, c, parte in (
        (52, 'λx.', 'force', 'x'),
        (122, 'λy.', 'force2', 'y'),
        (212, 'y', 'force2', 'y'),
        (272, 'x', 'force', 'x'),
        (332, 'z', 'force4', 'l'),
    ):
        it += [scritta(x, y, s, c, 26, parte=parte)]
    for x0, x1, alto, c, parte in ((212, 122, 34, 'force2', 'y'), (272, 52, 64, 'force', 'x')):
        arco = [
            ((x0 + x1) / 2 + (x0 - x1) / 2 * math.cos(a), y - 24 - alto * math.sin(a))
            for a in (k * math.pi / 24 for k in range(23))
        ]
        it += [dict(t='poly', pts=[[round(a, 1), round(b, 1)] for a, b in arco], c=c, w=2.4, parte=parte)]
        it += [freccia(*[round(v, 1) for v in arco[-1]], x1, y - 20, c, 2.4, parte=parte)]
    it += [scritta(332, 52, T(en, 'libera', 'free'), 'force4', 14, parte='l')]
    for x, s, c, parte in (
        (52, 'λ', 'force', 'x'),
        (122, 'λ', 'force2', 'y'),
        (212, '1', 'force2', 'y'),
        (272, '2', 'force', 'x'),
        (332, 'z', 'force4', 'l'),
    ):
        it += [scritta(x, 150, s, c, 26, parte=parte)]
    it += [linea(20, 116, 364, 116, c='muted', w=1.2)]
    return dict(w=384, h=168, items=it)


@fig
def scatoletipate(en):
    # sopra due scatole che si incastrano, sotto le stesse in ordine inverso
    pari, succ = T(en, 'è pari?', 'is it even?'), T(en, 'più uno', 'plus one')
    it = []
    for y, prima, dopo, va in (
        (20, (succ, 'Num', 'Num'), (pari, 'Num', 'Bool'), True),
        (108, (pari, 'Num', 'Bool'), (succ, 'Num', 'Num'), False),
    ):
        for x, (nome, da, a) in ((56, prima), (258, dopo)):
            it += [riquadro(x, y, 112, 46, 'ax', 2.2), scritta(x + 56, y + 29, nome, 'ax', 16)]
        it += [freccia(6, y + 23, 54, y + 23, 'muted', 2.2), scritta(28, y + 15, prima[1], 'muted', 13)]
        meta = 'force3' if va else 'force4'
        suo = dict(parte='a') if va else {}
        it += [
            linea(170, y + 23, 208, y + 23, c=meta, w=2.6, **suo),
            freccia(218, y + 23, 256, y + 23, meta, 2.6, **suo),
        ]
        it += [scritta(188, y + 15, prima[2], meta, 13, **suo), scritta(236, y + 15, dopo[1], meta, 13, **suo)]
        it += [scritta(213, y + 52, '=' if va else '≠', meta, 20, **suo)]
        fine = dict(parte='b') if va else {}
        it += [freccia(372, y + 23, 424, y + 23, 'force2' if va else 'muted', 2.2, **fine)]
        it += [scritta(396, y + 15, dopo[2], 'force2' if va else 'muted', 13, **fine)]
    return dict(w=432, h=176, items=it)


@fig
def risalita(en):
    # a sinistra il programma, a destra le tre condizioni, con le frecce che salgono dal fondo
    it = []
    for y, s, c, parte in (
        (30, '2(x + 1) > 6', 'force3', 'i'),
        (98, '2x > 6', 'force2', 'm'),
        (166, 'y > 6', 'force', 'f'),
    ):
        it += [riquadro(214, y - 18, 150, 34, c, 2.2, parte=parte), scritta(289, y + 5, s, c, 18, parte=parte)]
    for y, riga in ((64, 'x = x + 1'), (132, 'y = 2 * x')):
        it += [riquadro(20, y - 17, 140, 34, 'ax', 2), scritta(90, y + 6, riga, 'ax', 17)]
        it += [freccia(382, y + 28, 382, y - 26, 'muted', 2.6)]
    it += [scritta(402, 136, T(en, 'y diventa 2x', 'y becomes 2x'), 'force2', 13, a='start', parte='m')]
    it += [scritta(402, 68, T(en, 'x diventa x + 1', 'x becomes x + 1'), 'force3', 13, a='start', parte='i')]
    return dict(w=510, h=192, items=it)
