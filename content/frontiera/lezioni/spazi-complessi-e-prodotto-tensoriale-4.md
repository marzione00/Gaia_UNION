---
unit: spazi-complessi-e-prodotto-tensoriale-4
titolo: Registri di qubit e porta di Hadamard
sottotitolo: Bit scritti come vettori, porte scritte come matrici, e una numerazione da fissare una volta
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Rappresentazione vettoriale di un registro
Un registro di sei bit contiene $010011$. Un informatico lo scrive con sei cifre. Qui lo scriveremo con una colonna di sessantaquattro numeri, tutti zero tranne uno. A che cosa può servire una scrittura così dispendiosa?
:::

La risposta arriva in due tempi. Con quella colonna ogni operazione sui bit diventa una matrice, e concatenare operazioni diventa moltiplicare matrici. Poi si osserva che le matrici disponibili sono molte di più delle operazioni possibili sui bit. Un **qubit** è ciò che si ottiene quando la natura mette a disposizione anche le altre: tutte le unitarie, e tutte le colonne lunghe uno. La strada è quella indicata da N. David Mermin per avvicinare gli informatici alla meccanica quantistica, e i capitoli su Quantumbra la seguiranno.

## L'idea in parole {#idea}

::: idea Dal cassetto acceso alla sovrapposizione
Un registro ordinario è un armadio con $2^n$ cassetti di cui uno solo è acceso: il numero del cassetto è il contenuto del registro. Le operazioni reversibili sui bit spostano la luce da un cassetto all'altro. Nel caso quantistico la luce si può distribuire su più cassetti, con intensità e fasi diverse, e le operazioni la mescolano. Guardando, si trova acceso un cassetto solo, con probabilità uguale al quadrato del modulo della sua ampiezza.
:::

Un mixer audio aiuta a vedere la differenza. Un selettore sceglie una sola sorgente alla volta. Un mixer le può dosare tutte insieme, e due sorgenti in opposizione si cancellano.

L'analogia ha due limiti.

- Il segnale di un mixer si può ascoltare quanto si vuole. Una misura quantistica restituisce un cassetto solo e cancella il resto della distribuzione.
- Un mixer con cinquanta sorgenti ha cinquanta cursori. Cinquanta qubit ne avrebbero più di un milione di miliardi, uno per ogni configurazione.

## L'esperimento guidato {#esperimento}

::: previsione Azione di una porta su una cifra
Le cifre di $\ket{010011}$ si numerano da destra, cominciando da zero. L'operazione $X_4$ rovescia la cifra numero $4$. Quale numero contiene il registro dopo $X_4$, se prima conteneva $19$?
(x) $3$
( ) $17$
( ) $23$
( ) $27$
>>> esito
Contando da destra e da zero, la cifra $4$ è l'$1$ che vale $2^4=16$. Rovesciandola resta $000011$, cioè $19-16=3$. Con questa numerazione l'indice di una cifra è l'esponente della sua potenza di due: per questo è comoda, e per questo la adottiamo.
:::

::: laboratorio circuiti
{"qubit":3,"porte":"X 2; CNOT 2 1; CNOT 1 0","esempi":false,"strumenti":["ampiezze"]}
---
Il filo in alto porta la cifra più a sinistra, quella che vale $4$; il filo in basso quella che vale $1$. Avanza una porta alla volta e annota il numero scritto nel registro. Sostituisci poi la prima porta con $H$ e guarda quanti cassetti si accendono.
:::

Con la porta $X$ il registro passa da $0$ a $4$, poi a $6$, poi a $7$: una sola barra che si sposta. Con $H$ le barre accese alla fine sono due, $000$ e $111$, ciascuna con ampiezza $0{,}71$. Le due porte collegate hanno lavorato su entrambe le possibilità nello stesso passaggio, perché sono lineari. È il comportamento che rende interessante questo modo di calcolare, e le lezioni sulla misura mostreranno anche quanto sia difficile approfittarne.

## Il formalismo {#formalismo}

::: definizione Stati di base di un registro
Poniamo $\ket0=\begin{pmatrix}1\\0\end{pmatrix}$ e $\ket1=\begin{pmatrix}0\\1\end{pmatrix}$. Se $x$ è un intero fra $0$ e $2^n-1$ con cifre binarie $x_{n-1}\dots x_1x_0$, si scrive $\ket{x}_n=\ket{x_{n-1}\dots x_1x_0}=\ket{x_{n-1}}\otimes\dots\otimes\ket{x_1}\otimes\ket{x_0}$. È la colonna di $2^n$ elementi con un $1$ nel posto $x$, contando da zero.
:::

