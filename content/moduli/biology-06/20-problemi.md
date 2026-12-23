---
id: m20
titolo: Quattordici problemi sulla chiralità
sottotitolo: Dalla geometria del tetraedro all'amplificazione, su tre livelli
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: chiralità; centro stereogenico; enantiomeri; attività ottica; rotazione specifica; eccesso enantiomerico; omochiralità; autocatalisi; luce polarizzata circolarmente; racemizzazione
fonti: A. M. Shaw, Astrochemistry, §1.3, 8.6; P. Atkins, J. de Paula, Physical Chemistry, 11ª ed., cap. 12; Libro della galassia, capitolo «Chiralità e omochiralità», sezione Esercizi
c-gr: g/9.81
c-fluxp: 100*flux
---

Il relitto della navetta da carico a sud di {{colonia}} serve da aula per le verifiche, perché la stiva vuota è l'unico ambiente pressurizzato abbastanza grande da ospitare una classe intera lontano dagli strumenti.

I quattordici problemi che seguono coprono il percorso intero, e sono ordinati per livello crescente.

## Come affrontarli {#come}

I problemi di livello base richiedono una formula sola, applicata direttamente.

I problemi di livello medio richiedono due passaggi, oppure una formula e un'interpretazione.

I problemi avanzati richiedono di scegliere il modello prima di applicarlo, e in due casi di accorgersi che il modello scelto non basta.

I dati del pianeta usati nei problemi sono la gravità, {{g|2}} metri al secondo quadrato, la temperatura media, {{Tc|1}} gradi, il flusso ricevuto, il {{fluxp|1}} per cento di quello terrestre, e la durata del giorno, {{dayH|1}} ore.

## I dati di riferimento {#dati}

| Grandezza | Valore |
|---|---|
| rotazione specifica del saccarosio | +66,5° |
| rotazione specifica della L-alanina, in acido | +14,5° |
| ee isovalina in Murchison | 18,5 % |
| ee isovalina nei ghiacci in ombra | 0,42 % |
| ee isovalina nelle superfici esposte | 2,64 % |
| polarizzazione circolare media del cielo ultravioletto | +0,6 % |
| anisotropia di dissociazione tipica | 5×10⁻³ |
| costante dei gas | 8,314 J/(mol·K) |

## Problemi {#esercizi}

::: esercizio Centri stereogenici [base]
Quanti centri stereogenici ha una molecola con otto stereoisomeri?
>>> soluzione
Da $2^n = 8$ si ricava $n = 3$.
:::

::: esercizio Rotazione misurata [base]
Soluzione di saccarosio a 0,25 g/mL in un tubo da 2 dm. Quale angolo si legge?
>>> soluzione
$\alpha = 66{,}5 \times 2 \times 0{,}25 = 33{,}25$ gradi.
:::

::: esercizio Frazioni dall'eccesso [base]
Quale frazione di forma L corrisponde a un eccesso del 18,5 per cento?
>>> soluzione
$(1+0{,}185)/2 = 0{,}5925$, cioè il 59,25 per cento.
:::

::: esercizio Eccesso dalle aree [base]
Due picchi cromatografici hanno aree 52 300 e 49 700. Quanto vale l'eccesso?
>>> soluzione
$(52\,300-49\,700)/102\,000 = 0{,}0255$, cioè il 2,55 per cento.
:::

::: esercizio Fluttuazione statistica [base]
Quale eccesso casuale tipico ha un campione di $2{,}5\times10^{5}$ molecole?
>>> soluzione
$1/\sqrt{2{,}5\times10^{5}} = 2{,}0\times10^{-3}$, cioè lo 0,20 per cento.
:::

::: esercizio Concentrazione dalla rotazione [medio]
Una soluzione di L-alanina in acido, in un tubo da 1 dm, dà +0,58 gradi. Quale concentrazione ha?
>>> soluzione
$c = \alpha/([\alpha] \, l) = 0{,}58/(14{,}5 \times 1{,}00) = 0{,}040$ grammi per millilitro.
:::

::: esercizio Purezza ottica [medio]
Un campione di saccarosio mostra rotazione specifica di +53,2 gradi. Quale eccesso ha?
>>> soluzione
$53{,}2/66{,}5 = 0{,}80$, cioè l'ottanta per cento.
:::

