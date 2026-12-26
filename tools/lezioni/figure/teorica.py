"""Le figure dell'informatica teorica: grammatiche, macchine di Turing, limiti, classi, lambda calcolo e prove (3.11.0)."""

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
