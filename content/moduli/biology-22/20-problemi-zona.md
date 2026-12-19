---
id: m20
titolo: Problemi sulla zona abitabile
sottotitolo: Quattordici esercizi sui dati di {{colonia}}
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: flusso stellare; legge dell'inverso del quadrato; albedo; temperatura di equilibrio; legge di Stefan e Boltzmann; effetto serra; emissività; modello a uno strato; zona abitabile; flusso efficace
fonti: quaderno della zona di {{colonia}}; J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; Libro della galassia, capitolo «La zona abitabile», sezione Esercizi
c-gr: g/9.81
c-fluxp: 100*flux
---

Il relitto del modulo di discesa, conservato dove si è posato, ospita la postazione di calcolo del programma, e i dati di questi problemi provengono dal quaderno tenuto lì.

## Dati di riferimento {#dati}

| Grandezza | Simbolo | Valore |
|---|---|---|
| luminosità di {{stella}} | $L$ | {{Lstar|2}} luminosità solari |
| distanza orbitale di {{pianeta}} | $d$ | {{a|3}} unità astronomiche |
| albedo di {{pianeta}} | $A$ | {{albedo|4}} |
| flusso solare alla Terra | $S_\oplus$ | 1 361 watt al metro quadrato |
| costante di Stefan e Boltzmann | $\sigma$ | 5,670×10⁻⁸ watt al metro quadrato per kelvin alla quarta |
| emissività dell'atmosfera locale | $\varepsilon$ | 0,070 |

Le prime tre righe bastano per i problemi sul bilancio radiativo, e le ultime due per quelli sull'effetto serra.

| Relazione | Espressione |
|---|---|
| flusso in unità terrestri | $S/S_\oplus=L/d^2$ |
| temperatura di equilibrio | $T_{eq}=[(1-A)S/(4\sigma)]^{1/4}$ |
| temperatura superficiale a uno strato | $T_s=T_{eq}[2/(2-\varepsilon)]^{1/4}$ |
| distanza di un limite | $d=\sqrt{L/S_{eff}}$ |
| temperatura dello strato | $T_a=T_s/2^{1/4}$ |

Le cinque righe coprono tutti i conti di questo modulo, e il quaderno della zona raccomanda di verificare le unità prima di ogni sostituzione numerica.

## Flussi efficaci dei limiti {#efficaci}

| Limite | Flusso efficace |
|---|---|
| Venere recente | 1,776 |
| serra umida | 1,107 |
| serra massima | 0,356 |
| Marte primordiale | 0,320 |

Le quattro righe servono ai problemi sui limiti, e i primi due valori delimitano il bordo interno nelle due versioni, ottimistica e conservativa.

## Metodo di risoluzione {#metodo}

| Passo | Contenuto |
|---|---|
| individuare la grandezza richiesta | con la sua unità |
| convertire le temperature in kelvin | prima di qualunque potenza |
| scrivere la relazione in forma simbolica | prima di sostituire |
| verificare le unità | in particolare flusso e luminosità |
| sostituire e calcolare | con quattro cifre per le temperature |

Il secondo passo è il controllo che il quaderno della zona raccomanda con più insistenza, perché la quarta potenza di una temperatura in gradi non ha significato fisico e l'errore resta invisibile nel risultato.

| Errore frequente | Effetto sul risultato |
|---|---|
| temperatura in gradi nella legge di Stefan e Boltzmann | risultato privo di senso |
| flusso in unità terrestri confuso con watt al metro quadrato | fattore 1 361 |
| albedo confuso con frazione assorbita | temperatura sbagliata in difetto |
| dimenticanza del quattro al denominatore | temperatura maggiore del quaranta per cento |

L'ultima riga corrisponde a un fattore pari alla radice quarta di quattro, cioè 1,414, ed è l'errore più difficile da individuare perché il risultato resta plausibile.

## Grandezze di confronto {#confronto}

| Pianeta o corpo | Flusso in unità terrestri | Albedo | Temperatura di equilibrio |
|---|---|---|---|
| Mercurio | 6,67 | 0,088 | 164 gradi |
| Venere | 1,91 | 0,77 | meno 47 |
| Terra | 1,00 | 0,29 | meno 18 |
| Marte | 0,43 | 0,25 | meno 63 |
| {{pianeta}} | {{flux|3}} | {{albedo|4}} | 45 |

Le cinque righe servono ai problemi di confronto, e il quaderno della zona raccomanda di verificarle con la formula invece di assumerle.

| Grandezza utile | Valore |
|---|---|
| permanenza in sequenza principale di una stella di massa $M$ | circa $10\cdot M/L$ miliardi di anni |
| massa di {{stella}} | 1,88 masse solari |
| raggio di {{pianeta}} | {{R|0}} chilometri |
| gravità superficiale | {{g|2}} metri al secondo quadrato |

L'ultima riga non entra in nessun problema di questo modulo, e il quaderno la riporta perché serve ai conti sulla pressione litostatica richiamati nel modulo sui limiti del concetto.

## Esercizi {#esercizi}

::: esercizio Il flusso a due unità astronomiche [base]
Calcola il flusso che {{stella}} fornisce a due unità astronomiche.
>>> soluzione
$S/S_\oplus=12{,}30/2^2=3{,}076$, quindi $S=3{,}076\cdot1361=4\,186$ watt al metro quadrato.
:::

::: esercizio La temperatura di equilibrio locale [base]
Calcola la temperatura di equilibrio di {{pianeta}} dal flusso e dall'albedo.
>>> soluzione
$T_{eq}=[(1-0{,}2396)\cdot3057/(4\cdot5{,}670\times10^{-8})]^{1/4}=[1{,}025\times10^{10}]^{1/4}=318{,}2$ kelvin, cioè 45,0 gradi.
:::