::: esercizio Il volume della fluttuazione [medio]
A $10^{-3}$ mol/L, quante molecole contiene un cubo di 0,50 µm di lato, e quale eccesso casuale tipico ne risulta?
>>> soluzione
Il volume vale $1{,}25\times10^{-13}$ cm³, e la densità $6{,}0\times10^{17}$ molecole per centimetro cubo, quindi $7{,}5\times10^{4}$ molecole. L'eccesso tipico è $1/\sqrt{7{,}5\times10^{4}} = 3{,}7\times10^{-3}$, cioè lo 0,37 per cento.
:::

::: esercizio Decadimento dell'eccesso [medio]
Un eccesso del 4,0 per cento decade con dimezzamento di 1 500 anni. Quanto resta dopo 4 000 anni?
>>> soluzione
$4{,}0 \times 2^{-4\,000/1\,500} = 4{,}0 \times 2^{-2{,}67} = 0{,}63$ per cento.
:::

::: esercizio Separazione cromatografica [medio]
Quale differenza di energia libera serve per un fattore di separazione di 1,20 a 420 kelvin?
>>> soluzione
$\Delta\Delta G = RT \ln(1{,}20) = 8{,}314 \times 420 \times 0{,}182 = 636$ joule per mole.
:::

::: esercizio L'eccesso dalla fotolisi [avanzato]
Con anisotropia $5\times10^{-3}$, polarizzazione dello 0,6 per cento e distruzione del 95 per cento, quale eccesso si forma? Confrontarlo con il 2,64 per cento misurato nelle superfici esposte e commentare.
>>> soluzione
$ee \approx (g V/2)\ln[1/(1-f)] = (5\times10^{-3} \times 6\times10^{-3}/2) \times 3{,}00 = 4{,}5\times10^{-5}$, cioè lo 0,0045 per cento. Il valore misurato è quasi seicento volte maggiore, quindi la sola fotolisi non rende conto del dato e serve un processo di amplificazione successivo oppure una revisione della misura.
:::

::: esercizio Tempi di amplificazione [avanzato]
Quanti tempi caratteristici servono per portare un eccesso dallo 0,42 per cento al 95 per cento, con la dinamica logistica $d(ee)/d\tau = ee(1-ee^2)$?
>>> soluzione
La soluzione dà $ee/\sqrt{1-ee^2} = C e^{\tau}$, quindi $\Delta\tau = \ln[(0{,}95/0{,}312)/(0{,}0042/1{,}000)] = \ln(725) = 6{,}6$ tempi caratteristici.
:::

::: esercizio Il limite del polarimetro [avanzato]
Un polarimetro ha incertezza di 0,02 gradi sullo zero. Con isovalina a 0,010 g/mL in un tubo da 4 dm e rotazione specifica di 15 gradi, quale eccesso minimo distingue? Basta per i ghiacci in ombra?
>>> soluzione
La rotazione della forma pura vale $15 \times 4 \times 0{,}010 = 0{,}60$ gradi, quindi l'eccesso minimo è $0{,}02/0{,}60 = 0{,}033$, cioè il 3,3 per cento. Il valore dei ghiacci in ombra, 0,42 per cento, resta otto volte sotto quella soglia, quindi la polarimetria non basta e serve la cromatografia.
:::

::: esercizio Progettare il confronto decisivo [avanzato]
Si vuole stabilire se la polarizzazione circolare locale determini il verso dell'eccesso. Indicare quali corpi servono, quante misure e quale esito falsificherebbe l'ipotesi.
>>> soluzione
Servono almeno quattro corpi con polarizzazione locale misurata, due per ciascun verso, e su ciascuno almeno dieci campioni di materiale non esposto e dieci di materiale esposto, per separare l'eredità dall'effetto locale. L'ipotesi prevede che il verso dell'eccesso nei campioni esposti segua il verso della polarizzazione locale. Un corpo con polarizzazione di un verso ed eccesso dell'altro la falsificherebbe, purché la misura del verso del cielo sia indipendente da quella dell'eccesso.
:::
