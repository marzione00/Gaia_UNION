---
id: m19
titolo: Sintesi dei gas
sottotitolo: Le leggi, le unità, i numeri dell'aria di {{pianeta}} e i collegamenti fra i moduli, dalla siringa della scuola ai palloni sonda, dalle bombole del relitto alle terrazze di travertino, con gli errori che ritornano più spesso
tipo: sintesi
livello: base
minuti: 25
luogo: minore:affioramento, minore:cippo
concetti: pressione e sue unità; legge di Boyle; legge di Charles e temperatura assoluta; legge di Avogadro e volume molare; equazione di stato dei gas ideali; densità e massa molare dei gas; stechiometria dei gas; pressioni parziali e frazioni molari; modello cinetico e temperatura; velocità molecolari; effusione e legge di Graham; gas reali e fattore di compressibilità; temperatura critica e liquefazione
fonti: P. Atkins, J. de Paula, J. Keeler, Atkins' Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 1A-1C; Bureau International des Poids et Mesures, The International System of Units (SI), 9ª edizione, 2019; Libro della galassia, capitolo «Gas e stato aeriforme», sintesi
c-pco2: pBar*co2
c-co2p: 100*co2
c-vm: 8.314*T/pPa*1000
---
## Che cosa riunisce {#riunisce}

I moduli di {{pianeta}} hanno seguito i gas dalle camere stagne di {{colonia}} alla stazione meteorologica, dalla siringa della scuola ai palloni sonda, dalla camera di rifugio della miniera alle bombole del relitto, dalle dune alle terrazze di travertino. Qui sono raccolti in poco spazio le leggi, le unità, i numeri del pianeta e gli sbagli più frequenti, da rileggere prima dei problemi.

## Le leggi {#leggi}

| Legge | Che cosa resta costante | Relazione |
|---|---|---|
| Boyle | $n$ e $T$ | $PV$ costante |
| Charles | $n$ e $P$ | $V/T$ costante |
| Gay-Lussac | $n$ e $V$ | $P/T$ costante |
| Avogadro | $P$ e $T$ | $V/n$ costante |
| Stato dei gas ideali | nessuna | $PV = nRT$ |
| Dalton | $V$ e $T$ | $P = \sum P_i$, $P_i = x_i P$ |
| Graham | $P$ e $T$ | velocità di effusione $\propto 1/\sqrt{M}$ |

Le prime quattro leggi sono casi particolari dell'equazione di stato, ottenuti tenendo fisse due delle quattro grandezze. Conviene ricordare soltanto l'equazione di stato e ricavare le altre quando servono: si evita di confondere le proporzionalità dirette con quelle inverse.

## Le unità {#unita}

La pressione si misura in pascal; un bar vale centomila pascal, un'atmosfera standard 101 325, settecentosessanta millimetri di mercurio un'atmosfera. Il volume, nell'equazione di stato, va in metri cubi se la pressione è in pascal e $R$ vale 8,314 joule per mole e per kelvin; in litri se la pressione è in bar e $R$ vale 0,08314. La temperatura va sempre in kelvin. Gran parte degli errori nei problemi dei gas nasce da una di queste tre scelte.

## I numeri di {{pianeta}} {#numeri}

| Grandezza | Valore |
|---|---|
| pressione al suolo | circa {{pBar|1}} bar |
| temperatura media | circa {{Tc|0}} gradi, {{T|0}} kelvin |
| anidride carbonica | {{co2p|1}} per cento, {{pco2|2}} bar |
| volume molare all'aperto | circa {{vm|2}} litri |
| densità dell'aria | circa 19 chilogrammi per metro cubo |
| massa molare media | circa 28,5 grammi per mole |
| cammino libero medio | circa 4 nanometri |
| massa della colonna d'aria | circa 177 tonnellate per metro quadrato |

Il volume molare all'aperto è sedici volte più piccolo che sulla Terra, e la densità sedici volte più grande: le due cose sono la stessa legge di Boyle vista da due lati.

## Le molecole in moto {#cinetico}

