---
unit: trasformata-di-fourier-quantistica-2
titolo: Matrice e forma a prodotto
sottotitolo: Una tabella di fasi con una sorpresa: ogni sua colonna è fatta di qubit indipendenti
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Descrizione compatta di uno stato trasformato
Lo stato $\mathrm{QFT}\ket3$ su quattro qubit ha sedici termini, ciascuno con la propria fase: sedici lancette, che avanzano di $\tfrac3{16}$ di giro da un termine all'altro. Per descriverlo servono davvero sedici numeri? E per costruirlo, sedici porte?
:::

Ne bastano quattro. Lo stato è un prodotto: ogni qubit sta per conto suo sull'equatore della sfera, con una lancetta propria, e nessuno è intrecciato con gli altri. Con trenta qubit le fasi sono un miliardo e le lancette trenta. È questo fatto, più di ogni altro, a rendere la trasformata quantistica così economica.

## L'idea in parole {#idea}

::: idea Le ruote del contachilometri
Un contachilometri meccanico ha una ruota per ogni cifra. Mentre l'auto avanza la ruota delle unità gira in fretta, quella delle decine dieci volte più piano, quella delle centinaia cento volte. Guardando soltanto la posizione delle ruote si conosce il numero intero dei chilometri.
:::

Nella trasformata il numero $x$ viene scritto allo stesso modo: ogni qubit è una ruota, e ognuna gira a velocità doppia della vicina. La ruota più veloce distingue soltanto pari e dispari, la più lenta contiene la posizione di massima.

L'analogia ha due limiti.

- Le ruote si guardano. Le lancette dei qubit sono fasi, invisibili a una misura diretta: $\ket0$ e $\ket1$ escono sempre alla pari.
- In un contachilometri la ruota lenta scatta quando la veloce ha finito il giro. Qui tutte girano con continuità, ciascuna per conto proprio.

## L'esperimento guidato {#esperimento}

Nel laboratorio in alto ci sono le sedici fasi di $\mathrm{QFT}\ket x$, una per termine. In basso le quattro lancette dei qubit. Scegliendo un termine $y$ si accendono in arancio le lancette dei qubit che in $y$ valgono $1$.

::: previsione Fase del qubit più significativo
Il qubit $3$ ha una lancetta che può stare in due sole posizioni, $0$ e $\tfrac12$ giro. Da che cosa dipende?
( ) Dal bit più alto di $x$.
(x) Dal bit più basso di $x$: pari o dispari.
( ) Da quanti bit di $x$ sono accesi.
( ) Dal termine $y$ scelto.
>>> esito
Il qubit $3$ pesa $8$, e la sua lancetta segna $\tfrac{8x}{16}=\tfrac x2$ giri: un numero intero se $x$ è pari, mezzo giro se è dispari. Il bit più basso di $x$ finisce sul qubit più alto, e questo rovesciamento tornerà nel circuito.
:::

::: laboratorio trasformata
{"vista":"lancette","qubit":4,"x":3,"y":5}
---
Fai crescere $x$ di uno alla volta: quale lancetta si muove di più, quale di meno? Scegli poi $y=1,2,4,8$: quante lancette si accendono? Per $y=15$, la somma delle quattro lancette dà la fase in alto?
:::

La fase di ogni termine è la somma delle lancette accese. Sedici numeri nascono da quattro, come i sedici pesi che si ottengono combinando quattro pesetti su una bilancia.

## Il formalismo {#formalismo}

Chiamiamo $\omega=e^{2\pi i/N}$ la lancetta che ha fatto $\tfrac1N$ di giro. Le sue potenze $1,\omega,\omega^2,\dots,\omega^{N-1}$ sono le **radici $N$-esime dell'unità**: $N$ punti equidistanti sulla circonferenza, e $\omega^N=1$. La matrice della trasformata ha nella riga $y$ e nella colonna $x$ il numero $\tfrac1{\sqrt N}\,\omega^{xy}$.

Per $N=2$ si ha $\omega=-1$, e la matrice è $H$. Per $N=4$ si ha $\omega=i$:

$$\mathrm{QFT}_4=\frac12\begin{pmatrix}1&1&1&1\\1&i&-1&-i\\1&-1&1&-1\\1&-i&-1&i\end{pmatrix}.$$

**L'inversa.** Le colonne sono perpendicolari e lunghe $1$, quindi la matrice è unitaria, e l'inversa si ottiene cambiando $i$ in $-i$: le lancette girano al contrario.

