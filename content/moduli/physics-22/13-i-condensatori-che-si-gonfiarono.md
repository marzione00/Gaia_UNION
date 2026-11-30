---
id: m13
titolo: I condensatori che si gonfiarono
sottotitolo: Caso dell'avamposto chiuso dopo tre guasti del convertitore che alimentava i suoi impianti, ricostruito con la struttura dei condensatori elettrolitici, lo strato d'ossido sottilissimo che fa da dielettrico, l'energia che i condensatori liberano quando cedono e la regola che lega la loro durata alla temperatura
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: dielettrici e costante dielettrica; rigidità dielettrica e scarica nei gas; capacità; condensatore piano; energia del condensatore; condensatori in serie e in parallelo
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafi «Potenziale, conduttori, capacità e dielettrici» ed «Energia immagazzinata in un condensatore»; per la regola dei dieci gradi, le note tecniche dei costruttori di condensatori elettrolitici; la vicenda dell'avamposto è di fantasia
---
## L'avamposto Mone {#avamposto}

L'avamposto Mone fu montato nei primi anni della colonia su una spianata di ghiaia, a metà strada fra la città e le miniere del sud, come rifugio e deposito per i convogli di rover. Aveva un modulo abitativo a tenuta, un generatore a celle solari e un convertitore che trasformava la tensione continua dei pannelli e delle batterie nella tensione alternata per le pompe, il ricambio dell'aria e il riscaldamento delle cuccette. Per mantenere fresco l'interno dell'abitacolo il convertitore era stato montato all'esterno, in un armadio metallico addossato allo scafo e raffreddato dall'aria del pianeta.

Nel giro di due anni il convertitore si guastò tre volte. La prima volta si fermò di notte, e i coloni di turno passarono dieci ore con il ricambio dell'aria alimentato dalle batterie d'emergenza. La seconda volta si ruppe durante una tempesta. La terza, i tecnici arrivati da {{colonia}} trovarono l'armadio pieno di un odore acre, le pareti interne macchiate di un liquido scuro e una fila di condensatori con il coperchio gonfio e squarciato. L'avamposto fu chiuso, e Nkechi Eze, allora appena arrivata, ebbe il compito di capire che cosa fosse successo.

## Il condensatore elettrolitico {#elettrolitico}

I condensatori del convertitore erano elettrolitici all'alluminio, cilindri grandi come un pollice con capacità di migliaia di microfarad a qualche centinaio di volt. Dentro c'è un nastro d'alluminio arrotolato, che fa da prima armatura. La sua superficie è stata incisa chimicamente fino a diventare una spugna di cavità microscopiche, che ne moltiplicano l'area per decine di volte. Su di essa, con un processo elettrochimico, si fa crescere uno strato d'ossido d'alluminio, un ottimo isolante con una costante dielettrica di circa 9. La seconda armatura è un liquido conduttore, l'elettrolita, che penetra in tutte le cavità e si adatta alla superficie dell'ossido come l'acqua al fondo di una spugna.

Il segreto della capacità sta nello spessore dell'ossido. Lo strato cresce di poco più di un nanometro per ogni volt della tensione con cui viene formato: per un condensatore da 450 V è spesso circa sei decimi di micrometro. Con la formula del condensatore piano, ogni metro quadrato di superficie vale

$$\frac{C}{A} = \frac{\varepsilon_r\varepsilon_0}{d} \approx \frac{9 \cdot 8{,}85 \times 10^{-12}}{6 \times 10^{-7}}\ \text{F/m}^2 \approx 1{,}3 \times 10^{-4}\ \text{F/m}^2,$$

e l'area moltiplicata dall'incisione porta la capacità di un piccolo cilindro alle migliaia di microfarad. Il campo nell'ossido, alla tensione nominale, è enorme: $450\ \text{V}/6 \times 10^{-7}\ \text{m} \approx 7 \times 10^8$ V/m, più di duecento volte la rigidità dell'aria terrestre. L'ossido regge perché è compatto e privo di difetti; quando si danneggia in un punto, la piccola corrente che passa lo ripara facendolo ricrescere.

## Che cosa fa il calore {#calore}

L'elettrolita è il punto debole. È un liquido, e con il calore evapora lentamente attraverso le guarnizioni. Man mano che se ne perde una parte, la seconda armatura smette di bagnare tutte le cavità, la capacità cala e cresce la resistenza interna del condensatore. Una resistenza interna più alta scalda di più il condensatore a ogni ciclo di carica e scarica, e il calore accelera l'evaporazione. Il processo si alimenta da sé.

