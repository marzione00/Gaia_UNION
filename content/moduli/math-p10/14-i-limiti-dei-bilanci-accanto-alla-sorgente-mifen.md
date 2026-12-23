---
id: m14
titolo: I limiti dei bilanci accanto alla sorgente Mifen
sottotitolo: Sette situazioni in cui i modelli lineari di questo pianeta promettono più di quanto possano mantenere; un componente che conduce in un solo verso, una rete infinita, una parte isolata, un equilibrio chimico che il bilancio lascia indeciso, un sistema aperto, una trasformazione nucleare e un gioco in cui gli interessi non sono opposti
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:sorgente
concetti: legge di Ohm e legge dei nodi di Kirchhoff; funzioni armoniche e principio del massimo; passeggiata casuale e probabilità di arrivo; vettore stechiometrico e nucleo; quantità conservate e nucleo sinistro; teorema minimax e valore del gioco
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «La passeggiata che sceglie un vicino», «Atomi, reazioni e quantità conservate», «Le colonne diventano reazioni» e «Simmetria e limiti dell'interpretazione»
---
## Acqua che bolle a 111 gradi {#sorgente}

La sorgente Mifen è una pozza d'acqua calda larga 36 metri, al centro di una conca di depositi minerali. Con la pressione di {{pBar|2}} bar l'acqua bolle a circa 111 gradi, e al centro della pozza arriva vicina all'ebollizione; verso il bordo si raffredda, e gli anelli colorati che la circondano sono tappeti di microrganismi, ciascuno adatto a un intervallo di temperatura. Rosalinda Sanfelice vi ha portato la classe della colonia {{colonia}} per l'ultima lezione di teoria. Le reti, i bilanci e i giochi studiati finora hanno in comune una struttura lineare, e la sorgente offre esempi dei casi in cui quella struttura non basta. Ogni limite indica un'ipotesi che i moduli precedenti avevano dichiarato, a volte senza sottolinearla.

## Un componente che conduce in un verso {#diodo}

Il termometro elettronico che Valdemaro Ugolini immerge nell'acqua contiene un diodo, un componente che lascia passare corrente quasi soltanto in un verso, e con una legge fortemente non lineare. La matrice laplaciana presuppone archi simmetrici, con $c_{ij}=c_{ji}$, e conduttanze costanti. Un diodo viola entrambe le ipotesi: la corrente dipende dal segno della differenza di potenziale e cresce in modo esponenziale con essa. Con componenti di questo tipo restano valide le leggi di Kirchhoff, che esprimono la conservazione della carica e il fatto che il potenziale è una funzione dei punti; cadono invece la linearità, la media dei vicini e la sovrapposizione delle soluzioni. È la stessa situazione delle gallerie della miniera, con una legge diversa.

## Una rete senza fine {#infinita}

Corradino Scarpellini immagina una rete di resistori uguali disposti su un reticolo quadrato che si estende senza limiti. Il teorema di unicità usava due ipotesi: una rete finita e un bordo raggiungibile da ogni vertice. In una rete infinita la passeggiata casuale può allontanarsi per sempre, e l'argomento che garantiva l'arresto con probabilità uno, basato su un numero finito di vertici, cade. Il teorema di Pólya dice che sul reticolo piano la passeggiata torna comunque al punto di partenza, mentre su quello tridimensionale può perdersi. Nella rete elettrica la stessa differenza appare come resistenza infinita o finita fra un punto e l'infinito. Per le reti infinite le domande vanno riformulate, e le risposte dipendono dalla dimensione.

## Una parte isolata {#isolata}

Nel relitto Arne un tratto di cablaggio era rimasto separato dalla batteria e dalla massa. Le equazioni dei nodi ammettevano per quel tratto un potenziale costante qualunque, e la passeggiata partita da lì non arrivava mai al bordo. In una rete sperimentale l'errore è facile: basta un morsetto allentato perché una parte resti isolata, e il sistema lineare diventa singolare. Un programma che risolve il sistema senza controllare la connessione può restituire numeri privi di significato, oppure fermarsi per una divisione per zero.

## Un equilibrio che il bilancio non decide {#equilibrio}

I depositi intorno alla sorgente sono in gran parte carbonato di calcio. Guendalina Carandini scrive la reazione che li governa:
$$\mathrm{CaCO_3}+\mathrm{CO_2}+\mathrm{H_2O}\rightleftharpoons\mathrm{Ca^{2+}}+2\,\mathrm{HCO_3^-}.$$
La matrice di composizione, con le righe del calcio, del carbonio, dell'idrogeno, dell'ossigeno e della carica, ha nel nucleo il vettore $(-1,-1,-1,1,2)$ e il suo opposto: il bilancio ammette entrambi i versi. Verso destra il carbonato si scioglie, verso sinistra precipita. Quale verso prevalga dipende dalla quantità di anidride carbonica disciolta, che a sua volta dipende dalla pressione del gas sopra l'acqua e dalla temperatura: l'acqua calda trattiene meno gas, e quando l'acqua della sorgente sale in superficie, dove la pressione è minore, perde anidride carbonica e deposita carbonato. Il bilancio degli atomi descrive il segmento degli stati possibili; la termodinamica e la cinetica scelgono il punto su quel segmento e la velocità con cui ci si arriva.

