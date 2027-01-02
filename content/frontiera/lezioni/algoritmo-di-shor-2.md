---
unit: algoritmo-di-shor-2
titolo: Preparazione dello stato periodico
sottotitolo: Due registri, una lettura che lascia un pettine, e la trasformata che lo ascolta
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stato periodico e successione delle potenze
Per scomporre un numero di seicento cifre [basta conoscere il periodo](unit:algoritmo-di-shor-1) delle potenze di una base. Il periodo può avere quasi seicento cifre anche lui: nessuna memoria potrebbe contenere l'elenco delle potenze, e nessuna vita basterebbe a scorrerlo. Come si trova la distanza fra due ripetizioni senza vederne nemmeno una?
:::

Un registro di qualche migliaio di qubit può tenere tutte le potenze insieme, come termini di un solo stato. Leggerle una per una è impossibile, e per fortuna inutile. Serve soltanto il ritmo, che è una proprietà dell'insieme, e la trasformata di Fourier lo porta in superficie.

## L'idea in parole {#idea}

::: idea La lampada stroboscopica
Una ruota gira nel buio, e una lampada manda un lampo ogni volta che una certa tacca passa in alto. Dai lampi non sai quale tacca sia stata scelta, né quando la ruota è partita. Sai che arrivano a intervalli uguali, e l'intervallo è la durata di un giro.
:::

Leggere il secondo registro equivale a scegliere una tacca: restano soltanto gli esponenti $x$ per cui $a^x$ ha quel valore, e distano fra loro di un periodo esatto. Quale tacca sia uscita non conta.

L'analogia ha due limiti.

- I lampi arrivano uno dopo l'altro, e basta aspettarne due. Gli esponenti sono termini di uno stato, e una lettura ne dà uno solo.
- La lampada è stata puntata da qualcuno. Qui la tacca la sceglie il caso, e a ogni esecuzione è diversa.

## L'esperimento guidato {#esperimento}

Nel laboratorio $n=21$ e la base è $2$, con periodo $6$. In alto ci sono gli esponenti rimasti dopo aver letto il secondo registro, in basso le probabilità di leggere il primo dopo la trasformata.

::: previsione Invarianza del periodo rispetto alla lettura
Ripeti la lettura del secondo registro, ed esce un valore diverso. Che cosa cambia nel disegno in basso?
( ) I picchi si spostano di quanto si è spostato il pettine.
( ) Cambia il numero dei picchi.
(x) Quasi nulla: i picchi restano nello stesso posto.
( ) I picchi si scambiano fra loro.
>>> esito
Lo spostamento del pettine diventa una fase, e le probabilità la ignorano. Può cambiare di uno il numero dei denti, e con esso l'altezza dei picchi, di pochissimo. Per questo le letture di esecuzioni diverse si possono mettere insieme.
:::

::: laboratorio periodo
{"vista":"pettine","n":21,"base":2,"qubit":7,"seme":1}
---
Leggi più volte il secondo registro e segui il pettine. Poi trasforma e leggi il primo: quali valori escono, e a quali multipli di $\tfrac{128}6$ sono vicini? Aumenta i qubit fino a $9$: i picchi si stringono? La loro probabilità totale cresce?
:::

Il numero dei picchi è il periodo. Non si possono contare, perché ogni esecuzione ne mostra uno solo; la posizione di quell'uno, però, è già un indizio preciso.

## Il formalismo {#formalismo}

Servono due registri. Il primo ha $t$ qubit e contiene l'esponente $x$, da $0$ a $Q-1$ con $Q=2^t$. Il secondo contiene il resto $a^x\bmod n$, e gli bastano i bit di $n$.

