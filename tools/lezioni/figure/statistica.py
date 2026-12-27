"""Le figure della statistica: riassunti, stime, intervalli, verifiche, modelli, gruppi, serie (3.13.0)."""

import math
import random

from .base import Piano, T, fig


def campana(m=0.0, s=1.0):
    """La densità normale."""
    return lambda x: math.exp(-(((x - m) / s) ** 2) / 2) / (s * math.sqrt(2 * math.pi))


def riempi(p, f, a, b, c, passi=40, **altro):
    """L'area sotto una curva fra a e b."""
    punti = [p.p(a + (b - a) * k / passi, f(a + (b - a) * k / passi)) for k in range(passi + 1)]
    return dict(t='poly', pts=[p.p(a, 0), *punti, p.p(b, 0)], close=True, fill=True, c=c, **altro)


def scritta(x, y, s, c='ax', size=15, **altro):
    return dict(t='text', p=[x, y], s=s, size=size, c=c, **altro)


def tacche(p, valori, scrivi=str, dy=20):
    """I segni di un asse orizzontale con i loro numeri."""
    it = []
    for v in valori:
        it.append(dict(t='line', p=[p.X(v), p.Y(0) - 4, p.X(v), p.Y(0) + 4], c='muted', w=1.4))
        it.append(scritta(p.X(v), p.Y(0) + dy, scrivi(v), 'muted', 13.5))
    return it


def scatola(p, y, h, cinque, c='force', **altro):
    """Una scatola con i baffi attorno all'altezza `y`, in pixel."""
    a, q1, q2, q3, b = (p.X(v) for v in cinque)
    return [
        dict(t='line', p=[a, y, q1, y], c=c, w=2, **altro),
        dict(t='line', p=[q3, y, b, y], c=c, w=2, **altro),
        dict(t='rect', vuoto=True, p=[q1, y - h / 2, q3 - q1, h], c=c, **altro),
        dict(t='line', p=[q2, y - h / 2, q2, y + h / 2], c=c, w=4, **altro),
    ]


@fig
def bilancia(en):
    # dieci attese su un'asta: il perno sotto la media, la linea della mediana
    p = Piano(24, 118, 7.4, 1)
    it = [dict(t='rect', p=[20, 114, 392, 7], c='body', r=3)]
    conta = {}
    for v in (2, 2, 3, 4, 5, 5, 6, 8, 15, 50):
        k = conta.get(v, 0)
        conta[v] = k + 1
        it.append(dict(t='circle', p=[p.X(v), 107 - 14 * k, 6.5], c='force2' if v == 50 else 'force', parte='x'))
    it += tacche(Piano(24, 128, 7.4), (0, 10, 20, 30, 40, 50))
    x = p.X(10)
    it += [
        dict(t='poly', pts=[[x, 152], [x - 13, 176], [x + 13, 176]], close=True, fill=True, c='accent', parte='m'),
        scritta(x + 22, 172, T(en, 'media 10', 'mean 10'), 'accent', 16, a='start', parte='m'),
        dict(t='line', p=[p.X(5), 40, p.X(5), 120], c='force3', w=2.6, dash=True, parte='d'),
        scritta(p.X(5) + 8, 46, T(en, 'mediana 5', 'median 5'), 'force3', 16, a='start', parte='d'),
    ]
    return dict(w=432, h=190, items=it)


@fig
def cinquenumeri(en):
    # la fila ordinata, la scatola sotto, i nomi
    p = Piano(30, 60, 17)
    v = (2, 4, 5, 7, 8, 9, 11, 12, 22)
    it = [dict(t='circle', p=[p.X(x), 34, 6.5], c='force2' if x == 22 else 'force', parte='d') for x in v]
    it += scatola(p, 84, 34, (2, 5, 8, 11, 12), 'force3', parte='q')
    it += [dict(t='circle', vuoto=True, p=[p.X(22), 84, 6], c='force2', parte='l')]
    for x, s in ((5, 'Q₁'), (8, 'Q₂'), (11, 'Q₃')):
        it += [scritta(p.X(x), 124, s, 'force3', 17, i=True, parte='q')]
    it += [
        dict(t='line', p=[p.X(5), 142, p.X(11), 142], c='accent', w=3, parte='i'),
        scritta(p.X(8), 162, T(en, 'scarto fra quartili 6', 'interquartile range 6'), 'accent', 15, parte='i'),
        scritta(p.X(22), 112, T(en, 'lontano', 'far off'), 'force2', 15, parte='l'),
    ]
    return dict(w=430, h=176, items=it)


@fig
def dueclassi(en):
    # gli stessi quaranta intervalli fra due eruzioni con classi di 10 e di 25 minuti
    it = []
    for x0, largo, conti, da, titolo, c, parte in (
        (16, 10, (3, 10, 4, 12, 10, 1), 40, T(en, 'classi di 10', 'classes of 10'), 'force', 's'),
        (236, 25, (3, 18, 19), 25, T(en, 'classi di 25', 'classes of 25'), 'force2', 'g'),
    ):
        p = Piano(x0 - 25 * 2.6, 168, 2.6, 260)
        for k, n in enumerate(conti):
            a = da + k * largo
            h = n / 40 / largo
            it.append(
                dict(
                    t='rect',
                    vuoto=True,
                    p=[p.X(a), p.Y(h * 16), largo * 2.6 - 1.5, 168 - p.Y(h * 16)],
                    c=c,
                    parte=parte,
                )
            )
        it += [
            dict(t='line', p=[x0, 168, x0 + 195, 168], c='muted', w=1.4),
            scritta(x0 + 98, 20, titolo, c, 15.5, parte=parte),
            *[scritta(p.X(v), 188, str(v), 'muted', 13.5) for v in (40, 60, 80)],
        ]
    it += [scritta(222, 208, T(en, 'minuti di attesa', 'minutes of waiting'), 'muted', 14)]
    return dict(w=446, h=218, items=it)


