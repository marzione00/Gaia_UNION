---
id: m05
titolo: Le meteoriti dell'avamposto Mori
sottotitolo: Laboratorio sulla densità di sei frammenti di meteorite raccolti sul ghiaccio azzurro; masse e volumi misurati, la retta per l'origine scelta con i minimi quadrati, gli scarti che rivelano un frammento anomalo, la mediana dei rapporti che resiste al dato strano e i pesi che cambiano il risultato
tipo: laboratorio
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: minimi quadrati e proiezione ortogonale; mediana e media come scelte ottime; grandezze, unità e scale; norme e distanze
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Tre misure, due parametri e una proiezione», «Attribuire alle misure pesi diversi» e «Una sede centrale: mediana oppure media», e problema AV-P02.03; per la densità delle condriti ordinarie, intorno a 3,3–3,4 g/cm³, le misure pubblicate da Britt e Consolmagno (2003); i frammenti e le misure sono di fantasia
---
## Sassi scuri sul ghiaccio azzurro {#ghiaccio}

All'Excubitorium Mori, a 1,7 km dalla colonia {{colonia}}, sette ricercatori studiano le meteoriti che il vento porta allo scoperto sul ghiaccio azzurro. Il vento consuma lentamente la superficie del ghiaccio, e le pietre cadute dal cielo in tempi lunghissimi, prima disperse nello spessore, restano in superficie, scure sul fondo chiaro. Sulla Terra la stessa cosa accade in alcune zone dell'Antartide, dove si raccoglie gran parte delle meteoriti conosciute. Brunella Zanardelli ha portato in laboratorio sei frammenti, e la classe di Romilda Ferracuti deve stimarne la densità, uno dei primi dati con cui si classifica una meteorite.

## Le misure {#misure}

Ogni frammento viene pesato su una bilancia di precisione, poi immerso in un recipiente graduato, nel laboratorio riscaldato, per misurarne il volume dall'innalzamento del liquido. Fosca Benvenuti fissa le unità prima di scrivere: grammi per le masse, centimetri cubi per i volumi, quindi grammi al centimetro cubo per la densità. I risultati sono questi:

| frammento | volume (cm³) | massa (g) | rapporto massa/volume |
|---|---|---|---|
| 1 | 10,0 | 33,8 | 3,38 |
| 2 | 15,0 | 49,9 | 3,33 |
| 3 | 20,0 | 67,4 | 3,37 |
| 4 | 25,0 | 83,2 | 3,33 |
| 5 | 30,0 | 101,0 | 3,37 |
| 6 | 12,0 | 30,1 | 2,51 |

## Una retta per l'origine {#retta}

Se tutti i frammenti hanno la stessa densità $\rho$, la massa è proporzionale al volume: $m=\rho V$. Romilda sottolinea che il modello è una retta passante per l'origine, perché un volume nullo ha massa nulla: un termine costante, come quello di una retta qualsiasi, sarebbe privo di significato fisico. I sei punti non stanno esattamente su una retta, e bisogna dichiarare come misurare gli scarti.

Con il criterio dei minimi quadrati si sceglie $\rho$ in modo da rendere minima la somma dei quadrati degli scarti verticali, $\sum(m_i-\rho V_i)^2$. Le masse formano un vettore con sei coordinate, i volumi un altro, e le previsioni $\rho V$ stanno tutte su una retta nello spazio a sei dimensioni. La previsione migliore è la proiezione perpendicolare del vettore delle masse su quella retta, e la condizione di perpendicolarità del residuo al vettore dei volumi dà
$$\rho=\frac{\sum m_iV_i}{\sum V_i^2}.$$
Con tutti e sei i frammenti la classe ottiene $\rho\approx3{,}30$ g/cm³.

## Gli scarti {#scarti}

Prima di fidarsi del numero, Romilda chiede di guardare gli scarti, cioè le differenze fra le masse misurate e quelle previste. Per i primi cinque frammenti sono positivi e compresi fra 0,4 e 1,9 g. Per il sesto vale circa $-9{,}5$ g, molto più grande degli altri e di segno opposto. Fosca nota anche che i primi cinque scarti hanno tutti lo stesso segno: la retta passa sotto quasi tutti i punti, trascinata in basso da un solo frammento.

Brunella esamina il sesto frammento con la lente e trova la spiegazione. È poroso, con fessure riempite di ghiaccio, che pesa poco più di un quarto della roccia a parità di volume. Il dato è corretto: è una meteorite alterata, diversa dalle altre, e la sua densità media racconta un'altra storia.

Senza il sesto frammento la stima diventa $\rho\approx3{,}35$ g/cm³, e gli scarti dei cinque frammenti, compresi fra $-0{,}6$ e $+0{,}4$ g, cambiano segno in modo irregolare, come ci si aspetta da errori di misura casuali. La somma dei loro quadrati scende da circa 97 a meno di 1. Brunella ricorda che le condriti ordinarie, le meteoriti rocciose più comuni, hanno densità intorno a 3,3–3,4 g/cm³: i cinque frammenti sono compatibili con questa classe.

