---
id: m04
titolo: Le vasche di Dape come un circuito
sottotitolo: Analogia fra una rete di vasche d'acqua collegate da tubi sottili e una rete di resistori, suggerita dalle terrazze di travertino; il livello dell'acqua come potenziale, la portata come corrente, la continuità in ogni vasca come legge dei nodi, il livello come media dei vicini e i punti in cui l'analogia smette di funzionare
tipo: analogia
livello: base
minuti: 35
luogo: raro:travertino
concetti: legge di Ohm e legge dei nodi di Kirchhoff; potenziali fissati al bordo e resistenza efficace; funzioni armoniche e principio del massimo; energia di Dirichlet e potenza dissipata
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Potenziali fissati al bordo» e «Il potenziale come minimo di una somma di quadrati»; il modello con i contenitori è di fantasia
---
## Le terrazze sul pendio {#terrazze}

Le terrazze di Dape sono nove vasche di travertino disposte a gradini lungo un pendio, ciascuna più bassa della precedente. L'acqua sotterranea, ricca di anidride carbonica, scioglie il calcare in profondità; quando sgorga in superficie perde parte del gas, e il carbonato di calcio precipita. Il deposito cresce più in fretta sui bordi, dove l'acqua scorre veloce e si agita, così le vasche si alzano e restano piene. Rosalinda Sanfelice ha portato qui la classe della colonia {{colonia}} dopo le lezioni sulla rete dei cavi, perché vuole mostrare un sistema in cui le idee di quelle lezioni si vedono a occhio nudo. L'acqua scende da una vasca all'altra, e la sua discesa somiglia, entro certi limiti, al passaggio della corrente in un circuito.

## Contenitori e tubi {#contenitori}

Per rendere precisa l'analogia, Valdemaro Ugolini ha costruito nel laboratorio della scuola un modello semplificato: quattro contenitori di plastica alla stessa quota, collegati da tubi sottili e orizzontali posati sul fondo. In un tubo sottile, con acqua che scorre lenta, la portata è proporzionale alla differenza fra i livelli dell'acqua nei due contenitori. Si può scrivere
$$Q_{ij}=c_{ij}(h_i-h_j),$$
dove $h_i$ è l'altezza dell'acqua nel contenitore $i$, $Q_{ij}$ la portata in litri al minuto dal contenitore $i$ al contenitore $j$, e $c_{ij}$ una costante che dipende dalla lunghezza e dal diametro del tubo. È la stessa forma della legge di Ohm: il livello dell'acqua fa la parte del potenziale, la portata quella della corrente, e la costante del tubo quella della conduttanza. Un tubo più largo o più corto ha una conduttanza maggiore, come un cavo più grosso o più breve.

Il primo contenitore riceve acqua da un rubinetto, e un troppopieno ne mantiene il livello costante a 40 centimetri; l'ultimo scarica in un lavandino, e un altro troppopieno ne tiene il livello a 10 centimetri. Sono i due capi della rete, dove i livelli sono imposti dall'esterno, come i potenziali imposti dal generatore. Nei contenitori intermedi l'acqua può soltanto entrare e uscire attraverso i tubi.

## La continuità come legge dei nodi {#continuita}

Quando il sistema raggiunge un regime stazionario, il livello in ogni contenitore intermedio smette di cambiare. Allora tanta acqua entra quanta ne esce: la somma delle portate uscenti è zero. È la legge dei nodi di Kirchhoff, con l'acqua al posto della carica. In entrambi i casi la legge esprime una conservazione, della massa d'acqua o della carica elettrica, in un punto dove nulla si accumula.

Combinando la conservazione con la legge dei tubi, il livello di un contenitore intermedio soddisfa $\sum_jc_{ij}(h_i-h_j)=0$, cioè
$$h_i=\sum_j\frac{c_{ij}}{d_i}h_j,\qquad d_i=\sum_jc_{ij}.$$
Ogni livello intermedio è la media dei livelli vicini, pesata con le conduttanze dei tubi. Nel caso più semplice, un solo contenitore intermedio $B$ fra il contenitore di testa a 40 centimetri, collegato con un tubo di conduttanza 3 litri al minuto per centimetro, e quello di coda a 10 centimetri, collegato con un tubo di conduttanza 1, il livello stazionario è
$$h_B=\frac{3\cdot40+1\cdot10}{4}=32{,}5\ \mathrm{cm}.$$
L'acqua di $B$ resta vicina al livello della testa, perché il tubo verso la testa è tre volte più largo. La portata vale $3\cdot7{,}5=22{,}5$ litri al minuto nel primo tubo e $1\cdot22{,}5=22{,}5$ nel secondo, come richiede la continuità.

## Il massimo sta sul bordo {#massimo}

