---
id: m04
titolo: L'urna dei giorni simili
sottotitolo: La previsione «settanta per cento di pioggia» della stazione meteorologica come estrazione da un'urna di giorni simili: la composizione dell'urna come probabilità, le estrazioni ripetute come giorni successivi, la verifica sulle frequenze e i punti in cui il tempo smette di comportarsi come un'urna
tipo: analogia
livello: base
minuti: 30
luogo: sito:stazione
concetti: probabilità classica; frequenza relativa e legge dei grandi numeri; indipendenza; spazio campionario ed eventi
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Modelli di probabilità», «Condizionamento e indipendenza» e «Probabilità teorica e frequenza osservata»; i dati della stazione sono di fantasia
---
## Una previsione da capire {#previsione}

La Stazione meteorologica Risol lavora da sola, e i tecnici di {{colonia}} la visitano una volta al mese. Al suolo registra in media {{Tc|0}} gradi e {{pBar|2}} bar. Ogni sera, sul suo schermo, compare la previsione per il giorno dopo, e stasera dice: «pioggia, settanta per cento». Ippolito Gualandi, che accompagna il tecnico con Annunziata Varchi, chiede che cosa significhi. Domani pioverà o non pioverà, dice, e il settanta per cento non si vedrà da nessuna parte.

Annunziata risponde con un'immagine.

## L'urna {#urna}

La stazione conserva le registrazioni di molti anni. Fra tutti i giorni passati, sceglie quelli che assomigliavano a oggi: stessa stagione, pressione in calo simile, vento dalla stessa direzione, umidità vicina. Immaginiamo di mettere in un'urna una pallina per ciascuno di quei giorni, rossa se il giorno dopo era piovuto, bianca se no. Se nell'urna ci sono 70 palline rosse e 30 bianche, la previsione dice che domani è come estrarre una pallina a caso da quell'urna.

L'analogia traduce ogni parte della previsione. La composizione dell'urna è la probabilità: 70 palline rosse su 100 corrispondono a una probabilità di 0,7. L'estrazione è il giorno di domani, uno solo, che darà un solo colore. Il settanta per cento descrive l'urna, e nessuna singola estrazione lo mostra: domani pioverà oppure no, come una pallina è rossa oppure bianca.

Ippolito chiede allora come si possa controllare una previsione, se il giorno dopo la smentisce sempre a metà. Annunziata risponde che il controllo riguarda l'urna, mai la singola pallina.

## Il controllo sulle frequenze {#frequenze}

Il tecnico apre l'archivio delle previsioni. Negli ultimi tre anni la stazione ha previsto «settanta per cento» in 50 serate, e il giorno dopo è piovuto 33 volte: una frequenza di $33/50=66\%$. Ha previsto «venti per cento» in 40 serate, ed è piovuto 9 volte, il 22,5%. Le frequenze osservate sono vicine alle probabilità annunciate, e i meteorologi dicono che la previsione è ben calibrata.

Il controllo segue la stessa logica delle estrazioni ripetute. Estraendo molte volte una pallina da un'urna con 70 palline rosse su 100, rimettendola dentro ogni volta, la frazione di palline rosse si avvicina a 0,7 quando le estrazioni crescono: è la legge dei grandi numeri. Su 50 serate ci si aspetta una frequenza vicina al 70%, con scarti di qualche punto: 66% è un risultato normale, mentre 40% segnalerebbe un'urna sbagliata, cioè un metodo di previsione da correggere.

Annunziata aggiunge che una previsione «settanta per cento» seguita da un giorno asciutto è perfettamente coerente: deve succedere circa tre volte su dieci. Una stazione che azzeccasse sempre le previsioni del settanta per cento sarebbe mal calibrata, perché annuncerebbe probabilità troppo basse.

## Due giorni di fila {#due}

Ippolito vuole sapere la probabilità di due giorni di pioggia di fila, se entrambi hanno una previsione del settanta per cento. Con l'urna, sarebbe come estrarre due volte rimettendo la pallina: $0{,}7\cdot0{,}7=0{,}49$. Il tecnico scuote la testa. I giorni di pioggia tendono a seguirsi, perché una perturbazione dura spesso più di un giorno, e i due giorni non sono indipendenti come due estrazioni. Nell'archivio, dopo un giorno di pioggia previsto al settanta per cento, il giorno successivo, con la stessa previsione, è stato piovoso più spesso di sette volte su dieci.