@fig
def assetagliato(en):
    # gli stessi due valori con l'asse intero e con l'asse che parte da 95
    it = []
    for x0, base, titolo, c, parte in (
        (30, 0, T(en, 'asse da 0', 'axis from 0'), 'force', 'z'),
        (250, 95, T(en, 'asse da 95', 'axis from 95'), 'force2', 't'),
    ):
        alto = 118
        cima = 104
        for k, v in enumerate((100, 103)):
            h = alto * (v - base) / (cima - base)
            it += [
                dict(t='rect', vuoto=True, p=[x0 + 26 + k * 66, 168 - h, 44, h], c=c, parte=parte),
                scritta(x0 + 48 + k * 66, 160 - h, str(v), c, 15, parte=parte),
                scritta(x0 + 48 + k * 66, 188, ('A', 'B')[k], 'muted', 15),
            ]
        it += [
            dict(t='line', p=[x0, 168, x0 + 158, 168], c='muted', w=1.6),
            dict(t='line', p=[x0, 168, x0, 34], c='muted', w=1.6),
            scritta(x0 + 80, 16, titolo, c, 15.5, parte=parte),
            scritta(x0 - 5, 172, str(base), 'muted', 13.5, a='end'),
        ]
    return dict(w=430, h=202, items=it)


@fig
def numeriserie(en):
    # quattro numeri di serie dividono la fila in cinque tratti di lunghezza media uguale
    p = Piano(22, 96, 4.95)
    it = [dict(t='line', p=[p.X(0), 96, p.X(78), 96], c='muted', w=2)]
    it += tacche(p, (0, 20, 40, 60))
    for v in (19, 40, 42, 60):
        it += [
            dict(t='circle', p=[p.X(v), 96, 7], c='force', parte='x'),
            scritta(p.X(v) + (9 if v == 42 else -9 if v == 40 else 0), 78, str(v), 'force', 15, parte='x'),
        ]
    it += [
        dict(t='line', p=[p.X(60), 140, p.X(74), 140], c='accent', w=4, parte='g'),
        scritta(p.X(67), 162, T(en, 'tratto medio 14', 'mean stretch 14'), 'accent', 15, parte='g'),
        dict(t='line', p=[p.X(74), 46, p.X(74), 140], c='force3', w=2.6, dash=True, parte='n'),
        scritta(p.X(74), 36, '74', 'force3', 18, parte='n'),
        dict(t='line', p=[p.X(60), 104, p.X(60), 140], c='accent', w=1.4, dash=True, parte='g'),
    ]
    return dict(w=426, h=176, items=it)


@fig
def bersagli(en):
    # due modi di sbagliare: raccolti lontano dal centro, sparsi attorno al centro
    it = []
    raccolti = ((34, -22), (42, -30), (29, -33), (39, -17), (47, -23), (33, -27))
    sparsi = ((-44, 18), (30, 42), (8, -50), (-22, -28), (52, -6), (-24, 24))
    for cx, colpi, c, nome, parte in (
        (106, raccolti, 'force2', T(en, 'distorto, poco disperso', 'biased, little spread'), 'b'),
        (322, sparsi, 'force', T(en, 'centrato, molto disperso', 'centred, much spread'), 'v'),
    ):
        it += [dict(t='circle', vuoto=True, p=[cx, 88, r], c='muted') for r in (72, 46, 20)]
        it += [dict(t='circle', p=[cx + x, 88 + y, 5], c=c, parte=parte) for x, y in colpi]
        mx = cx + sum(x for x, _ in colpi) / 6
        my = 88 + sum(y for _, y in colpi) / 6
        if parte == 'b':
            it.append(dict(t='arrow', p=[cx, 88, round(mx - 5, 1), round(my + 4, 1)], c='accent', w=2.6, parte='d'))
        it.append(scritta(cx, 184, nome, c, 15, parte=parte))
    return dict(w=428, h=196, items=it)


@fig
def duecurvature(en):
    # il logaritmo della verosimiglianza di una quota 0,7 con dieci e con quaranta prove, misurato dal massimo
    p = Piano(-34, 34, 440, 30)

    def curva(n):
        return lambda q: n * (0.7 * math.log(q / 0.7) + 0.3 * math.log((1 - q) / 0.3))

    it = [dict(t='line', p=[p.X(0.2), 178, p.X(0.98), 178], c='muted', w=1.6)]
    for v in (0.3, 0.5, 0.7, 0.9):
        it.append(scritta(p.X(v), 197, T(en, str(v).replace('.', ','), str(v)), 'muted', 13.5))
    y = -1.92
    it += [
        p.curva(curva(10), 0.262, 0.965, 'force', 3, parte='d'),
        p.curva(curva(40), 0.478, 0.872, 'force2', 3, parte='q'),
        dict(t='line', p=[p.X(0.24), p.Y(y), p.X(0.97), p.Y(y)], c='accent', w=1.8, dash=True, parte='s'),
        dict(t='line', p=[p.X(0.7), 34, p.X(0.7), 178], c='force3', w=1.8, dash=True, parte='m'),
        scritta(p.X(0.36), 78, 'n = 10', 'force', 16, parte='d'),
        scritta(p.X(0.47), 150, 'n = 40', 'force2', 16, a='end', parte='q'),
        scritta(p.X(0.7), 22, '0,7' if not en else '0.7', 'force3', 16, parte='m'),
    ]
    return dict(w=420, h=208, items=it)


