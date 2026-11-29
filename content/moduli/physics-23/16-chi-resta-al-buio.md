---
id: m16
titolo: Chi resta al buio
sottotitolo: Società, nella sala di controllo del reattore fra i camini di roccia, dove il consiglio della colonia deve decidere in quale ordine staccare i carichi quando nelle lunghe notti d'inverno l'energia non basta per tutti, fra il bilancio delle potenze, i limiti dei cavi, la sopravvivenza, il cibo, il lavoro e l'equità fra le famiglie
tipo: societa
livello: applica
minuti: 35
luogo: raro:camini
concetti: potenza ed effetto Joule; leggi di Kirchhoff; resistori in serie e in parallelo; forza elettromotrice e resistenza interna
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Le leggi di Kirchhoff» e «Potenza ed effetto Joule»; la riunione del consiglio è di fantasia
c-nt: dayH/2
c-nb: 11*dayH/2
---
## La riunione al reattore {#riunione}

Il reattore di {{colonia}} sta fra i camini di roccia di Rinsil, a qualche chilometro dal borgo, dentro una fossa scavata nella regolite che ne assorbe le radiazioni. I suoi grandi radiatori, distesi sulla roccia, smaltiscono nell'aria sottile il calore che le turbine non trasformano in elettricità. Accanto c'è una piccola sala di controllo, e lì il consiglio della colonia si riunisce all'inizio di ogni inverno del pianeta, quando le notti si allungano.

Aigerim Nurlanova apre la riunione con un problema di aritmetica. Il reattore fornisce giorno e notte 40 kW. Di giorno i campi solari ne aggiungono fino a 75. Di notte, che d'inverno dura fino a una quindicina di ore, i campi solari tacciono, e le batterie del borgo, con 300 kWh utilizzabili, possono aggiungere in media una ventina di kilowatt per tutta la notte. In tutto circa 60 kW. Se nella notte si accendesse tutto, i carichi del borgo chiederebbero 103 kW.

## Il bilancio delle potenze {#bilancio-potenze}

Tutti i carichi del borgo sono collegati in parallelo alla stessa rete, e ciascuno assorbe la sua corrente. Per la legge dei nodi la corrente che il nodo principale deve fornire è la somma delle correnti dei rami, e la potenza totale è la somma delle potenze: accendere un carico in più significa sempre chiedere di più al generatore. Aigerim proietta l'elenco:

| Carico | Potenza (kW) |
|---|---|
| Ricambio e depurazione dell'aria | 18 |
| Riscaldamento dei moduli | 12 |
| Lampade delle serre | 25 |
| Impianto della regolite | 30 |
| Case, luci e apparecchi | 8 |
| Officine | 10 |

C'è anche un limite che non dipende dall'energia. La linea principale dal reattore lavora a 400 V e può portare al più 160 A senza surriscaldarsi; con 60 kW ne porta circa 150. Anche se l'energia ci fosse, la rete non potrebbe trasportarne molta di più senza che l'effetto Joule nei cavi diventasse pericoloso, e gli interruttori di protezione della linea scatterebbero.

## Le posizioni {#posizioni}

Sulle prime due voci nessuno discute: il ricambio dell'aria e il riscaldamento dei moduli abitativi sono la vita stessa del borgo, e vengono per primi, con 30 kW. Ingvild Haugen chiede che insieme a essi resti sempre acceso il circuito delle tute e dell'infermeria, piccolo ma vitale, e il consiglio lo aggiunge alla prima fascia.

Il rappresentante dei coltivatori difende le serre. Le piante sono il cibo della colonia, e un'interruzione lunga delle lampade rallenta i raccolti. Ignacio Valdivia osserva però che le piante hanno bisogno anche di buio, e che il giorno del pianeta dura più di ventinove ore: le lampade si possono concentrare nelle ore di luce, quando i campi solari producono più di quanto il borgo consumi, lasciando alle serre una notte naturale. Il problema delle serre diventa un problema di orari.

L'impianto della regolite estrae ossigeno e metalli, ed è il carico più grande. La direttrice dell'impianto spiega che può lavorare a intermittenza, ma che ogni arresto e riavvio dei forni costa tempo ed energia. Propone che l'impianto lavori soltanto di giorno, a piena potenza, e si fermi ogni notte.

