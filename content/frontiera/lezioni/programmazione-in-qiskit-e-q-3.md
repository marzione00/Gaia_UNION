---
unit: programmazione-in-qiskit-e-q-3
titolo: Numero di esecuzioni e incertezza
sottotitolo: Dalle letture alle probabilità, con la loro incertezza, e che cosa succede al circuito prima di partire
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scarto statistico e scarto sistematico
Un circuito dovrebbe dare $1$ metà delle volte. Lo esegui mille volte e leggi $512$ volte $1$. Un collega sostiene che la macchina è sbilanciata e che la probabilità vera è $0{,}53$. Il tuo dato gli dà ragione, torto, o non basta per decidere? E quante esecuzioni servirebbero?
:::

Con mille esecuzioni lo scarto tipico è circa $0{,}016$. Il valore $0{,}512$ dista meno di uno scarto da $0{,}50$ e poco più di uno da $0{,}53$: per ora hanno ragione tutti e due. Per separare le due ipotesi con sicurezza ne servono circa $4500$.

## L'idea in parole {#idea}

::: idea Un sondaggio fra universi uguali
Un sondaggio con mille interviste conosce il risultato a meno di qualche punto. Per dimezzare l'incertezza bisogna **quadruplicare** le interviste, e chi vuole un'incertezza dieci volte più piccola ne paga cento volte tante. Una macchina quantistica fa sondaggi: ogni esecuzione prepara lo stesso stato, lo interroga e ottiene una sola risposta.
:::

Questa incertezza non è un difetto della macchina. Anche una macchina perfetta risponde con un bit per volta, e la probabilità si ricostruisce contando.

L'analogia ha due limiti.

- Le persone intervistate sono diverse fra loro. Qui ogni esecuzione parte dallo stesso stato, e la variabilità viene tutta dalla misura.
- Se il campione è scelto male, nessun numero di interviste rimedia. Se la macchina sbaglia sempre dalla stessa parte, accade lo stesso.

## L'esperimento guidato {#esperimento}

Nel laboratorio venti gruppi di ricerca eseguono lo stesso circuito, ognuno per conto suo. Ogni linea è la frequenza trovata da un gruppo, al crescere delle esecuzioni. La fascia è larga uno scarto tipico per parte.

::: previsione Riduzione dell'incertezza
Passando da $300$ a $3000$ esecuzioni, di quanto si stringe la fascia?
( ) Di dieci volte.
(x) Di circa tre volte.
( ) Di circa due volte.
( ) Resta uguale: la probabilità è sempre la stessa.
>>> esito
Lo scarto è proporzionale a $\tfrac1{\sqrt N}$, e $\sqrt{10}\approx3{,}2$. Le ultime cifre costano molto più delle prime.
:::

::: laboratorio esecuzioni
{"vista":"frequenze","p":0.3,"colpi":300}
---
Conta quante corse finiscono dentro la fascia: circa due su tre? Estrai altre venti corse. Poi porta la probabilità vicino a $0{,}5$ e vicino a $0{,}05$: dove la fascia è più larga?
:::

Un gruppo su tre finisce fuori dalla fascia senza avere sbagliato nulla. Un numero senza la sua incertezza non dice da che parte sta.

## Il formalismo {#formalismo}

Un esito ha probabilità $p$ e compare $k$ volte in $N$ esecuzioni. La stima è la **frequenza** $f=\tfrac kN$.

::: legge Incertezza di una frequenza
$$\sigma=\sqrt{\frac{p(1-p)}N}\,,\qquad N=\frac{p(1-p)}{\sigma^2}\,.$$

Circa due volte su tre $f$ dista da $p$ meno di $\sigma$, e circa $95$ volte su cento meno di $2\sigma$.
:::

