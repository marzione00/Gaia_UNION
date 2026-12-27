"""Le figure dell'apprendimento: validazione, classificazione, alberi, kernel, gruppi, componenti, reti (3.14.0)."""

import math

from .base import Piano, T, fig
from .statistica import campana, riempi, scritta, tacche


def segno(en, valore, cifre=2):
    """Un numero con la virgola in italiano e il punto in inglese."""
    s = f'{valore:.{cifre}f}'
    return s if en else s.replace('.', ',')


# ----------------------------------------------------------------- impostazione e validazione


@fig
def vistovero(en):
    # gli errori dei polinomi di grado 0-9 su dodici punti visti e su duecento nuovi
    visti = (0.7204, 0.2992, 0.2987, 0.0586, 0.0555, 0.0342, 0.03, 0.021, 0.0059, 0.0049)
    nuovi = (0.5895, 0.286, 0.2851, 0.1019, 0.1098, 0.1497, 0.197, 0.2681, 0.6081, 1.0877)
    p = Piano(44, 44, 38, 62)
    it = []
    for v in (1, 0.1, 0.01):
        y = p.Y(math.log10(v))
        it += [
            dict(t='line', p=[44, y, 400, y], c='muted', w=1),
            scritta(36, y + 5, segno(en, v, 0 if v == 1 else 1 if v == 0.1 else 2), 'muted', 13.5, a='end'),
        ]
    for serie, c, parte in ((visti, 'force', 's'), (nuovi, 'force2', 'v')):
        punti = [(g, math.log10(v)) for g, v in enumerate(serie)]
        it.append(p.spezzata(punti, c, 2.6, parte=parte))
        it += [p.punto(g, v, c, 4.5, parte=parte) for g, v in punti]
    it += [scritta(p.X(g), 206, str(g), 'muted', 13.5) for g in range(10)]
    it += [
        scritta(222, 226, T(en, 'grado del polinomio', 'degree of the polynomial'), 'muted', 14),
        scritta(p.X(8) - 8, 36, T(en, 'punti nuovi', 'new points'), 'force2', 15.5, a='end', parte='v'),
        scritta(p.X(5), 158, T(en, 'punti visti', 'points seen'), 'force', 15.5, parte='s'),
    ]
    return dict(w=420, h=234, items=it)


@fig
def pezzidellerrore(en):
    # distorsione, varianza e rumore dell'errore atteso, per i gradi da 1 a 7
    pezzi = (
        (0.209, 0.029),
        (0.209, 0.042),
        (0.006, 0.057),
        (0.007, 0.082),
        (0.0, 0.11),
        (0.0, 0.15),
        (0.001, 0.298),
    )
    p = Piano(0, 190, 1, 350)
    it = [dict(t='line', p=[24, 190, 300, 190], c='muted', w=1.6)]
    for k, (b, v) in enumerate(pezzi):
        x = 32 + 38 * k
        base = 0
        for h, c, parte in ((0.16, 'muted', 'r'), (b, 'force2', 'b'), (v, 'force', 'v')):
            if h > 0.003:
                it.append(dict(t='rect', p=[x, p.Y(base + h), 28, round(350 * h, 1)], c=c, r=1, parte=parte))
            base += h
        it.append(scritta(x + 14, 208, str(k + 1), 'muted', 13.5))
    it += [
        scritta(162, 228, T(en, 'grado', 'degree'), 'muted', 14),
        scritta(312, 168, T(en, 'rumore', 'noise'), 'muted', 15.5, a='start', parte='r'),
        scritta(312, 84, T(en, 'varianza', 'variance'), 'force', 15.5, a='start', parte='v'),
        scritta(110, 66, T(en, 'distorsione', 'squared'), 'force2', 15.5, a='start', parte='b'),
        scritta(110, 85, T(en, 'al quadrato', 'bias'), 'force2', 15.5, a='start', parte='b'),
    ]
    return dict(w=412, h=236, items=it)


@fig
def cinquegiri(en):
    # cinque giri: ogni riga lascia fuori una parte diversa e produce un voto
    it = []
    for r in range(5):
        for k in range(5):
            fuori = k == r
            it.append(
                dict(
                    t='rect',
                    p=[24 + 52 * k, 30 + 32 * r, 47, 24],
                    c='accent' if fuori else 'force',
                    parte='e' if fuori else 'f',
                    **({} if fuori else {'vuoto': True}),
                )
            )
        y = 42 + 32 * r
        it += [
            dict(t='arrow', p=[288, y, 316, y], c='muted', w=1.8),
            dict(t='text', p=[334, y + 6], s='E', sub=str(r + 1), size=17, c='accent', i=True, parte='e'),
        ]
    it += [
        dict(t='line', p=[356, 32, 356, 182], c='force3', w=3, parte='m'),
        scritta(384, 104, T(en, 'media', 'mean'), 'force3', 15.5, parte='m'),
        scritta(384, 124, 'CV', 'force3', 16, parte='m'),
        scritta(154, 18, T(en, 'le cinque parti dei dati', 'the five parts of the data'), 'muted', 14),
        scritta(
            154, 212, T(en, 'piena: la parte che giudica', 'filled: the part that judges'), 'accent', 14.5, parte='e'
        ),
    ]
    return dict(w=416, h=222, items=it)


@fig
def almenouna(en):
    # la probabilità di trovare almeno una colonna «significativa» fra m colonne di puro rumore
    p = Piano(48, 178, 3.4, 146)
    it = [
        *[dict(t='line', p=[48, p.Y(v), 392, p.Y(v)], c='muted', w=1) for v in (0.5, 1)],
        *p.assi(0, 101, 0, 1.04),
        *[scritta(40, p.Y(v) + 5, s, 'muted', 13.5, a='end') for v, s in ((0, '0'), (0.5, '50%'), (1, '100%'))],
        *tacche(p, (0, 20, 40, 60, 80, 100)),
        p.linea(0, 0.05, 100, 0.05, 'force', 2.4, dash=True, parte='u'),
        p.curva(lambda m: 1 - 0.95**m, 0, 100, 'force2', 3.4, parte='t'),
        p.punto(14, 1 - 0.95**14, 'force2', 6, parte='t'),
        scritta(p.X(14) + 12, p.Y(0.51) + 18, T(en, '14 colonne', '14 columns'), 'force2', 15.5, a='start', parte='t'),
        scritta(
            388, p.Y(0.05) - 10, T(en, 'una colonna sola: 5%', 'a single column: 5%'), 'force', 15, a='end', parte='u'
        ),
        scritta(218, 216, T(en, 'colonne di puro rumore provate', 'columns of pure noise tried'), 'muted', 14),
    ]
    return dict(w=406, h=224, items=it)