@fig
def contrazione(en):
    # tre comuni piccoli e uno grande: ogni tasso si sposta verso la media generale, i piccoli di più
    p = Piano(30, 160, 16, 1)
    it = [dict(t='line', p=[p.X(0), 160, p.X(24), 160], c='muted', w=1.6)]
    it += tacche(p, (0, 5, 10, 15, 20))
    it += [
        dict(t='line', p=[p.X(10), 22, p.X(10), 160], c='force3', w=2.2, dash=True, parte='m'),
        scritta(p.X(10) + 8, 20, T(en, 'media di tutti', 'overall mean'), 'force3', 15, a='start', parte='m'),
    ]
    for y, a, b, c, parte, s in (
        (56, 22, 14, 'force', 'p', T(en, '500 abitanti', '500 people')),
        (90, 2, 7.3, 'force', 'p', T(en, '500 abitanti', '500 people')),
        (124, 14, 13.6, 'force2', 'g', T(en, '10 000 abitanti', '10,000 people')),
    ):
        it.append(dict(t='circle', p=[p.X(a), y, 6.5], c=c, parte=parte))
        if abs(a - b) > 1:
            segno = 8 if a < b else -8
            it.append(dict(t='arrow', p=[p.X(a) + segno, y, p.X(b), y], c=c, w=2.8, parte=parte))
        else:
            it.append(dict(t='circle', vuoto=True, p=[p.X(b) - 6, y, 6.5], c=c, parte=parte))
        dove = (
            (p.X(a) + 4, y - 14, 'end')
            if a > 20
            else (p.X(a) - 8, y + 24, 'start')
            if a < 5
            else (p.X(a) + 14, y + 5, 'start')
        )
        it.append(scritta(dove[0], dove[1], s, c, 14.5, a=dove[2], parte=parte))
    return dict(w=424, h=190, items=it)


@fig
def dodicireti(en):
    # dodici intervalli lanciati sullo stesso valore vero: uno lo manca
    p = Piano(202, 0, 54)
    it = [
        dict(t='line', p=[202, 26, 202, 206], c='force3', w=2.4, dash=True, parte='v'),
        scritta(202, 17, T(en, 'valore vero', 'true value'), 'force3', 15, parte='v'),
    ]
    centri = (0.3, -0.7, 0.1, 1.1, -0.2, 0.9, -1.2, 0.5, 2.35, -0.4, 0.2, -0.9)
    mezze = (1.7, 1.4, 1.9, 1.6, 1.3, 1.8, 1.5, 1.2, 1.55, 1.9, 1.4, 1.7)
    for i, (c, m) in enumerate(zip(centri, mezze, strict=True)):
        y = 38 + 14 * i
        presa = abs(c) <= m
        colore, parte = ('force', 'r') if presa else ('force2', 'x')
        it += [
            dict(t='line', p=[p.X(c - m), y, p.X(c + m), y], c=colore, w=3, parte=parte),
            dict(t='circle', p=[p.X(c), y, 4], c=colore, parte=parte),
        ]
    it.append(scritta(376, 172, T(en, 'manca', 'misses'), 'force2', 15, parte='x'))
    return dict(w=430, h=214, items=it)


@fig
def codestudent(en):
    # la campana e la legge di Student con tre gradi di libertà: quanto resta oltre 1,96
    p = Piano(215, 172, 42, 380)

    def studente(x):
        return 2 * math.sqrt(3) / math.pi / (3 + x * x) ** 2 * 3

    it = [dict(t='line', p=[p.X(-5), 172, p.X(5), 172], c='muted', w=1.6)]
    it += [
        riempi(p, studente, -5, -1.96, 'force2', parte='o'),
        riempi(p, studente, 1.96, 5, 'force2', parte='o'),
        p.curva(campana(), -4.6, 4.6, 'force', 2.6, parte='c'),
        p.curva(studente, -5, 5, 'force2', 2.8, parte='s'),
    ]
    for x in (-1.96, 1.96):
        it.append(dict(t='line', p=[p.X(x), 96, p.X(x), 172], c='accent', w=2, dash=True, parte='z'))
        it.append(scritta(p.X(x), 192, ('−' if x < 0 else '') + ('1.96' if en else '1,96'), 'accent', 15, parte='z'))
    it += [
        scritta(p.X(0.95), 34, T(en, 'campana', 'bell'), 'force', 16, a='start', parte='c'),
        scritta(p.X(2.2), 92, 'Student, n = 4', 'force2', 16, a='start', parte='s'),
        scritta(p.X(3.9), 136, T(en, '7%', '7%'), 'force2', 16, parte='o'),
        scritta(p.X(-3.9), 136, T(en, '7%', '7%'), 'force2', 16, parte='o'),
    ]
    return dict(w=430, h=204, items=it)


