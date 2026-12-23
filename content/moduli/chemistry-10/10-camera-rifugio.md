---
id: m10
titolo: La camera di rifugio
sottotitolo: Come la miniera di {{colonia}} ha dimensionato la camera in cui otto minatori possono aspettare i soccorsi per due giorni, con le bombole d'ossigeno, l'assorbente dell'anidride carbonica e i conti dei gas che ogni persona consuma e produce
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: stechiometria dei gas; equazione di stato dei gas ideali; pressioni parziali e frazioni molari; densità e massa molare dei gas; ordini di grandezza
fonti: NASA, Human Integration Design Handbook, NASA/SP-2010-3407, revisione 1, 2014, capitolo 6, consumi metabolici; National Institute for Occupational Safety and Health, Refuge Alternatives for Underground Coal Mines, NIOSH, 2007; Libro della galassia, capitolo «Gas e stato aeriforme», sezioni «I gas nelle reazioni chimiche» e «Le miscele di gas»
c-pco2: pBar*co2
---
## Il problema {#problema}

Nella miniera a est di {{colonia}} i minatori lavorano nelle tute rigide, perché l'aria delle gallerie è quella del pianeta, a circa {{pBar|1}} bar e con {{pco2|2}} bar di anidride carbonica. Una frana può bloccare l'uscita, e le riserve delle tute durano poche ore. Il regolamento della colonia impone quindi una camera di rifugio: una stanza sigillata, a metà della galleria principale, mantenuta alla pressione della colonia, dove una squadra di otto persone possa togliersi le tute e aspettare i soccorsi per quarantotto ore. Hamid Rostami deve dimensionarla, e il consiglio gli chiede di mostrare i conti.

## Che cosa consuma una persona {#consumi}

Una persona a riposo consuma ogni giorno circa 0,84 chilogrammi di ossigeno e produce circa un chilogrammo di anidride carbonica, secondo i valori usati per gli equipaggi delle missioni spaziali. Per otto persone e due giorni servono quindi circa 13,4 chilogrammi di ossigeno, e si producono circa 16 chilogrammi di anidride carbonica. Il problema è doppio: fornire l'ossigeno e togliere l'anidride carbonica.

## L'aria della camera non basta {#aria}

La camera progettata ha un volume di trenta metri cubi. Contiene aria della colonia a un bar e venti gradi: con $n = PV/RT$, circa 1230 moli di gas, di cui il 21 per cento, circa 260 moli, è ossigeno, cioè 8,3 chilogrammi. Sarebbe insufficiente anche se si potesse respirarlo tutto, e respirarlo tutto è impossibile, perché sotto una pressione parziale di circa 0,16 bar si comincia a stare male.

Il limite più stretto, però, è l'anidride carbonica. Per un'esposizione prolungata conviene restare sotto mezzo centesimo di bar, lo 0,5 per cento a un bar. Nella camera, quel limite corrisponde a circa sei moli di anidride carbonica, 270 grammi. Otto persone ne producono 330 grammi all'ora. Senza un assorbitore, la camera diventerebbe pericolosa in meno di un'ora.

## L'ossigeno in bombola {#ossigeno}

L'ossigeno necessario per due giorni, 13,4 chilogrammi, corrisponde a 420 moli. Compresso a 200 bar e a venti gradi, occupa con l'equazione di stato

$$V = \frac{nRT}{P} = \frac{420 \times 8{,}314 \times 293}{2\cdot10^7} \approx 0{,}051\ \text{m}^3 ,$$

cioè circa cinquanta litri: tre bombole da venti litri, con un margine. A pressioni così alte l'ossigeno si discosta di poco dal gas ideale, e il margine copre anche lo scarto. Un regolatore libera l'ossigeno nella camera a un ritmo che mantiene la pressione parziale fra 0,19 e 0,23 bar, controllata da un sensore.

## L'assorbitore {#assorbitore}

Per l'anidride carbonica Hamid sceglie l'idrossido di litio, lo stesso usato sui veicoli spaziali. La reazione è

$$2\,\mathrm{LiOH} + \mathrm{CO_2} \longrightarrow \mathrm{Li_2CO_3} + \mathrm{H_2O} .$$

