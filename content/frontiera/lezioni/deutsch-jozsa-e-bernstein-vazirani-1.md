---
unit: deutsch-jozsa-e-bernstein-vazirani-1
titolo: Algoritmo di Deutsch
sottotitolo: Sapere se due risposte sono uguali senza conoscerle
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Confronto fra i due valori di una funzione
Una scatola chiusa calcola una funzione $f$ che prende un bit e restituisce un bit. Il calcolo dura un'ora. Ti interessa una cosa soltanto: $f(0)$ e $f(1)$ sono uguali oppure diversi? Con una macchina ordinaria servono due ore, perché vanno calcolati entrambi. Si può fare in una?
:::

Con una sola esecuzione ordinaria si impara $f(0)$, oppure $f(1)$, e sul confronto si resta esattamente allo stesso punto di prima: l'altra risposta può essere uguale o diversa. David Deutsch mostrò nel 1985 che una macchina quantistica può rispondere alla domanda sul confronto usando la scatola una volta. Alla fine sa se le due risposte coincidono, e di ciascuna ignora tutto.

È un problema minuscolo, e nessuno costruirebbe un calcolatore per risolverlo. Contiene però, in due qubit, tutte le mosse degli algoritmi di questo settore.

## L'idea in parole {#idea}

::: idea Due monete e una bilancia
Hai due monete, e vuoi sapere se pesano uguale. Puoi pesarle una alla volta e confrontare i due numeri, oppure metterle sui due piatti di una bilancia: una pesata sola, e l'ago risponde alla domanda. Quanto pesino, la bilancia non lo dice. La sovrapposizione mette i due ingressi sui due piatti, e l'interferenza è l'ago.
:::

Le risposte della scatola vengono scritte come **segni** davanti ai due ingressi. Due segni uguali si sommano in un modo, due segni diversi nell'altro. Il segno che i due hanno in comune resta invisibile.

L'analogia ha due limiti.

- La bilancia dice anche quale moneta pesa di più. Qui si sa soltanto «uguali» o «diversi».
- Le monete stanno sui piatti tutte e due, una accanto all'altra. I due ingressi stanno su un qubit solo, che li porta entrambi come termini di uno stato.

## L'esperimento guidato {#esperimento}

Nel laboratorio la scatola $U_f$ sta in mezzo al circuito. Il qubit $1$ porta l'ingresso, il qubit $0$ l'uscita. Si scelgono i due valori di $f$ e si avanza un tempo alla volta: i dischetti mostrano le quattro ampiezze, con il loro segno.

::: previsione Lettura per la funzione identità
La scatola calcola $f(x)=x$. Dopo la scatola e l'ultima $H$ si misura il qubit $1$. Che cosa esce?
( ) $0$ o $1$ alla pari, perché l'ingresso era una sovrapposizione.
( ) Sempre $0$.
(x) Sempre $1$.
( ) Il valore di $f(1)$, cioè $1$, e con l'altra funzione $f(x)=1-x$ uscirebbe $0$.
>>> esito
Esce sempre $1$, perché $f(0)$ e $f(1)$ sono diversi. Con $f(x)=1-x$ i valori sono scambiati, restano diversi, ed esce ancora $1$. La lettura riguarda il confronto, e su $f(1)$ da solo tace.
:::

::: laboratorio oracolo
{"vista":"deutsch","f":[0,1],"passo":0}
---
Prova le quattro scatole. In quali coppie lo stato finale è lo stesso a parte un segno davanti a tutto? Poi fermati subito dopo la scatola: se misurassi lì, che cosa sapresti?
:::

Subito dopo la scatola le quattro probabilità sono tutte uguali a $\tfrac14$, qualunque sia $f$. L'informazione è già nello stato, scritta nei segni, e nessuna lettura diretta la raggiunge. L'ultima $H$ la sposta dove si può leggere.

## Il formalismo {#formalismo}

Le funzioni da un bit a un bit sono quattro: due **costanti**, $f=0$ e $f=1$, e due **bilanciate**, $f(x)=x$ e $f(x)=1-x$. La scatola è la porta reversibile $U_f\ket x\ket y=\ket x\ket{y\oplus f(x)}$, dove $\oplus$ è la somma senza riporto.

::: definizione Complessità di interrogazione
Un algoritmo che riceve $f$ come scatola chiusa può soltanto eseguire $U_f$. Ogni esecuzione è una **domanda**, e il costo dell'algoritmo è il numero di domande, cioè la sua **complessità di interrogazione**. Le altre porte si contano a parte.
:::

