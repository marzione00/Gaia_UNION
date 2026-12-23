---
id: m20
titolo: Problemi sui polimeri
sottotitolo: Quattordici esercizi di calcolo e di ragionamento
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: grado di polimerizzazione; equazione di Carothers; massa molare media numerale; massa molare media ponderale; indice di polidispersione; cristallinità; temperatura di transizione vetrosa; reticolazione; degradazione; riciclo
fonti: R. J. Young, P. A. Lovell, Introduction to Polymers, 3ª edizione, CRC Press, 2011, capitoli 1-8; F. W. Billmeyer, Textbook of Polymer Science, 3ª edizione, Wiley, 1984, capitoli 6-12; G. Odian, Principles of Polymerization, 4ª edizione, Wiley, 2004, capitolo 2; P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, capitolo 8; Libro della galassia, capitolo «Polimeri e materiali», sezione «Catene lunghe da reazioni quasi complete»
c-co2p: 100*co2
---

## I dati che ricorrono {#dati}

I problemi usano le condizioni di {{pianeta}}, che vale la pena avere sott'occhio.

| Grandezza | Valore |
|---|---|
| pressione atmosferica | {{pBar|2}} bar |
| temperatura media | {{Tc|1}} °C |
| anidride carbonica | {{co2p|2}} % |
| costo energetico della sintesi | 23 kWh/kg |
| costo energetico del riciclo | 1,1 kWh/kg |

Le masse molari delle unità ripetute più usate: etene 28,05; propene 42,08; cloruro di vinile 62,50; stirene 104,15; unità del poliestere di riferimento 192,17; unità del nylon di riferimento 226,32.

## Come si presenta una soluzione {#presentazione}

Il registro delle catene chiede tre cose a ogni soluzione.

Il dato di partenza, scritto per esteso con le unità. Il passaggio che lo trasforma, con la relazione usata. Il risultato con il numero di cifre significative che i dati consentono, che per quasi tutti questi problemi sono tre.

## Problemi {#esercizi}

::: esercizio Il grado di polimerizzazione [base]
Un polietilene ha massa molare media numerale di 112 200. Quante unità ripetute contiene in media una catena?
>>> soluzione
$\bar{X}_n = 112\,200 / 28{,}05 = 4\,000$ unità.
:::

::: esercizio La conversione necessaria [base]
Quale conversione serve a una policondensazione per raggiungere un grado di polimerizzazione medio di 200?
>>> soluzione
Da $\bar{X}_n = 1/(1-p)$ segue $p = 1 - 1/200 = 0{,}995$, cioè il 99,5 per cento.
:::

::: esercizio Lo squilibrio ammesso [medio]
Due monomeri bifunzionali sono caricati con un rapporto $r = 0{,}98$. Quale grado di polimerizzazione si raggiunge a conversione completa?
>>> soluzione
$\bar{X}_n = (1+r)/(1-r) = 1{,}98/0{,}02 = 99$ unità, indipendentemente da quanto a lungo si prosegue.
:::

::: esercizio Le due medie da una miscela [medio]
Una miscela contiene 3,0 g di catene da 20 000 e 7,0 g di catene da 90 000. Calcola le due medie e l'indice.
>>> soluzione
$\bar{M}_n = 10{,}0/(3{,}0/20\,000 + 7{,}0/90\,000) = 10{,}0/2{,}278\times10^{-4} = 43\,900$.
$\bar{M}_w = 0{,}30 \times 20\,000 + 0{,}70 \times 90\,000 = 69\,000$.
Indice $= 69\,000/43\,900 = 1{,}57$.
:::

::: esercizio La cristallinità dal calore [base]
Un campione di polietilene assorbe 173 J/g nella fusione. Qual è la sua cristallinità, se il cristallo perfetto ne assorbirebbe 293?
>>> soluzione
$\chi = 173/293 = 0{,}590$, cioè il 59,0 per cento.
:::

::: esercizio La densità e la cristallinità [avanzato]
Un polietilene ha densità 0,941 g/cm³. Sapendo che la fase cristallina ha densità 1,000 e l'amorfa 0,855, calcola la frazione cristallina in volume e in massa.
>>> soluzione
In volume: $\phi = (0{,}941-0{,}855)/(1{,}000-0{,}855) = 0{,}086/0{,}145 = 0{,}593$.
In massa: $\chi = \phi \times 1{,}000/0{,}941 = 0{,}630$, cioè il 63,0 per cento.
:::