# ----------------------------------------------------------------- classificazione


@fig
def setteviciniavoto(en):
    # un caso nuovo, i sette esempi più vicini dentro il cerchio, i loro voti
    dentro = ((-34, 22, 1), (12, -40, 1), (40, 14, 0), (-18, -30, 1), (30, 40, 0), (-46, -8, 1), (6, 34, 0))
    fuori = (
        (-104, 40, 1),
        (-92, -36, 1),
        (-70, -66, 1),
        (-74, 66, 1),
        (92, -30, 0),
        (104, 34, 0),
        (78, 62, 0),
        (70, -62, 0),
        (-14, -80, 1),
        (112, -4, 0),
    )
    cx, cy = 132, 100
    it = [dict(t='circle', vuoto=True, p=[cx, cy, 60], c='accent', parte='q')]
    for x, y, a in fuori:
        it.append(dict(t='circle', vuoto=True, p=[cx + x, cy + y, 6], c='force' if a else 'force2'))
    for x, y, a in dentro:
        c = 'force' if a else 'force2'
        it += [
            dict(t='line', p=[cx, cy, cx + x, cy + y], c='muted', w=1.2, parte='q'),
            dict(t='circle', p=[cx + x, cy + y, 7], c=c, parte='u'),
        ]
    it += [
        dict(t='circle', p=[cx, cy, 5], c='accent'),
        scritta(330, 66, '4 / 7', 'force', 24, parte='u'),
        scritta(330, 88, T(en, 'voti alla prima', 'votes for the first'), 'force', 15, parte='u'),
        scritta(330, 134, '3 / 7', 'force2', 24, parte='u'),
        scritta(330, 156, T(en, 'voti alla seconda', 'votes for the second'), 'force2', 15, parte='u'),
    ]
    return dict(w=424, h=196, items=it)


@fig
def scalacurva(en):
    # il punteggio sull'asse, la funzione logistica che lo porta fra 0 e 1
    p = Piano(210, 166, 31, 130)
    s = lambda z: 1 / (1 + math.exp(-z))  # noqa: E731
    it = [
        dict(t='line', p=[24, p.Y(1), 396, p.Y(1)], c='muted', w=1.2, dash=True),
        *p.assi(-6, 6, 0, 1.06),
        p.curva(s, -6, 6, 'force', 3.6, parte='s'),
        *tacche(p, (-4, -2, 0, 2, 4)),
        dict(t='arrow', p=[*p.p(0, -0.27), *p.p(2, -0.27)], c='force2', w=3, parte='z'),
        scritta(p.X(1), p.Y(-0.27) + 20, 'z = 2', 'force2', 16, parte='z'),
        dict(t='line', p=[*p.p(2, 0), *p.p(2, s(2))], c='force2', w=1.8, dash=True, parte='z'),
        dict(t='line', p=[*p.p(2, s(2)), *p.p(0, s(2))], c='force', w=1.8, dash=True, parte='s'),
        p.punto(2, s(2), 'force', 6, parte='s'),
        scritta(p.X(0) - 8, p.Y(s(2)) + 5, segno(en, s(2)), 'force', 16, a='end', parte='s'),
        p.punto(0, 0.5, 'accent', 5),
        scritta(p.X(0) - 10, p.Y(0.5) + 5, segno(en, 0.5, 1), 'accent', 15, a='end'),
        scritta(30, p.Y(1) - 8, '1', 'muted', 14),
    ]
    return dict(w=420, h=226, items=it)


@fig
def sogliafradue(en):
    # i valori di un esame nei sani e nei malati, e la soglia che li divide in quattro caselle
    p = Piano(120, 176, 46, 340)
    sani, malati = campana(0, 1), campana(1.8, 1)
    f = lambda x: 0.8 * sani(x)  # noqa: E731
    g = lambda x: 0.45 * malati(x)  # noqa: E731
    t = 1
    it = [
        riempi(p, g, t, 5, 'force', parte='r'),
        riempi(p, f, t, 3.4, 'force2', parte='f'),
        dict(t='line', p=[14, 176, 380, 176], c='muted', w=1.6),
        p.curva(f, -2.3, 3.6, 'force2', 3),
        p.curva(g, -1.4, 5.4, 'force', 3),
        dict(t='line', p=[p.X(t), 30, p.X(t), 188], c='accent', w=3, parte='p'),
        scritta(p.X(t), 20, T(en, 'soglia', 'threshold'), 'accent', 15.5, parte='p'),
        scritta(p.X(-1.5), 56, T(en, 'sani', 'healthy'), 'force2', 16),
        scritta(p.X(3.2), 98, T(en, 'malati', 'ill'), 'force', 16),
        dict(t='arrow', p=[p.X(t) + 8, 204, p.X(t) + 96, 204], c='accent', w=2.4, parte='p'),
        scritta(p.X(t) + 104, 209, T(en, 'allarme', 'alarm'), 'accent', 15, a='start', parte='p'),
    ]
    return dict(w=392, h=218, items=it)


@fig
def trequotedaipunti(en):
    # tre punteggi, i loro esponenziali, le quote che sommano a uno
    z = (2, 1, 0)
    e = [math.exp(v) for v in z]
    tot = sum(e)
    it = []
    for k, (v, w) in enumerate(zip(z, e, strict=True)):
        c = ('force', 'force2', 'force3')[k]
        y = 40 + 44 * k
        it += [
            scritta(34, y + 20, f'z = {v}', c, 16),
            dict(t='arrow', p=[62, y + 14, 88, y + 14], c='muted', w=1.8),
            dict(t='rect', p=[96, y, round(w * 15, 1), 28], c=c, r=2, parte='e'),
            scritta(102 + w * 15, y + 20, segno(en, w), c, 15, a='start', parte='e'),
        ]
    x = 262
    for k, w in enumerate(e):
        largo = w / tot * 150
        c = ('force', 'force2', 'force3')[k]
        it.append(dict(t='rect', p=[round(x, 1), 78, round(largo, 1), 36], c=c, r=1, parte='p'))
        it.append(scritta(min(x + largo / 2, 398), 72 if k == 2 else 134, segno(en, w / tot, 3), c, 14.5, parte='p'))
        x += largo
    it += [
        scritta(150, 22, T(en, 'esponenziali', 'exponentials'), 'muted', 14),
        scritta(337, 22, T(en, 'divisi per la somma', 'divided by the sum'), 'muted', 14),
        scritta(337, 44, segno(en, tot), 'accent', 17, parte='s'),
        dict(t='arrow', p=[337, 50, 337, 72], c='accent', w=2, parte='s'),
    ]
    return dict(w=424, h=176, items=it)