::: lettura Un numero, sei cifre, sei pesi
{"w":430,"h":176,"items":[{"t":"text","p":[14,28],"s":"indice","size":13,"c":"muted","a":"start"},{"t":"text","p":[14,80],"s":"cifra","size":13,"c":"muted","a":"start"},{"t":"text","p":[14,130],"s":"vale","size":13,"c":"muted","a":"start"},{"t":"text","p":[94,28],"s":"x₅","size":17,"i":true,"c":"ax","parte":"a"},{"t":"rect","vuoto":true,"p":[70,46,48,52],"c":"muted","r":8,"parte":"a"},{"t":"text","p":[94,81],"s":"0","size":25,"c":"muted","parte":"a"},{"t":"text","p":[94,130],"s":"32","size":16,"c":"muted","parte":"a"},{"t":"text","p":[152,28],"s":"x₄","size":17,"i":true,"c":"force","parte":"b"},{"t":"rect","vuoto":true,"p":[128,46,48,52],"c":"force","r":8,"parte":"b"},{"t":"text","p":[152,81],"s":"1","size":25,"c":"force","parte":"b"},{"t":"text","p":[152,130],"s":"16","size":16,"c":"force","parte":"b"},{"t":"text","p":[210,28],"s":"x₃","size":17,"i":true,"c":"ax","parte":"c"},{"t":"rect","vuoto":true,"p":[186,46,48,52],"c":"muted","r":8,"parte":"c"},{"t":"text","p":[210,81],"s":"0","size":25,"c":"muted","parte":"c"},{"t":"text","p":[210,130],"s":"8","size":16,"c":"muted","parte":"c"},{"t":"text","p":[268,28],"s":"x₂","size":17,"i":true,"c":"ax","parte":"c"},{"t":"rect","vuoto":true,"p":[244,46,48,52],"c":"muted","r":8,"parte":"c"},{"t":"text","p":[268,81],"s":"0","size":25,"c":"muted","parte":"c"},{"t":"text","p":[268,130],"s":"4","size":16,"c":"muted","parte":"c"},{"t":"text","p":[326,28],"s":"x₁","size":17,"i":true,"c":"force2","parte":"d"},{"t":"rect","vuoto":true,"p":[302,46,48,52],"c":"force2","r":8,"parte":"d"},{"t":"text","p":[326,81],"s":"1","size":25,"c":"force2","parte":"d"},{"t":"text","p":[326,130],"s":"2","size":16,"c":"force2","parte":"d"},{"t":"text","p":[384,28],"s":"x₀","size":17,"i":true,"c":"force3","parte":"e"},{"t":"rect","vuoto":true,"p":[360,46,48,52],"c":"force3","r":8,"parte":"e"},{"t":"text","p":[384,81],"s":"1","size":25,"c":"force3","parte":"e"},{"t":"text","p":[384,130],"s":"1","size":16,"c":"force3","parte":"e"},{"t":"text","p":[96,160],"s":"filo in alto","size":13.5,"c":"muted"},{"t":"text","p":[380,160],"s":"filo in basso","size":13.5,"c":"muted"},{"t":"text","p":[240,160],"s":"16 + 2 + 1 = 19","size":16,"c":"accent"}]}
---
$$\ket{19}_6=\ket{\parte{a}{0}\parte{b}{1}\parte{c}{0}\parte{c}{0}\parte{d}{1}\parte{e}{1}},\qquad 19=\parte{b}{2^4}+\parte{d}{2^1}+\parte{e}{2^0}$$

[a] $x_5$ : la cifra più a sinistra, con l'indice più alto: il filo in alto nel disegno di un circuito
[b] $x_4$ : vale $16$: la cifra rovesciata da $X_4$
[c] $x_3,x_2$ : valgono $8$ e $4$, e qui sono zero
[d] $x_1$ : vale $2$
[e] $x_0$ : vale $1$: la cifra più a destra, il filo in basso
:::

**Porte su una cifra.** $U_k$ indica l'operazione $U$ sulla cifra $k$ e l'identità sulle altre: $U_k=I\otimes\dots\otimes U\otimes\dots\otimes I$, con esattamente $k$ fattori $I$ a destra di $U$.

