---
id: m09
titolo: Perché il punto di equilibrio è stabile
sottotitolo: Il segno della derivata e il verso della correzione
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: punto di equilibrio; stabilità; retroazione negativa; modello Daisyworld
fonti: quaderno dell'albedo di {{colonia}}, appunti di modellistica; A. J. Watson e J. E. Lovelock, Biological homeostasis of the global environment, Tellus B, 1983; Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Daisyworld
c-albp: 100*albedo
---

L'arco naturale sul crinale meridionale offre l'unico riparo ombroso del versante, e vi si tengono le sessioni di modellistica nelle ore centrali del giorno.

## Che cosa si dimostra {#enunciato}

Si vuole mostrare che il punto in cui le due coperture coesistono è stabile, cioè che una perturbazione della temperatura viene seguita da una correzione di segno opposto.

| Elemento | Contenuto |
|---|---|
| ipotesi | due coperture con albedo diversa, stessa curva di crescita |
| ipotesi | temperatura locale data dalla relazione con il parametro di trasporto |
| tesi | il punto di coesistenza è stabile |
| strumento | segno della derivata dell'albedo rispetto alla temperatura |

La quarta riga è il cuore della dimostrazione, perché la stabilità dipende dal solo segno di quella derivata.

## I passi {#passi}

| Passo | Contenuto |
|---|---|
| 1 | la temperatura locale della copertura scura supera quella della pallida di 7,57 kelvin |
| 2 | la crescita dipende dallo scostamento dall'ottimo attraverso una parabola |
| 3 | se la temperatura sale, la pallida si avvicina all'ottimo e la scura se ne allontana |
| 4 | quindi l'area pallida cresce e quella scura cala |
| 5 | l'albedo planetario sale |
| 6 | la temperatura di equilibrio cala |

Il sesto passo chiude il ragionamento, perché la variazione finale ha segno opposto a quella iniziale.

Il primo passo discende dalla relazione

$$T_i^4=q\,(A_p-A_i)+T_{eq}^4$$

che con $q=2{,}0\times10^{9}$ e le due albedo 0,16 e 0,42 dà 261,81 e 254,24 kelvin a partire da un albedo planetario di {{albedo|4}}.

| Grandezza | Copertura scura | Copertura pallida |
|---|---|---|
| albedo | 0,16 | 0,42 |
| temperatura locale | 261,81 kelvin | 254,24 |
| scostamento dall'ottimo | 0,79 gradi | 8,36 |
| crescita | 0,998 | 0,772 |

La terza riga mostra che a questa temperatura la copertura scura sta quasi all'ottimo, e questo spiega perché il punto di coesistenza richieda una temperatura più alta.

## Il calcolo del segno {#segno}

| Perturbazione | Effetto sulla copertura scura | Sulla pallida | Sull'albedo | Sulla temperatura |
|---|---|---|---|---|
| più 2 kelvin | crescita da 0,998 a 0,995 | da 0,772 a 0,868 | sale | cala |
| meno 2 kelvin | crescita da 0,998 a 0,975 | da 0,772 a 0,650 | cala | sale |

Le due righe hanno effetti opposti sull'albedo, e la causa è che la parabola della crescita è simmetrica attorno all'ottimo mentre le due coperture si trovano su lati diversi di esso.

| Condizione per la stabilità | Verifica su {{pianeta}} |
|---|---|
| le due coperture stanno su lati opposti dell'ottimo | sì al punto di coesistenza |
| la derivata dell'albedo rispetto alla temperatura è positiva | sì, dal calcolo del segno |
| la derivata della temperatura rispetto all'albedo è negativa | sì, meno 89,8 kelvin per unità |
| il prodotto delle due derivate è negativo | sì, quindi retroazione negativa |

L'ultima riga è il criterio generale, e il quaderno dell'albedo annota che vale per qualunque sistema con due grandezze accoppiate.

## Dove la dimostrazione si ferma {#limiti}

| Fatto | Conseguenza |
|---|---|
| vale al punto di coesistenza | fuori da esso una copertura è assente |
| vale per la stabilità locale | non dice nulla su perturbazioni grandi |
| assume la stessa curva di crescita | con curve diverse il segno può cambiare |
| assume il parametro di trasporto costante | sul pianeta reale dipende dalla circolazione |

La seconda riga è la limitazione più importante, perché il collasso oltre la luminosità 1,38 è proprio una perturbazione grande che la dimostrazione non copre.

| Tipo di stabilità | Contenuto | Dimostrato |
|---|---|---|
| locale | piccole perturbazioni rientrano | sì |
| globale | qualunque perturbazione rientra | no |
| strutturale | piccoli cambi dei parametri non cambiano l'esito | parzialmente, dal confronto fra valori di $q$ |

L'ultima riga è stata verificata numericamente per tre valori del parametro di trasporto, e il quaderno annota che una verifica su tre valori non costituisce una dimostrazione.

## Un controllo numerico della stabilità {#controllo}

