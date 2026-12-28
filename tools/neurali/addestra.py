#!/usr/bin/env python3
"""Addestra le reti piccole che i laboratori sulle reti neurali portano già pronte (3.15.0) e ne scrive i pesi in
src/frontiera/neurali/pesi/. Con lo stesso numpy il risultato è sempre lo stesso.

Uso: python3 tools/neurali/addestra.py [cifre spostate codice induzione]
Senza nomi le rifà tutte, in qualche minuto."""

import re
import sys
from pathlib import Path

import numpy as np
from tensori import Adam, T, scorri, sorpresa

RADICE = Path(__file__).resolve().parents[2]
CARTELLA = RADICE / 'src/frontiera/neurali/pesi'
SEGNI = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
TONI = '0123456789abcdefg'


def cifre():
    """Le trecento cifre su cui si impara e le duecento mai viste, con i toni fra 0 e 1."""
    testo = (RADICE / 'src/frontiera/apprendimento/cifre.js').read_text()
    parti = testo.split('const PER_PROVARE')

    def leggi(t):
        parole = re.findall(r"'([0-9a-g]{64})'", t)
        X = np.array([[TONI.index(c) / 16 for c in p] for p in parole])
        return X, np.repeat(np.arange(10), len(parole) // 10)

    return leggi(parti[0]), leggi(parti[1])


def scrivi(nome, spiega, pesi, **altro):
    """Ogni tabella diventa una parola: due segni per numero, su 4096 livelli fra il suo minimo e il suo massimo."""
    righe = [f'/** {spiega}\n * Scritto da tools/neurali/addestra.py: non si modifica a mano. */', 'export default {']
    for k, v in altro.items():
        righe.append(f'    {k}: {v},')
    for k, p in pesi.items():
        v = p.v
        grande = float(np.abs(v).max())
        q = np.rint((v / grande + 1) / 2 * 4095).astype(int).ravel()
        parola = ''.join(SEGNI[x >> 6] + SEGNI[x & 63] for x in q)
        pezzi = [parola[i : i + 100] for i in range(0, len(parola), 100)]
        corpo = ' +\n            '.join(f"'{x}'" for x in pezzi)
        righe += [
            f'    {k}: {{',
            f'        forma: [{", ".join(map(str, v.shape))}],',
            f'        grande: {grande:.6f},',
            f'        testo:\n            {corpo}' if len(pezzi) > 1 else f'        testo: {corpo}',
            '    },',
        ]
        p.v = (q / 4095 * 2 - 1).reshape(v.shape) * grande
    righe[-1] = '    }'
    CARTELLA.mkdir(parents=True, exist_ok=True)
    (CARTELLA / f'{nome}.js').write_text('\n'.join([*righe, '};', '']))
    print(nome, 'scritto,', sum(p.v.size for p in pesi.values()), 'pesi')


def peso(r, forma, guadagno=1.0):
    entrano = int(np.prod(forma[1:])) if len(forma) == 4 else forma[0]
    return T(r.normal(0, guadagno / np.sqrt(entrano), forma))


def giuste(z, y):
    return float((z.argmax(-1) == y).mean())


# ----------------------------------------------------------------- una rete densa sulle cifre


def rete_cifre():
    """Sessantaquattro ingressi, trentadue neuroni, dieci uscite."""
    (X, y), (N, n) = cifre()
    r = np.random.default_rng(1)
    p = {'W1': peso(r, (64, 32), 1.4), 'b1': T(np.zeros(32)), 'W2': peso(r, (32, 10)), 'b2': T(np.zeros(10))}
    passi = Adam(list(p.values()), 0.005, freno=0.01)

    def avanti(x):
        return (T(x) @ p['W1'] + p['b1']).relu() @ p['W2'] + p['b2']

    for giro in range(120):
        ordine = r.permutation(len(X))
        for i in range(0, len(X), 30):
            q = ordine[i : i + 30]
            sorpresa(avanti(X[q] + r.normal(0, 0.08, (len(q), 64))), y[q]).torna()
            passi.muovi(1 - giro / 130)
    scrivi('cifre', 'Una rete densa che legge le cifre: 64 toni, 32 neuroni, 10 uscite.', p)
    print('  viste', giuste(avanti(X).v, y), 'nuove', giuste(avanti(N).v, n))


# ----------------------------------------------------------------- cifre che si spostano


def posa(X, dx, dy):
    """Le cifre dentro un foglio di dodici per dodici, spostate dal centro."""
    F = np.zeros((len(X), 12, 12))
    F[:, 2 + dy : 10 + dy, 2 + dx : 10 + dx] = X.reshape(-1, 8, 8)
    return F


def reti_spostate():
    """Una rete densa e una a filtri, addestrate sulle stesse cifre al centro del foglio."""
    (X, y), (N, n) = cifre()
    C = posa(X, 0, 0)
    r = np.random.default_rng(2)
    d = {'W1': peso(r, (144, 24), 1.4), 'b1': T(np.zeros(24)), 'W2': peso(r, (24, 10)), 'b2': T(np.zeros(10))}
    f = {
        'F1': peso(r, (8, 1, 3, 3), 1.4),
        'c1': T(np.zeros((8, 1, 1))),
        'F2': peso(r, (12, 8, 3, 3), 1.4),
        'c2': T(np.zeros((12, 1, 1))),
        'F3': peso(r, (20, 12, 3, 3), 1.4),
        'c3': T(np.zeros((20, 1, 1))),
        'U': peso(r, (20, 10)),
        'u': T(np.zeros(10)),
    }

    def densa(x):
        return (T(x.reshape(len(x), -1)) @ d['W1'] + d['b1']).relu() @ d['W2'] + d['b2']

    def filtri(x):
        h = T(x[:, None])
        for k in '123':
            h = (scorri(h, f['F' + k]) + f['c' + k]).relu()
        return h.massimo((2, 3)) @ f['U'] + f['u']

    for rete, pesi, giri, passo in ((densa, d, 100, 0.004), (filtri, f, 90, 0.006)):
        passi = Adam(list(pesi.values()), passo, freno=0.01)
        for giro in range(giri):
            ordine = r.permutation(len(X))
            for i in range(0, len(X), 30):
                q = ordine[i : i + 30]
                sorpresa(rete(C[q] + r.normal(0, 0.05, C[q].shape)), y[q]).torna()
                passi.muovi(1 - giro / (giri + 10))
    scrivi('densa', 'Una rete densa che ha visto le cifre soltanto al centro di un foglio di 12 per 12.', d)
    scrivi('filtri', 'Tre strati di filtri 3 per 3 e un massimo su tutto il foglio, con le stesse cifre al centro.', f)
    for nome, rete in (('densa', densa), ('filtri', filtri)):
        print('  ' + nome, 'viste', giuste(rete(C).v, y), end=' ')
        for dx, dy in ((0, 0), (1, 0), (2, 0), (2, 2), (-2, -2)):
            print(f'({dx},{dy})', giuste(rete(posa(N, dx, dy)).v, n), end=' ')
        print()


# ----------------------------------------------------------------- un codice di due numeri


def codice():
    """Un collo di due numeri: chi codifica comprime una cifra in un punto del piano, chi disegna la rifà."""
    (X, y), (N, _) = cifre()
    r = np.random.default_rng(5)
    p = {
        'A1': peso(r, (64, 40), 1.2),
        'a1': T(np.zeros(40)),
        'M': peso(r, (40, 2)),
        'm': T(np.zeros(2)),
        'D1': peso(r, (2, 40), 1.2),
        'd1': T(np.zeros(40)),
        'D2': peso(r, (40, 64)),
        'd2': T(np.full(64, -1.0)),
    }
    L = {'S': T(np.zeros((40, 2))), 's': T(np.full(2, -1.0))}
    passi = Adam([*p.values(), *L.values()], 0.004)
    giri = 700

    def media_e_larghezza(x):
        h = (T(x) @ p['A1'] + p['a1']).tanh()
        return h @ p['M'] + p['m'], h @ L['S'] + L['s']

    def disegna(z):
        return ((z @ p['D1'] + p['d1']).tanh() @ p['D2'] + p['d2']).sigmoide()

    for giro in range(giri):
        ordine = r.permutation(len(X))
        for i in range(0, len(X), 50):
            x = X[ordine[i : i + 50]]
            m, s = media_e_larghezza(x)
            larga = T(np.exp(np.clip(s.v, -8, 4) / 2), (s,))
            larga.indietro = lambda g, s=s, larga=larga: s._somma(g * larga.v / 2)
            z = m + larga * T(r.normal(0, 1, m.v.shape))
            scarto = disegna(z) - T(x)
            # l'errore del disegno, più quanto il codice si allontana da una campana standard
            divario = (m * m + larga * larga - s).somma()
            ((scarto * scarto).somma() * T(14.0 / len(x)) + divario * T(0.5 / len(x))).torna()
            passi.muovi(1 - giro / (giri + 20))
    scrivi('codice', 'Un codificatore 64-40-2 e un disegnatore 2-40-64, addestrati insieme sulle cifre.', p)
    for nome, D in (('viste', X), ('nuove', N)):
        m, _ = media_e_larghezza(D)
        print('  ' + nome, 'errore', round(float(((disegna(m).v - D) ** 2).mean()), 4), 'codici', m.v.std(0).round(2))
    m, _ = media_e_larghezza(X)
    print('  media', round(float(((X - X.mean(0)) ** 2).mean()), 4))
    for c in range(10):
        print('  ', c, m.v[y == c].mean(0).round(2))


# ----------------------------------------------------------------- due strati di attenzione


SIMBOLI, LUNGA, D = 10, 24, 32


def prove(r, quante):
    """Un pezzo a caso ripetuto due volte o più: dalla seconda volta in poi il seguito si può copiare."""
    S = np.empty((quante, LUNGA + 1), dtype=int)
    for i in range(quante):
        lungo = r.integers(5, 12)
        pezzo = r.integers(0, SIMBOLI, lungo)
        S[i] = np.tile(pezzo, LUNGA // lungo + 2)[: LUNGA + 1]
    return S


def induzione():
    """Una rete di sola attenzione, due strati con una testa ciascuno, che impara a continuare un pezzo già visto."""
    r = np.random.default_rng(7)
    p = {'E': T(r.normal(0, 0.3, (SIMBOLI, D))), 'P': T(r.normal(0, 0.3, (LUNGA, D)))}
    for k in '12':
        for m in 'QKV':
            p[m + k] = peso(r, (D, D))
        p['O' + k] = peso(r, (D, D), 0.5)
    p['U'] = peso(r, (D, SIMBOLI))
    vieta = T(np.where(np.tril(np.ones((LUNGA, LUNGA))) > 0, 0, -1e9))

    def avanti(S, guarda=False):
        h = p['E'].prendi(S) + p['P']
        mappe = []
        for k in '12':
            q, c, v = (h @ p[m + k] for m in 'QKV')
            A = ((q @ c.scambia(-1, -2)) * T(1 / np.sqrt(D)) + vieta).morbide()
            mappe.append(A.v)
            h = h + (A @ v) @ p['O' + k]
        z = h @ p['U']
        return (z, mappe) if guarda else z

    passi = Adam(list(p.values()), 0.003)
    giri = 6000
    for giro in range(giri):
        S = prove(r, 48)
        z = avanti(S[:, :-1])
        sorpresa(z.forma(-1, SIMBOLI), S[:, 1:].ravel()).torna()
        passi.muovi(min(1, (giri - giro) / (giri * 0.4)))
        if giro % 1000 == 999:
            z = avanti(S[:, :-1]).v
            print('  giro', giro + 1, 'giuste oltre la metà', round(giuste(z[:, 13:], S[:, 14:]), 3))
    scrivi(
        'induzione', 'Due strati di sola attenzione, una testa ciascuno: 10 simboli, 24 posti, vettori di 32 numeri.', p
    )
    S = prove(np.random.default_rng(99), 400)
    z = avanti(S[:, :-1]).v
    print('  dopo i pesi arrotondati', round(giuste(z[:, 13:], S[:, 14:]), 3))


TUTTE = {'cifre': rete_cifre, 'spostate': reti_spostate, 'codice': codice, 'induzione': induzione}

if __name__ == '__main__':
    for nome in sys.argv[1:] or TUTTE:
        TUTTE[nome]()
