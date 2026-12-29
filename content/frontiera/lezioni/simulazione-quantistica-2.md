---
unit: simulazione-quantistica-2
titolo: Formula di Trotter
sottotitolo: Due spinte che non si possono dare insieme si danno a turno, un poco per volta
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Evoluzione con termini incompatibili
I [legami e il campo](unit:simulazione-quantistica-1) agiscono sulla catena nello stesso momento. Una macchina quantistica sa eseguire i legami da soli, con qualche CNOT, e il campo da solo, con un giro per qubit. Il problema è che li esegue uno dopo l'altro. Come si imitano due spinte simultanee con spinte in fila?
:::

La risposta di Seth Lloyd, del $1996$, sta in una parola: **alternare**. Si divide il tempo in tanti passi corti, e in ogni passo si dà prima una spinta e poi l'altra. Se i passi sono abbastanza corti la differenza svanisce.

Resta da sapere quanto corti, perché ogni passo costa porte, e ogni porta sbaglia un poco.

## L'idea in parole {#idea}

::: idea Attraversare in diagonale una città a isolati
Vuoi andare verso nord-est in una città di strade perpendicolari. La diagonale è vietata, quindi alterni: un isolato a est, uno a nord, e così via. Da lontano il tuo percorso sembra una linea obliqua. Se invece fai tutta la strada verso est e poi tutta quella verso nord, passi da quartieri completamente diversi.
:::

L'est è il legame, il nord è il campo, l'isolato è il passo.

L'analogia ha due limiti.

- In città arrivi allo stesso incrocio comunque tu alterni. Qui l'ordine conta: le due spinte sono giri attorno ad assi diversi, e scambiarli porta altrove. L'errore nasce tutto da qui.
- In città camminare a passi corti allunga la fatica e lascia uguale la distanza. Qui passi più corti vogliono dire più porte, e su una macchina rumorosa oltre un certo numero si peggiora.

## L'esperimento guidato {#esperimento}

Quattro spin partono tutti in su, e all'improvviso si accende il campo. La linea blu è la magnetizzazione esatta, cioè la media di $Z$ sugli spin; i punti arancio sono quelli del circuito, uno per passo.

::: previsione Errore e numero dei passi
Con $16$ passi del primo ordine lo stato finale somiglia a quello esatto al $94{,}9\%$. E con $32$?
( ) Circa il $97{,}5\%$: la mancanza si dimezza.
(x) Circa il $99\%$: la mancanza si divide per cinque.
( ) Esattamente il $100\%$.
( ) Meno di prima: ci sono più porte.
>>> esito
La **distanza** fra i due stati si dimezza, e la somiglianza è un quadrato: la mancanza scende a circa un quarto, qui anche un poco di più. L'ultima risposta varrebbe su una macchina con rumore, e il laboratorio ne simula una perfetta.
:::

::: laboratorio catene
{"vista":"passi","qubit":4,"campo":0.7,"tempo":4,"passi":8,"ordine":1,"scelte":[{"nome":"otto passi","passi":8,"ordine":1},{"nome":"sedici passi","passi":16,"ordine":1},{"nome":"secondo ordine","passi":8,"ordine":2}]}
---
Aumenta i passi finché i punti cadono sulla curva. Poi torna a otto e scegli il secondo ordine: quanti passi del primo ordine servono per fare altrettanto? Infine porta il campo a zero, e spiega perché ne basta uno.
:::

Con un passo solo il circuito esegue tutti i legami e poi tutto il campo, e finisce lontanissimo. Con otto passi del secondo ordine la somiglianza è già il $93\%$, contro il $69\%$ del primo, e le porte a due qubit sono le stesse, $48$.

## Il formalismo {#formalismo}

Con $\hbar=1$ uno stato evolve per un tempo $t$ sotto l'azione di $e^{-iHt}$: ogni livello di energia $E$ gira la propria fase di $-Et$. Scriviamo $H=A+B$, con $A=-J\sum ZZ$ e $B=-h\sum X$.

Se $A$ e $B$ si [scambiassero](unit:osservabili-e-autovalori-3), $e^{-i(A+B)t}$ sarebbe uguale a $e^{-iAt}e^{-iBt}$, come per i numeri. Il **commutatore** $[A,B]=AB-BA$ misura quanto questo è falso.

::: definizione Formula di Trotter
Si divide $t$ in $r$ passi lunghi $\delta=\tfrac tr$. La **formula del primo ordine** esegue in ogni passo $e^{-iA\delta}e^{-iB\delta}$. Quella del **secondo ordine** divide una delle due parti in due metà: $e^{-iB\delta/2}\,e^{-iA\delta}\,e^{-iB\delta/2}$.
:::