::: definizione Frazioni in base due
$0{,}x_1x_2\dots x_m$ in base due vale $\tfrac{x_1}2+\tfrac{x_2}4+\dots+\tfrac{x_m}{2^m}$. Per esempio $0{,}101_2=\tfrac12+\tfrac18=\tfrac58$.
:::

Un angolo misurato in giri si può alleggerire dei giri interi. Moltiplicare $x$ per $2^k$ e dividere per $2^n$ sposta la virgola, e di $\tfrac{2^kx}{2^n}$ conta soltanto la parte dopo la virgola: gli ultimi $n-k$ bit di $x$.

::: lettura Un prodotto di lancette
{"w":450,"h":156,"items":[{"t":"circle","p":[392,78,38],"c":"body"},{"t":"poly","pts":[[430.0,78.0],[429.5,83.9],[428.1,89.7],[425.9,95.3],[422.7,100.3],[418.9,104.9],[414.3,108.7],[409.3,111.9],[403.7,114.1],[397.9,115.5],[392.0,116.0],[386.1,115.5],[380.3,114.1],[374.7,111.9],[369.7,108.7],[365.1,104.9],[361.3,100.3],[358.1,95.3],[355.9,89.7],[354.5,83.9],[354.0,78.0],[354.5,72.1],[355.9,66.3],[358.1,60.7],[361.3,55.7],[365.1,51.1],[369.7,47.3],[374.7,44.1],[380.3,41.9],[386.1,40.5],[392.0,40.0],[397.9,40.5],[403.7,41.9],[409.3,44.1],[414.3,47.3],[418.9,51.1],[422.7,55.7],[425.9,60.7],[428.1,66.3],[429.5,72.1],[430.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[392,78,404.2,48.5],"c":"force","w":3.4,"parte":"a"},{"t":"circle","p":[404.2,48.5,4.222222222222222],"c":"force","parte":"a"},{"t":"text","p":[392,26],"s":"qubit 0","size":14.5,"c":"muted"},{"t":"text","p":[392,142],"s":"3/16","size":17,"c":"force","parte":"a"},{"t":"circle","p":[284,78,38],"c":"body"},{"t":"poly","pts":[[322.0,78.0],[321.5,83.9],[320.1,89.7],[317.9,95.3],[314.7,100.3],[310.9,104.9],[306.3,108.7],[301.3,111.9],[295.7,114.1],[289.9,115.5],[284.0,116.0],[278.1,115.5],[272.3,114.1],[266.7,111.9],[261.7,108.7],[257.1,104.9],[253.3,100.3],[250.1,95.3],[247.9,89.7],[246.5,83.9],[246.0,78.0],[246.5,72.1],[247.9,66.3],[250.1,60.7],[253.3,55.7],[257.1,51.1],[261.7,47.3],[266.7,44.1],[272.3,41.9],[278.1,40.5],[284.0,40.0],[289.9,40.5],[295.7,41.9],[301.3,44.1],[306.3,47.3],[310.9,51.1],[314.7,55.7],[317.9,60.7],[320.1,66.3],[321.5,72.1],[322.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[284,78,261.4,55.4],"c":"accent","w":3.4,"parte":"b"},{"t":"circle","p":[261.4,55.4,4.222222222222222],"c":"accent","parte":"b"},{"t":"text","p":[284,26],"s":"qubit 1","size":14.5,"c":"muted"},{"t":"text","p":[284,142],"s":"3/8","size":17,"c":"accent","parte":"b"},{"t":"arrow","p":[350,78,328,78],"c":"muted","w":1.8},{"t":"text","p":[339,68],"s":"×2","size":13.5,"c":"muted"},{"t":"circle","p":[176,78,38],"c":"body"},{"t":"poly","pts":[[214.0,78.0],[213.5,83.9],[212.1,89.7],[209.9,95.3],[206.7,100.3],[202.9,104.9],[198.3,108.7],[193.3,111.9],[187.7,114.1],[181.9,115.5],[176.0,116.0],[170.1,115.5],[164.3,114.1],[158.7,111.9],[153.7,108.7],[149.1,104.9],[145.3,100.3],[142.1,95.3],[139.9,89.7],[138.5,83.9],[138.0,78.0],[138.5,72.1],[139.9,66.3],[142.1,60.7],[145.3,55.7],[149.1,51.1],[153.7,47.3],[158.7,44.1],[164.3,41.9],[170.1,40.5],[176.0,40.0],[181.9,40.5],[187.7,41.9],[193.3,44.1],[198.3,47.3],[202.9,51.1],[206.7,55.7],[209.9,60.7],[212.1,66.3],[213.5,72.1],[214.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[176,78,176.0,109.9],"c":"force2","w":3.4,"parte":"c"},{"t":"circle","p":[176.0,109.9,4.222222222222222],"c":"force2","parte":"c"},{"t":"text","p":[176,26],"s":"qubit 2","size":14.5,"c":"muted"},{"t":"text","p":[176,142],"s":"3/4","size":17,"c":"force2","parte":"c"},{"t":"arrow","p":[242,78,220,78],"c":"muted","w":1.8},{"t":"text","p":[231,68],"s":"×2","size":13.5,"c":"muted"},{"t":"circle","p":[68,78,38],"c":"body"},{"t":"poly","pts":[[106.0,78.0],[105.5,83.9],[104.1,89.7],[101.9,95.3],[98.7,100.3],[94.9,104.9],[90.3,108.7],[85.3,111.9],[79.7,114.1],[73.9,115.5],[68.0,116.0],[62.1,115.5],[56.3,114.1],[50.7,111.9],[45.7,108.7],[41.1,104.9],[37.3,100.3],[34.1,95.3],[31.9,89.7],[30.5,83.9],[30.0,78.0],[30.5,72.1],[31.9,66.3],[34.1,60.7],[37.3,55.7],[41.1,51.1],[45.7,47.3],[50.7,44.1],[56.3,41.9],[62.1,40.5],[68.0,40.0],[73.9,40.5],[79.7,41.9],[85.3,44.1],[90.3,47.3],[94.9,51.1],[98.7,55.7],[101.9,60.7],[104.1,66.3],[105.5,72.1],[106.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[68,78,36.1,78.0],"c":"force3","w":3.4,"parte":"d"},{"t":"circle","p":[36.1,78.0,4.222222222222222],"c":"force3","parte":"d"},{"t":"text","p":[68,26],"s":"qubit 3","size":14.5,"c":"muted"},{"t":"text","p":[68,142],"s":"1/2","size":17,"c":"force3","parte":"d"},{"t":"arrow","p":[134,78,112,78],"c":"muted","w":1.8},{"t":"text","p":[123,68],"s":"×2","size":13.5,"c":"muted"}]}
---
$$\mathrm{QFT}\ket3=\tfrac14\bigl(\ket0+\parte{d}{e^{2\pi i\cdot\frac12}}\ket1\bigr)\bigl(\ket0+\parte{c}{e^{2\pi i\cdot\frac34}}\ket1\bigr)\bigl(\ket0+\parte{b}{e^{2\pi i\cdot\frac38}}\ket1\bigr)\bigl(\ket0+\parte{a}{e^{2\pi i\cdot\frac3{16}}}\ket1\bigr)$$

[a] $\tfrac3{16}$ : qubit $0$: $0{,}0011_2$, tutti i bit di $x$
[b] $\tfrac38$ : qubit $1$: il doppio, $0{,}011_2$
[c] $\tfrac34$ : qubit $2$: ancora il doppio, $0{,}11_2$
[d] $\tfrac12$ : qubit $3$: $\tfrac32$ giri, cioè mezzo giro; resta l'ultimo bit, $0{,}1_2$
:::

::: legge Forma a prodotto
Per ogni $x$ lo stato $\mathrm{QFT}\ket x$ è un prodotto di $n$ qubit. Il qubit $k$ è in

$$\frac{\ket0+e^{2\pi i\,x\,2^k/2^n}\ket1}{\sqrt2}.$$
:::

**Il confronto con le H.** Anche $H^{\otimes n}\ket x$ è un prodotto, con lancette che possono stare soltanto a $0$ e a $\tfrac12$: il qubit $k$ guarda il solo bit $x_k$. Nella trasformata di Fourier il qubit $k$ guarda gli ultimi $n-k$ bit di $x$ tutti insieme, con pesi decrescenti. È ciò che permette di sentire uno spostamento fra numeri interi, dove ci sono i riporti.

**Attenzione alle sovrapposizioni.** Il prodotto vale per un singolo $\ket x$. La trasformata di una sovrapposizione è una somma di prodotti, e in generale è intrecciata: un ritmo diventa un pettine, che non si scrive come qubit separati.

::: approfondimento Potenze della trasformata
Applicando la trasformata due volte si ottiene $\ket x\to\ket{-x}$, dove $-x$ è $N-x$ e lo zero resta fermo: il registro viene letto a rovescio. Quattro applicazioni riportano alla partenza. Una matrice con $\mathrm{QFT}^4=I$ può avere soltanto quattro autovalori, $1,-1,i,-i$. La trasformata di Fourier è quindi una specie di quarto di giro, che porta dalle posizioni alle frequenze, dalle frequenze alle posizioni cambiate di segno, e così via.
:::

## Le dimostrazioni {#dimostrazione}

**Le colonne sono perpendicolari.** Il prodotto interno delle colonne $x$ e $z$ è $\tfrac1N\sum_y\omega^{(z-x)y}$. Sono $N$ lancette, ciascuna avanzata di $\tfrac{z-x}N$ rispetto alla precedente. Se $z=x$ valgono tutte $1$ e la media è $1$. Se $z\neq x$ l'avanzamento è una frazione di giro, e dopo $N$ passi si sono fatti $z-x$ giri interi: la [somma geometrica](unit:trasformata-di-fourier-quantistica-1) è zero. $\square$

**Forma a prodotto.** Scriviamo $y=\sum_ky_k2^k$, con $y_k$ uguale a $0$ o $1$. La fase di un termine si spezza:

$$e^{2\pi i\,xy/2^n}=\prod_{k=0}^{n-1}e^{2\pi i\,x\,y_k2^k/2^n}.$$

Ogni fattore riguarda un qubit solo: vale $1$ se $y_k=0$, e $e^{2\pi i\,x2^k/2^n}$ se $y_k=1$. Sommare su tutti gli $y$ equivale a scegliere in tutti i modi $0$ o $1$ per ogni qubit, cioè a svolgere il prodotto della legge. $\square$

**Due volte.** L'ampiezza di $\ket z$ in $\mathrm{QFT}^2\ket x$ è $\tfrac1N\sum_y\omega^{xy}\omega^{yz}=\tfrac1N\sum_y\omega^{(x+z)y}$, che vale $1$ se $x+z$ è multiplo di $N$ e zero altrimenti: $z=N-x$, oppure $z=0$ se $x=0$. $\square$

## Esempi svolti {#esempi}

::: esempio Fasi dei qubit per $x=11$
$x=11=1011_2$ su quattro qubit. Scrivi le quattro lancette.

**Qubit 0.** $\tfrac{11}{16}=0{,}1011_2$.

**Qubit 1.** $\tfrac{22}{16}=1+\tfrac38$: resta $\tfrac38=0{,}011_2$.

**Qubit 2 e 3.** $\tfrac{44}{16}=2+\tfrac34$ dà $\tfrac34=0{,}11_2$; $\tfrac{88}{16}=5+\tfrac12$ dà $\tfrac12=0{,}1_2$.

**La lettura.** Da una lancetta alla successiva cade il bit più a sinistra. Le lancette di $11$ e di $3$ coincidono sui qubit $1$, $2$ e $3$: i due numeri differiscono per il bit che pesa $8$, e lo vede soltanto il qubit $0$.
:::

::: esempio Calcolo di una singola fase
Per $x=3$ trova la fase del termine $\ket{1010}$ di $\mathrm{QFT}\ket3$ in due modi.

**Con la definizione.** $y=10$: $\tfrac{3\cdot10}{16}=\tfrac{30}{16}=1+\tfrac78$. La fase è $\tfrac78$ di giro.

**Con le lancette.** Sono accesi i qubit $3$ e $1$: $\tfrac12+\tfrac38=\tfrac78$.

**La lettura.** Il secondo modo usa due addendi già pronti, e funziona allo stesso modo per qualunque termine.
:::

::: esempio Memoria occupata dalla matrice
La matrice della trasformata su $20$ qubit ha $2^{20}$ righe e altrettante colonne. Quanta memoria serve per scriverla? E per la forma a prodotto di una colonna?

**La matrice.** $2^{40}\approx1{,}1\cdot10^{12}$ numeri complessi da $16$ byte: quasi $18$ mila miliardi di byte.

**Il prodotto.** Venti angoli.

**La lettura.** Chi simula una QFT non costruisce mai la matrice. Usa il circuito, oppure la trasformata veloce, che nasce dalla stessa scomposizione.
:::

```qiskit La matrice, il prodotto e la porta di Qiskit
import numpy as np
from qiskit.circuit.library import QFTGate
from qiskit.quantum_info import Operator

def radici(n):
    N = 2**n
    return np.array([[np.exp(2j * np.pi * x * y / N) for x in range(N)] for y in range(N)]) / np.sqrt(N)

def prodotto(n, x):
    """La colonna x, montata qubit per qubit dal più alto."""
    v = np.array([1])
    for k in reversed(range(n)):
        v = np.kron(v, [1, np.exp(2j * np.pi * x * 2**k / 2**n)]) / np.sqrt(2)
    return v

F = radici(4)
print("unitaria:", np.allclose(F.conj().T @ F, np.eye(16)))
print("colonne uguali ai prodotti:", all(np.allclose(F[:, x], prodotto(4, x)) for x in range(16)))
print("uguale alla porta di Qiskit:", np.allclose(Operator(QFTGate(4)).data, F))
print("due volte, 3 va in", int(np.argmax(abs((F @ F)[:, 3]))), " quattro volte è l'identità:",
      np.allclose(np.linalg.matrix_power(F, 4), np.eye(16)))
for k in range(4):
    print(f"x = 11, qubit {k}: {11 * 2**k % 16 / 16} di giro")
>>> uscita
unitaria: True
colonne uguali ai prodotti: True
uguale alla porta di Qiskit: True
due volte, 3 va in 13  quattro volte è l'identità: True
x = 11, qubit 0: 0.6875 di giro
x = 11, qubit 1: 0.375 di giro
x = 11, qubit 2: 0.75 di giro
x = 11, qubit 3: 0.5 di giro
```

La matrice scritta con la definizione, il prodotto di lancette e la porta pronta di Qiskit coincidono. La penultima riga conferma che due trasformate portano $3$ in $16-3$.

## Gli errori tipici {#errori}

::: errore Intreccio attribuito a ogni trasformata
Da un $\ket x$ solo escono qubit indipendenti. L'intreccio compare quando in entrata c'è una sovrapposizione, e in quel caso il circuito lo crea o lo scioglie.
:::

::: errore Confusione fra trasformata e inversa
Differiscono per il verso delle lancette. Sulle letture di un ritmo la differenza sparisce, perché le probabilità sono uguali; quando invece si vuole ritrovare $x$ da $\mathrm{QFT}\ket x$ la trasformata sbagliata dà $N-x$.
:::

::: errore Numerazione inversa dei qubit
Il qubit $0$ porta tutti i bit di $x$, il più alto soltanto l'ultimo. Libri e programmi usano ordini diversi: conviene provare con $x=1$ e guardare quale qubit ha la lancetta a mezzo giro.
:::

## Esercizi {#esercizi}

::: esercizio Trasformata su quattro posti [base]
Scrivi $\mathrm{QFT}_4\ket2$ e riconosci i due qubit che lo compongono.
>>> soluzione
**La colonna.** $\tfrac12(1,-1,1,-1)$: $\tfrac12\bigl(\ket{00}-\ket{01}+\ket{10}-\ket{11}\bigr)$.
---
**I qubit.** Il qubit $0$ ha lancetta $\tfrac24=\tfrac12$: $\ket-$. Il qubit $1$ ha $\tfrac44=1$, cioè zero: $\ket+$. Il prodotto è $\ket+\ket-$.
:::

::: esercizio Ricostruzione del numero dalle fasi [base]
Su quattro qubit le lancette sono, dal qubit $3$ al qubit $0$: $0$, $\tfrac12$, $\tfrac14$, $\tfrac58$. Quanto vale $x$?
>>> soluzione
**Dal qubit 0.** $\tfrac x{16}=\tfrac58$: $x=10$.
---
**Il controllo.** $\tfrac{20}{16}\to\tfrac14$, $\tfrac{40}{16}\to\tfrac12$, $\tfrac{80}{16}\to0$. Le altre lancette ripetono parti della prima.
:::

::: esercizio Coincidenza con la trasformata di Hadamard [medio]
Trova un $x\neq0$ per cui $\mathrm{QFT}\ket x$ è uguale a $H^{\otimes n}$ applicata a un numero della base. Quale numero?
>>> soluzione
**La condizione.** Tutte le lancette devono stare a $0$ o a $\tfrac12$. La più esigente è quella del qubit $0$: $\tfrac x{2^n}=\tfrac12$, cioè $x=2^{n-1}$.
---
**Le altre.** Il qubit $k\ge1$ ha $2^{k-1}$ giri interi: zero.
---
**Il numero.** Solo il qubit $0$ è in $\ket-$: è $H^{\otimes n}\ket{0\cdots01}$. La trasformata di $\ket{10\cdots0}$ e le $H$ su $\ket{0\cdots01}$ danno lo stesso stato, a segni alterni.
:::

::: esercizio Lettura della trasformata un qubit alla volta [medio]
Hai molte copie di $\mathrm{QFT}\ket x$ e puoi misurare un qubit alla volta, ciascuno nella base $\ket+,\ket-$. Quale bit di $x$ si trova con certezza misurando il qubit $n-1$? Perché con gli altri serve qualcosa in più?
>>> soluzione
**Il qubit più alto.** La lancetta è $0{,}x_0$: $\ket+$ se l'ultimo bit è $0$, $\ket-$ se è $1$. La misura lo rivela.
---
**Il qubit $n-2$.** La lancetta è $0{,}x_1x_0$: quattro posizioni possibili, e la base $\ket+,\ket-$ ne distingue due.
---
**Il rimedio.** Conoscendo già $x_0$, si gira la lancetta indietro di $\tfrac{x_0}4$: resta $0{,}x_1$, e la misura è di nuovo certa. Continuando così si legge tutto $x$, una cifra per volta.
:::

::: esercizio Autovalori della trasformata [avanzato]
Dimostra che $\mathrm{QFT}^4=I$ e che gli autovalori sono fra $1,-1,i,-i$. Per $N=2$ quali compaiono?
>>> soluzione
**Quattro volte.** $\mathrm{QFT}^2$ porta $\ket x$ in $\ket{-x}$, con i numeri contati modulo $N$. Ripetendo, $\ket{-(-x)}=\ket x$.
---
**Gli autovalori.** Se $\mathrm{QFT}\ket v=\lambda\ket v$, allora $\ket v=\mathrm{QFT}^4\ket v=\lambda^4\ket v$, e $\lambda^4=1$: le quattro radici.
---
**Con $N=2$.** La trasformata è $H$, e $H^2=I$: restano $1$ e $-1$. Infatti con due posti $-x$ e $x$ coincidono. $\square$
:::

## Hai capito? {#domande}

::: domanda Numero di angoli indipendenti
Perché per descrivere $\mathrm{QFT}\ket x$ bastano $n$ angoli?
(x) Perché la fase di ogni termine è la somma delle lancette dei suoi qubit accesi. | Lo stato è un prodotto di $n$ qubit.
( ) Perché le altre fasi sono tutte zero. | Sono quasi tutte diverse da zero.
( ) Perché dopo la misura restano $n$ bit. | La forma a prodotto vale prima di qualunque misura.
:::

::: domanda Dipendenza delle fasi dal bit più alto
Cambi il bit **più alto** di $x$. Quali lancette di $\mathrm{QFT}\ket x$ si muovono?
(x) Soltanto quella del qubit $0$, di mezzo giro. | Le altre fanno giri interi in più.
( ) Soltanto quella del qubit più alto. | Quella dipende dal bit più basso di $x$.
( ) Tutte, di quantità diverse. | Accade cambiando il bit più basso.
:::

::: domanda Doppia applicazione della trasformata
A $\mathrm{QFT}\ket5$, su quattro qubit, applichi di nuovo la QFT invece dell'inversa. Che cosa leggi?
(x) $11$. | Due trasformate portano $x$ in $16-x$.
( ) $5$, perché le probabilità non cambiano. | Qui cambia il posto in cui sta l'ampiezza.
( ) Un numero a caso. | Il risultato è una configurazione sola, con certezza.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La matrice ha in riga $y$ e colonna $x$ il numero $\omega^{xy}/\sqrt N$, con $\omega=e^{2\pi i/N}$; per $N=2$ è $H$.
- $\mathrm{QFT}\ket x$ è un prodotto: il qubit $k$ ha la lancetta a $x2^k/2^n$ giri.
- In base due la lancetta del qubit $k$ è $0{,}x_{n-k-1}\dots x_0$.
- L'inversa gira le lancette al contrario; due trasformate danno $x\to-x$.
:::

**Prima di questa lezione**: [Periodicità e trasformata di Fourier](unit:trasformata-di-fourier-quantistica-1); [Sfera di Bloch](unit:qubit-2).

**Dopo questa lezione**: [Realizzazione circuitale](unit:trasformata-di-fourier-quantistica-3).

**Per approfondire**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sezione 5.1; R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, «Quantum algorithms revisited», 1998.