**La porta controllata.** $C_{ij}$ rovescia la cifra $j$, il **bersaglio**, quando la cifra $i$, il **controllo**, è $1$: $C_{10}\ket{x_1x_0}=\ket{x_1}\ket{x_0\oplus x_1}$, dove $\oplus$ è la somma senza riporto. In matrici

$$C_{10}=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix},\qquad C_{01}=\begin{pmatrix}1&0&0&0\\0&0&0&1\\0&0&1&0\\0&1&0&0\end{pmatrix}.$$

| | Bit ordinari | Qubit |
|---|---|---|
| stati di $n$ cifre | $2^n$ colonne $\ket{x}_n$ | tutte le $\sum_x\alpha_x\ket{x}_n$ con $\sum|\alpha_x|^2=1$ |
| operazioni reversibili | permutazioni dei $2^n$ stati | tutte le unitarie $2^n\times2^n$ |
| lettura | restituisce $x$ senza disturbare | dà $x$ con probabilità $|\alpha_x|^2$, e lascia $\ket{x}_n$ |

Due famiglie di matrici tornano in quasi tutti gli algoritmi.

::: legge Trasformate di Hadamard e di Fourier
Per $n$ cifre, $H^{\otimes n}\ket{x}_n=\dfrac1{2^{n/2}}\sum_{y=0}^{2^n-1}(-1)^{x\cdot y}\ket{y}_n$, dove $x\cdot y=x_0y_0\oplus x_1y_1\oplus\dots\oplus x_{n-1}y_{n-1}$. La **matrice di Fourier** di ordine $N$ ha elementi $F_{jk}=\dfrac1{\sqrt N}\,e^{2\pi ijk/N}$, con $j,k=0,\dots,N-1$. Entrambe sono unitarie, e per $N=2$ coincidono.
:::

Con $x=0$ la prima formula dà la **sovrapposizione uniforme**: $n$ porte $H$ accendono tutti i $2^n$ cassetti con la stessa ampiezza.

::: approfondimento Convenzioni di numerazione
La formula di uno stato è la stessa per tutti, la numerazione delle cifre no. Mermin conta da destra partendo da zero, e così fa Qiskit nelle etichette dei risultati. Altri testi, fra cui quello di Nielsen e Chuang, contano i qubit da sinistra partendo da uno. Tradurre è facile: la cifra $k$ di Mermin, in un registro di $n$, è la numero $n-k$ dell'altro sistema. Resta un tranello. Nei disegni di Qiskit il filo $0$ sta in alto, mentre qui in alto c'è la cifra con l'indice più grande. Prima di copiare un circuito da una fonte all'altra conviene provarlo su un solo stato di base, per esempio $\ket{01}$, e guardare quale cifra cambia.
:::

## Le dimostrazioni {#dimostrazione}

**La formula di Hadamard.** Per una cifra, $H\ket{x}=\tfrac1{\sqrt2}\left(\ket0+(-1)^x\ket1\right)=\tfrac1{\sqrt2}\sum_{y=0}^1(-1)^{xy}\ket{y}$: basta controllare $x=0$ e $x=1$. Per $n$ cifre

$$H^{\otimes n}\ket{x}_n=\bigotimes_{k}\frac1{\sqrt2}\sum_{y_k}(-1)^{x_ky_k}\ket{y_k}=\frac1{2^{n/2}}\sum_{y}(-1)^{\sum_kx_ky_k}\ket{y}_n,$$

perché distribuendo il prodotto tensoriale compare ogni scelta delle cifre $y_k$, cioè ogni numero $y$, una volta sola. L'esponente conta soltanto per la sua parità, quindi si può sostituire la somma con $x\cdot y$. $\square$

**La matrice di Fourier è unitaria.** Il prodotto hermitiano delle colonne $k$ e $l$ è $\tfrac1N\sum_{j=0}^{N-1}e^{2\pi ij(l-k)/N}$. Per $l=k$ vale $\tfrac1N\cdot N=1$. Per $l\neq k$ si pone $\omega=e^{2\pi i(l-k)/N}\neq1$: la somma $1+\omega+\dots+\omega^{N-1}$, moltiplicata per $\omega$, resta uguale perché $\omega^N=1$, quindi è zero. $\square$

