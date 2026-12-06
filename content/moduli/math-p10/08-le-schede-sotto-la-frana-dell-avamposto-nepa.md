---
id: m08
titolo: Le schede sotto la frana dell'avamposto Nepa
sottotitolo: Sei errori trovati nelle schede di esercizi di un avamposto abbandonato, ciascuno con la correzione; una resistenza calcolata lungo un solo percorso, una probabilità di arrivo confusa con quella del primo passo, un pedice cambiato per far tornare gli atomi, una carica dimenticata, un reagente limitante ignorato e una condizione di indifferenza imposta a tutte le mosse
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: potenziali fissati al bordo e resistenza efficace; passeggiata casuale e probabilità di arrivo; matrice di composizione e bilanciamento; bilancio della carica; avanzamento di reazione e reagente limitante; indifferenza sul supporto e dominanza
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Potenziali fissati al bordo», «La passeggiata che sceglie un vicino», «Le colonne sono specie, le righe sono elementi» e «Il simplesso e i due problemi lineari»; le schede dell'avamposto sono di fantasia
---
## Una cartella fra gli strumenti {#cartella}

L'avamposto Nepa fu lasciato undici anni fa, dopo una stagione di piogge eccezionali durante la quale una frana seppellì la strada d'accesso e i moduli più bassi. Nei moduli rimasti in piedi gli strumenti sono ancora sui banchi, sotto uno strato di polvere portata dal vento della brughiera. Rosalinda Sanfelice vi ha accompagnato la classe della colonia {{colonia}} per recuperare una cartella che i tecnici usavano per addestrare i nuovi arrivati: schede di esercizi su circuiti, reazioni e strategie, con le soluzioni scritte a mano. Molte soluzioni sono corrette; alcune contengono errori che si ripetono, ancora oggi, in quasi ogni classe. La lezione consiste nel trovarli, capire da dove nascono e correggerli.

## Primo errore: un solo percorso {#percorso}

La prima scheda chiede la resistenza fra due quadri collegati da due cavi indipendenti, uno da 2 ohm e uno da 3 ohm. La soluzione scritta è 2 ohm, «perché la corrente sceglie il percorso più facile». L'errore nasce da un'immagine sbagliata della corrente, pensata come un viaggiatore che sceglie una strada. In realtà la corrente si divide fra tutti i percorsi disponibili, in proporzione alle loro conduttanze. Con un volt applicato, il primo cavo porta mezzo ampere e il secondo un terzo di ampere, per un totale di 5/6 di ampere; la resistenza efficace è $6/5=1{,}2$ ohm, minore di entrambe. In una rete con collegamenti trasversali il calcolo va fatto con i potenziali dei nodi, e la resistenza efficace è sempre minore o uguale a quella di qualunque singolo percorso.

## Secondo errore: il primo passo {#primopasso}

La seconda scheda riguarda una passeggiata casuale su quattro vertici. Il vertice $X$ è collegato ad $A$, a $B$ e a $Y$; il vertice $Y$ è collegato a $X$ e ad $A$; tutti gli archi hanno lo stesso peso. Si chiede la probabilità di raggiungere $A$ prima di $B$ partendo da $X$, e la soluzione scritta è $1/3$, «perché da $X$ uno dei tre vicini è $A$». È la probabilità di raggiungere $A$ al primo passo. Ma la passeggiata può andare in $Y$ e da lì raggiungere $A$ più tardi.

La correzione condiziona sul primo passo e scrive un'equazione per ogni vertice interno: $h_X=\frac13\cdot1+\frac13\cdot0+\frac13h_Y$ e $h_Y=\frac12h_X+\frac12\cdot1$. Sostituendo la seconda nella prima si ottiene $h_X=\frac13+\frac16h_X+\frac16$, quindi $h_X=3/5$ e $h_Y=4/5$. La probabilità corretta è quasi il doppio di quella scritta. Corradino Scarpellini osserva che $Y$ funziona come una seconda porta verso $A$, che il primo passo ignora del tutto.