# ----------------------------------------------------------------- alberi ed ensemble


@fig
def alberoerettangoli(en):
    # lo stesso albero disegnato come domande e come regioni del piano dei petali
    it = []
    nodi = {'a': (132, 34), 'b': (90, 92)}
    foglie = ((54, 150, 'force', '47:1'), (126, 150, 'force2', '2:4'), (192, 92, 'force2', '1:45'))
    for x1, y1, x2, y2 in ((132, 34, 90, 92), (132, 34, 192, 92), (90, 92, 54, 150), (90, 92, 126, 150)):
        it.append(dict(t='line', p=[x1, y1, x2, y2], c='muted', w=2))
    for x, y in nodi.values():
        it.append(dict(t='circle', p=[x, y, 5], c='ax'))
    it += [
        scritta(132, 20, T(en, 'larghezza ≤ 1,75 ?', 'width ≤ 1.75 ?'), 'ax', 14.5),
        scritta(84, 74, T(en, 'lunghezza', 'length'), 'ax', 14.5, a='end'),
        scritta(78, 92, T(en, '≤ 4,95 ?', '≤ 4.95 ?'), 'ax', 14.5, a='end'),
    ]
    for x, y, c, s in foglie:
        it += [dict(t='circle', p=[x, y, 11], c=c, parte='c'), scritta(x, y + 30, s, c, 14.5, parte='c')]
    # il piano: lunghezza da 3 a 7 in orizzontale, larghezza da 1 a 2,5 in verticale
    X = lambda v: round(252 + (v - 3) * 43, 1)  # noqa: E731
    Y = lambda v: round(176 - (v - 0.9) * 90, 1)  # noqa: E731
    for x1, x2, y1, y2, c in (
        (3, 4.95, 0.9, 1.75, 'force'),
        (4.95, 7, 0.9, 1.75, 'force2'),
        (3, 7, 1.75, 2.6, 'force2'),
    ):
        it.append(
            dict(
                t='rect',
                vuoto=True,
                p=[X(x1), Y(y2), round(X(x2) - X(x1), 1), round(Y(y1) - Y(y2), 1)],
                c=c,
                r=1,
                parte='r',
            )
        )
    for a, b, c in (
        (4.7, 1.4, 'force'),
        (4.5, 1.5, 'force'),
        (3.3, 1.0, 'force'),
        (4.0, 1.3, 'force'),
        (3.9, 1.1, 'force'),
        (4.4, 1.2, 'force'),
        (5.1, 1.6, 'force'),
        (5.0, 1.5, 'force2'),
        (5.6, 1.4, 'force2'),
        (5.8, 1.6, 'force2'),
        (6.0, 2.5, 'force2'),
        (5.9, 2.1, 'force2'),
        (5.6, 1.8, 'force2'),
        (6.6, 2.1, 'force2'),
        (5.1, 2.4, 'force2'),
        (5.5, 2.1, 'force2'),
        (4.8, 1.8, 'force'),
        (4.9, 1.8, 'force2'),
    ):
        it.append(dict(t='circle', p=[X(a), Y(b), 4], c=c))
    it += [
        scritta(338, 196, T(en, 'lunghezza', 'length'), 'muted', 14),
        scritta(338, 14, T(en, 'larghezza ↑', 'width ↑'), 'muted', 14),
    ]
    return dict(w=432, h=204, items=it)


@fig
def tredisordini(en):
    # Gini, entropia e quota di errori di un gruppo con due classi
    p = Piano(50, 178, 330, 142)
    H = lambda q: 0 if q in (0, 1) else -q * math.log2(q) - (1 - q) * math.log2(1 - q)  # noqa: E731
    it = [
        *[dict(t='line', p=[50, p.Y(v), 380, p.Y(v)], c='muted', w=1) for v in (0.5, 1)],
        *p.assi(0, 1.02, 0, 1.06),
        *[scritta(42, p.Y(v) + 5, s, 'muted', 13.5, a='end') for v, s in ((0.5, segno(en, 0.5, 1)), (1, '1'))],
        p.curva(H, 0, 1, 'force', 3.4, parte='h'),
        p.curva(lambda q: 2 * q * (1 - q), 0, 1, 'force2', 3.4, parte='g'),
        p.spezzata(((0, 0), (0.5, 0.5), (1, 0)), 'force3', 3, parte='e'),
        scritta(p.X(0.5), p.Y(1) - 10, T(en, 'entropia', 'entropy'), 'force', 15.5, parte='h'),
        scritta(p.X(0.5), p.Y(0.5) - 10, 'Gini', 'force2', 15.5, parte='g'),
        scritta(p.X(0.5), p.Y(0.24), T(en, 'quota di errori', 'share of errors'), 'force3', 15.5, parte='e'),
        *[scritta(p.X(v), 198, s, 'muted', 13.5) for v, s in ((0, '0'), (0.5, segno(en, 0.5, 1)), (1, '1'))],
        scritta(p.X(0.5), 218, T(en, 'quota della prima classe', 'share of the first class'), 'muted', 14),
    ]
    return dict(w=400, h=226, items=it)


@fig
def pavimentodellavarianza(en):
    # la varianza della media di B alberi, con correlazione 0,5 e con correlazione 0,3
    p = Piano(48, 176, 8.2, 140)
    v = lambda r, b: r + (1 - r) / b  # noqa: E731
    it = [
        dict(t='rect', vuoto=True, p=[*p.p(1, 0.5), round(39 * 8.2, 1), 70], c='force2', r=1, parte='r'),
        dict(
            t='poly',
            close=True,
            fill=True,
            c='force',
            parte='b',
            pts=[
                *[p.p(1 + 39 * k / 60, v(0.5, 1 + 39 * k / 60)) for k in range(61)],
                p.p(40, 0.5),
                p.p(1, 0.5),
            ],
        ),
        *p.assi(0, 41.5, 0, 1.06),
        *tacche(p, (1, 10, 20, 30, 40)),
        p.curva(lambda b: v(0.5, b), 1, 40, 'force', 3),
        p.curva(lambda b: v(0.3, b), 1, 40, 'force3', 2.4, dash=True),
        scritta(40, p.Y(1) + 5, 'σ²', 'muted', 15, a='end'),
        scritta(p.X(8), p.Y(0.16), 'ρσ²', 'force2', 19, parte='r'),
        scritta(p.X(7), p.Y(0.72), T(en, 'sparisce con B', 'vanishes with B'), 'force', 15.5, a='start', parte='b'),
        scritta(p.X(39), p.Y(0.3) + 20, T(en, 'alberi più diversi', 'more different trees'), 'force3', 15, a='end'),
        scritta(212, 214, T(en, 'numero di alberi, B', 'number of trees, B'), 'muted', 14),
    ]
    return dict(w=392, h=222, items=it)


