"""Ciò che le figure hanno in comune: il registro dei nomi, le due lingue, un piano con le sue coordinate."""

import math

FIGURE = {}


def fig(funzione):
    """Registra una figura con il nome della sua funzione: il sorgente di una lezione la richiama con {{fig:nome}}."""
    if funzione.__name__ in FIGURE:
        raise ValueError(f'la figura «{funzione.__name__}» esiste già')
    FIGURE[funzione.__name__] = funzione
    return funzione


def T(en, italiano, inglese):
    return inglese if en else italiano


class Piano:
    """Un piano cartesiano dentro la figura: l'origine in pixel e quanti pixel vale un'unità sui due assi.

    I metodi restituiscono gli elementi che src/book/figures.js disegna. `parte` li lega a una riga di «Come si legge»."""

    def __init__(self, ox, oy, ux, uy=None):
        self.ox, self.oy, self.ux, self.uy = ox, oy, ux, uy or ux

    def X(self, x):
        return round(self.ox + x * self.ux, 1)

    def Y(self, y):
        return round(self.oy - y * self.uy, 1)

    def p(self, x, y):
        return [self.X(x), self.Y(y)]

    def assi(self, x0, x1, y0=None, y1=None):
        """L'asse orizzontale e, se si danno y0 e y1, quello verticale."""
        assi = [dict(t='line', p=[*self.p(x0, 0), *self.p(x1, 0)], c='muted', w=1.4)]
        if y0 is not None:
            assi.append(dict(t='line', p=[*self.p(0, y0), *self.p(0, y1)], c='muted', w=1.4))
        return assi

    def curva(self, f, x0, x1, c='ax', w=3, passi=60, **altro):
        punti = [x0 + (x1 - x0) * k / passi for k in range(passi + 1)]
        return dict(t='poly', pts=[self.p(x, f(x)) for x in punti], c=c, w=w, **altro)

    def spezzata(self, punti, c='ax', w=2.4, **altro):
        return dict(t='poly', pts=[self.p(*q) for q in punti], c=c, w=w, **altro)

    def linea(self, x0, y0, x1, y1, c='muted', w=1.6, **altro):
        return dict(t='line', p=[*self.p(x0, y0), *self.p(x1, y1)], c=c, w=w, **altro)

    def freccia(self, x0, y0, x1, y1, c='force', w=2.8, **altro):
        return dict(t='arrow', p=[*self.p(x0, y0), *self.p(x1, y1)], c=c, w=w, **altro)

    def punto(self, x, y, c='ax', r=5, **altro):
        return dict(t='circle', p=[*self.p(x, y), r], c=c, **altro)

    def testo(self, x, y, s, c='ax', size=16, dx=0, dy=0, **altro):
        """Una scritta vicino a un punto, spostata di dx e dy pixel."""
        return dict(t='text', p=[round(self.X(x) + dx, 1), round(self.Y(y) + dy, 1)], s=s, size=size, c=c, **altro)


def cerchio(cx, cy, r, da=0, a=2 * math.pi, passi=72):
    """I punti di un arco, in pixel, in senso antiorario."""
    angoli = [da + (a - da) * k / passi for k in range(passi + 1)]
    return [[round(cx + r * math.cos(t), 1), round(cy - r * math.sin(t), 1)] for t in angoli]
