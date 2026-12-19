---
id: m12
titolo: Quanto una copertura cambia il clima
sottotitolo: Dall'area coperta ai gradi di temperatura
tipo: stima
livello: applica
minuti: 50
luogo: minore:affioramento
concetti: albedo; bilancio radiativo; copertura vegetale; retroazione negativa
fonti: quaderno dell'albedo di {{colonia}}, stime della sesta stagione; Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Bilancio
c-albp: 100*albedo
c-fluxp: 100*flux
---

L'affioramento basaltico presso il sentiero orientale porta una serie di chiazze di copertura di tutte e tre le classi, e serve da campione di riferimento per le stime.

## Lo schema della stima {#schema}

| Passo | Operazione |
|---|---|
| 1 | misurare l'area della copertura e la sua riflettanza |
| 2 | calcolare la variazione dell'albedo di superficie |
| 3 | trasferirla all'albedo planetario |
| 4 | applicare la sensibilità di 0,898 kelvin per centesimo |

Il terzo passo richiede un'ipotesi sulle nubi, e il programma assume che il loro contributo resti invariato quando la copertura cambia.

| Grandezza | Relazione |
|---|---|
| variazione dell'albedo di superficie | $\Delta A=\Delta\alpha\,(A_{cop}-A_{suolo})$ |
| variazione della temperatura di equilibrio | $\Delta T=-\Delta A\,T_{eq}/(4(1-A))$ |

La seconda relazione vale per variazioni piccole, e il quaderno dell'albedo prescrive il calcolo diretto quando la variazione di albedo supera 0,05.

## Le stime per classe {#classi}

| Classe | Riflettanza | Differenza dal suolo | Effetto per ogni centesimo di area |
|---|---|---|---|
| scura | 0,16 | più 0,05 | meno 0,045 kelvin |
| intermedia | 0,27 | più 0,16 | meno 0,144 |
| pallida | 0,42 | più 0,31 | meno 0,278 |

L'ultima riga è sei volte la prima, e questo rapporto spiega perché il programma segua la copertura pallida con più attenzione delle altre due.

| Scenario | Variazione di area | Variazione di albedo | Variazione di temperatura |
|---|---|---|---|
| la copertura scura raddoppia | più 0,09 | più 0,0045 | meno 0,41 kelvin |
| la copertura pallida raddoppia | più 0,10 | più 0,0310 | meno 2,83 |
| tutte e tre raddoppiano | più 0,33 | più 0,0541 | meno 5,00 |
| la copertura scompare | meno 0,33 | meno 0,0541 | più 4,73 |

Le ultime due righe hanno valori diversi in modulo, perché la relazione fra albedo e temperatura non è lineare, e per variazioni di questa ampiezza il calcolo diretto sostituisce la derivata.

## Il confronto con la variazione osservata {#osservata}

| Grandezza | Valore |
|---|---|
| variazione dell'area coperta fra massimo e minimo dell'anno | 0,19 |
| variazione dell'albedo di superficie | 0,0270 |
| variazione della temperatura di equilibrio | 2,39 kelvin |
| incertezza sulla temperatura media | 0,5 |

La terza riga supera la quarta di quasi cinque volte, e per questo il programma considera il segnale reale.

| Contributo alla variazione osservata | Variazione di area | Contributo all'albedo |
|---|---|---|
| copertura scura | meno 0,04 | più 0,0020 |
| copertura intermedia | meno 0,07 | più 0,0112 |
| copertura pallida | meno 0,08 | più 0,0248 |
| brina | più 0,02 | meno 0,0110 |
| somma | non applicabile | più 0,0270 |

La terza riga fornisce da sola 0,0248, cioè più dell'intera variazione netta, perché l'aumento della brina nella stagione fredda agisce in verso opposto: la classificazione delle tonalità conta quindi più della misura dell'area totale.

## I limiti della stima {#limiti}

| Ipotesi | Validità |
|---|---|
| le nubi non cambiano con la copertura | non verificata |
| la riflettanza media di classe è costante | approssimata, varia con l'ora |
| l'albedo di superficie si somma linearmente | esatta, è una media pesata |
| la temperatura segue il bilancio radiativo | valida sulla media annuale |

La prima riga è la lacuna principale, perché una copertura vegetale più estesa potrebbe aumentare l'evaporazione e con essa la nuvolosità.

