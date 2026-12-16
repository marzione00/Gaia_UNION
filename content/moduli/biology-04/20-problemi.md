---
id: m20
titolo: Problemi sulle molecole dello spazio
sottotitolo: Quattordici esercizi di calcolo e di ragionamento
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: abbondanze cosmiche; spettroscopia rotazionale; righe spettrali; transizioni molecolari; chimica a bassa temperatura; reazioni ione-molecola; nube molecolare; grani di polvere; condriti carbonacee; censimento delle molecole interstellari
fonti: C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, capitoli 1 e 4, capitoli 1 e 4; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, capitoli 1 e 4, capitoli 1 e 4; M. Asplund e altri, The Chemical Composition of the Sun, Annual Review of Astronomy and Astrophysics 47 (2009) 481-522; B. A. McGuire, 2021 Census of Interstellar Molecules, Astrophysical Journal Supplement 259 (2022) 30; C. F. Chyba, C. Sagan, Endogenous Production, Exogenous Delivery and Impact-Shock Synthesis of Organic Molecules, Nature 355 (1992) 125-132; J. D. Kraus, Radio Astronomy, 2ª edizione, Cygnus-Quasar Books, 1986, capitoli 3 e 6; Libro della galassia, capitolo «Elementi e molecole della vita nello spazio», sezione «Esercizi»
c-gr: g/9.81
c-co2p: 100*co2
c-fluxp: 100*flux
c-Lstarp: 100*Lstar
---

## I dati che ricorrono {#dati}

| Grandezza | Valore |
|---|---|
| raggio di {{pianeta}} | {{R|0}} km |
| gravità | {{g|2}} m/s², cioè {{gr|3}} volte quella terrestre |
| velocità di fuga | {{vesc|1}} km/s |
| distanza dalla stella | {{a|4}} UA |
| luminosità della stella | {{Lstarp|2}} % di quella solare |
| luce ricevuta | {{fluxp|0}} % del valore terrestre |
| pressione atmosferica | {{pBar|3}} bar |

Costanti d'uso: costante di Planck $6{,}626\times10^{-34}$ J·s; costante di Boltzmann $1{,}381\times10^{-23}$ J/K; velocità della luce $3{,}00\times10^{8}$ m/s; unità di massa atomica $1{,}661\times10^{-27}$ kg.

## Come si presenta una soluzione {#presentazione}

Il quaderno delle righe chiede il dato di partenza con le unità, la relazione usata, il risultato con tre cifre significative, e un controllo di ordine di grandezza quando il numero è molto grande o molto piccolo.

## Problemi {#esercizi}

::: esercizio Il momento d'inerzia [medio]
Calcola il momento d'inerzia del monossido di carbonio, con distanza di legame 0,1128 nm, masse 12,0 e 16,0 unità.
>>> soluzione
La massa ridotta vale $\mu = 12 \times 16/28 = 6{,}857$ unità, cioè $1{,}139\times10^{-26}$ kg. Quindi $I = \mu r^2 = 1{,}139\times10^{-26} \times (1{,}128\times10^{-10})^2 = 1{,}449\times10^{-46}$ kg·m².
:::

::: esercizio La frequenza della prima riga [avanzato]
Dal momento d'inerzia precedente, calcola la frequenza della transizione $J=1 \to 0$.
>>> soluzione
$\nu = h/(4\pi^2 I) = 6{,}626\times10^{-34}/(4\pi^2 \times 1{,}449\times10^{-46}) = 1{,}158\times10^{11}$ Hz, cioè 115,8 GHz, contro i 115,271 osservati.
:::

::: esercizio Le righe successive [base]
A quali frequenze cadono le transizioni $J=2\to1$ e $J=3\to2$ del monossido di carbonio?
>>> soluzione
A multipli interi della prima: 230,5 e 345,8 gigahertz, perché $\nu_{J\to J-1} = 2cBJ$ è proporzionale a $J$.
:::

::: esercizio Il rapporto di abbondanza [medio]
In una nube l'abbondanza del metanolo vale $3{,}1\times10^{-6}$ rispetto all'idrogeno molecolare. Quante molecole di metanolo ci sono in un centimetro cubo a $10^{4}$ molecole di idrogeno per cm³?
>>> soluzione
$3{,}1\times10^{-6} \times 10^{4} = 3{,}1\times10^{-2}$ molecole per centimetro cubo, cioè una ogni 32 centimetri cubi.
:::

