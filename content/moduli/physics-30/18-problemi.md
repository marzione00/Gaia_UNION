---
id: m18
titolo: Problemi di radiazione termica e luce delle stelle su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla parete del borgo al calore di una notte d'inverno, passando per il massimo del ghiaccio, il fotone ultravioletto, la stella più fredda, la Terra senza serra, la luminosità della stella, il flusso al pianeta, la serra sottile, i fotoni di una lampada, il radiatore della cupola, il raggio di una gigante, la sfera nera in orbita, la legge classica e i fotoni del fondo cosmico
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: irraggiamento ed emissività; corpo nero; legge di Planck e quanti; legge di Wien; legge di Stefan-Boltzmann; fotoni di una sorgente; temperatura, raggio e luminosità delle stelle; indice di colore e classi spettrali; temperatura di equilibrio dei pianeti; effetto serra; fondo cosmico di microonde
fonti: Libro della galassia, capitolo «Radiazione termica e luce delle stelle», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-dh: dayH
c-lw: 2.898e-3/T*1e6
c-sp: Lstar*3.828e26/(4*pi*(a*1.496e11)^2)
c-teq: (flux*1361*(1-albedo)/(4*5.67e-8))^0.25
c-gh: T-(flux*1361*(1-albedo)/(4*5.67e-8))^0.25
c-t0: (flux*1361/(4*5.67e-8))^0.25
c-kwh: 52*dayH/2
---
## I dati {#dati}

I problemi usano la costante di Stefan-Boltzmann $\sigma = 5{,}67 \times 10^{-8}$ W/(m²K⁴), la costante di Wien $b = 2{,}898 \times 10^{-3}$ m·K, la costante di Planck $h = 6{,}63 \times 10^{-34}$ J·s, la costante di Boltzmann $k = 1{,}38 \times 10^{-23}$ J/K, la luminosità del Sole $L_\odot = 3{,}83 \times 10^{26}$ W, il raggio solare $R_\odot = 6{,}96 \times 10^{8}$ m e la temperatura del Sole, 5772 K. Su {{pianeta}} la stella ha una temperatura di circa 7760 K e una luminosità di circa {{Lstar|0}} volte quella del Sole, l'orbita ha un raggio di {{a|3}} unità astronomiche, l'albedo vale {{albedo|2}}, la temperatura media della superficie {{T|0}} K e il giorno dura {{dh|1}} ore.

## Come verificare un risultato {#verifica}

Le leggi della radiazione nascondono tre trappole, ciascuna con un controllo rapido. La prima è la scala delle temperature: nelle quarte potenze e nella legge di Wien la temperatura va sempre in kelvin, e un risultato ottenuto con i gradi Celsius si riconosce perché è assurdamente piccolo o negativo. La seconda è la quarta potenza stessa: un raddoppio della temperatura moltiplica la potenza per sedici, e una temperatura che cresce soltanto del 19 per cento raddoppia la potenza, quindi i risultati vanno confrontati con questa sensibilità. La terza riguarda la geometria dei pianeti: un pianeta intercetta la luce con un disco e irraggia da una sfera, e il fattore quattro fra le due aree è la prima cosa da controllare in ogni bilancio.

## Livello base {#base}

::: esercizio La parete del borgo [base]
Quanta potenza per metro quadrato emette una parete a 290 K con emissività 0,90?
>>> soluzione
$P/A = 0{,}90 \times 5{,}67 \times 10^{-8} \times 290^4 \approx 360$ W/m².
:::

::: esercizio Il massimo del ghiaccio [base]
Dove cade il massimo di Wien della radiazione emessa dalla superficie del pianeta, alla sua temperatura media?
>>> soluzione
$\lambda_{\max} = b/T$, circa {{lw|1}} µm, nell'infrarosso termico.
:::

::: esercizio Il fotone ultravioletto [base]
Quanta energia porta un fotone da 250 nm, in elettronvolt?
>>> soluzione
$E = hc/\lambda \approx 1240$ eV·nm$/250$ nm $\approx 4{,}96$ eV.
:::

::: esercizio La stella più fredda [base]
Lo spettro di una stella ha il massimo a 600 nm. Quale temperatura ha, e in quale classe spettrale cade all'incirca?
>>> soluzione
$T = b/\lambda_{\max} = 2{,}898 \times 10^{-3}/6{,}00 \times 10^{-7} \approx 4830$ K, una stella di classe K.
:::

::: esercizio La Terra senza serra [base]
Con una costante solare di 1361 W/m² e un'albedo di 0,30, quale temperatura di equilibrio ha la Terra?
>>> soluzione
$T_{\text{eq}} = [1361 \times 0{,}70/(4 \times 5{,}67 \times 10^{-8})]^{1/4} \approx 255$ K.
:::