L'analogia mostra qui il suo primo limite: le estrazioni da un'urna con reinserimento sono indipendenti, i giorni del tempo meteorologico no. Per calcolare la probabilità di due giorni di pioggia serve la probabilità condizionata del secondo giorno, sapendo che il primo è stato piovoso, che l'archivio permette di stimare.

## Dove l'urna non basta {#limiti}

Annunziata chiede alla classe di elencare gli altri limiti. La composizione di un'urna è nota con esattezza, mentre quella dell'urna dei giorni simili è stimata, e dipende da quali giorni si considerano simili: un criterio più stretto dà un'urna più piccola e una stima più incerta, uno più largo mescola giorni diversi. Il tempo, inoltre, cambia nel corso degli anni, e un archivio antico potrebbe descrivere un clima diverso da quello attuale. Infine nessun giorno si ripete davvero: l'urna raccoglie giorni somiglianti, mai identici, e la previsione esatta del giorno singolo resta fuori dalla portata del modello.

Il tecnico aggiunge che le previsioni moderne vanno oltre la ricerca di giorni simili nell'archivio, e calcolano l'evoluzione dell'atmosfera con le leggi della fisica, molte volte con condizioni iniziali leggermente diverse, e contano in quante simulazioni piove. L'urna, in quel caso, è fatta di futuri simulati invece che di giorni passati, e il significato del settanta per cento resta lo stesso.

## L'urna e l'allarme comune {#allarme}

Al ritorno il tecnico incontra Oseme, che il villaggio ha incaricato di seguire il sistema d'allarme comune per le tempeste. L'allarme scatta quando la previsione di tempesta supera il trenta per cento, e Oseme vuole sapere quante volte il villaggio deve aspettarsi un allarme a vuoto. Annunziata risponde con l'urna: se in una stagione l'allarme scatta in venti serate con previsioni intorno al trenta per cento, la tempesta arriva in media in circa sei di quelle serate, e nelle altre quattordici il mare resta calmo. Gli allarmi a vuoto sono il prezzo di una soglia bassa, scelta perché una tempesta senza allarme costa molto più di una notte di preparativi inutili. Alzare la soglia ridurrebbe gli allarmi a vuoto e aumenterebbe le tempeste non segnalate. La scelta della soglia è una decisione sul valore dei due errori, e la probabilità serve a dire quanti errori di ciascun tipo aspettarsi.

## Che cosa resta {#bilancio}

Una probabilità descrive un'urna, cioè un insieme di casi simili, e il singolo caso ha un solo esito. Una previsione probabilistica si controlla sulle frequenze di molte previsioni dello stesso valore, e una buona calibrazione richiede che i giorni asciutti dopo una previsione del settanta per cento capitino circa tre volte su dieci. L'analogia con l'urna funziona finché i casi sono indipendenti e la composizione dell'urna è nota; il tempo meteorologico ha memoria, e l'urna dei giorni simili si stima con un'incertezza. Prima di ripartire, il tecnico guarda di nuovo lo schermo: la previsione per domani è salita al settantacinque per cento.

## Domande di controllo {#controllo}

::: esercizio Una calibrazione [base]
In 80 serate con previsione «quaranta per cento» è piovuto il giorno dopo 30 volte. La previsione sembra ben calibrata?
>>> soluzione
La frequenza è $30/80=37{,}5\%$, vicina al 40%: la calibrazione è buona.
:::

::: esercizio Due estrazioni [base]
Da un'urna con 3 palline rosse e 7 bianche si estraggono due palline rimettendo ogni volta la pallina estratta. Qual è la probabilità di due bianche? E di almeno una rossa?
>>> soluzione
Due bianche: $0{,}7\cdot0{,}7=0{,}49$. Almeno una rossa: $1-0{,}49=0{,}51$.
:::

::: esercizio Un giorno asciutto [base]
Con una previsione di pioggia del settanta per cento, qual è la probabilità di un giorno asciutto? Su 30 serate con quella previsione, quanti giorni asciutti ci si aspetta?
>>> soluzione
$1-0{,}7=0{,}3$; su 30 serate circa $30\cdot0{,}3=9$ giorni asciutti.
:::
