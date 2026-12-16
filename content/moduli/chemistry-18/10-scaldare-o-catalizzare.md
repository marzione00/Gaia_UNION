---
id: m10
titolo: Scaldare o catalizzare
sottotitolo: Il caso che la miniera di {{pianeta}} discute ogni anno: accelerare la lisciviazione alzando la temperatura delle vasche oppure aggiungendo un catalizzatore, con il conto dell'energia, quello del catalizzatore consumato e la scelta mista che la riunione approva da tre anni
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: catalizzatori; equazione di Arrhenius; confronto fra due temperature; energia di attivazione; catalisi eterogenea; ordini di grandezza
fonti: F. Habashi, Principles of Extractive Metallurgy, volume 2, Gordon and Breach, 1970, capitolo 6; I. Chorkendorff, J. W. Niemantsverdriet, Concepts of Modern Catalysis and Kinetics, 3ª edizione, Wiley-VCH, 2017, capitoli 1 e 8; ASHRAE Handbook, HVAC Systems and Equipment, 2020, capitolo 9; Libro della galassia, capitolo «Temperatura e attivazione», sezione «I catalizzatori»
c-tc: Tc
---
## La questione {#questione}

La miniera di {{pianeta}} tratta il minerale in vasche di lisciviazione, dove una soluzione acida scioglie il metallo utile. Alla temperatura dell'ambiente la reazione richiederebbe mesi; le vasche sono quindi scaldate a quarantacinque gradi, e il riscaldamento è la prima voce di consumo della miniera.

Da tre anni Olof Lindén propone un'alternativa: un catalizzatore che abbassa la barriera di quindici kilojoule per mole, provato in laboratorio e mai adottato. Zeynep Aydın e Bakary Traoré rifanno il confronto ogni anno, e Ingvild Rasch ci porta la classe per assistere.

## I dati del problema {#dati}

| Grandezza | Valore |
|---|---|
| energia di attivazione senza catalizzatore | 64 kJ mol⁻¹ |
| abbassamento dato dal catalizzatore | 15 kJ mol⁻¹ |
| temperatura attuale delle vasche | 45 °C |
| temperatura esterna | {{tc|0}} °C |
| volume trattato | 40 m³ al giorno |
| tempo di ciclo attuale | 30 h |

## Prima strada: scaldare di più {#scaldare}

Per dimezzare il tempo di ciclo bisogna raddoppiare la costante. Con un'energia di attivazione di 64 kilojoule per mole, partendo da 318 kelvin:

$$\frac{1}{T_2} = \frac{1}{318} - \frac{8{,}314 \times 0{,}693}{64\,000} = 3{,}055 \times 10^{-3} ,$$

cioè $T_2 = 327$ kelvin, nove gradi in più.

Il costo si calcola in due parti. Scaldare i quaranta metri cubi giornalieri di nove gradi in più richiede $40\,000 \times 4{,}186 \times 9 \approx 1{,}5$ gigajoule al giorno. Le perdite delle vasche, proporzionali alla differenza con l'esterno, crescono da 58 a 67 gradi di salto, cioè del sedici per cento: con perdite attuali stimate in 2,0 gigajoule al giorno, sono altri 0,3.

In tutto, 1,8 gigajoule al giorno, cioè 500 kilowattora: un quinto della produzione dei pannelli della miniera.

## Seconda strada: il catalizzatore {#catalizzare}

Il catalizzatore abbassa la barriera di quindici kilojoule per mole. A 318 kelvin il guadagno in velocità è

$$e^{15\,000/(8{,}314 \times 318)} = e^{5{,}67} \approx 290 ,$$

cioè quasi trecento volte: molto più del fattore due richiesto. La miniera potrebbe quindi abbassare la temperatura delle vasche invece di alzarla.

Imponendo che il prodotto fra il guadagno del catalizzatore e la perdita dovuta al raffreddamento dia un fattore due, si trova che le vasche potrebbero scendere a 251 kelvin, ben sotto lo zero, e mantenere un ciclo di quindici ore; in pratica basterebbe spegnere il riscaldamento e tenerle appena sopra il punto di congelamento della soluzione. Il risparmio sul riscaldamento sarebbe quasi totale.

Il costo è il catalizzatore. Serve un chilogrammo ogni cento metri cubi trattati, cioè quattro etti al giorno, e il catalizzatore si prepara nella colonia con un processo che consuma 60 megajoule al chilogrammo: venticinque megajoule al giorno, cioè l'uno per cento della strada precedente.

