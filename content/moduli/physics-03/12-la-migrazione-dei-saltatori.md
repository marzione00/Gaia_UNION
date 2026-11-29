---
id: m12
titolo: La migrazione dei saltatori
sottotitolo: Nove giorni di posizioni di tre animali con il collare, una retta per ciascuno e i residui che dicono chi si è mosso davvero di moto uniforme
tipo: dati
livello: applica
minuti: 35
luogo: raro:penitenti
concetti: retta dei minimi quadrati per la legge oraria; moto rettilineo uniforme; velocità media; grafico posizione-tempo e pendenza; modelli e dominio di validità; campionamento e differenze finite
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafo sulle leggi orarie come modelli e paragrafo «Dal filmato ai dati: campionamento, differenze finite e rumore»; i dati sono di fantasia
---
## Il passaggio fra i penitenti {#penitenti}

All'inizio della primavera del pianeta i saltatori, animali leggeri che si muovono a balzi su quattro zampe posteriori elastiche, risalgono la valle principale verso gli altopiani, dove la neve si scioglie per prima. Il percorso attraversa un campo di penitenti, guglie di ghiaccio alte fino a due metri scolpite dalla luce della stella, e la valle è così stretta che gli animali si muovono quasi in linea retta. I biologi della colonia hanno messo un collare con un ricevitore di posizione a tre animali, chiamati A, B e C, e registrano una posizione al giorno, sempre alla stessa ora. La posizione è la distanza lungo il fondovalle dal punto di cattura, in chilometri.

## I dati {#dati}

| Giorno | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| A (km) | 0,0 | 12,1 | 24,3 | 36,0 | 48,4 | 60,2 | 72,5 | 84,3 | 96,6 |
| B (km) | 0,0 | 9,8 | 20,1 | 20,3 | 20,2 | 30,5 | 40,4 | 50,6 | 60,3 |
| C (km) | 0,0 | 6,0 | 12,4 | 18,9 | 25,8 | 33,1 | 40,9 | 49,0 | 57,6 |

Il ricevitore dà la posizione con un'incertezza di circa un decimo di chilometro, dovuta soprattutto alla scelta del punto lungo il fondovalle su cui proiettare la posizione dell'animale, che si muove fra le guglie.

## Una retta per ciascuno {#rette}

Per ciascun animale si può calcolare la retta dei minimi quadrati, che dà una velocità e una posizione iniziale. I risultati sono:

| Animale | Velocità della retta | Intercetta | Deviazione standard dei residui |
|---|---|---|---|
| A | 12,06 km/giorno | 0,03 km | 0,14 km |
| B | 6,91 km/giorno | 0,40 km | 4,6 km |
| C | 7,18 km/giorno | −1,63 km | 1,2 km |

Le tre rette esistono sempre, qualunque siano i dati: il metodo dei minimi quadrati trova la retta migliore anche per punti che non stanno affatto su una retta. Per sapere se il modello del moto uniforme è adatto bisogna guardare i residui, cioè le differenze fra le posizioni misurate e quelle della retta, e confrontarli con l'incertezza delle misure.

## A: un moto uniforme {#a}

I residui di A valgono fra −0,21 e +0,15 km, e cambiano segno quasi a ogni giorno. La loro deviazione standard, 0,14 km, è dell'ordine dell'incertezza del ricevitore. Nessun andamento è visibile: A si è mosso di moto uniforme per nove giorni, a circa 12 chilometri al giorno, mezzo chilometro all'ora. È il ritmo di un animale che cammina di continuo e si ferma soltanto per brevi soste distribuite in modo regolare nella giornata.

## B: un moto uniforme a tratti {#b}

I residui di B sono enormi, fino a quasi 8 chilometri, e hanno un andamento evidente: positivi nei primi giorni, poi negativi, poi di nuovo positivi. La retta è il modello sbagliato. Basta guardare i dati per capire perché: fra il giorno 2 e il giorno 4 la posizione di B resta ferma intorno a 20 chilometri. L'animale si è fermato per due giorni, forse per un pascolo ricco, forse per una ferita.

