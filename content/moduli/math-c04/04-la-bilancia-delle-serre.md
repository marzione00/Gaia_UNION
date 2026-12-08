---
id: m04
titolo: La bilancia delle serre
sottotitolo: Una bilancia a due piatti nelle Domus vitreae Solora come immagine dell'equazione, per capire perché aggiungere o togliere la stessa quantità conserva le soluzioni, perché moltiplicare per zero cancella l'informazione e dove l'analogia smette di funzionare
tipo: analogia
livello: base
minuti: 25
luogo: sito:serre
concetti: uguaglianza, identità ed equazione; trasformazioni equivalenti; equazioni lineari; insieme soluzione
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Uguaglianza, identità e insieme soluzione» e «Trasformazioni equivalenti»
c-fl: flux
---
## La bilancia di Romolo {#bilancia}

Nelle Domus vitreae Solora tre coltivatori producono cibo per {{colonia}}. La stella dà alle serre un flusso di energia pari a {{fl|2}} volte quello che la Terra riceve dal Sole, e i pannelli filtranti ne lasciano passare soltanto una parte; un anno del pianeta dura 258 giorni terrestri, e le serre seguono stagioni proprie. Romolo Bevilacqua, il coltivatore più anziano, pesa ancora le sementi con una bilancia a due piatti, perché funziona senza corrente e senza taratura elettronica.

Ortensia Balestrieri porta la classe nelle serre per una lezione sulle equazioni, e chiede a Romolo di preparare un esperimento. Su un piatto Romolo mette tre sacchetti di semi identici, di massa incognita, e un peso da 20 grammi; sull'altro un peso da 50 grammi e un sacchetto uguale agli altri. La bilancia è in equilibrio. Livia Righini scrive alla lavagna portatile la situazione: indicando con $x$ la massa di un sacchetto in grammi,
$$3x+20=x+50.$$

## Le mosse che conservano l'equilibrio {#mosse}

Romolo toglie un sacchetto da ciascun piatto. La bilancia resta in equilibrio, perché ha tolto la stessa massa dai due lati: ora un piatto porta due sacchetti e 20 grammi, l'altro 50 grammi, e l'equazione è diventata $2x+20=50$. Poi toglie 20 grammi da ciascun lato, sostituendo il peso da 50 con uno da 30: restano due sacchetti contro 30 grammi, cioè $2x=30$. Infine divide a metà il contenuto di entrambi i piatti, togliendo un sacchetto e 15 grammi, e resta un sacchetto contro 15 grammi: $x=15$.

Ogni mossa ha conservato l'equilibrio, e quindi la risposta: la massa del sacchetto è la stessa all'inizio e alla fine. È esattamente ciò che fanno le trasformazioni equivalenti. Aggiungere o togliere la stessa quantità ai due membri corrisponde a mettere o togliere la stessa massa sui due piatti. Moltiplicare o dividere per lo stesso numero positivo corrisponde a raddoppiare, triplicare o dimezzare il contenuto di entrambi i piatti. Livia verifica sostituendo: $3\cdot15+20=65$ e $15+50=65$. Romolo verifica alla sua maniera, pesando un sacchetto da solo: 15 grammi.

L'immagine spiega anche perché la regola del «portare dall'altra parte cambiando segno» funziona. Togliere un sacchetto da entrambi i piatti fa sparire $x$ a destra e lo sottrae a sinistra; chi guarda soltanto il risultato vede un termine che ha cambiato lato e segno. La regola è un riassunto della mossa, e chi la usa senza ricordare la mossa rischia di applicarla dove la mossa non è permessa.

## Una bilancia vuota {#vuota}

Ortensia chiede a Romolo di fare un'ultima mossa: moltiplicare per zero il contenuto dei due piatti, cioè svuotarli entrambi. La bilancia è ancora in equilibrio, naturalmente; ma ora l'equilibrio non dice più nulla sui sacchetti. Qualunque massa avessero, due piatti vuoti si equilibrano. In algebra, moltiplicare per zero trasforma ogni equazione nell'identità $0=0$, vera per ogni valore: l'insieme soluzione si allarga a tutti i numeri, e l'informazione è perduta.

La mossa inversa, dividere per zero, ha un'immagine ancora più strana: significherebbe ricostruire il contenuto dei piatti partendo da piatti vuoti, un'operazione priva di risultato unico. Per questo la divisione per un'espressione che può annullarsi fa perdere soluzioni. Ortensia ricorda l'esempio della lezione precedente, $x^2=3x$: dividere per $x$ è lecito soltanto se $x$ è diverso da zero, e proprio $x=0$ è una delle soluzioni.

## Dove la bilancia non arriva {#limiti}