@fig
def ripescare(en):
    # dal campione tre campioni ripescati, poi le loro medie
    dati = (4, 7, 9, 14, 26)
    righe = ((7, 7, 26, 4, 9), (14, 4, 4, 9, 7), (26, 14, 26, 9, 7))
    it = [scritta(74, 22, T(en, 'il campione', 'the sample'), 'force', 15, parte='c')]
    for i, v in enumerate(dati):
        y = 44 + 30 * i
        it += [
            dict(t='rect', vuoto=True, p=[52, y - 13, 44, 25], c='force', parte='c'),
            scritta(74, y + 5, str(v), 'text', 15, parte='c'),
        ]
    it.append(scritta(262, 22, T(en, 'ripescati', 'resampled'), 'force2', 15, parte='r'))
    it.append(scritta(398, 22, T(en, 'medie', 'means'), 'force3', 15, parte='m'))
    for i, riga in enumerate(righe):
        y = 54 + 50 * i
        it.append(dict(t='arrow', p=[104, 104, 164, y], c='muted', w=1.8))
        for j, v in enumerate(riga):
            it += [
                dict(t='rect', vuoto=True, p=[172 + 36 * j, y - 14, 33, 27], c='force2', parte='r'),
                scritta(188.5 + 36 * j, y + 5, str(v), 'text', 14.5, parte='r'),
            ]
        m = sum(riga) / 5
        it.append(scritta(398, y + 5, f'{m:.1f}' if en else f'{m:.1f}'.replace('.', ','), 'force3', 16, parte='m'))
    return dict(w=430, h=186, items=it)


@fig
def accavallati(en):
    # due intervalli che si accavallano e quello della loro differenza, che lascia fuori lo zero
    p = Piano(20, 0, 24)
    it = [dict(t='line', p=[p.X(0), 118, p.X(16), 118], c='muted', w=1.6)]
    asse = Piano(20, 118, 24)
    it += tacche(asse, (5, 10, 15))
    for y, c, e, colore, parte, nome in (
        (44, 10, 1.96, 'force', 'a', 'A'),
        (82, 13, 1.96, 'force2', 'b', 'B'),
        (166, 3, 2.77, 'force3', 'd', T(en, 'B − A', 'B − A')),
    ):
        it += [
            dict(t='line', p=[p.X(c - e), y, p.X(c + e), y], c=colore, w=5, parte=parte),
            dict(t='circle', p=[p.X(c), y, 6.5], c=colore, parte=parte),
            scritta(p.X(c), y - 14, nome, colore, 16, parte=parte),
        ]
    it += [
        dict(t='line', p=[p.X(0), 118, p.X(0), 190], c='accent', w=2.2, dash=True, parte='z'),
        scritta(p.X(0) + 7, 194, '0', 'accent', 16, a='start', parte='z'),
    ]
    return dict(w=424, h=204, items=it)


@fig
def ottotazze(en):
    # le settanta scelte possibili di quattro tazze su otto, per numero di tazze indovinate
    it = [dict(t='line', p=[44, 176, 400, 176], c='muted', w=1.6)]
    for k, quante in enumerate((1, 16, 36, 16, 1)):
        x, alto = 60 + 68 * k, 3.6 * quante
        colore, parte = ('force2', 'e') if k == 4 else ('force', 'b')
        it += [
            dict(t='rect', p=[x, 176 - alto, 48, alto], c=colore, parte=parte),
            scritta(x + 24, 168 - alto, str(quante), colore, 16, parte=parte),
            scritta(x + 24, 196, str(k), 'muted', 15),
        ]
    it.append(scritta(222, 218, T(en, 'tazze indovinate su quattro', 'cups guessed out of four'), 'muted', 15))
    return dict(w=430, h=230, items=it)


@fig
def duemondi(en):
    # la statistica di un test senza effetto e con effetto, e la soglia che li divide
    p = Piano(112, 172, 44, 330)
    con = campana(2.8)
    it = [
        dict(t='line', p=[16, 172, 414, 172], c='muted', w=1.6),
        riempi(p, con, -0.6, 1.96, 'accent', parte='m'),
        riempi(p, campana(), 1.96, 3.6, 'force2', parte='a'),
        p.curva(campana(), -2.2, 4, 'force', 2.8, parte='z'),
        p.curva(con, -0.8, 6.6, 'force3', 2.8, parte='u'),
        dict(t='line', p=[p.X(1.96), 30, p.X(1.96), 180], c='text', w=2, dash=True, parte='s'),
        scritta(p.X(1.96), 20, '1.96' if en else '1,96', 'text', 15, parte='s'),
        scritta(p.X(0), 30, T(en, 'senza effetto', 'no effect'), 'force', 15, parte='z'),
        scritta(p.X(3.3), 30, T(en, 'con effetto', 'effect'), 'force3', 15, a='start', parte='u'),
        scritta(p.X(1.1), 196, 'β', 'accent', 17, parte='m'),
        scritta(p.X(2.42), 196, 'α/2', 'force2', 16, a='start', parte='a'),
    ]
    return dict(w=430, h=208, items=it)