## Terzo errore: il pedice cambiato {#pedice}

Una scheda di chimica chiede di bilanciare la formazione dell'acqua dall'idrogeno e dall'ossigeno. La soluzione scritta è $\mathrm H_2+\mathrm O_2\to\mathrm H_2\mathrm O_2$, con un commento soddisfatto: due atomi di idrogeno e due di ossigeno da ogni parte. Gli atomi tornano davvero, ma la specie prodotta è diventata il perossido di idrogeno, un'altra sostanza. Cambiare un pedice significa cambiare una colonna della matrice di composizione, cioè la specie. I coefficienti, invece, moltiplicano molecole intere e possono essere scelti liberamente. Con le specie $\mathrm H_2$, $\mathrm O_2$, $\mathrm H_2\mathrm O$ il nucleo della matrice di composizione è generato da $(-2,-1,2)$, e la reazione corretta è $2\,\mathrm H_2+\mathrm O_2\to2\,\mathrm H_2\mathrm O$.

## Quarto errore: la carica dimenticata {#carica}

Un'altra scheda descrive un filo di rame immerso in una soluzione di ioni argento, su cui si deposita argento metallico mentre il rame passa in soluzione come ione $\mathrm{Cu^{2+}}$. La soluzione scritta è $\mathrm{Cu}+\mathrm{Ag^+}\to\mathrm{Cu^{2+}}+\mathrm{Ag}$. Gli atomi tornano, uno di rame e uno di argento per parte. La carica invece cresce da $+1$ a $+2$. Una matrice con le sole righe del rame e dell'argento ammette questo vettore; aggiungendo la riga dei numeri di carica, $(0,1,2,0)$, il nucleo lo esclude. Con $\nu=(-1,-b,1,d)$ la riga dell'argento dà $d=b$ e quella della carica $-b+2=0$, quindi $b=2$:
$$\mathrm{Cu}+2\,\mathrm{Ag^+}\longrightarrow\mathrm{Cu^{2+}}+2\,\mathrm{Ag}.$$
Ogni atomo di rame cede due elettroni, e servono due ioni argento per riceverli.

## Quinto errore: il reagente limitante {#limitante}

La scheda successiva mescola 2 mol di idrogeno e 2 mol di ossigeno e chiede quanta acqua si possa formare. La risposta scritta è 4 mol, «perché i reagenti sono 4 mol in tutto». L'errore somma moli di specie diverse come se fossero intercambiabili. Con la reazione $2\,\mathrm H_2+\mathrm O_2\to2\,\mathrm H_2\mathrm O$ e un avanzamento $\xi$, restano $2-2\xi$ mol di idrogeno e $2-\xi$ mol di ossigeno, e si formano $2\xi$ mol di acqua. Le quantità devono restare maggiori o uguali a zero, quindi $\xi\le1$ mol; l'idrogeno è il reagente limitante, si formano al massimo 2 mol di acqua e resta 1 mol di ossigeno.

Rosalinda aggiunge una seconda correzione, più sottile. Anche la risposta di 2 mol è un massimo stechiometrico: dice quanta acqua gli atomi permettono di formare, e lascia aperta la questione di quanta se ne formi davvero. Una miscela di idrogeno e ossigeno può restare inerte a lungo, finché una scintilla non avvia la reazione; la stechiometria fissa il limite, e la chimica della reazione decide se e come raggiungerlo.

## Sesto errore: tutte le mosse indifferenti {#indifferenza}

L'ultima scheda riguarda un gioco a somma zero inventato dai tecnici per le serate dell'avamposto. Il primo giocatore ha tre mosse, il secondo tre, e la matrice dei guadagni del primo ha righe $(3,0,2)$, $(0,3,2)$, $(1,1,0)$. La soluzione scritta cerca la strategia del secondo giocatore imponendo che le tre righe rendano lo stesso valore: dalle prime due righe risulta $q_1=q_2$, dalla terza $v=2q_1$, dalla prima $3q_1+2q_3=2q_1$. Ne segue $q_3=-q_1/2$, e con la somma uguale a uno si trova $q=(2/3,2/3,-1/3)$, con valore $4/3$. Il tecnico ha scritto il risultato senza accorgersi che una probabilità negativa non ha senso.

