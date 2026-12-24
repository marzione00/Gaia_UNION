#!/usr/bin/env python3
"""Draws one computed figure in a teaching module of each unit of mathematics.

The units of mathematics have no chapter in the book of the galaxy, so tools/figure/figure_moduli.py finds nothing for them.
Each figure here comes from the numbers of the section it closes: curves are sampled from their function, points and
crossings are solved, and `verifica` compares what the text states with what is drawn. Identifiers start with
`calcolo-`, which tells these figures from the text: the tool removes them and writes them again.

  python3 tools/figure/figure_matematica.py            writes the figures into the modules
  python3 tools/figure/figure_matematica.py --check    exits with an error if a module differs

After writing, run `node scripts/indici/moduli.mjs` and `node scripts/documenti/varieta-moduli.mjs`. Only the standard library."""

import json
import sys
from math import acos, comb, cos, exp, log2, pi, sin, sqrt
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from figure_moduli import MODULES, module_sections  # noqa: E402


def verifica(calcolato, scritto, tolleranza):
    """The number of the text and the number of the drawing are the same."""
    assert abs(calcolato - scritto) <= tolleranza, (calcolato, scritto)


def it(v):
    """A number as Italian writes it."""
    s = f'{v:g}'.replace('.', ',')
    return s.replace('-', '−')


class Piano:
    """A plane of data coordinates inside a figure: x from x0 to x1, y from y0 to y1."""

    def __init__(self, x, y, w=560, h=320, margini=(52, 22, 28, 40)):
        self.w, self.h, self.items = w, h, []
        (self.x0, self.x1), (self.y0, self.y1) = x, y
        self.l, self.r, self.t, self.b = margini[0], w - margini[1], margini[2], h - margini[3]

    def X(self, x):
        return self.l + (x - self.x0) / (self.x1 - self.x0) * (self.r - self.l)

    def Y(self, y):
        return self.b - (y - self.y0) / (self.y1 - self.y0) * (self.b - self.t)

    def add(self, **k):
        self.items.append({a: v for a, v in k.items() if v is not None})
        return self

    def assi(self, nx, ny, xt=(), yt=(), a=(None, None), sopra=False):
        """The axes, through the origin when it is in the plane, with their names and marks."""
        ax = a[0] if a[0] is not None else min(max(0, self.x0), self.x1)
        ay = a[1] if a[1] is not None else min(max(0, self.y0), self.y1)
        self.add(t='arrow', p=[self.l - 4, r2(self.Y(ay)), self.r + 14, r2(self.Y(ay))], c='ax', w=1.4, head=9)
        self.add(t='arrow', p=[r2(self.X(ax)), self.b + 4, r2(self.X(ax)), self.t - 14], c='ax', w=1.4, head=9)
        self.testo(nx, px=(self.r + 14, self.Y(ay) + (-12 if sopra else 34 if xt else 20)), a='end', size=13)
        self.testo(ny, px=(self.X(ax) + 9, self.t - 6), a='start', size=13)
        for v in xt:
            v, s = v if isinstance(v, tuple) else (v, it(v))
            self.add(t='line', p=[r2(self.X(v)), r2(self.Y(ay)), r2(self.X(v)), r2(self.Y(ay) + 5)], c='ax')
            self.testo(s, px=(self.X(v), self.Y(ay) + 19), c='muted', size=12)
        for v in yt:
            v, s = v if isinstance(v, tuple) else (v, it(v))
            self.add(t='line', p=[r2(self.X(ax) - 5), r2(self.Y(v)), r2(self.X(ax)), r2(self.Y(v))], c='ax')
            self.testo(s, px=(self.X(ax) - 9, self.Y(v) + 4), c='muted', size=12, a='end')
        return self

    def curva(self, f, a=None, b=None, c='force2', n=90, dash=None, w=None):
        a, b = self.x0 if a is None else a, self.x1 if b is None else b
        return self.linea([(a + (b - a) * k / n, f(a + (b - a) * k / n)) for k in range(n + 1)], c, dash, w or 2.4)

    def linea(self, punti, c='ax', dash=None, w=1.6, fill=None, close=None):
        return self.add(
            t='poly',
            pts=[[r2(self.X(x)), r2(self.Y(y))] for x, y in punti],
            c=c,
            w=w,
            dash=dash,
            fill=fill,
            close=close,
        )

    def freccia(self, a, b, c='force', w=2.4):
        return self.add(t='arrow', p=[r2(self.X(a[0])), r2(self.Y(a[1])), r2(self.X(b[0])), r2(self.Y(b[1]))], c=c, w=w)

    def punto(self, x, y, c='force', r=4.5):
        return self.add(t='circle', p=[r2(self.X(x)), r2(self.Y(y)), r], c=c)

    def testo(self, s, p=None, dx=0, dy=0, px=None, c='ax', size=13, a='middle', i=None):
        x, y = px or (self.X(p[0]) + dx, self.Y(p[1]) + dy)
        return self.add(t='text', p=[r2(x), r2(y)], s=s, c=c, size=size, a=a, i=i)

    def spec(self):
        return {'w': self.w, 'h': self.h, 'items': self.items}


def r2(v):
    return round(v, 2)


FIGURE = {}
# Resistance, inductance and capacity of the beacon in math-p12/02.
FARO = 25, 1e-3, 400e-12


def figura(unita, modulo, sezione, didascalia):
    """Registers a figure: the unit, the number of the module, the section and the caption."""

    def segna(f):
        assert unita not in FIGURE
        FIGURE[unita] = (modulo, sezione, didascalia, f)
        return f

    return segna