@fig
def quoteclassi(en):
    # la quota di salvati per classe sul Titanic e quella di tutti
    it = [dict(t='line', p=[36, 176, 404, 176], c='muted', w=1.6)]
    nomi = T(en, ('prima', 'seconda', 'terza', 'equipaggio'), ('first', 'second', 'third', 'crew'))
    for k, (quota, nome) in enumerate(zip((62, 41, 25, 24), nomi, strict=True)):
        x, alto = 52 + 88 * k, 2.2 * quota
        it += [
            dict(t='rect', p=[x, 176 - alto, 58, alto], c='force', parte='o'),
            scritta(x + 29, 196, f'{quota}%', 'force', 16, parte='o'),
            scritta(x + 29, 216, nome, 'muted', 15),
        ]
    y = 176 - 2.2 * 32
    it += [
        dict(t='line', p=[36, y, 404, y], c='force2', w=2.6, dash=True, parte='t'),
        scritta(398, y - 9, T(en, 'tutti 32%', 'all 32%'), 'force2', 15, a='end', parte='t'),
    ]
    return dict(w=430, h=226, items=it)


@fig
def milleipotesi(en):
    # mille ipotesi: cento vere, novecento false, e quante ne vengono dichiarate
    it = [
        dict(t='rect', vuoto=True, p=[24, 30, 62, 130], c='force3', parte='v'),
        dict(t='rect', p=[24, 56, 62, 104], c='force3', parte='d'),
        dict(t='rect', vuoto=True, p=[96, 30, 310, 130], c='muted', parte='f'),
        dict(t='rect', p=[96, 153.5, 310, 6.5], c='force2', parte='a'),
        scritta(55, 20, T(en, '100 veri', '100 real'), 'force3', 15, parte='v'),
        scritta(251, 20, T(en, '900 inesistenti', '900 non-existent'), 'muted', 15, parte='f'),
        scritta(24, 184, T(en, '80 dichiarati', '80 declared'), 'force3', 15, a='start', parte='d'),
        scritta(406, 184, T(en, '45 falsi allarmi', '45 false alarms'), 'force2', 15, a='end', parte='a'),
    ]
    return dict(w=430, h=196, items=it)


def minimi(coppie):
    """La retta dei minimi quadrati: intercetta e pendenza."""
    n = len(coppie)
    mx = sum(x for x, _ in coppie) / n
    my = sum(y for _, y in coppie) / n
    pendenza = sum((x - mx) * (y - my) for x, y in coppie) / sum((x - mx) ** 2 for x, _ in coppie)
    return my - pendenza * mx, pendenza


@fig
def fasceretta(en):
    # la retta del geyser con la fascia della media e quella di un dato nuovo
    p = Piano(-20, 242, 84, 2.75)

    def retta(x):
        return 33.19 + 11.03 * x - 28

    def larga(x, uno):
        return 2.024 * 5.41 * math.sqrt(uno + 1 / 40 + (x - 3.297) ** 2 / 51.38)

    def bordi(uno, c, parte):
        return [p.curva(lambda x, k=k: retta(x) + k * larga(x, uno), 1.2, 5.1, c, 2.4, parte=parte) for k in (-1, 1)]

    punti = ((3.6, 79), (1.8, 54), (3.33, 74), (2.28, 62), (4.53, 85), (2.88, 55), (4.7, 88), (1.95, 51), (4.35, 85))
    punti += ((1.75, 47), (3.45, 78), (4.8, 84), (2.17, 52), (4.08, 76), (1.6, 52), (4.25, 79), (3.07, 69), (1.83, 59))
    it = [
        dict(t='line', p=[70, 212, 416, 212], c='muted', w=1.6),
        dict(t='line', p=[76, 24, 76, 216], c='muted', w=1.6),
        *bordi(1, 'force2', 'd'),
        *bordi(0, 'force3', 'm'),
        p.curva(retta, 1.2, 5.1, 'text', 2.4, parte='r'),
    ]
    it += [dict(t='circle', p=[p.X(x), p.Y(y - 28), 4], c='force', parte='p') for x, y in punti]
    for x in (2, 3, 4, 5):
        it.append(scritta(p.X(x), 230, str(x), 'muted', 13.5))
    for y in (50, 70, 90):
        it.append(scritta(68, p.Y(y - 28) + 5, str(y), 'muted', 13.5, a='end'))
    it += [
        scritta(244, 250, T(en, "durata dell'eruzione, minuti", 'length of the eruption, minutes'), 'muted', 14),
        scritta(84, 20, T(en, 'attesa, minuti', 'wait, minutes'), 'muted', 14, a='start'),
    ]
    return dict(w=430, h=260, items=it)


@fig
def triangolodati(en):
    # gli scarti dalla media, quelli spiegati e i residui formano un triangolo rettangolo
    a, b, c = (44, 178), (330, 178), (330, 48)
    return dict(
        w=430,
        h=212,
        items=[
            dict(t='poly', pts=[[60, 210], [22, 146], [366, 146], [410, 210]], close=True, fill=True, c='muted'),
            dict(t='line', p=[*b, *c], c='force2', w=4, parte='e'),
            dict(t='line', p=[*a, *b], c='force3', w=4, parte='m'),
            dict(t='line', p=[*a, *c], c='force', w=4, parte='t'),
            dict(t='poly', pts=[[316, 178], [316, 164], [330, 164]], c='text', w=1.8),
            scritta(40, 72, T(en, 'scarti dalla media', 'deviations from the mean'), 'force', 15, a='start', parte='t'),
            scritta(186, 199, T(en, 'parte spiegata', 'explained part'), 'force3', 15, parte='m'),
            scritta(342, 118, T(en, 'residui', 'residuals'), 'force2', 15, a='start', parte='e'),
        ],
    )


