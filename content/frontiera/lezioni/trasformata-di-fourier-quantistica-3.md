---
unit: trasformata-di-fourier-quantistica-3
titolo: Realizzazione circuitale
sottotitolo: Una H e qualche rotazione controllata per ogni qubit, e quali rotazioni si possono buttare via
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Riduzione della matrice a poche porte
La matrice della trasformata su $30$ qubit ha un miliardo di righe e un miliardo di colonne, e nessuno zero. Scritta come elenco di numeri occuperebbe più memoria di tutti i calcolatori di una nazione. Quante porte servono per eseguirla?
:::

Quattrocentosessantacinque, più quindici scambi. E si può scendere ancora: le porte fra qubit lontani girano di angoli così piccoli che nessuna macchina li distingue dal nulla. In un registro di migliaia di qubit se ne tiene una su cento, e il risultato è lo stesso.

Il punto di partenza è la [forma a prodotto](unit:trasformata-di-fourier-quantistica-2): ogni qubit deve finire con la propria lancetta puntata su una frazione che dipende dai bit di $x$. Basta costruire le lancette una alla volta.

## L'idea in parole {#idea}

::: idea Regolare un orologio a tocchi
Devi puntare una lancetta a $\tfrac{11}{16}$ di giro. Le dai un tocco da mezzo giro, uno da un ottavo, uno da un sedicesimo. Ogni tocco corrisponde a una cifra binaria della frazione, e si dà soltanto se quella cifra è $1$. L'ordine dei tocchi non conta, perché gli angoli si sommano.
:::

La porta $H$ dà il primo tocco: porta $\ket{x_k}$ sull'equatore, con la lancetta a $0$ o a mezzo giro secondo il valore di $x_k$. Gli altri tocchi li danno porte $P$ controllate dai qubit che portano le cifre successive.

L'analogia ha due limiti.

- Chi regola un orologio legge le cifre e poi tocca. Qui nessuno legge: il controllo agisce anche su sovrapposizioni di cifre.
- I qubit portano le cifre e sono anche le lancette. Una cifra va usata da chi ne ha bisogno prima di diventare lancetta a sua volta, e questo fissa l'ordine del circuito.

## L'esperimento guidato {#esperimento}

Nel laboratorio il circuito agisce su un numero $x$ di quattro bit. A destra di ogni filo c'è la sua cifra, che a un certo punto diventa una lancetta. Il secondo cursore elimina le rotazioni fra qubit lontani.

::: previsione Ordine di trattamento dei qubit
Il circuito comincia dal qubit $3$, il più alto. Potrebbe cominciare dal qubit $0$?
( ) Sì, l'ordine dei qubit è indifferente.
( ) No, perché il qubit $0$ non ha una $H$.
(x) No: la cifra $x_0$ serve ancora a tutti gli altri.
( ) Sì, se si tolgono gli scambi finali.
>>> esito
La lancetta del qubit $3$ dipende da tutte e quattro le cifre, quella del qubit $0$ soltanto da $x_0$. Se il qubit $0$ passasse per primo dalla sua $H$, la cifra $x_0$ sparirebbe in una sovrapposizione, e i controlli successivi userebbero un valore sbagliato.
:::

::: laboratorio trasformata
{"vista":"circuito","qubit":4,"x":11,"taglio":4,"passo":0}
---
Avanza una porta alla volta e leggi le lancette: quali porte controllate restano inerti, con $x=11$, e perché? Porta poi il taglio a $2$ e a $3$: di quanto sbagliano le lancette? Quanti controlli si risparmiano?
:::

Prima degli scambi le lancette sono quelle giuste, sui fili sbagliati: l'ordine dei qubit è rovesciato. Gli scambi finali rimettono tutto a posto, e spesso si omettono, rinominando i fili.

## Il formalismo {#formalismo}

La lancetta più ricca è $0{,}x_{n-1}x_{n-2}\dots x_0$, cioè $\tfrac{x_{n-1}}2+\tfrac{x_{n-2}}4+\dots+\tfrac{x_0}{2^n}$. Il primo addendo lo fornisce una $H$:

