---
id: m18
titolo: Problemi di interferenza e interferometri su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalle frange del laser rosso al suolo che si abbassa sotto la miniera, passando per lo specchio che avanza, lo strato della visiera, la bolla di sapone, la coerenza del diodo, il giroscopio del rover, la sbarra d'acciaio, la base dei telescopi, il carrello della linea di ritardo, l'onda sintetica, il quarto di frangia, il velo d'olio inclinato, la potenza contro il rumore e la sbarra di invar
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: sovrapposizione e fase; differenza di cammino; coerenza; esperimento di Young; intensità delle frange; interferenza nei film sottili; strati antiriflesso e specchi dielettrici; interferometro di Michelson; misure di lunghezza con la luce; interferometri astronomici
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-dh: dayH
c-omu: 2*pi/(dayH*3600)*1e6
c-gy: 8*pi*2000*pi*0.04^2*(2*pi/(dayH*3600))/(1.55e-6*3e8)*1e6
c-vr: 200*(2*pi/(dayH*3600))*cos(30*pi/180)*1000
---
## I dati {#dati}

I problemi usano la velocità della luce $c = 3{,}00 \times 10^{8}$ m/s, la costante di Planck $h = 6{,}63 \times 10^{-34}$ J·s e, quando non è indicato altro, luce visibile da 550 nm. Su {{pianeta}} il giorno dura circa {{dh|2}} ore, e il pianeta ruota quindi con una velocità angolare di circa {{omu|1}} microradianti al secondo. Senza atmosfera la luce viaggia ovunque con indice uguale a uno, e i cammini ottici all'aperto coincidono con le distanze geometriche.

## Come verificare un risultato {#verifica}

Tre controlli smascherano quasi tutti gli errori di questi problemi. Il primo riguarda le unità: lunghezze d'onda in nanometri, spessori in nanometri, distanze in metri, e la conversione va fatta prima di ogni prodotto. Il secondo riguarda i fattori due: in un interferometro a riflessione lo specchio che si sposta di $x$ allunga il cammino di $2x$, e in un film sottile la luce attraversa lo spessore due volte. Il terzo riguarda le inversioni alle riflessioni, da contare una per una prima di scrivere la condizione di rinforzo. Un ordine di grandezza aiuta sempre: le frange di due fenditure distanti qualche decimo di millimetro, su uno schermo a qualche metro, distano qualche millimetro.

## Livello base {#base}

::: esercizio Le frange del laser rosso [base]
Due fenditure distanti 0,30 mm, illuminate da un laser, producono su uno schermo lontano 3,0 m frange chiare distanti 6,3 mm. Quanto vale la lunghezza d'onda?
>>> soluzione
$\lambda = \Delta y\, d/L = 6{,}3 \times 10^{-3} \times 0{,}30 \times 10^{-3}/3{,}0 = 6{,}3 \times 10^{-7}$ m, 630 nm.
:::

::: esercizio Lo specchio che avanza [base]
In un interferometro di Michelson illuminato con luce verde da 532 nm passano 400 frange mentre uno specchio si sposta. Di quanto si è spostato?
>>> soluzione
Ogni frangia corrisponde a $\lambda/2 = 266$ nm, quindi $400 \times 266 \approx 1{,}06 \times 10^{5}$ nm, circa 106 µm.
:::

::: esercizio Lo strato della visiera [base]
Quale spessore deve avere uno strato antiriflesso di indice 1,38 sulla visiera, perché cancelli il riflesso della luce da 600 nm?
>>> soluzione
$d = \lambda/(4n) = 600/(4 \times 1{,}38) \approx 109$ nm.
:::

::: esercizio La bolla di sapone [base]
Una lamina d'acqua saponata, di indice 1,33 e spessa 400 nm, è guardata di fronte in luce bianca. Quali lunghezze d'onda visibili riflette con il massimo rinforzo?
>>> soluzione
Fra aria e lamina c'è una sola inversione, quindi il rinforzo richiede $2nd = (m + 1/2)\lambda$. Con $2nd = 1064$ nm si ottengono 709 nm per $m = 1$ e 426 nm per $m = 2$: un rosso scuro e un violetto, che insieme danno una tinta porpora.
:::

::: esercizio La coerenza del diodo [base]
Un diodo luminoso giallo emette intorno a 590 nm con una banda di 15 nm. Fino a quale differenza di cammino produce frange?
>>> soluzione
$\ell_c \approx \lambda^2/\Delta\lambda = 590^2/15 \approx 2{,}3 \times 10^{4}$ nm, circa 23 µm.
:::

## Livello medio {#medio}

::: esercizio Il giroscopio del rover [medio]
Un giroscopio più piccolo di quello di Mois ha 2000 spire di fibra su un cilindro di 8 cm di diametro e usa luce da 1550 nm. Quale differenza di fase misura, fermo e con l'asse parallelo all'asse del pianeta?
>>> soluzione
L'area efficace vale $2000 \times \pi \times 0{,}04^2 \approx 10$ m². Con la velocità angolare del pianeta, $\Delta\varphi = 8\pi A\Omega/(\lambda c)$ vale circa {{gy|0}} microradianti.
:::