CAMPI = (
    ((1, 6.1), (2, 6.9), (3, 7.2), (4, 8.1), (5, 8.6)),
    ((5, 2.2), (6, 2.7), (7, 3.6), (8, 3.9), (9, 4.8)),
)


@fig
def parallele(en):
    # due campi: dentro ognuno il concime aiuta, insieme sembra nuocere
    p = Piano(28, 196, 38, 18)
    a, b = minimi(CAMPI[0] + CAMPI[1])
    it = [
        dict(t='line', p=[28, 196, 404, 196], c='muted', w=1.6),
        dict(t='line', p=[28, 18, 28, 196], c='muted', w=1.6),
    ]
    it += [
        dict(t='line', p=[*p.p(0.4, a + 0.4 * b), *p.p(9.6, a + 9.6 * b)], c='accent', w=2.4, dash=True, parte='s'),
        dict(t='line', p=[*p.p(0.4, 5.742), *p.p(6, 9.27)], c='force', w=3, parte='c'),
        dict(t='line', p=[*p.p(4, 1.55), *p.p(9.6, 5.078)], c='force2', w=3, parte='c'),
        dict(t='arrow', p=[p.X(4.5), p.Y(8.2), p.X(4.5), p.Y(2.05)], c='force3', w=2.4, parte='g'),
        scritta(p.X(4.5) - 8, p.Y(3.4), '−6.46' if en else '−6,46', 'force3', 15, a='end', parte='g'),
        scritta(p.X(6.1), p.Y(9.1), T(en, 'campo ricco', 'rich field'), 'force', 15, a='start', parte='c'),
        scritta(p.X(9.7), p.Y(1.9), T(en, 'campo povero', 'poor field'), 'force2', 15, a='end', parte='c'),
        scritta(p.X(9.7), p.Y(6.3), T(en, 'tutti insieme', 'all together'), 'accent', 15, a='end', parte='s'),
        scritta(216, 214, T(en, 'concime', 'fertiliser'), 'muted', 14),
        scritta(34, 14, T(en, 'raccolto', 'harvest'), 'muted', 14, a='start'),
    ]
    for campo, c in zip(CAMPI, ('force', 'force2'), strict=True):
        it += [dict(t='circle', p=[*p.p(x, y), 5], c=c) for x, y in campo]
    return dict(w=430, h=222, items=it)


@fig
def treresidui(en):
    # tre grafici dei residui: niente da vedere, una curva, un ventaglio
    r = (
        (-9, 14, -4, 10, -15, 5, 12, -10, 3),
        (22, 8, -5, -13, -16, -12, -4, 8, 21),
        (3, -4, 6, -9, 13, -15, 20, -25, 27),
    )
    nomi = T(en, ('in ordine', 'una curva', 'un ventaglio'), ('in order', 'a curve', 'a fan'))
    it = []
    for k, (valori, nome, parte) in enumerate(zip(r, nomi, 'ocv', strict=True)):
        x0 = 14 + 140 * k
        colore = 'force3' if k == 0 else 'force2'
        it += [
            dict(t='rect', vuoto=True, p=[x0, 14, 124, 96], c='muted', parte=parte),
            dict(t='line', p=[x0 + 6, 62, x0 + 118, 62], c='muted', w=1.6, dash=True),
        ]
        it += [dict(t='circle', p=[x0 + 14 + 12 * i, 62 - v, 4.2], c=colore, parte=parte) for i, v in enumerate(valori)]
        it.append(scritta(x0 + 62, 134, nome, colore, 15, parte=parte))
    return dict(w=430, h=146, items=it)


@fig
def fradentro(en):
    # tre gruppi: quanto distano le medie dalla media di tutti, quanto distano i dati dalla loro media
    gruppi = ((4, 5, 6), (7, 8, 9), (7, 9, 11))
    p = Piano(0, 226, 1, 18)
    it = [
        dict(t='line', p=[24, p.Y(7.33), 406, p.Y(7.33)], c='accent', w=2.2, dash=True, parte='g'),
        scritta(20, p.Y(7.33) - 8, T(en, 'media di tutti', 'overall mean'), 'accent', 14, a='start', parte='g'),
    ]
    for k, g in enumerate(gruppi):
        x, m = 92 + 124 * k, sum(g) / 3
        it.append(dict(t='line', p=[x - 40, p.Y(m), x + 50, p.Y(m)], c='force2', w=3.4, parte='f'))
        for i, v in enumerate(g):
            px = x - 24 + 24 * i
            if v != m:
                it.append(dict(t='line', p=[px, p.Y(m), px, p.Y(v)], c='force', w=2, parte='d'))
            it.append(dict(t='circle', p=[px, p.Y(v), 5.5], c='force', parte='d'))
        it.append(dict(t='arrow', p=[x + 42, p.Y(7.33), x + 42, p.Y(m)], c='force2', w=2.6, parte='f'))
        it.append(scritta(x, 188, 'ABC'[k], 'muted', 16))
    return dict(w=430, h=200, items=it)


