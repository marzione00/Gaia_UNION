---
id: m05
titolo: Le serie di copertura e temperatura
sottotitolo: Sei stagioni di immagini, albedometri e termometri
tipo: dati
livello: applica
minuti: 60
luogo: sito:stazione
concetti: copertura vegetale; albedo; produttività primaria; retroazione negativa
fonti: quaderno dell'albedo di {{colonia}}, serie strumentali; conto delle stagioni di crescita tenuto a {{villaggio}}; Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Bilancio
c-albp: 100*albedo
c-fluxp: 100*flux
---

La stazione principale sorge sul bordo del pianoro, dove convergono le linee dei dodici albedometri e l'archivio delle immagini in tre bande.

## Le serie disponibili {#serie}

| Serie | Grandezza | Cadenza | Estensione |
|---|---|---|---|
| immagini in tre bande | copertura per classe di tonalità | dieci giorni | sei stagioni |
| albedometri | albedo di superficie, dodici punti | continua | sei stagioni |
| fotometro orbitale | albedo planetario | una per rotazione | sei stagioni |
| termometri | temperatura dell'aria, dodici punti | continua | sei stagioni |
| conto del villaggio | inizio e fine della crescita | annuale | molte generazioni |

L'ultima riga è l'unica serie anteriore all'arrivo del programma, e viene usata con il consenso di {{villaggio}} come controllo indipendente sulle date di inizio della crescita.

## La tabella delle stagioni {#stagioni}

| Stagione | Copertura totale | Albedo di superficie | Contributo delle nubi | Albedo planetario | Temperatura media |
|---|---|---|---|---|---|
| prima | 0,29 | 0,2206 | 0,0558 | 0,2764 | 10,18 gradi |
| seconda | 0,31 | 0,2242 | 0,0560 | 0,2802 | 9,91 |
| terza | 0,26 | 0,2143 | 0,0708 | 0,2851 | 9,53 |
| quarta | 0,30 | 0,2237 | 0,0550 | 0,2787 | 10,05 |
| quinta | 0,28 | 0,2190 | 0,0634 | 0,2824 | 9,73 |
| sesta | 0,33 | 0,2289 | 0,0520 | {{albedo|4}} | {{Tc|2}} |

Le colonne seconda e terza crescono insieme, perché nelle stagioni di questa serie la copertura pallida è aumentata più di quella scura.

| Coppia di grandezze | Coefficiente di correlazione |
|---|---|
| copertura totale e albedo di superficie | più 0,98 |
| albedo planetario e temperatura media | meno 0,93 |
| copertura totale e temperatura media | più 0,55 |
| copertura pallida e albedo di superficie | più 0,96 |

La seconda riga ha il segno atteso dal bilancio radiativo, e la terza è troppo debole per essere interpretata con sei soli punti.

## La composizione della copertura {#composizione}

| Stagione | Scura | Intermedia | Pallida |
|---|---|---|---|
| prima | 0,08 | 0,13 | 0,08 |
| seconda | 0,09 | 0,13 | 0,09 |
| terza | 0,08 | 0,11 | 0,07 |
| quarta | 0,08 | 0,13 | 0,09 |
| quinta | 0,08 | 0,12 | 0,08 |
| sesta | 0,09 | 0,14 | 0,10 |

La colonna della copertura scura varia pochissimo, e il quaderno dell'albedo annota che l'intera variazione dell'albedo di superficie proviene dalle altre due classi.

| Classe | Variazione fra minimo e massimo | Contributo alla variazione di albedo |
|---|---|---|
| scura | 0,01 | 0,0005 |
| intermedia | 0,03 | 0,0048 |
| pallida | 0,03 | 0,0093 |
| somma | non applicabile | 0,0146 |

L'ultima riga rende conto per intero della variazione osservata dell'albedo di superficie, pari a 0,0146 fra la terza e la sesta stagione.

## Le anomalie della serie {#anomalie}

| Stagione | Anomalia | Spiegazione accertata |
|---|---|---|
| terza | albedo planetario massimo con copertura minima | copertura nuvolosa al massimo del periodo |
| quarta | ripresa rapida della copertura intermedia | due anni consecutivi di crescita lunga |
| quinta | disaccordo fra due albedometri vicini | uno strumento fuori livella |

La prima riga mostra perché le due serie di albedo vadano tenute distinte: l'albedo planetario risente delle nubi molto più della copertura.

| Grandezza nella terza stagione | Valore |
|---|---|
| copertura nuvolosa media | 0,27 |
| contributo delle nubi all'albedo | 0,0708 |
| albedo di superficie | 0,2143 |
| albedo planetario | 0,2851 |

L'ultima riga è la somma delle due precedenti, e il quaderno annota che quella stagione resta il massimo della serie nonostante la copertura vegetale minima.

## Il confronto con il conto del villaggio {#villaggio}

| Stagione | Inizio della crescita secondo le immagini | Secondo il conto del villaggio | Differenza |
|---|---|---|---|
| prima | giorno 112 | giorno 108 | 4 giorni |
| seconda | 104 | 101 | 3 |
| terza | 131 | 126 | 5 |
| quarta | 98 | 96 | 2 |
| quinta | 119 | 115 | 4 |
| sesta | 95 | 94 | 1 |

Le differenze sono tutte dello stesso segno, e la spiegazione è che il conto del villaggio registra la ripresa sui terrazzamenti esposti mentre le immagini la rilevano sulla media del pianeta.