::: esercizio La sbarra d'acciaio [medio]
Una sbarra d'acciaio lunga 150 mm, con coefficiente di dilatazione $12 \times 10^{-6}$ per kelvin, passa da −60 °C a +90 °C come braccio di un interferometro con un laser da 633 nm. Quante frange passano?
>>> soluzione
$\Delta L = 12 \times 10^{-6} \times 0{,}150 \times 150 = 270$ µm e $N = 2\Delta L/\lambda = 540 \times 10^{-6}/633 \times 10^{-9} \approx 850$ frange.
:::

::: esercizio La base dei telescopi [medio]
Una stella ha un diametro angolare di 2,0 millesimi di secondo d'arco. Quale base fa sparire per la prima volta le frange a 700 nm?
>>> soluzione
$\theta = 2{,}0 \times 10^{-3}/206\,265 \approx 9{,}7 \times 10^{-9}$ rad, e $B = 1{,}22\,\lambda/\theta = 1{,}22 \times 7{,}0 \times 10^{-7}/9{,}7 \times 10^{-9} \approx 88$ m.
:::

::: esercizio Il carrello della linea di ritardo [medio]
Due telescopi distano 200 m. Una stella che passa nel piano dei due telescopi si trova a 30° dalla verticale e si sposta per la rotazione del pianeta. A quale velocità deve muoversi il carrello che compensa la differenza di cammino?
>>> soluzione
La differenza di cammino vale $B\sin\theta$, e cambia con rapidità $B\cos\theta\,\Omega$. Con la velocità angolare del pianeta si ottengono circa {{vr|0}} millimetri al secondo, e il carrello deve tenere questa velocità con un errore di pochi nanometri.
:::

::: esercizio L'onda sintetica [medio]
Due laser lavorano a 632,8 nm e a 633,0 nm. Quale lunghezza d'onda sintetica producono, e perché è utile?
>>> soluzione
$\Lambda = 632{,}8 \times 633{,}0/0{,}2 \approx 2{,}0 \times 10^{6}$ nm, circa 2 mm. Permette di stabilire il numero intero di frange per distanze note già al millimetro, senza contarle tutte.
:::

## Livello avanzato {#avanzato}

::: esercizio Il quarto di frangia [avanzato]
Due onde coerenti di uguale intensità $I_0$ si sovrappongono con una differenza di cammino di un quarto di lunghezza d'onda. Quanto vale l'intensità risultante, confrontata con il massimo?
>>> soluzione
$I = 4I_0\cos^2(\Delta\varphi/2)$ con $\Delta\varphi = \pi/2$, quindi $I = 4I_0 \times 0{,}5 = 2I_0$, metà del massimo $4I_0$ e uguale alla somma delle due intensità separate.
:::

::: esercizio Il velo d'olio inclinato [avanzato]
Un velo d'olio di indice 1,45 galleggia sull'acqua di una vasca delle serre, di indice 1,33. Guardato di fronte, appare verde per il rinforzo dei 550 nm al primo ordine. Quanto è spesso, e quale colore rinforza guardato con un'incidenza di 45°?
>>> soluzione
C'è una sola inversione, sulla faccia superiore, quindi $2nd = \lambda/2$ e $d = 550/(4 \times 1{,}45) \approx 95$ nm. A 45° $\sin\theta_t = 0{,}707/1{,}45 \approx 0{,}488$ e $\cos\theta_t \approx 0{,}873$, quindi $\lambda = 4nd\cos\theta_t \approx 480$ nm: il velo appare blu.
:::

::: esercizio La potenza contro il rumore [avanzato]
Con 1 W di luce da 1064 nm, in un millisecondo, il rumore dei fotoni limita lo spostamento misurabile di uno specchio a circa 1,2 fm. Quale potenza serve per scendere a 0,1 fm nello stesso tempo?
>>> soluzione
Lo spostamento minimo va come $1/\sqrt P$, quindi serve un fattore $(1{,}2/0{,}1)^2 = 144$ in potenza: circa 140 W.
:::

::: esercizio La sbarra di invar [avanzato]
Lunardi ripete la sua misura con una sbarra di invar di 200 mm, con coefficiente $1{,}2 \times 10^{-6}$ per kelvin, da −40 °C a +80 °C e con il laser da 632,8 nm. Quante frange conta, e quale errore relativo introduce una frangia perduta?
>>> soluzione
$\Delta L = 1{,}2 \times 10^{-6} \times 0{,}200 \times 120 \approx 28{,}8$ µm e $N = 2\Delta L/\lambda \approx 91$ frange. Una frangia perduta vale circa l'1,1% del totale, sette volte più che con il titanio: per misurare materiali che si dilatano poco servono contatori che seguano frazioni di frangia.
:::

::: esercizio Il suolo che si abbassa [avanzato]
Il radar della sonda di Para, con onde da 10 cm, guardava il suolo con un'inclinazione di 35° rispetto alla verticale. Sopra la miniera di Duora l'interferogramma mostra quattro frange. Se il suolo si è mosso soltanto in verticale, di quanto si è abbassato?
>>> soluzione
Quattro frange valgono $4 \times 5 = 20$ cm nella direzione della sonda. Uno spostamento verticale $h$ ha in quella direzione la componente $h\cos 35°$, quindi $h = 20/0{,}819 \approx 24$ cm.
:::