Corradino Scarpellini chiede se un contenitore intermedio potrebbe riempirsi oltre i 40 centimetri. La risposta, per chi guarda l'acqua, è ovvia: l'acqua scende da un livello più alto a uno più basso, e nessun contenitore intermedio può superare quello più alto fra i livelli imposti. Ma la stessa risposta segue dalla media. Una media pesata di numeri non supera il più grande di essi, e lo eguaglia soltanto quando sono tutti uguali; se un contenitore intermedio avesse il livello più alto, tutti i suoi vicini dovrebbero averlo uguale, e così via fino ai capi. È il principio del massimo, che nella rete dei cavi garantiva potenziali compresi fra quelli del generatore. Nell'analogia diventa un fatto quotidiano, e questo è il primo vantaggio di un buon confronto: rende intuitivo un teorema.

Il secondo vantaggio riguarda la resistenza efficace. Nel modello di Valdemaro la differenza di livello fra testa e coda vale 30 centimetri, e il rubinetto deve fornire una certa portata per mantenerla. Il rapporto fra la differenza di livello e la portata è la resistenza idraulica della rete intera, l'analogo della resistenza efficace. Aggiungere un tubo fra due contenitori intermedi offre all'acqua una strada in più, e la portata necessaria per mantenere la stessa differenza cresce: la resistenza della rete scende, come accadeva aggiungendo il cavo fra gli anelli.

## La potenza che l'acqua disperde {#potenza}

Anche la somma dei quadrati ha il suo corrispondente. L'acqua che scende di un'altezza $\Delta h$ in un tubo perde energia per attrito, e la potenza dispersa è il prodotto della portata per il peso specifico dell'acqua e per la differenza di livello. In un tubo di conduttanza $c$ la potenza è quindi proporzionale a $c\,\Delta h^2$. Sommando su tutti i tubi si ottiene la stessa espressione che nella rete elettrica misurava la potenza dissipata nei cavi, e anche qui i livelli stazionari sono quelli che la rendono minima fra tutte le distribuzioni con gli stessi livelli ai capi.

## Dove l'analogia si ferma {#limiti}

Un'analogia è utile quando si sa dove smette di valere, e le vasche vere di Dape ne offrono diversi esempi. Il primo è la legge della portata. Fra una terrazza e l'altra l'acqua passa sopra un bordo, come su uno sfioratore, e la portata cresce con la potenza tre mezzi dell'altezza dell'acqua sopra il bordo, invece che in proporzione alla differenza di livello. Raddoppiando quell'altezza la portata si moltiplica per circa 2,8. La rete delle terrazze è dunque non lineare. La somma di due soluzioni smette di essere una soluzione, e il metodo dei potenziali con un sistema lineare richiede modifiche profonde.

Il secondo limite riguarda il tempo. Nel circuito in regime stazionario la carica non si accumula nei nodi; nelle vasche, invece, il livello può salire o scendere, e ogni vasca immagazzina acqua come un condensatore immagazzina carica. L'analogia con i resistori descrive soltanto lo stato finale, quando i livelli si sono fermati. Il terzo limite è che le terrazze sono un sistema aperto: l'acqua evapora, perde anidride carbonica e deposita carbonato, e i bordi stessi crescono, cambiando nel corso degli anni le conduttanze della rete. Nessuno di questi fenomeni ha un corrispondente nella rete dei cavi della colonia.

Rosalinda conclude con un'osservazione di metodo. Il confronto fra acqua e corrente funziona perché le due leggi hanno la stessa forma matematica: una legge locale proporzionale alla differenza e una conservazione nei nodi. Quando una delle due cambia forma, l'analogia va rivista, anche se le immagini restano suggestive.

## Per verificare l'analogia {#verifica}

::: esercizio Un livello come media [base]
Un contenitore intermedio è collegato a uno con livello fisso di 50 cm, con un tubo di conduttanza 2, e a uno con livello fisso di 20 cm, con un tubo di conduttanza 1. Trova il livello stazionario e la portata.
>>> soluzione
Il livello è la media pesata $(2\cdot50+1\cdot20)/3=40$ cm. La portata nel primo tubo è $2\cdot(50-40)=20$, nel secondo $1\cdot(40-20)=20$, nelle unità della conduttanza: la continuità è rispettata.
:::

::: esercizio La tabella dell'analogia [base]
Indica, per il modello con i contenitori, che cosa corrisponde al generatore, alla resistenza efficace e alla legge dei nodi.
>>> soluzione
Al generatore corrispondono il rubinetto con i troppopieni, alla resistenza efficace il rapporto fra la differenza di livello imposta e la portata del rubinetto, alla legge dei nodi la conservazione dell'acqua nei contenitori intermedi a livello stazionario.
:::

::: esercizio Lo sfioratore [medio]
Su uno sfioratore la portata è proporzionale alla potenza tre mezzi dell'altezza dell'acqua sopra il bordo. Di quanto cresce la portata se l'altezza passa da 2 a 4 cm? Spiega perché la sovrapposizione di due soluzioni non funziona.
>>> soluzione
Il rapporto è $2^{3/2}\approx2{,}83$, contro 2 per una legge lineare. Poiché $1^{3/2}+1^{3/2}=2$ mentre $2^{3/2}\approx2{,}83$, sommare due altezze non somma le portate, e la sovrapposizione viene meno.
:::
