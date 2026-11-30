---
id: m18
titolo: Problemi di onde e luce su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal viaggio della luce dalla stella alla temperatura che il pianeta avrebbe senza la sua aria, passando per il flusso, le onde della radio, i campi dell'onda, la legge di Malus, la spinta su un pannello, la massa d'aria, la forza sulla vela, un pianeta più lontano, la polvere espulsa, il tempo di una vela, il campo vicino di un'antenna e la pressione nel forno
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: campi che si propagano; velocità della luce e costanti del vuoto; spettro elettromagnetico; finestre dell'atmosfera; intensità e vettore di Poynting; legge dell'inverso del quadrato; costante solare e flusso dei pianeti; quantità di moto della luce; pressione di radiazione; rapporto fra pressione della luce e gravità; vele solari; legge di Malus; luminosità delle stelle
fonti: Libro della galassia, capitolo «Onde elettromagnetiche e pressione della luce», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-tl: a*1.496e11/3e8/60
c-wm: flux*1361
c-em: sqrt(2*flux*1361/(3e8*8.854e-12))
c-ig: flux*1361*0.87
c-fp: flux*1361*0.87*20/3e8*1e6
c-im: flux*1361*exp(-0.1*2)
c-fv: 2*flux*1361*1000/3e8*1000
c-wq: flux*1361/4
c-ms: a^3/(year/365.25)^2
c-bd: 0.57*Lstar/ms
c-bg: bd/2.5
c-ac: 2*flux*1361/(3e8*0.010)*1000
c-td: 1e4/(ac/1000)/86400
c-te: ((1-albedo)*flux*1361/(4*5.67e-8))^0.25
c-dt: T-((1-albedo)*flux*1361/(4*5.67e-8))^0.25
---
## I dati {#dati}

I problemi usano $c = 3{,}00 \times 10^{8}$ m/s, $\varepsilon_0 = 8{,}854 \times 10^{-12}$ F/m, $\mu_0 = 4\pi \times 10^{-7}$ T·m/A, la costante di Stefan-Boltzmann $\sigma = 5{,}67 \times 10^{-8}$ W/(m²·K⁴), l'unità astronomica $1{,}496 \times 10^{11}$ m e la costante solare 1361 W/m². Su {{pianeta}} la stella è circa {{Lstar|0}} volte più luminosa del Sole e dista circa {{a|2}} unità astronomiche; il flusso al limite dell'atmosfera è di circa {{wm|0}} W/m², l'albedo del pianeta circa {{albedo|2}} e la temperatura media del suolo circa {{T|0}} K.

## Come verificare un risultato {#verifica}

Tre domande scoprono la maggior parte degli errori in questi problemi. La grandezza cercata è un'intensità, una pressione o una forza? Le prime due si riferiscono a un metro quadrato, la terza a tutta la superficie, e la conversione fra intensità e pressione passa sempre per una divisione per $c$, che fa crollare il numero di otto ordini di grandezza. La superficie assorbe, riflette o è inclinata? Il fattore cambia fra uno e due, e un'inclinazione introduce coseni che non vanno dimenticati. E il risultato ha un ordine di grandezza ragionevole? Le pressioni della luce si misurano in micropascal, i campi elettrici della luce stellare in centinaia di volt al metro, e le lunghezze d'onda radio in centimetri o metri.

## Livello base {#base}

::: esercizio Il viaggio della luce [base]
Quanto tempo impiega la luce della stella a raggiungere il pianeta?
>>> soluzione
$t = d/c$, con $d$ pari a {{a|2}} unità astronomiche: circa {{tl|0}} minuti.
:::

::: esercizio Il flusso del pianeta [base]
Verifica il flusso al limite dell'atmosfera a partire dalla luminosità e dalla distanza della stella, usando la costante solare.
>>> soluzione
$F = 1361 \times L/d^2$, con $L$ in luminosità solari e $d$ in unità astronomiche: circa {{wm|0}} W/m².
:::

::: esercizio La radio [base]
Quanto è lunga un'onda radio a 100 MHz?
>>> soluzione
$\lambda = 3{,}00 \times 10^{8}/10^{8} = 3{,}0$ m.
:::