L'uscita si prepara in $\ket-$. Se $f(x)=0$ la scatola lascia $\ket-$ com'è, se $f(x)=1$ ci applica una $X$ e lo cambia di segno. Per il [rinculo della fase](unit:porte-a-piu-qubit-2) il segno si attribuisce all'ingresso:

$$U_f\ket x\ket-=(-1)^{f(x)}\ket x\ket-.$$

Con l'ingresso in $\ket+$ i due segni compaiono insieme, e un'ultima $H$ li confronta.

::: lettura Il confronto in una riga
{"w":482,"h":170,"items":[{"t":"line","p":[46,46,300,46],"c":"muted","w":1.8},{"t":"text","p":[32,51],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[46,106,300,106],"c":"muted","w":1.8},{"t":"text","p":[32,111],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[59.0,30,34,32],"c":"body","r":5},{"t":"rect","p":[59.0,30,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[76,52],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[59.0,90,34,32],"c":"body","r":5},{"t":"rect","p":[59.0,90,34,32],"c":"muted","r":5,"vuoto":true},{"t":"text","p":[76,112],"s":"X","size":16,"c":"ax","i":true},{"t":"rect","p":[103.0,90,34,32],"c":"body","r":5},{"t":"rect","p":[103.0,90,34,32],"c":"muted","r":5,"vuoto":true},{"t":"text","p":[120,112],"s":"H","size":16,"c":"ax","i":true},{"t":"rect","p":[160,24,62,104],"c":"body","r":6},{"t":"rect","p":[160,24,62,104],"c":"accent","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[191.0,83.0],"s":"U","size":20,"c":"ax","i":true,"parte":"u"},{"t":"text","p":[204,88],"s":"f","size":14,"c":"accent","i":true,"parte":"u"},{"t":"rect","p":[241.0,30,34,32],"c":"body","r":5},{"t":"rect","p":[241.0,30,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[258,52],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[295,30,34,32],"c":"body","r":5},{"t":"rect","p":[295,30,34,32],"c":"force2","r":5,"vuoto":true,"parte":"l"},{"t":"poly","pts":[[322.0,52.0],[321.7,49.4],[320.7,47.0],[319.1,44.9],[317.0,43.3],[314.6,42.3],[312.0,42.0],[309.4,42.3],[307.0,43.3],[304.9,44.9],[303.3,47.0],[302.3,49.4],[302.0,52.0]],"c":"force2","w":1.8,"parte":"l"},{"t":"line","p":[312,52,320,38],"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[306,111],"s":"|−⟩","size":16,"c":"muted"},{"t":"text","p":[362,46],"s":"0","size":20,"c":"force2","parte":"l"},{"t":"text","p":[384,45],"s":"f(0) = f(1)","size":15,"c":"ax","a":"start","parte":"l"},{"t":"text","p":[362,84],"s":"1","size":20,"c":"force2","parte":"l"},{"t":"text","p":[384,83],"s":"f(0) ≠ f(1)","size":15,"c":"ax","a":"start","parte":"l"},{"t":"text","p":[191,156],"s":"una sola volta","size":14.5,"c":"accent","parte":"u"}]}
---
$$\ket0\;\parte{h}{\xrightarrow{\;H\;}}\;\ket{+}\;\parte{u}{\xrightarrow{\;U_f\;}}\;\frac{(-1)^{f(0)}\ket0+(-1)^{f(1)}\ket1}{\sqrt2}\;\parte{h}{\xrightarrow{\;H\;}}\;\parte{l}{\pm\ket{f(0)\oplus f(1)}}$$

[h] $H$ : apre i due cammini, e alla fine li richiude
[u] $U_f$ : una sola esecuzione, con l'uscita in $\ket-$
[l] $\ket{f(0)\oplus f(1)}$ : $0$ se le due risposte sono uguali, $1$ se sono diverse
:::

::: legge Algoritmo di Deutsch
Una sola domanda alla scatola determina con certezza $f(0)\oplus f(1)$. Una macchina ordinaria, anche se può tirare monete, dopo una sola domanda ha probabilità $\tfrac12$ di indovinare quando le quattro funzioni sono ugualmente probabili.
:::

Il segno davanti allo stato finale vale $(-1)^{f(0)}$. Sarebbe l'informazione mancante, e sta proprio nel posto in cui una misura non può vederla.

**Quanto vale il vantaggio.** Una scatola reversibile si costruisce [calcolando e poi disfacendo](unit:porte-a-piu-qubit-3), quindi contiene circa il doppio delle porte del programma ordinario. Una domanda quantistica costa allora quanto due ordinarie, e in questo caso il guadagno pratico è nullo. Il risultato conta per un'altra ragione: dimostra che il numero di domande può scendere sotto un limite che per le macchine ordinarie è invalicabile. Nelle prossime lezioni la distanza cresce fino a diventare enorme.

::: approfondimento Formulazione originale di Deutsch
Nell'articolo originale di Deutsch l'uscita partiva da $\ket0$, e il metodo rispondeva soltanto metà delle volte. Quando rispondeva, la risposta era certa; nell'altra metà bisognava ricominciare. La forma con $\ket-$, che riesce sempre, comparve nel 1998 in un lavoro di Cleve, Ekert, Macchiavello e Mosca. In tredici anni la macchina è rimasta la stessa ed è cambiato lo stato di partenza di un qubit.
:::

## Le dimostrazioni {#dimostrazione}

**L'algoritmo.** Dopo le prime $H$ lo stato è $\ket+\ket-$. La scatola moltiplica $\ket0$ per $(-1)^{f(0)}$ e $\ket1$ per $(-1)^{f(1)}$. Raccogliendo il primo segno, e usando $(-1)^{f(1)}=(-1)^{f(0)}(-1)^{f(0)\oplus f(1)}$, l'ingresso diventa

$$(-1)^{f(0)}\,\frac{\ket0+(-1)^{f(0)\oplus f(1)}\ket1}{\sqrt2}.$$

La frazione è $\ket+$ se le risposte sono uguali e $\ket-$ se sono diverse. L'ultima $H$ porta $\ket+$ in $\ket0$ e $\ket-$ in $\ket1$. $\square$

**Il limite ordinario.** Una domanda ordinaria rivela $f(0)$ oppure $f(1)$. Supponiamo di aver visto $f(0)=b$. Le funzioni compatibili sono due, una costante e una bilanciata, ed erano ugualmente probabili prima della domanda. Lo restano dopo: nessuna strategia indovina più di metà delle volte. Scegliere a caso quale ingresso chiedere cambia soltanto quale delle due coppie resta. $\square$

**Perché $f(0)$ resta nascosto.** I due stati finali di $f$ e di $1-f$ differiscono per un segno davanti a tutto. Una [fase comune](unit:qubit-2) lascia uguali tutte le probabilità, di qualunque misura si tratti: nessun procedimento applicato dopo può distinguerli. $\square$

## Esempi svolti {#esempi}

::: esempio Esecuzione con la funzione negazione
Segui i due qubit per $f(x)=1-x$.

**La preparazione.** $X$ sull'uscita, poi $H$ su entrambi: $\ket+\ket-$.

**La scatola.** $f(0)=1$ e $f(1)=0$: l'ingresso diventa $\tfrac1{\sqrt2}(-\ket0+\ket1)=-\ket-$.

**L'ultima H.** $-\ket1$. Si legge $1$: le risposte sono diverse.
:::

::: esempio Confronto fra due copie di un archivio
Un archivio è conservato in due copie, e un programma calcola un bit di controllo per ciascuna: $f(0)$ per la prima, $f(1)$ per la seconda. Vuoi sapere se i bit coincidono. Che cosa deve saper fare la scatola quantistica?

**La scatola.** Deve leggere la copia indicata dal qubit di ingresso, anche quando questo è in $\ket+$. Entrambi gli archivi devono quindi essere raggiungibili da porte quantistiche.

**La risposta.** Una esecuzione. Se si legge $1$ almeno una copia è rovinata, e quale delle due sia rimane da scoprire.

**La lettura.** Contare le domande è onesto quando la scatola costa molto più di tutto il resto. Qui il costo vero sta nel rendere quantistico l'accesso ai dati.
:::

::: esempio Riuso del qubit di uscita
Devi confrontare le risposte di due scatole diverse, $f$ e $g$. Quanti qubit di uscita servono?

**Dopo la prima scatola.** L'uscita è ancora in $\ket-$, separata dall'ingresso.

**La seconda.** La si usa così com'è, con un ingresso nuovo in $\ket+$.

**La lettura.** Un solo qubit in $\ket-$ serve per tutte le domande di un programma. Aiuta il calcolo e ne esce identico, come un catalizzatore in una reazione chimica.
:::

```qiskit Quattro scatole, una domanda ciascuna
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

def scatola(f0, f1):
    """La porta che cambia l'uscita (qubit 0) quando f(ingresso) vale 1."""
    qc = QuantumCircuit(2, name="U_f")
    if f0:
        qc.x(0)
    if f0 != f1:
        qc.cx(1, 0)
    return qc

for f0, f1 in ((0, 0), (0, 1), (1, 0), (1, 1)):
    qc = QuantumCircuit(2)
    qc.x(0)
    qc.h([0, 1])
    qc.compose(scatola(f0, f1), inplace=True)      # una sola domanda
    qc.h(1)
    stato = Statevector(qc)
    p = stato.probabilities([1])
    segno = "+" if stato[2 * (f0 != f1)].real > 0 else "-"
    print(f"f = ({f0}, {f1})   P(0) = {p[0]:.2f}  P(1) = {p[1]:.2f}   segno comune {segno}")
>>> uscita
f = (0, 0)   P(0) = 1.00  P(1) = 0.00   segno comune +
f = (0, 1)   P(0) = 0.00  P(1) = 1.00   segno comune +
f = (1, 0)   P(0) = 0.00  P(1) = 1.00   segno comune -
f = (1, 1)   P(0) = 1.00  P(1) = 0.00   segno comune -
```

La colonna di $P(1)$ separa le funzioni bilanciate dalle costanti. L'ultima colonna, che il simulatore può stampare perché conosce lo stato, distingue $f$ da $1-f$: su una macchina vera è inaccessibile.

## Gli errori tipici {#errori}

::: errore Calcolo simultaneo dei due valori
Se li avesse calcolati, qualcuno potrebbe leggerli. Lo stato dopo la scatola contiene due segni, e dei due si riesce a estrarre soltanto il confronto. Chi legge troppo presto trova un ingresso a caso e basta.
:::

::: errore Preparazione omessa del qubit di uscita
Senza $X$ l'uscita va in $\ket+$, che la scatola lascia sempre identico: nessun segno, e si legge $0$ per tutte e quattro le funzioni. Il programma funziona, e risponde «uguali» a qualunque domanda.
:::

::: errore Misura del qubit di uscita
L'uscita finisce in $\ket-$ in tutti i casi, e letta dà $0$ o $1$ a caso. La risposta è comparsa sul filo che, nella descrizione ordinaria, la scatola lascia com'è.
:::

## Esercizi {#esercizi}

::: esercizio Evoluzione per la funzione costante [base]
Scrivi lo stato dei due qubit dopo ogni tempo per $f=1$. Che cosa si legge, e quale segno resta davanti?
>>> soluzione
**Fino alla scatola.** $\ket0\ket0\to\ket0\ket1\to\ket+\ket-$.
---
**La scatola.** Entrambi i termini cambiano segno: $-\ket+\ket-$.
---
**Alla fine.** $-\ket0\ket-$: si legge $0$, con un segno meno davanti a tutto che nessuno vedrà.
:::

::: esercizio Circuiti delle quattro funzioni [base]
Scrivi per ciascuna delle quattro funzioni un circuito di sole $X$ e CNOT che realizza $U_f$, con l'ingresso sul qubit $1$. Quante porte servono al più?
>>> soluzione
**Le costanti.** $f=0$: nessuna porta. $f=1$: una $X$ sull'uscita, qualunque sia l'ingresso.
---
**Le bilanciate.** $f(x)=x$: un CNOT dall'ingresso all'uscita. $f(x)=1-x$: lo stesso CNOT e una $X$ sull'uscita.
---
**Al più.** Due porte. Chi vede il circuito conosce già la risposta: il problema ha senso quando la scatola è chiusa, o quando capirla costa più che eseguirla.
:::

::: esercizio Uscita preparata in $\ket0$ [medio]
Prepara l'uscita in $\ket0$ e l'ingresso in $\ket+$, usa la scatola una volta, applica $H$ all'ingresso e misuralo. Con quale probabilità si legge $1$ per una funzione costante? E per una bilanciata? Quando la lettura è una prova certa?
>>> soluzione
**Costante.** L'uscita è la stessa per i due termini: l'ingresso resta $\ket+$ e si legge sempre $0$.
---
**Bilanciata.** Con $f(x)=x$ lo stato è $\tfrac1{\sqrt2}(\ket{00}+\ket{11})$. Dopo $H$ sull'ingresso diventa $\tfrac12(\ket{00}+\ket{10}+\ket{01}-\ket{11})$: si legge $1$ con probabilità $\tfrac14+\tfrac14=\tfrac12$.
---
**La prova.** Un $1$ dimostra che le risposte sono diverse. Uno $0$ lascia il dubbio, e si ricomincia. Con $\ket-$ in uscita il dubbio scompare.
:::

::: esercizio Oracolo con errori casuali [medio]
Una scatola calcola $f(x)=x$, e ogni volta con probabilità $q$ dimentica di agire e lascia tutto com'è. Con quale probabilità l'algoritmo dà la risposta corretta? Con $q=0{,}2$, la maggioranza su tre esecuzioni sbaglia meno dell'$11\%$ delle volte?
>>> soluzione
**Una volta.** Se la scatola dorme, si comporta come $f=0$ e si legge $0$. La risposta è corretta con probabilità $1-q$.
---
**Maggioranza su tre.** Sbaglia se la scatola dorme almeno due volte: $3q^2(1-q)+q^3=3\cdot0{,}04\cdot0{,}8+0{,}008=0{,}104$.
---
**La risposta.** Tre ripetizioni bastano: il $10{,}4\%$ sta sotto l'$11\%$.
:::

::: esercizio Parità di quattro valori [avanzato]
$f$ prende due bit e restituisce un bit. Vuoi sapere se la somma $f(00)+f(01)+f(10)+f(11)$ è pari o dispari. Trova un metodo che usa la scatola due volte, e spiega quante domande servono a una macchina ordinaria.
>>> soluzione
**Due confronti.** Fissando il primo bit a $0$ si ha una funzione di un bit solo: l'algoritmo di Deutsch dà $f(00)\oplus f(01)$ con una domanda. Con il primo bit a $1$ dà $f(10)\oplus f(11)$.
---
**La somma.** I due risultati sommati senza riporto dicono se il totale è pari o dispari. In generale per $N$ valori bastano $\tfrac N2$ domande.
---
**La macchina ordinaria.** Quattro. Finché manca un valore, la somma può essere pari o dispari a seconda di quello. Per la parità si dimostra che $\tfrac N2$ è anche il minimo quantistico: qui il guadagno si ferma a un fattore due.
:::

## Hai capito? {#domande}

::: domanda Informazione ottenuta dalla lettura
Hai eseguito l'algoritmo e hai letto $0$. Quale affermazione è giustificata?
( ) $f(0)=f(1)=0$, perché si è letto $0$. | Il numero letto è il confronto, $f(0)\oplus f(1)$.
( ) $f(0)=0$. | Anche $f=1$ dà la lettura $0$.
(x) $f(0)$ e $f(1)$ sono uguali, e il loro valore resta ignoto. | $f=0$ e $f=1$ danno la stessa lettura.
:::

::: domanda Funzione dell'ultima porta di Hadamard
Togli l'ultima $H$ e misuri l'ingresso. Che cosa succede?
( ) Si legge il valore di $f$ in un ingresso a caso. | I valori sono finiti nei segni, e l'uscita è sempre $\ket-$.
(x) Si legge $0$ o $1$ alla pari, qualunque sia $f$. | $\ket+$ e $\ket-$ danno le stesse probabilità.
( ) Si legge ancora la risposta giusta. | I segni sono presenti, e le probabilità sono tutte uguali.
:::

::: domanda Criterio del numero di interrogazioni
Perché si contano le domande alla scatola invece delle porte?
( ) Perché le porte $H$ sono gratuite. | Costano anche loro, e si contano a parte.
( ) Perché la scatola contiene una porta sola. | Può contenerne milioni.
(x) Perché con le domande si possono dimostrare limiti che valgono per ogni macchina ordinaria. | Senza guardare dentro la scatola, l'unico modo di sapere è chiedere.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con l'uscita in $\ket-$ la risposta della scatola diventa un segno davanti all'ingresso.
- $H$, scatola, $H$: si legge $f(0)\oplus f(1)$ con una domanda.
- Si impara il confronto e si rinuncia ai valori, che restano in una fase comune.
- Il costo si misura in domande, perché così si possono dimostrare i limiti.
:::

**Prima di questa lezione**: [Rinculo di fase](unit:porte-a-piu-qubit-2); [Parallelismo quantistico](unit:porte-a-piu-qubit-4).

**Dopo questa lezione**: [Algoritmo di Deutsch-Jozsa](unit:deutsch-jozsa-e-bernstein-vazirani-2).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezione 2.2; D. Deutsch, «Quantum theory, the Church-Turing principle and the universal quantum computer», 1985; R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, «Quantum algorithms revisited», 1998.