@figura(
    'math-a',
    '01',
    'quadro',
    "Il fondale $h(x)=-\\tfrac12x^3+\\tfrac32x-1$. In $x=-2$, zero semplice, il grafico attraversa il livello dell'acqua; in $x=1$, zero doppio, lo sfiora. La profondità massima fra la riva e la barra è di due metri, in $x=-1$.",
)
def fondale():
    h = lambda x: -0.5 * x**3 + 1.5 * x - 1
    for x, y in ((-2, 0), (1, 0), (-1, -2), (0, -1), (2, -2)):
        verifica(h(x), y, 1e-12)
    P = Piano((-2.7, 2.5), (-4.4, 5))
    P.linea([(-2.7, 0), (2.5, 0), (2.5, -4.4), (-2.7, -4.4)], 'body', fill=1, close=1, w=0)
    P.assi('x (centinaia di metri)', 'h (m)', (-2, -1, (1, '1'), 2), (-4, -2, 2, 4), sopra=True).curva(h, -2.6, 2.4)
    P.punto(-2, 0).punto(1, 0).punto(-1, -2, 'force3')
    P.testo('attraversa', (-2, 0), 12, -12, a='start', c='force').testo('sfiora', (1, 0), -14, -12, c='force').testo(
        '−2 m', (-1, -2), 0, 20, c='force3'
    )
    return P


@figura(
    'math-b',
    '01',
    'bisezione',
    'I primi quattro passi della bisezione per $f(x)=x^3-x-1$ su $[1;2]$. Sotto il grafico stanno gli intervalli conservati, ciascuno lungo la metà del precedente; la linea tratteggiata indica la radice, circa $1{,}3247$.',
)
def bisezione():
    f = lambda x: x**3 - x - 1
    a, b, righe = 1.0, 2.0, [(1.0, 2.0)]
    for m, v in ((1.5, 0.875), (1.25, -0.297), (1.375, 0.225), (1.3125, -0.052)):
        verifica((a + b) / 2, m, 1e-12)
        verifica(f(m), v, 6e-4)
        a, b = (a, m) if f(m) > 0 else (m, b)
        righe.append((a, b))
    for _ in range(60):
        a, b = (a, (a + b) / 2) if f((a + b) / 2) > 0 else ((a + b) / 2, b)
    P = Piano((0.93, 2.07), (-1.6, 5.4), h=430, margini=(52, 26, 28, 170))
    P.assi('x', 'f(x)', ((1, '1'), 1.25, 1.5, 1.75, 2), (-1, 1, 3, 5), a=(0.93, 0)).curva(f, 0.97, 2.02)
    P.add(t='line', p=[r2(P.X(a)), r2(P.Y(0)), r2(P.X(a)), 404], c='force', dash=1)
    for k, (u, v) in enumerate(righe):
        y = 288 + 26 * k
        P.add(t='line', p=[r2(P.X(u)), y, r2(P.X(v)), y], c='force3', w=4)
        for x in (u, v):
            P.add(t='line', p=[r2(P.X(x)), y - 6, r2(P.X(x)), y + 6], c='force3')
        P.testo(
            'partenza' if not k else f'passo {k}',
            px=(P.X(2.05) if k else P.X(1) - 8, y + 4),
            a='end',
            c='muted',
            size=12,
        )
    P.testo('radice', px=(P.X(a), 420), c='force')
    P.punto(a, 0)
    return P


@figura(
    'math-c01',
    '01',
    'operazioni',
    'I campi di temperatura dei due termometri e le tre operazioni. Un cerchio pieno indica un estremo incluso, uno vuoto un estremo escluso.',
)
def intervalli():
    P = Piano((-90, 20), (0, 1), h=262, margini=(92, 26, 20, 40))
    P.add(t='arrow', p=[P.l - 6, 226, P.r + 16, 226], c='ax', w=1.4, head=9).testo('°C', px=(P.r + 14, 214), a='end')
    for v in (-80, -50, -20, 0, 10):
        P.add(t='line', p=[r2(P.X(v)), 222, r2(P.X(v)), 231], c='ax').testo(it(v), px=(P.X(v), 246), c='muted', size=12)
        P.add(t='line', p=[r2(P.X(v)), 24, r2(P.X(v)), 222], c='muted', w=0.7, dash=1) if v else None
    for k, (nome, a, b, ia, ib, c) in enumerate(
        (
            ('A', -80, -20, 1, 1, 'force2'),
            ('B', -50, 10, 0, 1, 'force'),
            ('A ∩ B', -50, -20, 0, 1, 'force3'),
            ('A ∪ B', -80, 10, 1, 1, 'force3'),
            ('A \\ B', -80, -50, 1, 1, 'force3'),
        )
    ):
        y = 34 + 40 * k
        P.testo(nome, px=(P.l - 22, y + 5), a='end', c=c, size=14, i=False)
        P.add(t='line', p=[r2(P.X(a)), y, r2(P.X(b)), y], c=c, w=4)
        for x, pieno in ((a, ia), (b, ib)):
            P.add(t='circle', p=[r2(P.X(x)), y, 6], c=c if pieno else 'body')
            if not pieno:
                P.add(
                    t='poly',
                    pts=[[r2(P.X(x) + 6 * cos(q * pi / 12)), r2(y + 6 * sin(q * pi / 12))] for q in range(25)],
                    c=c,
                    w=2,
                )
    return P