::: lettura I tre tempi del circuito
{"w":430,"h":188,"items":[{"t":"line","p":[52,48,408,48],"c":"muted","w":1.8},{"t":"line","p":[52,53,408,53],"c":"muted","w":1.8},{"t":"line","p":[52,122,408,122],"c":"muted","w":1.8},{"t":"line","p":[52,127,408,127],"c":"muted","w":1.8},{"t":"text","p":[30,56],"s":"|0⟩","size":17,"c":"ax"},{"t":"text","p":[30,130],"s":"|0⟩","size":17,"c":"ax"},{"t":"rect","p":[69.0,34,34,32],"c":"body","r":5},{"t":"rect","p":[69.0,34,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[86,56],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[132,22,92,130],"c":"body","r":6},{"t":"rect","p":[132,22,92,130],"c":"accent","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[178.0,94.0],"s":"aˣ","size":22,"c":"ax","i":true,"parte":"u"},{"t":"rect","p":[245,108,34,32],"c":"body","r":5},{"t":"rect","p":[245,108,34,32],"c":"force3","r":5,"vuoto":true,"parte":"s"},{"t":"poly","pts":[[272.0,130.0],[271.7,127.4],[270.7,125.0],[269.1,122.9],[267.0,121.3],[264.6,120.3],[262.0,120.0],[259.4,120.3],[257.0,121.3],[254.9,122.9],[253.3,125.0],[252.3,127.4],[252.0,130.0]],"c":"force3","w":1.8,"parte":"s"},{"t":"line","p":[262,130,270,116],"c":"force3","w":1.8,"parte":"s"},{"t":"rect","p":[288,26,62,50],"c":"body","r":6},{"t":"rect","p":[288,26,62,50],"c":"force","r":6,"vuoto":true,"parte":"q"},{"t":"text","p":[319.0,58.0],"s":"QFT","size":17,"c":"ax","i":true,"parte":"q"},{"t":"rect","p":[371,34,34,32],"c":"body","r":5},{"t":"rect","p":[371,34,34,32],"c":"force","r":5,"vuoto":true,"parte":"q"},{"t":"poly","pts":[[398.0,56.0],[397.7,53.4],[396.7,51.0],[395.1,48.9],[393.0,47.3],[390.6,46.3],[388.0,46.0],[385.4,46.3],[383.0,47.3],[380.9,48.9],[379.3,51.0],[378.3,53.4],[378.0,56.0]],"c":"force","w":1.8,"parte":"q"},{"t":"line","p":[388,56,396,42],"c":"force","w":1.8,"parte":"q"},{"t":"text","p":[178,176],"s":"le potenze","size":14.5,"c":"accent","parte":"u"},{"t":"text","p":[276,176],"s":"un valore","size":14.5,"c":"force3","parte":"s"},{"t":"text","p":[376,104],"s":"i picchi","size":14.5,"c":"force","parte":"q"}]}
---
$$\begin{aligned}\parte{h}{\ket0\ket0}&\to\frac1{\sqrt Q}\sum_x\ket x\parte{u}{\ket{a^x\bmod n}}\\&\to\sqrt{\frac rQ}\sum_j\ket{x_0+jr}\,\parte{s}{\ket{a^{x_0}}}\;\parte{q}{\xrightarrow{\ \mathrm{QFT}\ }}\;\text{picchi vicino a }k\tfrac Qr\end{aligned}$$

[h] $\ket0\ket0$ : una $H$ su ogni qubit del primo registro mette tutti gli esponenti
[u] $\ket{a^x\bmod n}$ : l'elevamento a potenza, la parte lunga del circuito
[s] $\ket{a^{x_0}}$ : una lettura del secondo registro lascia un pettine di passo $r$
[q] $\mathrm{QFT}$ : il pettine diventa picchi, a distanza $\tfrac Qr$
:::

**Elevare a potenza in modo reversibile.** Scrivendo $x$ in base due, $a^x$ è un prodotto:

$$a^x=\prod_{k=0}^{t-1}\bigl(a^{2^k}\bigr)^{x_k}.$$

Il qubit $k$ del primo registro comanda una moltiplicazione per il numero $a^{2^k}\bmod n$. Questi $t$ numeri si calcolano prima, su un calcolatore ordinario, elevando ogni volta al quadrato il precedente. La macchina quantistica esegue quindi $t$ moltiplicazioni controllate, ciascuna per una costante nota.

::: legge Distribuzione delle letture
Con $Q\ge n^2$ una lettura del primo registro è, con probabilità almeno del $40\%$, l'intero più vicino a $k\tfrac Qr$ per qualche $k$ fra $0$ e $r-1$, tutti ugualmente probabili o quasi. Le porte crescono come il cubo del numero di bit di $n$, con l'aritmetica elementare.
:::

**Lo stesso circuito, visto come stima di fase.** Sia $U$ la moltiplicazione per $a$: $U\ket y=\ket{ay\bmod n}$. Applicandola $r$ volte si torna alla partenza, quindi le sue fasi sono multipli di $\tfrac1r$. Il primo registro comanda le potenze $U^{2^k}$: è la [stima di fase](unit:stima-di-fase-2) di $U$, e la lettura dà una fase $\tfrac kr$. Il secondo registro parte da $\ket1$, che contiene tutti gli stati propri con lo stesso peso.

In questa veste si vede da dove viene la velocità: le potenze $U^{2^k}$ costano tutte uguale, perché il calcolatore ordinario ha già preparato le costanti.

::: approfondimento Lettura intermedia facoltativa
La lettura del secondo registro aiuta a ragionare e il circuito ne può fare a meno. Se nessuno lo legge, il primo registro si trova in una miscela di pettini con inizi diversi, e ognuno dà gli stessi picchi. La statistica finale è identica. Anche il primo registro si può ridurre: leggendo le cifre una alla volta, come nella [stima con un controllo solo](unit:stima-di-fase-2), i suoi $t$ qubit diventano uno, riusato $t$ volte. Il conto dei qubit è allora dominato dal secondo registro e dallo spazio per moltiplicare.
:::

## Le dimostrazioni {#dimostrazione}

**Che cosa resta dopo la lettura.** Lo stato è $\tfrac1{\sqrt Q}\sum_x\ket x\ket{a^x}$. Se il secondo registro dà il valore $w$, restano gli $x$ con $a^x\equiv w$. Dentro un periodo le potenze sono tutte diverse, quindi c'è un solo $x_0<r$, e gli altri sono $x_0+jr$. $\square$

**Gli stati propri della moltiplicazione.** Per $k=0,\dots,r-1$ poniamo

$$\ket{u_k}=\frac1{\sqrt r}\sum_{j=0}^{r-1}e^{-2\pi i\,kj/r}\ket{a^j\bmod n}.$$

$U$ porta $\ket{a^j}$ in $\ket{a^{j+1}}$. Rinominando l'indice si raccoglie un fattore: $U\ket{u_k}=e^{2\pi i\,k/r}\ket{u_k}$. Il termine $j=r$ coincide con $j=0$, perché $a^r\equiv1$ e la fase ha fatto $k$ giri interi. $\square$

**La partenza giusta.** Sommando, $\tfrac1{\sqrt r}\sum_k\ket{u_k}=\tfrac1r\sum_j\Bigl(\sum_ke^{-2\pi i\,kj/r}\Bigr)\ket{a^j}$. La somma fra parentesi vale $r$ per $j=0$ e zero per gli altri: resta $\ket{a^0}=\ket1$. Il secondo registro in $\ket1$ è quindi una somma di tutti gli stati propri con peso $\tfrac1r$. $\square$

## Esempi svolti {#esempi}

::: esempio Esecuzione completa per $n=15$
$n=15$, $a=7$, otto qubit nel primo registro. Il secondo registro dà $4$. Che cosa resta, e che cosa si può leggere?

**Il pettine.** Le potenze di $7$ sono $1,7,4,13,1,\dots$: il valore $4$ esce per $x=2,6,10,\dots,254$, cioè $64$ esponenti.

**I picchi.** $\tfrac{256}4=64$: si legge $0$, $64$, $128$ o $192$, ognuno con probabilità $\tfrac14$.

**La lettura.** $\tfrac{64}{256}=\tfrac14$ e $\tfrac{192}{256}=\tfrac34$ danno $r=4$. Con $128$ si ha $\tfrac12$, e con $0$ nulla: metà delle esecuzioni basta.
:::

::: esempio Costanti delle moltiplicazioni controllate
Per $n=21$, $a=2$ e nove qubit di controllo, scrivi i numeri $a^{2^k}\bmod21$.

**I primi.** $2$, $4$, $16$, poi $16^2=256\equiv4$.

**Gli altri.** $4^2=16$, $16^2\equiv4$, e così via: $2,4,16,4,16,4,16,4,16$.

**La lettura.** Otto elevamenti al quadrato, a mano. Per una chiave di $2048$ bit sono qualche migliaio, e un telefono li fa in un istante.
:::

::: esempio Numero di qubit per $2048$ bit
Una chiave ha $2048$ bit. Quanti qubit servono con la ricetta di questa lezione?

**Il primo registro.** $Q\ge n^2$ chiede $4096$ qubit.

**Il secondo.** $2048$, più altrettanti o poco più per moltiplicare in modo reversibile.

**La lettura.** Circa ottomila, di cui metà si risparmia con un controllo riusato. Sono qubit **perfetti**: ciascuno richiede centinaia o migliaia di qubit reali, come si vedrà nella [quarta lezione](unit:algoritmo-di-shor-4).
:::

```qiskit Il circuito intero per quindici
from fractions import Fraction
from math import gcd
from qiskit import QuantumCircuit
from qiskit.circuit.library import QFTGate
from qiskit.quantum_info import Statevector

T = 6                                      # qubit dell'esponente: 0..5; il resto sta in 6..9
R = [T, T + 1, T + 2, T + 3]

def per_due(qc, c):
    """Raddoppiare modulo 15 fa scorrere i quattro bit di un posto."""
    for a, b in ((2, 3), (1, 2), (0, 1)):
        qc.cswap(c, R[a], R[b])

def per_quattro(qc, c):
    for a, b in ((0, 2), (1, 3)):
        qc.cswap(c, R[a], R[b])

qc = QuantumCircuit(T + 4)
qc.h(range(T))
qc.x(R[0])                                 # il secondo registro parte da 1
per_due(qc, 0)                             # 2^1 = 2
per_quattro(qc, 1)                         # 2^2 = 4; da 2^4 in poi si moltiplica per 1
qc.append(QFTGate(T).inverse(), range(T))

p = Statevector(qc).probabilities(range(T))
for y, v in enumerate(p):
    if v > 1e-9:
        f = Fraction(y, 2**T)
        r = f.denominator
        b = pow(2, r // 2, 15)
        esito = f"{gcd(b - 1, 15)} x {gcd(b + 1, 15)}" if pow(2, r, 15) == 1 else "si riprova"
        print(f"lettura {y:2}  probabilità {v:.3f}  {y}/{2**T} = {f}  r = {r}: {esito}")
print("porte a tre qubit:", qc.count_ops()["cswap"])
>>> uscita
lettura  0  probabilità 0.250  0/64 = 0  r = 1: si riprova
lettura 16  probabilità 0.250  16/64 = 1/4  r = 4: 3 x 5
lettura 32  probabilità 0.250  32/64 = 1/2  r = 2: si riprova
lettura 48  probabilità 0.250  48/64 = 3/4  r = 4: 3 x 5
porte a tre qubit: 5
```

Con $15$ il circuito si riduce a cinque scambi controllati, perché le potenze di $2$ tornano subito a $1$. Per numeri veri nessuna moltiplicazione si semplifica così, e una dimostrazione su $15$ dice poco su ciò che viene dopo.

## Gli errori tipici {#errori}

::: errore Lettura prematura del primo registro
Dopo l'elevamento a potenza si leggerebbe un esponente a caso e la sua potenza. È ciò che si ottiene con un dado e una calcolatrice.
:::

::: errore Residui nei qubit di servizio
Le moltiplicazioni usano qubit in più per i riporti. Se alla fine contengono qualcosa che dipende da $x$, gli esponenti smettono di interferire e il pettine non si vede. Vanno [disfatti](unit:porte-a-piu-qubit-3) dopo ogni moltiplicazione.
:::

::: errore Secondo registro inizializzato a zero
Per la moltiplicazione lo zero è un punto morto: $a\cdot0=0$, e nessuna potenza compare. Il registro parte da $1$, cioè da $a^0$.
:::

## Esercizi {#esercizi}

::: esercizio Esponenti compatibili con una lettura [base]
Nel caso $n=15$, $a=7$ il secondo registro dà $13$. Quali esponenti restano? Cambiano le letture possibili alla fine?
>>> soluzione
**Gli esponenti.** $7^3\equiv13$: restano $3,7,11,\dots,255$.
---
**Le letture.** Ancora $0,64,128,192$ con probabilità $\tfrac14$. L'inizio $3$ è finito nelle fasi.
:::

::: esercizio Numero di termini dello stato periodico [base]
Con $n=21$, $a=2$ e $Q=512$ il secondo registro dà $8$. Quanti esponenti restano? Vicino a quali letture sono i picchi?
>>> soluzione
**I denti.** $2^3=8$: $x=3,9,15,\dots,507$, cioè $85$ esponenti.
---
**I picchi.** $\tfrac{512}6\approx85{,}33$: $0$, $85$, $171$, $256$, $341$, $427$.
:::

::: esercizio Conteggio delle moltiplicazioni [medio]
Un numero ha $b$ bit. Il primo registro ne ha $2b$, e una moltiplicazione modulare controllata costa circa $c\,b^2$ porte. Quante porte in tutto? Di quanto cresce il lavoro raddoppiando i bit?
>>> soluzione
**Il totale.** $2b$ moltiplicazioni da $c\,b^2$: $2c\,b^3$. La trasformata, con circa $\tfrac{(2b)^2}2$ porte, è trascurabile.
---
**Il doppio dei bit.** Otto volte. Con il migliore metodo ordinario conosciuto, passare da $1024$ a $2048$ bit moltiplica il lavoro per circa un miliardo.
:::

::: esercizio Traslazione di metà periodo [medio]
Il periodo è pari. Dopo aver letto il secondo registro applichi al primo una sola $H$, sul qubit meno significativo, e lo leggi. Che cosa impari? Perché non basta?
>>> soluzione
**Lo stato.** Con $r$ pari gli esponenti $x_0+jr$ hanno tutti la stessa parità: il qubit $0$ è in $\ket0$ oppure in $\ket1$, separato dagli altri.
---
**La lettura.** Dopo la $H$ esce $0$ o $1$ alla pari, sempre. Senza la $H$ esce la parità di $x_0$, che è a caso.
---
**La lezione.** Il periodo riguarda i rapporti fra tutti i termini. Serve una trasformazione che coinvolga l'intero registro.
:::

::: esercizio Unitarietà della moltiplicazione modulare [avanzato]
Dimostra che $\ket y\to\ket{ay\bmod n}$ è una trasformazione permessa se $a$ non ha fattori in comune con $n$, e che non lo è altrimenti. Che cosa si fa con le configurazioni $y\ge n$?
>>> soluzione
**Con $a$ invertibile.** Se $ay\equiv az$, moltiplicando per $a^{-1}$ si ha $y\equiv z$: la funzione scambia fra loro i resti senza sovrapporli. È una permutazione delle configurazioni, quindi unitaria.
---
**Con un fattore comune $d$.** $a\cdot\tfrac nd\equiv0=a\cdot0$: due configurazioni diverse finirebbero nella stessa, e l'informazione andrebbe perduta.
---
**Le altre.** Si lasciano ferme: $\ket y\to\ket y$ per $y\ge n$. La permutazione resta una permutazione, e quei casi non compaiono mai partendo da $1$. $\square$
:::

## Hai capito? {#domande}

::: domanda Funzione della lettura intermedia
Dopo l'elevamento a potenza si legge il secondo registro. Che cosa si ottiene?
(x) Un primo registro con esponenti equidistanti, a distanza $r$. | Sono quelli che danno la stessa potenza.
( ) Il periodo. | Si ottiene una potenza a caso, che da sola dice poco.
( ) L'esponente corrispondente a quella potenza. | Ne restano molti, tutti insieme.
:::

::: domanda Elevamento a potenza per quadrati ripetuti
Un registro di $4096$ controlli comanda potenze fino a $a^{2^{4095}}$. Perché il circuito non è infinitamente lungo?
( ) Perché la macchina esegue tutte le potenze insieme. | Le moltiplicazioni sono $4096$, una dopo l'altra.
( ) Perché le potenze alte sono sempre $1$. | Accade per $15$, e per numeri grandi quasi mai.
(x) Perché ogni potenza è una sola moltiplicazione per una costante calcolata prima. | I quadrati ripetuti la trovano su un calcolatore ordinario.
:::

::: domanda Variabilità fra esecuzioni
In due esecuzioni il secondo registro dà valori diversi, e il primo dà $85$ e $341$. Si possono usare insieme?
(x) Sì: entrambe sono vicine a multipli di $\tfrac Qr$. | La posizione dei picchi dipende soltanto dal periodo.
( ) No: i pettini erano diversi. | Il passo era lo stesso, e la partenza sparisce dalle probabilità.
( ) Soltanto se i due valori del secondo registro coincidono. | Accadrebbe una volta su $r$, e per numeri grandi mai.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il primo registro tiene tutti gli esponenti, il secondo le potenze modulo $n$.
- Leggere il secondo lascia un pettine di passo $r$; la trasformata lo cambia in picchi vicini a $k\tfrac Qr$.
- È la stima di fase della moltiplicazione per $a$, che ha fasi $\tfrac kr$.
- La velocità viene dalle costanti $a^{2^k}$, calcolate prima: le porte crescono come il cubo dei bit.
:::

**Prima di questa lezione**: [Fattorizzazione e ricerca del periodo](unit:algoritmo-di-shor-1); [Algoritmo di stima di fase](unit:stima-di-fase-2).

**Dopo questa lezione**: [Frazioni continue ed estrazione del periodo](unit:algoritmo-di-shor-3).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 3.4, 3.7 e 3.8; S. Beauregard, «Circuit for Shor's algorithm using 2n+3 qubits», 2003.