$$H\ket{x_{n-1}}=\frac{\ket0+(-1)^{x_{n-1}}\ket1}{\sqrt2}=\frac{\ket0+e^{2\pi i\,x_{n-1}/2}\ket1}{\sqrt2}.$$

Gli altri li aggiungono porte $P$ controllate. Il qubit che sta $d$ posti più in basso porta una cifra che vale $\tfrac1{2^{d+1}}$ di giro, cioè un angolo $\tfrac\pi{2^d}$. Per $d=1$ è una $S$, per $d=2$ una $T$, poi vengono radici successive.

::: lettura Il circuito su quattro qubit
{"w":470,"h":212,"items":[{"t":"line","p":[34,36,454,36],"c":"muted","w":1.8},{"t":"text","p":[20,41],"s":"3","size":14.5,"c":"muted"},{"t":"line","p":[34,86,454,86],"c":"muted","w":1.8},{"t":"text","p":[20,91],"s":"2","size":14.5,"c":"muted"},{"t":"line","p":[34,136,454,136],"c":"muted","w":1.8},{"t":"text","p":[20,141],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[34,186,454,186],"c":"muted","w":1.8},{"t":"text","p":[20,191],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[41.0,20,30,32],"c":"body","r":5},{"t":"rect","p":[41.0,20,30,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[56,42],"s":"H","size":15,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[92,36,92,86],"c":"accent","w":2,"parte":"p"},{"t":"circle","p":[92,86,4.6],"c":"accent","parte":"p"},{"t":"rect","p":[77.0,20,30,32],"c":"body","r":5},{"t":"rect","p":[77.0,20,30,32],"c":"accent","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[92,42],"s":"S","size":14,"c":"ax","i":true,"parte":"p"},{"t":"line","p":[128,36,128,136],"c":"accent","w":2,"parte":"p"},{"t":"circle","p":[128,136,4.6],"c":"accent","parte":"p"},{"t":"rect","p":[113.0,20,30,32],"c":"body","r":5},{"t":"rect","p":[113.0,20,30,32],"c":"accent","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[128,42],"s":"T","size":14,"c":"ax","i":true,"parte":"p"},{"t":"line","p":[164,36,164,186],"c":"force2","w":2,"parte":"c"},{"t":"circle","p":[164,186,4.6],"c":"force2","parte":"c"},{"t":"rect","p":[149.0,20,30,32],"c":"body","r":5},{"t":"rect","p":[149.0,20,30,32],"c":"force2","r":5,"vuoto":true,"parte":"c"},{"t":"text","p":[164,42],"s":"√T","size":14,"c":"ax","i":true,"parte":"c"},{"t":"rect","p":[185.0,70,30,32],"c":"body","r":5},{"t":"rect","p":[185.0,70,30,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[200,92],"s":"H","size":15,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[236,86,236,136],"c":"accent","w":2,"parte":"p"},{"t":"circle","p":[236,136,4.6],"c":"accent","parte":"p"},{"t":"rect","p":[221.0,70,30,32],"c":"body","r":5},{"t":"rect","p":[221.0,70,30,32],"c":"accent","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[236,92],"s":"S","size":14,"c":"ax","i":true,"parte":"p"},{"t":"line","p":[272,86,272,186],"c":"accent","w":2,"parte":"p"},{"t":"circle","p":[272,186,4.6],"c":"accent","parte":"p"},{"t":"rect","p":[257.0,70,30,32],"c":"body","r":5},{"t":"rect","p":[257.0,70,30,32],"c":"accent","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[272,92],"s":"T","size":14,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[293.0,120,30,32],"c":"body","r":5},{"t":"rect","p":[293.0,120,30,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[308,142],"s":"H","size":15,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[344,136,344,186],"c":"accent","w":2,"parte":"p"},{"t":"circle","p":[344,186,4.6],"c":"accent","parte":"p"},{"t":"rect","p":[329.0,120,30,32],"c":"body","r":5},{"t":"rect","p":[329.0,120,30,32],"c":"accent","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[344,142],"s":"S","size":14,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[365.0,170,30,32],"c":"body","r":5},{"t":"rect","p":[365.0,170,30,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[380,192],"s":"H","size":15,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[408,36,408,186],"c":"force3","w":2,"parte":"s"},{"t":"line","p":[402,30,414,42],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[402,42,414,30],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[402,180,414,192],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[402,192,414,180],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[430,86,430,136],"c":"force3","w":2,"parte":"s"},{"t":"line","p":[424,80,436,92],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[424,92,436,80],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[424,130,436,142],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[424,142,436,130],"c":"force3","w":2.2,"parte":"s"}]}
---
$$\text{qubit }k:\quad\parte{h}{H}\ \text{poi}\ \ \parte{p}{P\bigl(\tfrac\pi2\bigr),P\bigl(\tfrac\pi4\bigr)},\ \parte{c}{P\bigl(\tfrac\pi8\bigr),\dots}\qquad\text{alla fine}\ \ \parte{s}{\mathrm{SWAP}}$$

[h] $H$ : una per qubit: la cifra diventa mezzo giro
[p] $P(\tfrac\pi2),P(\tfrac\pi4)$ : $S$ e $T$ controllate, dai due qubit sottostanti
[c] $P(\tfrac\pi8)$ : sempre più piccole, e le prime a essere tagliate
[s] $\mathrm{SWAP}$ : $\lfloor n/2\rfloor$ scambi: rimettono i qubit nell'ordine giusto
:::

::: legge Costo della trasformata
Su $n$ qubit bastano $n$ porte $H$, $\tfrac{n(n-1)}2$ rotazioni controllate e $\lfloor\tfrac n2\rfloor$ scambi. In tutto $\tfrac{n(n+1)}2$ porte, senza contare gli scambi.
:::

La trasformata inversa è lo stesso circuito letto da destra a sinistra, con gli angoli cambiati di segno.

**Tagliare le rotazioni piccole.** A distanza $d$ l'angolo è $\tfrac\pi{2^d}$: per $d=20$ sono tre milionesimi di radiante, molto meno dell'errore con cui una macchina esegue qualunque porta. Tenendo soltanto le distanze minori di $c$ restano circa $nc$ porte. L'errore complessivo si controlla: togliere una porta $P(\varphi)$ sposta lo stato al più di $\varphi$, e gli spostamenti al più si sommano.

::: legge Trasformata approssimata
Tenendo le rotazioni a distanza minore di $c$, lo stato finale dista da quello esatto al più $\tfrac{2\pi n}{2^c}$. Per un errore fissato $\varepsilon$ basta $c\approx\log_2\tfrac{2\pi n}\varepsilon$, e le porte sono dell'ordine di $n\log n$ invece di $n^2$.
:::

**Se si legge subito dopo.** Quando la trasformata è l'ultima cosa prima della misura, le porte controllate spariscono del tutto. Un controllo si può misurare prima, invece che dopo, senza cambiare le probabilità. Basta allora leggere un qubit, e usare il bit ottenuto per decidere **a voce** quali rotazioni applicare ai successivi. Restano porte su un qubit solo e decisioni prese da un calcolatore ordinario: è la forma che usano le macchine vere, e la useremo per [leggere una fase](unit:stima-di-fase-2).

::: approfondimento Relazione con l'algoritmo di Cooley e Tukey
L'algoritmo veloce di Cooley e Tukey divide un elenco in pari e dispari, trasforma le due metà e le ricombina con $\tfrac N2$ moltiplicazioni. Lo fa $n$ volte, per un totale di circa $\tfrac12Nn$ moltiplicazioni. Il circuito quantistico è la stessa ricetta: ogni livello corrisponde a una $H$ con le sue rotazioni. La differenza sta nel fatto che una porta su un qubit agisce in un colpo su tutte le $\tfrac N2$ coppie di ampiezze, e così ogni livello costa al più $n$ porte.
:::

## Le dimostrazioni {#dimostrazione}

**Il circuito è giusto.** Seguiamo un $\ket x$ della base; per le sovrapposizioni vale la linearità. Quando arriva il turno del qubit $k$, i qubit più bassi portano ancora le loro cifre. Dopo $H$ la sua lancetta è $\tfrac{x_k}2$. Il controllo dal qubit $k-d$ aggiunge $\tfrac{x_{k-d}}{2^{d+1}}$. Alla fine si ha $0{,}x_kx_{k-1}\dots x_0$, che nella forma a prodotto è la lancetta del qubit $n-1-k$. Gli scambi mandano ogni lancetta al suo posto. $\square$

**Il conto delle porte.** Il qubit $k$ riceve una $H$ e $k$ rotazioni. Sommando per $k=0,\dots,n-1$ si trovano $n+\tfrac{n(n-1)}2=\tfrac{n(n+1)}2$ porte. $\square$

**L'errore del taglio.** Una porta $P(\varphi)$ controllata cambia soltanto la fase di alcune configurazioni, e $|e^{i\varphi}-1|\le\varphi$: toglierla sposta lo stato al più di $\varphi$. A distanza $d$ ci sono $n-d$ porte, quindi l'errore è al più

$$\sum_{d=c}^{n-1}(n-d)\frac\pi{2^d}\le n\pi\sum_{d=c}^\infty\frac1{2^d}=\frac{2\pi n}{2^c}.\qquad\square$$

## Esempi svolti {#esempi}

::: esempio Esecuzione del circuito per $x=11$
$x=11=1011_2$ su quattro qubit. Segui la lancetta del qubit $3$.

**La H.** $x_3=1$: la lancetta va a $\tfrac12$.

**I controlli.** Dal qubit $2$: $x_2=0$, nessun tocco. Dal qubit $1$: $x_1=1$, più $\tfrac18$. Dal qubit $0$: $x_0=1$, più $\tfrac1{16}$.

**Il risultato.** $\tfrac12+\tfrac18+\tfrac1{16}=\tfrac{11}{16}$, che è la lancetta del qubit $0$ nella forma a prodotto. Uno scambio la porta lì.
:::

::: esempio Trasformata approssimata su $4096$ qubit
Per un registro di $4096$ qubit, quante rotazioni controllate ha la trasformata esatta? E tenendo le distanze minori di $25$?

**L'esatta.** $\tfrac{4096\cdot4095}2=8\,386\,560$.

**La tagliata.** Per ogni distanza $d$ da $1$ a $24$ ci sono $4096-d$ porte: $24\cdot4096-300=98\,004$.

**L'errore.** Al più $\tfrac{2\pi\cdot4096}{2^{25}}\approx7{,}7\cdot10^{-4}$. Con l'uno per cento delle porte si ottiene lo stesso stato, a meno di un millesimo.
:::

::: esempio Trasformata semiclassica
Tre qubit, trasformata inversa e poi misura. Come si evitano i controlli?

**Il primo.** Si comincia dal qubit la cui lancetta è $0{,}x_0$: una $H$, una lettura, e si conosce $x_0$.

**Il secondo.** La lancetta è $0{,}x_1x_0$. Se $x_0=1$ la si gira indietro di $\tfrac14$ con una $S^\dagger$, poi $H$ e lettura: $x_1$.

**Il terzo.** Si toglie $\tfrac{x_1}4+\tfrac{x_0}8$ con una sola rotazione calcolata al momento, poi $H$ e lettura: $x_2$. Tre $H$, due rotazioni, nessun controllo quantistico.
:::

```qiskit Il circuito, il taglio e il suo errore
from math import pi
import numpy as np
from qiskit import QuantumCircuit
from qiskit.circuit.library import QFTGate
from qiskit.quantum_info import Operator

def fourier(n, taglio=None):
    """Tiene le rotazioni fra qubit a distanza minore di «taglio»."""
    qc = QuantumCircuit(n)
    for k in reversed(range(n)):
        qc.h(k)
        for d in range(1, k + 1):
            if taglio is None or d < taglio:
                qc.cp(pi / 2**d, k - d, k)
    for k in range(n // 2):
        qc.swap(k, n - 1 - k)
    return qc

n = 8
esatta = Operator(fourier(n)).data
print("uguale alla porta di Qiskit:", np.allclose(esatta, Operator(QFTGate(n)).data))
print("taglio rotazioni  errore  limite")
for c in range(1, n + 1):
    qc = fourier(n, c)
    errore = np.linalg.norm(Operator(qc).data - esatta, 2)
    print(f"{c:4} {qc.count_ops().get('cp', 0):8} {errore:9.4f} {2 * pi * n / 2**c:7.3f}")
>>> uscita
uguale alla porta di Qiskit: True
taglio rotazioni  errore  limite
   1        0    1.9996  25.133
   2        7    1.9999  12.566
   3       13    1.9835   6.283
   4       18    1.1315   3.142
   5       22    0.4142   1.571
   6       25    0.1226   0.785
   7       27    0.0245   0.393
   8       28    0.0000   0.196
```

La colonna dell'errore dà la distanza nel caso peggiore, sempre sotto il limite della legge. Con otto qubit il risparmio è minimo: per un errore sotto un decimo servono quasi tutte le rotazioni. Conviene tagliare i registri lunghi, dove le rotazioni minuscole sono la grande maggioranza.

## Gli errori tipici {#errori}

::: errore Scambi finali omessi
Senza scambi le lancette sono giuste e i fili rovesciati: la lettura esce con i bit in ordine inverso. Va bene ometterli, purché si rovesci il numero letto.
:::

::: errore Giri e radianti
A distanza $d$ la lancetta avanza di $\tfrac1{2^{d+1}}$ di **giro**, cioè di $\tfrac\pi{2^d}$ radianti. Chi mette $\tfrac{2\pi}{2^d}$ usa il doppio dell'angolo giusto: con due qubit la $S$ diventa una $Z$.
:::

::: errore Rotazioni trascurabili conservate
Ogni porta porta anche il suo errore. Una rotazione di un milionesimo eseguita con un errore di un millesimo peggiora il risultato: tagliarla è più preciso che tenerla.
:::

## Esercizi {#esercizi}

::: esercizio Circuito su due qubit [base]
Scrivi il circuito per $n=2$ e applicalo a $\ket{01}$. Confronta con la colonna $x=1$ della matrice.
>>> soluzione
**Le porte.** $H$ sul qubit $1$, $S$ controllata da $0$ su $1$, $H$ sul qubit $0$, uno scambio.
---
**Il cammino.** $\ket{01}\to\ket+\ket1\to\tfrac1{\sqrt2}(\ket0+i\ket1)\ket1\to\tfrac1{\sqrt2}(\ket0+i\ket1)\ket-$. Lo scambio dà $\ket-\otimes\tfrac1{\sqrt2}(\ket0+i\ket1)$.
---
**Il confronto.** Svolgendo: $\tfrac12(1,i,-1,-i)$, che è la seconda colonna.
:::

::: esercizio Conteggio delle porte [base]
Quante $H$, quante rotazioni controllate e quanti scambi servono per $n=10$? E per $n=100$?
>>> soluzione
**Dieci.** $10$, $\tfrac{10\cdot9}2=45$, $5$.
---
**Cento.** $100$, $\tfrac{100\cdot99}2=4950$, $50$. La matrice avrebbe $2^{200}$ numeri.
:::

::: esercizio Scelta della distanza di taglio [medio]
Per $n=20$ vuoi un errore sotto $0{,}01$. Quale taglio garantisce il risultato secondo la legge? Quante rotazioni restano?
>>> soluzione
**Il taglio.** $\tfrac{2\pi\cdot20}{2^c}<0{,}01$ chiede $2^c>12\,566$: $c=14$, perché $2^{13}=8192$ e $2^{14}=16\,384$.
---
**Le rotazioni.** Distanze da $1$ a $13$: $\sum(20-d)=13\cdot20-91=169$ su $190$. Con pochi qubit il risparmio è piccolo; cresce con $n$, perché il taglio aumenta soltanto come il logaritmo.
:::

::: esercizio Profondità del circuito [medio]
Nel circuito su quattro qubit la $H$ del qubit $2$ può partire prima che siano finite le rotazioni del qubit $3$. Quando, esattamente? Trova la profondità del circuito su $n$ qubit, senza scambi.
>>> soluzione
**Quando.** Appena il qubit $2$ ha finito di fare da controllo per il qubit $3$, cioè dopo la seconda porta.
---
**I tempi.** La $H$ del qubit $k$ parte al tempo $2(n-1-k)+1$, e il qubit riceve poi $k$ rotazioni. Il qubit finisce al tempo $2(n-1-k)+1+k=2n-1-k$.
---
**La profondità.** L'ultimo a finire è il qubit $0$: $2n-1$. Le porte crescono come $n^2$, il tempo soltanto come $n$.
:::

::: esercizio Misura anticipata dei controlli [avanzato]
Dimostra che misurare il controllo di una $P(\varphi)$ controllata prima della porta, e applicare $P(\varphi)$ soltanto se è uscito $1$, dà le stesse probabilità che eseguire la porta e misurare il controllo dopo.
>>> soluzione
**Lo stato.** $\ket0\ket{\alpha}+\ket1\ket{\beta}$, con il controllo a sinistra e due stati qualunque a destra, di lunghezze i cui quadrati hanno somma $1$.
---
**Porta e poi misura.** La porta dà $\ket0\ket\alpha+\ket1P\ket\beta$. Esce $0$ con la lunghezza al quadrato di $\ket\alpha$, e resta $\ket\alpha$; esce $1$ con quella di $P\ket\beta$, uguale a quella di $\ket\beta$, e resta $P\ket\beta$.
---
**Misura e poi porta.** Esce $0$ e resta $\ket\alpha$, oppure esce $1$, resta $\ket\beta$, e si applica $P$. Stesse probabilità e stessi stati finali. Vale per qualunque porta controllata. $\square$
:::

## Hai capito? {#domande}

::: domanda Ordine delle rotazioni e delle porte di Hadamard
Perché le rotazioni sul qubit più alto vengono prima delle $H$ sugli altri?
( ) Perché il qubit più alto è il più fragile. | L'ordine dipende dal contenuto dei qubit, qualunque sia la loro qualità.
(x) Perché hanno bisogno delle cifre degli altri qubit, che una $H$ cancellerebbe. | Ogni cifra si usa prima di trasformarla in lancetta.
( ) Per ridurre la profondità. | L'ordine inverso darebbe un'altra trasformazione.
:::

::: domanda Errore introdotto dal taglio
Togliendo le rotazioni a distanza $20$ o più, che cosa si perde?
( ) I bit più bassi della lettura. | Le letture sono quasi identiche, in tutte le cifre.
(x) Una precisione minore dell'errore di qualunque porta reale. | Gli angoli tolti sono di pochi milionesimi di radiante.
( ) La possibilità di trasformare le sovrapposizioni. | Il circuito resta lineare, e lievemente diverso.
:::

::: domanda Semplificazioni prima della misura
La trasformata è l'ultima operazione prima di leggere. Che cosa permette di togliere le porte a due qubit?
( ) Il fatto che i qubit sono indipendenti. | In generale lo stato da trasformare è intrecciato.
( ) Il fatto che dopo la lettura le fasi sono inutili. | Le fasi decidono le probabilità delle letture successive.
(x) Il fatto che un controllo si può leggere prima della porta, e la porta diventa una decisione ordinaria. | Le probabilità restano le stesse.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per ogni qubit una $H$ e una $P(\pi/2^d)$ controllata da ciascuno dei qubit sottostanti, a distanza $d$.
- In tutto $\tfrac{n(n+1)}2$ porte, e $\lfloor n/2\rfloor$ scambi per rimettere i fili in ordine.
- Le rotazioni lontane sono minuscole: tagliandole l'errore è al più $\tfrac{2\pi n}{2^c}$.
- Prima di una misura i controlli diventano decisioni ordinarie.
:::

**Prima di questa lezione**: [Matrice e forma a prodotto](unit:trasformata-di-fourier-quantistica-2); [La porta CNOT](unit:porte-a-piu-qubit-1).

**Dopo questa lezione**: [Periodi, traslazioni, addizione](unit:trasformata-di-fourier-quantistica-4).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 3.5, 3.6 e 3.9; D. Coppersmith, «An approximate Fourier transform useful in quantum factoring», 1994; R. B. Griffiths, C.-S. Niu, «Semiclassical Fourier transform for quantum computation», 1996.
