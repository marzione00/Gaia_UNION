---
id: m13
titolo: I container della miniera Marse
sottotitolo: Per recuperare i container di una miniera chiusa resta soltanto un binario con un tronchino a fondo cieco; quali ordini di consegna si possono ottenere, perché sono contati dai numeri di Catalan, quale configurazione li rende impossibili e quanto piccola diventa la loro quota quando i container crescono
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: numeri di Catalan; corrispondenza biunivoca; cammini di Dyck e principio di riflessione; condizione necessaria e condizione sufficiente; controllo esaustivo su un dominio finito
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafo «Parentesi, cammini e alberi: i numeri di Catalan»; per gli ordini ottenibili con una pila, Donald Knuth, The Art of Computer Programming, volume 1 (1968); il caso e i container sono di fantasia
---
## Il caso {#caso}

La Miniera Marse è chiusa da diciotto anni, da quando il filone di minerale dei fondali costieri si è esaurito. Sul piazzale sono rimasti serbatoi, macchinari fermi e una fila di container ancora in buono stato. Elvira Montanaro vuole portarne alcuni alla colonia {{colonia}}, dove servono come magazzini, ma la gru del piazzale è fuori uso. Resta funzionante soltanto il binario di servizio, con un carrello a motore e un tronchino: un breve binario laterale a fondo cieco, in cui i container possono essere spinti e poi ripresi.

I container stanno sul binario principale in fila, numerati 1, 2, 3, 4 a partire da quello più vicino al tronchino. Il carrello può fare due cose: spingere nel tronchino il primo container della fila, oppure estrarre dal tronchino l'ultimo container entrato e mandarlo verso il rover che lo porterà alla colonia. Un container entrato per ultimo deve uscire per primo, perché il tronchino è chiuso da un lato. Elvira ha un ordine preferito per le consegne, perché alcuni container servono prima di altri, e chiede quali ordini siano possibili.

## Tre container, sei ordini {#tre}

Cesira Bellincioni porta il caso in classe e comincia da tre container. Gli ordini possibili sulla carta sono $3!=6$. Taoni li prova tutti con tre scatole e una scatola da scarpe aperta da un lato, che fa da tronchino. L'ordine 1, 2, 3 si ottiene spingendo ed estraendo subito ogni container. L'ordine 3, 2, 1 si ottiene spingendo tutti e tre e poi estraendoli. Anche 1, 3, 2, poi 2, 1, 3 e 2, 3, 1 riescono.

L'ordine 3, 1, 2 è impossibile. Per consegnare per primo il container 3 bisogna spingere nel tronchino anche 1 e 2, che gli stanno davanti; dopo l'uscita di 3, nel tronchino c'è 2 sopra 1, e il prossimo a uscire è per forza 2. Su sei ordini, cinque si possono ottenere. Il controllo di tutti i casi, su un insieme di sei elementi, è una dimostrazione completa.

## Il tronchino come una parentesi {#parentesi}

Con quattro container i casi sono 24, e Taoni trova 14 ordini possibili. Cinque e quattordici sono numeri di Catalan, e Cesira chiede di capire perché.

Ogni consegna è descritta dalla sequenza delle mosse del carrello. Taoni scrive una parentesi aperta per ogni spinta nel tronchino e una chiusa per ogni estrazione. Ogni container entra ed esce una volta sola, quindi con $n$ container le aperte sono $n$ e le chiuse sono $n$. In ogni tratto iniziale le estrazioni restano al più quante le spinte, perché da un tronchino vuoto è impossibile estrarre, e quindi le aperture sono almeno tante quante le chiusure. Le sequenze di mosse ammesse sono dunque esattamente le scritture di parentesi corrette con $n$ coppie, e ogni scrittura corretta è una sequenza di mosse eseguibile.

Resta da vedere che sequenze diverse producono ordini diversi. Cesira propone un argomento. Si guardano due sequenze diverse e il primo punto in cui differiscono: in quel punto una spinge un container e l'altra estrae quello in cima al tronchino. Prima di quel punto le due sequenze hanno fatto le stesse mosse, quindi hanno consegnato gli stessi container e hanno lo stesso tronchino. La sequenza che estrae consegna subito il container in cima; quella che spinge lo lascia nel tronchino, sotto altri container, e potrà consegnarlo soltanto dopo aver consegnato quelli entrati sopra di lui. La posizione di quel container nell'ordine finale è quindi diversa nelle due sequenze. Le sequenze e gli ordini si corrispondono uno a uno: è una corrispondenza biunivoca fra ordini ottenibili e scritture corrette.

Il numero degli ordini ottenibili con $n$ container è dunque il numero di Catalan $C_n=\frac{1}{n+1}\binom{2n}{n}$. Il problema è stato studiato da Donald Knuth nel primo volume della sua opera sulla programmazione dei calcolatori, del 1968, dove il tronchino è una struttura di dati chiamata pila: l'ultimo elemento inserito è il primo a uscire.