@fig
def leggef(en):
    # la legge F con 2 e 27 gradi: la soglia al 5% e il rapporto osservato
    p = Piano(40, 170, 54, 138)

    def f(x):
        return (1 + 2 * x / 27) ** (-14.5)

    it = [
        dict(t='line', p=[34, 170, 420, 170], c='muted', w=1.6),
        riempi(p, f, 3.354, 6.8, 'accent', parte='s'),
        riempi(p, f, 4.846, 6.8, 'force2', parte='v'),
        p.curva(f, 0, 6.8, 'force', 2.8, parte='c'),
        dict(t='line', p=[p.X(3.354), 110, p.X(3.354), 170], c='accent', w=2.2, dash=True, parte='s'),
        dict(t='line', p=[p.X(4.846), 128, p.X(4.846), 170], c='force2', w=2.4, parte='v'),
        scritta(p.X(3.354), 100, '3.35' if en else '3,35', 'accent', 16, parte='s'),
        scritta(p.X(4.846), 118, '4.85' if en else '4,85', 'force2', 16, parte='v'),
        scritta(p.X(1.3), 64, T(en, 'gruppi uguali', 'equal groups'), 'force', 15, a='start', parte='c'),
    ]
    for x in range(7):
        it.append(scritta(p.X(x), 190, str(x), 'muted', 13.5))
    return dict(w=430, h=200, items=it)


@fig
def interazione(en):
    # denti di cavie: succo d'arancia e vitamina pura a tre dosi, le due spezzate si incontrano
    p = Piano(0, 230, 1, 7)
    arancia, pura = (13.23, 22.7, 26.06), (7.98, 16.77, 26.14)
    xs = (86, 206, 326)
    it = [
        dict(t='line', p=[44, 192, 400, 192], c='muted', w=1.6),
        dict(t='line', p=[44, 24, 44, 192], c='muted', w=1.6),
    ]
    for valori, c, parte in ((arancia, 'force', 'a'), (pura, 'force2', 'v')):
        punti = [[x, p.Y(v)] for x, v in zip(xs, valori, strict=True)]
        it.append(dict(t='poly', pts=punti, c=c, w=3, parte=parte))
        it += [dict(t='circle', p=[*q, 5.5], c=c, parte=parte) for q in punti]
    for x, sopra, sotto in zip(xs[:2], arancia[:2], pura[:2], strict=True):
        it.append(dict(t='line', p=[x, p.Y(sopra) + 8, x, p.Y(sotto) - 8], c='force3', w=2.2, dash=True, parte='d'))
    it += [
        scritta(78, 160, '5.3' if en else '5,3', 'force3', 15, a='end', parte='d'),
        scritta(199, 100, '5.9' if en else '5,9', 'force3', 15, a='end', parte='d'),
        scritta(340, 66, '−0.1' if en else '−0,1', 'force3', 15, a='start', parte='d'),
        scritta(140, 74, T(en, 'arancia', 'orange'), 'force', 15, a='end', parte='a'),
        scritta(270, 128, T(en, 'vitamina pura', 'pure vitamin'), 'force2', 15, a='start', parte='v'),
    ]
    for x, dose in zip(xs, ('0,5', '1', '2'), strict=True):
        it.append(scritta(x, 211, dose.replace(',', '.') if en else dose, 'muted', 14))
    it.append(scritta(220, 232, T(en, 'dose, milligrammi al giorno', 'dose, milligrams per day'), 'muted', 14))
    it.append(scritta(50, 20, T(en, 'lunghezza', 'length'), 'muted', 14, a='start'))
    return dict(w=430, h=242, items=it)


@fig
def postiinfila(en):
    # dai valori ai posti: il valore lontano occupa l'ultimo posto e niente di più
    uno, due = (3.1, 4.2, 5.0, 6.4, 7.7), (5.6, 6.9, 8.1, 9.3, 20)
    fila = sorted(uno + due)
    p = Piano(8, 0, 19.8)
    it = [
        dict(t='line', p=[24, 48, 414, 48], c='muted', w=1.6),
        dict(t='line', p=[24, 150, 414, 150], c='muted', w=1.6),
        scritta(24, 24, T(en, 'i valori', 'the values'), 'muted', 14, a='start'),
        scritta(24, 192, T(en, 'i posti', 'the ranks'), 'muted', 14, a='start'),
    ]
    for posto, v in enumerate(fila):
        c, parte = ('force', 'a') if v in uno else ('force2', 'b')
        x, x2 = p.X(v), 42 + 39.5 * posto
        it += [
            dict(t='line', p=[x, 54, x2, 144], c=c, w=1.8, parte=parte),
            dict(t='circle', p=[x, 48, 5.5], c=c, parte=parte),
            dict(t='circle', p=[x2, 150, 5.5], c=c, parte=parte),
            scritta(x2, 172, str(posto + 1), c, 14.5, parte=parte),
        ]
    it.append(scritta(p.X(20), 32, '20', 'force2', 15, parte='b'))
    return dict(w=430, h=200, items=it)


GAS = (160.1, 129.7, 84.8, 120.1, 160.1, 124.9, 84.8, 116.9, 169.7, 140.9, 89.7, 123.3, 187.3, 144.1, 92.9, 120.1)
GAS += (176.1, 147.3, 89.7, 123.3, 185.7, 155.3, 99.3, 131.3)


