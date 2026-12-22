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

::: figura libro-passaggi
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":44,"sy":2.0,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]],"yt":[[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]]},{"t":"text","p":[40,30],"s":"resa complessiva (%)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"numero di passaggi","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":44,"sy":2.0,"pts":[[0,100.0],[1,95.0],[2,90.25],[3,85.7375],[4,81.450625],[5,77.3780937],[6,73.5091891],[7,69.8337296],[8,66.3420431],[9,63.024941],[10,59.8736939]],"c":"force3","w":2.4},{"t":"circle","p":[124,60.0,3],"c":"force3"},{"t":"circle","p":[168,69.5,3],"c":"force3"},{"t":"circle","p":[212,78.5,3],"c":"force3"},{"t":"circle","p":[256,87.1,3],"c":"force3"},{"t":"circle","p":[300,95.2,3],"c":"force3"},{"t":"circle","p":[344,103.0,3],"c":"force3"},{"t":"circle","p":[388,110.3,3],"c":"force3"},{"t":"circle","p":[432,117.3,3],"c":"force3"},{"t":"circle","p":[476,124.0,3],"c":"force3"},{"t":"circle","p":[520,130.3,3],"c":"force3"},{"t":"text","p":[528,134.3],"s":"95% per passaggio","c":"force3","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2.0,"pts":[[0,100.0],[1,90.0],[2,81.0],[3,72.9],[4,65.61],[5,59.049],[6,53.1441],[7,47.82969],[8,43.046721],[9,38.7420489],[10,34.867844]],"c":"force2","w":2.4},{"t":"circle","p":[124,70.0,3],"c":"force2"},{"t":"circle","p":[168,88.0,3],"c":"force2"},{"t":"circle","p":[212,104.2,3],"c":"force2"},{"t":"circle","p":[256,118.8,3],"c":"force2"},{"t":"circle","p":[300,131.9,3],"c":"force2"},{"t":"circle","p":[344,143.7,3],"c":"force2"},{"t":"circle","p":[388,154.3,3],"c":"force2"},{"t":"circle","p":[432,163.9,3],"c":"force2"},{"t":"circle","p":[476,172.5,3],"c":"force2"},{"t":"circle","p":[520,180.3,3],"c":"force2"},{"t":"text","p":[528,184.3],"s":"90% per passaggio","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2.0,"pts":[[0,100.0],[1,80.0],[2,64.0],[3,51.2],[4,40.96],[5,32.768],[6,26.2144],[7,20.97152],[8,16.777216],[9,13.4217728],[10,10.7374182]],"c":"force","w":2.4},{"t":"circle","p":[124,90.0,3],"c":"force"},{"t":"circle","p":[168,122.0,3],"c":"force"},{"t":"circle","p":[212,147.6,3],"c":"force"},{"t":"circle","p":[256,168.1,3],"c":"force"},{"t":"circle","p":[300,184.5,3],"c":"force"},{"t":"circle","p":[344,197.6,3],"c":"force"},{"t":"circle","p":[388,208.1,3],"c":"force"},{"t":"circle","p":[432,216.4,3],"c":"force"},{"t":"circle","p":[476,223.2,3],"c":"force"},{"t":"circle","p":[520,228.5,3],"c":"force"},{"t":"text","p":[528,224.5],"s":"80% per passaggio","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2.0,"pts":[[0,100.0],[1,70.0],[2,49.0],[3,34.3],[4,24.01],[5,16.807],[6,11.7649],[7,8.23543],[8,5.764801],[9,4.0353607],[10,2.8247525]],"c":"force4","w":2.4},{"t":"circle","p":[124,110.0,3],"c":"force4"},{"t":"circle","p":[168,152.0,3],"c":"force4"},{"t":"circle","p":[212,181.4,3],"c":"force4"},{"t":"circle","p":[256,202.0,3],"c":"force4"},{"t":"circle","p":[300,216.4,3],"c":"force4"},{"t":"circle","p":[344,226.5,3],"c":"force4"},{"t":"circle","p":[388,233.5,3],"c":"force4"},{"t":"circle","p":[432,238.5,3],"c":"force4"},{"t":"circle","p":[476,241.9,3],"c":"force4"},{"t":"circle","p":[520,244.4,3],"c":"force4"},{"t":"text","p":[252,222.0],"s":"70% per passaggio","c":"force4","size":11,"a":"end"}]}
---
Resa complessiva in funzione del numero di passaggi, per rese costanti dei singoli passaggi. Anche rese elevate, quando si moltiplicano molte volte, portano a una resa complessiva bassa.
:::

## Un conto per la miniera {#miniera}

La classe ricava dalla resa complessiva un numero che interessa anche ai minatori. Ogni persona della colonia respira circa 840 grammi d'ossigeno al giorno, e {{colonia}} ne consuma quindi poco meno di una tonnellata al mese contando tutti gli abitanti e i margini. Con la resa del 30,6 per cento servono {{ilm|0}} tonnellate d'ilmenite al mese, cioè circa una tonnellata al giorno di minerale da scavare, trasportare e macinare. Il ferro e il biossido di titanio che restano dopo la riduzione sono un sottoprodotto prezioso, perché il primo serve alla fonderia e il secondo come pigmento e come materia prima per il titanio metallico.

Ingrid mostra agli studenti come cambia il conto al variare della conversione della riduzione, che è il passaggio più debole: al 30 per cento la miniera dovrebbe fornire circa 1,4 tonnellate di minerale al giorno, al 50 per cento ne basterebbero 0,8. Ogni punto di conversione guadagnato nel forno si traduce in ore di scavo risparmiate, in energia dei frantoi e in usura dei nastri. Per questo il quaderno di marcia dell'impianto riporta, accanto alla conversione del giorno, anche le tonnellate di minerale consumate: le due cifre si leggono insieme.

## Lineare o convergente {#convergente}

C'è un secondo modo di guadagnare. Se un prodotto si costruisce unendo due frammenti, si può procedere in fila, aggiungendo un pezzo per volta, oppure preparare i due frammenti separatamente e unirli alla fine. Il primo modo è una sequenza **lineare**, il secondo una sequenza **convergente**.

Quattro passaggi all'80 per cento in fila danno $0{,}80^4 \approx 0{,}41$. Se invece due passaggi preparano un frammento e due l'altro, e i due rami si uniscono in un ultimo passaggio all'80 per cento, ogni ramo arriva con $0{,}80^2 = 0{,}64$, e la resa finale, riferita a ciascun ramo, è $0{,}64 \times 0{,}80 \approx 0{,}51$. La differenza nasce dal fatto che in una sequenza convergente nessun frammento attraversa tutti i passaggi. Il vantaggio cresce con la lunghezza della catena, e per questo la costruzione di molecole complicate si progetta quasi sempre a rami convergenti. Nel reparto pilota di Ingrid, l'impianto dell'ossigeno è convergente per necessità: l'idrogeno dell'elettrolisi torna indietro e alimenta di nuovo la riduzione, e il ciclo chiuso vale più di qualsiasi miglioramento delle rese dei singoli passaggi.

::: figura libro-convergente
{"w":660,"h":258,"items":[{"t":"circle","p":[60,60,14],"c":"body"},{"t":"text","p":[60,64.5],"s":"A","c":"ax","size":11},{"t":"circle","p":[126,60,14],"c":"body"},{"t":"text","p":[126,64.5],"s":"B","c":"ax","size":11},{"t":"arrow","p":[74,60,110,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[192,60,14],"c":"body"},{"t":"text","p":[192,64.5],"s":"C","c":"ax","size":11},{"t":"arrow","p":[140,60,176,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[258,60,14],"c":"body"},{"t":"text","p":[258,64.5],"s":"D","c":"ax","size":11},{"t":"arrow","p":[206,60,242,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[324,60,14],"c":"body"},{"t":"text","p":[324,64.5],"s":"E","c":"ax","size":11},{"t":"arrow","p":[272,60,308,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[390,60,14],"c":"body"},{"t":"text","p":[390,64.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[338,60,374,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[456,60,14],"c":"body"},{"t":"text","p":[456,64.5],"s":"G","c":"ax","size":11},{"t":"arrow","p":[404,60,440,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[522,60,14],"c":"body"},{"t":"text","p":[522,64.5],"s":"H","c":"ax","size":11},{"t":"arrow","p":[470,60,506,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[588,60,14],"c":"body"},{"t":"text","p":[588,64.5],"s":"P","c":"force3","size":12},{"t":"arrow","p":[536,60,572,60],"c":"force2","w":2,"head":7},{"t":"text","p":[330,100],"s":"sintesi lineare: 8 passaggi, resa 0,8⁸ ≈ 17%","c":"muted","size":11},{"t":"circle","p":[60,150,14],"c":"body"},{"t":"text","p":[60,154.5],"s":"A","c":"ax","size":11},{"t":"circle","p":[126,150,14],"c":"body"},{"t":"text","p":[126,154.5],"s":"B","c":"ax","size":11},{"t":"arrow","p":[74,150,110,150],"c":"force2","w":2,"head":7},{"t":"circle","p":[192,150,14],"c":"body"},{"t":"text","p":[192,154.5],"s":"C","c":"ax","size":11},{"t":"arrow","p":[140,150,176,150],"c":"force2","w":2,"head":7},{"t":"circle","p":[258,150,14],"c":"body"},{"t":"text","p":[258,154.5],"s":"D","c":"ax","size":11},{"t":"arrow","p":[206,150,242,150],"c":"force2","w":2,"head":7},{"t":"circle","p":[60,230,14],"c":"body"},{"t":"text","p":[60,234.5],"s":"E","c":"ax","size":11},{"t":"circle","p":[126,230,14],"c":"body"},{"t":"text","p":[126,234.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[74,230,110,230],"c":"force2","w":2,"head":7},{"t":"circle","p":[192,230,14],"c":"body"},{"t":"text","p":[192,234.5],"s":"G","c":"ax","size":11},{"t":"arrow","p":[140,230,176,230],"c":"force2","w":2,"head":7},{"t":"circle","p":[258,230,14],"c":"body"},{"t":"text","p":[258,234.5],"s":"H","c":"ax","size":11},{"t":"arrow","p":[206,230,242,230],"c":"force2","w":2,"head":7},{"t":"arrow","p":[274,154,342,184],"c":"force2","w":2,"head":7},{"t":"arrow","p":[274,226,342,196],"c":"force2","w":2,"head":7},{"t":"circle","p":[358,190,14],"c":"body"},{"t":"text","p":[358,194.5],"s":"I","c":"ax","size":11},{"t":"arrow","p":[374,190,410,190],"c":"force2","w":2,"head":7},{"t":"circle","p":[426,190,14],"c":"body"},{"t":"text","p":[426,194.5],"s":"P","c":"force3","size":12},{"t":"text","p":[560,186],"s":"sintesi convergente:","c":"muted","size":11},{"t":"text","p":[560,202],"s":"ramo più lungo di 5 passaggi","c":"muted","size":11},{"t":"text","p":[560,218],"s":"resa 0,8⁵ ≈ 33%","c":"muted","size":11}]}
---
Una sintesi lineare in otto passaggi e una sintesi convergente con lo stesso numero di trasformazioni, organizzate in due rami di tre passaggi, un passaggio di unione e un passaggio finale. Con rese dell'$80\%$ per passaggio, la seconda dà circa il doppio di prodotto, perché il prodotto attraversa al più cinque passaggi.
:::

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