I costruttori indicano per ogni modello una temperatura massima, di solito 85 o 105 gradi, e una durata garantita a quella temperatura, fra mille e diecimila ore. Per temperature diverse si usa una regola pratica, basata sulla legge con cui la temperatura accelera le reazioni chimiche: la durata raddoppia per ogni dieci gradi in meno e si dimezza per ogni dieci gradi in più.

Nkechi trova nei registri dell'avamposto il dato decisivo. I condensatori montati erano modelli da 85 gradi con una durata di 2000 ore. Nell'armadio esterno l'aria entrava già a {{Tc|0}} gradi, e il calore prodotto dal convertitore stesso alzava di una decina di gradi la temperatura dei componenti. A circa 96 gradi la regola dei dieci gradi riduce la durata a

$$2000\ \text{h} \cdot 2^{(85-96)/10} \approx 930\ \text{h},$$

meno di quaranta giorni di funzionamento continuo. I condensatori dell'avamposto erano buoni componenti, adatti però a un altro pianeta.

## L'energia che cede {#energia}

L'armadio conteneva quattro condensatori da 2200 µF collegati in parallelo, a una tensione di lavoro di 400 V. In parallelo le capacità si sommano, e l'insieme immagazzinava

$$U = \tfrac12 \cdot 4 \cdot 2{,}2 \times 10^{-3}\ \text{F} \cdot (400\ \text{V})^2 \approx 700\ \text{J}.$$

Quando un condensatore invecchiato cede, l'ossido si perfora in un punto e le due armature entrano in contatto attraverso un canale di pochi micrometri. Gli altri condensatori in parallelo si scaricano anch'essi attraverso quel canale, e centinaia di joule si liberano in pochi millisecondi in un volume minuscolo. L'elettrolita bolle e la pressione cresce. I coperchi dei condensatori hanno apposta un'incisione a croce che si apre come una valvola di sicurezza, e i coperchi gonfi e squarciati trovati nell'armadio sono il segno che le valvole hanno funzionato. Il liquido scuro sulle pareti era l'elettrolita espulso.

## Le conclusioni {#conclusioni}

Il rapporto di Nkechi arrivò a quattro raccomandazioni, ancora in vigore. Ogni componente da montare all'esterno va scelto per la temperatura del pianeta più il riscaldamento proprio, con un margine; per un elettrolitico da 105 gradi con una durata di 5000 ore, alla stessa temperatura di 96 gradi, la regola dei dieci gradi promette circa 9300 ore, più di un anno. Dove si può, i condensatori elettrolitici vanno sostituiti con condensatori a film di plastica, meno capienti ma senza liquido da perdere. Gli armadi esterni vanno raffreddati attivamente, come quello dei supercondensatori dell'avamposto Solten. E i condensatori devono essere controllati periodicamente misurandone capacità e resistenza interna, perché il loro invecchiamento si vede nei numeri molto prima che nei coperchi.

## Riassunto {#riassunto}

Un condensatore elettrolitico all'alluminio deve la sua grande capacità a un dielettrico d'ossido spesso circa un nanometro per volt e a un'armatura incisa di area enorme; la seconda armatura è un elettrolita liquido. Il calore fa evaporare l'elettrolita, la capacità cala e la resistenza interna cresce, e il processo accelera. La durata si dimezza ogni dieci gradi in più. All'avamposto Mone condensatori da 85 gradi, montati in un armadio esposto a più di ottanta gradi, durarono poche settimane; cedendo, liberarono in pochi millisecondi centinaia di joule.

## Domande di controllo {#controllo}

::: esercizio La regola dei dieci gradi [base]
Un condensatore garantito per 4000 ore a 105 gradi lavora a 75 gradi. Quale durata si può attendere?
>>> soluzione
Trenta gradi in meno sono tre raddoppi: $4000 \cdot 2^3 = 32\,000$ ore, quasi quattro anni.
:::

::: esercizio Lo spessore dell'ossido [medio]
Con una crescita di 1,3 nm per volt, quanto è spesso l'ossido di un condensatore formato a 100 V, e quale capacità per metro quadrato ha, con costante dielettrica 9?
>>> soluzione
$d \approx 130$ nm; $C/A = 9 \cdot 8{,}85 \times 10^{-12}/1{,}3 \times 10^{-7} \approx 6{,}1 \times 10^{-4}$ F/m². Un condensatore per tensioni più basse ha un ossido più sottile e più capacità per unità d'area.
:::

::: esercizio Serie o parallelo [medio]
Se i quattro condensatori fossero stati collegati in serie invece che in parallelo, quale capacità e quale tensione massima avrebbe avuto l'insieme, con 450 V ciascuno?
>>> soluzione
In serie $C = 2200/4 = 550$ µF e le tensioni si sommano fino a 1800 V, purché si dividano in parti uguali.
:::
