---
unit: apprendimento-automatico-quantistico-2
titolo: Kernel quantistici
sottotitolo: Misurare quanto si somigliano due stati, classificare con quelle sole somiglianze e confrontare con un kernel ordinario
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Classificazione tramite somiglianze
Una [macchina a vettori di supporto](unit:metodi-kernel-1) impara a dividere due classi senza mai guardare le coordinate dei dati: le basta sapere quanto si somiglia ogni coppia. Si può allora scegliere una somiglianza qualunque, purché rispetti una condizione. Un calcolatore quantistico ne offre una naturale, la probabilità che lo stato di un dato venga scambiato per quello di un altro. Conviene?
:::

L'attrattiva è evidente: lo stato di trenta qubit vive in uno spazio con un miliardo di dimensioni, e la somiglianza si misura con un circuito corto. La risposta è più cauta. Uno spazio grande è facile da ottenere anche senza qubit, e ciò che conta è se la somiglianza rispecchia il problema.

## L'idea in parole {#idea}

::: idea Andata con una mappa, ritorno con l'altra
Due persone hanno descritto ciascuna una passeggiata che parte dalla stessa piazza. Per sapere se le due passeggiate sono uguali si segue la prima descrizione, e poi la seconda **al contrario**. Se ci si ritrova in piazza, erano la stessa. Se si finisce lontano, erano diverse. Nessuno ha dovuto disegnare le due strade sulla carta.
:::

La piazza è lo stato $\ket{0\dots0}$, le descrizioni sono i circuiti che codificano i due dati, e «ritrovarsi in piazza» significa leggere tutti zeri.

L'analogia ha due limiti.

- Chi cammina sa dove si trova. Una misura risponde soltanto «in piazza» o «altrove», e la somiglianza è la **frequenza** dei ritorni.
- Due passeggiate diverse finiscono in punti separati. Due stati diversi si sovrappongono in parte, e qualche ritorno accade comunque.

## L'esperimento guidato {#esperimento}

Il laboratorio prende quaranta dati, calcola la tabella delle somiglianze e ne ricava il confine fra le classi. Si possono confrontare tre somiglianze: un angolo per qubit, un circuito con fasi incrociate, e la campana di Gauss, che di qubit non ne usa.

::: previsione Confronto con la campana di Gauss
Due anelli concentrici, uno per classe. Il kernel con un angolo per qubit, a scala $1$, sbaglia l'$1{,}6\%$ dei punti nuovi. Quanto sbaglia la campana ordinaria, con la stessa scala?
( ) Circa il $50\%$: senza qubit gli anelli si confondono.
( ) Circa il $20\%$.
(x) L'$1{,}6\%$, lo stesso.
( ) Lo $0\%$: la campana è perfetta sugli anelli.
>>> esito
Lo stesso. Un prodotto di coseni quadrati, vicino al suo centro, è quasi una campana: per distanze piccole $\cos^2\tfrac u2\approx e^{-u^2/4}$. Su questi dati la macchina quantistica calcola una somiglianza che un portatile ottiene in un microsecondo.
:::

::: laboratorio codifiche
{"vista":"nucleo","dati":"anelli","nucleo":"angoli","scala":1,"scelte":[{"nome":"due anelli","dati":"anelli"},{"nome":"due lune","dati":"lune"},{"nome":"scacchiera","dati":"scacchi"}]}
---
Porta la scala a $4$ e guarda la tabella: che cosa succede ai due riquadri blu, e agli errori sui punti nuovi? Poi scegli le fasi incrociate e cerca la scala migliore. Quale delle tre codifiche tollera meglio una scala sbagliata?
:::

Con scala $4$ i dati si avvolgono più volte attorno alla sfera, punti lontani risultano simili per caso, e il confine indovina la metà delle volte. Il circuito incrociato lavora bene soltanto con una scala vicina a $0{,}5$.

## Il formalismo {#formalismo}

::: definizione Kernel quantistico
Data una [mappa di codifica](unit:apprendimento-automatico-quantistico-1) $\ket{\phi(\vect x)}=S(\vect x)\ket{0\dots0}$, il **kernel quantistico** è

$$k(\vect x,\vect y)=|\braket{\phi(\vect x)}{\phi(\vect y)}|^2.$$

Vale $1$ per lo stesso dato, $0$ per stati ortogonali.
:::