::: lettura Quattro volte le esecuzioni, metà della larghezza
{"w":360,"h":232,"items":[{"t":"line","p":[62.8,178.0,306.0,178.0],"c":"muted","w":1.4},{"t":"line","p":[178.0,178.0,178.0,27.1],"c":"muted","w":1.2,"dash":true},{"t":"poly","pts":[[75.6,177.8],[77.9,177.8],[80.2,177.7],[82.4,177.6],[84.7,177.5],[87.0,177.4],[89.3,177.3],[91.5,177.1],[93.8,176.8],[96.1,176.6],[98.4,176.2],[100.6,175.8],[102.9,175.3],[105.2,174.7],[107.5,174.0],[109.7,173.2],[112.0,172.3],[114.3,171.3],[116.6,170.0],[118.8,168.7],[121.1,167.1],[123.4,165.4],[125.7,163.5],[127.9,161.4],[130.2,159.1],[132.5,156.6],[134.8,153.9],[137.0,151.1],[139.3,148.1],[141.6,145.0],[143.9,141.7],[146.1,138.4],[148.4,135.1],[150.7,131.7],[153.0,128.4],[155.2,125.2],[157.5,122.1],[159.8,119.1],[162.1,116.4],[164.3,113.9],[166.6,111.8],[168.9,110.0],[171.2,108.5],[173.4,107.5],[175.7,106.8],[178.0,106.6],[180.3,106.8],[182.6,107.5],[184.8,108.5],[187.1,110.0],[189.4,111.8],[191.7,113.9],[193.9,116.4],[196.2,119.1],[198.5,122.1],[200.8,125.2],[203.0,128.4],[205.3,131.7],[207.6,135.1],[209.9,138.4],[212.1,141.7],[214.4,145.0],[216.7,148.1],[219.0,151.1],[221.2,153.9],[223.5,156.6],[225.8,159.1],[228.1,161.4],[230.3,163.5],[232.6,165.4],[234.9,167.1],[237.2,168.7],[239.4,170.0],[241.7,171.3],[244.0,172.3],[246.3,173.2],[248.5,174.0],[250.8,174.7],[253.1,175.3],[255.4,175.8],[257.6,176.2],[259.9,176.6],[262.2,176.8],[264.5,177.1],[266.7,177.3],[269.0,177.4],[271.3,177.5],[273.6,177.6],[275.8,177.7],[278.1,177.8],[280.4,177.8]],"c":"force","w":3,"parte":"n"},{"t":"poly","pts":[[114.0,178.0],[115.4,178.0],[116.8,178.0],[118.3,178.0],[119.7,177.9],[121.1,177.9],[122.5,177.9],[124.0,177.8],[125.4,177.8],[126.8,177.7],[128.2,177.6],[129.6,177.4],[131.1,177.1],[132.5,176.8],[133.9,176.4],[135.3,175.9],[136.8,175.3],[138.2,174.4],[139.6,173.4],[141.0,172.1],[142.4,170.4],[143.9,168.5],[145.3,166.1],[146.7,163.3],[148.1,160.1],[149.6,156.2],[151.0,151.9],[152.4,146.9],[153.8,141.3],[155.2,135.2],[156.7,128.4],[158.1,121.2],[159.5,113.5],[160.9,105.5],[162.4,97.2],[163.8,88.8],[165.2,80.5],[166.6,72.3],[168.0,64.6],[169.5,57.5],[170.9,51.1],[172.3,45.6],[173.7,41.1],[175.2,37.9],[176.6,35.9],[178.0,35.2],[179.4,35.9],[180.8,37.9],[182.3,41.1],[183.7,45.6],[185.1,51.1],[186.5,57.5],[188.0,64.6],[189.4,72.3],[190.8,80.5],[192.2,88.8],[193.6,97.2],[195.1,105.5],[196.5,113.5],[197.9,121.2],[199.3,128.4],[200.8,135.2],[202.2,141.3],[203.6,146.9],[205.0,151.9],[206.4,156.2],[207.9,160.1],[209.3,163.3],[210.7,166.1],[212.1,168.5],[213.6,170.4],[215.0,172.1],[216.4,173.4],[217.8,174.4],[219.2,175.3],[220.7,175.9],[222.1,176.4],[223.5,176.8],[224.9,177.1],[226.4,177.4],[227.8,177.6],[229.2,177.7],[230.6,177.8],[232.0,177.8],[233.5,177.9],[234.9,177.9],[236.3,177.9],[237.7,178.0],[239.2,178.0],[240.6,178.0],[242.0,178.0]],"c":"accent","w":3,"parte":"q"},{"t":"line","p":[178.0,134.7,207.3,134.7],"c":"force","w":2.2,"parte":"n"},{"t":"line","p":[178.0,91.4,192.7,91.4],"c":"accent","w":2.2,"parte":"q"},{"t":"text","p":[222.8,125.5],"s":"100 esecuzioni","size":14.5,"c":"force","a":"start","parte":"n"},{"t":"text","p":[200.4,66.5],"s":"400 esecuzioni","size":14.5,"c":"accent","a":"start","parte":"q"},{"t":"text","p":[178.0,18],"s":"p","size":17,"c":"ax","i":true},{"t":"line","p":[114.0,174.0,114.0,182.0],"c":"muted","w":1.4},{"t":"text","p":[114.0,198.0],"s":"20%","size":13.5,"c":"muted"},{"t":"line","p":[178.0,174.0,178.0,182.0],"c":"muted","w":1.4},{"t":"text","p":[178.0,198.0],"s":"30%","size":13.5,"c":"muted"},{"t":"line","p":[242.0,174.0,242.0,182.0],"c":"muted","w":1.4},{"t":"text","p":[242.0,198.0],"s":"40%","size":13.5,"c":"muted"},{"t":"text","p":[184.4,220],"s":"frequenza misurata","size":14,"c":"muted"}]}
---
$$\sigma=\sqrt{\frac{\parte{p}{p(1-p)}}{\parte{n}{N}}}$$