**Le operazioni reversibili sui bit sono unitarie.** Una funzione reversibile permuta gli stati $\ket{x}_n$, quindi la sua matrice ha un solo $1$ in ogni riga e in ogni colonna. Le colonne sono vettori diversi della base consueta, dunque ortonormali. $\square$

## Esempi svolti {#esempi}

::: esempio Matrice di una porta controllata
Ricavare $C_{01}$ e controllarne la matrice.

**Chi controlla.** L'indice $0$ è la cifra di destra: quando è $1$ si rovescia quella di sinistra.

**Gli effetti.** $00\to00$, $01\to11$, $10\to10$, $11\to01$. In decimale: $0\to0$, $1\to3$, $2\to2$, $3\to1$.

**La matrice.** La colonna $1$ ha l'uno nella riga $3$, la colonna $3$ nella riga $1$, le altre due restano sulla diagonale: è quella scritta sopra. Per ogni porta il metodo è lo stesso, colonna per colonna.
:::

::: esempio Scambio di due cifre con tre porte
Mostrare che $C_{10}C_{01}C_{10}$ scambia le due cifre di $\ket{x_1x_0}$.

**Il primo passo.** $C_{10}$: $\ket{x_1}\ket{x_0\oplus x_1}$.

**Il secondo.** $C_{01}$ somma la cifra di destra a quella di sinistra: $x_1\oplus x_0\oplus x_1=x_0$, quindi $\ket{x_0}\ket{x_0\oplus x_1}$.

**Il terzo.** $C_{10}$: $x_0\oplus x_1\oplus x_0=x_1$, cioè $\ket{x_0x_1}$.

**La portata.** Il conto è stato fatto sui bit ordinari, e vale per ogni sovrapposizione: due matrici che coincidono su una base coincidono ovunque.
:::

::: esempio Inversione di controllo e bersaglio
Calcolare $(H\otimes H)\,C_{10}\,(H\otimes H)$.

**Sulla base.** $(H\otimes H)\ket{x_1x_0}=\tfrac12\sum_{y_1,y_0}(-1)^{x_1y_1+x_0y_0}\ket{y_1y_0}$. La porta manda $\ket{y_1y_0}$ in $\ket{y_1,\;y_0\oplus y_1}$.

**Rinominare.** Con $z_0=y_0\oplus y_1$ l'esponente diventa $x_1y_1+x_0(z_0\oplus y_1)$, che ha la stessa parità di $(x_1\oplus x_0)y_1+x_0z_0$.

**Riconoscere.** È lo stato $(H\otimes H)\ket{x_1\oplus x_0,\;x_0}$. Le ultime due porte $H$ si cancellano con queste, e resta $\ket{x_1\oplus x_0,\;x_0}=C_{01}\ket{x_1x_0}$.

**La sorpresa.** Controllo e bersaglio si sono scambiati i ruoli. Con i bit ordinari il controllo resta intatto; con i qubit, guardando nella base giusta, l'influenza va in entrambi i versi.
:::

```python Porte costruite con i prodotti tensoriali
from cmath import exp, pi
from math import sqrt

def kron(A, B):
    return [[a * b for a in ra for b in rb] for ra in A for rb in B]

def per(*M):
    tutto = M[0]
    for B in M[1:]:
        tutto = [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in tutto]
    return tutto

def uguali(A, B):
    return all(abs(a - b) < 1e-12 for r, s in zip(A, B) for a, b in zip(r, s))

I, X = [[1, 0], [0, 1]], [[0, 1], [1, 0]]
H = [[1 / sqrt(2), 1 / sqrt(2)], [1 / sqrt(2), -1 / sqrt(2)]]

def porta(U, k, n):                          # U sulla cifra k, contata da destra a partire da 0
    M = [[1]]
    for q in range(n - 1, -1, -1):
        M = kron(M, U if q == k else I)
    return M

def C(i, j, n):                              # controllo i, bersaglio j
    N = 2 ** n
    f = [x ^ (((x >> i) & 1) << j) for x in range(N)]
    return [[int(f[x] == y) for x in range(N)] for y in range(N)]

def F(N):
    return [[exp(2j * pi * j * k / N) / sqrt(N) for k in range(N)] for j in range(N)]

ket = [[int(x == 19)] for x in range(64)]
v = per(porta(X, 4, 6), ket)
print("X_4 |19> = |%d>" % [r[0] for r in v].index(1))
print("C10 C01 C10 = SWAP:", per(C(1, 0, 2), C(0, 1, 2), C(1, 0, 2)) == [[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]])
HH = kron(H, H)
print("HH C10 HH = C01:", uguali(per(HH, C(1, 0, 2), HH), C(0, 1, 2)))
Fh = [[z.conjugate() for z in r] for r in zip(*F(8))]
print("F unitaria:", uguali(per(Fh, F(8)), [[int(i == j) for j in range(8)] for i in range(8)]))
print("F(2) = H:", uguali(F(2), H))
>>> uscita
X_4 |19> = |3>
C10 C01 C10 = SWAP: True
HH C10 HH = C01: True
F unitaria: True
F(2) = H: True
```

