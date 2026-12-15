---
id: m20
titolo: Problemi
sottotitolo: Diciassette problemi su tre livelli, dai nomi dei passaggi alle curve di riscaldamento, dalla tensione di vapore all'equazione di Clausius e Clapeyron, dai mescolamenti di ghiaccio e acqua ai diagrammi di stato, dalla brina dell'anidride carbonica alla regola di Trouton, con i numeri di {{pianeta}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: stati della materia e grado di ordine; evaporazione e tensione di vapore; equazione di Clausius e Clapeyron; ebollizione e pressione esterna; calore latente; curve di riscaldamento e di raffreddamento; sublimazione e brinamento; diagramma di stato dell'acqua; diagramma di stato dell'anidride carbonica; punto critico e fluidi supercritici; umidità e punto di brina; ordini di grandezza
fonti: problemi originali scritti per questo pianeta; dati da W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535, e da D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004; Libro della galassia, capitolo «Stati della materia e transizioni», esercizi
c-pmb: pBar*1000
---
## I dati {#dati}

Costante dei gas $R = 8{,}314$ joule per mole e per kelvin. Acqua: capacità termica del ghiaccio 2,05 kilojoule per chilogrammo e per grado, dell'acqua liquida 4,18; calore latente di fusione 334 kilojoule per chilogrammo; di vaporizzazione 2257 a cento gradi; entalpia di vaporizzazione 40,7 kilojoule per mole a cento gradi; entalpia di sublimazione del ghiaccio 51,1 kilojoule per mole. Tensione di vapore dell'acqua: 2,34 kilopascal a 20 gradi, 2,63 a 22, 4,25 a 30. Anidride carbonica: entalpia di sublimazione 573 kilojoule per chilogrammo, densità del ghiaccio secco 1560 chilogrammi per metro cubo, tensione di vapore del liquido a 25 gradi 64,3 bar, punto triplo $-56{,}6$ gradi e 5,18 bar, punto critico 31,0 gradi e 73,8 bar. Aria di {{pianeta}}: circa {{pmb|0}} millibar e {{Tc|0}} gradi.

## Come affrontarli {#metodo}

Nei problemi di calore conviene disegnare prima la curva di riscaldamento, segnando i tratti inclinati e i tratti piani, e calcolare il calore di ciascun tratto separatamente: capacità termica per massa per salto di temperatura nei tratti inclinati, calore latente per massa nei tratti piani. Nei problemi di mescolamento il calore ceduto dal corpo caldo è uguale a quello assorbito dal freddo; conviene controllare prima se il ghiaccio fonde tutto, confrontando il calore disponibile con quello necessario per la fusione.

Nei problemi con l'equazione di Clausius e Clapeyron le temperature vanno in kelvin, e l'entalpia in joule per mole se $R$ vale 8,314. Il rapporto delle pressioni può essere scritto in qualunque unità, purché la stessa sopra e sotto. Un controllo utile: se la temperatura sale, la tensione di vapore deve crescere, e di molto; se il risultato cresce di poco o diminuisce, c'è un segno sbagliato. Nei problemi sui diagrammi di stato conviene collocare il punto dato rispetto al punto triplo e al punto critico, prima di cercare la linea più vicina.

Un'ultima avvertenza riguarda l'aria aperta di {{pianeta}}. I diagrammi descrivono sostanze pure in equilibrio, mentre all'aperto l'acqua è a contatto con un'aria secchissima: un problema che chiede se l'acqua «può essere liquida» chiede di leggere il diagramma, uno che chiede quanto «resta liquida» chiede invece di confrontare la tensione di vapore con la pressione parziale del vapore nell'aria.

## Livello base {#base}

::: esercizio I nomi dei passaggi [base]
Dai il nome del passaggio di stato: il ghiaccio diventa acqua; il vapore acqueo diventa brina; l'anidride carbonica solida diventa gas; l'acqua diventa ghiaccio.
>>> soluzione
Fusione; brinamento; sublimazione; solidificazione.
:::

::: esercizio Fondere un secchio [base]
Quanto calore serve per fondere 2,5 chilogrammi di ghiaccio a zero gradi?
>>> soluzione
$2{,}5 \times 334 = 835$ kilojoule.
:::

::: esercizio Dal suolo all'acqua [base]
Quanto calore serve per portare un chilogrammo di ghiaccio da $-48$ gradi ad acqua a zero gradi?
>>> soluzione
$1 \times 2{,}05 \times 48 \approx 98$ kilojoule per scaldarlo, più 334 per fonderlo: circa 432 kilojoule.
:::

::: esercizio Il volume della bottiglia [base]
Una bottiglia chiusa contiene acqua e il suo vapore in equilibrio a 30 gradi. Quanto vale la pressione del vapore? E se si usasse una bottiglia di volume doppio, con ancora un poco d'acqua liquida sul fondo?
>>> soluzione
4,25 kilopascal in entrambi i casi: la tensione di vapore dipende soltanto dalla temperatura.
:::

::: esercizio Bollire nel laboratorio [base]
Perché nel laboratorio della colonia, a un bar, l'acqua bolle a circa cento gradi, mentre all'aperto su {{pianeta}} bollirebbe a circa diciannove?
>>> soluzione
Un liquido bolle quando la sua tensione di vapore eguaglia la pressione esterna. La tensione di vapore dell'acqua vale un bar a circa cento gradi e circa {{pmb|0}} millibar a circa diciannove.
:::

## Livello medio {#medio}

::: esercizio La tensione di vapore a 50 gradi [medio]
Partendo da 2,34 kilopascal a 20 gradi, con un'entalpia di vaporizzazione di 43,0 kilojoule per mole, stima la tensione di vapore dell'acqua a 50 gradi.
>>> soluzione
$\ln(P_2/2{,}34) = (43\,000/8{,}314)(1/293{,}15 - 1/323{,}15) \approx 1{,}638$: $P_2 \approx 2{,}34 \times 5{,}14 \approx 12{,}0$ kilopascal. Il valore tabulato è 12,35.
:::

::: esercizio L'entalpia dell'etanolo [medio]
L'etanolo ha una tensione di vapore di 5,95 kilopascal a 20 gradi e bolle a 78,3 gradi a 101,3 kilopascal. Calcola l'entalpia di vaporizzazione media.
>>> soluzione
$\Delta H = 8{,}314 \ln(101{,}3/5{,}95)/(1/293{,}15 - 1/351{,}45) \approx 8{,}314 \times 2{,}835/5{,}659\cdot10^{-4} \approx 41{,}6$ kilojoule per mole.
:::

::: esercizio La cima dell'Everest [medio]
Sulla cima dell'Everest la pressione è circa 0,337 bar. A che temperatura bolle l'acqua?
>>> soluzione
$1/T = 1/373{,}15 - (8{,}314/40\,700)\ln(0{,}337/1{,}013) \approx 0{,}0029048$: $T \approx 344{,}3$ kelvin, circa 71 gradi.
:::

::: esercizio Dal ghiaccio al vapore [medio]
Quanto calore serve per trasformare 0,50 chilogrammi di ghiaccio a $-20$ gradi in vapore a cento gradi, a un'atmosfera? Quale frazione serve per la sola vaporizzazione?
>>> soluzione
Ghiaccio da $-20$ a zero: 20,5 kilojoule; fusione: 167; acqua da zero a cento: 209; vaporizzazione: 1128,5. In tutto circa 1525 kilojoule, di cui il 74 per cento per la vaporizzazione.
:::

::: esercizio Il ghiaccio nel bicchiere [medio]
Si mettono 50 grammi di ghiaccio a zero gradi in 300 grammi d'acqua a 25 gradi, in un recipiente isolato. Il ghiaccio fonde tutto? Qual è la temperatura finale?
>>> soluzione
Raffreddare l'acqua a zero libererebbe $0{,}300 \times 4{,}18 \times 25 \approx 31{,}4$ kilojoule, più dei 16,7 necessari per la fusione: il ghiaccio fonde tutto. Dal bilancio $0{,}300 \times 4{,}18\,(25 - T) = 16{,}7 + 0{,}050 \times 4{,}18\,T$ si ottiene $T \approx 10$ gradi.
:::

::: esercizio L'umidità della cabina [medio]
Nella cabina di un veicolo, a 22 gradi, la pressione parziale del vapore acqueo vale 1,32 kilopascal. Qual è l'umidità relativa? A quale temperatura comincerà ad appannarsi un finestrino?
>>> soluzione
$1{,}32/2{,}63 \approx 0{,}50$: il 50 per cento. Il finestrino si appanna sotto il punto di rugiada, la temperatura alla quale la tensione di vapore vale 1,32 kilopascal: circa 11 gradi.
:::

::: esercizio Tre punti del diagramma [medio]
In quale stato si trova l'anidride carbonica a 25 gradi e 70 bar, a 25 gradi e 50 bar, a 40 gradi e 100 bar?
>>> soluzione
A 25 gradi la tensione di vapore del liquido vale 64,3 bar: a 70 bar è liquida, a 50 bar gassosa. A 40 gradi e 100 bar, oltre il punto critico, è un fluido supercritico.
:::

## Livello avanzato {#avanzato}

::: esercizio Fondere il ghiaccio con la pressione [avanzato]
La curva di fusione del ghiaccio ha una pendenza di circa $-135$ bar per grado. Quale pressione serve per fondere il ghiaccio a $-1$ grado? E a $-48$?
>>> soluzione
A $-1$ grado circa 135 bar. A $-48$ la pendenza costante darebbe circa 6500 bar, però la retta smette di valere molto prima. Il ghiaccio comune si trasforma in altre fasi cristalline prima, e il minimo della sua temperatura di fusione è circa $-22$ gradi a circa 2100 bar. A $-48$ gradi la pressione da sola non lo fonde.
:::

::: esercizio La brina dell'inverno polare [avanzato]
Nella notte polare il suolo perde per irraggiamento 30 watt per metro quadrato, compensati dal brinamento dell'anidride carbonica. Quanti chilogrammi brinano ogni giorno terrestre su un metro quadrato, e di quanti millimetri cresce la lastra?
>>> soluzione
$30 \times 86\,400/573\,000 \approx 4{,}5$ chilogrammi; con una densità di 1560, circa 2,9 millimetri al giorno.
:::

::: esercizio Il punto di brina [avanzato]
Il ghiaccio ha una tensione di vapore di 5,03 pascal a $-48$ gradi. Con un'entalpia di sublimazione di 51,1 kilojoule per mole, calcola la tensione di vapore a $-70$ gradi, il punto di brina tipico dell'aria di {{pianeta}}.
>>> soluzione
$\ln(P_2/5{,}03) = -(51\,100/8{,}314)(1/203{,}15 - 1/225{,}15) \approx -2{,}96$: $P_2 \approx 5{,}03 \times 0{,}052 \approx 0{,}26$ pascal.
:::

::: esercizio La regola di Trouton [avanzato]
Il cloroformio bolle a 61,2 gradi a un'atmosfera. Stima la sua entalpia di vaporizzazione con la regola di Trouton, con un'entropia di vaporizzazione di 87 joule per mole e per kelvin.
>>> soluzione
$\Delta H \approx 87 \times 334{,}35 \approx 29{,}1$ kilojoule per mole. Il valore misurato è 29,2.
:::

::: esercizio Sublimare o fondere [avanzato]
Confronta l'energia per ottenere un chilogrammo d'acqua da ghiaccio a $-48$ gradi in due modi: scaldandolo e fondendolo fino ad acqua a zero gradi, oppure scaldandolo a $-10$ gradi e sublimandolo, con un'entalpia di sublimazione di 2834 kilojoule per chilogrammo.
>>> soluzione
Primo modo: $2{,}05 \times 48 + 334 \approx 432$ kilojoule. Secondo modo: $2{,}05 \times 38 + 2834 \approx 2912$ kilojoule. La sublimazione costa quasi sette volte tanto.
:::
