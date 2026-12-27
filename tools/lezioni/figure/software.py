"""Le figure dell'ingegneria del software: oggetti e funzioni, più fili, compilatori, prove e versioni (3.12.0)."""

from .algoritmi import fra, nodo
from .base import T, fig
from .discreta import riquadro, scritta
from .sistemi import freccia, linea


def cartella(x, y, w, h, s, c='ax', size=16, spesso=2.0, **altro):
    """Un riquadro con la sua scritta al centro."""
    return [riquadro(x, y, w, h, c, spesso, **altro), scritta(x + w / 2, y + h / 2 + size * 0.35, s, c, size, **altro)]


@fig
def guscio(en):
    # il costruttore da sinistra, il vetro con i metodi sul bordo, i campi dentro
    tratti = ((372, 36, 372, 16), (372, 16, 128, 16), (128, 16, 128, 174), (128, 174, 372, 174), (372, 174, 372, 158))
    it = [linea(*t, c='force2', w=3) for t in (*tratti, (372, 68, 372, 126))]
    it += cartella(192, 66, 116, 58, '', 'force', parte='c')
    it += [scritta(250, 90, T(en, 'copie 3', 'copies 3'), 'force', 16, parte='c')]
    it += [scritta(250, 112, T(en, 'prestiti 1', 'loans 1'), 'force', 16, parte='c')]
    it += [freccia(18, 95, 122, 95, 'force3', 3, parte='a')]
    it += [scritta(66, 84, T(en, 'costruisci', 'build'), 'force3', 15, parte='a')]
    for y, nome in ((36, T(en, 'presta', 'lend')), (126, T(en, 'rientra', 'give back'))):
        it += cartella(328, y, 88, 32, nome, 'force2', 15, parte='b')
        it += [freccia(476, y + 16, 422, y + 16, 'force2', 2.6, parte='b')]
        it += [freccia(324, y + 16, 312, 82 if y < 80 else 108, 'force2', 2.4, parte='b')]
    return dict(w=486, h=190, items=it)


@fig
def cercametodo(en):
    # un oggetto in basso, tre classi una sopra l'altra: si sale finché il metodo si trova
    it = nodo(56, 172, 'q', 'force', 20, 18, parte='o')
    classi = (
        (150, T(en, 'Quadrato', 'Square'), T(en, 'senza area', 'no area'), 'muted', None),
        (84, T(en, 'Rettangolo', 'Rectangle'), 'area', 'force3', 't'),
        (18, T(en, 'Figura', 'Shape'), 'area', 'muted', None),
    )
    for y, nome, dentro, c, p in classi:
        altro = dict(parte=p) if p else {}
        it += [riquadro(140, y, 226, 46, c, 2.8 if p else 1.8, **altro)]
        it += [scritta(152, y + 29, nome, c if p else 'ax', 17, a='start', **altro)]
        it += [scritta(354, y + 29, dentro, c, 16, a='end', **altro)]
    it += [freccia(80, 172, 134, 172, 'force', 2.6, parte='o')]
    it += [freccia(253, 148, 253, 134, 'force3', 2.6, parte='t')]
    it += [freccia(253, 82, 253, 68, 'muted', 1.6)]
    return dict(w=386, h=208, items=it)


@fig
def dueordini(en):
    # la stessa griglia di elementi e stadi percorsa per righe e per colonne
    it = []
    for x0, c, p, nome in (
        (20, 'force2', 's', T(en, 'tutta la fila', 'the whole row')),
        (258, 'force3', 'u', T(en, 'uno per volta', 'one at a time')),
    ):
        it += [scritta(x0 + 100, 20, nome, c, 16, parte=p)]
        for r in range(3):
            for k in range(5):
                it += [riquadro(x0 + k * 40, 34 + r * 40, 36, 30, 'muted', 1.4)]
        for q in range(3):
            if p == 's':
                it += [freccia(x0 + 8, 49 + q * 40, x0 + 190, 49 + q * 40, c, 2.8, parte=p)]
            else:
                it += [freccia(x0 + 18 + q * 40, 40, x0 + 18 + q * 40, 142, c, 2.8, parte=p)]
    return dict(w=478, h=164, items=it)