::: esercizio Il campo magnetico [base]
Un'onda ha un campo elettrico d'ampiezza 1000 V/m. Quanto vale l'ampiezza del suo campo magnetico?
>>> soluzione
$B = E/c \approx 3{,}3 \times 10^{-6}$ T.
:::

::: esercizio Malus [base]
Luce polarizzata di 200 W/m² attraversa un polarizzatore inclinato di 70°. Quanta ne passa?
>>> soluzione
$200 \times \cos^2 70° = 200 \times 0{,}117 \approx 23$ W/m².
:::

## Livello medio {#medio}

::: esercizio Il campo della stella [medio]
Quale ampiezza avrebbe il campo elettrico di un'onda sinusoidale con l'intensità della luce della stella al limite dell'atmosfera?
>>> soluzione
$E_0 = \sqrt{2I/(c\varepsilon_0)} \approx$ {{em|0}} V/m.
:::

::: esercizio La spinta sul pannello [medio]
Un pannello nero di 20 m² riceve al suolo l'87% della luce del limite dell'atmosfera, perpendicolarmente. Quale forza esercita su di esso la luce?
>>> soluzione
$F = IA/c \approx$ {{fp|0}} µN, il peso di pochi milligrammi.
:::

::: esercizio La massa d'aria [medio]
Con uno spessore ottico di 0,10, quale flusso diretto arriva con la stella a 60° dalla verticale?
>>> soluzione
La massa d'aria è 2, e $I = I_0e^{-0{,}2} \approx$ {{im|0}} W/m².
:::

::: esercizio La forza sulla vela [medio]
Una vela perfettamente riflettente di 1000 m² è perpendicolare alla luce della stella alla distanza del pianeta. Quale forza riceve?
>>> soluzione
$F = 2IA/c \approx$ {{fv|2}} mN.
:::

::: esercizio Il pianeta più lontano [medio]
Quale flusso riceverebbe un pianeta a una distanza doppia dalla stella?
>>> soluzione
Un quarto: circa {{wq|0}} W/m².
:::

## Livello avanzato {#avanzato}

::: esercizio La polvere espulsa [avanzato]
Intorno a questa stella il rapporto fra spinta della luce e gravità vale circa {{bd|1}}$/(\rho s)$, con $\rho$ in g/cm³ e $s$ in µm. Un granello di roccia di 1 µm di raggio, con densità 2,5 g/cm³, staccato da una cometa in orbita circolare, resta legato alla stella?
>>> soluzione
Il rapporto vale circa {{bg|2}}, più di un mezzo e anzi più di uno: la luce supera la gravità, e il granello viene spinto fuori dal sistema.
:::

::: esercizio Dieci chilometri al secondo [avanzato]
Quanto tempo impiega una vela da 10 g/m², alla distanza del pianeta, ad acquistare 10 km/s, se la spinta resta la stessa?
>>> soluzione
L'accelerazione è circa {{ac|2}} mm/s², e $t = \Delta v/a \approx$ {{td|0}} giorni.
:::

::: esercizio Il campo vicino [avanzato]
Fino a quale distanza si estende il campo vicino di una parabola di 2,0 m a 10 GHz?
>>> soluzione
$\lambda = 3$ cm e $2D^2/\lambda = 2 \times 4/0{,}03 \approx 270$ m.
:::

::: esercizio La pressione nel forno [avanzato]
Quale pressione esercita la radiazione all'equilibrio dentro un forno a 3000 K?
>>> soluzione
$p = 4\sigma T^4/(3c) = 4 \times 5{,}67 \times 10^{-8} \times 8{,}1 \times 10^{13}/(9{,}0 \times 10^{8}) \approx 0{,}020$ Pa.
:::

::: esercizio Il pianeta senza aria [avanzato]
Quale temperatura media avrebbe il pianeta se emettesse come un corpo nero e assorbisse la luce della stella con la sua albedo, senza l'effetto della sua aria? Confrontala con quella misurata.
>>> soluzione
$T = [(1 - A)F/(4\sigma)]^{1/4} \approx$ {{te|0}} K. Il suolo misura in media circa {{T|0}} K: l'aria d'anidride carbonica lo scalda di circa {{dt|0}} K.
:::
