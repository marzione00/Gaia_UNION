---
id: m11
titolo: Fra i cavi del relitto Arne
sottotitolo: Dialogo davanti allo schema dei cavi di un rimorchiatore precipitato, sulla coincidenza fra i potenziali di una rete e le probabilità di una passeggiata casuale; le stesse equazioni per grandezze diverse, che cosa cambia raddoppiando le conduttanze, i passi contati al posto dei secondi e un tratto di cavo rimasto isolato dopo la rottura dello scafo
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:relitto
concetti: passeggiata casuale e probabilità di arrivo; tempo medio di arresto; potenziali fissati al bordo e resistenza efficace; funzioni armoniche e principio del massimo
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Potenziali fissati al bordo» e «La passeggiata che sceglie un vicino»; lo schema dei cavi del relitto è di fantasia
---
## La scena {#scena}

Il relitto Arne è un rimorchiatore minerario della stessa classe del rimorchiatore Riemann. Nove anni fa, durante la discesa verso la colonia {{colonia}}, un guasto ai motori di frenata lo fece precipitare; l'aria densa del pianeta rallentò la caduta, e lo scafo arrivò al suolo spezzato in due, ancora riconoscibile. Per allontanarlo dal pianeta bisognerebbe superare la velocità di fuga di 8,8 chilometri al secondo, e nessuno ci ha mai provato. Valdemaro Ugolini vi recupera di tanto in tanto componenti elettrici. Oggi ha con sé lo schema di una parte del cablaggio, che ha ridotto a una rete semplice: un morsetto della batteria $A$, la massa $B$ e due giunzioni $X$ e $Y$. I cavi hanno conduttanze di 3 siemens fra $A$ e $X$ e di 1 siemens fra $X$ e $Y$, fra $X$ e $B$, fra $Y$ e $A$ e fra $Y$ e $B$. Con lui ci sono Corradino Scarpellini e Rosalinda Sanfelice.

## Il dialogo {#dialogo}

**Corradino.** Ho fatto il conto con $A$ a un volt e $B$ a zero. Viene $V_X=5/7$ di volt e $V_Y=4/7$. Poi, per esercizio, ho calcolato la probabilità che una passeggiata casuale partita da $X$ arrivi in $A$ prima che in $B$, scegliendo ogni vicino con probabilità proporzionale alla conduttanza del cavo. Viene di nuovo $5/7$. Allora gli elettroni fanno una passeggiata casuale?

**Valdemaro.** Prima guardiamo perché i numeri coincidono. Nel nodo $X$ la legge dei nodi dice $5V_X=3\cdot1+V_Y+0$, perché il peso totale dei cavi di $X$ è 5. La passeggiata da $X$ va in $A$ con probabilità $3/5$, in $Y$ con $1/5$, in $B$ con $1/5$, e condizionando sul primo passo hai scritto $h_X=\frac35+\frac15h_Y$. Se moltiplichi per 5 è la stessa equazione.

**Corradino.** E anche in $Y$ è la stessa: $3V_Y=1+V_X$ da una parte, $h_Y=\frac13+\frac13h_X$ dall'altra.

**Rosalinda.** Le due incognite soddisfano le stesse equazioni con gli stessi valori al bordo, uno in $A$ e zero in $B$. Abbiamo dimostrato che quel sistema ha una sola soluzione. Due grandezze che lo risolvono devono coincidere. È tutto quello che il calcolo dice.

**Corradino.** Quindi la risposta alla mia domanda è no?

**Valdemaro.** La risposta è che le equazioni non lo stabiliscono. Gli elettroni in un metallo si muovono in modo disordinato a grande velocità, e la corrente è una piccola deriva media sovrapposta a quel disordine. Una pedina che salta da un nodo all'altro è un'immagine molto più povera. Le due descrizioni condividono una proprietà, la media dei vicini, e questo basta a farle coincidere nei numeri. Da qui a dire che descrivono lo stesso fenomeno c'è molta strada.

**Rosalinda.** C'è un modo concreto di vedere la differenza. Corradino, raddoppia tutte le conduttanze del cablaggio.

**Corradino.** Le probabilità di passaggio restano uguali, perché ogni conduttanza si divide per il peso totale del nodo, che raddoppia anche lui. Quindi le probabilità di arrivo restano $5/7$ e $4/7$. Anche i potenziali restano uguali, per lo stesso motivo. Ma le correnti raddoppiano. Prima dal morsetto $A$ uscivano $3\cdot\frac27+1\cdot\frac37=\frac97$ di ampere, adesso ne escono $\frac{18}7$.

**Valdemaro.** E la resistenza efficace scende da $7/9$ di ohm a $7/18$. La passeggiata vede soltanto i rapporti fra le conduttanze; il circuito vede anche la loro scala. Due descrizioni dello stesso oggetto reagirebbero allo stesso modo alla stessa modifica.

**Corradino.** C'è un'altra differenza nelle unità. Il potenziale si misura in volt, la probabilità è un numero puro. Quando scrivo che sono uguali, intendo che il potenziale diviso per un volt è uguale alla probabilità.

**Rosalinda.** Esatto. E lo stesso vale per il tempo. Hai calcolato anche il numero medio di passi?