@fig
def unpassodispinta(en):
    # quattro dati, la previsione di prima, gli errori rimasti, l'alberello e la metà che si accetta
    p = Piano(22, 172, 46, 19)
    dati = ((1, 1), (2, 2), (3, 6), (4, 7))
    it = [
        dict(t='line', p=[24, 172, 226, 172], c='muted', w=1.4),
        p.linea(0.5, 4, 4.4, 4, 'muted', 2.4, dash=True),
    ]
    for x, y in dati:
        it.append(p.linea(x, 4, x, y, 'force2', 3, parte='r'))
        it.append(p.punto(x, y, 'ax', 5.5))
    it += [
        p.spezzata(((0.5, 2.75), (2.5, 2.75), (2.5, 5.25), (4.4, 5.25)), 'accent', 3, parte='n'),
        scritta(118, 194, T(en, 'prima, e dopo mezzo passo', 'before, and after half a step'), 'muted', 14),
        scritta(72, 52, T(en, 'residui', 'residuals'), 'force2', 15, parte='r'),
    ]
    q = Piano(238, 98, 40, 19)
    it += [
        dict(t='line', p=[248, 98, 414, 98], c='muted', w=1.4),
        *[q.punto(x, y - 4, 'force2', 5, parte='r') for x, y in dati],
        q.spezzata(((0.5, -2.5), (2.5, -2.5), (2.5, 2.5), (4.4, 2.5)), 'force', 3, parte='h'),
        scritta(334, 194, T(en, 'l’alberello sui residui', 'the small tree'), 'force', 14, parte='h'),
        scritta(q.X(1.1), q.Y(-2.5) - 14, T(en, '−2,5', '−2.5'), 'force', 15, parte='h'),
        scritta(q.X(3.5), q.Y(2.5) - 20, T(en, '+2,5', '+2.5'), 'force', 15, parte='h'),
    ]
    return dict(w=428, h=202, items=it)


# ----------------------------------------------------------------- metodi kernel

VILLAGGI = (
    ((1, 1.6), (1.6, 3), (2.4, 1), (2.6, 2.4), (0.8, 4), (3.4, 1.4)),
    ((4.2, 4.8), (5, 3.2), (5.8, 4.4), (3.8, 6), (6.4, 2.6), (5.4, 5.8)),
)


def strada(p, c0, x0, x1):
    """I due estremi della retta 5x + 4y = c0 fra due ascisse."""
    return [*p.p(x0, (c0 - 5 * x0) / 4), *p.p(x1, (c0 - 5 * x1) / 4)]


@fig
def stradapiularga(en):
    # la strada del laboratorio: 5x + 4y = 22,6 e 37,8 sui bordi, 30,2 in mezzo
    p = Piano(20, 214, 34)
    a = strada(p, 22.6, -0.2, 4.5)
    b = strada(p, 37.8, 2.8, 7.5)
    it = [
        dict(t='line', p=a, c='accent', w=3, parte='w'),
        dict(t='line', p=b, c='accent', w=3, parte='w'),
        dict(t='line', p=strada(p, 30.2, 1.3, 6.0), c='accent', w=2, dash=True),
    ]
    for gruppo, c in zip(VILLAGGI, ('force', 'force2'), strict=True):
        for x, y in gruppo:
            supporto = abs(5 * x + 4 * y - 22.6) < 1e-9 or abs(5 * x + 4 * y - 37.8) < 1e-9
            if supporto:
                it.append(dict(t='circle', vuoto=True, p=[*p.p(x, y), 12], c='ax', parte='v'))
            it.append(p.punto(x, y, c, 6, parte='v'))
    d = 7.6 / 41
    it += [
        dict(t='arrow', p=[*p.p(4.05, 2.49), *p.p(4.05 + 5 * d, 2.49 + 4 * d)], c='ax', w=2.2, parte='w'),
        dict(t='arrow', p=[*p.p(4.05, 2.49), *p.p(4.05 - 5 * d, 2.49 - 4 * d)], c='ax', w=2.2, parte='w'),
        scritta(308, 60, '2 / ‖w‖ = ' + segno(en, 2.37), 'accent', 16, a='start', parte='w'),
        scritta(308, 104, T(en, 'cerchiati: i tre', 'circled: the three'), 'ax', 14.5, a='start', parte='v'),
        scritta(308, 122, T(en, 'che la fermano', 'that stop it'), 'ax', 14.5, a='start', parte='v'),
    ]
    return dict(w=430, h=222, items=it)


@fig
def sollevati(en):
    # i punti di una retta e gli stessi punti all'altezza del loro quadrato
    p = Piano(150, 188, 44, 23)
    x = (-2.6, -2.2, -1.9, -0.9, -0.5, 0, 0.3, 0.8, 1.7, 2.1, 2.5)
    it = [
        p.curva(lambda v: v * v, -2.75, 2.75, 'muted', 1.6),
        *p.assi(-3, 3),
        p.linea(-3, 1.9, 3, 1.9, 'accent', 2.4, dash=True, parte='f'),
    ]
    for v in x:
        c = 'force' if abs(v) < 1.2 else 'force2'
        it += [
            p.linea(v, 0, v, v * v, c, 1.2, dash=True),
            p.punto(v, 0, c, 5, parte='k'),
            p.punto(v, v * v, c, 5.5, parte='f'),
        ]
    it += [
        scritta(296, p.Y(1.9) - 13, T(en, 'lassù basta', 'up there one'), 'accent', 15, a='start', parte='f'),
        scritta(296, p.Y(1.9) + 5, T(en, 'una riga', 'line is enough'), 'accent', 15, a='start', parte='f'),
        scritta(296, 186, T(en, 'quaggiù nessuna', 'down here no'), 'ax', 15, a='start', parte='k'),
        scritta(296, 204, T(en, 'soglia li divide', 'threshold divides'), 'ax', 15, a='start', parte='k'),
    ]
    return dict(w=422, h=212, items=it)