::: lettura Approssimazione a passi alternati
{"w":436,"h":240,"items":[{"t":"line","p":[46,206,399.6,206],"c":"muted","w":1.4},{"t":"line","p":[46,206,46,25.8],"c":"muted","w":1.4},{"t":"poly","pts":[[46.0,206.0],[57.3,205.1],[68.7,203.4],[80.0,201.2],[91.3,198.5],[102.7,195.4],[114.0,192.0],[125.3,188.2],[136.7,184.1],[148.0,179.7],[159.3,175.0],[170.7,170.1],[182.0,164.9],[193.3,159.5],[204.7,153.8],[216.0,147.9],[227.3,141.8],[238.7,135.5],[250.0,129.0],[261.3,122.3],[272.7,115.3],[284.0,108.2],[295.3,100.9],[306.7,93.4],[318.0,85.7],[329.3,77.9],[340.7,69.8],[352.0,61.6],[363.3,53.2],[374.7,44.7],[386.0,36.0]],"c":"force","w":3.4,"parte":"e"},{"t":"poly","pts":[[46.0,206.0],[114.0,206.0],[114.0,192.8],[182.0,192.8],[182.0,167.4],[250.0,167.4],[250.0,133.6],[318.0,133.6],[318.0,92.9],[386.0,92.9],[386.0,46.2]],"c":"accent","w":2.6,"dash":"6 4","parte":"p"},{"t":"circle","p":[46,206,5],"c":"ax"},{"t":"circle","p":[386,36,6],"c":"force","parte":"e"},{"t":"circle","p":[386,46.2,6],"c":"accent","parte":"p"},{"t":"text","p":[196,74],"s":"le due spinte insieme","size":15,"c":"force","parte":"e"},{"t":"text","p":[322,194],"s":"a turno, un poco per volta","size":15,"c":"accent","parte":"p"},{"t":"text","p":[216,228],"s":"legami","size":14,"c":"muted"},{"t":"text","p":[54,32],"s":"campo","size":14,"c":"muted","a":"start"}]}
---
$$\parte{e}{e^{-i(A+B)t}}\;\approx\;\Bigl(\parte{p}{e^{-iAt/r}\,e^{-iBt/r}}\Bigr)^r$$

[e] $e^{-i(A+B)t}$ : ciò che fa la natura: le due spinte insieme, per tutto il tempo
[p] $e^{-iAt/r}e^{-iBt/r}$ : ciò che fa il circuito: un passo di legami e uno di campo, ripetuti $r$ volte
:::

::: legge Errore della formula di Trotter
Dopo $r$ passi la distanza fra il risultato e quello esatto è al più

$$\frac{t^2}{2r}\,\lVert[A,B]\rVert\quad\text{(primo ordine)},\qquad\frac{t^3}{r^2}\Bigl(\frac{\lVert[B,[B,A]]\rVert}{12}+\frac{\lVert[A,[A,B]]\rVert}{24}\Bigr)\quad\text{(secondo ordine)}.$$
:::

Il simbolo $\lVert\cdot\rVert$ è il massimo allungamento di una matrice, il suo [valore singolare più grande](unit:decomposizione-ai-valori-singolari-1). Per la catena di Ising $\lVert[A,B]\rVert\le4Jh(n-1)$: ogni legame litiga soltanto con il campo dei suoi due estremi, e l'errore cresce come il numero degli spin, senza esplodere.

**Il conto dei passi.** Per un errore $\varepsilon$ il primo ordine chiede $r\approx\tfrac{t^2}\varepsilon$ passi, il secondo $r\approx\tfrac{t^{3/2}}{\sqrt\varepsilon}$. A parità di porte il secondo vince quasi sempre: fra un passo e il successivo le due mezze spinte si uniscono, e il costo in più è mezzo strato in tutto il circuito.

Questi limiti valgono per ogni stato di partenza, e di solito sono molto prudenti. Con quattro spin, $h=0{,}7$ e $t=4$, sedici passi del secondo ordine hanno un errore garantito sotto $0{,}78$ e uno vero di $0{,}10$.