@fig
def tabellacresce(en):
    # tipi per riga, operazioni per colonna: una riga nuova e una colonna nuova
    tipi = T(en, ('cerchio', 'quadrato', 'rombo'), ('circle', 'square', 'rhombus'))
    ops = T(en, ('area', 'disegna', 'salva'), ('area', 'draw', 'save'))
    it = [scritta(148 + k * 84, 26, o, 'ax', 16) for k, o in enumerate(ops)]
    for r, t in enumerate(tipi):
        it += [scritta(96, 60 + r * 38, t, 'ax', 16, a='end')]
        it += [riquadro(110 + k * 84, 40 + r * 38, 78, 32, 'muted', 1.4) for k in range(3)]
    it += [scritta(96, 174, T(en, 'nuovo', 'new'), 'force', 16, a='end', parte='t')]
    it += [riquadro(110 + k * 84, 154, 78, 32, 'force', 2.6, parte='t') for k in range(3)]
    it += [scritta(400, 26, T(en, 'nuova', 'new'), 'force2', 16, parte='o')]
    it += [riquadro(362, 40 + r * 38, 78, 32, 'force2', 2.6, parte='o') for r in range(3)]
    return dict(w=456, h=198, items=it)


@fig
def intreccio(en):
    # due fili che leggono e scrivono la stessa casella; in mezzo il valore che si vede
    it = [scritta(16, 45, T(en, 'filo 1', 'thread 1'), 'force2', 16, a='start', parte='a')]
    it += [scritta(16, 179, T(en, 'filo 2', 'thread 2'), 'force4', 16, a='start', parte='b')]
    it += [riquadro(96, 92, 364, 36, 'force', 2.2, parte='x'), scritta(84, 116, 'x', 'force', 19, a='end', parte='x')]
    for x, v in ((116, '17'), (300, '17'), (356, '18'), (432, '18')):
        it += [scritta(x, 116, v, 'force', 17, parte='x')]
    for y, passi, c, p, su in (
        (22, ((146, T(en, 'legge 17', 'reads 17')), (326, T(en, 'scrive 18', 'writes 18'))), 'force2', 'a', True),
        (156, ((212, T(en, 'legge 17', 'reads 17')), (396, T(en, 'scrive 18', 'writes 18'))), 'force4', 'b', False),
    ):
        for k, (x, s) in enumerate(passi):
            it += cartella(x - 46, y, 92, 34, s, c, 15, parte=p)
            fuori, dentro = (56, 90) if su else (156, 130)
            it += [
                freccia(x, dentro, x, fuori, c, 2.4, parte=p)
                if k == 0
                else freccia(x, fuori, x, dentro, c, 2.4, parte=p)
            ]
    return dict(w=474, h=202, items=it)


@fig
def mappaattese(en):
    # la griglia di due fili con due serrature in ordine opposto: zona vietata e casella senza uscita
    it, lato, x0, y0 = [], 40, 92, 14
    vietate = {(2, 1), (1, 2), (2, 2), (3, 2), (2, 3)}
    for i in range(5):
        for j in range(5):
            x, y = x0 + i * lato, y0 + (4 - j) * lato
            if (i, j) in vietate:
                it += [riquadro(x, y, 37, 37, 'force4', 2.6, parte='v')]
                it += [linea(x + 9, y + 9, x + 28, y + 28, c='force4', w=2.2, parte='v')]
                it += [linea(x + 28, y + 9, x + 9, y + 28, c='force4', w=2.2, parte='v')]
            elif (i, j) == (1, 1):
                it += [riquadro(x, y, 37, 37, 'force', 3, parte='s')]
            else:
                it += [riquadro(x, y, 37, 37, 'muted', 1.3)]
    centro = lambda i, j: (x0 + i * lato + 18.5, y0 + (4 - j) * lato + 18.5)
    strada = [(0, 0), (1, 0), (2, 0), (3, 0), (4, 0), (4, 1), (4, 2), (4, 3), (4, 4)]
    for a, b in zip(strada[:-1], strada[1:], strict=True):
        ultimo = b == (4, 4)
        it += [(freccia if ultimo else linea)(*centro(*a), *centro(*b), c='force3', w=2.8, parte='b')]
    it += [freccia(*centro(0, 1), centro(0, 1)[0] + 28, centro(0, 1)[1], 'force', 2.4, parte='s')]
    it += [scritta(x0 + 100, 234, T(en, 'filo 1 →', 'thread 1 →'), 'ax', 16)]
    it += [scritta(84, 118, T(en, 'filo 2 ↑', 'thread 2 ↑'), 'ax', 16, a='end')]
    voci = (
        (44, 'force4', 'v', T(en, 'vietata', 'forbidden')),
        (110, 'force', 's', T(en, 'senza uscita', 'no way out')),
        (176, 'force3', 'b', T(en, 'arriva', 'arrives')),
    )
    for y, c, p, s in voci:
        it += [scritta(312, y, s, c, 16, a='start', parte=p)]
    return dict(w=424, h=246, items=it)


