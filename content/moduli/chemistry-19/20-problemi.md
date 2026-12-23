---
id: m20
titolo: Problemi del pianeta
sottotitolo: Diciotto esercizi su equilibrio, costante, quoziente e calcoli
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: costante di equilibrio; quoziente di reazione; tabella delle quantità; costante in pressione; equilibrio eterogeneo; energia di Gibbs standard di reazione; conversione; approssimazione dei termini piccoli; costante combinata
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 15-1-15-5 e 13-5; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6B; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998; Libro della galassia, capitolo «Equilibrio chimico», sezione «Esercizi»
c-pco2: pBar*co2
---

## Come usare questi problemi {#uso}

I primi sei richiedono di scrivere espressioni e di applicare le regole di combinazione, i successivi sette chiedono calcoli di composizione, gli ultimi cinque chiedono di collegare l'equilibrio alla termodinamica e di discutere casi reali.

I dati del pianeta ricorrono in diversi problemi: la pressione totale vale {{pBar|3}} bar, la pressione parziale dell'anidride carbonica {{pco2|3}} bar, la temperatura media {{Tc|1}} gradi e la gravità {{g|2}} metri al secondo quadrato. Dove serve, la costante dei gas si prende pari a 8,314 joule per mole e per kelvin, oppure 0,08314 litri per bar su mole e kelvin.

## I dati che ricorrono {#dati}

| Grandezza | Valore |
|---|---|
| Costante dell'esterificazione dell'acetato a 30 °C | 4,1 |
| Prima dissociazione dell'acido carbonico a 25 °C | $4{,}3\times10^{-7}$ |
| Prodotto di solubilità della calcite a 25 °C | $3{,}3\times10^{-9}$ |
| Decomposizione del carbonato di calcio a 900 °C | 2,8 bar |
| Sintesi dell'ammoniaca a 450 °C | $6{,}4\times10^{-5}$ bar⁻² |
| Costante di Henry dell'anidride carbonica a 20 °C | 0,034 mol/(L·bar) |
| Entalpia di decomposizione del carbonato | +178,3 kJ/mol |
| Entropia di decomposizione del carbonato | +160,6 J/(mol·K) |

I valori sono quelli usati nei moduli precedenti, e conviene averli sotto gli occhi mentre si risolvono i problemi invece di cercarli ogni volta.

## Come si presenta una soluzione {#presentare}

Il registro degli equilibri chiede che ogni calcolo di equilibrio depositato contenga cinque elementi, e la stessa struttura si applica ai problemi che seguono.

La reazione bilanciata, scritta con la doppia freccia, perché l'espressione della costante dipende da come la si scrive.

L'espressione della costante, scritta per esteso prima di sostituire i numeri.

La tabella delle quantità, con la riga iniziale presa dal contenuto totale del recipiente.

Il calcolo, con le approssimazioni dichiarate e verificate.

I tre controlli: concentrazioni positive, quoziente che riproduce la costante, bilancio di materia.

Nadia Belkacem valuta i compiti sulla presenza dei cinque elementi prima che sul risultato numerico, perché un risultato giusto ottenuto senza di essi è difficile da distinguere da un risultato fortunato.

## Domande {#esercizi}

::: esercizio Scrivere tre costanti [base]
Scrivi l'espressione di $K_c$ per: $\mathrm{H_2} + \mathrm{I_2} \rightleftharpoons 2\,\mathrm{HI}$; $\mathrm{PCl_5} \rightleftharpoons \mathrm{PCl_3} + \mathrm{Cl_2}$; $\mathrm{Zn(s)} + \mathrm{Cu^{2+}} \rightleftharpoons \mathrm{Zn^{2+}} + \mathrm{Cu(s)}$.
>>> soluzione
$[\mathrm{HI}]^2/([\mathrm{H_2}][\mathrm{I_2}])$; $[\mathrm{PCl_3}][\mathrm{Cl_2}]/[\mathrm{PCl_5}]$; $[\mathrm{Zn^{2+}}]/[\mathrm{Cu^{2+}}]$, poiché i due metalli solidi hanno attività unitaria.
:::

