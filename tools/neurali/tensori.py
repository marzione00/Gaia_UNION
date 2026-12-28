"""Tensori che ricordano come sono nati, quanto basta per addestrare le reti piccole dei laboratori: ogni operazione sa
restituire indietro il proprio pezzo di gradiente."""

import numpy as np


def _riduci(g, forma):
    """Somma il gradiente lungo gli assi che numpy aveva ripetuto."""
    while g.ndim > len(forma):
        g = g.sum(0)
    for k, n in enumerate(forma):
        if n == 1 and g.shape[k] != 1:
            g = g.sum(k, keepdims=True)
    return g


class T:
    def __init__(self, v, da=(), indietro=None):
        self.v = np.asarray(v, dtype=np.float64)
        self.g = np.zeros_like(self.v)
        self.da, self.indietro = da, indietro

    def __add__(self, o):
        o = o if isinstance(o, T) else T(o)
        r = T(self.v + o.v, (self, o))

        def f(g):
            self.g += _riduci(g, self.v.shape)
            o.g += _riduci(g, o.v.shape)

        r.indietro = f
        return r

    def __mul__(self, o):
        o = o if isinstance(o, T) else T(o)
        r = T(self.v * o.v, (self, o))

        def f(g):
            self.g += _riduci(g * o.v, self.v.shape)
            o.g += _riduci(g * self.v, o.v.shape)

        r.indietro = f
        return r

    def __sub__(self, o):
        return self + o * T(-1.0)

    def __matmul__(self, o):
        r = T(self.v @ o.v, (self, o))

        def f(g):
            self.g += _riduci(g @ np.swapaxes(o.v, -1, -2), self.v.shape)
            o.g += _riduci(np.swapaxes(self.v, -1, -2) @ g, o.v.shape)

        r.indietro = f
        return r

    def forma(self, *forma):
        r = T(self.v.reshape(*forma), (self,))
        r.indietro = lambda g: self._somma(g.reshape(self.v.shape))
        return r

    def scambia(self, a, b):
        r = T(np.swapaxes(self.v, a, b), (self,))
        r.indietro = lambda g: self._somma(np.swapaxes(g, a, b))
        return r

    def prendi(self, i):
        """Le righe scelte da un vettore di posti, come in una tabella di parole."""
        r = T(self.v[i], (self,))
        r.indietro = lambda g: np.add.at(self.g, i, g)
        return r

    def relu(self):
        r = T(np.maximum(self.v, 0), (self,))
        r.indietro = lambda g: self._somma(g * (self.v > 0))
        return r

    def tanh(self):
        a = np.tanh(self.v)
        r = T(a, (self,))
        r.indietro = lambda g: self._somma(g * (1 - a * a))
        return r

    def sigmoide(self):
        a = 1 / (1 + np.exp(-self.v))
        r = T(a, (self,))
        r.indietro = lambda g: self._somma(g * a * (1 - a))
        return r

    def morbide(self):
        """Le quote esponenziali sull'ultimo asse."""
        z = np.exp(self.v - self.v.max(-1, keepdims=True))
        p = z / z.sum(-1, keepdims=True)
        r = T(p, (self,))
        r.indietro = lambda g: self._somma(p * (g - (g * p).sum(-1, keepdims=True)))
        return r

    def massimo(self, assi):
        """Il valore più alto lungo gli assi dati, che spariscono."""
        m = self.v.max(axis=assi, keepdims=True)
        quali = self.v == m
        quali = quali / quali.sum(axis=assi, keepdims=True)
        r = T(np.squeeze(m, axis=assi), (self,))
        r.indietro = lambda g: self._somma(quali * np.expand_dims(g, assi))
        return r

    def somma(self):
        r = T(self.v.sum(), (self,))
        r.indietro = lambda g: self._somma(np.full(self.v.shape, g))
        return r

    def _somma(self, g):
        self.g += g

    def torna(self):
        """Dal risultato agli ingressi: ogni nodo dopo tutti quelli che lo usano."""
        ordine, visti, pila = [], set(), [(self, False)]
        while pila:
            n, fatto = pila.pop()
            if fatto:
                ordine.append(n)
            elif id(n) not in visti:
                visti.add(id(n))
                pila.append((n, True))
                pila.extend((d, False) for d in n.da)
        self.g = np.ones_like(self.v)
        for n in reversed(ordine):
            if n.indietro:
                n.indietro(n.g)


def scorri(x, w):
    """La correlazione di un gruppo di immagini (n, canali, alto, largo) con i filtri (fuori, canali, k, k), con un bordo di
    zeri che conserva le misure."""
    n, c, h, l = x.v.shape
    fuori, _, k, _ = w.v.shape
    b = k // 2
    X = np.pad(x.v, ((0, 0), (0, 0), (b, b), (b, b)))
    finestre = np.lib.stride_tricks.sliding_window_view(X, (k, k), axis=(2, 3))
    r = T(np.einsum('ncijab,fcab->nfij', finestre, w.v, optimize=True), (x, w))

    def f(g):
        w.g += np.einsum('nfij,ncijab->fcab', g, finestre, optimize=True)
        G = np.zeros_like(X)
        for a in range(k):
            for e in range(k):
                G[:, :, a : a + h, e : e + l] += np.einsum('nfij,fc->ncij', g, w.v[:, :, a, e], optimize=True)
        x.g += G[:, :, b : b + h, b : b + l]

    r.indietro = f
    return r


def sorpresa(z, y):
    """La sorpresa media delle risposte giuste `y` sotto le quote date dai punteggi `z`."""
    m = z.v - z.v.max(-1, keepdims=True)
    p = np.exp(m) / np.exp(m).sum(-1, keepdims=True)
    righe = np.arange(len(y))
    r = T(-np.log(p[righe, y] + 1e-300).mean(), (z,))

    def f(g):
        d = p.copy()
        d[righe, y] -= 1
        z.g += g * d / len(y)

    r.indietro = f
    return r


class Adam:
    """Passi corretti con la media dei gradienti e dei loro quadrati."""

    def __init__(self, pesi, passo=0.003, freno=0.0):
        self.pesi, self.passo, self.freno, self.t = pesi, passo, freno, 0
        self.m = [np.zeros_like(p.v) for p in pesi]
        self.q = [np.zeros_like(p.v) for p in pesi]

    def muovi(self, quota=1.0):
        self.t += 1
        for k, p in enumerate(self.pesi):
            self.m[k] = 0.9 * self.m[k] + 0.1 * p.g
            self.q[k] = 0.999 * self.q[k] + 0.001 * p.g**2
            m = self.m[k] / (1 - 0.9**self.t)
            q = self.q[k] / (1 - 0.999**self.t)
            p.v -= quota * self.passo * (m / (np.sqrt(q) + 1e-8) + self.freno * p.v)
            p.g = np.zeros_like(p.v)