[p] $p(1-p)$ : quanto è incerta una singola risposta, al più $\tfrac14$
[n] $N=100$ : la campana larga, con $\sigma\approx4{,}6\%$
[q] $N=400$ : la campana stretta, con $\sigma\approx2{,}3\%$
:::

Poiché $p$ è ignota, al suo posto si mette $f$. Se si vuole un valore prudente prima di cominciare, si usa $p(1-p)\le\tfrac14$, che dà $\sigma\le\tfrac1{2\sqrt N}$.

| Scarto voluto | Esecuzioni, al più | Tempo a $250$ µs l'una |
|---|---|---|
| $5\%$ | $100$ | $0{,}025$ s |
| $1\%$ | $2500$ | $0{,}6$ s |
| $0{,}1\%$ | $250\,000$ | un minuto |
| $0{,}01\%$ | $25\,000\,000$ | un'ora e tre quarti |

**Il valore medio.** Una misura con esiti $+1$ e $-1$ ha valore medio $E=1-2p$, dove $p$ è la probabilità di $-1$. L'incertezza raddoppia: $\sigma_E=2\sigma=\sqrt{\tfrac{1-E^2}N}$.

**Confrontare con una previsione.** Si conta quanti scarti separano il risultato $f$ dal valore previsto $p_0$, cioè $z=\tfrac{|f-p_0|}\sigma$.

| $z$ | Quanto spesso accade per caso | Che cosa fare |
|---|---|---|
| meno di $2$ | spesso | nessun disaccordo |
| fra $2$ e $3$ | una volta su venti o meno | ripetere con altre esecuzioni |
| più di $5$ | meno di una volta su un milione | cercare la causa |

Attenzione quando i confronti sono molti: guardando cento esiti diversi, cinque superano i due scarti per puro caso.

**Un circuito, molte domande.** I conteggi di dieci qubit contengono la frequenza di ogni qubit, di ogni coppia e di ogni parità: le stesse esecuzioni servono a tutte queste domande. Una domanda lungo un altro asse, come $X$ al posto di $Z$, vuole un altro circuito e altre esecuzioni. Domande che [si possono misurare insieme](unit:osservabili-e-autovalori-3) si raggruppano, e il conto si accorcia.

**Quando basta poco.** Molti algoritmi cercano una risposta che si può **controllare**, come un divisore di un numero. Lì contare è inutile: si ripete finché una risposta supera il controllo. Se ogni esecuzione riesce con probabilità $p$, dopo $k$ tentativi si è fallito sempre con probabilità $(1-p)^k$, che scende in fretta.

**Prima di partire.** Il circuito scritto dal programma viene tradotto per la macchina: porte native, posti, scambi, accorciamenti, cioè tutto il lavoro di [Ottimizzazione e instradamento dei circuiti](unit:universalita-e-compilazione-3). In Qiskit lo fa `transpile`, con un livello da $0$ a $3$ che dice quanto impegnarsi. Meno porte doppie vogliono dire meno guasti, e i guasti **spostano** la frequenza, un danno che le ripetizioni non curano.