| Perturbazione imposta | Albedo dopo una unità di tempo | Dopo dieci | Dopo cento |
|---|---|---|---|
| più 2 kelvin | 0,2056 | 0,2074 | 0,2050 |
| meno 2 kelvin | 0,2044 | 0,2029 | 0,2050 |
| più 5 kelvin | 0,2065 | 0,2103 | 0,2050 |
| meno 5 kelvin | 0,2035 | 0,2003 | 0,2050 |

L'ultima colonna è identica in tutte e quattro le righe, e questo è il risultato che la dimostrazione prevede: il sistema torna allo stesso equilibrio da qualunque perturbazione piccola.

| Grandezza | Valore |
|---|---|
| albedo di equilibrio | 0,2050 |
| temperatura di equilibrio | 16,34 gradi |
| tempo di rientro per una perturbazione di 2 kelvin | 38 unità |
| tempo di rientro per una di 5 kelvin | 61 |

La quarta riga supera la terza del sessanta per cento, e il quaderno dell'albedo annota che il tempo di rientro cresce con l'ampiezza della perturbazione perché le aree devono spostarsi di più.

## Il criterio generale {#criterio}

| Sistema a due grandezze | Condizione di stabilità |
|---|---|
| temperatura e albedo | prodotto delle derivate incrociate negativo |
| temperatura e vapore acqueo | prodotto positivo, instabile e amplificante |
| temperatura e ghiaccio | prodotto positivo |
| temperatura e alterazione delle rocce | prodotto negativo |

La prima e la quarta riga sono retroazioni negative, le altre due positive, e il criterio distingue le une dalle altre con il solo segno del prodotto.

| Retroazione | Derivata dell'effetto sulla temperatura | Derivata della temperatura sull'effetto | Prodotto |
|---|---|---|---|
| albedo nel modello | positiva | negativa | negativo |
| vapore acqueo | positiva | positiva | positivo |
| ghiaccio e albedo | negativa | negativa | positivo |

L'ultima riga ha entrambe le derivate negative e prodotto positivo, e questo mostra che il segno del prodotto conta mentre quello dei fattori presi separatamente no.

## Il ruolo della curva di crescita {#curva}

| Proprietà della curva | Conseguenza per la dimostrazione |
|---|---|
| simmetria attorno all'ottimo | le due coperture reagiscono in modo speculare |
| annullamento a diciassette gradi e mezzo | definisce l'intervallo di crescita |
| massimo unico | un solo punto di coesistenza |
| derivata nulla all'ottimo | la copertura all'ottimo è insensibile a piccole variazioni |

L'ultima riga spiega perché la copertura scura, che a {{Tc|2}} gradi sta quasi all'ottimo, cambi poco mentre la pallida cambia molto.

| Temperatura locale | Crescita della copertura | Derivata della crescita |
|---|---|---|
| 14 gradi, all'ottimo | 1,000 | nulla |
| 11 gradi | 0,971 | 0,0196 per grado |
| 8 gradi | 0,882 | 0,0392 |
| 5 gradi | 0,736 | 0,0588 |

L'ultima colonna cresce in modo lineare con lo scostamento, perché la curva è una parabola, e questo rende la copertura più lontana dall'ottimo anche la più sensibile alla temperatura.

## Domande {#esercizi}

::: esercizio Il primo passo [base]
Calcola la differenza fra le temperature locali delle due coperture.
>>> soluzione
$261{,}81-254{,}24=7{,}57$ kelvin.
:::

::: esercizio Il segno del prodotto [medio]
Perché il prodotto delle due derivate deve essere negativo?
>>> soluzione
Perché un prodotto negativo significa che un aumento di temperatura produce, attraverso l'albedo, una diminuzione di temperatura: la correzione si oppone alla perturbazione, che è la definizione di retroazione negativa. Su {{pianeta}} la prima derivata è positiva e la seconda vale meno 89,8 kelvin per unità di albedo.
:::

::: esercizio Stabilità locale e globale [avanzato]
Perché la dimostrazione non esclude il collasso osservato oltre la luminosità 1,38?
>>> soluzione
Perché riguarda la stabilità locale, cioè la risposta a perturbazioni piccole attorno al punto di equilibrio. Il collasso corrisponde invece a una variazione del parametro di controllo che porta la temperatura locale di entrambe le coperture fuori dall'intervallo di crescita: a quel punto le aree vanno a zero e il sistema abbandona il ramo stabile. Un criterio di stabilità locale non dice dove quel ramo finisca, e per individuare il limite occorre risolvere il modello su tutto l'intervallo di luminosità, come la tabella della regolazione fa per undici valori.
:::

## Fonti {#fonti}

Quaderno dell'albedo di {{colonia}}, appunti di modellistica della sesta stagione. A. J. Watson e J. E. Lovelock, Biological homeostasis of the global environment: the parable of Daisyworld, Tellus B, 1983. Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Daisyworld.