## Livello medio {#medio}

::: esercizio La luminosità della stella [medio]
La stella del pianeta ha un raggio di 1,75 raggi solari e una temperatura di 7760 K. Quante luminosità solari emette?
>>> soluzione
$L/L_\odot = 1{,}75^2 \times (7760/5772)^4 \approx 3{,}06 \times 3{,}27 \approx 10$.
:::

::: esercizio Il flusso al pianeta [medio]
Con la luminosità della stella e il raggio dell'orbita, quale flusso arriva al pianeta, sapendo che un'unità astronomica vale $1{,}496 \times 10^{11}$ m?
>>> soluzione
$S = L/(4\pi d^2) \approx$ {{sp|0}} W/m².
:::

::: esercizio La serra sottile [medio]
Quale temperatura di equilibrio ha il pianeta, con il flusso ricevuto e la sua albedo, e quanto vale il suo effetto serra?
>>> soluzione
$T_{\text{eq}} = [S(1 - A)/(4\sigma)]^{1/4} \approx$ {{teq|0}} K. La temperatura media misurata la supera di circa {{gh|0}} K, l'effetto serra dell'anidride carbonica.
:::

::: esercizio I fotoni di una lampada [medio]
Una lampada emette 10 W di luce verde a 550 nm. Quanti fotoni emette al secondo?
>>> soluzione
Un fotone porta $hc/\lambda \approx 3{,}6 \times 10^{-19}$ J, quindi la lampada ne emette circa $10/3{,}6 \times 10^{-19} \approx 2{,}8 \times 10^{19}$ al secondo.
:::

::: esercizio Il radiatore della cupola [medio]
Una cupola deve smaltire 50 kW con un radiatore a 300 K, con emissività 0,90, rivolto verso un cielo equivalente a un corpo nero a 150 K. Quale area serve?
>>> soluzione
Ogni metro quadrato disperde $0{,}90\sigma(300^4 - 150^4) \approx 388$ W, quindi servono circa $50\,000/388 \approx 130$ m².
:::

## Livello avanzato {#avanzato}

::: esercizio Il raggio di una gigante [avanzato]
Una stella a 4500 K ha una luminosità di 150 volte quella del Sole. Quale raggio ha?
>>> soluzione
$R/R_\odot = \sqrt{150} \times (5772/4500)^2 \approx 12{,}2 \times 1{,}65 \approx 20$ raggi solari.
:::

::: esercizio La sfera nera in orbita [avanzato]
Una sfera nera, con albedo nulla ed emissività uno, ruota rapidamente in orbita attorno alla stella alla stessa distanza del pianeta. Quale temperatura raggiunge? Perché è più calda della temperatura di equilibrio del pianeta?
>>> soluzione
$T = [S/(4\sigma)]^{1/4} \approx$ {{t0|0}} K. È più calda perché assorbe tutta la luce, mentre il pianeta, con il suo ghiaccio, ne riflette più di metà.
:::

::: esercizio La legge classica [avanzato]
Con $x = hc/(\lambda kT)$, la legge di Rayleigh-Jeans sovrastima la radianza di Planck del fattore $(e^x - 1)/x$. Quanto vale l'errore per $x = 0{,}1$? E per le microonde da 1 cm emesse da un corpo a 300 K, con $hc/k = 1{,}44 \times 10^{-2}$ m·K?
>>> soluzione
Per $x = 0{,}1$ il fattore vale $(1{,}105 - 1)/0{,}1 \approx 1{,}05$, un errore del 5 per cento. Per le microonde $x = 1{,}44 \times 10^{-2}/(0{,}01 \times 300) \approx 0{,}0048$, e l'errore è di circa lo 0,24 per cento: in quella regione la legge classica basta.
:::

::: esercizio I fotoni del fondo cosmico [avanzato]
Quale energia media hanno i fotoni del fondo cosmico, a 2,725 K, e a quale lunghezza d'onda corrisponde un fotone con quell'energia?
>>> soluzione
$E = 2{,}70kT \approx 2{,}70 \times 1{,}38 \times 10^{-23} \times 2{,}725 \approx 1{,}0 \times 10^{-22}$ J, circa $6{,}3 \times 10^{-4}$ eV, e $\lambda = hc/E \approx 2{,}0$ mm.
:::

::: esercizio Il calore di una notte [avanzato]
Una cupola verniciata di bianco perderebbe per irraggiamento circa 55 kW, una cupola rivestita di pellicola metallizzata circa 3 kW. Quanta energia si risparmia in una notte del pianeta, che dura metà del giorno?
>>> soluzione
La differenza è di 52 kW per metà di un giorno di {{dh|1}} ore, cioè circa {{kwh|0}} kWh per notte.
:::
