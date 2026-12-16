---
id: m02
titolo: Quanto reagisce e come reagisce
sottotitolo: Conversione e selettività, i due fattori della resa, misurati nel reparto pilota della stazione di {{pianeta}}, poi la resa complessiva di una catena di tre passaggi, il confronto fra una sequenza lineare e una convergente e la regola pratica per decidere dove conviene migliorare
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: conversione e selettività; resa teorica, effettiva e percentuale; resa complessiva delle sintesi a più passaggi; sintesi lineari e convergenti; perdite di prodotto
fonti: O. Levenspiel, Chemical Reaction Engineering, 3ª edizione, Wiley, 1999, capitolo 7; J. Clayden, N. Greeves, S. Warren, Organic Chemistry, 2ª edizione, Oxford University Press, 2012, capitolo 28; Ullmann's Encyclopedia of Industrial Chemistry, voce «Ethylene oxide», Wiley-VCH; Libro della galassia, capitolo «Resa e bilanci di materia», sezioni «Conversione, selettività e resa» e «Sintesi a più passaggi»
c-ilm: 1000/31.998*2*151.71/0.306/1000
---
## Il reparto pilota {#reparto}

Nella stazione di ricerca di {{pianeta}}, a qualche ora di galleria da {{colonia}}, Ingrid Solbakken ha un reparto pilota dove prova a scala maggiore i processi dell'impianto. Questa settimana lavora sull'esterificazione con cui il laboratorio prepara il solvente usato per pulire i pannelli: l'acido acetico reagisce con l'alcol isoamilico e dà un estere e acqua,

$$\mathrm{CH_3COOH + C_5H_{11}OH \longrightarrow CH_3COOC_5H_{11} + H_2O} .$$

Elif Karaca porta la classe a vedere il reattore, e Ingrid spiega che la resa di una reazione dipende da due domande diverse: quanto reagente si trasforma, e in che cosa si trasforma.

## La conversione {#conversione}

La **conversione** è la frazione del reagente limitante che ha reagito, qualunque sia il prodotto che ha formato. Ingrid carica il reattore con 0,500 moli d'alcol e un eccesso d'acido acetico, con poche gocce d'acido solforico come catalizzatore. Dopo un'ora preleva un campione e lo analizza: restano 0,075 moli d'alcol. Ne hanno reagito $0{,}500 - 0{,}075 = 0{,}425$ moli, e la conversione è

$$X = \frac{0{,}425}{0{,}500} = 0{,}85 ,$$

l'85 per cento. La conversione dice quanto è avanzata la reazione. Si aumenta allungando il tempo, alzando la temperatura, aggiungendo un eccesso dell'altro reagente oppure, nelle reazioni che arrivano a un equilibrio come questa, togliendo un prodotto man mano che si forma: Ingrid distilla via l'acqua, e la reazione riparte verso i prodotti.

## La selettività {#selettivita}

L'alcol, a temperatura alta e in presenza d'acido, può anche perdere acqua e dare un alchene, oppure unirsi a un'altra molecola d'alcol e dare un etere. Sono reazioni secondarie, che consumano il reagente senza dare l'estere. L'analisi di Ingrid trova, fra le 0,425 moli che hanno reagito, 0,391 moli d'estere e 0,034 di sottoprodotti. La **selettività** è la frazione del reagente convertito che è diventata il prodotto desiderato:

$$S = \frac{0{,}391}{0{,}425} \approx 0{,}92 .$$

## La resa come prodotto dei due fattori {#prodotto}

La resa del passaggio è la frazione del reagente iniziale diventata prodotto desiderato. Poiché $0{,}391/0{,}500$ si può scrivere come $(0{,}425/0{,}500) \times (0{,}391/0{,}425)$, la resa è il prodotto di conversione e selettività:

$$\text{resa} = X \times S = 0{,}85 \times 0{,}92 \approx 0{,}78 .$$

Il reattore contiene quindi 0,391 moli d'estere, contro una resa teorica di 0,500. Le perdite della distillazione e del lavaggio abbasseranno ancora un poco il numero finale.