::: approfondimento Stima quantistica delle ampiezze
La legge $\tfrac1{\sqrt N}$ vale quando ogni esecuzione è separata dalle altre. Se invece si ripete il circuito $N$ volte **prima** di misurare, le ampiezze si accumulano, e l'errore può scendere come $\tfrac1N$. È la stima di ampiezza, parente stretta della ricerca di Grover, che si incontrerà fra gli algoritmi. Il prezzo è un circuito $N$ volte più lungo, e quindi più esposto ai guasti.
:::

## Le dimostrazioni {#dimostrazione}

**Lo scarto della frequenza.** Chiama $x_j$ il risultato dell'esecuzione $j$: vale $1$ con probabilità $p$ e $0$ altrimenti. La sua media è $p$. La sua varianza è la media di $(x_j-p)^2$:

$$p(1-p)^2+(1-p)p^2=p(1-p)\bigl[(1-p)+p\bigr]=p(1-p).$$

Le esecuzioni sono indipendenti, e le varianze di quantità indipendenti si sommano: la somma $x_1+\cdots+x_N$ ha varianza $Np(1-p)$. La frequenza è quella somma divisa per $N$, e la varianza si divide per $N^2$: resta $\tfrac{p(1-p)}N$. La radice è $\sigma$. $\square$

**Perché due terzi e novantacinque per cento.** Una somma di molte quantità indipendenti si distribuisce come una campana. È il [teorema del limite centrale](unit:teoremi-limite-2), e per la campana le quote entro $\sigma$ e $2\sigma$ sono il $68\%$ e il $95\%$. $\square$

## Esempi svolti {#esempi}

::: esempio Esecuzioni per distinguere due ipotesi
Quante esecuzioni servono per distinguere $0{,}50$ da $0{,}53$?

**Il criterio.** Le due campane devono restare separate: due scarti da una parte e due dall'altra, $4\sigma\le0{,}03$.

**Il conto.** $\sigma\le0{,}0075$ e $N\ge\tfrac{0{,}25}{0{,}0075^2}\approx4445$.

**La lettura.** Differenze dieci volte più piccole ne chiedono cento volte tante. Prima di misurare conviene chiedersi quale differenza importa davvero.
:::

::: esempio Ripetizione con risposta verificabile
Un algoritmo trova la chiave giusta con probabilità $0{,}4$, e una chiave si prova in un attimo. Quante esecuzioni per avere una probabilità del $99{,}9\%$ di trovarla?

**Il conto.** $0{,}6^k\le0{,}001$ dà $k\ge\tfrac{\ln0{,}001}{\ln0{,}6}\approx13{,}5$: bastano $14$ esecuzioni.

**La lettura.** Per stimare quel $0{,}4$ con due cifre ne servirebbero migliaia. Trovare è diverso da stimare.
:::

::: esempio Incertezza di una somma di medie
L'energia di una piccola molecola è $0{,}5\,\langle ZZ\rangle+0{,}3\,\langle XI\rangle$. I due termini chiedono due circuiti diversi. Hai $20\,000$ esecuzioni: come le dividi?

**In parti uguali.** Nel caso peggiore ogni media ha scarto $\tfrac1{\sqrt{10\,000}}=0{,}01$. In tutto $\sqrt{0{,}5^2+0{,}3^2}\cdot0{,}01\approx0{,}0058$.

**In proporzione ai coefficienti.** $12\,500$ e $7500$: $\sqrt{\tfrac{0{,}25}{12\,500}+\tfrac{0{,}09}{7500}}\approx0{,}0057$.

**La lettura.** Qui il guadagno è piccolo. Con centinaia di termini, molti dei quali minuscoli, la divisione giusta fa risparmiare gran parte del tempo.
:::

::: esempio Effetto della compilazione sull'incertezza
Il programma qui sotto traduce un circuito su cinque qubit per una macchina in linea. Al livello $0$ escono $41$ porte doppie, al livello $3$ ne escono $24$. Ognuna sbaglia con probabilità $0{,}5\%$. Che cosa cambia nel risultato?

**Le esecuzioni intatte.** $0{,}995^{41}\approx81\%$ contro $0{,}995^{24}\approx89\%$.

**Lo spostamento.** Se un'esecuzione guasta risponde a caso, un valore medio che vale $1$ si legge $0{,}81$ nel primo caso e $0{,}89$ nel secondo.

