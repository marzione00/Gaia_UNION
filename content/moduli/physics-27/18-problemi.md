---
id: m18
titolo: Problemi di specchi, lenti e telescopi su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal raggio che entra nella laguna alla camera oscura migliore, passando per lo specchio della cabina, la lente che proietta, le diottrie, il cannocchiale, l'angolo limite del cristallo verde, il fondale che inganna, l'immagine della stella, la magnitudine limite, l'orizzonte del faro, lo specchio da barba, la lunghezza di un telescopio e la lente divergente
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: riflessione e specchi piani; rifrazione e legge di Snell; indice di rifrazione e dispersione; riflessione totale; specchi sferici; lenti sottili e punti coniugati; ingrandimento; telescopio rifrattore; raccolta della luce e magnitudine limite; aberrazioni
fonti: Libro della galassia, capitolo «Specchi, lenti e telescopi», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-th: 2*sqrt(flux*1361/(5.67e-8*7760^4))*180/pi
c-is: 1500*2*sqrt(flux*1361/(5.67e-8*7760^4))
c-hz: sqrt(2*R*1000*40)/1000
---
## I dati {#dati}

I problemi usano per l'acqua della laguna l'indice 1,33, per il vetro comune 1,50 e per il cristallo verde del pianeta 1,62. Su {{pianeta}} la stella, con una superficie a circa 7760 K, ha un diametro apparente di circa {{th|2}} gradi, e il pianeta ha un raggio di circa {{R|0}} km. L'occhio nudo, sotto un cielo buio, arriva alla sesta magnitudine con una pupilla di 7 mm.

## Come verificare un risultato {#verifica}

Tre abitudini evitano quasi tutti gli errori in questi problemi. Disegnare sempre il diagramma dei raggi, almeno a mano libera, prima di usare le formule: dice subito se l'immagine è reale o virtuale, diritta o capovolta, più grande o più piccola, e quindi quale segno aspettarsi. Rispettare una sola convenzione per i segni dall'inizio alla fine, con distanze focali negative per le lenti divergenti e distanze d'immagine negative per le immagini virtuali. Controllare i casi limite: un oggetto molto lontano deve avere l'immagine nel fuoco, un oggetto nel fuoco deve mandarla all'infinito, e un angolo d'incidenza nullo deve lasciare il raggio senza deviazione.

## Livello base {#base}

::: esercizio Il raggio nella laguna [base]
Un raggio entra nell'acqua della laguna con un angolo d'incidenza di 50°. Con quale angolo prosegue?
>>> soluzione
$\sin\theta_2 = \sin 50°/1{,}33 \approx 0{,}576$, quindi $\theta_2 \approx 35{,}2°$.
:::

::: esercizio Lo specchio che si allontana [base]
Una persona si allontana da uno specchio piano passando da 1,0 a 2,5 m. Di quanto aumenta la distanza fra lei e la sua immagine?
>>> soluzione
La distanza dall'immagine è il doppio di quella dallo specchio: passa da 2,0 a 5,0 m, e aumenta di 3,0 m.
:::

::: esercizio La lente che proietta [base]
Una lente convergente da 10 cm proietta l'immagine di un oggetto a 30 cm. Dove si forma l'immagine, e con quale ingrandimento?
>>> soluzione
$1/q = 1/10 - 1/30 = 1/15$, $q = 15$ cm; $m = -15/30 = -0{,}5$.
:::

::: esercizio Le diottrie [base]
Quale potere ha una lente divergente con distanza focale di 40 cm?
>>> soluzione
$P = 1/(-0{,}40) = -2{,}5$ diottrie.
:::

::: esercizio Il cannocchiale [base]
Un cannocchiale ha un obiettivo da 1200 mm e un oculare da 20 mm. Quanto ingrandisce?
>>> soluzione
$1200/20 = 60$ volte, con l'immagine capovolta.
:::

## Livello medio {#medio}

::: esercizio L'angolo limite del cristallo [medio]
Quale angolo limite ha il cristallo verde verso l'aria?
>>> soluzione
$\theta_c = \arcsin(1/1{,}62) \approx 38{,}1°$.
:::

::: esercizio Il fondale che inganna [medio]
Un fondale della laguna è profondo 3,0 m. Quanto sembra profondo a chi lo guarda in verticale dalla barca?
>>> soluzione
$3{,}0/1{,}33 \approx 2{,}26$ m.
:::

::: esercizio L'immagine della stella [medio]
Quanto è larga l'immagine della stella nel fuoco di un telescopio con distanza focale di 1500 mm?
>>> soluzione
$d = f\theta \approx$ {{is|1}} mm.
:::

::: esercizio La magnitudine limite [medio]
Fino a quale magnitudine si arriva, a occhio, con un telescopio di 20 cm?
>>> soluzione
$m = 6 + 5\log_{10}(200/7) \approx 6 + 7{,}3 = 13{,}3$.
:::

::: esercizio L'orizzonte del faro [medio]
Fino a quale distanza si vede dal livello del mare la lanterna di un faro alta 40 m sul pianeta?
>>> soluzione
$d = \sqrt{2Rh} \approx$ {{hz|1}} km.
:::

## Livello avanzato {#avanzato}

::: esercizio Lo specchio da barba [avanzato]
Uno specchio concavo ha un raggio di curvatura di 60 cm. Dove si forma l'immagine di un viso a 20 cm, e quanto è ingrandita?
>>> soluzione
$1/q = 2/60 - 1/20 = -1/60$, $q = -60$ cm: immagine virtuale dietro lo specchio, diritta, con $m = 60/20 = 3$.
:::

::: esercizio La lunghezza del telescopio [avanzato]
Quanto è lungo un cannocchiale kepleriano con obiettivo da 90 cm e oculare da 3 cm, regolato per oggetti lontani e per un occhio rilassato?
>>> soluzione
Il fuoco dell'obiettivo coincide con quello dell'oculare: la lunghezza è $90 + 3 = 93$ cm.
:::

::: esercizio La lente biconcava [avanzato]
Una lente biconcava di vetro ha due superfici di raggio 20 cm. Quale distanza focale ha?
>>> soluzione
Con la convenzione dei segni $R_1 = -20$ cm e $R_2 = +20$ cm: $1/f = 0{,}50 \times (-1/20 - 1/20) = -0{,}05$ per cm, $f = -20$ cm.
:::

::: esercizio La dispersione nel prisma [avanzato]
Un prisma di 60° di cristallo verde ha indici 1,615 per il rosso e 1,628 per l'azzurro. Calcola le due deviazioni minime e il loro scarto.
>>> soluzione
$D = 2\arcsin(n/2) - 60°$: per il rosso $2 \times 53{,}85° - 60° \approx 47{,}7°$, per l'azzurro $2 \times 54{,}49° - 60° \approx 49{,}0°$; lo scarto è di circa 1,3°.
:::

::: esercizio La camera oscura migliore [avanzato]
Quale foro dà l'immagine più nitida in una camera oscura lunga 3,0 m, con luce da 550 nm?
>>> soluzione
$d \approx 1{,}9\sqrt{\lambda L} = 1{,}9\sqrt{5{,}5 \times 10^{-7} \times 3{,}0} \approx 2{,}4$ mm.
:::