L'errore sta nell'aver imposto l'indifferenza a tutte le mosse, mentre la condizione vale soltanto per le mosse usate con probabilità positiva. La terza riga, $(1,1,0)$, è dominata dalla miscela a metà delle prime due, che rende $(1{,}5;\,1{,}5;\,2)$, strettamente di più in ogni colonna: il primo giocatore non la userà mai. Ridotto alle prime due righe, il gioco si risolve con $p=(1/2,1/2,0)$, che rende 1,5 contro le prime due colonne e 2 contro la terza; il secondo giocatore risponde con $q=(1/2,1/2,0)$, che concede 1,5 alle prime due righe e 1 alla terza. Il valore è $3/2$. Corradino nota che i due certificati si controllano in poche righe, e che un controllo dei segni sarebbe bastato a scoprire l'errore della scheda.

## Che cosa hanno in comune {#comune}

Rosalinda chiede alla classe di trovare un filo che leghi i sei errori. La risposta che emerge è che ciascuno ha sostituito una condizione con un'altra più comoda: un percorso al posto della rete, un passo al posto della passeggiata intera, una specie al posto di un'altra, gli atomi al posto degli atomi e della carica, la somma delle moli al posto dei vincoli di non negatività, l'indifferenza su tutte le mosse al posto di quella sul supporto. In quasi tutti i casi un controllo semplice avrebbe rivelato il problema: una resistenza uguale a quella di un percorso pur in presenza di altri cavi, una formula diversa da quella della specie, una carica che cambia, una quantità negativa, una probabilità negativa. Per la passeggiata il controllo è un altro: appena esiste un secondo cammino verso $A$, la probabilità di arrivo deve superare quella del primo passo.

## Per esercitarsi a trovare errori {#esercizi}

::: esercizio Un potenziale impossibile [base]
In una rete con il bordo a 1 V e a 0 V, una scheda riporta per un vertice interno il potenziale di 1,2 V. Senza rifare i conti, spiega perché è certamente sbagliato.
>>> soluzione
Per il principio del massimo ogni potenziale interno è compreso fra il minimo e il massimo dei valori di bordo, cioè fra 0 e 1 V. Un valore di 1,2 V è quindi impossibile, qualunque siano le conduttanze.
:::

::: esercizio L'ossido di alluminio [base]
Una scheda bilancia $\mathrm{Al}+\mathrm O_2\to\mathrm{AlO_2}$. Spiega l'errore e scrivi la reazione corretta che forma $\mathrm{Al_2O_3}$.
>>> soluzione
La scheda ha cambiato la formula del prodotto per far tornare gli atomi. Con le specie corrette, $\nu=(-a,-b,c)$, l'alluminio dà $a=2c$ e l'ossigeno $2b=3c$. Con $c=2$ si ottiene $a=4$, $b=3$: $4\,\mathrm{Al}+3\,\mathrm O_2\to2\,\mathrm{Al_2O_3}$.
:::

::: esercizio Un'altra probabilità negativa [medio]
Per la matrice con righe $(4,0,3)$, $(0,4,3)$, $(1,1,0)$ mostra che l'indifferenza su tutte e tre le righe produce una probabilità negativa, poi trova il valore corretto.
>>> soluzione
Le prime due righe danno $q_1=q_2=a$, la terza $v=2a$, la prima $4a+3q_3=2a$, cioè $q_3=-2a/3$; con la somma uguale a uno, $a=3/4$ e $q_3=-1/2$. La terza riga è dominata dalla miscela a metà delle prime due, che rende $(2,2,3)$. Con $p=(1/2,1/2,0)$ il primo ottiene almeno 2; con $q=(1/2,1/2,0)$ il secondo concede al massimo 2. Il valore è 2.
:::