## Un sistema aperto {#aperto}

Le quantità conservate del nucleo sinistro valgono per un sistema chiuso, attraverso il cui confine non passano specie. La pozza della sorgente è l'opposto: l'acqua entra dal fondo, esce dal bordo ed evapora, e l'anidride carbonica sfugge nell'aria. Per descriverla bisogna aggiungere al bilancio termini di ingresso e di uscita, $\dot n=Sv+f_{\mathrm{in}}-f_{\mathrm{out}}$, e una combinazione $\ell^Tn$ con $S^T\ell=0$ cambia nel tempo secondo la differenza fra ciò che entra e ciò che esce. La conservazione degli atomi resta vera, ma va applicata a un sistema più grande, che includa la falda, l'aria e i depositi.

## Una trasformazione nucleare {#nucleare}

La matrice di composizione conta gli atomi di ciascun elemento, e presuppone che gli elementi restino gli stessi. Nelle trasformazioni nucleari questa ipotesi cade: in un decadimento radioattivo un nucleo di un elemento diventa un nucleo di un altro, e la riga di quell'elemento smette di essere conservata. Le acque sotterranee contengono spesso piccole quantità di elementi radioattivi disciolti dalle rocce, e la loro trasformazione va descritta con altri bilanci, che conservano il numero di protoni e di neutroni presi insieme e la carica elettrica totale. Per la chimica ordinaria della sorgente l'effetto è trascurabile, ma l'ipotesi va dichiarata.

## Interessi che non sono opposti {#giochi}

L'ultimo limite riguarda i giochi. I coltivatori delle serre e i tecnici della centrale dei bioreattori devono dividersi l'acqua calda di un pozzo vicino alla sorgente, e Corradino propone di trattare la divisione come un gioco a somma zero. Rosalinda gli fa notare che i due gruppi possono migliorare insieme, per esempio usando l'acqua prima nei bioreattori e poi, già un po' raffreddata, nei letti di coltura: gli esiti non sommano a una costante, e il teorema minimax non si applica. Anche quando gli interessi sono opposti, il valore atteso può essere un criterio inadeguato: chi teme una perdita rara ma grave può preferire una strategia con media più bassa e rischio minore. Infine la garanzia di una strategia mista vale soltanto se l'estrazione resta segreta; un avversario che osserva o prevede l'esito cambia il gioco.

## Che cosa tenere a mente {#sintesi}

Rosalinda chiude con una regola pratica. Prima di usare uno dei risultati del percorso, conviene chiedersi quali ipotesi lo sostengano: archi simmetrici con legge lineare, rete finita e collegata al bordo, specie e elementi fissati, sistema chiuso, interessi opposti e informazione segreta. Quando una di queste cade, la matematica resta utile a patto di cambiarla, con equazioni non lineari, reti infinite, bilanci aperti o giochi a somma variabile.

## Per verificare i limiti {#esercizi}

::: esercizio Il calcare nei due versi [base]
Verifica che il vettore $(-1,-1,-1,1,2)$ bilanci la reazione del carbonato, controllando calcio, carbonio, idrogeno, ossigeno e carica.
>>> soluzione
Calcio: $-1+1=0$. Carbonio: $-1-1+2=0$. Idrogeno: $-2+2=0$. Ossigeno: $-3-2-1+2\cdot3=0$. Carica: $+2+2\cdot(-1)=0$. Il vettore opposto è anch'esso bilanciato e descrive la precipitazione.
:::

::: esercizio Un bilancio aperto [medio]
In una vasca di 10 metri cubi entra acqua con 2 millimoli di calcio per litro e ne esce, alla stessa portata di 5 litri al secondo, acqua con 1,6 millimoli per litro. Se il livello resta costante, quanto calcio si deposita in un'ora?
>>> soluzione
In un'ora entrano ed escono 18 000 litri. Il calcio che entra è $18\,000\cdot2=36\,000$ millimoli, quello che esce $18\,000\cdot1{,}6=28\,800$. La differenza, 7200 millimoli, cioè 7,2 moli, resta nella vasca: se la concentrazione nella vasca non cambia, si deposita come carbonato, circa $7{,}2\cdot100\ \mathrm g\approx720$ g.
:::

::: esercizio Un gioco a somma variabile [medio]
Due gruppi scelgono se usare l'acqua del pozzo di giorno o di notte. Se scelgono momenti diversi, ciascuno ottiene 3; se scelgono lo stesso momento, ciascuno ottiene 1. Spiega perché la teoria dei giochi a somma zero non descrive la situazione.
>>> soluzione
La somma degli esiti vale 6 con la coordinazione e 2 con la sovrapposizione: i due gruppi hanno interesse comune a coordinarsi, mentre il teorema minimax presuppone interessi esattamente opposti.
:::