**Corradino.** Sì. Con $t_X=1+\frac15t_Y$ e $t_Y=1+\frac13t_X$ viene $t_X=9/7$ e $t_Y=10/7$. Ma non so come trasformarlo in secondi.

**Rosalinda.** Non puoi, finché il modello non dice quanto dura un passo. Il numero medio di passi è una grandezza della passeggiata, e il circuito in regime stazionario non ha niente che gli corrisponda. Le equazioni dei potenziali non contengono il tempo.

**Valdemaro.** Adesso guardate questo. Lo scafo si è spezzato in due, e un tratto del cablaggio è rimasto nella metà posteriore, con due giunzioni collegate fra loro e nessun cavo verso la batteria o la massa. Che potenziale hanno?

**Corradino.** Qualunque. Se le due giunzioni hanno lo stesso potenziale, le equazioni dei loro nodi sono soddisfatte, perché la differenza lungo il cavo è zero. E niente fissa quel valore.

**Rosalinda.** È il caso escluso dal teorema: una parte della rete che non tocca il bordo. Le equazioni ammettono infinite soluzioni. E la passeggiata?

**Corradino.** Una pedina partita da lì non arriva mai né in $A$ né in $B$. La probabilità di arrivare in $A$ prima che in $B$... non ha nemmeno senso, perché non arriva da nessuna parte. Quella di arrivare in $A$ in qualche momento è zero, e il tempo medio di arresto è infinito.

**Valdemaro.** Ecco un punto in cui le due descrizioni si separano anche nei numeri. Le equazioni armoniche, da sole, lasciano libera una costante; la passeggiata dà probabilità zero di arrivo. Per scegliere la risposta giusta bisogna sapere che cosa si sta modellando. Nel circuito, quel tratto isolato ha il potenziale che gli resta dalle cariche accumulate quando lo scafo si è rotto, e lo misurerei con un voltmetro prima di toccarlo.

**Corradino.** Allora la coincidenza vale soltanto quando ogni parte della rete è collegata al bordo.

**Rosalinda.** È proprio l'ipotesi che usavamo nella dimostrazione, e qui si vede che cosa succede quando manca.

## Che cosa resta {#resta}

Il dialogo separa tre livelli. Il primo è matematico: due grandezze che risolvono lo stesso sistema lineare con gli stessi dati al bordo coincidono, purché il sistema abbia una sola soluzione, e questo accade quando ogni parte della rete è collegata al bordo. Il secondo riguarda le grandezze: un potenziale ha unità di misura e dipende dalla scala delle conduttanze, una probabilità è un numero puro e dipende soltanto dai loro rapporti; il numero medio di passi conta eventi e diventa un tempo soltanto con un'ipotesi sulla durata dei passi. Il terzo riguarda i fenomeni: la coincidenza delle equazioni permette di trasferire metodi e intuizioni da un campo all'altro, e lascia aperta la questione di che cosa accada davvero dentro un filo di rame.

## Per riprendere il dialogo {#esercizi}

::: esercizio Le correnti del cablaggio [base]
Con $V_X=5/7$ V e $V_Y=4/7$ V, calcola le correnti nei cinque cavi e verifica la legge dei nodi in $X$ e in $Y$.
>>> soluzione
Si ha $I_{AX}=3\cdot\frac27=\frac67$ A, $I_{AY}=\frac37$ A, $I_{XY}=\frac17$ A, $I_{XB}=\frac57$ A, $I_{YB}=\frac47$ A. In $X$ entrano $\frac67$ ed escono $\frac17+\frac57=\frac67$; in $Y$ entrano $\frac37+\frac17=\frac47$ ed escono $\frac47$.
:::

::: esercizio Il tempo medio di arresto [medio]
Verifica che $t_X=9/7$ e $t_Y=10/7$ risolvono le equazioni del dialogo, e spiega perché $t_Y$ è maggiore di $t_X$.
>>> soluzione
Si ha $1+\frac15\cdot\frac{10}7=1+\frac27=\frac97$ e $1+\frac13\cdot\frac97=1+\frac37=\frac{10}7$. Da $X$ la pedina si ferma al primo passo con probabilità $4/5$, da $Y$ soltanto con probabilità $2/3$: da $Y$ è più probabile dover fare altri passi.
:::

::: esercizio Una conduttanza cambiata [avanzato]
Porta a 2 siemens la conduttanza del cavo fra $Y$ e $B$, lasciando invariate le altre. Calcola le nuove probabilità di arrivo e la nuova resistenza efficace, e spiega perché le probabilità sono cambiate anche in $X$.
>>> soluzione
Ora $d_Y=4$. Le equazioni sono $5h_X=3+h_Y$ e $4h_Y=1+h_X$. Dalla seconda $h_Y=(1+h_X)/4$; sostituendo, $20h_X=12+1+h_X$, quindi $h_X=13/19$ e $h_Y=8/19$. La corrente da $A$ è $3\cdot\frac6{19}+1\cdot\frac{11}{19}=\frac{29}{19}$ A, e la resistenza efficace vale $19/29$ di ohm, meno di $7/9$. La probabilità in $X$ cambia perché $X$ comunica con $Y$: un vertice armonico dipende da tutta la rete attraverso i vicini.
:::