::: approfondimento Metodi oltre le formule di prodotto
Si può salire di ordine, come mostrò Masuo Suzuki: combinando passi in avanti e uno all'indietro l'errore scende come $\delta^4$, $\delta^6$ e così via, e ogni ordine moltiplica per cinque le porte di un passo. Altre strade abbandonano i passi. La **qubitizzazione** di Guang Hao Low e Isaac Chuang trasforma l'energia in un angolo dentro un circuito più grande, e il costo cresce come $t+\log\tfrac1\varepsilon$: il migliore possibile. Chiede però qubit di servizio e porte Toffoli, quindi errori già corretti. Per le macchine di oggi la formula di Trotter resta la scelta più usata, perché è fatta delle porte che hanno.
:::

## Le dimostrazioni {#dimostrazione}

**Un passo solo.** Confrontiamo i due percorsi con $U(s)=e^{iHs}e^{-iAs}e^{-iBs}$, che varrebbe $I$ se la formula fosse esatta. Derivando,

$$U'(s)=i\,e^{iHs}\bigl(B\,e^{-iAs}-e^{-iAs}B\bigr)e^{-iBs}.$$

Le esponenziali ai lati sono unitarie e lasciano le lunghezze come sono. In mezzo c'è il commutatore di $B$ con $e^{-iAs}$. Spostare $B$ attraverso un tratto di esponenziale lungo $du$ costa $[A,B]\,du$; su tutto il tratto costa al più $s\,\lVert[A,B]\rVert$. Quindi $\lVert U'(s)\rVert\le s\,\lVert[A,B]\rVert$, e integrando da $0$ a $\delta$ si ottiene $\lVert U(\delta)-I\rVert\le\tfrac{\delta^2}2\lVert[A,B]\rVert$. $\square$

**Tanti passi.** Se ogni passo sbaglia al più $\eta$, dopo $r$ passi l'errore è al più $r\eta$: si sostituiscono i passi esatti con quelli approssimati uno alla volta, e ogni sostituzione cambia il risultato di al più $\eta$, perché gli altri passi sono unitari. Con $\eta=\tfrac{\delta^2}2\lVert[A,B]\rVert$ e $r\delta=t$ si ha $r\eta=\tfrac{t^2}{2r}\lVert[A,B]\rVert$. $\square$

**Il commutatore della catena.** $Z_{q+1}Z_q$ si scambia con ogni $X$ tranne quelle sui suoi due qubit. Con ciascuna $[ZZ,X]=2i\,ZY$, che allunga al più di $2$. I legami sono $n-1$, gli incontri $2(n-1)$, e con i pesi il totale è al più $Jh\cdot2\cdot2(n-1)=4Jh(n-1)$. $\square$

## Esempi svolti {#esempi}

::: esempio Stringhe che commutano
$H=-Z_1Z_0-X_1X_0$. Quanti passi servono per un'evoluzione esatta?

**Il commutatore.** Su ogni qubit $Z$ e $X$ si scambiano con un segno meno. I qubit sono due, e due segni meno fanno un più: $Z_1Z_0X_1X_0=X_1X_0Z_1Z_0$.

**La risposta.** $[A,B]=0$, l'errore è zero, e basta un passo per qualunque tempo.
:::

::: esempio Numero di passi per un errore assegnato
Quattro spin, $J=1$, $h=0{,}7$, $t=4$. Quanti passi garantiscono un errore sotto $0{,}1$ con i due ordini?

**Primo ordine.** $\lVert[A,B]\rVert\le4\cdot0{,}7\cdot3=8{,}4$. Il limite è $\tfrac{16}{2r}\cdot8{,}4=\tfrac{67{,}2}r$: servono $672$ passi, con $4032$ CNOT.

**Secondo ordine.** Il limite vale $\tfrac{200{,}1}{r^2}$: ne bastano $45$, con $270$ CNOT.

**La lettura.** Quindici volte meno porte, per la stessa garanzia. Nel laboratorio si vede che bastano anche meno passi: la garanzia vale per lo stato peggiore.
:::

::: esempio Dipendenza dal tempo di evoluzione
Una simulazione del secondo ordine riesce con $100$ passi per un tempo $t$. Quanti ne servono per $2t$, con lo stesso errore?

**La regola.** L'errore è proporzionale a $\tfrac{t^3}{r^2}$. Se $t$ raddoppia, $t^3$ diventa otto volte più grande.

**I passi.** $r^2$ deve crescere di otto volte: $r=100\sqrt8\approx283$. Il doppio del tempo costa quasi il triplo delle porte.
:::