Ingrid insiste sulla differenza fra i due fattori, perché i rimedi sono diversi. Una conversione bassa lascia reagente intatto, che si può separare e rimandare nel reattore, e la perdita è quindi recuperabile. Una selettività bassa trasforma il reagente in un sottoprodotto, e quella parte è persa per sempre, salvo i rari casi in cui il sottoprodotto si può riconvertire. Per migliorare la selettività bisogna cambiare le condizioni: una temperatura più bassa, un catalizzatore diverso, un reagente aggiunto goccia a goccia invece che tutto insieme. Nel suo reparto Ingrid ha portato la selettività dall'84 al 92 per cento abbassando la temperatura di venti gradi e aggiungendo l'acido lentamente.

Lo stesso ragionamento vale negli impianti più grandi della chimica terrestre. L'ossido di etilene, materia prima di antigelo e detergenti, si ottiene facendo reagire etilene e ossigeno su un catalizzatore d'argento, e la reazione compete con la combustione completa dell'etilene ad anidride carbonica e acqua. I catalizzatori moderni raggiungono selettività fra l'85 e il 90 per cento: in un impianto che produce centinaia di migliaia di tonnellate all'anno, ogni punto percentuale vale migliaia di tonnellate di materia prima.

## Una catena di passaggi {#catena}

L'ossigeno che la colonia respira esce da una catena di tre passaggi. Nel primo l'ilmenite scavata in miniera, $\mathrm{FeTiO_3}$, viene ridotta con idrogeno e dà ferro, biossido di titanio e acqua:

$$\mathrm{FeTiO_3 + H_2 \longrightarrow Fe + TiO_2 + H_2O} .$$

Nel secondo l'acqua viene raccolta e condensata; nel terzo l'elettrolizzatore la scinde in idrogeno, che torna al primo passaggio, e ossigeno, che va alle bombole. Ciascun passaggio ha una resa propria: la riduzione converte circa il 40 per cento dell'ilmenite caricata, la condensazione recupera il 90 per cento dell'acqua formata, e l'elettrolisi lavora con una resa dell'85 per cento rispetto all'acqua che le arriva.

## La resa complessiva {#complessiva}

Le rese dei passaggi in fila si moltiplicano, perché ogni passaggio lavora su ciò che gli consegna il precedente:

$$\text{resa complessiva} = 0{,}40 \times 0{,}90 \times 0{,}85 \approx 0{,}306 ,$$

il 30,6 per cento. Per ottenere una tonnellata d'ossigeno, 31 250 moli, servono 62 500 moli d'acqua in teoria, cioè altrettante moli d'ilmenite; con una resa complessiva del 30,6 per cento la miniera deve fornirne circa {{ilm|1}} tonnellate.

Gli studenti notano quanto in fretta una catena perda. Sei passaggi all'80 per cento danno insieme il 26 per cento; dieci passaggi al 90 per cento danno il 35. Elif ne ricava una regola: in una sequenza lunga conta più il numero dei passaggi che la resa di ciascuno, e il passaggio peggiore domina il risultato. Migliorare la riduzione dell'ilmenite dal 40 al 50 per cento porta la resa complessiva dal 30,6 al 38,3; migliorare l'elettrolisi dall'85 al 90 la porta solo al 32,4. Conviene lavorare sul passaggio più debole, e quando è possibile conviene togliere un passaggio.

## Un conto per la miniera {#miniera}

La classe ricava dalla resa complessiva un numero che interessa anche ai minatori. Ogni persona della colonia respira circa 840 grammi d'ossigeno al giorno, e {{colonia}} ne consuma quindi poco meno di una tonnellata al mese contando tutti gli abitanti e i margini. Con la resa del 30,6 per cento servono {{ilm|0}} tonnellate d'ilmenite al mese, cioè circa una tonnellata al giorno di minerale da scavare, trasportare e macinare. Il ferro e il biossido di titanio che restano dopo la riduzione sono un sottoprodotto prezioso, perché il primo serve alla fonderia e il secondo come pigmento e come materia prima per il titanio metallico.