| Effetto possibile delle nubi | Segno | Ampiezza stimata |
|---|---|---|
| maggiore evaporazione, più nubi | aumenta l'albedo | non misurata |
| nubi più basse e più calde | riduce l'emissione | non misurata |
| somma | contestata | non misurata |

Tutte e tre le righe restano senza misura, e il programma dichiara questa come la maggiore incertezza delle proprie stime.

## Le stime per le altre superfici {#altre}

| Superficie | Riflettanza | Differenza dal suolo | Effetto per ogni centesimo di area |
|---|---|---|---|
| croste chiare | 0,51 | più 0,40 | meno 0,359 kelvin |
| brina | 0,66 | più 0,55 | meno 0,494 |

La seconda riga è l'effetto maggiore di tutte le superfici del pianeta, e il quaderno dell'albedo annota che la brina stagionale agisce quindi in verso opposto al ritiro della vegetazione.

| Contributo nella stagione fredda | Variazione di area | Contributo all'albedo |
|---|---|---|
| ritiro della vegetazione | meno 0,19 | meno 0,038 |
| comparsa della brina | più 0,02 | più 0,011 |
| somma netta | non applicabile | meno 0,027 |

L'ultima riga è la variazione osservata, e mostra che la brina compensa poco più di un quarto dell'effetto del ritiro.

## Il controllo con la temperatura misurata {#controllo}

| Stagione | Albedo di superficie | Temperatura calcolata | Temperatura misurata |
|---|---|---|---|
| prima | 0,2206 | 10,52 gradi | 10,18 |
| seconda | 0,2242 | 10,19 | 9,91 |
| terza | 0,2143 | 11,07 | 9,53 |
| quarta | 0,2237 | 10,24 | 10,05 |
| quinta | 0,2190 | 10,66 | 9,73 |
| sesta | 0,2289 | {{Tc|2}} | {{Tc|2}} |

Le due colonne finali differiscono fino a 1,54 gradi, e la ragione è che il calcolo usa il contributo delle nubi della sesta stagione per tutte le righe.

| Fonte della differenza | Contributo |
|---|---|
| variazione del contributo delle nubi | fino a 1,4 gradi |
| incertezza sull'albedo di superficie | 0,36 |
| incertezza sulla temperatura misurata | 0,5 |

La prima riga rende conto della maggior parte dello scarto, e il quaderno dell'albedo lo cita come la ragione per cui le stime di temperatura vanno fatte con l'albedo planetario invece che con quello di superficie.

## Domande {#esercizi}

::: esercizio L'effetto di un centesimo [base]
Calcola l'effetto sulla temperatura di un centesimo di area coperto da vegetazione pallida.
>>> soluzione
$\Delta A=0{,}01\cdot(0{,}42-0{,}11)=0{,}0031$, quindi $\Delta T=-0{,}0031\cdot89{,}8=-0{,}278$ kelvin.
:::

::: esercizio Il raddoppio della copertura pallida [medio]
Calcola l'effetto del raddoppio della copertura pallida dalla sua area attuale.
>>> soluzione
L'area passa da 0,10 a 0,20, quindi $\Delta A=0{,}10\cdot0{,}31=0{,}0310$ e la derivata dà $\Delta T=-0{,}0310\cdot89{,}8=-2{,}78$ kelvin, che il calcolo diretto corregge a meno 2,83.
:::

::: esercizio Perché la derivata basta quasi sempre [avanzato]
Perché la derivata dà risultati accettabili per le variazioni osservate e non per gli scenari estremi?
>>> soluzione
Perché la relazione fra albedo e temperatura di equilibrio è una radice quarta, quindi la derivata è una buona approssimazione solo finché la variazione di albedo resta piccola rispetto a $1-A$, che su {{pianeta}} vale 0,7191. Per la variazione stagionale di 0,0270 il rapporto vale il quattro per cento e la derivata sbaglia di tre centesimi di kelvin. Per lo scenario della scomparsa della copertura, con 0,0541, il rapporto vale il sette e mezzo per cento, la derivata darebbe 4,86 kelvin contro i 4,73 del calcolo diretto, e l'errore del tre per cento supera la precisione con cui il programma riporta le proprie stime.
:::

## Fonti {#fonti}

Quaderno dell'albedo di {{colonia}}, stime della sesta stagione. Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Bilancio.