@fig
def invasioni(en):
    # una strada con quattro punti fuori posto e la multa di ciascuno
    x0, x1, xm = 150, 290, 220
    it = [
        dict(t='rect', p=[x0, 18, x1 - x0, 164], c='accent', vuoto=True, r=0, parte='w'),
        dict(t='line', p=[xm, 18, xm, 182], c='accent', w=2, dash=True),
        dict(t='arrow', p=[xm, 32, x1 - 1, 32], c='accent', w=2, parte='w'),
        dict(t='arrow', p=[xm, 32, x0 + 1, 32], c='accent', w=2, parte='w'),
    ]
    blu = ((60, 60), (100, 120), (44, 150), (150, 96), (120, 40), (84, 86))
    rossi = ((330, 60), (360, 130), (312, 160), (290, 118), (386, 84), (340, 100))
    it += [dict(t='circle', p=[x, y, 6], c='force') for x, y in blu]
    it += [dict(t='circle', p=[x, y, 6], c='force2') for x, y in rossi]
    for x, y, bordo, c, s in (
        (185, 66, x0, 'force', T(en, '0,5', '0.5')),
        (248, 140, x0, 'force', T(en, '1,4', '1.4')),
        (241, 88, x1, 'force2', T(en, '0,7', '0.7')),
    ):
        it += [
            dict(t='arrow', p=[bordo, y, x + (7 if x < bordo else -7), y], c='ax', w=2, parte='x'),
            dict(t='circle', p=[x, y, 6.5], c=c, parte='x'),
            scritta(x, y - 13, s, 'ax', 15, parte='x'),
        ]
    it += [scritta(xm, 204, T(en, 'multa = invasione × C', 'fine = intrusion × C'), 'ax', 15.5, parte='c')]
    return dict(w=424, h=214, items=it)


@fig
def somiglianzaconladistanza(en):
    # la covarianza fra due valori secondo la loro distanza
    p = Piano(56, 176, 84, 136)
    k = lambda d: math.exp(-d * d / 2)  # noqa: E731
    it = [
        *p.assi(0, 4.1, 0, 1.12),
        p.curva(k, 0, 4, 'force', 3.6),
        dict(t='line', p=[56, p.Y(1), 170, p.Y(1)], c='force2', w=1.8, dash=True, parte='a'),
        scritta(48, p.Y(1) + 6, 'a²', 'force2', 18, a='end', parte='a'),
        dict(t='line', p=[*p.p(1, 0), *p.p(1, k(1))], c='accent', w=2, dash=True, parte='l'),
        p.punto(1, k(1), 'accent', 6, parte='l'),
        scritta(p.X(1) + 12, p.Y(k(1)) - 2, segno(en, k(1)) + ' a²', 'accent', 16, a='start', parte='l'),
        scritta(p.X(1), 197, 'ℓ', 'accent', 18, parte='l'),
        scritta(p.X(2), 197, '2ℓ', 'muted', 15),
        scritta(p.X(3), 197, '3ℓ', 'muted', 15),
        scritta(p.X(3.1), p.Y(0.16), T(en, 'quasi estranei', 'almost strangers'), 'muted', 15),
        scritta(230, 220, T(en, 'distanza fra i due punti', 'distance between the two points'), 'muted', 14),
    ]
    return dict(w=412, h=228, items=it)


# ----------------------------------------------------------------- raggruppamento


@fig
def raggiecentri(en):
    # tre gruppi, i loro centri, le distanze che si sommano al quadrato
    gruppi = (
        ('force', ((40, 50), (72, 34), (96, 62), (60, 82), (34, 92))),
        ('force2', ((196, 120), (232, 110), (250, 146), (212, 168), (184, 152))),
        ('force3', ((318, 40), (352, 30), (376, 62), (340, 84), (310, 74))),
    )
    it = []
    for c, punti in gruppi:
        mx = round(sum(x for x, _ in punti) / 5, 1)
        my = round(sum(y for _, y in punti) / 5, 1)
        for x, y in punti:
            it.append(dict(t='line', p=[mx, my, x, y], c=c, w=2, parte='w'))
            it.append(dict(t='circle', p=[x, y, 6], c=c))
        it += [
            dict(t='circle', p=[mx, my, 9], c='accent', parte='c'),
        ]
    it += [
        scritta(90, 176, T(en, 'cerchi grandi: i centri', 'large circles: centres'), 'accent', 15.5, parte='c'),
        scritta(346, 176, T(en, 'fili: le distanze', 'threads: distances'), 'ax', 15.5, parte='w'),
    ]
    return dict(w=426, h=194, items=it)


@fig
def appartenenze(en):
    # le due campane trovate nelle larghezze dei petali, e di chi è un petalo di 1,7 cm
    p = Piano(-150, 150, 216, 104)
    a = lambda x: 0.502 * campana(1.327, 0.196)(x)  # noqa: E731
    b = lambda x: 0.498 * campana(2.028, 0.271)(x)  # noqa: E731
    v = 1.7
    qa = a(v) / (a(v) + b(v))
    it = [
        dict(t='line', p=[18, 150, 412, 150], c='muted', w=1.6),
        p.curva(a, 0.8, 1.95, 'force', 3.2, parte='m'),
        p.curva(b, 1.2, 2.6, 'force2', 3.2, parte='m'),
        *[
            dict(t='line', p=[*p.p(m, 0), *p.p(m, h)], c=c, w=1.8, dash=True, parte='m')
            for m, h, c in ((1.327, a(1.327), 'force'), (2.028, b(2.028), 'force2'))
        ],
        *[scritta(p.X(m), 168, segno(en, m), c, 15, parte='m') for m, c in ((1.327, 'force'), (2.028, 'force2'))],
        dict(t='line', p=[*p.p(v, 0), *p.p(v, a(v))], c='force', w=5, parte='q'),
        dict(t='line', p=[p.X(v) + 6, 150, p.X(v) + 6, p.Y(b(v))], c='force2', w=5, parte='q'),
        scritta(p.X(v) + 2, 168, segno(en, v, 1), 'ax', 15, parte='q'),
        dict(t='rect', p=[90, 188, round(250 * qa, 1), 22], c='force', r=1, parte='q'),
        dict(t='rect', p=[round(90 + 250 * qa, 1), 188, round(250 * (1 - qa), 1), 22], c='force2', r=1, parte='q'),
        scritta(82, 205, f'{100 * qa:.0f}%', 'force', 15.5, a='end', parte='q'),
        scritta(348, 205, f'{100 * (1 - qa):.0f}%', 'force2', 15.5, a='start', parte='q'),
    ]
    return dict(w=428, h=220, items=it)