```python Errore effettivo e limite teorico
import numpy as np

I, X, Z = np.eye(2), np.array([[0, 1], [1, 0]]), np.diag([1, -1])

def stringa(lettere):
    M = np.eye(1)
    for p in lettere:
        M = np.kron(M, {"I": I, "X": X, "Z": Z}[p])
    return M

def evolvi(M, t):
    e, V = np.linalg.eigh(M)
    return (V * np.exp(-1j * e * t)) @ V.T

n, J, h, t = 4, 1.0, 0.7, 4.0
A = -J * sum(stringa("I" * q + "ZZ" + "I" * (n - 2 - q)) for q in range(n - 1))
B = -h * sum(stringa("I" * q + "X" + "I" * (n - 1 - q)) for q in range(n))
esatta = evolvi(A + B, t)[:, 0]                  # si parte da |0000>

print("passi   primo ordine      secondo ordine")
print("        vero   limite     vero   limite")
for r in (4, 8, 16, 32, 64):
    d = t / r
    uno = evolvi(B, d) @ evolvi(A, d)
    due = evolvi(B, d / 2) @ evolvi(A, d) @ evolvi(B, d / 2)
    veri = [np.linalg.norm(np.linalg.matrix_power(M, r)[:, 0] - esatta) for M in (uno, due)]
    limiti = [
        t**2 / (2 * r) * 4 * J * h * (n - 1),
        t**3 / r**2 * (16 * J * h**2 * (n - 1) / 12 + J**2 * h * (16 * (n - 2) + 8) / 24),
    ]
    print(f"{r:4}   {veri[0]:6.3f} {limiti[0]:7.3f}    {veri[1]:6.3f} {limiti[1]:7.3f}")
>>> uscita
passi   primo ordine      secondo ordine
        vero   limite     vero   limite
   4    1.758  16.800     1.771  12.507
   8    0.580   8.400     0.428   3.127
  16    0.241   4.200     0.099   0.782
  32    0.117   2.100     0.024   0.195
  64    0.059   1.050     0.006   0.049
```

Da $16$ a $64$ passi l'errore del primo ordine si dimezza a ogni riga, quello del secondo si divide per quattro. I limiti seguono le stesse regole e stanno molto più in alto.

## Gli errori tipici {#errori}

::: errore Convergenza con un numero finito di passi
L'errore si sceglie: una magnetizzazione letta con mille esecuzioni ha già un'incertezza di tre centesimi, e un errore di Trotter molto più piccolo è sprecato.
:::

::: errore Aumento dei passi in presenza di rumore
Ogni passo toglie errore di formula e aggiunge errore di porta. Il numero migliore sta dove i due si equivalgono, e su certe macchine è molto basso.
:::

::: errore Suddivisione di termini che commutano
Tutti i legami $ZZ$ vanno d'accordo fra loro, e così tutte le $X$. Si eseguono insieme, in due soli gruppi: dividerli in passi più fini non migliora nulla.
:::

## Esercizi {#esercizi}

::: esercizio Passi dal limite sull'errore [base]
Quattro spin, $J=1$, $h=0{,}7$, $t=2$. Quanti passi del primo ordine garantiscono un errore di $0{,}1$?
>>> soluzione
**Il commutatore.** Al più $4\cdot0{,}7\cdot3=8{,}4$.
---
**I passi.** $\tfrac{4}{2r}\cdot8{,}4=\tfrac{16{,}8}r\le0{,}1$ chiede $r\ge168$. Con metà del tempo ne servono un quarto, rispetto ai $672$ dell'esempio.
:::

::: esercizio Relazioni di commutazione [base]
Fra $ZZI$, $IXX$, $IXI$ e $XXX$, quali coppie si scambiano?
>>> soluzione
**La regola.** Si contano i posti in cui le due lettere sono diverse e nessuna è $I$: se sono in numero pari le stringhe si scambiano.
---
**Con $ZZI$.** $IXX$: un posto, no. $IXI$: uno, no. $XXX$: due, sì.
---
**Le altre.** Contengono soltanto $X$: si scambiano tutte fra loro.
:::

::: esercizio Costo per tempi dieci volte più lunghi [medio]
Vuoi simulare un tempo dieci volte maggiore con lo stesso errore. Di quanto crescono i passi nel primo e nel secondo ordine? E se in più vuoi un errore cento volte più piccolo?
>>> soluzione
**Il tempo.** Primo ordine: $r\propto t^2$, cento volte. Secondo: $r\propto t^{3/2}$, circa $32$ volte.
---
**L'errore.** Primo: $r\propto\tfrac1\varepsilon$, altre cento volte, in tutto diecimila. Secondo: $r\propto\tfrac1{\sqrt\varepsilon}$, altre dieci volte, in tutto circa $316$.
:::