Restano le case e le officine. Il rappresentante degli abitanti chiede che il taglio, quando serve, colpisca tutte le famiglie allo stesso modo, e che nessun modulo resti al buio mentre un altro ha tutte le luci accese. Le officine chiedono di poter lavorare di notte per le riparazioni urgenti.

## Il piano {#piano}

Dopo due ore il consiglio approva un piano a fasce, che il sistema di controllo applica da solo quando la potenza disponibile cala.

La prima fascia, che resta sempre alimentata, comprende l'aria, il riscaldamento, l'infermeria e le tute: circa 32 kW. La seconda comprende le case, con un limite di potenza uguale per ogni modulo, e le comunicazioni: altri 9 kW. La terza comprende le officine, che di notte possono usare fino a 10 kW soltanto per le riparazioni dichiarate urgenti. Le lampade delle serre e l'impianto della regolite lavorano soltanto quando i campi solari producono. Nella notte d'inverno il borgo chiede così circa 51 kW, entro i 60 disponibili, con un margine per le emergenze e per una notte più fredda del previsto.

Il piano viene pubblicato per esteso sugli schermi di tutti i moduli, con lo stato delle batterie aggiornato di ora in ora, e ogni distacco viene registrato con il suo motivo. Il consiglio lo rivedrà alla fine dell'inverno.

## Il distacco automatico {#automatico}

Il piano deve funzionare anche quando nessuno è al nodo di comando. Ogni gruppo di carichi è collegato alla rete attraverso un interruttore comandato a distanza, e il sistema di controllo sorveglia due numeri: la potenza che il borgo sta assorbendo e la tensione della rete principale. Se la potenza richiesta supera quella disponibile, le batterie devono fornire la differenza con una corrente maggiore, e per la loro resistenza interna la tensione della rete cala. Quando la tensione scende sotto una prima soglia, il sistema stacca la terza fascia; se continua a scendere, la seconda. Il distacco della prima fascia resta riservato a un operatore, che deve deciderlo di persona.

Aigerim ricorda al consiglio la lezione dell'avamposto Nemo. Una tensione bassa può voler dire che l'energia sta finendo, oppure soltanto che le batterie sono fredde e la loro resistenza interna è cresciuta. Il sistema di controllo del borgo distingue i due casi confrontando la tensione con la corrente erogata, e prima di staccare un carico prova a riscaldare le batterie.

::: esercizio La caduta di tensione [medio]
Il gruppo di batterie del borgo ha una resistenza interna complessiva di 0,02 Ω e lavora intorno ai 400 V. Di quanto cala la tensione della rete quando le batterie passano da 50 A a 150 A?
>>> soluzione
La caduta interna cresce di $0{,}02 \cdot 100 = 2$ V: la tensione della rete cala di circa due volt, un segnale piccolo ma misurabile.
:::

## Che cosa resta {#bilancio}

In una rete in parallelo le potenze dei carichi si sommano, e la somma non può superare la potenza dei generatori né la corrente che i cavi reggono senza scaldarsi troppo. Quando la potenza è insufficiente, decidere che cosa staccare richiede criteri: la sopravvivenza prima di tutto, poi la possibilità di spostare nel tempo i carichi che lo permettono, poi l'equità fra chi resta con meno. La fisica dice quanto si può accendere; la scelta di che cosa accendere, e la trasparenza con cui la si comunica, è una decisione della comunità.

## Domande di controllo {#controllo}

::: esercizio La corrente della prima fascia [base]
Quale corrente chiede alla linea a 400 V la prima fascia, con 32 kW?
>>> soluzione
$I = 32\,000/400 = 80$ A.
:::

::: esercizio Le batterie [medio]
Se la notte dura {{nt|1}} ore e il borgo chiede 51 kW, quanta energia deve venire dalle batterie, con il reattore a 40 kW?
>>> soluzione
Le batterie devono fornire 11 kW per tutta la notte: circa {{nb|0}} kWh, entro i 300 kWh disponibili.
:::

::: esercizio Il limite della linea [medio]
La linea da 400 V regge 160 A. Quale potenza massima può portare, e perché il consiglio non può aggirare il limite accendendo più carichi?
>>> soluzione
$P = 400 \cdot 160 = 64$ kW. Accendere più carichi in parallelo aumenta la corrente totale nella linea oltre il limite, e gli interruttori la staccano per evitare che i cavi si surriscaldino.
:::