@fig
def trelegami(en):
    # due gruppi e tre modi di misurare quanto distano
    A = ((60, 50), (112, 84), (70, 124))
    B = ((318, 44), (276, 82), (340, 118))
    vicini = min(((math.dist(a, b), a, b) for a in A for b in B))
    lontani = max(((math.dist(a, b), a, b) for a in A for b in B))
    it = []
    for a in A:
        for b in B:
            it.append(dict(t='line', p=[*a, *b], c='force3', w=1.2, parte='m'))
    it += [
        dict(t='line', p=[*vicini[1], *vicini[2]], c='accent', w=4, parte='s'),
        dict(t='line', p=[*lontani[1], *lontani[2]], c='ax', w=3, dash=True, parte='c'),
        *[dict(t='circle', p=[*a, 7], c='force') for a in A],
        *[dict(t='circle', p=[*b, 7], c='force2') for b in B],
        scritta(34, 92, 'A', 'force', 20),
        scritta(376, 86, 'B', 'force2', 20),
        scritta(70, 172, T(en, 'i più vicini', 'the nearest'), 'accent', 15, parte='s'),
        scritta(196, 172, T(en, 'i più lontani', 'the farthest'), 'ax', 15, parte='c'),
        scritta(330, 172, T(en, 'tutte le coppie', 'all the pairs'), 'force3', 15, parte='m'),
    ]
    return dict(w=402, h=190, items=it)


@fig
def casaevicini(en):
    # la distanza di un punto dai suoi e da quelli del gruppo più vicino
    suoi = ((62, 60), (52, 108), (92, 132), (104, 44))
    altri = ((300, 60), (330, 96), (296, 130), (352, 58), (362, 128))
    x, y = 142, 92
    it = [dict(t='line', p=[x, y, a, b], c='force', w=2.2, parte='a') for a, b in suoi]
    it += [dict(t='line', p=[x, y, a, b], c='force2', w=1.6, dash=True, parte='b') for a, b in altri]
    it += [dict(t='circle', p=[a, b, 7], c='force') for a, b in suoi]
    it += [dict(t='circle', p=[a, b, 7], c='force2') for a, b in altri]
    ma = sum(math.dist((x, y), q) for q in suoi) / 4
    mb = sum(math.dist((x, y), q) for q in altri) / 5
    it += [
        dict(t='circle', p=[x, y, 9], c='accent'),
        scritta(80, 172, T(en, 'a: distanza da casa', 'a: distance from home'), 'force', 15, parte='a'),
        scritta(306, 172, T(en, 'b: distanza dai vicini', 'b: distance from neighbours'), 'force2', 15, parte='b'),
        scritta(200, 26, 's = ' + segno(en, (mb - ma) / mb), 'accent', 17),
    ]
    return dict(w=420, h=186, items=it)


# ----------------------------------------------------------------- componenti principali


@fig
def ombresullasse(en):
    # una nuvola allungata, l'asse, le ombre dei punti e l'ellisse delle covarianze
    cx, cy = 196, 104
    t = math.radians(24.5)
    u = (math.cos(t), math.sin(t))
    n = (-u[1], u[0])
    nuvola = (
        (-150, 14),
        (-122, -18),
        (-96, 20),
        (-74, -8),
        (-52, 24),
        (-34, -20),
        (-10, 10),
        (14, -24),
        (32, 16),
        (54, -10),
        (78, 22),
        (98, -18),
        (124, 10),
        (152, -12),
    )
    P = lambda a, b: [round(cx + a * u[0] + b * n[0], 1), round(cy - a * u[1] - b * n[1], 1)]  # noqa: E731
    giro = [(math.cos(k * math.pi / 36), math.sin(k * math.pi / 36)) for k in range(73)]
    it = [
        dict(t='poly', pts=[P(172 * q[0], 36 * q[1]) for q in giro], w=2.6, c='force3', parte='s'),
        dict(t='arrow', p=[*P(-190, 0), *P(200, 0)], c='accent', w=2.8, parte='u'),
    ]
    for a, b in nuvola:
        it += [
            dict(t='line', p=[*P(a, b), *P(a, 0)], c='muted', w=1.4),
            dict(t='circle', p=[*P(a, b), 5], c='force'),
            dict(t='circle', p=[*P(a, 0), 4], c='force2', parte='v'),
        ]
    x, y = P(200, 0)
    it += [
        dict(t='text', p=[x + 14, y + 2], s='u', sub='1', size=19, c='accent', i=True, parte='u'),
        scritta(300, 150, T(en, 'sull’asse: le ombre', 'on the axis: the shadows'), 'force2', 15.5, parte='v'),
        scritta(96, 60, T(en, 'l’ellisse di S', 'the ellipse of S'), 'force3', 15.5, parte='s'),
    ]
    return dict(w=418, h=204, items=it)


TRE = (
    (0, 2, 10, 14, 11, 1, 0, 0, 0, 7, 15, 8, 16, 4, 0, 0, 0, 1, 1, 6, 15, 1, 0, 0, 0, 0, 0, 15, 9, 0, 0, 0)
    + (0, 0, 1, 16, 15, 9, 1, 0, 0, 0, 0, 1, 6, 15, 8, 0, 0, 2, 8, 4, 6, 15, 7, 0, 0, 2, 13, 16, 15, 9, 0, 0),
    (0, 1, 9, 13, 10, 3, 0, 0, 0, 5, 12, 10, 12, 7, 0, 0, 0, 4, 6, 7, 13, 5, 0, 0, 0, 0, 3, 11, 15, 3, 0, 0)
    + (0, 0, 0, 8, 11, 6, 1, 0, 0, 0, 2, 6, 5, 7, 5, 0, 0, 1, 9, 10, 8, 13, 9, 1, 0, 1, 9, 13, 14, 13, 6, 2),
    (0, 1, 12, 15, 12, 2, 0, 0, 0, 5, 13, 9, 15, 5, 0, 0, 0, 1, 3, 8, 13, 0, 0, 0, 0, 0, 0, 13, 12, 0, 0, 0)
    + (0, 0, 2, 15, 15, 10, 1, 0, 0, 0, 1, 3, 2, 14, 5, 0, 0, 1, 6, 2, 6, 16, 6, 0, 0, 1, 13, 15, 16, 9, 1, 0),
)