@figura(
    'math-c02',
    '02',
    'quadrato',
    'Il quadrato di lato $a+b$ si divide in un quadrato $a^2$, due rettangoli $ab$ e un quadrato $b^2$. Le due regioni $ab$ sono il doppio prodotto.',
)
def quadrato():
    P, a, b, x, y = Piano((0, 1), (0, 1), w=420, h=330), 175, 80, 90, 40
    for dx, dy, w, h, s, c in (
        (0, 0, a, a, 'a²', 'body'),
        (a, 0, b, a, 'ab', 'force'),
        (0, a, a, b, 'ab', 'force'),
        (a, a, b, b, 'b²', 'force3'),
    ):
        q = [[x + dx, y + dy], [x + dx + w, y + dy], [x + dx + w, y + dy + h], [x + dx, y + dy + h]]
        P.add(t='poly', pts=q, c=c, close=1, w=2).testo(
            s, px=(x + dx + w / 2, y + dy + h / 2 + 6), size=20 if w + h > 200 else 17, i=True
        )
    for s, u in (('a', a / 2), ('b', a + b / 2)):
        P.testo(s, px=(x + u, y - 12), size=17, i=True, c='muted').testo(
            s, px=(x - 18, y + u + 5), size=17, i=True, c='muted'
        )
    P.testo('(a + b)² = a² + 2ab + b²', px=(x + (a + b) / 2, y + a + b + 26), size=15)
    return P


@figura(
    'math-c03',
    '01',
    'quadrata',
    "L'equazione $x^2=25$ ha due soluzioni, $5$ e $-5$, perché la retta $y=25$ incontra la parabola in due punti. Il simbolo $\\sqrt{25}$ indica soltanto quella positiva.",
)
def radice():
    P = Piano((-6.6, 6.6), (-3, 40))
    P.assi('x', 'y', (-5, 5), ((10, '10'),)).curva(lambda x: x * x, -6.2, 6.2)
    P.linea([(-6.6, 25), (6.6, 25)], 'force', dash=1, w=2).testo('y = 25', (6.4, 25), 0, -8, a='end', c='force').testo(
        'y = x²', (5.6, 36), -10, 0, a='end', c='force2'
    )
    for x in (-5, 5):
        P.linea([(x, 0), (x, 25)], 'force3', dash=1).punto(x, 25, 'force3')
    return P.testo('√25 = 5', (5, 0), -8, -10, a='end', c='force3').testo(
        '−√25 = −5', (-5, 0), 8, -10, a='start', c='force3'
    )


@figura(
    'math-c04',
    '02',
    'discriminante',
    "La parabola $y=x^2-20x+A$ per tre aree della piattaforma. Con $A=96$ taglia l'asse in 8 e in 12, con $A=100$ lo tocca in 10, con $A=110$ resta tutta sopra: con 40 metri di telaio quell'area è irraggiungibile.",
)
def discriminante():
    P = Piano((4.6, 15.4), (-7, 27))
    P.assi('x (m)', 'y', (6, 8, 10, 12, 14), (0, 10, 20), a=(4.6, 0))
    for A, c, d in ((96, 'force3', 16), (100, 'force2', 0), (110, 'force', -40)):
        verifica(400 - 4 * A, d, 0)
        f, m = (lambda x, A=A: x * x - 20 * x + A), sqrt(27 - (A - 100))
        P.curva(f, 10 - min(m, 5.2), 10 + min(m, 5.2), c).testo(
            f'A = {A}', (10, A - 100), 0, 18 if A == 96 else -9, c=c
        )
    return P.punto(8, 0, 'force3').punto(12, 0, 'force3').punto(10, 0, 'force2')


@figura(
    'math-c05',
    '02',
    'trinomio',
    "Il trinomio $x^2-x+0{,}21$ sull'intervallo dei lati possibili. È negativo o nullo fra le radici 0,3 e 0,7, estremi inclusi: sono i lati che danno una faccia di almeno 0,21 metri quadrati.",
)
def trinomio():
    f = lambda x: x * x - x + 0.21
    verifica(f(0.3), 0, 1e-12)
    verifica(f(0.7), 0, 1e-12)
    P = Piano((-0.06, 1.08), (-0.075, 0.235))
    P.assi('x (m)', 'y', (0.3, 0.7, (1, '1')), ((0.1, '0,1'), (0.2, '0,2'))).curva(f, 0, 1)
    P.add(t='line', p=[r2(P.X(0.3)), r2(P.Y(0)), r2(P.X(0.7)), r2(P.Y(0))], c='force3', w=5).punto(
        0.3, 0, 'force3', 6
    ).punto(0.7, 0, 'force3', 6)
    return (
        P.testo('+', (0.12, 0.035), size=20, c='force')
        .testo('+', (0.88, 0.035), size=20, c='force')
        .testo('−', (0.5, -0.028), size=22, c='force3')
    )


@figura(
    'math-c06',
    '01',
    'potenza',
    "Le funzioni $x^2$ e $2^x$ coincidono per $x=2$ e per $x=4$. Fra i due punti sta sopra il quadrato; oltre il secondo l'esponenziale passa in testa e vi resta.",
)
def potenza():
    P = Piano((-0.3, 6.3), (-3, 42))
    P.assi('x', 'y', ((1, '1'), 2, 3, 4, 5, 6), (10, 20, 30, 40)).curva(lambda x: x * x, 0, 6.2, 'force').curva(
        lambda x: 2**x, -0.3, 5.35
    )
    for x in (2, 4):
        P.punto(x, x * x, 'force3')
    return (
        P.testo('(2; 4)', (2, 4), -8, -10, a='end', c='force3')
        .testo('(4; 16)', (4, 16), -10, -8, a='end', c='force3')
        .testo('2ˣ', (5.2, 2**5.2), -12, 0, a='end', c='force2', size=16)
        .testo('x²', (6.05, 6.05**2), -4, 26, a='start', c='force', size=16)
    )