::: esercizio Il costo energetico di un telo [medio]
Una serra richiede 420 m² di telo spesso 180 micrometri, in polietilene di densità 0,920 g/cm³. Quanta energia costa produrlo da materia prima?
>>> soluzione
Volume $= 420 \times 1{,}80\times10^{-4} = 0{,}0756$ m³, massa $= 0{,}0756 \times 920 = 69{,}6$ kg.
Energia $= 69{,}6 \times 23 = 1{,}60\times10^{3}$ kWh.
:::

::: esercizio Il risparmio del riciclo [medio]
Lo stesso telo, prodotto da materiale riciclato al sessanta per cento, quanta energia costa?
>>> soluzione
Vergine: $69{,}6 \times 0{,}40 \times 23 = 640$ kWh. Riciclato: $69{,}6 \times 0{,}60 \times 1{,}1 = 45{,}9$ kWh.
Totale 686 kWh, cioè il 43 per cento del costo da materia prima.
:::

::: esercizio La distribuzione di Flory [avanzato]
In una policondensazione portata a $p = 0{,}990$, quale frazione in numero delle molecole contiene esattamente una unità, cioè è monomero non reagito?
>>> soluzione
$P(1) = p^{0}(1-p) = 0{,}010$, cioè l'uno per cento delle molecole. In massa la frazione è molto minore, perché quelle molecole sono le più leggere.
:::

::: esercizio Il punto di reticolazione [avanzato]
Una gomma è reticolata con un punto ogni 180 unità ripetute di isoprene, la cui unità ha massa 68,12. Qual è la massa molare media fra due punti di reticolazione?
>>> soluzione
$M_c = 180 \times 68{,}12 = 1{,}23\times10^{4}$ g/mol. La grandezza governa il modulo elastico dell'elastomero, che le è inversamente proporzionale.
:::

::: esercizio La vita del telo [medio]
Un telo perde il dieci per cento dell'allungamento residuo ogni anno, con andamento esponenziale. Dopo quanti anni raggiunge la soglia di sostituzione del cinquanta per cento?
>>> soluzione
Da $0{,}90^{n} = 0{,}50$ segue $n = \ln 0{,}50 / \ln 0{,}90 = 6{,}58$ anni, cioè poco più di sei anni e mezzo.
:::

::: esercizio Il bilancio del riciclo [avanzato]
La colonia consuma 134 t all'anno di polimeri, raccoglie l'88 per cento del materiale a fine vita e ne recupera il 92 per cento in massa. Quanto materiale nuovo serve, e quanta energia costa l'insieme?
>>> soluzione
Recuperato $= 134 \times 0{,}88 \times 0{,}92 = 108$ t, nuovo $= 134 - 108 = 26$ t.
Energia $= 26\,000 \times 23 + 108\,000 \times 1{,}1 = 5{,}98\times10^{5} + 1{,}19\times10^{5} = 7{,}2\times10^{5}$ kWh all'anno.
:::

::: esercizio La scelta del materiale [medio]
Una tenuta deve lavorare fra −20 e +60 °C e resistere a oli minerali. Fra gomma naturale, gomma nitrilica e polistirene, quale si sceglie e perché gli altri due si scartano?
>>> soluzione
La gomma nitrilica, perché ha transizione vetrosa a −25 °C, quindi resta elastica nell'intervallo, con poco margine al freddo, e resiste agli oli. La gomma naturale ha la transizione adatta e cede agli oli; il polistirene ha transizione a +100 °C, quindi è rigido in tutto l'intervallo.
:::

::: esercizio La viscosità e la massa [avanzato]
Due lotti di polietilene hanno massa ponderale 120 000 e 150 000. Di quanto differisce la loro viscosità nel fuso, sapendo che essa scala con la massa ponderale elevata a 3,4?
>>> soluzione
$(150\,000/120\,000)^{3{,}4} = 1{,}25^{3{,}4} = 2{,}14$: il secondo lotto è poco più di due volte più viscoso del primo.
:::