## Perché la riunione non sceglie il catalizzatore {#perche}

Il conto sembra chiuso, e la classe si aspetta la decisione ovvia. Zeynep spiega perché da tre anni la riunione sceglie altrimenti.

Il catalizzatore provato in laboratorio perde metà dell'attività in venti giorni, avvelenato dallo zolfo del minerale. Il consumo reale sarebbe quindi tre o quattro volte quello calcolato, e soprattutto l'attività varierebbe nel tempo, costringendo a inseguire la temperatura per mantenere il ciclo costante.

A vasche fredde, inoltre, un altro passaggio diventa lento: la dissoluzione del metallo dalla superficie dei granelli è accelerata dal catalizzatore, mentre la diffusione nel liquido no. Le prove di laboratorio, fatte con agitazione vigorosa, hanno nascosto questo limite, e in una vasca da quaranta metri cubi il mescolamento è molto più debole.

Infine il calore delle vasche serve ad altro: l'impianto recupera il calore residuo dalla soluzione esausta per preriscaldare l'acqua di processo, e vasche fredde renderebbero inutile quello scambiatore.

## La scelta mista {#mista}

La riunione ha approvato, per il terzo anno, una soluzione intermedia: catalizzatore nelle prime due vasche, dove il minerale è fresco e lo zolfo meno abbondante, temperatura invariata nelle altre quattro. Il tempo di ciclo complessivo è sceso da trenta a ventidue ore, il consumo di catalizzatore è un sesto di quello della soluzione integrale, e lo scambiatore continua a lavorare.

Bakary annota nel quaderno delle temperature il criterio che la riunione usa: un catalizzatore si valuta sul suo comportamento dopo un mese di esercizio, invece che sulla sua attività iniziale in laboratorio.

## Che cosa impara la classe {#classe}

Ingvild riassume per la classe. L'equazione di Arrhenius dice quanto si guadagna in velocità, sia scaldando sia catalizzando, e quel conto si fa in due righe. La decisione, però, dipende da quattro cose che l'equazione ignora: la durata del catalizzatore, i passaggi che diventano lenti quando quello chimico accelera, gli usi secondari del calore e il costo di preparare il catalizzatore stesso.

Gli studenti notano la somiglianza con il confronto fra le tre strade per scaldare una galleria, nel pianeta della termochimica: anche lì il bilancio energetico era corretto e insufficiente.

## Che cosa misurerebbe la prova decisiva {#decisiva}

Prima di chiudere, la classe chiede che cosa servirebbe per chiudere davvero la questione, invece di rimandarla di un anno.

Zeynep elenca tre misure, e sono quelle che la riunione ha chiesto per il prossimo anno.

La prima è una curva di attività del catalizzatore contro il tempo, su una vasca vera e con il minerale vero, per almeno novanta giorni. Le prove di laboratorio durano una settimana e non vedono l'avvelenamento.

La seconda è la determinazione di quale passaggio sia il più lento a vasche fredde: si fa variando l'agitazione, come nel modulo della sonda, e misurando se la velocità cambia.

La terza è un bilancio termico completo dell'impianto con vasche fredde, che tenga conto dello scambiatore oggi alimentato dal calore residuo. È un conto da fare con gli strumenti del pianeta della termochimica, e Bakary Traoré lo ha già impostato.

Ingvild fa notare alla classe la struttura della decisione: il conto cinetico, che si fa in due righe, ha indicato una strada; le tre misure servono a verificare le ipotesi che quel conto dava per buone. È il modo in cui una previsione teorica diventa una scelta di impianto.

## Domande {#esercizi}

::: esercizio Il guadagno del catalizzatore al freddo [medio]
Con un abbassamento di 15 kilojoule per mole, di quante volte accelera la reazione a 273 kelvin?
>>> soluzione
$e^{15\,000/(8{,}314 \times 273)} = e^{6{,}61} \approx 740$ volte: più che a 318 kelvin, dove il fattore è 290.
:::

::: esercizio La temperatura equivalente [medio]
Di quanti gradi bisognerebbe scaldare, partendo da 318 kelvin con $E_a = 64$ kilojoule per mole, per ottenere lo stesso fattore 290 del catalizzatore?
>>> soluzione
$1/T_2 = 1/318 - (8{,}314 \times 5{,}67)/64\,000 = 2{,}409 \times 10^{-3}$, cioè $T_2 = 415$ kelvin: quasi cento gradi in più, impossibile con una soluzione acquosa aperta.
:::