| Grandezza | Valore |
|---|---|
| differenza media | 3,2 giorni |
| deviazione standard | 1,5 |
| correlazione fra le due serie | più 0,99 |

L'ultima riga rende il conto del villaggio utilizzabile come estensione all'indietro della serie strumentale, e il programma lo cita in questa forma nelle proprie relazioni.

## La qualità delle serie {#qualita}

| Serie | Dati mancanti | Causa |
|---|---|---|
| immagini in tre bande | 4 per cento | passaggi con nuvolosità totale |
| albedometri | 2 per cento | manutenzione |
| fotometro orbitale | 1 per cento | perdita di assetto |
| termometri | meno dell'uno per cento | nessuna causa sistematica |

La prima riga ha una causa correlata con la grandezza misurata, e il quaderno dell'albedo annota che le immagini mancanti cadono nei periodi più nuvolosi invece che a caso.

| Trattamento dei dati mancanti | Metodo |
|---|---|
| immagini | interpolazione fra i due passaggi adiacenti |
| albedometri | esclusione dalla media di quel giorno |
| fotometro | esclusione |
| termometri | interpolazione oraria |

La prima riga introduce una distorsione che il programma dichiara, perché interpolare fra due passaggi sereni attribuisce al periodo nuvoloso una copertura stimata sulle condizioni serene.

## Il contributo delle singole stazioni {#stazioni}

| Stazione | Classe rappresentata | Peso nella media |
|---|---|---|
| pianoro e faro | basalto nudo | 0,54 |
| versante orientale e conca alta | copertura intermedia | 0,14 |
| conca settentrionale | copertura pallida | 0,10 |
| terrazza orientale | copertura scura | 0,09 |
| piana occidentale, due stazioni | croste chiare | 0,07 |
| alta valle | brina | 0,06 |

La terza riga ha una sola stazione per una classe che pesa 0,10, e la relazione della sesta stagione ne chiede una seconda.

| Classe | Stazioni | Incertezza sulla riflettanza di classe |
|---|---|---|
| basalto nudo | 3 | 0,003 |
| copertura intermedia | 2 | 0,005 |
| copertura pallida | 1 | 0,009 |
| copertura scura | 2 | 0,005 |
| croste chiare | 2 | 0,006 |
| brina | 2 | 0,007 |

La terza riga è il punto debole della rete, e poiché la copertura pallida contribuisce per i due terzi alla variazione stagionale, la sua incertezza domina quella della media pesata.

## Le serie di temperatura {#temperature}

| Stazione | Temperatura media della sesta stagione | Scostamento dalla media planetaria |
|---|---|---|
| pianoro della colonia | 10,2 gradi | più 0,4 |
| faro settentrionale | 8,1 | meno 1,7 |
| versante orientale | 11,4 | più 1,6 |
| conca settentrionale | 9,1 | meno 0,7 |
| terrazzamenti del villaggio | 12,0 | più 2,2 |
| alta valle | 4,3 | meno 5,5 |

L'ultima riga è la stazione più fredda e si trova mille metri più in alto delle altre, e il quaderno dell'albedo annota che la brina stagionale vi dura tre volte più a lungo.

| Grandezza | Valore |
|---|---|
| differenza fra la stazione più calda e la più fredda | 7,7 kelvin |
| gradiente verticale misurato | 5,8 kelvin per chilometro |
| contributo dell'esposizione | fino a 1,9 kelvin |
| media pesata sulle dodici stazioni | {{Tc|2}} gradi |

La quarta riga coincide con la temperatura media del pianeta, e il programma la usa come controllo della rappresentatività della rete.

## Domande {#esercizi}

::: esercizio La correlazione attesa [base]
Perché albedo planetario e temperatura media hanno correlazione negativa?
>>> soluzione
Perché un albedo maggiore riduce il flusso assorbito, quindi la temperatura di equilibrio: la relazione del bilancio radiativo dà meno 0,898 kelvin per centesimo di albedo.
:::

::: esercizio Il contributo delle classi [medio]
Verifica il contributo della copertura pallida alla variazione di albedo.
>>> soluzione
La variazione di area vale 0,03 e la differenza di riflettanza rispetto al suolo nudo vale $0{,}42-0{,}11=0{,}31$, quindi il contributo vale $0{,}03\cdot0{,}31=0{,}0093$.
:::

::: esercizio La terza stagione [avanzato]
Perché la terza stagione presenta insieme la copertura minima e l'albedo planetario massimo?
>>> soluzione
Perché le due grandezze rispondono a cause diverse. La copertura minima riduce l'albedo di superficie a 0,2143, cioè 0,0146 sotto il valore della sesta stagione. La copertura nuvolosa di quella stagione vale però 0,27 contro il valore di 0,19 della sesta, e ciascun centesimo di nuvolosità contribuisce circa 0,0026 all'albedo planetario, quindi le nubi aggiungono 0,0708 invece di 0,0520. La somma dà 0,2851, il massimo della serie. Il caso mostra che l'albedo planetario non misura la copertura vegetale, e per questo il programma mantiene le due serie separate.
:::

## Fonti {#fonti}

Quaderno dell'albedo di {{colonia}}, serie strumentali di sei stagioni locali. Conto delle stagioni di crescita tenuto a {{villaggio}}, usato con il consenso del villaggio. Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Bilancio.