## Gli errori tipici {#errori}

::: errore Numerazione da sinistra
In $\ket{011}$ la cifra $0$ è l'ultima, e vale $1$; la cifra $2$ è la prima, e vale $0$. Applicare $X_0$ dà $\ket{010}$.
:::

::: errore Numero scambiato per stato di un registro
$\ket3_2=\ket{11}$ e $\ket3_4=\ket{0011}$ sono colonne di lunghezza diversa, $4$ e $16$. E $\ket1+\ket2$ è diverso da $\ket3$: i nomi degli stati si sommano come vettori.
:::

::: errore Porta controllata usata come copiatrice
$C_{10}$ trasforma $\ket{x}\ket0$ in $\ket{x}\ket{x}$ per $x=0,1$, e sembra una fotocopiatrice. Su $\tfrac1{\sqrt2}(\ket0+\ket1)\ket0$ dà $\tfrac1{\sqrt2}(\ket{00}+\ket{11})$, uno stato intrecciato, mentre due copie sarebbero $\tfrac12(\ket{00}+\ket{01}+\ket{10}+\ket{11})$.
:::

## Esercizi {#esercizi}

::: esercizio Scrittura binaria e porte $X$ [base]
Scrivi $\ket{13}_5$ in cifre binarie. Che cosa danno $X_0$, $X_3$ e $C_{20}$?
>>> soluzione
**Le cifre.** $13=8+4+1$: $\ket{01101}$.
---
**Le due porte $X$.** $X_0$: $\ket{01100}=\ket{12}$. $X_3$: $\ket{00101}=\ket5$.
---
**La controllata.** La cifra $2$ è $1$, quindi la cifra $0$ si rovescia: $\ket{01100}=\ket{12}$.
:::

::: esercizio Posizione del fattore nel prodotto tensoriale [base]
Scrivi come prodotti tensoriali $H_0$, $H_1$ e $H_2$ su tre cifre, e calcola $H_1\ket{000}$.
>>> soluzione
**I fattori.** $I\otimes I\otimes H$, $I\otimes H\otimes I$, $H\otimes I\otimes I$.
---
**Il calcolo.** Si accende la cifra centrale: $\tfrac1{\sqrt2}(\ket{000}+\ket{010})=\tfrac1{\sqrt2}(\ket0_3+\ket2_3)$.
:::

::: esercizio Trasformata di Hadamard su due cifre [medio]
Calcola $H^{\otimes 2}\ket3_2$ con la formula e verificalo con il prodotto tensoriale.
>>> soluzione
**La formula.** $x=11$: $x\cdot y=y_1\oplus y_0$. I segni per $y=00,01,10,11$ sono $+,-,-,+$.
---
**Il risultato.** $\tfrac12(\ket0-\ket1-\ket2+\ket3)$.
---
**La verifica.** $\tfrac1{\sqrt2}(1,-1)\otimes\tfrac1{\sqrt2}(1,-1)=\tfrac12(1,-1,-1,1)$.
:::

::: esercizio Matrice di Fourier di ordine quattro [medio]
Scrivi $F$ per $N=4$ e calcola $F$ applicata a $\tfrac1{\sqrt2}(1,0,1,0)$. Che cosa rivela il risultato?
>>> soluzione
**La matrice.** Con $e^{2\pi i/4}=i$: $F=\tfrac12\begin{pmatrix}1&1&1&1\\1&i&-1&-i\\1&-1&1&-1\\1&-i&-1&i\end{pmatrix}$.
---
**Il calcolo.** Somma delle colonne $0$ e $2$, divisa per $\sqrt2$: $\tfrac1{2\sqrt2}(2,0,2,0)=\tfrac1{\sqrt2}(1,0,1,0)$.
---
**La lettura.** Un segnale che si ripete ogni $2$ passi su $4$ ha ampiezze diverse da zero soltanto nei multipli di $\tfrac42=2$. Trovare un periodo nascosto con questa matrice è il cuore dell'algoritmo di Shor.
:::

