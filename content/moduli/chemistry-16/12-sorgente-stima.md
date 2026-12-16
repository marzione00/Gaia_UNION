---
id: m12
titolo: Quanti kilowatt escono da una sorgente
sottotitolo: Una stima fatta sul bordo della sorgente calda di {{pianeta}}, con un termometro, un secchio e un cronometro: la potenza termica che l'acqua porta in superficie, il confronto con il fabbisogno della colonia e il conto di che cosa servirebbe per usarla davvero
tipo: stima
livello: applica
minuti: 40
luogo: raro:sorgente
concetti: capacità termica e calore specifico; calore e lavoro; entalpia dei cambiamenti di stato; ordini di grandezza
fonti: M. L. Sorey, Measurement of vertical groundwater velocity from temperature profiles in wells, Water Resources Research 7 (1971) 963-970; D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004, sezione 6; ASHRAE Handbook, HVAC Systems and Equipment, 2020, capitolo 9; Libro della galassia, capitolo «Termochimica e calorimetria», sezione «Calore e capacità termica»
---
## La conca {#conca}

A una mezza giornata di rover da {{colonia}}, in fondo a una conca di depositi minerali, c'è una sorgente d'acqua calda larga una ventina di metri, con anelli di colore diverso che vanno dal centro al bordo. L'acqua esce dal centro quasi bollente e defluisce in un ruscello che si perde fra le rocce dopo qualche centinaio di metri. Imani Okoro ci porta la classe di Tiago Ferreira con tre strumenti: un termometro, un secchio graduato e un cronometro.

«Alla prossima riunione», dice, «qualcuno proporrà di scaldare le gallerie con questa sorgente. Prima di discuterne bisogna sapere quanti kilowatt escono di qui.»

## Primo passo: la temperatura {#temperatura}

Il termometro, immerso al centro, segna 98 gradi. Gli studenti si aspettavano cento, e Imani spiega perché il numero è diverso: la temperatura d'ebollizione dipende dalla pressione, e su {{pianeta}}, con {{pBar|1}} bar d'aria, l'acqua bolle a circa centotrentotto gradi. L'acqua della sorgente è quindi ben lontana dall'ebollizione, anche se al tatto sembra bollente.

Verso il bordo il termometro scende: 71 gradi a tre metri dal centro, 44 a sei, 24 all'uscita del ruscello. Gli anelli di colore seguono quella scala, perché ciascuno ospita microrganismi adatti a un intervallo di temperatura diverso.

## Secondo passo: la portata {#portata}

La portata si misura dove il ruscello si stringe. Il secchio da dieci litri si riempie in 3,3 secondi: circa tre litri al secondo, cioè 259 metri cubi al giorno. Gli studenti ripetono la misura cinque volte e trovano valori fra 2,8 e 3,2: l'incertezza è del dieci per cento, e sarà la maggiore della stima.

## Terzo passo: la potenza {#potenza}

L'acqua esce a 98 gradi e, raffreddandosi fino alla temperatura dell'ambiente, cede calore. Se la si raffreddasse fino a 18 gradi, il salto sarebbe di ottanta gradi, ma una parte del calore si disperde già nella conca; per una stima prudente la classe considera il salto fra 95 e 18 gradi, cioè 77 kelvin:

$$P = \dot{m}\,c\,\Delta T = 3{,}0 \times 4186 \times 77 \approx 9{,}7 \times 10^5\ \text{watt}.$$

Quasi un megawatt. Il fronte di scavo della miniera ne chiede trentaquattro kilowatt, e l'intera colonia, nei mesi più freddi, poco più di cento: la sorgente, da sola, porta in superficie quasi dieci volte il fabbisogno termico della colonia.

## Quarto passo: una verifica indipendente {#verifica}

Imani chiede una seconda stima, ottenuta per un'altra strada, perché una stima sola non si controlla. La superficie della pozza è di circa 250 metri quadrati, e un'acqua a ottanta gradi in media, esposta a un'aria a diciotto, perde calore per irraggiamento, per convezione e per evaporazione. Nelle piscine calde terrestri la perdita complessiva, a questi salti di temperatura, è dell'ordine di qualche kilowatt per metro quadrato.

