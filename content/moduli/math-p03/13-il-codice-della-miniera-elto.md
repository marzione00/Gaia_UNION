---
id: m13
titolo: Il codice della Miniera Elto
sottotitolo: Un caso di decisione sulla condivisione di un segreto; il codice che riattiva gli impianti di una miniera abbandonata, diviso con un polinomio fra più persone, la scelta della soglia fra il rischio di non poter aprire e il rischio che apra chi non deve, il campo in cui lavorare e il controllo delle parti false
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: condivisione di un segreto; interpolazione di Lagrange; codici correttori di Reed–Solomon; MCD di polinomi e campi finiti
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Un segreto recuperabile da tre persone», «Dimostrare che due parti non rivelano il segreto», «La stessa ridondanza può correggere un errore» e «Perdite note, alterazioni e ipotesi della garanzia»; le probabilità sono ipotesi di lavoro della colonia, e il caso è di fantasia
---
## Impianti fermi e pronti a ripartire {#impianti}

La Miniera Elto fu abbandonata otto anni fa, quando il filone di minerale e terre rare si esaurì. Il minerale avrebbe dovuto essere portato in orbita superando la velocità di fuga del pianeta, oltre quattordici chilometri al secondo, e la spesa aveva ormai superato il valore del carico. Sono rimasti i serbatoi, i container e le macchine ferme, ma il sistema di controllo degli impianti funziona ancora: con un codice di sei cifre si possono riavviare le pompe e i riscaldatori dei serbatoi. Un riavvio sbagliato potrebbe danneggiarli, e la colonia {{colonia}} vuole che il codice resti protetto, senza rischiare di perderlo.

Gaudenzio Spadavecchia, che ha lavorato a Elto prima della chiusura, porta il caso al consiglio della colonia e alla classe di Smeralda Ricciotti. Propone di dividere il codice con il metodo di Shamir: un polinomio di grado $k-1$ con termine noto uguale al codice, coefficienti scelti a caso e una parte per ciascuno degli $n$ custodi. Qualunque gruppo di $k$ custodi ricostruisce il codice; $k-1$ custodi non imparano nulla. Restano da decidere $n$ e $k$.

## Il campo in cui lavorare {#campo}

Dalila Giacomazzi osserva che il campo $\mathbb F_{17}$ degli esempi in classe è troppo piccolo: il codice ha sei cifre e può valere fino a 999 999. Il campo deve contenere tutti i codici possibili e avere più elementi del numero dei custodi, e il suo modulo deve essere primo, perché l'interpolazione richiede di dividere per le differenze fra le ascisse. Smeralda indica il più piccolo primo maggiore di un milione, 1 000 003. Dalila lo controlla per un'altra strada: un divisore di 1 000 003 dovrebbe essere minore di 1001, la sua radice quadrata approssimata per eccesso, e il calcolatore della scuola prova tutti i primi fino a 997 senza trovarne uno.

Con un campo di 1 000 003 elementi, $k-1$ parti lasciano ogni codice ugualmente probabile, come nella prova vista in classe: indovinare il codice a caso riesce una volta su un milione.

## Due rischi opposti {#rischi}

Il consiglio teme due eventi. Il primo è che al momento del bisogno manchino i custodi necessari, perché qualcuno è di turno lontano, qualcuno è malato, qualcuno ha perso la propria parte. Il secondo è che il codice finisca nelle mani sbagliate: abbastanza parti rubate, copiate o messe insieme da persone d'accordo fra loro. Gaudenzio propone due ipotesi di lavoro: ogni custode è irraggiungibile con probabilità 0,2, e ogni parte può essere compromessa con probabilità 0,05, indipendentemente dalle altre.

Dalila calcola con la distribuzione binomiale. La probabilità di trovare almeno $k$ custodi su $n$ è la somma dei termini $\binom{n}{j}\,0{,}8^j\,0{,}2^{n-j}$ per $j$ da $k$ a $n$; quella che almeno $k$ parti siano compromesse si calcola nello stesso modo con 0,05 al posto di 0,8. Con cinque custodi e soglia 3, per esempio, la prima vale
$$\binom53 0{,}8^3\,0{,}2^2+\binom54 0{,}8^4\,0{,}2+0{,}8^5=0{,}2048+0{,}4096+0{,}32768\approx0{,}942.$$
La tabella riassume le scelte discusse dal consiglio.

| custodi $n$ | soglia $k$ | apertura possibile | codice compromesso |
|---|---|---|---|
| 5 | 2 | 99,3% | 2,3% |
| 5 | 3 | 94,2% | 0,12% |
| 5 | 4 | 73,7% | 0,003% |
| 7 | 3 | 99,5% | 0,38% |
| 7 | 4 | 96,7% | 0,019% |
| 7 | 5 | 85,2% | 0,0006% |

