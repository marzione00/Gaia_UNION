---
id: m20
titolo: Problemi su membrane e protocellule
sottotitolo: Quattordici esercizi di calcolo e di ragionamento
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: concentrazione micellare critica; permeabilità della membrana; osmosi; pressione osmotica; equazione di Nernst; vescicola; crescita e divisione delle vescicole; doppio strato; acidi grassi; protocellula
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 5 e 6; J. N. Israelachvili, Intermolecular and Surface Forces, 3ª edizione, Academic Press, 2011, capitoli 19 e 20; I. A. Chen, P. Walde, From Self-Assembled Vesicles to Protocells, Cold Spring Harbor Perspectives in Biology 2 (2010) a002170; I. A. Chen, J. W. Szostak, Membrane Growth Can Generate a Transmembrane pH Gradient in Fatty Acid Vesicles, PNAS 101 (2004) 7965-7970; B. Damer, D. Deamer, The Hot Spring Hypothesis for an Origin of Life, Astrobiology 20 (2020) 429-452; Libro della galassia, capitolo «Membrane e protocellule», sezione «Esercizi»
c-gr: g/9.81
c-co2p: 100*co2
---

## I dati che ricorrono {#dati}

| Grandezza | Valore |
|---|---|
| pressione atmosferica di {{pianeta}} | {{pBar|2}} bar |
| temperatura media | {{Tc|1}} °C, cioè {{T|1}} K |
| anidride carbonica nell'aria | {{co2p|1}} % |
| gravità | {{g|2}} m/s², cioè {{gr|3}} volte quella terrestre |
| giorno locale | {{dayH|1}} ore |

Costanti d'uso: costante dei gas 8,314 J/(mol·K); costante di Faraday 96 485 C/mol; costante di Boltzmann $1{,}381\times10^{-23}$ J/K; viscosità dell'acqua a 25 °C $8{,}9\times10^{-4}$ Pa·s, a 60 °C $4{,}7\times10^{-4}$.

## Come si presenta una soluzione {#presentazione}

Il quaderno dei confini chiede il dato di partenza con le unità, la relazione usata, e il risultato con tre cifre significative, più il verso del flusso quando il problema riguarda una membrana.

## Problemi {#esercizi}

::: esercizio La pressione osmotica [base]
Calcola la pressione osmotica di una soluzione 0,25 M di glucosio a 25 °C.
>>> soluzione
Il glucosio non si dissocia, quindi $i = 1$ e $\Pi = cRT = 250 \times 8{,}314 \times 298 = 6{,}19\times10^{5}$ pascal, cioè 6,2 bar.
:::

::: esercizio Il sale che si dissocia [base]
La stessa concentrazione di cloruro di calcio che pressione dà?
>>> soluzione
Il cloruro di calcio dà tre ioni, quindi $i = 3$ e $\Pi = 3 \times 6{,}19\times10^{5} = 1{,}86\times10^{6}$ pascal, cioè 18,6 bar.
:::

::: esercizio Il potenziale di Nernst [medio]
Una membrana permeabile al potassio separa due soluzioni a 150 e 5 mmol/L. Quale potenziale si stabilisce a 25 °C?
>>> soluzione
$\Delta\phi = (RT/F)\ln(5/150) = 25{,}7 \times \ln(0{,}0333) = 25{,}7 \times (-3{,}40) = -87{,}4$ millivolt.
:::

::: esercizio Lo stesso a questa temperatura [medio]
Ripeti il calcolo alla temperatura media di {{pianeta}}.
>>> soluzione
$RT/F = 8{,}314 \times {{T|1}}/96\,485 = 29{,}4$ millivolt, quindi $\Delta\phi = 29{,}4 \times (-3{,}40) = -99{,}9$ millivolt, circa il quattordici per cento in più in valore assoluto.
:::

::: esercizio La concentrazione critica [avanzato]
Un acido grasso a 12 carboni ha cmc 5,4 mmol/L. Stima quella dell'acido a 14 carboni, con un fattore 0,29 per carbonio.
>>> soluzione
$5{,}4 \times 0{,}29^2 = 5{,}4 \times 0{,}0841 = 0{,}45$ millimoli per litro. Il valore tabulato, 0,69, è dello stesso ordine.
:::