::: esercizio Numero ottimale di passi con rumore [medio]
Una macchina aggiunge un errore di $0{,}002$ per ogni passo, e la formula del secondo ordine ne ha uno di $\tfrac{2}{r^2}$. Quale $r$ rende minima la somma $0{,}002\,r+\tfrac2{r^2}$? Quanto vale?
>>> soluzione
**La derivata.** $0{,}002-\tfrac4{r^3}=0$ dà $r^3=2000$, $r\approx12{,}6$.
---
**Il valore.** Con $r=13$: $0{,}026+0{,}0118\approx0{,}038$. Con $r=40$ la formula sarebbe quasi esatta, e la somma salirebbe a $0{,}081$.
:::

::: esercizio Cancellazione del termine quadratico [avanzato]
Sia $S(\delta)=e^{-iB\delta/2}e^{-iA\delta}e^{-iB\delta/2}$. Mostra che $S(-\delta)S(\delta)=I$, e deduci che lo sviluppo dell'errore di un passo non contiene il termine in $\delta^2$.
>>> soluzione
**L'inverso.** $S(-\delta)=e^{iB\delta/2}e^{iA\delta}e^{iB\delta/2}$. Moltiplicato per $S(\delta)$ si cancella dal centro verso l'esterno: $I$.
---
**L'esponente.** Per $\delta$ piccolo si può scrivere $S(\delta)=e^{-iK(\delta)}$ con $K(\delta)=\delta H+\delta^2K_2+\delta^3K_3+\cdots$. La relazione appena trovata dice $K(-\delta)=-K(\delta)$.
---
**La conclusione.** Una funzione dispari ha soltanto potenze dispari: $K_2=0$. L'errore di un passo comincia da $\delta^3$, e quello di $r=\tfrac t\delta$ passi da $\delta^2$. $\square$
:::

## Hai capito? {#domande}

::: domanda Origine dell'errore di Trotter
Il circuito è perfetto, senza rumore. Che cosa produce la differenza fra i punti e la curva?
( ) L'arrotondamento degli angoli. | Gli angoli sono esatti: sbagliato è l'ordine.
(x) Il fatto che legami e campo sono in disaccordo. | Se il commutatore fosse zero, un passo solo sarebbe esatto.
( ) L'intreccio, che nessun circuito può riprodurre. | I CNOT lo creano senza difficoltà.
:::

::: domanda Confronto fra i due ordini
Passi dal primo al secondo ordine tenendo lo stesso numero di passi. Che cosa succede alle porte a due qubit?
(x) Restano le stesse: a dividersi in due è il campo, che usa porte a un qubit. | E le mezze spinte di passi vicini si riuniscono.
( ) Raddoppiano. | Raddoppierebbero se si dividessero i legami.
( ) Si dimezzano. | Ogni legame va comunque eseguito una volta per passo.
:::

::: domanda Caso di campo nullo
Con $h=0$ un passo solo dà il risultato esatto per qualunque tempo. Perché?
(x) Perché resta una parte sola, e i legami si scambiano fra loro. | Senza due parti in disaccordo c'è un solo ordine possibile.
( ) Perché senza campo lo stato $\ket{0000}$ resta fermo. | È vero per quello stato, ma la formula è esatta per tutti.
( ) Perché il tempo diventa breve. | Il tempo resta quello scelto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'evoluzione nel tempo è $e^{-iHt}$, e un circuito la imita alternando le parti di $H$ a piccoli passi.
- L'errore viene dal commutatore: cala come $\tfrac1r$ nel primo ordine, come $\tfrac1{r^2}$ nel secondo.
- Le parti che si scambiano si eseguono insieme, senza errore.
- Più passi vogliono dire più porte: su una macchina vera il numero migliore è un compromesso.
:::

**Prima di questa lezione**: [Hamiltoniana e livelli di energia](unit:simulazione-quantistica-1); [Commutatori e indeterminazione](unit:osservabili-e-autovalori-3).

**Dopo questa lezione**: [Circuiti per l'evoluzione temporale](unit:simulazione-quantistica-3).

**Per approfondire**: S. Lloyd, «Universal quantum simulators», *Science*, 1996; A. M. Childs, Y. Su, M. C. Tran, N. Wiebe, S. Zhu, «Theory of Trotter error with commutator scaling», *Physical Review X*, 2021; G. H. Low, I. L. Chuang, «Optimal Hamiltonian simulation by quantum signal processing», *Physical Review Letters*, 2017.