Livia chiede come rappresentare sulla bilancia l'equazione $x+8=3$. La soluzione è $x=-5$, e nessun sacchetto ha massa negativa. Romolo propone un trucco: un palloncino che tira il piatto verso l'alto, come una massa negativa. L'immagine funziona, ma è già un'estensione dell'analogia, e mostra il suo primo limite: la bilancia parla di grandezze positive, mentre le equazioni lavorano con tutti i numeri reali.

Il secondo limite riguarda le operazioni senza equivalente fisico. Elevare al quadrato i due membri non corrisponde a nessuna mossa sui piatti, e infatti è la trasformazione che può aggiungere soluzioni. Anche la moltiplicazione per un numero negativo, che sulla bilancia non ha senso, è lecita nelle equazioni; diventa delicata nelle disequazioni, dove la bilancia inclinata è un'immagine naturale e la moltiplicazione per un negativo inverte il verso dell'inclinazione.

Il terzo limite è più sottile. La bilancia mostra una sola incognita alla volta, con sacchetti identici. Per un sistema servono due tipi di sacchetti e almeno due pesate diverse, e l'immagine diventa una serie di esperimenti che si devono combinare. Romolo lo fa davvero, quando deve stimare la massa di due tipi di semi con due pesate miste; ma per spiegare la regola di Cramer la bilancia non aiuta più.

## Due tipi di semi {#due}

Prima che la classe vada via, Romolo mostra come usa la bilancia per due incognite. Ha due tipi di sacchetti, di fagioli e di lenticchie, e vuole conoscerne le masse con due sole pesate. Nella prima mette due sacchetti di fagioli e uno di lenticchie contro 50 grammi; nella seconda un sacchetto di fagioli e due di lenticchie contro 40 grammi. Livia scrive $2f+l=50$ e $f+2l=40$. Sommando le due pesate, tre sacchetti di ciascun tipo pesano 90 grammi, quindi un sacchetto di ciascun tipo pesa 30; togliendo questa coppia dalla prima pesata resta un sacchetto di fagioli da 20 grammi, e le lenticchie pesano 10. Le pesate combinate corrispondono alla riduzione di un sistema, e la bilancia, con un po' di ingegno, accompagna ancora il ragionamento.

## Che cosa resta {#bilancio}

La bilancia a due piatti rende visibile che cosa significa trasformare un'equazione: cambiare il contenuto dei piatti senza rompere l'equilibrio, finché l'incognita resta sola. Le mosse lecite sono quelle che hanno un equivalente sulla bilancia e che si possono annullare: togliere ciò che si è aggiunto, dimezzare ciò che si è raddoppiato. Svuotare i piatti conserva l'equilibrio e distrugge l'informazione, come la moltiplicazione per zero. Dove la bilancia non ha mosse, per i numeri negativi o per i quadrati, l'algebra continua da sola, con le sue regole e con il controllo per sostituzione.

## Domande di controllo {#controllo}

::: esercizio Tre mosse [base]
Su un piatto ci sono quattro sacchetti uguali e 10 grammi, sull'altro un sacchetto e 46 grammi, in equilibrio. Descrivi le mosse sulla bilancia e scrivi le equazioni corrispondenti fino alla massa di un sacchetto.
>>> soluzione
L'equazione iniziale è $4x+10=x+46$. Togliendo un sacchetto per parte si ha $3x+10=46$; togliendo 10 grammi per parte, $3x=36$; prendendo un terzo del contenuto di ogni piatto, $x=12$. Verifica: $48+10=58$ e $12+46=58$.
:::

::: esercizio La bilancia vuota [base]
Perché moltiplicare entrambi i membri di un'equazione per zero è una trasformazione lecita nel calcolo e inutile nella risoluzione?
>>> soluzione
Il risultato, $0=0$, è un'uguaglianza vera, quindi il calcolo è corretto. L'equazione ottenuta però è vera per ogni valore dell'incognita: ha un insieme soluzione diverso da quello di partenza, e la trasformazione non è equivalente. Sulla bilancia corrisponde a svuotare i piatti, che restano in equilibrio senza dire più nulla.
:::

::: esercizio Oltre la bilancia [base]
L'equazione $x+12=7$ ha soluzione $x=-5$. Perché la bilancia a due piatti fatica a rappresentarla? Quale altra trasformazione delle equazioni non ha un equivalente sulla bilancia?
>>> soluzione
La soluzione è negativa, e sulla bilancia le masse sono positive; servirebbe un oggetto che spinge il piatto verso l'alto. Anche l'elevamento al quadrato dei due membri non corrisponde a nessuna mossa sui piatti, ed è proprio la trasformazione che può aggiungere soluzioni estranee.
:::