::: esercizio Il tempo di perdita [avanzato]
Una vescicola di 1,5 μm di raggio ha permeabilità al glicerolo di $4{,}0\times10^{-5}$ cm/s. In quanto tempo perde metà del contenuto?
>>> soluzione
$\tau = r/(3P) = 1{,}5\times10^{-4}/(3 \times 4{,}0\times10^{-5}) = 1{,}25$ secondi. Il tempo di dimezzamento vale $\tau \ln 2 = 0{,}87$ secondi.
:::

::: esercizio La superficie di una vescicola [medio]
Quante molecole di acido grasso servono per una vescicola di 100 nm di diametro, con area per molecola di 0,30 nm²?
>>> soluzione
La superficie esterna vale $4\pi (50)^2 = 3{,}14\times10^{4}$ nm², quella interna poco meno; considerando entrambi gli strati e trascurando la differenza, servono $2 \times 3{,}14\times10^{4}/0{,}30 = 2{,}1\times10^{5}$ molecole.
:::

::: esercizio Il moto browniano [avanzato]
Quanto si sposta in un minuto una vescicola di 1,0 μm di raggio in acqua a 25 °C?
>>> soluzione
$D = k_BT/(6\pi\eta r) = 1{,}381\times10^{-23} \times 298/(6\pi \times 8{,}9\times10^{-4} \times 10^{-6}) = 2{,}45\times10^{-13}$ m²/s. In 60 secondi, $\sqrt{2Dt} = \sqrt{2{,}94\times10^{-11}} = 5{,}4$ micrometri.
:::

::: esercizio Il ciclo della pozza [medio]
Una pozza da 500 L a 1,5 mmol/L di acido grasso evapora fino a 20 L. Quale concentrazione raggiunge, e supera la soglia di 2 mmol/L?
>>> soluzione
La concentrazione vale $1{,}5 \times 500/20 = 37{,}5$ millimoli per litro, cioè diciannove volte la soglia. Le vescicole si formano ben prima della fine dell'evaporazione.
:::

::: esercizio La fluttuazione alla divisione [avanzato]
Una protocellula contiene 250 molecole di un polimero e si divide. Quale differenza relativa attesa c'è fra le figlie?
>>> soluzione
La deviazione relativa vale circa $1/\sqrt{250} = 0{,}063$, cioè il sei per cento. Le figlie ricevono in media 125 molecole ciascuna, con una fluttuazione di circa otto.
:::

::: esercizio L'energia del gradiente [avanzato]
Calcola l'energia per mole di protoni con ΔpH = 1,2 e Δφ = 120 mV a 298 K.
>>> soluzione
$\Delta G = 2{,}303 \times 8{,}314 \times 298 \times 1{,}2 + 96\,485 \times 0{,}120 = 6\,846 + 11\,578 = 1{,}84\times10^{4}$ joule per mole.
:::

::: esercizio L'impianto [medio]
Un impianto tratta acqua a 5,0 g/L con recupero del 65 %. Quale pressione osmotica deve vincere all'uscita, se 5,0 g/L corrispondono a 3,7 bar?
>>> soluzione
La salinità del concentrato vale $5{,}0/(1-0{,}65) = 14{,}3$ g/L, quindi la pressione osmotica vale $3{,}7 \times 14{,}3/5{,}0 = 10{,}6$ bar.
:::

::: esercizio Goccia o vescicola [base]
Al microscopio si vedono sfere di 4 μm in una sospensione di acido oleico a pH 5,5. Sono vescicole?
>>> soluzione
Quasi certamente no: a pH 5,5 prevale la forma neutra e si formano gocce di fase oleosa. La prova decisiva è l'aggiunta di un colorante idrofilico, che entra nelle vescicole e resta fuori dalle gocce.
:::

::: esercizio Il bilancio di un ciclo [avanzato]
Un ciclo moltiplica per 50 il numero di vescicole e ne distrugge l'80 % prima del ciclo successivo. Il numero cresce o cala?
>>> soluzione
Il fattore netto per ciclo vale $50 \times 0{,}20 = 10$, quindi il numero cresce di dieci volte per ciclo. Il limite viene dalla concentrazione di acidi grassi disponibile, che fissa la superficie totale costruibile.
:::
