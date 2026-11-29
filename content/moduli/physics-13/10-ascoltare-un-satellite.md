---
id: m10
titolo: Ascoltare un satellite
sottotitolo: Come due fisici americani, nell'ottobre del 1957, ricavarono l'orbita dello Sputnik dal solo fischio del suo radiotrasmettitore, e come il loro metodo, rovesciato, diede origine alla navigazione satellitare, raccontato accanto al relitto di una sonda il cui radiofaro trasmette ancora
tipo: strumento
livello: applica
minuti: 40
luogo: sito:sonda
concetti: velocità orbitale circolare; periodo orbitale; orbite basse; terza legge di Keplero; orbita come caduta continua
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafo «Satelliti artificiali e missioni spaziali»; W. H. Guier, G. C. Weiffenbach, «Genesis of Satellite Navigation», Johns Hopkins APL Technical Digest 19 (1998); T. Wyatt, «The Gestation of Transit as Perceived by One Participant», Johns Hopkins APL Technical Digest 2 (1981)
c-v1: sqrt(g*(R*1000)^2/((R+300)*1000))
c-df: 150e6*sqrt(g*(R*1000)^2/((R+300)*1000))/2.998e8
c-ds: 20e6*7900/2.998e8
---
## Il radiofaro nel deserto {#radiofaro}

Nella piana di ghiaia a sud di {{colonia}} giace una sonda caduta: un piccolo satellite di ricerca, precipitato dopo un guasto, il cui radiofaro, alimentato da un pannello solare rimasto intatto, trasmette ancora un tono continuo. La stazione di sorveglianza lo usa per tarare le sue antenne. Adaeze Okafor ci porta Dmitri Volkov con un ricevitore portatile e gli fa ascoltare il segnale: un fischio fisso, che non cambia. Gli racconta che un fischio simile, quando il satellite era in orbita, cambiava di tono a ogni passaggio, e che proprio da quel cambiamento, nel 1957, si capì come seguire un satellite con una radio.

## Il fischio dello Sputnik {#sputnik}

Il 4 ottobre 1957 l'Unione Sovietica lanciò lo Sputnik 1, il primo satellite artificiale, una sfera di metallo con quattro antenne che trasmetteva un segnale radio su 20 e 40 megahertz. Pochi giorni dopo, al laboratorio di fisica applicata della Johns Hopkins University, nel Maryland, due giovani ricercatori, William Guier e George Weiffenbach, si misero ad ascoltarlo con un ricevitore e un registratore. Si accorsero che la frequenza del segnale cambiava: a ogni passaggio scendeva lentamente, poi in fretta, poi di nuovo lentamente. Era l'effetto Doppler.

## Come funziona il Doppler {#doppler}

Una sorgente che si avvicina a un ricevitore gli invia le onde più fitte, e il ricevitore misura una frequenza più alta di quella emessa; una sorgente che si allontana, una frequenza più bassa. Per velocità piccole rispetto alla luce, la variazione relativa della frequenza è uguale al rapporto fra la velocità con cui la sorgente si avvicina o si allontana, la componente della velocità lungo la congiungente, e la velocità della luce. Un satellite che viaggia a circa otto chilometri al secondo, trasmettendo a 20 megahertz, sposta la frequenza ricevuta al massimo di circa {{ds|0}} hertz.

Durante un passaggio, la componente della velocità lungo la congiungente cambia: all'inizio il satellite si avvicina quasi frontalmente, e la frequenza è alta; al momento del massimo avvicinamento si muove di traverso, e lo spostamento si annulla; alla fine si allontana, e la frequenza è bassa. La curva della frequenza in funzione del tempo ha la forma di una esse rovesciata. Il punto in cui attraversa il valore di emissione dà l'istante del massimo avvicinamento; la pendenza in quel punto dà la distanza minima, più ripida per un passaggio vicino e più dolce per uno lontano.

## Dall'ascolto all'orbita {#orbita}

Guier e Weiffenbach capirono che una sola curva Doppler contiene abbastanza informazioni per ricavare l'orbita del satellite: la velocità, la distanza di massimo avvicinamento, l'istante. Con il calcolatore del laboratorio adattarono un'orbita kepleriana ai dati di un passaggio, e la previsione del passaggio successivo coincise con l'ascolto. Con i dati di più passaggi, ricavarono l'orbita con una precisione sorprendente per un metodo che usava soltanto una radio e un orologio.