::: esercizio Invertire e sommare [base]
Date $\mathrm{A} \rightleftharpoons \mathrm{B}$ con $K = 12$ e $\mathrm{B} \rightleftharpoons \mathrm{C}$ con $K = 0{,}30$, quanto vale la costante di $\mathrm{C} \rightleftharpoons \mathrm{A}$?
>>> soluzione
La somma delle due dà $\mathrm{A} \rightleftharpoons \mathrm{C}$ con $K = 12 \times 0{,}30 = 3{,}6$. Invertendo, $K = 1/3{,}6 = 0{,}28$.
:::

::: esercizio Il coefficiente moltiplicato [base]
Se per $\mathrm{N_2} + 3\,\mathrm{H_2} \rightleftharpoons 2\,\mathrm{NH_3}$ vale $K = 6{,}4\times10^{-5}$, quanto vale per $\frac{1}{2}\mathrm{N_2} + \frac{3}{2}\mathrm{H_2} \rightleftharpoons \mathrm{NH_3}$?
>>> soluzione
I coefficienti sono dimezzati, quindi la costante si eleva a un mezzo: $\sqrt{6{,}4\times10^{-5}} = 8{,}0\times10^{-3}$.
:::

::: esercizio Il forno aperto [base]
Nel forno da calce a 900 gradi, con $K_p = 2{,}8$ bar, quale pressione parziale di anidride carbonica arresta la decomposizione?
>>> soluzione
Esattamente 2,8 bar: a quel valore il quoziente eguaglia la costante. Sotto, la decomposizione procede; sopra, l'ossido si ricarbonata.
:::

::: esercizio Il solido assente [base]
Perché nella costante della reazione fra zinco metallico e ioni rame compaiono soltanto due specie?
>>> soluzione
Perché zinco e rame metallici sono solidi puri, con attività unitaria. Restano soltanto i due ioni in soluzione.
:::

::: esercizio Da Kc a Kp [medio]
Per $\mathrm{PCl_5} \rightleftharpoons \mathrm{PCl_3} + \mathrm{Cl_2}$ a 500 kelvin vale $K_c = 0{,}042$ con le concentrazioni in moli al litro. Quanto vale $K_p$ in bar?
>>> soluzione
$\Delta n = 1$, quindi $K_p = K_c RT = 0{,}042 \times 0{,}08314 \times 500 = 1{,}75$ bar.
:::

::: esercizio La tabella simmetrica [medio]
Si caricano 0,80 molari di A e 0,80 di B nella reazione $\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C} + \mathrm{D}$ con $K = 16$. Calcola le quattro concentrazioni all'equilibrio.
>>> soluzione
$16 = x^2/(0{,}80-x)^2$, da cui $4{,}0 = x/(0{,}80-x)$ e $x = 0{,}64$. All'equilibrio: A e B a 0,16 molari, C e D a 0,64.
:::

::: esercizio Il quoziente del reattore [medio]
Un reattore contiene 0,50 molari di estere, 0,35 di acqua, 0,22 di acido e 0,40 di alcol, con $K = 4{,}1$. In quale verso procede?
>>> soluzione
$Q = (0{,}50 \times 0{,}35)/(0{,}22 \times 0{,}40) = 1{,}99$, minore di 4,1: la reazione procede verso i prodotti.
:::

::: esercizio L'approssimazione da verificare [medio]
Con $K = 2{,}5\times10^{-4}$ e una concentrazione iniziale di 0,050 molari, calcola l'avanzamento con l'approssimazione e verifica se è lecita per la reazione $\mathrm{A} \rightleftharpoons \mathrm{B} + \mathrm{C}$.
>>> soluzione
$x = \sqrt{2{,}5\times10^{-4} \times 0{,}050} = 3{,}54\times10^{-3}$, cioè il 7,1 per cento di 0,050: sopra il cinque per cento, quindi l'approssimazione va rifiutata e si risolve l'equazione completa, che dà $x = 3{,}41\times10^{-3}$.
:::

::: esercizio L'acqua di irrigazione [medio]
L'acqua di una serra ha una pressione parziale di anidride carbonica in equilibrio di $8{,}0\times10^{-4}$ bar, e l'aria della serra ne contiene $6{,}3\times10^{-4}$. In quale verso avviene lo scambio?
>>> soluzione
Dall'acqua all'aria, perché la pressione di equilibrio dell'acqua supera quella dell'aria. L'acqua cede anidride carbonica finché le due pressioni si eguagliano.
:::