@fig
def gastrimestri(en):
    # il gas a trimestri: la serie, la media mobile e lo scarto che si ripete ogni inverno
    p = Piano(40, 196, 15.6, 0.86)
    tendenza = [
        None if i < 2 or i > 21 else (sum(GAS[i - 1 : i + 2]) + (GAS[i - 2] + GAS[i + 2]) / 2) / 4 for i in range(24)
    ]
    it = [dict(t='line', p=[40, 146, 410, 146], c='muted', w=1.6)]
    it += [
        dict(t='poly', pts=[p.p(i, v) for i, v in enumerate(GAS)], c='force', w=2.4, parte='s'),
        dict(t='poly', pts=[p.p(i, v) for i, v in enumerate(tendenza) if v], c='force2', w=3.4, parte='t'),
    ]
    it += [dict(t='circle', p=[*p.p(i, v), 3.6], c='force', parte='s') for i, v in enumerate(GAS)]
    for i in (4, 8, 12, 16, 20):
        x = p.X(i)
        it.append(
            dict(t='line', p=[x, p.Y(tendenza[i]) - 3, x, p.Y(GAS[i]) + 5], c='force3', w=2.4, dash=True, parte='c')
        )
    for k in range(6):
        it.append(scritta(p.X(4 * k), 165, str(1960 + k), 'muted', 13))
    return dict(w=430, h=176, items=it)


@fig
def correlogramma(en):
    # la memoria letta passo per passo: decrescente con φ = 0,8, alternata con φ = −0,7
    it = []
    for riga, (fi, c, parte, nome) in enumerate(
        ((0.8, 'force', 'l', 'φ = 0.8' if en else 'φ = 0,8'), (-0.7, 'force2', 'a', 'φ = −0.7' if en else 'φ = −0,7'))
    ):
        y0 = 84 if riga == 0 else 178
        it.append(dict(t='line', p=[40, y0, 410, y0], c='muted', w=1.6))
        for k in range(9):
            x, y = 58 + 40 * k, y0 - 60 * fi**k
            if abs(y - y0) > 2:
                it.append(dict(t='line', p=[x, y0, x, round(y, 1)], c=c, w=5, parte=parte))
            it.append(dict(t='circle', p=[x, round(y, 1), 5], c=c, parte=parte))
            if riga == 1:
                it.append(scritta(x, 246, str(k), 'muted', 13.5))
        it.append(scritta(408, y0 - 42, nome, c, 16, a='end', parte=parte))
    it.append(scritta(222, 266, T(en, 'ritardo', 'lag'), 'muted', 14))
    return dict(w=430, h=276, items=it)


@fig
def ventaglidate(en):
    # due previsioni da oggi in avanti: chi torna verso la media e chi vaga
    p = Piano(150, 142, 20, 9.6)
    passato = (1.2, 0.4, 1.9, 1.1, 2.6, 4)
    passi = range(13)

    def raggio(h, fi):
        return 1.96 * math.sqrt(sum(fi ** (2 * k) for k in range(h)))

    it = [
        dict(t='line', p=[30, 142, 414, 142], c='muted', w=1.6),
        dict(t='line', p=[150, 14, 150, 206], c='muted', w=1.6, dash=True),
        dict(t='poly', pts=[p.p(k - 5, v) for k, v in enumerate(passato)], c='text', w=2.6),
        scritta(144, 204, T(en, 'oggi', 'today'), 'muted', 14, a='end'),
    ]
    for fi, c, parte in ((1, 'force2', 'v'), (0.8, 'force', 'm')):
        centro = [4 * fi**h for h in passi]
        it.append(dict(t='poly', pts=[p.p(h, centro[h]) for h in passi], c=c, w=2.6, parte=parte))
        for segno in (-1, 1):
            punti = [p.p(h, centro[h] + segno * raggio(h, fi)) for h in passi]
            it.append(dict(t='poly', pts=punti, c=c, w=2, dash=True, parte=parte))
    it += [
        scritta(408, 22, T(en, 'una serie che vaga', 'a wandering series'), 'force2', 15, a='end', parte='v'),
        scritta(408, 202, T(en, 'una serie con memoria', 'a series with memory'), 'force', 15, a='end', parte='m'),
    ]
    return dict(w=430, h=214, items=it)


@fig
def passeggiate(en):
    # due serie nate da dadi diversi che salgono insieme per caso, e le loro variazioni
    r = random.Random(13)
    a, b = [0.0], [0.0]
    for _ in range(80):
        a.append(a[-1] + r.gauss(0, 1))
        b.append(b[-1] + r.gauss(0, 1))
    p = Piano(24, 140, 4.8, 7)
    it = [
        dict(t='line', p=[20, 160, 412, 160], c='muted', w=1.4),
        dict(t='poly', pts=[p.p(k, round(v, 2)) for k, v in enumerate(a)], c='force', w=2.4, parte='v'),
        dict(t='poly', pts=[p.p(k, round(v, 2)) for k, v in enumerate(b)], c='force2', w=2.4, parte='v'),
        scritta(30, 30, T(en, 'i valori: r = 0,85', 'the values: r = 0.85'), 'force3', 15, a='start', parte='v'),
        scritta(
            30, 184, T(en, 'le variazioni: r = −0,03', 'the changes: r = −0.03'), 'accent', 15, a='start', parte='d'
        ),
    ]
    for serie, y0, c in ((a, 214, 'force'), (b, 250, 'force2')):
        punti = [[round(24 + 4.8 * (k + 1), 1), round(y0 - 6 * (serie[k + 1] - serie[k]), 1)] for k in range(80)]
        it.append(dict(t='poly', pts=punti, c=c, w=1.8, parte='d'))
    return dict(w=430, h=272, items=it)