## La mediana dei rapporti {#mediana}

Fosca propone un'altra strada, che evita di decidere quali frammenti escludere: calcolare il rapporto fra massa e volume di ciascun frammento e prenderne la mediana. I sei rapporti, ordinati, sono 2,51, 3,33, 3,33, 3,37, 3,37, 3,38, e la mediana sta fra il terzo e il quarto, circa 3,35. La media dei sei rapporti, invece, vale circa 3,21, abbassata dal frammento poroso.

Romilda spiega la differenza. La media è la scelta che rende minima la somma dei quadrati delle distanze dai dati, e un dato lontano pesa con il quadrato della sua distanza. La mediana rende minima la somma delle distanze, e un dato lontano pesa soltanto quanto la sua distanza, senza poter trascinare il risultato oltre i dati centrali. Per questo la mediana resiste a un dato anomalo. Il prezzo è che la mediana ignora quanto sia lontano il dato strano e tace sull'anomalia, che gli scarti invece mostrano.

## Pesi diversi {#pesi}

Lamberto Lucchesini, che ha tarato il recipiente graduato, osserva che il volume si legge con un errore di circa mezzo centimetro cubo, lo stesso per tutti i frammenti. Per un frammento di 10 cm³ è il 5%, per uno di 30 cm³ meno del 2%. Le misure dei frammenti grandi sono quindi più affidabili, in proporzione. Il criterio dei minimi quadrati con la retta per l'origine dà già più importanza ai frammenti grandi, perché i loro volumi pesano con il quadrato nella formula.

Fosca prova il criterio opposto, in cui ogni frammento conta allo stesso modo in proporzione: si rendono minimi i quadrati degli scarti relativi, divisi per il volume. Il risultato è la media dei rapporti, 3,21 con tutti e sei i frammenti. Romilda fa notare che due criteri ragionevoli danno risultati diversi, 3,30 e 3,21, e che la scelta dei pesi fa parte del modello, da dichiarare accanto al risultato. Senza il frammento poroso, i due criteri danno entrambi circa 3,35: quando i dati sono coerenti, il criterio conta poco.

## Quanto è precisa la densità {#precisione}

Brunella chiede infine con quante cifre scrivere il risultato. I rapporti dei cinque frammenti regolari stanno fra 3,33 e 3,38, e la loro mediana e la stima dei minimi quadrati coincidono a 3,35. Fosca propone di scrivere $3{,}35\pm0{,}03$ g/cm³, metà dell'intervallo occupato dai rapporti, e Romilda approva la scelta come stima prudente, ricordando che con più frammenti l'incertezza della stima diminuirebbe. Lamberto aggiunge che il recipiente graduato è stato tarato con acqua alla temperatura del laboratorio: se la taratura avesse un errore sistematico, tutti i volumi sarebbero sbagliati nella stessa direzione, e nessuna media lo correggerebbe.

## Che cosa resta {#bilancio}

Un modello di proporzionalità è una retta per l'origine, e i minimi quadrati scelgono il coefficiente proiettando il vettore delle misure sulla retta delle previsioni. Gli scarti vanno sempre guardati: uno scarto molto grande e di segno opposto, o scarti tutti dello stesso segno, segnalano che qualcosa non va nel modello o nei dati. La mediana resiste ai dati anomali, la media li segue. Pesi diversi danno risultati diversi quando i dati non sono coerenti, e la scelta va dichiarata. Brunella registra cinque condriti con densità 3,35 g/cm³ e un frammento alterato da studiare a parte.

## Domande di controllo {#controllo}

::: esercizio La formula della retta per l'origine [medio]
Con i soli frammenti 1, 3 e 5, calcola $\rho=\sum m_iV_i/\sum V_i^2$.
>>> soluzione
$\sum m_iV_i=338+1348+3030=4716$, $\sum V_i^2=100+400+900=1400$, $\rho\approx3{,}37$ g/cm³.
:::

::: esercizio La mediana di sette rapporti [medio]
Un settimo frammento ha rapporto 7,8, quello di una meteorite ferrosa. Come cambiano la mediana e la media dei sette rapporti rispetto ai sei precedenti?
>>> soluzione
Ordinati: 2,51, 3,33, 3,33, 3,37, 3,37, 3,38, 7,8: la mediana è 3,37, quasi invariata. La media passa da circa 3,21 a circa 3,87.
:::

::: esercizio Il perché della perpendicolarità [medio]
Verifica che, con i cinque frammenti e $\rho=3{,}353$, la somma $\sum(m_i-\rho V_i)V_i$ è quasi zero, e spiega che cosa significa geometricamente.
>>> soluzione
Gli scarti sono circa 0,27, $-0{,}40$, 0,34, $-0{,}63$, 0,41, e la somma pesata con i volumi è $2{,}7-6{,}0+6{,}8-15{,}8+12{,}3\approx0$. Il vettore degli scarti è perpendicolare al vettore dei volumi: la previsione è la proiezione perpendicolare delle masse sulla retta delle previsioni.
:::