Il modello cinetico spiega la pressione con gli urti delle molecole sulle pareti. L'energia cinetica media di una molecola dipende soltanto dalla temperatura assoluta, ed è la stessa per tutti i gas alla stessa temperatura; la velocità quadratica media vale $\sqrt{3RT/M}$, circa 510 metri al secondo per l'azoto a 19 gradi e circa 1350 per l'elio. La legge di Graham segue dalla stessa formula. La diffusione, invece, è molto più lenta delle molecole, perché ogni molecola cambia direzione miliardi di volte al secondo; all'aria di {{pianeta}}, dove gli urti sono sedici volte più frequenti che sulla Terra, è sedici volte più lenta.

## I gas reali {#reali}

Il fattore di compressibilità $Z = PV/nRT$ misura lo scarto dal modello ideale. A sedici bar e 19 gradi vale circa 1,008 per l'elio, 0,997 per l'azoto e 0,92 per l'anidride carbonica. L'equazione di van der Waals spiega il verso dello scarto con il volume delle molecole e con le loro attrazioni. Sotto la temperatura critica, 31 gradi per l'anidride carbonica, un gas compresso abbastanza si liquefa, e una bombola che contiene liquido mostra la tensione di vapore, indipendente dalla quantità.

## Gli errori che ritornano {#errori}

| Errore | Correzione |
|---|---|
| usare i gradi Celsius nell'equazione di stato | convertire sempre in kelvin |
| leggere la pressione relativa come assoluta | aggiungere la pressione esterna |
| sommare i volumi parziali invece delle pressioni | usare le pressioni parziali |
| credere che la frazione molare cambi con la quota | cambia la pressione parziale, la frazione resta |
| confondere effusione e diffusione | foro piccolo nel primo caso, mescolamento nel secondo |
| calcolare le moli di una bombola con liquido | pesare la bombola |
| trascurare la temperatura in una prova di tenuta | calcolare le moli a ogni lettura |

## Collegamenti {#collegamenti}

Le leggi di Boyle e di Charles tornano nella siringa della scuola, nel manometro del faro e nella camera stagna difettosa; l'equazione di stato nelle bombole della camera di rifugio e del relitto; le pressioni parziali nei rilevatori dei minatori, nel dialogo sulle tute e nelle terrazze di travertino; la densità nei palloni sonda e nella stima del peso dell'aria; il modello cinetico nella scatola di perline e nella dimostrazione della pressione; i gas reali nelle bombole del relitto e nei limiti del gas ideale.

## Ragionare con le proporzioni {#proporzioni}

Molti problemi sui gas si risolvono senza calcolare le moli, confrontando due stati dello stesso gas. Se la quantità resta la stessa, l'equazione di stato dà $P_1 V_1/T_1 = P_2 V_2/T_2$, e basta scrivere i rapporti. Raddoppiare la pressione a temperatura costante dimezza il volume; raddoppiare la temperatura assoluta a pressione costante lo raddoppia; portare un palloncino da {{pBar|0}} bar a un bar lo fa crescere di sedici volte. Lo stesso ragionamento vale per le miscele: a parità di volume e temperatura, le pressioni parziali stanno fra loro come le moli. Conviene usare questo metodo ogni volta che il testo parla di un gas che cambia condizioni, e riservare il calcolo completo con $R$ ai problemi che chiedono una quantità, in moli o in grammi. In entrambi i casi un controllo veloce del verso del risultato evita la maggior parte degli errori.

## Domande {#esercizi}

::: esercizio Riconoscere la legge [base]
Per ciascun caso indica quale legge si applica: un pallone sonda si gonfia salendo; una bombola si scalda al sole e la pressione aumenta; due litri di idrogeno reagiscono con un litro di ossigeno.
>>> soluzione
Legge di Boyle, con un contributo della temperatura; legge di Gay-Lussac, a volume costante; legge di Avogadro, applicata ai volumi dei gas che reagiscono.
:::

::: esercizio Il volume molare [base]
Con l'equazione di stato, calcola il volume molare all'aperto su {{pianeta}}, a {{T|0}} kelvin e {{pPa|0}} pascal.
>>> soluzione
Con $V = RT/P$, inserendo 8,314 joule per mole e per kelvin, {{T|0}} kelvin e {{pPa|0}} pascal, si ottiene il volume in metri cubi: circa {{vm|2}} litri, sedici volte meno dei circa 24 litri di una mole d'aria terrestre.
:::