## Il metodo rovesciato {#rovesciato}

Nel marzo del 1958 il direttore del loro centro di ricerca, Frank McClure, li convocò e pose la domanda inversa. Se dal suolo, in un punto noto, si può ricavare l'orbita di un satellite dal suo Doppler, allora da un satellite con orbita nota si può ricavare la posizione di un ricevitore sconosciuto. Era la navigazione satellitare. Il laboratorio sviluppò per la Marina degli Stati Uniti il sistema Transit: una costellazione di satelliti in orbite polari basse, che trasmettevano la propria orbita e un segnale di frequenza stabile. Una nave, ascoltando un passaggio, calcolava la propria posizione dalla curva Doppler. Il primo prototipo fallì il lancio nel 1959; il sistema entrò in servizio nel 1964, prima per i sottomarini e poi per le navi civili, e restò in uso fino agli anni Novanta, quando il GPS lo sostituì.

## La stazione della colonia {#colonia}

La stazione di sorveglianza della base usa ancora il Doppler per seguire i satelliti. I radiofari a bordo trasmettono su 150 megahertz, e un satellite a 300 km di quota, che viaggia a circa {{v1|0}} m/s, produce spostamenti di frequenza fino a circa {{df|0}} hertz. Dalla curva di un passaggio, la stazione ricava l'orbita; da più curve, la affina, misurando anche le piccole perturbazioni prodotte dalle due lune e dalle irregolarità del campo del pianeta. Il radiofaro della sonda caduta, fermo sul suolo, serve da riferimento: il suo Doppler è nullo, e qualsiasi spostamento misurato è un errore dello strumento.

## Che cosa misura davvero {#misura}

Adaeze fa notare a Dmitri che il Doppler misura una sola grandezza, la velocità lungo la congiungente, ma che la variazione nel tempo di quella grandezza, combinata con la legge di gravitazione, basta a ricostruire tutta l'orbita. È un esempio di come una teoria trasformi un dato povero in un'informazione ricca: senza le leggi di Kepler e di Newton, la curva Doppler sarebbe soltanto un fischio che cambia tono.

## Un'anomalia nel fischio {#pioneer}

La precisione del Doppler ha prodotto anche un piccolo mistero. Le sonde statunitensi Pioneer 10 e Pioneer 11, lanciate nei primi anni Settanta verso Giove e Saturno e poi dirette fuori dal Sistema solare, furono seguite per decenni con il loro segnale radio. Nel 1998 un gruppo di ricercatori annunciò che entrambe rallentavano un poco più del previsto, come se una forza costante, piccolissima, le tirasse verso il Sole: un'accelerazione di poco meno di un miliardesimo di metro al secondo quadrato, misurata soltanto grazie alla lunghezza delle registrazioni.

Per qualche anno l'anomalia alimentò ipotesi su una gravitazione diversa da quella di Newton a grandi distanze. Nel 2012 un'analisi accurata dei dati e del modello termico delle sonde mostrò che la spinta veniva dalle sonde stesse: il calore dei generatori a radioisotopi, irraggiato in modo leggermente asimmetrico, produceva una piccola forza di rinculo nella direzione osservata. Adaeze racconta la storia come esempio di un principio di metodo: prima di mettere in dubbio una legge che ha superato tre secoli di verifiche, conviene controllare tutte le forze ordinarie, anche le più modeste.

## Domande di controllo {#controllo}

::: esercizio Il segno del Doppler [base]
Un satellite si allontana dal ricevitore. La frequenza ricevuta è più alta o più bassa di quella emessa?
>>> soluzione
Più bassa: le onde arrivano più distanziate.
:::

::: esercizio Lo spostamento massimo [medio]
Un radiofaro trasmette a 400 MHz da un satellite che si avvicina al ricevitore a 6 km/s lungo la congiungente. Quanto vale lo spostamento di frequenza?
>>> soluzione
$\Delta f = f\,v/c = 4 \times 10^8 \times 6000/3 \times 10^8 = 8000$ Hz.
:::

::: esercizio Il passaggio lontano [medio]
Perché la curva Doppler di un satellite che passa lontano dal ricevitore cambia più lentamente, al momento del massimo avvicinamento, di quella di un satellite che passa vicino?
>>> soluzione
Perché per un passaggio lontano la direzione della congiungente ruota più lentamente, e la componente della velocità lungo di essa passa da positiva a negativa in un tempo più lungo.
:::