Sedici chilogrammi di anidride carbonica sono circa 364 moli, e richiedono 727 moli di idrossido di litio, cioè circa 17,4 chilogrammi. In pratica l'assorbente non reagisce del tutto, e i fabbricanti consigliano di contarne almeno un terzo in più: Hamid ne prevede 24 chilogrammi, in cartucce attraversate dall'aria della camera spinta da un piccolo ventilatore a batteria. L'idrossido di litio è leggero, e per massa assorbe più anidride carbonica di qualunque altro idrossido comune: è la ragione della scelta sui veicoli spaziali, dove ogni chilogrammo conta.

## Il calore e l'umidità {#calore}

Un conto che il primo progetto aveva trascurato riguarda il calore. Una persona a riposo libera circa cento watt, e otto persone quasi un kilowatt. Anche la reazione dell'assorbitore libera calore: circa 95 kilojoule per ogni mole di anidride carbonica assorbita, e con le 7,5 moli prodotte ogni ora dalla squadra quasi duecento watt in più. Una stanza sigillata di trenta metri cubi, con un kilowatt di calore e nessuno scambio con l'esterno, si scalderebbe di molti gradi in poche ore; per fortuna le pareti d'acciaio e la roccia attorno assorbono buona parte del calore, ma Hamid aggiunge comunque un piccolo scambiatore collegato all'acqua di raffreddamento della galleria. Le persone, inoltre, liberano vapore acqueo con il respiro e con il sudore, e l'assorbitore ne produce altro: un deumidificatore evita che la condensa bagni le cartucce, che con troppa acqua lavorano peggio.

## Le pressioni della camera {#pressioni}

La camera deve resistere alla differenza fra la pressione esterna e quella interna, circa quindici bar: sulla porta, larga ottanta centimetri e alta un metro e novanta, una spinta di oltre due milioni di newton. Le pareti sono d'acciaio, la porta si apre verso l'esterno, così che la pressione esterna la tenga premuta contro la guarnizione. Una piccola camera stagna fra la porta e la galleria permette ai minatori di entrare senza far entrare l'aria del pianeta.

## La decisione {#decisione}

Il consiglio approva il progetto con tre condizioni: le bombole d'ossigeno si controllano ogni mese leggendone la pressione e correggendola per la temperatura della galleria; le cartucce di idrossido di litio si sostituiscono ogni anno, perché assorbono lentamente l'umidità dell'aria; e una seconda camera, identica, verrà costruita all'estremità opposta della galleria. Il caso mostra come l'equazione di stato e la stechiometria dei gas, usate insieme, trasformino una regola di sicurezza in numeri di bombole e chilogrammi di assorbente.

## La prova generale {#prova}

Prima di approvare definitivamente la camera, il consiglio chiede una prova con persone vere. Otto volontari vi restano chiusi per quattro ore, con l'assorbitore acceso e l'ossigeno regolato automaticamente. Il registro annota ogni mezz'ora la pressione totale, la temperatura, la pressione parziale dell'ossigeno e quella dell'anidride carbonica. La frazione di anidride carbonica sale nella prima ora, mentre l'assorbitore entra a regime, poi si stabilizza sotto lo 0,3 per cento; l'ossigeno resta fra 0,20 e 0,22 bar. Le bombole, partite da 200 bar, segnano alla fine circa 186 bar: in quattro ore ne sono uscite circa 35 moli d'ossigeno, quante ne prevedeva il conto dei consumi. La temperatura sale di tre gradi, meno di quanto temuto, grazie allo scambiatore. Hamid confronta i numeri con il progetto e conclude che le scorte bastano, con un margine, per le quarantotto ore richieste.

## Domande {#esercizi}

::: esercizio Un giorno in più [medio]
Se i soccorsi tardassero un terzo giorno, quante moli di ossigeno in più servirebbero per otto persone, e quanti litri a 200 bar e 20 gradi?
>>> soluzione
Otto persone per un giorno consumano $8 \times 0{,}84 = 6{,}72$ chilogrammi, cioè 210 moli; a 200 bar occupano circa 25 litri.
:::

::: esercizio L'assorbente alternativo [medio]
L'idrossido di sodio, $\mathrm{NaOH}$, reagisce allo stesso modo: $2\,\mathrm{NaOH} + \mathrm{CO_2} \rightarrow \mathrm{Na_2CO_3} + \mathrm{H_2O}$. Quanti chilogrammi ne servirebbero, in teoria, per 16 chilogrammi di anidride carbonica?
>>> soluzione
Servono 727 moli di idrossido di sodio, con massa molare 40,0: circa 29 chilogrammi, quasi il doppio dell'idrossido di litio.
:::
