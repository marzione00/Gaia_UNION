---
id: m08
titolo: La corrente che si consuma
sottotitolo: Errore discusso nella cabina di un lander caduto, dove una fila di lampade d'emergenza alimentate da una batteria viene provata con un amperometro, sull'idea diffusa che le lampadine consumino la corrente, sulla differenza fra corrente ed energia e sulla batteria che fornisce una tensione quasi fissa
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: corrente elettrica e densità di corrente; leggi di Kirchhoff; resistori in serie e in parallelo; potenza ed effetto Joule; forza elettromotrice e resistenza interna
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Resistori in serie e in parallelo», «Le leggi di Kirchhoff» e «Potenza ed effetto Joule»
---
## Le lampade del lander {#lampade}

Il relitto Marra è un lander da trasporto che si schiantò durante un atterraggio notturno, ai primi tempi di {{colonia}}, e giace da allora inclinato su un fianco a nord delle piattaforme. La sua cabina è stata svuotata da tempo, ma il circuito d'emergenza è intatto: tre lampade identiche collegate in serie lungo il corridoio, alimentate da una batteria da 24 V. Ingvild Haugen deve recuperarne i componenti per le tute, e Pietro Sartori, che la accompagna, è sicuro di sapere perché la terza lampada della fila, la più lontana dalla batteria, è anche la più fioca: la corrente, dice, si consuma un poco in ogni lampada, e all'ultima ne arriva meno.

Ingvild gli passa un amperometro e gli chiede di verificarlo.

## La misura {#misura}

Pietro inserisce l'amperometro in serie nel filo che va dalla batteria alla prima lampada e legge 0,40 A. Poi lo sposta fra la prima e la seconda lampada: 0,40 A. Fra la seconda e la terza: 0,40 A. Infine nel filo di ritorno alla batteria, dopo la terza lampada: ancora 0,40 A. La corrente è la stessa in ogni punto del circuito. E guardando meglio, Pietro si accorge che la terza lampada è fioca per un altro motivo: il suo vetro è annerito da un deposito di tungsteno evaporato dal filamento in anni di funzionamento.

## Perché la corrente non si consuma {#perche}

La corrente è un flusso di carica, e la carica si conserva. In un circuito in regime stazionario la carica che entra in una lampada in un secondo ne esce nello stesso secondo, perché dentro la lampada non si accumula. È la legge dei nodi di Kirchhoff applicata a ogni punto di un filo senza diramazioni. Se la corrente diminuisse lungo il circuito, la carica si accumulerebbe da qualche parte, e il campo prodotto da quell'accumulo fermerebbe in pochissimo tempo la corrente stessa.

Quello che le lampade consumano è l'energia. Ogni coulomb che attraversa la batteria riceve 24 joule, e li cede lungo il percorso: otto joule in ogni lampada, se le lampade sono identiche. Le cariche escono dalla prima lampada in numero uguale a quelle entrate, ma con un'energia potenziale minore: il potenziale, a valle di ogni lampada, è più basso di otto volt. Con un voltmetro Pietro lo verifica: 8 V ai capi di ciascuna lampada, 24 V ai capi della serie.

La potenza di ogni lampada è $8 \cdot 0{,}40 = 3{,}2$ W, quella fornita dalla batteria $24 \cdot 0{,}40 = 9{,}6$ W. I conti dell'energia tornano, e la corrente resta quella che era.

## Che cosa fornisce la batteria {#batteria}

Un secondo equivoco accompagna spesso il primo: l'idea che una batteria fornisca sempre la stessa corrente, che poi le lampade si spartiscono. Ingvild lo mette alla prova staccando la terza lampada e chiudendo il circuito con le prime due soltanto. La corrente sale a circa 0,55 A, poco meno dei 0,60 A che si avrebbero se la resistenza dei filamenti restasse costante, e le due lampade brillano più di prima. Aggiungendo invece una quarta lampada in serie, la corrente scende a circa 0,32 A, e tutte si affievoliscono.