Con tre kilowatt al metro quadrato la pozza disperderebbe circa 750 kilowatt, dello stesso ordine del conto fatto sulla portata. Le due stime, ottenute da misure indipendenti, concordano entro il trenta per cento, ed è quanto si può chiedere a una stima.

## Quinto passo: che cosa servirebbe per usarla {#usarla}

La parte difficile comincia qui. La sorgente è a mezza giornata di rover, cioè una trentina di chilometri dalle gallerie, e il calore va portato lì. Un tubo coibentato di quella lunghezza, su un pianeta senza vegetazione e con un'aria densa che raffredda bene, perderebbe lungo il percorso una frazione importante della potenza, e costerebbe in materiale più di quanto la colonia possa fabbricare in un decennio.

Le alternative sono due. La prima è portare l'acqua in cisterne: un rover da cinque metri cubi trasporta, con un salto di settanta gradi, 1,5 gigajoule, cioè quanto trenta chilogrammi di metano; il viaggio dura un giorno, e il metano si produce in colonia. La seconda è generare elettricità sul posto con una macchina termica e portare la corrente: ma con una sorgente a cento gradi e un ambiente a diciotto il rendimento massimo di una macchina ideale è il ventidue per cento, e quello reale la metà, per cui il megawatt termico diventerebbe un centinaio di kilowatt elettrici, da trasportare su trenta chilometri di cavo.

## Che cosa dice la stima {#dice}

La conclusione che Imani porta alla riunione è che la sorgente ha energia in abbondanza e nel posto sbagliato. La stima serve proprio a questo: stabilisce l'ordine di grandezza, un megawatt, e sposta la discussione dal «quanta energia c'è» al «quanto costa portarla dove serve», che è la domanda difficile.

Tiago aggiunge un'osservazione per la classe. Tutta la stima si regge su una misura con il secchio e su un calore specifico di tabella. Il primo numero è incerto del dieci per cento, il secondo è noto a quattro cifre: in una stima, l'incertezza complessiva la decide il dato peggiore, e migliorare gli altri non serve a nulla.

## Che cosa si misurerebbe con più tempo {#piu}

La classe elenca le misure che renderebbero la stima un progetto. La prima è la portata misurata per giorni invece che per un pomeriggio, perché una sorgente può variare con le maree del pianeta o con le stagioni, e dimensionare un impianto sul valore di un giorno è un azzardo. La seconda è la temperatura in profondità, che si ricava calando una sonda nel condotto e che dice quanto calore la roccia può fornire senza raffreddarsi. La terza è la composizione dell'acqua: un'acqua ricca di sali depositerebbe incrostazioni in ogni scambiatore, e la conca di depositi minerali intorno alla pozza suggerisce che lo sia.

Imani aggiunge la misura che considera decisiva: la potenza termica che la roccia rifornisce. Una sorgente calda è la bocca di un sistema più grande, e prelevarne calore non equivale a prelevarne l'acqua. Se il flusso di calore dal profondo fosse minore di quello che un impianto preleva, la sorgente si raffredderebbe nel giro di anni, e l'impianto resterebbe lì a testimoniare un conto fatto male. È lo stesso errore che si fa con una falda d'acqua quando se ne estrae più di quanta se ne ricarica.

## Domande {#esercizi}

::: esercizio La portata minore [medio]
Se la portata fosse di 1,8 litri al secondo, con lo stesso salto di 77 kelvin, quanti kilowatt porterebbe la sorgente?
>>> soluzione
$1{,}8 \times 4186 \times 77 \approx 5{,}8 \times 10^5$ watt, cioè 580 kilowatt.
:::

::: esercizio La cisterna [medio]
Quanta energia trasporta una cisterna da cinque metri cubi d'acqua a novanta gradi, se all'arrivo viene raffreddata a venti?
>>> soluzione
$5000 \times 4186 \times 70 \approx 1{,}5 \times 10^9$ joule, cioè 1,5 gigajoule.
:::

::: esercizio Il rendimento massimo [medio]
Qual è il rendimento massimo di una macchina termica che lavora fra una sorgente a 98 gradi e un ambiente a 18, espressi in kelvin?
>>> soluzione
$1 - 291/371 \approx 0{,}22$: il 22 per cento, e una macchina reale ne raggiunge circa la metà.
:::