@figura(
    'math-c07',
    '03',
    'posizione',
    'La circonferenza di centro $(30;20)$ e raggio 12 metri con le due passerelle. La prima, a distanza 12 dal centro, è tangente nel punto $(37{,}2;29{,}6)$; la seconda, a distanza 14, resta esterna.',
)
def tangente():
    d = lambda c: abs(3 * 30 + 4 * 20 - c) / 5
    verifica(d(230), 12, 1e-12)
    verifica(d(240), 14, 1e-12)
    T = (30 + 12 * 3 / 5, 20 + 12 * 4 / 5)
    verifica(3 * T[0] + 4 * T[1], 230, 1e-9)
    P = Piano((0, 64), (0, 40), w=600, h=400, margini=(46, 24, 28, 44))
    P.assi('x (m)', 'y (m)', (10, 20, 30, 40, 50, 60), (10, 20, 30, 40))
    P.linea([(30 + 12 * cos(k * pi / 40), 20 + 12 * sin(k * pi / 40)) for k in range(81)], 'force2', w=2.4)
    for c, col, nome, x in ((230, 'force', 'tangente', 58), (240, 'force3', 'esterna', 62)):
        P.linea([(max(0, (c - 160) / 3), (c - 3 * max(0, (c - 160) / 3)) / 4), (64, (c - 192) / 4)], col, w=2.2)
    P.testo('tangente', (55, 65 / 4), -8, 24, c='force', a='end').testo(
        'esterna', (55, 75 / 4), 6, -12, c='force3', a='start'
    )
    P.linea([(30, 20), T], 'ax', dash=1).punto(30, 20, 'ax', 3.5).punto(*T)
    return (
        P.testo('12 m', (33.6, 24.8), 10, 10, a='start', size=12)
        .testo('(30; 20)', (30, 20), 0, 20, c='muted', size=12)
        .testo('(37,2; 29,6)', T, 8, -12, a='start', c='force', size=12)
    )


@figura(
    'math-c08',
    '02',
    'traslazioni',
    'La parabola $y=x^2$ e la sua traslata $y=(x-2)^2+1$, due unità a destra e una in alto. Il vertice passa da $(0;0)$ a $(2;1)$, e ogni altro punto compie lo stesso spostamento.',
)
def traslazione():
    P = Piano((-2.6, 4.8), (-0.6, 6.4))
    P.assi('x', 'y', (-2, -1, (1, '1'), 2, 3, 4), (2, 4)).curva(lambda x: x * x, -2.45, 2.45).curva(
        lambda x: (x - 2) ** 2 + 1, -0.25, 4.25, 'force'
    )
    P.freccia((0, 0), (2, 1), 'force3').freccia((-1, 1), (1, 2), 'force3').freccia((-2, 4), (0, 5), 'force3').punto(
        0, 0, 'force2'
    ).punto(2, 1)
    return P.testo('y = x²', (-2.4, 5.6), 12, 0, a='start', c='force2').testo(
        'y = (x − 2)² + 1', (4.1, 5.5), -14, 0, a='end', c='force'
    )


@figura(
    'math-c09',
    '03',
    'disequazione',
    "L'altezza dell'acqua $h(t)=2+1{,}5\\cos(\\omega t-\\varphi)$ in un ciclo di 17,4 ore. Le barre verdi sull'asse segnano le due finestre in cui $h\\le1$: la prima va da circa 8,94 a circa 13,60 ore, attorno alla bassa marea.",
)
def marea():
    om, fi, beta = 2 * pi / 17.4, 0.927, acos(-2 / 3)
    h = lambda t: 2 + 1.5 * cos(om * t - fi)
    a, b = (fi + beta) / om, (fi + 2 * pi - beta) / om
    verifica(a, 8.94, 0.012)
    verifica(b, 13.60, 0.012)
    verifica(h(11), 0.5, 0.03)
    verifica(h(6), 2.5, 0.03)
    P = Piano((0, 32), (0, 3.9), w=620)
    P.assi('t (ore)', 'h (m)', (6, 12, 18, 24, 30), ((1, '1'), 2, 3)).curva(h, 0, 31.5, n=160).linea(
        [(0, 1), (31.5, 1)], 'force', dash=1
    )
    for u, v in ((a, b), (a + 17.4, b + 17.4)):
        P.linea([(u, 1), (u, 0)], 'force3', dash=1).linea([(v, 1), (v, 0)], 'force3', dash=1).add(
            t='line', p=[r2(P.X(u)), r2(P.Y(0)), r2(P.X(v)), r2(P.Y(0))], c='force3', w=5
        ).punto(u, 1, 'force3', 4).punto(v, 1, 'force3', 4)
    return (
        P.testo('8,94', (a, 0), -6, -8, a='end', size=12, c='force3')
        .testo('13,60', (b, 0), 6, -8, a='start', size=12, c='force3')
        .testo('un metro', (17.6, 1), 0, -8, c='force', size=12)
    )


@figura(
    'math-c10',
    '03',
    'binomiale',
    'La distribuzione del numero di filtri difettosi in una scatola da dieci, con $p=0{,}06$. Le barre da due in su, in arancione, sommano circa 0,118: una scatola su otto. Oltre quattro difettosi le probabilità sono troppo piccole per comparire.',
)
def binomiale():
    q = [comb(10, k) * 0.06**k * 0.94 ** (10 - k) for k in range(11)]
    verifica(q[0], 0.539, 6e-4)
    verifica(q[1], 0.344, 6e-4)
    verifica(1 - q[0] - q[1], 0.118, 6e-4)
    P = Piano((-0.6, 6.6), (0, 0.62))
    P.assi('difettosi nella scatola', 'P(X = k)', tuple((k, str(k)) for k in range(7)), (0.2, 0.4, 0.6), a=(-0.6, 0))
    for k in range(7):
        if q[k] > 1e-3:
            P.linea(
                [(k - 0.32, 0), (k - 0.32, q[k]), (k + 0.32, q[k]), (k + 0.32, 0)],
                'force' if k > 1 else 'force2',
                w=2.4,
            )
            P.testo(f'{q[k]:.3f}'.replace('.', ','), (k, q[k]), 0, -7, size=12, c='force' if k > 1 else 'force2')
    return P


