---
id: m05
titolo: Mille provette all'avamposto Vaten
sottotitolo: Laboratorio sulla ricerca di una coltura contaminata fra mille con test su miscele di gocce; il limite di dieci test dato dall'albero delle decisioni, la ricerca a metà eseguita in sequenza, lo schema binario che fa tutti i test insieme e il controllo che scopre quando le provette contaminate sono due
tipo: laboratorio
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: albero delle decisioni e limite inferiore; ricerca binaria e ordine di grandezza del costo; sommatore binario; condizione necessaria e condizione sufficiente
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafo «Trovare un numero con poche domande», e problema AV-P01.04; le provette, il test e i tempi sono di fantasia
---
## Una coltura contaminata {#coltura}

All'Excubitorium Vaten, a poco più di un chilometro dalla colonia {{colonia}}, dieci ricercatori studiano gli organismi che tollerano il sale. Adelmo Sabbatini conserva in laboratorio mille provette, numerate da 1 a 1000, ciascuna con una coltura diversa raccolta lungo la costa. Un controllo di routine ha rivelato che in una delle provette è entrato un fungo, e Adelmo deve trovarla prima che il fungo si diffonda nell'incubatore.

Il laboratorio ha un test a striscia che cambia colore in presenza di un enzima prodotto dal fungo, anche molto diluito: la striscia reagisce fino a una diluizione di uno su mille. Ogni test richiede venti minuti. Provare le provette una alla volta richiederebbe, nel caso peggiore, 999 test: l'ultima si può dedurre senza provarla. Adelmo invita la classe di Cesira Bellincioni a progettare una procedura più rapida.

## Quanti test servono almeno {#limite}

Taoni propone di mescolare gocce di molte provette in un'unica miscela: se il test della miscela è negativo, tutte quelle provette sono pulite; se è positivo, il fungo è fra di esse. Ogni test risponde sì o no, come una domanda. Prima di cercare la procedura migliore, Cesira chiede quanti test servano come minimo, qualunque procedura si usi.

Qualsiasi procedura si rappresenta con un albero: in ogni nodo c'è un test, e i due rami corrispondono alle due risposte. Se la procedura si conclude sempre entro $k$ test, le foglie dell'albero sono al più $2^k$, e ogni foglia indica una sola provetta. Per distinguere mille provette servono almeno mille foglie, quindi $2^k\ge1000$. Poiché $2^9=512$ e $2^{10}=1024$, nove test sono sempre insufficienti, perché con nove risposte si distinguono al più 512 situazioni. Servono almeno dieci test. È un limite sul caso peggiore, che vale per ogni procedura, per quanto ingegnosa.

## La ricerca a metà {#meta}

La procedura che raggiunge il limite divide a ogni passo le provette rimaste in due gruppi il più possibile uguali. Si mescolano gocce delle provette da 1 a 500: il test è negativo, e il fungo sta fra 501 e 1000. Poi si provano le provette da 501 a 750: positivo. La classe esegue la procedura e annota le risposte:

| test | provette nella miscela | risultato | provette rimaste |
|---|---|---|---|
| 1 | 1–500 | no | 501–1000 |
| 2 | 501–750 | sì | 501–750 |
| 3 | 501–625 | no | 626–750 |
| 4 | 626–688 | sì | 626–688 |
| 5 | 626–657 | no | 658–688 |
| 6 | 658–673 | no | 674–688 |
| 7 | 674–681 | no | 682–688 |
| 8 | 682–685 | sì | 682–685 |
| 9 | 682–683 | sì | 682–683 |
| 10 | 682 | no | 683 |

Dopo dieci test resta la provetta 683, e un test diretto lo conferma. La procedura è la ricerca binaria su un elenco ordinato: a ogni risposta si conserva la metà compatibile. Il suo costo cresce come il logaritmo in base 2 del numero di provette. Per un milione di provette basterebbero venti test, perché $2^{20}=1\,048\,576$ supera il milione; per un miliardo, trenta.

Taoni nota il prezzo della ricerca a metà: i test vanno fatti uno dopo l'altro, perché ciascuno dipende dalla risposta del precedente. Dieci test da venti minuti fanno più di tre ore.

Taoni confronta anche i casi medi. Provando le provette una alla volta, la contaminata si trova in media dopo circa cinquecento test, se la sua posizione è casuale; la ricerca a metà ne usa sempre dieci, qualunque sia la provetta. Nel caso più fortunato la ricerca una per una vince, perché la prima provetta provata potrebbe essere proprio quella giusta, ma su mille provette la probabilità di questa fortuna è di uno su mille. Adelmo osserva che, in un laboratorio, conta la garanzia sul caso peggiore: il fungo non aspetta.