::: esercizio La barriera a dieci kelvin [avanzato]
Calcola il fattore di Boltzmann per una barriera di 5 kJ/mol a 10 K e a 300 K.
>>> soluzione
A 10 K: $e^{-5\,000/(8{,}314 \times 10)} = e^{-60{,}1} = 7{,}9\times10^{-27}$. A 300 K: $e^{-2{,}00} = 0{,}135$. Il rapporto è di ventisei ordini di grandezza.
:::

::: esercizio Il livello più popolato [avanzato]
Per una molecola con $B = 0{,}5$ cm⁻¹, quale livello rotazionale è più popolato a 30 K?
>>> soluzione
$J_{\max} = \sqrt{k_BT/(2hcB)} - 1/2 = \sqrt{1{,}381\times10^{-23} \times 30/(2 \times 6{,}626\times10^{-34} \times 3\times10^{10} \times 0{,}5)} - 0{,}5 = \sqrt{20{,}8} - 0{,}5 = 4{,}1$, quindi il livello 4.
:::

::: esercizio La risoluzione angolare [medio]
Qual è la larghezza del fascio di un'antenna di 12 m a 230 GHz?
>>> soluzione
$\lambda = c/\nu = 1{,}30$ mm, quindi $\theta = 1{,}22\lambda/D = 1{,}22 \times 1{,}30\times10^{-3}/12 = 1{,}32\times10^{-4}$ radianti, cioè 27 secondi d'arco.
:::

::: esercizio Il tempo di integrazione [avanzato]
Con $T_{\text{sys}} = 90$ K e canali da 50 kHz, quanto serve per raggiungere un rumore di 3 mK?
>>> soluzione
$t = (T_{\text{sys}}/\Delta T)^2/B = (90/0{,}003)^2/5\times10^{4} = 9{,}0\times10^{8}/5\times10^{4} = 1{,}8\times10^{4}$ secondi, cioè 5,0 ore.
:::

::: esercizio Il rendimento di superficie [avanzato]
Un'antenna ha σ = 0,20 mm. A quale lunghezza d'onda il rendimento scende alla metà di quello ideale?
>>> soluzione
Da $e^{-(4\pi\sigma/\lambda)^2} = 0{,}5$ segue $(4\pi\sigma/\lambda)^2 = 0{,}693$, cioè $4\pi\sigma/\lambda = 0{,}833$ e $\lambda = 4\pi \times 0{,}20/0{,}833 = 3{,}02$ mm.
:::

::: esercizio La consegna di polvere [medio]
Con una consegna di $3\times10^{3}$ t/anno di carbonio organico su una superficie di $7{,}6\times10^{8}$ km², quanto arriva per metro quadrato in un milione di anni?
>>> soluzione
$3\times10^{9}$ g/anno su $7{,}6\times10^{14}$ m² danno $3{,}9\times10^{-6}$ g per metro quadrato all'anno, cioè 3,9 grammi per metro quadrato in un milione di anni.
:::

::: esercizio Gli amminoacidi di una condrite [medio]
Una condrite carbonacea di 41 kg contiene amminoacidi a 30 ppm. Quanti grammi sono?
>>> soluzione
$41\,000 \times 30\times10^{-6} = 1{,}23$ grammi.
:::

::: esercizio L'amplificazione gravitazionale [avanzato]
Calcola il fattore di amplificazione della sezione d'urto per questo pianeta, con velocità all'infinito di 15 km/s.
>>> soluzione
$f = 1 + v_{\text{esc}}^2/v_\infty^2 = 1 + {{vesc|1}}^2/15^2 = 1 + 186/225 = 1{,}83$.
:::

::: esercizio La riga satura [avanzato]
Il rapporto fra le intensità delle righe del monossido di carbonio con carbonio dodici e con carbonio tredici vale 8, contro un rapporto di abbondanza di 70. Che cosa significa?
>>> soluzione
Che la riga della specie abbondante è otticamente spessa, cioè assorbe la propria emissione e satura. L'abbondanza va ricavata dalla riga dell'isotopo raro, moltiplicata per il rapporto isotopico.
:::

::: esercizio L'identificazione [medio]
Uno spettro mostra due righe compatibili con una specie nuova, con larghezze di 180 e 320 kHz. L'identificazione regge?
>>> soluzione
No. Righe della stessa molecola nella stessa regione devono avere la stessa larghezza, perché riflettono la dispersione di velocità del gas. Larghezze diverse di un fattore due indicano origini diverse.
:::