**La lettura.** Con diecimila esecuzioni l'incertezza casuale è circa $0{,}01$, molto minore di entrambi gli spostamenti. Qui il tempo speso a tradurre rende più del tempo speso a ripetere.
:::

```qiskit Prima la traduzione, poi le esecuzioni
from math import asin, sqrt
from qiskit import QuantumCircuit, transpile
from qiskit.primitives import StatevectorSampler
from qiskit.quantum_info import Operator
from qiskit.transpiler import CouplingMap

qc = QuantumCircuit(5)
qc.h(range(5))
for a in range(5):
    for b in range(a):
        qc.cz(b, a) if (a + b) % 2 else qc.cp(0.7, b, a)
qc.h(range(5))

print("macchina  livello  porte doppie  uguale")
for nome, mappa in (("completa", None), ("in linea", CouplingMap.from_line(5))):
    for livello in (0, 1, 3):
        t = transpile(qc, coupling_map=mappa, basis_gates=["cz", "rz", "sx", "x"],
                      optimization_level=livello, seed_transpiler=7)
        uguale = Operator.from_circuit(t).equiv(Operator(qc))
        print(f"{nome}  {livello:7}  {t.count_ops()['cz']:12}  {uguale}")

moneta = QuantumCircuit(1)
moneta.ry(2 * asin(sqrt(0.3)), 0)
moneta.measure_all()
for colpi in (100, 1000, 10_000, 100_000):
    esito = StatevectorSampler(seed=7).run([moneta], shots=colpi).result()
    f = esito[0].data.meas.get_counts()["1"] / colpi
    print(f"{colpi:7}  {f:.4f} ± {sqrt(f * (1 - f) / colpi):.4f}")
>>> uscita
macchina  livello  porte doppie  uguale
completa        0            14  True
completa        1            14  True
completa        3            14  True
in linea        0            41  True
in linea        1            32  True
in linea        3            24  True
    100  0.2500 ± 0.0433
   1000  0.2970 ± 0.0144
  10000  0.3018 ± 0.0046
 100000  0.3003 ± 0.0014
```

La colonna «uguale» confronta il circuito tradotto con quello di partenza, posti e scambi compresi. Nelle ultime righe la probabilità vera è $0{,}3$.

## Gli errori tipici {#errori}

::: errore Errore sistematico e ripetizioni
Se la macchina legge $0{,}53$ dove dovrebbe essere $0{,}50$, un milione di esecuzioni darà $0{,}530$ con grande precisione. Le ripetizioni riducono l'incertezza casuale e lasciano intatto l'errore sistematico.
:::

::: errore Interruzione condizionata al risultato
Guardare la frequenza dopo ogni esecuzione e fermarsi appena supera $0{,}5$ garantisce quasi sempre un «sì». Il numero di esecuzioni si decide prima.
:::

::: errore Esito mai osservato ritenuto impossibile
Zero volte su mille significa «probabilmente meno di tre su mille». Per l'incertezza con $f=0$ la formula darebbe $\sigma=0$, e lì non si può usare.
:::

## Esercizi {#esercizi}

::: esercizio Scarto tipico di una frequenza [base]
Un esito ha probabilità $0{,}2$. Qual è lo scarto tipico con $1600$ esecuzioni?
>>> soluzione
**Il conto.** $\sqrt{\tfrac{0{,}2\cdot0{,}8}{1600}}=\tfrac{0{,}4}{40}=0{,}01$.
---
**La lettura.** Due volte su tre la frequenza cade fra $0{,}19$ e $0{,}21$, e quasi sempre fra $0{,}18$ e $0{,}22$.
:::

::: esercizio Costo di una precisione maggiore [base]
Con $500$ esecuzioni l'incertezza è del $2\%$. Quante ne servono per arrivare allo $0{,}5\%$?
>>> soluzione
**Il rapporto.** L'incertezza deve scendere di $4$ volte, e le esecuzioni salire di $4^2=16$.
---
**Il risultato.** $8000$.
:::

::: esercizio Compatibilità con un valore teorico [medio]
Su $4000$ esecuzioni un esito compare $1480$ volte. La teoria prevede $0{,}40$. Il dato è compatibile?
>>> soluzione
**La stima.** $f=0{,}37$, con $\sigma=\sqrt{\tfrac{0{,}37\cdot0{,}63}{4000}}\approx0{,}0076$.
---
**La distanza.** $\tfrac{0{,}40-0{,}37}{0{,}0076}\approx3{,}9$ scarti: troppi per attribuirli al caso.
---
**La conclusione.** La macchina, il circuito o la teoria vanno rivisti. Aumentare le esecuzioni confermerebbe soltanto il disaccordo.
:::