## Quali ordini sono impossibili {#impossibili}

Elvira vorrebbe consegnare i quattro container nell'ordine 3, 1, 4, 2. Taoni lo prova: per far uscire per primo il 3 bisogna spingere 1, 2 e 3, estrarre 3, e a quel punto in cima al tronchino c'è il 2, mentre l'ordine chiede l'1. L'ordine è impossibile, per la stessa ragione di 3, 1, 2.

Cesira formula la regola generale. Un ordine è impossibile quando contiene tre container, anche lontani fra loro nell'ordine, che compaiono come il più grande, poi il più piccolo, poi quello di mezzo: lo schema 3, 1, 2. Se il container più grande esce prima degli altri due, gli altri due sono entrambi nel tronchino, con il più piccolo sotto quello di mezzo, e il più piccolo non può uscire per secondo. È una condizione sufficiente perché un ordine sia impossibile. Knuth dimostrò anche il viceversa: un ordine in cui lo schema non compare si può sempre ottenere. Le due direzioni insieme danno una caratterizzazione completa. La classe la controlla sui dieci ordini impossibili di quattro container: ciascuno contiene lo schema, per esempio 4, 1, 2, 3 contiene 4, 1, 2, e 2, 4, 1, 3 contiene 4, 1, 3.

## La scelta di Elvira {#scelta}

Elvira deve rinunciare all'ordine 3, 1, 4, 2. Le priorità della colonia sono queste: il container 3 serve per primo, poi qualunque altro. Gli ordini possibili che cominciano con 3 sono quelli che, dopo l'uscita di 3, estraggono 2 prima di 1: 3, 2, 1, 4, poi 3, 2, 4, 1, poi 3, 4, 2, 1. Elvira sceglie 3, 2, 4, 1, perché il 4 contiene attrezzi che servono alla colonia prima di quelli del container 1. La sequenza di mosse è: spingi, spingi, spingi, estrai, estrai, spingi, estrai, estrai, cioè la scrittura $((())())$.

## Quando i container sono molti {#molti}

Sul piazzale i container sono in realtà dodici. Gli ordini possibili sono $C_{12}=208\,012$, contro $12!=479\,001\,600$ ordini in tutto. La quota degli ordini ottenibili è circa lo 0,04%: un ordine scelto senza pensare al tronchino è quasi certamente impossibile. Taoni osserva il contrasto fra le due crescite. I numeri di Catalan crescono quasi come $4^n$, i fattoriali molto più in fretta, e la quota degli ordini ottenibili tende a zero. Nazzareno Pagliarani aggiunge che con due tronchini in serie gli ordini ottenibili aumentano molto, e che in un caso come questo conviene pianificare l'ordine delle consegne prima di cominciare le manovre.

Elvira chiede infine quanto tempo richiedano le manovre. Ogni container viene spinto nel tronchino ed estratto una volta, quindi con dodici container le mosse del carrello sono sempre ventiquattro, qualunque sia l'ordine scelto. A cambiare, fra un ordine e l'altro, è soltanto la sequenza, e il calcolo mostra quali sequenze esistono. La difficoltà del caso stava tutta nella scelta: una volta trovato un ordine ammissibile, eseguirlo costa lo stesso di tutti gli altri.

## Che cosa resta {#bilancio}

Un binario con un tronchino a fondo cieco è una pila: l'ultimo container entrato esce per primo. Le sequenze di mosse corrispondono alle scritture di parentesi corrette, e sequenze diverse danno ordini diversi: gli ordini ottenibili con $n$ container sono $C_n$. Un ordine è impossibile esattamente quando contiene lo schema 3, 1, 2, e la quota degli ordini ottenibili diventa minuscola quando i container crescono. Elvira consegna i quattro container nell'ordine 3, 2, 4, 1, e pianifica le manovre per gli altri otto.

## Domande di controllo {#controllo}

::: esercizio Cinque container [avanzato]
Quanti ordini si possono ottenere con cinque container, e che frazione rappresentano di tutti gli ordini?
>>> soluzione
$C_5=42$ su $5!=120$, cioè il 35%.
:::

::: esercizio Uno schema nascosto [avanzato]
L'ordine 2, 5, 3, 1, 4 si può ottenere con il tronchino? Giustifica la risposta.
>>> soluzione
Contiene lo schema 3, 1, 2 nei container 5, 3, 4 (o 5, 1, 4): il più grande prima, poi il più piccolo, poi quello di mezzo. È impossibile.
:::

::: esercizio Dalla scrittura all'ordine [avanzato]
Quale ordine di consegna produce la sequenza di mosse $(()(()))$ con quattro container?
>>> soluzione
Spingi 1, spingi 2, estrai 2, spingi 3, spingi 4, estrai 4, estrai 3, estrai 1: l'ordine è 2, 4, 3, 1.
:::