Il modello adatto è un moto uniforme a tratti: tre tratti, il primo a circa 10 km al giorno, il secondo fermo, il terzo di nuovo a circa 10 km al giorno. La velocità media sui nove giorni, $60{,}3/8 \approx 7{,}5$ km al giorno, descrive la distanza coperta, e nasconde il fatto che B, quando cammina, va quasi alla stessa velocità di A. Un biologo che usasse la retta concluderebbe che B è un camminatore lento, e sbaglierebbe.

## C: un moto che accelera {#c}

I residui di C sono più piccoli di quelli di B ma molto più grandi dell'incertezza, e formano un arco: positivi all'inizio, negativi al centro, positivi alla fine. È la firma di un moto in cui la velocità cresce. Le differenze fra un giorno e il successivo lo confermano: 6,0; 6,4; 6,5; 6,9; 7,3; 7,8; 8,1; 8,6 km. Ogni giorno C percorre qualche centinaio di metri più del giorno prima. Una possibile spiegazione è la temperatura: con l'avanzare della primavera le giornate si allungano, e un animale a sangue freddo ha più ore utili per muoversi.

Per C la retta dà una velocità media corretta per l'intero periodo, ma la legge oraria vera è una curva. La velocità istantanea, stimata con le differenze centrate, cresce da circa 6 a circa 8,5 km al giorno. L'unità sul moto accelerato, su un altro pianeta, darà gli strumenti per descriverla.

## Che cosa nasconde una posizione al giorno {#campionamento}

I collari registrano una posizione al giorno, sempre alla stessa ora. È un campionamento grossolano, e i biologi lo sanno. A, che sembra camminare di moto uniforme a mezzo chilometro all'ora, potrebbe in realtà camminare a due chilometri all'ora per sei ore e riposare per il resto della giornata; con un campione al giorno, i due comportamenti sono indistinguibili. La sosta di due giorni di B si vede soltanto perché dura più dell'intervallo fra due campioni. Una sosta di mezza giornata sarebbe sfuggita del tutto, assorbita in una velocità media un poco più bassa.

Per vedere il ritmo dentro la giornata servirebbe un campionamento più fitto, per esempio una posizione ogni dieci minuti. Il prezzo è l'energia: il ricevitore del collare consuma a ogni misura, e la batteria che dura un'intera migrazione con una posizione al giorno durerebbe pochi giorni con una posizione ogni dieci minuti. I biologi della colonia hanno scelto un compromesso: un collare su tre registrerà, nella prossima primavera, una posizione all'ora. La scelta dell'intervallo di campionamento dipende da che cosa si vuole vedere, come per il filmato della medusa, e da quanto costa ogni misura.

## La lezione dei residui {#lezione}

Tre animali, tre rette, tre storie diverse. Il calcolo della retta è identico per tutti, e soltanto l'analisi dei residui le distingue. La regola generale vale per ogni legge oraria proposta come modello: si calcolano i residui, si confronta la loro dispersione con l'incertezza delle misure, e si guarda se hanno un andamento sistematico. Residui piccoli e senza andamento confermano il modello; residui grandi o ordinati lo smentiscono, e la loro forma suggerisce il modello migliore. Il libro della galassia insiste su questo punto nel paragrafo sulle [leggi orarie come modelli](unit:physics-03#s-1-5).

## Domande di controllo {#controllo}

::: esercizio La velocità di B quando cammina [base]
Calcola la velocità media di B fra il giorno 0 e il giorno 2 e fra il giorno 4 e il giorno 8. Confrontala con quella di A.
>>> soluzione
Fra 0 e 2: $20{,}1/2 \approx 10{,}1$ km al giorno. Fra 4 e 8: $(60{,}3 - 20{,}2)/4 \approx 10{,}0$ km al giorno. Quando cammina, B va a circa 10 km al giorno, poco meno di A.
:::

::: esercizio Prevedere il giorno 12 [medio]
Con le rette dei minimi quadrati, dove si troverebbero A e C al giorno 12? Per quale dei due la previsione è più affidabile, e perché?
>>> soluzione
A: $0{,}03 + 12{,}06 \times 12 \approx 144{,}8$ km. C: $-1{,}63 + 7{,}18 \times 12 \approx 84{,}5$ km. La previsione per A è affidabile, perché i suoi residui confermano il moto uniforme; per C la retta sottostima la posizione, perché C sta accelerando.
:::