## Tutti i test insieme {#binario}

Nazzareno Pagliarani, che è venuto dalla colonia con la classe, propone un altro schema, ispirato ai circuiti che conosce. Ogni numero da 1 a 1000 si scrive in base 2 con dieci cifre: 683, per esempio, è $1010101011$, perché $683=512+128+32+8+2+1$. Si preparano dieci miscele, una per ogni cifra: la miscela numero $k$ contiene una goccia di ogni provetta che ha la cifra 1 al posto $k$. Le dieci miscele si provano insieme, in venti minuti.

Se c'è una sola provetta contaminata, una miscela risulta positiva esattamente quando contiene quella provetta, cioè quando la provetta ha la cifra 1 in quella posizione. Le dieci risposte, lette come cifre binarie, scrivono il numero della provetta. La classe prova lo schema con la provetta 683, contaminata di proposito con un campione del fungo: le miscele positive sono quelle delle posizioni 9, 7, 5, 3, 1 e 0, e la lettura dà $1010101011$, cioè 683.

Lo schema usa dieci test, come la ricerca a metà, e raggiunge lo stesso limite dato dall'albero. Ma tutti i test si fanno insieme, e la risposta arriva in venti minuti invece che in tre ore. In cambio ogni miscela contiene circa cinquecento gocce, e il fungo vi è diluito circa cinquecento volte: la striscia, che reagisce fino a uno su mille, lo rivela ancora. Con diecimila provette le miscele conterrebbero circa cinquemila gocce, e la diluizione supererebbe la sensibilità del test.

## Quando le provette sono due {#due}

Adelmo chiede che cosa succede se il fungo è entrato in due provette. La classe lo prova con le provette 683 e 300, che in base 2 è $0100101100$. Una miscela è positiva quando contiene almeno una delle due, cioè quando almeno una delle due ha la cifra 1 in quella posizione: le risposte danno $1110101111$, il numero 943. La provetta 943 è pulita. Lo schema, in queste condizioni, indica una provetta sbagliata senza segnalare alcun errore.

Cesira fa notare che lo schema funziona sotto un'ipotesi precisa, una sola provetta contaminata, e che la conclusione va controllata. Il test diretto della provetta indicata è il controllo: se risulta negativo, l'ipotesi era falsa e le provette contaminate sono più di una. Con due provette contaminate le situazioni da distinguere diventano le coppie, che sono $1000\cdot999/2=499\,500$; l'albero richiede allora almeno 19 test, perché $2^{18}=262\,144$ non basta e $2^{19}=524\,288$ sì. La ricerca a metà si può adattare: quando entrambe le metà risultano positive, si cerca in ciascuna separatamente.

## Che cosa resta {#bilancio}

Ogni procedura che usa risposte sì o no si descrive con un albero, e un albero di profondità $k$ distingue al più $2^k$ casi: per mille provette servono almeno dieci test. La ricerca a metà raggiunge questo limite con test in sequenza, e il suo costo cresce come il logaritmo del numero dei casi. Lo schema binario raggiunge lo stesso limite con test simultanei, sotto l'ipotesi che la provetta contaminata sia una sola. Un test diretto della provetta indicata controlla l'ipotesi. Adelmo isola la provetta 683 e sterilizza l'incubatore prima di sera.

## Domande di controllo {#controllo}

::: esercizio Quante provette per sette test [medio]
Qual è il massimo numero di provette fra cui si può trovare quella contaminata, con certezza, usando sette test? E quanti test servono per cento provette?
>>> soluzione
Sette test distinguono al più $2^7=128$ provette. Per cento provette servono sette test, perché $2^6=64<100\le128$.
:::

::: esercizio Le miscele della provetta 37 [medio]
Con lo schema binario a dieci miscele, in quali miscele va una goccia della provetta 37?
>>> soluzione
$37=32+4+1$, cioè $0000100101$: la provetta va nelle miscele delle posizioni 5, 2 e 0.
:::

::: esercizio Una lettura da decifrare [medio]
Le miscele positive sono quelle delle posizioni 9, 8 e 0. Quale provetta è contaminata, se è una sola? Come verifichi la risposta?
>>> soluzione
$512+256+1=769$. Si prova direttamente la provetta 769: un risultato positivo conferma, uno negativo indica che le provette contaminate sono più di una.
:::