::: esercizio Dimostrazione del teorema di non clonazione [avanzato]
Supponi che una unitaria $U$ copi due stati diversi: $U(\ket{\psi}\ket0)=\ket{\psi}\ket{\psi}$ e $U(\ket{\varphi}\ket0)=\ket{\varphi}\ket{\varphi}$. Mostra che allora $\ket\psi$ e $\ket\varphi$ sono ortogonali, oppure uguali a meno di una fase.
>>> soluzione
**Conservare il prodotto.** Le unitarie conservano il prodotto hermitiano. Prima: $\langle\psi|\varphi\rangle\langle0|0\rangle=\langle\psi|\varphi\rangle$. Dopo: $\langle\psi|\varphi\rangle^2$.
---
**L'equazione.** Con $z=\langle\psi|\varphi\rangle$ si ha $z=z^2$, quindi $z=0$ oppure $z=1$.
---
**I due casi.** $z=0$: ortogonali. $z=1$ con vettori lunghi uno: per Cauchy e Schwarz coincidono.
---
**Il senso.** Si può costruire una macchina che copia $\ket0$ e $\ket1$, e nessuna che copi anche $\tfrac1{\sqrt2}(\ket0+\ket1)$. Tre righe di algebra lineare escludono la fotocopiatrice quantistica, e rendono possibile la crittografia quantistica.
:::

## Hai capito? {#domande}

::: domanda Prodotto tensoriale per un indice assegnato
In un registro di quattro cifre, quale prodotto tensoriale rappresenta $X_1$?
( ) $X\otimes I\otimes I\otimes I$ | Ha tre identità a destra: è $X_3$.
( ) $I\otimes X\otimes I\otimes I$ | Due identità a destra: è $X_2$. Contando da sinistra e da zero si cade in questo errore.
(x) $I\otimes I\otimes X\otimes I$ | Un'identità a destra di $X$: la cifra che vale $2^1$.
:::

::: domanda Azione di $C_{20}$ su una configurazione
Lo stato $\ket{110}$ attraversa $C_{20}$. Che cosa diventa?
(x) $\ket{111}$ | La cifra $2$, la prima da sinistra, è $1$: la cifra $0$, l'ultima, si rovescia.
( ) $\ket{010}$ | Sarebbe l'effetto di una porta con bersaglio la cifra $2$.
( ) $\ket{110}$ | Il controllo è acceso, quindi la porta agisce.
:::

::: domanda Operazioni esclusive dei qubit
Quale operazione su un registro è possibile con i qubit e impossibile con i bit ordinari?
( ) Scambiare due cifre. | È una permutazione degli stati di base, disponibile in entrambi i casi.
(x) Un'operazione che, ripetuta due volte, dà $X$. | Serve una matrice $V$ con $V^2=X$. Ne esistono di unitarie, con elementi complessi; nessuna permutazione dei due stati ha per quadrato lo scambio.
( ) Rovesciare una cifra a seconda di un'altra. | È la porta controllata, che è una permutazione.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $\ket{x}_n$ è la colonna con un $1$ nel posto $x$, e il prodotto tensoriale delle sue cifre.
- Le cifre si contano da destra a partire da zero: la cifra $k$ vale $2^k$, e la più alta sta sul filo in alto.
- $U_k$ ha $k$ identità a destra; $C_{ij}$ ha controllo $i$ e bersaglio $j$.
- Le operazioni reversibili sui bit sono permutazioni, quelle sui qubit sono tutte le unitarie.
- $H^{\otimes n}$ e la matrice di Fourier sono i due mescolatori fondamentali.
:::

**Prima di questa lezione**: [Fattorizzazione e decomposizione di Schmidt](unit:spazi-complessi-e-prodotto-tensoriale-3).

**Dopo questa lezione**: la galassia Quantumbra, a partire da [Ampiezze e interferenza](unit:qubit-1).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science: An Introduction*, il primo capitolo; N. D. Mermin, «From Cbits to Qbits: Teaching Computer Scientists Quantum Mechanics», *American Journal of Physics*, 2003.