## Leggere la tabella {#lettura}

Con cinque custodi le due colonne si muovono in direzioni opposte: alzare la soglia protegge meglio il codice e rende più probabile restare senza. La soglia 3 su 5 è un compromesso: quasi diciannove volte su venti l'armadio si apre, e il codice viene compromesso circa una volta su novecento.

Smeralda fa notare la riga 4 su 7. Rispetto a 3 su 5 è migliore in entrambe le colonne: l'apertura sale dal 94,2% al 96,7%, il rischio di compromissione scende di circa sei volte. Aumentare insieme i custodi e la soglia migliora entrambe le garanzie, perché la probabilità di un evento che richiede molti casi indipendenti diminuisce rapidamente. Il prezzo è organizzativo: servono sette persone affidabili, e quattro di loro devono riunirsi per ogni apertura.

Remigio Castagnoli avverte che le ipotesi pesano più dei calcoli. Se i custodi lavorassero tutti nella stessa squadra, un'unica uscita lunga li renderebbe irraggiungibili insieme, e l'indipendenza cadrebbe. Lo stesso vale per le parti conservate nello stesso armadio. Il consiglio decide di scegliere i custodi in squadre e moduli diversi.

## Una parte falsa {#falsa}

Rimane un rischio che le probabilità lasciano scoperto. Un custode potrebbe presentare un valore sbagliato, per errore o per inganno. Con esattamente $k$ parti, l'interpolazione produce comunque un polinomio, e quindi un codice, senza alcun segnale. Dalila ricorda la stazione Rava: le parti sono i valori di un polinomio in ascisse diverse, come i simboli di un codice di Reed–Solomon. Se si presentano più parti del necessario, la ridondanza diventa un controllo. Con soglia 4, cioè polinomio di grado 3, e tutte e sette le parti, due parole valide differiscono in almeno $7-4+1=4$ posizioni, e si può correggere una parte falsa e rivelarne fino a tre. Con cinque parti presentate la distanza residua è 2: una parte falsa si rivela, ma per individuarla serve una sesta parte.

Gaudenzio propone una regola: per ogni apertura si riuniscono almeno cinque custodi, si interpolano tutti i gruppi di quattro parti che si possono formare e si controlla che diano lo stesso codice. Un disaccordo segnala una parte falsa, e l'apertura si rinvia.

## La decisione {#decisione}

Il consiglio adotta lo schema con sette custodi e soglia 4, nel campo delle classi modulo 1 000 003, con i custodi scelti in squadre diverse e la regola delle cinque parti per ogni apertura. La parte di ascissa zero, cioè il codice, viene cancellata dal calcolatore che ha generato le parti, e i coefficienti casuali con essa. Smeralda chiede alla classe di scrivere la motivazione in una riga, e Dalila scrive: «Abbiamo scelto i numeri guardando insieme i due rischi, e le persone guardando le ipotesi».

## Che cosa resta {#bilancio}

Dividere un segreto con un polinomio richiede un campo con un modulo primo più grande del segreto e del numero dei custodi. La scelta della soglia bilancia due rischi opposti, la mancanza di custodi e la compromissione delle parti, che si calcolano con la distribuzione binomiale sotto ipotesi di indipendenza da verificare. Aumentare insieme i custodi e la soglia può migliorare entrambe le garanzie. Presentare più parti del minimo trasforma la ridondanza in un controllo contro le parti false, come in un codice correttore.

## Domande di controllo {#controllo}

::: esercizio Soglia 2 su 3 [base]
Con tre custodi, ciascuno irraggiungibile con probabilità 0,2, qual è la probabilità di trovarne almeno due?
>>> soluzione
$3\cdot0{,}8^2\cdot0{,}2+0{,}8^3=0{,}384+0{,}512=0{,}896$, circa l'89,6%.
:::

::: esercizio Il rischio con 4 su 7 [medio]
Verifica il valore 0,019% della tabella sommando i termini con quattro o più parti compromesse su sette, con probabilità 0,05.
>>> soluzione
$\binom74 0{,}05^4 0{,}95^3\approx35\cdot6{,}25\cdot10^{-6}\cdot0{,}857\approx1{,}88\cdot10^{-4}$; i termini con cinque, sei e sette parti aggiungono circa $6\cdot10^{-6}$. Il totale è circa $1{,}94\cdot10^{-4}$, cioè 0,019%.
:::

::: esercizio Un campo troppo piccolo [avanzato]
Perché lo schema non funzionerebbe con il modulo 1 000 000?
>>> soluzione
1 000 000 è composto, e le differenze fra le ascisse, per esempio 2 o 5, sono divisori dello zero privi di inverso: l'interpolazione di Lagrange richiede di dividere per esse. Inoltre la prova di riservatezza usa il fatto che un determinante non nullo ha un inverso, cosa che vale in un campo.
:::