::: esercizio La temperatura superficiale [base]
Calcola la temperatura superficiale con il modello a uno strato.
>>> soluzione
$T_s=318{,}2\cdot[2/(2-0{,}070)]^{1/4}=318{,}2\cdot1{,}00895=321{,}0$ kelvin, cioè 47,9 gradi.
:::

::: esercizio La temperatura dello strato [base]
Calcola la temperatura dello strato atmosferico.
>>> soluzione
$T_a=T_s/2^{1/4}=321{,}0/1{,}1892=269{,}9$ kelvin, cioè meno 3,2 gradi.
:::

::: esercizio Il limite della serra umida [base]
Calcola la distanza del limite della serra umida attorno a {{stella}}.
>>> soluzione
$d=\sqrt{L/S_{eff}}=\sqrt{12{,}30/1{,}107}=\sqrt{11{,}11}=3{,}334$ unità astronomiche.
:::

::: esercizio La temperatura al limite interno [medio]
Calcola la temperatura di equilibrio che {{pianeta}} avrebbe al limite della serra umida, a parità di albedo.
>>> soluzione
Il flusso vale $1{,}107\cdot1361=1\,507$ watt al metro quadrato, quindi $T_{eq}=[(1-0{,}2396)\cdot1507/(4\sigma)]^{1/4}=266{,}6$ kelvin, cioè meno 6,5 gradi.
:::

::: esercizio L'orbita per il punto di fusione [medio]
A quale distanza da {{stella}} un pianeta con l'albedo di {{pianeta}} avrebbe temperatura di equilibrio pari a zero gradi?
>>> soluzione
Imponendo $T_{eq}=273{,}15$ kelvin si ricava $S=4\sigma T^4/(1-A)=1\,660$ watt al metro quadrato, cioè 1,220 flussi terrestri, e $d=\sqrt{12{,}30/1{,}220}=3{,}175$ unità astronomiche.
:::

::: esercizio L'emissività dalla temperatura [medio]
Ricava l'emissività dell'atmosfera dalle due temperature misurate.
>>> soluzione
Dal rapporto $r=T_s/T_{eq}=321{,}03/318{,}19=1{,}00893$ si ottiene $\varepsilon=2-2/r^4=2-2/1{,}0362=0{,}070$.
:::

::: esercizio Il riscaldamento massimo [medio]
Quale temperatura superficiale avrebbe {{pianeta}} con un'atmosfera completamente opaca nell'infrarosso, nel modello a uno strato?
>>> soluzione
$T_s=318{,}2\cdot2^{1/4}=318{,}2\cdot1{,}1892=378{,}4$ kelvin, cioè 105,2 gradi.
:::

::: esercizio Il confronto con la Terra [medio]
Calcola la temperatura di equilibrio della Terra e confrontala con quella di {{pianeta}}.
>>> soluzione
Con $S=1361$ e $A=0{,}29$: $T_{eq}=[0{,}71\cdot1361/(4\sigma)]^{1/4}=255{,}5$ kelvin, cioè meno 17,7 gradi, contro i 45,0 di {{pianeta}}, con una differenza di 62,7 gradi.
:::

::: esercizio La larghezza della zona [avanzato]
Calcola la larghezza della zona conservativa attorno a {{stella}} e confrontala con quella solare.
>>> soluzione
Attorno a {{stella}} la zona va da $\sqrt{12{,}30/1{,}107}=3{,}334$ a $\sqrt{12{,}30/0{,}356}=5{,}879$ unità astronomiche, quindi è larga 2,545. Attorno al Sole va da $\sqrt{1/1{,}107}=0{,}950$ a $\sqrt{1/0{,}356}=1{,}676$, quindi 0,726. Il rapporto fra le due larghezze vale 3,51, cioè la radice della luminosità, perché la zona si dilata in proporzione alla distanza invece che all'ampiezza in flusso.
:::

::: esercizio Il tempo in sequenza principale [avanzato]
Stima la permanenza di {{stella}} in sequenza principale e confrontala con la storia della vita sulla Terra.
>>> soluzione
Il tempo scala come il rapporto fra massa e luminosità: $t\approx10\cdot(1{,}88/12{,}30)=1{,}53$ miliardi di anni. Sulla Terra le cellule complesse sono comparse circa 1,8 miliardi di anni fa, quindi l'intera permanenza di {{stella}} in sequenza principale è più breve di quell'intervallo.
:::

::: esercizio L'albedo che non basta [avanzato]
Quale albedo porterebbe {{pianeta}} a una temperatura di equilibrio di zero gradi, e perché questo non lo renderebbe abitabile?
>>> soluzione
Imponendo $T_{eq}=273{,}15$ si ricava $(1-A)=4\sigma T^4/S=0{,}413$, cioè $A=0{,}587$. Servirebbe una copertura nuvolosa permanente, quindi un'atmosfera densa che {{pianeta}} non ha, e resterebbero comunque insoddisfatte la pressione, ventidue volte sotto il minimo per un oceano stabile, e la presenza di acqua.
:::

::: esercizio Colonna e pressione [avanzato]
{{pianeta}} ha 3,06 millibar di anidride carbonica in colonna contro gli 0,4 terrestri, e un effetto serra di 2,84 gradi contro 32,7. Spiega la discrepanza.
>>> soluzione
L'assorbimento dipende dalla quantità di gas e dalla larghezza delle righe, che cresce con la pressione totale. A {{pBar|3}} bar le righe restano strette e la radiazione passa fra l'una e l'altra; a un bar si allargano fino a coprire intervalli continui. L'emissività risultante vale 0,070 contro 0,77, e il riscaldamento passa da 2,84 a 32,7 gradi.
:::