::: esercizio Limite superiore per un esito assente [medio]
In $3000$ esecuzioni l'esito `111` non compare mai. Quanto può valere al massimo la sua probabilità, se si accetta un rischio del $5\%$?
>>> soluzione
**La condizione.** La probabilità di non vederlo mai è $(1-p)^{3000}$, e deve essere almeno $0{,}05$.
---
**Il conto.** $p\le1-0{,}05^{1/3000}\approx0{,}001$: uno su mille, cioè circa $\tfrac3N$.
:::

::: esercizio Numero utile di esecuzioni [avanzato]
Una macchina sposta una probabilità di $0{,}01$, sempre dalla stessa parte. L'errore complessivo si stima con $\sqrt{0{,}01^2+\sigma^2}$, con $\sigma=\tfrac1{2\sqrt N}$. Calcolalo per $N=2500$, $10\,000$ e un milione. Che cosa consigli?
>>> soluzione
**I tre valori.** $\sigma=0{,}01$, $0{,}005$, $0{,}0005$. L'errore è $0{,}0141$, $0{,}0112$, $0{,}0100$.
---
**La lettura.** Da $10\,000$ a un milione il tempo cresce di cento volte e l'errore cala di un decimo. Conviene fermarsi quando $\sigma$ è circa metà dello spostamento.
---
**Il consiglio.** Il tempo risparmiato si usa per misurare lo spostamento, con circuiti dalla risposta nota, e per sottrarlo.
:::

## Hai capito? {#domande}

::: domanda Tempo di misura e precisione
Per avere una cifra decimale in più, quanto cresce il tempo di macchina?
( ) Raddoppia. | Raddoppiando si guadagna solo il $30\%$ circa.
(x) Cento volte. | L'incertezza scende come $\tfrac1{\sqrt N}$.
( ) Dieci volte. | Dieci volte le esecuzioni riducono l'incertezza di $3{,}2$ volte.
:::

::: domanda Combinazione di due misure indipendenti
Un laboratorio trova $0{,}48\pm0{,}02$, un altro $0{,}51\pm0{,}02$, per lo stesso circuito. Che cosa concludi?
( ) La probabilità vera è $0{,}495$. | È la stima migliore, e ha ancora la sua incertezza.
(x) I due risultati sono compatibili. | L'incertezza della differenza è $0{,}02\sqrt2\approx0{,}028$.
( ) Uno dei due ha sbagliato. | La differenza, $0{,}03$, è circa quanto ci si aspetta dal caso.
:::

::: domanda Differenza fra ricerca e stima
Un algoritmo restituisce un fattore di un numero con probabilità $\tfrac13$ a ogni esecuzione. Quante esecuzioni consigli?
( ) Diecimila, per stimare bene la probabilità. | La probabilità qui non interessa a nessuno.
( ) Cento, e si prende la risposta più frequente. | Funziona, e spreca quasi tutte le esecuzioni.
(x) Una alla volta, controllando ogni risposta, fino a quella buona. | Una divisione dice subito se il fattore è giusto, e dopo $12$ tentativi si fallisce meno di una volta su cento.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una probabilità si stima con una frequenza, e la frequenza ha scarto $\sqrt{\tfrac{p(1-p)}N}$.
- Per dimezzare l'incertezza si quadruplicano le esecuzioni.
- Le ripetizioni curano il caso; gli errori sistematici restano.
- Se la risposta si può controllare, bastano pochi tentativi.
- Prima dell'esecuzione il circuito viene tradotto: il numero di porte doppie dopo la traduzione è quello che conta.
:::

**Prima di questa lezione**: [Qubit, bit, istruzioni](unit:programmazione-in-qiskit-e-q-2); per le incertezze, [Interpretazione del margine d'errore](unit:intervalli-di-confidenza-4).

**Dopo questa lezione**: [Esperimento di Bell con guasti e incertezze](unit:programmazione-in-qiskit-e-q-4).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, capitolo 1; la documentazione di Qiskit, *Transpiler stages*.