Ingrid mostra agli studenti come cambia il conto al variare della conversione della riduzione, che è il passaggio più debole: al 30 per cento la miniera dovrebbe fornire circa 1,4 tonnellate di minerale al giorno, al 50 per cento ne basterebbero 0,8. Ogni punto di conversione guadagnato nel forno si traduce in ore di scavo risparmiate, in energia dei frantoi e in usura dei nastri. Per questo il quaderno di marcia dell'impianto riporta, accanto alla conversione del giorno, anche le tonnellate di minerale consumate: le due cifre si leggono insieme.

## Lineare o convergente {#convergente}

C'è un secondo modo di guadagnare. Se un prodotto si costruisce unendo due frammenti, si può procedere in fila, aggiungendo un pezzo per volta, oppure preparare i due frammenti separatamente e unirli alla fine. Il primo modo è una sequenza **lineare**, il secondo una sequenza **convergente**.

Quattro passaggi all'80 per cento in fila danno $0{,}80^4 \approx 0{,}41$. Se invece due passaggi preparano un frammento e due l'altro, e i due rami si uniscono in un ultimo passaggio all'80 per cento, ogni ramo arriva con $0{,}80^2 = 0{,}64$, e la resa finale, riferita a ciascun ramo, è $0{,}64 \times 0{,}80 \approx 0{,}51$. La differenza nasce dal fatto che in una sequenza convergente nessun frammento attraversa tutti i passaggi. Il vantaggio cresce con la lunghezza della catena, e per questo la costruzione di molecole complicate si progetta quasi sempre a rami convergenti. Nel reparto pilota di Ingrid, l'impianto dell'ossigeno è convergente per necessità: l'idrogeno dell'elettrolisi torna indietro e alimenta di nuovo la riduzione, e il ciclo chiuso vale più di qualsiasi miglioramento delle rese dei singoli passaggi.

## Dove si misura la conversione {#misura}

Elif chiede come si faccia, in pratica, a sapere quanto reagente è rimasto. Ingrid elenca tre modi. Il primo è analizzare un campione prelevato dal reattore, con un cromatografo o con una titolazione: è il metodo del reparto pilota, preciso e lento. Il secondo è seguire una grandezza fisica che cambia con la reazione, come la quantità d'acqua distillata, il calore scambiato o la pressione in un recipiente chiuso: il quaderno di marcia dell'impianto registra ogni ora l'acqua raccolta, e da quella Ingrid ricava la conversione senza fermare nulla. Il terzo è pesare il prodotto alla fine e risalire indietro, ma questo dà soltanto la resa complessiva, e confonde la conversione con la selettività e con le perdite di separazione.

La distinzione conta perché i tre numeri indicano guasti diversi. Se la conversione cala mentre la selettività resta alta, il catalizzatore sta invecchiando o la temperatura è scesa. Se cala la selettività, qualcosa spinge le reazioni secondarie: un surriscaldamento, un reagente aggiunto troppo in fretta, un'impurezza entrata con la materia prima. Se conversione e selettività restano buone e il prodotto pesato diminuisce, il problema sta nella separazione, mentre la reazione funziona. Nel quaderno di marcia le tre colonne stanno una accanto all'altra proprio per questo, e Ingrid insegna ai tecnici a leggerle insieme prima di toccare qualunque manopola.

## Domande {#esercizi}

::: esercizio Conversione e selettività [medio]
In una prova entrano 0,800 moli di reagente limitante; alla fine ne restano 0,200 e si sono formate 0,480 moli di prodotto desiderato. Calcola conversione, selettività e resa.
>>> soluzione
La conversione è $0{,}600/0{,}800 = 0{,}75$; la selettività $0{,}480/0{,}600 = 0{,}80$; la resa $0{,}75 \times 0{,}80 = 0{,}60$.
:::

::: esercizio Il passaggio da migliorare [medio]
Una catena ha rese del 50, del 95 e del 90 per cento. Conviene portare il primo passaggio al 60 per cento o il terzo al 100? Di quanto cambia la resa complessiva nei due casi?
>>> soluzione
La resa di partenza è 0,4275. Con il primo al 60 per cento diventa 0,513; con il terzo al 100 per cento, 0,475. Conviene lavorare sul passaggio più debole.
:::