La batteria fornisce, a meno della sua piccola resistenza interna, una tensione quasi fissa, la sua forza elettromotrice. La corrente dipende dalla resistenza del circuito: $I = \mathcal{E}/(R + r)$. Più lampade in serie significano più resistenza e meno corrente; più lampade in parallelo, ciascuna collegata direttamente ai capi della batteria, significano meno resistenza complessiva e più corrente. In parallelo ogni lampada riceve tutti i 24 V e brilla quanto brillerebbe da sola, mentre la batteria eroga la somma delle correnti e si scarica prima.

## Il primo istante {#istante}

Pietro chiede come facciano tutte le cariche del circuito a mettersi d'accordo sulla stessa corrente, appena l'interruttore si chiude. Ingvild gli spiega che nel primo istante il circuito non è ancora in regime stazionario. Quando l'interruttore si chiude, il campo della batteria si propaga lungo i fili quasi alla velocità della luce, e nei primi miliardesimi di secondo le correnti nei vari tratti possono essere diverse. Dove la corrente che arriva supera quella che riparte, si accumula sulla superficie dei fili una piccolissima carica, che modifica il campo nel tratto vicino: lo rafforza dove la corrente è troppo debole e lo indebolisce dove è troppo forte. In un tempo brevissimo le cariche superficiali si sistemano in modo che la corrente sia la stessa ovunque, e da quel momento il circuito è stazionario. Su un pianeta o sull'altro, nel relitto come nel borgo, il risultato è lo stesso: la legge dei nodi è il punto d'arrivo di quell'assestamento.

::: esercizio La quarta lampada [base]
Se la batteria eroga 0,40 A attraverso tre lampade in serie, quale corrente attraversa la seconda lampada, e quale la batteria stessa?
>>> soluzione
La stessa, 0,40 A: in un circuito in serie in regime stazionario la corrente è uguale in ogni punto, batteria compresa.
:::

## Da dove viene l'errore {#origine}

L'idea della corrente che si consuma viene dal linguaggio di tutti i giorni, in cui si dice che un apparecchio consuma elettricità, e dall'immagine di qualcosa che scorre e si esaurisce strada facendo, come la benzina di un serbatoio. Quello che si paga nella bolletta, o si esaurisce in una batteria, è l'energia, misurata in kilowattora. La carica in moto è sempre la stessa: gli elettroni che attraversano le lampade sono quelli che erano già nei fili e nelle lampade stesse, e tornano alla batteria dopo aver ceduto energia, pronti a riceverne di nuova.

## Riassunto {#riassunto}

In un circuito senza diramazioni la corrente è la stessa in ogni punto: la carica si conserva e non si accumula. Le lampade consumano energia, che le cariche hanno ricevuto dal generatore; a valle di ogni lampada il potenziale è più basso. Una batteria fornisce una tensione quasi fissa, e la corrente dipende dalla resistenza del circuito: aggiungere lampade in serie la riduce, aggiungerle in parallelo la aumenta.

## Domande di controllo {#controllo}

::: esercizio Quattro lampade [base]
Con quattro lampade identiche in serie alla batteria da 24 V, quale tensione c'è ai capi di ciascuna, e quale potenza dissipa ciascuna se la corrente è 0,30 A?
>>> soluzione
6 V ciascuna; $P = 6 \cdot 0{,}30 = 1{,}8$ W.
:::

::: esercizio Due lampade in parallelo [base]
Due lampade da 24 V e 0,40 A ciascuna sono collegate in parallelo alla batteria. Quale corrente eroga la batteria?
>>> soluzione
Ogni lampada riceve 24 V e porta 0,40 A: la batteria eroga 0,80 A.
:::

::: esercizio La lampada bruciata [medio]
In una serie di tre lampade una si brucia. Che cosa succede alle altre? E se le tre fossero in parallelo?
>>> soluzione
In serie il circuito si interrompe e si spengono tutte. In parallelo le altre due restano accese con la stessa luminosità, perché ciascuna resta collegata ai capi della batteria.
:::