@fig
def unfilomolteattese(en):
    # un filo solo: tre richieste che aspettano fuori, il lavoro vero in tratti brevi
    it = [scritta(16, 178, T(en, 'il filo', 'the thread'), 'force', 16, a='start', parte='f')]
    it += [linea(104, 190, 452, 190, c='muted', w=1.4)]
    x = lambda t: 108 + t * 52
    pronti = ((0, 2.2, 'force2', 'A'), (0.35, 5.2, 'force3', 'B'), (0.7, 3.4, 'force4', 'C'))
    for k, (da, a, c, nome) in enumerate(pronti):
        y = 30 + k * 40
        it += [scritta(84, y + 6, nome, c, 18, parte='w')]
        it += [linea(x(da), y, x(a), y, c=c, w=3, dash='6 5', parte='w')]
        it += [riquadro(x(da), 160, 16, 28, c, 2.4, parte='f'), riquadro(x(a), 160, 30, 28, c, 2.4, parte='f')]
        it += [freccia(x(a) + 15, y + 6, x(a) + 15, 156, c, 1.8, parte='f')]
    it += [scritta(446, 212, T(en, 'tempo', 'time'), 'muted', 14, a='end')]
    return dict(w=462, h=220, items=it)


@fig
def quotainfila(en):
    # la stessa quota in fila con una, quattro, infinite mani
    it = []
    for k, (p, s) in enumerate(((1, '1'), (4, '4'), (None, '∞'))):
        y = 20 + k * 56
        it += [scritta(58, y + 24, f'p = {s}', 'ax', 17, a='end')]
        it += cartella(74, y, 74, 36, 's', 'force4', 18, 2.6, parte='s')
        if p:
            largo = 300 / p
            it += cartella(150, y, round(largo), 36, '1 − s' if p == 1 else '(1 − s)/4', 'force2', 16, 2.4, parte='p')
        else:
            it += [linea(151, y - 2, 151, y + 38, c='force2', w=3, parte='p')]
    return dict(w=462, h=182, items=it)


@fig
def clessidra(en):
    # a sinistra ogni linguaggio verso ogni macchina, a destra tutti attraverso una lingua di mezzo
    it = []
    alti, bassi = [30, 78, 126, 174], [46, 102, 158]
    for x0, mezzo in ((16, False), (258, True)):
        for y in alti:
            if mezzo:
                it += [linea(x0 + 14, y, x0 + 86, 102, c='force2', w=1.8, parte='m')]
            else:
                it += [linea(x0 + 14, y, x0 + 176, z, c='muted', w=1.3) for z in bassi]
            it += [dict(t='circle', p=[x0 + 8, y, 7], c='force2', parte='m')]
        for z in bassi:
            if mezzo:
                it += [linea(x0 + 118, 102, x0 + 176, z, c='force3', w=1.8, parte='n')]
            it += [dict(t='circle', p=[x0 + 184, z, 7], c='force3', parte='n')]
        if mezzo:
            it += [riquadro(x0 + 84, 80, 36, 44, 'force', 2.6)]
    it += [scritta(16, 206, T(en, 'linguaggi', 'languages'), 'force2', 15, a='start', parte='m')]
    it += [scritta(208, 206, T(en, 'macchine', 'machines'), 'force3', 15, a='end', parte='n')]
    return dict(w=458, h=216, items=it)