@fig
def ricettadiuntre(en):
    # una cifra nuova, rifatta con cinque e con venti dosi; sotto, le prime dieci dosi
    dosi = (-16.3, 7.4, -11.5, -8.0, -3.1, -1.6, 8.2, 9.3, -8.4, 5.9)
    it = []
    nomi = (
        (T(en, 'originale', 'original'), 'force3', None),
        (T(en, '5 dosi', '5 doses'), 'force', 'r'),
        (T(en, '20 dosi', '20 doses'), 'force', 'r'),
    )
    for k, (toni, (nome, c, parte)) in enumerate(zip(TRE, nomi, strict=True)):
        x0 = 28 + 134 * k
        altro = {'parte': parte} if parte else {}
        for i, t in enumerate(toni):
            if t < 2:
                continue
            lato = round(12 * math.sqrt(t / 16), 1)
            x = x0 + 13 * (i % 8) + (13 - lato) / 2
            y = 8 + 13 * (i // 8) + (13 - lato) / 2
            it.append(dict(t='rect', p=[round(x, 1), round(y, 1), lato, lato], c=c, r=1, **altro))
        it.append(scritta(x0 + 52, 130, nome, c, 15, **altro))
    it.append(dict(t='line', p=[96, 178, 340, 178], c='muted', w=1.4))
    for k, d in enumerate(dosi):
        h = abs(d) * 1.7
        it.append(
            dict(
                t='rect',
                p=[102 + 24 * k, round(178 - h if d > 0 else 178, 1), 16, round(h, 1)],
                c='force2',
                r=1,
                parte='t',
            )
        )
    it.append(scritta(88, 183, T(en, 'le dosi', 'the doses'), 'force2', 15, a='end', parte='t'))
    return dict(w=424, h=212, items=it)


@fig
def rigadelcaso(en):
    # gli autovalori dei vini e quelli delle stesse colonne mescolate
    veri = (4.706, 2.497, 1.446, 0.919, 0.853, 0.642, 0.551, 0.348, 0.289, 0.251, 0.226, 0.169, 0.103)
    caso = (1.577, 1.426, 1.34, 1.23, 1.165, 1.097, 1.034, 0.965, 0.883, 0.831, 0.772, 0.731, 0.668)
    p = Piano(34, 178, 28, 34)
    it = [dict(t='line', p=[40, 178, 408, 178], c='muted', w=1.6)]
    for k, v in enumerate(veri):
        tieni = v > caso[k]
        it += [
            dict(
                t='rect',
                p=[p.X(k + 0.6), p.Y(v), 20, round(178 - p.Y(v), 1)],
                c='force' if tieni else 'muted',
                r=1,
                parte='l',
            ),
            scritta(p.X(k + 0.6) + 10, 196, str(k + 1), 'muted', 13.5),
        ]
    it += [
        p.spezzata([(k + 0.95, v) for k, v in enumerate(caso)], 'accent', 3, parte='c'),
        *[p.punto(k + 0.95, v, 'accent', 3.6, parte='c') for k, v in enumerate(caso)],
        scritta(p.X(1.6), p.Y(4.3), segno(en, 4.71), 'force', 15.5, a='start', parte='l'),
        scritta(p.X(2.7), p.Y(2.3), segno(en, 2.50), 'force', 15.5, a='start', parte='l'),
        scritta(p.X(7), p.Y(1.9), T(en, 'colonne mescolate', 'shuffled columns'), 'accent', 15.5, a='start', parte='c'),
        scritta(224, 216, T(en, 'componente', 'component'), 'muted', 14),
    ]
    return dict(w=418, h=224, items=it)


@fig
def duevicinanze(en):
    # come cala la vicinanza nei dati e sulla mappa, e dove finisce la stessa vicinanza
    p = Piano(44, 170, 74, 134)
    g = lambda d: math.exp(-d * d / 2)  # noqa: E731
    t = lambda d: 1 / (1 + d * d)  # noqa: E731
    h = 0.2
    dg, dt = math.sqrt(-2 * math.log(h)), math.sqrt(1 / h - 1)
    e = 0.8
    dge, dte = math.sqrt(-2 * math.log(e)), math.sqrt(1 / e - 1)
    it = [
        *p.assi(0, 4.7, 0, 1.08),
        p.curva(g, 0, 4.6, 'force', 3.4, parte='p'),
        p.curva(t, 0, 4.6, 'force2', 3.4, parte='q'),
        dict(t='arrow', p=[*p.p(dg, h), *p.p(dt, h)], c='accent', w=2.6, parte='c'),
        dict(t='arrow', p=[*p.p(dge, e), *p.p(dte, e)], c='accent', w=2.6, head=6, parte='c'),
        scritta(p.X(1.02), p.Y(0.72), T(en, 'nei dati', 'in the data'), 'force', 15.5, a='start', parte='p'),
        scritta(p.X(3.2), p.Y(0.17), T(en, 'sulla mappa', 'on the map'), 'force2', 15.5, a='start', parte='q'),
        scritta(
            p.X(2.1),
            p.Y(0.42),
            T(en, 'i lontani vanno più in là', 'the distant go farther'),
            'accent',
            14.5,
            a='start',
            parte='c',
        ),
        scritta(212, 194, T(en, 'distanza', 'distance'), 'muted', 14),
    ]
    return dict(w=420, h=202, items=it)


# ----------------------------------------------------------------- reti bayesiane


def nodo(x, y, s, c='force', largo=92, **altro):
    return [
        dict(t='rect', vuoto=True, p=[x - largo / 2, y - 15, largo, 30], c=c, r=8, **altro),
        scritta(x, y + 5, s, c, 14.5, **altro),
    ]


@fig
def retedelgiardino(en):
    # la rete del giardino, con la tabella dell'erba accanto ai suoi due genitori
    posti = {'N': (130, 26), 'I': (62, 86), 'P': (200, 86), 'E': (110, 150), 'S': (238, 150)}
    nomi = {
        'N': T(en, 'nuvole', 'clouds'),
        'I': T(en, 'irrigatore', 'sprinkler'),
        'P': T(en, 'pioggia', 'rain'),
        'E': T(en, 'erba', 'grass'),
        'S': T(en, 'strada', 'road'),
    }
    it = []
    for a, b in ('NI', 'NP', 'IE', 'PE', 'PS'):
        (x1, y1), (x2, y2) = posti[a], posti[b]
        vivo = b == 'E'
        it.append(
            dict(
                t='arrow',
                p=[x1, y1 + 16, x2, y2 - 17],
                c='accent' if vivo else 'muted',
                w=2.4,
                parte='t' if vivo else 'c',
            )
        )
    for k, (x, y) in posti.items():
        vivo = k in 'IPE'
        it += nodo(x, y, nomi[k], 'accent' if k == 'E' else 'force', 86, parte='t' if vivo else 'c')
    righe = (
        (T(en, 'I  P', 'I  P'), T(en, 'erba bagnata', 'wet grass')),
        ('0  0', segno(en, 0.02)),
        ('0  1', segno(en, 0.90)),
        ('1  0', segno(en, 0.85)),
        ('1  1', segno(en, 0.98)),
    )
    for k, (a, b) in enumerate(righe):
        y = 48 + 26 * k
        it += [
            scritta(318, y, a, 'muted' if k == 0 else 'ax', 14.5, parte='t'),
            scritta(384, y, b, 'muted' if k == 0 else 'accent', 13.5 if k == 0 else 15.5, parte='t'),
        ]
    it.append(dict(t='line', p=[296, 56, 432, 56], c='muted', w=1.2, parte='t'))
    return dict(w=440, h=178, items=it)


@fig
def trepassaggi(en):
    # catena, fonte comune, scontro: che cosa succede conoscendo il nodo di mezzo
    it = []
    for k, (nome, sinistra, destra, chiude, parte) in enumerate(
        (
            (T(en, 'catena', 'chain'), 1, 1, True, 'd'),
            (T(en, 'fonte comune', 'common source'), -1, 1, True, 'd'),
            (T(en, 'scontro', 'collision'), 1, -1, False, 's'),
        )
    ):
        y = 42 + 62 * k
        c = 'force' if chiude else 'force2'
        it.append(scritta(66, y + 5, nome, c, 15, parte=parte))
        for j, s in enumerate('ABC'):
            noto = s == 'B'
            it += [
                dict(t='circle', p=[152 + 66 * j, y, 14], c='accent' if noto else c, vuoto=True, parte=parte),
                scritta(152 + 66 * j, y + 6, s, 'ax', 16, i=True, parte=parte),
            ]
        for j, verso in enumerate((sinistra, destra)):
            x1, x2 = 152 + 66 * j + 17, 152 + 66 * (j + 1) - 17
            it.append(dict(t='arrow', p=[x1, y, x2, y] if verso > 0 else [x2, y, x1, y], c=c, w=2.4, parte=parte))
        it.append(
            scritta(
                318,
                y + 5,
                T(en, 'B noto: chiuso', 'B known: closed') if chiude else T(en, 'B noto: aperto', 'B known: open'),
                c,
                15,
                a='start',
                parte=parte,
            )
        )
    return dict(w=440, h=190, items=it)


@fig
def nodoeliminato(en):
    # sommare su un nodo: i suoi vicini si ritrovano nella stessa tabella
    it = []
    for x0, eliminato in ((0, False), (222, True)):
        posti = {'A': (x0 + 34, 40), 'B': (x0 + 34, 140), 'x': (x0 + 96, 90), 'C': (x0 + 158, 90)}
        if eliminato:
            t = [posti[k] for k in 'ABC']
            it.append(dict(t='poly', pts=[list(v) for v in t], close=True, w=3.4, c='accent', parte='g'))
        else:
            for k in 'ABC':
                it.append(dict(t='line', p=[*posti['x'], *posti[k]], c='force', w=3))
        for k, (x, y) in posti.items():
            if k == 'x' and eliminato:
                it.append(dict(t='circle', vuoto=True, p=[x, y, 15], c='muted'))
            else:
                it.append(dict(t='circle', vuoto=True, p=[x, y, 15], c='force2' if k == 'x' else 'force'))
            it.append(scritta(x, y + 6, k, 'muted' if k == 'x' and eliminato else 'ax', 16, i=True))
    it += [
        dict(t='arrow', p=[188, 90, 226, 90], c='ax', w=2.6),
        scritta(96, 184, T(en, 'x compare in tre tabelle', 'x appears in three tables'), 'force2', 14.5),
        scritta(318, 184, T(en, 'una tabella nuova: 8 righe', 'one new table: 8 rows'), 'accent', 14.5, parte='g'),
    ]
    return dict(w=424, h=196, items=it)


@fig
def filanascosta(en):
    # stati nascosti in alto, segni visibili in basso; un passo di aggiornamento
    it = []
    for k in range(4):
        x = 56 + 104 * k
        qui = k == 2
        altro = {'parte': 'a'} if qui else {}
        it += [
            dict(t='circle', vuoto=True, p=[x, 60, 19], c='accent' if qui else 'force', **altro),
            dict(t='text', p=[x, 66], s='z', sub=('t−2', 't−1', 't', 't+1')[k], size=15, c='ax', i=True, **altro),
            dict(
                t='rect',
                vuoto=True,
                p=[x - 19, 130, 38, 34],
                c='force2' if k < 3 else 'muted',
                r=5,
                **({'parte': 'm'} if qui else {}),
            ),
            dict(t='text', p=[x, 152], s='x', sub=('t−2', 't−1', 't', 't+1')[k], size=15, c='ax', i=True),
            dict(
                t='arrow',
                p=[x, 81, x, 128],
                c='force2' if qui else 'muted',
                w=3 if qui else 1.8,
                **({'parte': 'm'} if qui else {}),
            ),
        ]
        if k:
            it.append(
                dict(
                    t='arrow',
                    p=[x - 84, 60, x - 21, 60],
                    c='force' if qui else 'muted',
                    w=3 if qui else 1.8,
                    **({'parte': 'p'} if qui else {}),
                )
            )
    it += [
        scritta(212, 26, T(en, 'stati nascosti', 'hidden states'), 'muted', 14.5),
        scritta(212, 190, T(en, 'segni visibili', 'visible signs'), 'muted', 14.5),
        scritta(212, 48, T(en, 'scambi', 'swaps'), 'force', 13.5, parte='p'),
        scritta(276, 108, T(en, 'indizio', 'clue'), 'force2', 14.5, a='start', parte='m'),
    ]
    return dict(w=424, h=200, items=it)