::: lettura Circuito di andata e ritorno
{"w":436,"h":178,"items":[{"t":"line","p":[56,56,404,56],"c":"muted","w":1.8},{"t":"text","p":[34,62],"s":"|0⟩","size":17,"c":"ax"},{"t":"rect","p":[362,41,32,30],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[378,62],"s":"0?","size":15,"c":"ax"},{"t":"line","p":[56,112,404,112],"c":"muted","w":1.8},{"t":"text","p":[34,118],"s":"|0⟩","size":17,"c":"ax"},{"t":"rect","p":[362,97,32,30],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[378,118],"s":"0?","size":15,"c":"ax"},{"t":"rect","p":[84,30,104,108],"c":"force","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[136,91],"s":"U(x)","size":22,"c":"force","i":true,"parte":"a"},{"t":"rect","p":[222,30,104,108],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[274,91],"s":"U†(y)","size":22,"c":"accent","i":true,"parte":"r"},{"t":"text","p":[136,164],"s":"scrive il primo dato","size":14.5,"c":"force","parte":"a"},{"t":"text","p":[290,164],"s":"cancella il secondo","size":14.5,"c":"accent","parte":"r"}]}
---
$$k(\vect x,\vect y)=\bigl|\bra{0\dots0}\,\parte{r}{S^\dagger(\vect y)}\,\parte{a}{S(\vect x)}\,\ket{0\dots0}\bigr|^2$$

[a] $S(\vect x)$ : il circuito che scrive il primo dato
[r] $S^\dagger(\vect y)$ : quello del secondo, eseguito al contrario: se i dati sono uguali tutto torna a zero
:::

::: legge Ammissibilità del kernel quantistico
Per ogni mappa di codifica $k(\vect x,\vect y)$ è un [kernel ammissibile](unit:metodi-kernel-2): le sue tabelle sono simmetriche e hanno autovalori maggiori o uguali a zero. Le sue coordinate nascoste sono gli elementi della matrice $\rho(\vect x)=\ket{\phi(\vect x)}\!\bra{\phi(\vect x)}$, $4^n$ numeri per $n$ qubit.
:::

::: metodo Classificazione con un kernel quantistico
1. Si riportano i dati alla stessa ampiezza e si sceglie una codifica con una scala.
2. Per ogni coppia di dati di addestramento si esegue il circuito di andata e ritorno e si conta la frequenza degli zeri.
3. Un calcolatore ordinario trova i coefficienti $\alpha_i$ della [macchina a margine morbido](unit:metodi-kernel-3).
4. Un dato nuovo si confronta con i soli vettori di supporto; la classe è il segno di $\sum_i\alpha_iy_ik(\vect x_i,\vect x)+b$.
:::

Il problema al passo $3$ è convesso: ha un solo minimo e si risolve con certezza. È il pregio maggiore di questa strada rispetto ai [circuiti con parametri](unit:metodi-variazionali-vqe-e-qaoa-2), che possono arenarsi su un altopiano. Il difetto è il numero delle coppie, che cresce con il quadrato dei dati.

::: legge Incertezza di una somiglianza
Con $N$ esecuzioni la stima di $k$ ha deviazione standard $\sqrt{\tfrac{k(1-k)}N}$. Una tabella per $M$ dati richiede $\tfrac{M(M-1)}2$ stime.
:::

**Quando serve davvero una macchina quantistica.** Se la codifica produce stati prodotto, il kernel è un prodotto di $n$ numeri e si calcola a mano. Occorrono circuiti che intreccino i qubit in modo difficile da simulare, come quello proposto nel $2019$ da un gruppo di IBM, che alterna $H$ su ogni qubit e fasi $e^{i\varphi(\vect x)Z_aZ_b}$ sulle coppie. La difficoltà di calcolo è una condizione necessaria. La sufficienza dipende dai dati: un kernel difficile da calcolare e privo di legami con il problema classifica male.

::: approfondimento Vantaggio dimostrato di un kernel quantistico
Nel $2021$ Yunchao Liu, Srinivasan Arunachalam e Kristan Temme hanno costruito un insieme di dati in cui il kernel quantistico vince con certezza matematica. Le classi dipendono dal [logaritmo discreto](unit:algoritmo-di-shor-4): un numero $x$ appartiene alla prima se il suo logaritmo sta in una metà dell'intervallo. Per chi non sa calcolare quel logaritmo le etichette sembrano tirate a sorte, mentre una codifica quantistica le rende ordinate. Il risultato prova che il vantaggio **può** esistere. I dati sono costruiti apposta, e nessuno ha ancora trovato un problema naturale con la stessa proprietà.
:::

## Le dimostrazioni {#dimostrazione}

**Il circuito misura il kernel.** Dopo andata e ritorno lo stato è $S^\dagger(\vect y)S(\vect x)\ket{0\dots0}$. La probabilità di leggere tutti zeri è $|\bra{0\dots0}S^\dagger(\vect y)S(\vect x)\ket{0\dots0}|^2$. Il vettore riga $\bra{0\dots0}S^\dagger(\vect y)$ è $\bra{\phi(\vect y)}$, quindi la probabilità è $|\braket{\phi(\vect y)}{\phi(\vect x)}|^2$. $\square$

**L'ammissibilità.** Con $\rho(\vect x)=\ket{\phi(\vect x)}\!\bra{\phi(\vect x)}$ si ha $|\braket{\phi(\vect x)}{\phi(\vect y)}|^2=\text{tr}\,\rho(\vect x)\rho(\vect y)$, un prodotto scalare fra matrici hermitiane. Per ogni scelta di numeri reali $c_i$

$$\sum_{i,j}c_ic_jk(\vect x_i,\vect x_j)=\text{tr}\Bigl(\sum_ic_i\rho(\vect x_i)\Bigr)^2\ge0,$$

perché il quadrato di una matrice hermitiana ha autovalori non negativi. $\square$

**L'incertezza.** Ogni esecuzione dà «tutti zeri» con probabilità $k$: la frequenza su $N$ prove è una [media di Bernoulli](unit:variabili-discrete-2), con varianza $\tfrac{k(1-k)}N$. $\square$

## Esempi svolti {#esempi}

::: esempio Tabella per tre dati
Un qubit codifica $x$ come $R_y(x)\ket0$. Scrivi la tabella delle somiglianze per $0$, $\tfrac\pi3$, $\pi$ e verifica che i suoi autovalori sono positivi.

**Le somiglianze.** $\cos^2\tfrac{x-y}2$ dà $\cos^230°=0{,}75$, $\cos^290°=0$, $\cos^260°=0{,}25$.

**La tabella.**

$$K=\begin{pmatrix}1&0{,}75&0\\0{,}75&1&0{,}25\\0&0{,}25&1\end{pmatrix}.$$

**Il controllo.** I minori principali sono $1$, $1-0{,}5625=0{,}4375$ e $0{,}9375-0{,}5625=0{,}375$: tutti positivi, quindi gli autovalori sono positivi.
:::

::: esempio Esecuzioni per una tabella
Quaranta dati di addestramento, $1000$ esecuzioni per coppia. Quante esecuzioni in tutto? E per classificare un dato nuovo, con dodici vettori di supporto?

**La tabella.** $\tfrac{40\cdot39}2=780$ coppie: $780\,000$ esecuzioni.

**Un dato nuovo.** $12\,000$. Con $40\,000$ dati di addestramento le coppie diventano $800$ milioni: a diecimila esecuzioni al secondo servirebbero più di due anni.
:::

::: esempio Kernel e campana a piccole distanze
Confronta $\cos^2\tfrac u2$ ed $e^{-u^2/4}$ per $u=0{,}5$, $u=1$ e $u=2$.

**I valori.** $0{,}9388$ e $0{,}9394$; $0{,}7702$ e $0{,}7788$; $0{,}2919$ e $0{,}3679$.

**La lettura.** Finché i dati vicini distano meno di un radiante i due kernel sono quasi la stessa cosa. La differenza sta lontano: la campana muore, il coseno torna.
:::

```qiskit Due anelli e tre kernel
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

rng = np.random.default_rng(2)

def anelli(m):
    r = np.r_[0.7 + 0.18 * rng.standard_normal(m), 1.9 + 0.18 * rng.standard_normal(m)]
    t = rng.uniform(0, 2 * np.pi, 2 * m)
    return np.c_[r * np.cos(t), r * np.sin(t)], np.r_[-np.ones(m), np.ones(m)]

def incrociato(p):
    qc = QuantumCircuit(2)
    for _ in range(2):
        qc.h([0, 1])
        qc.p(2 * p[0], 0)
        qc.p(2 * p[1], 1)
        qc.cx(0, 1)
        qc.p(2 * (np.pi - p[0]) * (np.pi - p[1]), 1)
        qc.cx(0, 1)
    return qc

def angoli(p):
    qc = QuantumCircuit(2)
    qc.ry(p[0], 0)
    qc.ry(p[1], 1)
    return qc

def quantistico(circuito):
    stati = lambda A, w: np.array([Statevector(circuito(w * p)).data for p in A])
    return lambda A, B, w: abs(stati(A, w).conj() @ stati(B, w).T) ** 2

def gauss(A, B, w):
    return np.exp(-w * ((A[:, None] - B[None]) ** 2).sum(axis=2))

X, y = anelli(20)
nuovi, veri = anelli(500)
print("errori sui punti nuovi, per scala   0.2     0.5     1.0     2.0     4.0")
for nome, k in (("angoli", quantistico(angoli)), ("incrociato", quantistico(incrociato)), ("gauss", gauss)):
    riga = []
    for w in (0.2, 0.5, 1.0, 2.0, 4.0):
        pesi = np.linalg.solve(k(X, X, w) + 0.01 * np.eye(len(y)), y)   # minimi quadrati con penalità
        riga.append(np.mean(np.sign(k(nuovi, X, w) @ pesi) != veri))
    print(f"{nome:32} " + " ".join(f"{100 * e:6.1f}%" for e in riga))
>>> uscita
errori sui punti nuovi, per scala   0.2     0.5     1.0     2.0     4.0
angoli                             10.7%    0.4%    0.1%    3.2%   40.5%
incrociato                         11.8%    5.5%   43.0%   46.2%   47.1%
gauss                               0.6%    1.4%    1.5%    2.5%    2.9%
```

Gli angoli e la campana si equivalgono, ciascuno alla sua scala migliore. Il circuito più complicato è il più fragile: su questi dati la sua ricchezza è fuori posto.

## Gli errori tipici {#errori}

::: errore Dimensione scambiata per vantaggio
La campana di Gauss lavora in uno spazio di dimensione **infinita** e si calcola con un esponenziale. Avere $2^{30}$ dimensioni è la norma per un kernel, e da solo non garantisce risultati migliori.
:::

::: errore Confronto con un avversario debole
Un kernel quantistico con la scala regolata a lungo batte facilmente una campana lasciata al valore di partenza. Il confronto vale quando entrambi hanno avuto la stessa cura.
:::

::: errore Tabella stimata trattata come esatta
Le oscillazioni statistiche possono dare a $K$ qualche autovalore negativo, e il problema smette di essere convesso. Si rimedia azzerando quegli autovalori, o aggiungendo una piccola costante alla diagonale.
:::

## Esercizi {#esercizi}

::: esercizio Somiglianza di due dati con due misure [base]
Con un angolo per qubit e $w=1$, calcola $k(\vect x,\vect y)$ per $\vect x=(0,\tfrac\pi2)$ e $\vect y=(\tfrac\pi2,\pi)$.
>>> soluzione
**Le differenze.** Tutte e due valgono $\tfrac\pi2$: ogni fattore è $\cos^245°=\tfrac12$.
---
**Il prodotto.** $\tfrac14$. Con trenta misure tutte a quella distanza sarebbe $2^{-30}$: le somiglianze si spengono in fretta, ed è il tema della [quarta lezione](unit:apprendimento-automatico-quantistico-4).
:::

::: esercizio Numero delle coppie [base]
Quante coppie ha una tabella per $200$ dati? Quanto dura a cento microsecondi per esecuzione, con $500$ esecuzioni per coppia?
>>> soluzione
**Le coppie.** $\tfrac{200\cdot199}2=19\,900$.
---
**Il tempo.** $19\,900\cdot500\cdot10^{-4}\approx995$ secondi, poco più di un quarto d'ora.
:::

::: esercizio Kernel della codifica nelle ampiezze [medio]
Mostra che con la codifica nelle ampiezze $k(\vect x,\vect y)$ è il quadrato del coseno dell'angolo fra i due vettori. Calcolalo per $(1,2)$ e $(2,1)$. Quale kernel ordinario gli corrisponde?
>>> soluzione
**La formula.** $\braket{\phi(\vect x)}{\phi(\vect y)}=\tfrac{\vect x\cdot\vect y}{\Vert\vect x\Vert\,\Vert\vect y\Vert}$, e il kernel ne è il quadrato.
---
**Il valore.** $\bigl(\tfrac45\bigr)^2=0{,}64$.
---
**La corrispondenza.** È il kernel polinomiale $(\vect x\cdot\vect y)^2$ calcolato su vettori normalizzati: sei operazioni aritmetiche per due componenti, nessun qubit.
:::

::: esercizio Distinzione di due somiglianze [medio]
Due coppie hanno $k=0{,}50$ e $k=0{,}48$. Quante esecuzioni ciascuna servono perché la differenza superi tre volte la sua incertezza?
>>> soluzione
**L'incertezza della differenza.** Ogni varianza è circa $\tfrac{0{,}25}N$: la differenza ha deviazione standard $\sqrt{\tfrac{0{,}5}N}$.
---
**Il numero.** $3\sqrt{\tfrac{0{,}5}N}\le0{,}02$ dà $N\ge\tfrac{9\cdot0{,}5}{0{,}0004}=11\,250$.
:::

::: esercizio Coordinate nascoste di un angolo [avanzato]
Mostra che il kernel di un solo qubit, $\cos^2\tfrac{w(x-y)}2$, è il prodotto scalare di vettori con **tre** componenti. Quale forma ha allora ogni funzione $f(x)=\sum_i\alpha_iy_ik(x_i,x)+b$? E con $n$ qubit quante sono le componenti?
>>> soluzione
**I tre numeri.** $\cos^2\tfrac{u}2=\tfrac{1+\cos u}2$ e $\cos w(x-y)=\cos wx\cos wy+\sin wx\sin wy$. Quindi $k(x,y)=\vect v(x)\cdot\vect v(y)$ con $\vect v(x)=\tfrac1{\sqrt2}(1,\cos wx,\sin wx)$.
---
**Le funzioni.** $f(x)=A+B\cos wx+C\sin wx$: un'onda sola, qualunque sia il numero dei dati. È lo stesso limite dell'energia lungo un angolo.
---
**Più qubit.** I kernel si moltiplicano e le componenti pure: $3^n$ prodotti di uno, coseni e seni. $\square$
:::

## Hai capito? {#domande}

::: domanda Significato della frequenza misurata
Si esegue $S(\vect x)$, poi $S^\dagger(\vect y)$, e si legge $00\dots0$ nel $30\%$ dei casi. Che cosa si conclude?
(x) Il kernel della coppia vale circa $0{,}30$. | È la probabilità di tornare allo stato iniziale.
( ) I due dati appartengono a classi diverse. | La classe dipende dalle etichette, che il circuito ignora.
( ) Il $30\%$ delle misure dei due dati coincide. | La somiglianza riguarda gli stati interi.
:::

::: domanda Codifica in stati prodotto
Un kernel usa cinquanta qubit, ognuno con il giro di una misura, senza porte a due qubit. Quale giudizio è corretto?
(x) Un calcolatore ordinario lo ottiene con cinquanta moltiplicazioni. | Può essere un buon kernel, e la macchina quantistica è superflua.
( ) Offre un vantaggio, perché $2^{50}$ ampiezze sono impossibili da memorizzare. | Le ampiezze sono prodotti: bastano cinquanta coseni.
( ) È inammissibile come kernel. | Ogni codifica dà un kernel ammissibile.
:::

::: domanda Autovalori negativi
Una tabella di somiglianze misurata con $100$ esecuzioni per coppia ha un autovalore $-0{,}08$. Qual è la causa più probabile?
( ) Due dati hanno la stessa posizione. | Darebbe un autovalore zero.
(x) Le oscillazioni statistiche delle stime. | La tabella esatta ha autovalori maggiori o uguali a zero.
( ) La codifica scelta è inammissibile. | Il teorema vale per qualunque codifica.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il kernel quantistico è $|\braket{\phi(\vect x)}{\phi(\vect y)}|^2$, e si legge come frequenza degli zeri dopo andata e ritorno.
- È sempre ammissibile, e il classificatore che lo usa risolve un problema convesso.
- Le coppie crescono con il quadrato dei dati, e ogni stima ha la sua incertezza.
- Con stati prodotto si calcola a mano; un vantaggio chiede un kernel difficile da simulare e adatto ai dati.
:::

**Prima di questa lezione**: [Codifica dei dati](unit:apprendimento-automatico-quantistico-1); [Il trucco del kernel](unit:metodi-kernel-2); [Margine morbido](unit:metodi-kernel-3).

**Dopo questa lezione**: [Ricarica dei dati e serie di Fourier](unit:apprendimento-automatico-quantistico-3).

**Per approfondire**: V. Havlíček e altri, «Supervised learning with quantum-enhanced feature spaces», *Nature*, 2019; M. Schuld, N. Killoran, «Quantum machine learning in feature Hilbert spaces», *Physical Review Letters*, 2019; Y. Liu, S. Arunachalam, K. Temme, «A rigorous and robust quantum speed-up in supervised machine learning», *Nature Physics*, 2021.