@fig
def alberoinpila(en):
    # l'albero di (a + b) * c e le istruzioni nell'ordine della visita, con i figli prima del padre
    it = [linea(*fra2(110, 34, 66, 96), c='muted', w=1.8), linea(*fra2(110, 34, 160, 96), c='muted', w=1.8)]
    it += [linea(*fra2(66, 96, 36, 158), c='muted', w=1.8), linea(*fra2(66, 96, 98, 158), c='muted', w=1.8)]
    it += nodo(110, 34, '×', 'force', 19, 18, parte='o') + nodo(66, 96, '+', 'force2', 19, 18, parte='a')
    it += nodo(36, 158, 'a', 'force2', 17, 17, parte='a') + nodo(98, 158, 'b', 'force2', 17, 17, parte='a')
    it += nodo(160, 96, 'c', 'force3', 17, 17, parte='b')
    righe = (
        (T(en, 'leggi a', 'load a'), 'force2', 'a'),
        (T(en, 'leggi b', 'load b'), 'force2', 'a'),
        (T(en, 'fai +', 'do +'), 'force2', 'a'),
        (T(en, 'leggi c', 'load c'), 'force3', 'b'),
        (T(en, 'fai ×', 'do ×'), 'force', 'o'),
    )
    for k, (s, c, p) in enumerate(righe):
        it += cartella(238, 12 + k * 34, 118, 29, s, c, 16, parte=p)
    it += [freccia(188, 96, 230, 96, 'muted', 2.4)]
    for k, (celle, c) in enumerate(
        (('a', 'force2'), ('ab', 'force2'), ('s', 'force2'), ('sc', 'force3'), ('r', 'force'))
    ):
        for j, s in enumerate(celle):
            it += cartella(376 + j * 32, 12 + k * 34, 29, 29, s, c, 15, 1.6)
    return dict(w=446, h=186, items=it)


def fra2(x1, y1, x2, y2):
    """Un tratto fra due nodi dell'albero, fermo sul bordo dei cerchi."""
    return fra(x1, y1, x2, y2, 20)


@fig
def vitenomi(en):
    # quattro righe di codice e, accanto, quando ogni nome serve ancora
    righe = ('a = x + 1', 'b = a * x', 'c = a − 3', 'y = b + 2')
    it = [scritta(18, 52 + k * 36, r, 'force4' if k == 2 else 'ax', 17, a='start') for k, r in enumerate(righe)]
    it[2]['parte'] = 'm'
    vite = (
        ('x', 28, 78, 'force2', 'v'),
        ('a', 52, 114, 'force2', 'v'),
        ('b', 88, 150, 'force2', 'v'),
        ('y', 160, 186, 'force2', 'v'),
    )
    for k, (s, da, a, c, p) in enumerate(vite):
        x = 176 + k * 52
        it += [scritta(x, 18, s, c, 17, parte=p), linea(x, da, x, a, c=c, w=9, parte=p)]
    it += [scritta(384, 18, 'c', 'force4', 17, parte='m')]
    it += [
        linea(376, 118, 392, 134, c='force4', w=2.4, parte='m'),
        linea(392, 118, 376, 134, c='force4', w=2.4, parte='m'),
    ]
    return dict(w=412, h=196, items=it)


@fig
def intervallicolori(en):
    # cinque vite come intervalli su tre file: ogni fila è un registro
    vite = (
        (0, 0, 3.4, 'a'),
        (1, 1, 5.2, 'b'),
        (2, 2, 4.4, 'c'),
        (0, 3.6, 7.2, 'd'),
        (2, 4.6, 8, 'e'),
        (1, 5.4, 7.6, 'f'),
    )
    colori = ('force2', 'force', 'force3')
    x = lambda t: 92 + t * 42
    it = []
    for r in range(3):
        it += [scritta(80, 48 + r * 44, f'r{r + 1}', colori[r], 17, a='end')]
        it += [linea(92, 62 + r * 44, 432, 62 + r * 44, c='muted', w=1)]
    for r, da, a, s in vite:
        it += cartella(round(x(da)), 26 + r * 44, round(x(a) - x(da)), 32, s, colori[r], 17, 2.4)
    t = x(2.5)
    it += [linea(t, 12, t, 158, c='force4', w=2.4, dash='6 5', parte='m')]
    it += [
        scritta(t + 6, 172, T(en, 'qui ne servono tre', 'three are needed here'), 'force4', 15, a='start', parte='m')
    ]
    return dict(w=446, h=182, items=it)