::: esercizio La conversione richiesta [medio]
Un impianto richiede una conversione minima del novantacinque per cento in una reazione uno a uno. Quale costante serve come minimo?
>>> soluzione
$K/(1+K) = 0{,}95$ dà $K = 19$. Una costante inferiore rende l'obiettivo irraggiungibile all'equilibrio, qualunque sia il catalizzatore.
:::

::: esercizio Il calcio in una vasca [medio]
L'acqua di una vasca intermedia contiene 10,2 millimoli al litro di calcio e 2,2 micromoli al litro di carbonato. Con $K_{ps} = 3{,}3\times10^{-9}$, è sovrasatura?
>>> soluzione
$Q = 10{,}2\times10^{-3} \times 2{,}2\times10^{-6} = 2{,}2\times10^{-8}$, cioè 6,8 volte il prodotto di solubilità: l'acqua è sovrasatura e tende a depositare carbonato.
:::

::: esercizio La carica con residuo [avanzato]
Un reattore contiene 0,30 molari di C e 0,30 di D; si aggiungono A e B portandoli a 0,50 molari ciascuno. Con $K = 4{,}0$ per $\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C} + \mathrm{D}$, calcola la composizione finale.
>>> soluzione
$Q = 0{,}09/0{,}25 = 0{,}36$, minore di 4: si procede verso i prodotti. $4{,}0 = (0{,}30+x)^2/(0{,}50-x)^2$, da cui $2{,}0 = (0{,}30+x)/(0{,}50-x)$ e $x = 0{,}233$. All'equilibrio: A e B a 0,267 molari, C e D a 0,533.
:::

::: esercizio Dalla Gibbs alla resa [avanzato]
Una reazione uno a uno ha $\Delta G^\circ = -6{,}0$ kilojoule per mole a 298 kelvin. Quale conversione consente?
>>> soluzione
$\ln K = 6\,000/(8{,}314 \times 298) = 2{,}42$, quindi $K = 11{,}3$ e la conversione vale $11{,}3/12{,}3 = 0{,}92$, cioè il novantadue per cento.
:::

::: esercizio La temperatura del forno [avanzato]
Con $\Delta H^\circ = +178{,}3$ kilojoule per mole e $\Delta S^\circ = +160{,}6$ joule per mole e per kelvin, a quale temperatura la pressione di equilibrio del carbonato di calcio raggiunge la pressione parziale che l'anidride carbonica ha nell'aria di {{pianeta}}?
>>> soluzione
Serve $K_p = {{pco2|3}}$, quindi $\Delta G^\circ = -RT\ln({{pco2|3}}) = +RT \times 1{,}434$. Uguagliando a $178\,300 - 160{,}6\,T$ si ottiene $T(160{,}6 + 11{,}92) = 178\,300$, cioè $T = 1034$ kelvin, pari a 761 gradi.
:::

::: esercizio Il sistema accoppiato [avanzato]
Elenca le equazioni necessarie per calcolare la composizione di un'acqua in equilibrio con calcite e con l'anidride carbonica dell'aria.
>>> soluzione
Le due costanti di dissociazione dell'acido carbonico, il prodotto ionico dell'acqua, il prodotto di solubilità della calcite, la legge di Henry per l'anidride carbonica, il bilancio di massa sul calcio e la condizione di elettroneutralità: sette relazioni per sette incognite, cioè le sei concentrazioni e la quantità di calcite disciolta.
:::

::: esercizio Il reattore con sottrazione [avanzato]
L'impianto dell'acetato distilla via l'acqua mentre la reazione procede, raggiungendo il novantadue per cento di conversione contro il sessantasette dell'equilibrio. Spiega il meccanismo in termini di quoziente.
>>> soluzione
Sottraendo l'acqua si riduce il numeratore del quoziente, che resta quindi sotto la costante anche quando l'estere si accumula. Il sistema continua a procedere verso i prodotti, inseguendo un equilibrio che la sottrazione sposta in continuazione.
:::

::: esercizio Il conto che si fa prima [avanzato]
Scrivi, in cinque righe, la procedura per stabilire se una sintesi proposta sia realizzabile, nell'ordine in cui va eseguita.
>>> soluzione
Si scrive la reazione bilanciata; si calcola l'energia di Gibbs standard dalle tabelle e da essa la costante; si calcola la conversione all'equilibrio nelle condizioni previste e la si confronta con quella richiesta; se è insufficiente si valutano pressione, temperatura e sottrazione del prodotto; solo dopo si passa alla cinetica e alla scelta del catalizzatore.
:::