@figura(
    'math-c11',
    '02',
    'euclide',
    "Il telaio rettangolo in $C$, in scala. L'altezza $CH$ divide l'ipotenusa di 13 metri in due tratti di 9 e 4 metri e misura 6 metri; i tre triangoli $ABC$, $ACH$ e $CBH$ sono simili.",
)
def euclide():
    k, x, y = 34, 50, 246
    A, H, B, C = (x, y), (x + 9 * k, y), (x + 13 * k, y), (x + 9 * k, y - 6 * k)
    ac, bc = sqrt(9**2 + 6**2), sqrt(4**2 + 6**2)
    verifica(ac, 10.82, 0.005)
    verifica(bc, 7.21, 0.005)
    verifica(ac**2 + bc**2, 169, 1e-9)
    P = Piano((0, 1), (0, 1), w=560, h=310)
    P.add(t='poly', pts=[list(A), list(H), list(C)], c='force2', close=1, w=2.4).add(
        t='poly', pts=[list(H), list(B), list(C)], c='force', close=1, w=2.4
    ).add(t='line', p=[*C, *H], c='force3', w=2.6)
    P.add(t='poly', pts=[[H[0] - 13, y], [H[0] - 13, y - 13], [H[0], y - 13]], c='ax')
    u, v = ((A[0] - C[0]) / (ac * k), (A[1] - C[1]) / (ac * k)), ((B[0] - C[0]) / (bc * k), (B[1] - C[1]) / (bc * k))
    verifica(u[0] * v[0] + u[1] * v[1], 0, 1e-12)
    P.add(t='poly', pts=[[r2(C[0] + 13 * p), r2(C[1] + 13 * q)] for p, q in (u, (u[0] + v[0], u[1] + v[1]), v)], c='ax')
    for s, (px, py), dx, dy in (('A', A, -14, 6), ('B', B, 14, 6), ('H', H, 0, 20), ('C', C, 0, -9)):
        P.testo(s, px=(px + dx, py + dy), size=16, i=True)
    P.testo('9 m', px=((A[0] + H[0]) / 2, y + 20), c='force2').testo(
        '4 m', px=((B[0] + H[0]) / 2 + 6, y + 20), c='force'
    ).testo('6 m', px=(H[0] - 10, y - 88), a='end', c='force3')
    return (
        P.testo('10,82 m', px=((A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2 - 10), a='end', c='force2')
        .testo('7,21 m', px=((B[0] + C[0]) / 2 + 12, (B[1] + C[1]) / 2 - 4), a='start', c='force')
        .testo('13 m', px=((A[0] + B[0]) / 2, y + 44), c='muted')
    )


@figura(
    'math-p01',
    '02',
    'cammini',
    "Il cammino della scrittura (()())(). Ogni parentesi aperta è un passo in salita, ogni chiusa un passo in discesa; l'altezza conta le parentesi ancora aperte e torna a zero alla fine.",
)
def cammino():
    s, h, q = '(()())()', 0, [(0, 0)]
    for k, c in enumerate(s):
        h += 1 if c == '(' else -1
        assert h >= 0
        q.append((k + 1, h))
    assert h == 0
    P = Piano((0, 8), (0, 2.5), w=600, h=250, margini=(46, 26, 34, 58))
    P.assi('passi', 'altezza', tuple((k, '') for k in range(1, 9)), ((1, '1'), 2)).linea(q, 'force2', w=2.8)
    for k, c in enumerate(s):
        P.testo(c, (k + 0.5, 0), 0, 26, size=20, c='force3' if c == '(' else 'force')
    for p in q:
        P.punto(*p, 'force2', 4)
    return P


@figura(
    'math-p02',
    '02',
    'ottimo',
    "La regione ammessa del piano di semina, con i suoi cinque vertici, e tre rette di livello del raccolto $3x+4y$. L'ultima retta che tocca la regione passa per $(1{,}5;5{,}5)$, dove il raccolto vale 26,5.",
)
def ottimo():
    V = [(0, 0), (5, 0), (3, 4), (1.5, 5.5), (0, 6)]
    for (x, y), g in zip(V, (0, 15, 25, 26.5, 24)):
        assert 2 * x + y <= 10 and x + y <= 7 and x + 3 * y <= 18
        verifica(3 * x + 4 * y, g, 1e-12)
    P = Piano((0, 9.4), (0, 7.2), h=380)
    P.linea(V, 'body', fill=1, close=1, w=2).assi(
        'x, fagioli (decine di m²)', 'y, patate (decine di m²)', (2, 4, 6, 8), (2, 4, 6)
    )
    P.linea(V + [V[0]], 'force2', w=2.4)
    for g, c in ((12, 'muted'), (20, 'muted'), (26.5, 'force')):
        a, b = max(0, (g - 28.4) / 3), g / 3
        P.linea([(a, (g - 3 * a) / 4), (b, 0)], c, dash=None if c == 'force' else 1, w=2.4 if c == 'force' else 1.6)
        P.testo(it(g), (b, 0), 5, -10, a='start', c=c, size=12)
    for v in V[1:]:
        P.punto(*v, 'force' if v == (1.5, 5.5) else 'force2')
    return P.testo('(1,5; 5,5)', (1.5, 5.5), 10, -8, a='start', c='force').testo(
        '(3; 4)', (3, 4), -10, 8, a='end', c='force2', size=12
    )


@figura(
    'math-p03',
    '02',
    'radici',
    "Le tre soluzioni di $z^3=8$ stanno sulla circonferenza di raggio 2, a 120° l'una dall'altra: $2$, $-1+i\\sqrt3$ e $-1-i\\sqrt3$. Formano un triangolo equilatero, e una sola è reale.",
)
def radici():
    Z = [2 * complex(cos(2 * k * pi / 3), sin(2 * k * pi / 3)) for k in range(3)]
    for z, w in zip(Z, (2, complex(-1, sqrt(3)), complex(-1, -sqrt(3)))):
        verifica(abs(z - w), 0, 1e-12)
        verifica(abs(z**3 - 8), 0, 1e-12)
    P = Piano((-3, 3), (-2.6, 2.6), w=460, h=400, margini=(30, 30, 26, 26))
    P.assi('parte reale', 'parte immaginaria', ((1, '1'),), ())
    P.linea([(2 * cos(k * pi / 40), 2 * sin(k * pi / 40)) for k in range(81)], 'muted', w=1.6).linea(
        [(z.real, z.imag) for z in Z + Z[:1]], 'force2', dash=1
    )
    for z in Z:
        P.linea([(0, 0), (z.real, z.imag)], 'force', w=2.2).punto(z.real, z.imag, 'force', 5.5)
    P.add(t='arc', p=[r2(P.X(0)), r2(P.Y(0))], r=30, a=[0, 120], c='force3').testo(
        '120°', (0, 0), 30, -30, a='start', c='force3'
    )
    return (
        P.testo('2', (2, 0), 10, -10, a='start', size=15)
        .testo('−1 + i√3', (-1, sqrt(3)), -10, -6, a='end')
        .testo('−1 − i√3', (-1, -sqrt(3)), -10, 18, a='end')
    )


@figura(
    'math-p04',
    '03',
    'somme',
    "Le somme inferiore e superiore di $y=x^2$ su $[0;1]$ con dieci parti. La differenza fra le due vale esattamente 0,1, e l'area, $\\tfrac13$, sta in mezzo.",
)
def somme():
    L, U = sum((k / 10) ** 2 for k in range(10)) / 10, sum((k / 10) ** 2 for k in range(1, 11)) / 10
    verifica(U - L, 0.1, 1e-12)
    verifica(U, 1 / 3 + 1 / 20 + 1 / 600, 1e-12)
    P = Piano((0, 1.06), (0, 1.08), h=360)
    for k in range(10):
        a, b = k / 10, (k + 1) / 10
        P.linea([(a, 0), (a, b * b), (b, b * b), (b, 0)], 'force', w=1.4)
        if k:
            P.linea([(a, 0), (b, 0), (b, a * a), (a, a * a)], 'body', fill=1, close=1, w=1)
    P.assi('x', 'y', (0.2, 0.4, 0.6, 0.8, (1, '1')), (0.5, (1, '1'))).curva(lambda x: x * x, 0, 1.03)
    return (
        P.testo('somma superiore 0,385', (0.07, 0.86), a='start', c='force')
        .testo('somma inferiore 0,285', (0.07, 0.76), a='start', c='muted')
        .testo('y = x²', (0.07, 0.66), a='start', c='force2')
    )


@figura(
    'math-p05',
    '01',
    'pell',
    "Il ramo destro dell'iperbole $x^2-2y^2=1$ con le prime soluzioni intere, $(1,0)$, $(3,2)$ e $(17,12)$. La curva si avvicina alla retta $x=\\sqrt2\\,y$: per questo i rapporti $x/y$ approssimano $\\sqrt2$.",
)
def pell():
    x, y = 1, 0
    for a, b in ((3, 2), (17, 12), (99, 70), (577, 408)):
        x, y = 3 * x + 4 * y, 2 * x + 3 * y
        assert (x, y) == (a, b) and x * x - 2 * y * y == 1
    P = Piano((0, 19), (-1, 13.6), h=380)
    P.assi('x', 'y', (3, 17), (2, 12)).linea([(0, 0), (19, 19 / sqrt(2))], 'muted', dash=1)
    P.linea([(sqrt(1 + 2 * (13.2 * k / 90) ** 2), 13.2 * k / 90) for k in range(91)], 'force2', w=2.4)
    for p in ((3, 2), (17, 12)):
        P.linea([(p[0], 0), p, (0, p[1])], 'force', dash=1, w=1)
    for p in ((1, 0), (3, 2), (17, 12)):
        P.punto(*p)
    return (
        P.testo('(1, 0)', (1, 0), 0, 18, c='force')
        .testo('(3, 2)', (3, 2), 10, 14, a='start', c='force')
        .testo('(17, 12)', (17, 12), -8, -8, a='end', c='force')
        .testo('x = √2 y', (8, 8 / sqrt(2)), -10, -10, a='end', c='muted')
    )


@figura(
    'math-p06',
    '02',
    'decasteljau',
    "L'algoritmo di de Casteljau per $t=0{,}4$ su quattro punti di controllo. Ogni segmento si divide nello stesso rapporto, 0,4 e 0,6: tre punti, poi due, poi uno, che sta sulla curva. La curva resta dentro il poligono convesso dei controlli.",
)
def decasteljau():
    Q, t = [(0, 0), (1.5, 4), (5.5, 4.6), (8, 0.6)], 0.4
    media = lambda a, b, t: (a[0] * (1 - t) + b[0] * t, a[1] * (1 - t) + b[1] * t)
    bern = lambda t: tuple(sum(comb(3, i) * (1 - t) ** (3 - i) * t**i * p[j] for i, p in enumerate(Q)) for j in (0, 1))
    livelli = [Q]
    while len(livelli[-1]) > 1:
        q = livelli[-1]
        livelli.append([media(a, b, t) for a, b in zip(q, q[1:])])
    verifica(livelli[-1][0][0], bern(t)[0], 1e-12)
    verifica(livelli[-1][0][1], bern(t)[1], 1e-12)
    P = Piano((-0.4, 8.4), (-0.4, 5.1), h=350, margini=(20, 20, 24, 24))
    P.linea([bern(k / 60) for k in range(61)], 'force2', w=3)
    for q, c in zip(livelli[:3], ('muted', 'force3', 'accent')):
        P.linea(q, c, w=1.8)
        for p in q:
            P.punto(*p, c, 4.5)
    P.punto(*livelli[3][0], 'force', 6.5).testo('B(0,4)', livelli[3][0], 4, 24, c='force')
    for n, p, dx, dy in (('P₀', Q[0], 4, 21), ('P₁', Q[1], -12, -8), ('P₂', Q[2], 12, -8), ('P₃', Q[3], 0, 20)):
        P.testo(n, p, dx, dy, size=15, i=False)
    return P


@figura(
    'math-p07',
    '03',
    'entropia',
    "L'entropia di due esiti con probabilità $p$ e $1-p$. È massima, un bit, quando gli esiti sono equiprobabili, e tende a zero agli estremi, dove l'esito è quasi certo.",
)
def entropia():
    h = lambda p: -p * log2(p) - (1 - p) * log2(1 - p) if 0 < p < 1 else 0
    verifica(h(0.1), 0.469, 6e-4)
    verifica(h(0.2), 0.722, 6e-4)
    P = Piano((0, 1.05), (0, 1.12))
    P.assi('p', 'h(p) in bit', (0.1, 0.2, 0.5, (1, '1')), (0.5, (1, '1'))).linea(
        [(sin(k * pi / 240) ** 2, h(sin(k * pi / 240) ** 2)) for k in range(121)], 'force2', w=2.6
    )
    for p, s in ((0.1, '0,469'), (0.2, '0,722'), (0.5, '1')):
        P.linea([(p, 0), (p, h(p))], 'force', dash=1, w=1).punto(p, h(p)).testo(
            s,
            (p, h(p)),
            -9 if p < 0.5 else 0,
            -5 if p < 0.5 else -10,
            a='end' if p < 0.5 else 'middle',
            c='force',
            size=12,
        )
    return P


@figura(
    'math-p08',
    '01',
    'ragnatela',
    'La costruzione a ragnatela per la vasca, con $f(x)=(x+2)/3$ e partenza da zero. La spezzata sale fra la retta e la bisettrice verso il punto fisso 1; gli iterati sono $\\tfrac23$, $\\tfrac89$, $\\tfrac{26}{27}$.',
)
def ragnatela():
    f, x, q = (lambda x: (x + 2) / 3), 0.0, [(0, 0)]
    for v in (2 / 3, 8 / 9, 26 / 27, 80 / 81):
        q += [(x, f(x)), (f(x), f(x))]
        x = f(x)
        verifica(x, v, 1e-12)
    P = Piano((-0.06, 1.2), (-0.06, 1.2), w=460, h=420, margini=(46, 26, 28, 44))
    P.assi('x', 'y', ((2 / 3, '2/3'), (1, '1')), ((2 / 3, '2/3'), (1, '1'))).linea(
        [(-0.05, -0.05), (1.18, 1.18)], 'muted', w=2
    ).curva(f, -0.05, 1.18)
    P.linea(q, 'force', w=2.2).punto(1, 1, 'force3', 5.5)
    return (
        P.testo('y = x', (0.42, 0.42), 10, 14, a='start', c='muted')
        .testo('y = (x + 2)/3', (0.3, f(0.3)), 0, -22, c='force2')
        .testo('punto fisso', (1, 1), 10, 16, a='start', c='force3')
    )


@figura(
    'math-p09',
    '02',
    'gauss',
    "Il nucleo gaussiano a tre istanti, con il tempo in unità arbitrarie. L'area sotto ogni curva è 1: quando il tempo quadruplica la larghezza raddoppia e l'altezza si dimezza.",
)
def gauss():
    G = lambda x, t: exp(-x * x / (4 * t)) / sqrt(4 * pi * t)
    verifica(G(0, 1) / G(0, 4), 2, 1e-12)
    verifica(sum(G(-60 + 0.01 * k, 4) for k in range(12001)) * 0.01, 1, 1e-6)
    P = Piano((-9, 9), (0, 0.6))
    P.assi('x', 'G(x, t)', (-8, -4, 4, 8), ())
    for t, c, x, dy in ((0.25, 'force', 0.55, 0), (1, 'force2', 1.7, 0), (4, 'force3', 4.4, -4)):
        P.curva(lambda x, t=t: G(x, t), -9, 9, c, n=180).testo(f't = {it(t)}', (x, G(x, t)), 12, dy, a='start', c=c)
    return P


@figura(
    'math-p10',
    '03',
    'miste',
    'La percentuale media di gol in funzione della probabilità $p$ di tirare a sinistra, contro i due tuffi del portiere. La garanzia del tiratore è la linea più bassa, in evidenza, e ha il massimo dove le due rette si incontrano: $p=\\tfrac13$, con il 70 per cento.',
)
def miste():
    a, b = (lambda p: 80 - 30 * p), (lambda p: 60 + 30 * p)
    verifica(a(1 / 3), 70, 1e-12)
    verifica(b(1 / 3), 70, 1e-12)
    P = Piano((0, 1.06), (44, 96))
    P.assi('p', 'gol per cento', ((0, '0'), (1 / 3, '1/3'), (1, '1')), (50, 60, 70, 80, 90), a=(0, 44)).curva(
        a, 0, 1, 'force', n=1, w=1.8
    ).curva(b, 0, 1, 'force2', n=1, w=1.8)
    P.linea([(0, 60), (1 / 3, 70), (1, 50)], 'force3', w=5).linea([(1 / 3, 44), (1 / 3, 70)], 'ax', dash=1).punto(
        1 / 3, 70, 'ax', 5
    )
    return (
        P.testo('tuffo a sinistra', (0.03, a(0.03)), 0, -11, a='start', c='force')
        .testo('tuffo a destra', (0.8, b(0.8)), -10, -10, a='end', c='force2')
        .testo('garanzia', (0.1, 62.9), 10, 20, a='start', c='force3')
    )


@figura(
    'math-p11',
    '02',
    'calibrazione',
    "La retta di calibrazione adattata alle cinque soluzioni note, $A=0{,}0122+0{,}04314\\,x$. Un campione con assorbanza 0,530 corrisponde a circa 12 micromoli per litro, dentro l'intervallo degli standard.",
)
def calibrazione():
    X, A = (0, 5, 10, 15, 20), (0.012, 0.226, 0.447, 0.659, 0.874)
    mx, ma = sum(X) / 5, sum(A) / 5
    m = sum((x - mx) * (y - ma) for x, y in zip(X, A)) / sum((x - mx) ** 2 for x in X)
    b = ma - m * mx
    verifica(m, 0.04314, 1e-5)
    verifica(b, 0.0122, 1e-4)
    x = (0.530 - b) / m
    verifica(x, 12, 0.05)
    P = Piano((0, 22), (0, 1))
    P.assi('concentrazione (µmol/L)', 'assorbanza A', (5, 10, 15, 20), (0.2, 0.4, 0.6, 0.8)).curva(
        lambda x: b + m * x, 0, 21.4, n=1
    )
    P.linea([(0, 0.53), (x, 0.53), (x, 0)], 'force3', dash=1, w=2)
    for p in zip(X, A):
        P.punto(*p, 'force', 5)
    return P.testo('campione 0,530', (0.6, 0.53), 0, -8, a='start', c='force3').testo(
        '12,0', (x, 0), 6, -8, a='start', c='force3'
    )


@figura(
    'math-p12',
    '02',
    'larghezza',
    "L'ampiezza della corrente del faro in funzione della frequenza. Il massimo è di 80 milliampere; fra le due frequenze di metà potenza, 249,7 e 253,6 chilohertz, la corrente supera il massimo diviso per $\\sqrt2$.",
)
def risonanza():
    R, L, C = FARO
    f0 = 1 / (2 * pi * sqrt(L * C))
    I = lambda k: 1e3 * 2 / sqrt(R * R + (2 * pi * k * 1e3 * L - 1 / (2 * pi * k * 1e3 * C)) ** 2)
    a, b = ((s * R / (2 * L) + sqrt(R * R / (4 * L * L) + 1 / (L * C))) / (2e3 * pi) for s in (-1, 1))
    verifica(a, 249.7, 0.06)
    verifica(b, 253.6, 0.06)
    verifica(f0 / (b - a) / 1e3, 63, 0.6)
    verifica(I(f0 / 1e3), 80, 1e-6)
    verifica(I(a), 80 / sqrt(2), 1e-6)
    P = Piano((236, 268), (0, 94))
    P.assi('frequenza (kHz)', 'corrente (mA)', (240, 245, 250, 255, 260, 265), (20, 40, 60, 80), a=(236, 0)).curva(
        I, 236, 267.5, n=250
    )
    P.linea([(a, I(a)), (b, I(b))], 'force', w=2.4)
    for v in (a, b):
        P.linea([(v, 0), (v, I(v))], 'force', dash=1).punto(v, I(v))
    return (
        P.testo('249,7', (a, I(a)), -10, 4, a='end', c='force')
        .testo('253,6', (b, I(b)), 10, 4, a='start', c='force')
        .testo('larghezza R/L', (256.6, 45), 0, 0, a='start', c='force')
    )


def senza(lines):
    """A module without the figures of this tool and the blank line before each."""
    out, k = [], 0
    while k < len(lines):
        if lines[k].startswith('::: figura calcolo-'):
            if out and not out[-1]:
                out.pop()
            while lines[k].strip() != ':::':
                k += 1
        else:
            out.append(lines[k])
        k += 1
    return out


def scritto(unita):
    """The path and the text of the module of a unit, with its figure at the end of the section."""
    modulo, sezione, didascalia, disegna = FIGURE[unita]
    path = next((MODULES / unita).glob(modulo + '-*.md'))
    lines = senza(path.read_text(encoding='utf8').split('\n'))
    at = next(s['at'] for s in module_sections(lines) if s['id'] == sezione)
    spec = json.dumps(disegna().spec(), ensure_ascii=False, separators=(',', ':'))
    lines[at:at] = ['', '::: figura calcolo-' + unita, spec, '---', didascalia, ':::']
    return path, '\n'.join(lines)


def main(args):
    vecchi = [(p, t) for p, t in map(scritto, sorted(FIGURE)) if p.read_text(encoding='utf8') != t]
    if '--check' in args:
        if vecchi:
            print(
                'Da rigenerare con python3 tools/figure/figure_matematica.py: '
                + ', '.join(p.parent.name for p, _ in vecchi),
                file=sys.stderr,
            )
        return 1 if vecchi else 0
    for p, t in vecchi:
        p.write_text(t, encoding='utf8')
    print(f'{len(FIGURE)} figure di matematica, {len(vecchi)} file scritti')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