@fig
def confini(en):
    # la retta delle età divisa in tre zone, con le sentinelle ai due confini
    x = lambda t: 30 + t * 4.7
    it = [linea(24, 84, 452, 84, c='muted', w=1.6)]
    for da, a, s, c in (
        (0, 6, T(en, 'gratis', 'free'), 'force3'),
        (6, 65, T(en, 'intero, 10', 'full, 10'), 'ax'),
        (65, 89, T(en, 'ridotto, 7', 'reduced, 7'), 'force2'),
    ):
        it += [riquadro(x(da) + 1, 58, x(a) - x(da) - 2, 26, c, 2, parte='z')]
        it += [scritta((x(da) + x(a)) / 2 + (14 if da == 0 else 0), 46, s, c, 15, parte='z')]
    for t, dx in ((5, -7), (6, 9), (64, -7), (65, 9)):
        it += [freccia(x(t) + dx * 0.4, 122, x(t) + dx * 0.4, 90, 'force', 2.4, parte='c')]
        it += [scritta(x(t) + dx * 1.3, 140, str(t), 'force', 16, parte='c')]
    it += [scritta(446, 104, T(en, 'età', 'age'), 'muted', 14, a='end')]
    return dict(w=466, h=152, items=it)


@fig
def restringere(en):
    # un caso lungo che fallisce, i tentativi, il caso minimo
    it = []
    righe = (
        ((-18, -5, 11, 2, -20, 6, -10), 'force4', None),
        ((-18, -5, 11, 2), 'force4', 't'),
        ((-18, -5), 'force3', 'p'),
        ((11, 2), 'force4', 't'),
        ((1, 0), 'force4', 'm'),
    )
    note = (
        T(en, 'fallisce', 'fails'),
        T(en, 'fallisce', 'fails'),
        T(en, 'va bene', 'is fine'),
        T(en, 'fallisce', 'fails'),
        T(en, 'il più piccolo', 'the smallest'),
    )
    for k, ((v, c, p), nota) in enumerate(zip(righe, note, strict=True)):
        altro = dict(parte=p) if p else {}
        y = 10 + k * 40
        for j, n in enumerate(v):
            it += cartella(12 + j * 44, y, 41, 30, str(n).replace('-', '−'), c, 15, 2.6 if p == 'm' else 1.8, **altro)
        it += [scritta(330, y + 21, nota, c, 15, a='start', **altro)]
    return dict(w=444, h=210, items=it)


@fig
def storiaunione(en):
    # una storia che si divide e si riunisce, con l'antenato comune e la versione unita
    posti = {'A': (40, 92), 'B': (120, 92), 'C': (204, 40), 'D': (288, 40), 'E': (246, 144), 'U': (384, 92)}
    archi = (('B', 'A'), ('C', 'B'), ('D', 'C'), ('E', 'B'), ('U', 'D'), ('U', 'E'))
    colori = {
        'B': ('force', 'o'),
        'D': ('force2', 'a'),
        'C': ('force2', 'a'),
        'E': ('force4', 'b'),
        'U': ('force3', 'u'),
    }
    it = []
    for da, a in archi:
        c, p = colori[da] if da != 'B' else ('muted', None)
        altro = dict(parte=p) if p else {}
        it += [freccia(*fra(*posti[da], *posti[a], 21), c, 2.2, **altro)]
    for n, (x, y) in posti.items():
        c, p = colori.get(n, ('ax', None))
        it += nodo(x, y, n, c, 18, 17, **(dict(parte=p) if p else {}))
    it += [scritta(120, 132, T(en, 'base', 'base'), 'force', 15, parte='o')]
    it += [scritta(384, 132, T(en, 'unione', 'merge'), 'force3', 15, parte='u')]
    return dict(w=430, h=176, items=it)


@fig
def pianiecicli(en):
    # a sinistra tre piani senza cicli, a destra una freccia che risale e chiude il giro
    it = []
    for x0, ciclo in ((0, False), (232, True)):
        posti = {'S': (x0 + 104, 34), 'O': (x0 + 54, 100), 'C': (x0 + 154, 100), 'A': (x0 + 104, 166)}
        archi = [('S', 'O'), ('S', 'C'), ('O', 'A'), ('C', 'A')]
        c, p = ('force4', 'g') if ciclo else ('force3', 'p')
        it += [freccia(*fra(*posti[da], *posti[a], 21), c, 2.4, parte=p) for da, a in archi]
        if ciclo:
            it += [freccia(x0 + 104, 145, x0 + 104, 57, c, 3.4, parte=p)]
        for n, (x, y) in posti.items():
            it += nodo(x, y, n, c, 18, 17, parte=p)
    it += [scritta(104, 212, T(en, 'tre piani', 'three layers'), 'force3', 16, parte='p')]
    it += [scritta(336, 212, T(en, 'un giro', 'a loop'), 'force4', 16, parte='g')]
    return dict(w=440, h=224, items=it)
