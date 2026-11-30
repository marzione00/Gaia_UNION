---
id: m05
titolo: I dischi di Ripa
sottotitolo: Esperimento nel capannone delle serre abbandonate di Ripa, dove uno studente usa come reticoli i vecchi dischi ottici dell'archivio della prima spedizione, misura con un puntatore laser rosso il passo delle loro tracce e poi, con un disco di passo noto, ricava la lunghezza d'onda di un laser viola di cui nessuno ricordava le caratteristiche
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: reticoli di diffrazione; potere risolutivo di un reticolo
fonti: Libro della galassia, capitolo «Diffrazione e potere risolutivo», paragrafi «Reticoli di diffrazione» e «Un'esperienza: un CD come reticolo»; le misure dell'esperimento sono di fantasia
---
## I dischi dell'archivio {#archivio}

Quando la base di {{colonia}} trasferì le coltivazioni in moduli nuovi, le serre di Ripa furono svuotate, e il loro capannone degli attrezzi è diventato un deposito. Fra le casse c'è l'archivio della prima spedizione: centinaia di dischi ottici, CD e DVD su cui erano stati copiati i dati delle prime misure. Molti sono ormai illeggibili, e Ludovica Ferrandi propone a Ettore Valsecchi di usarli in un altro modo. La traccia a spirale su cui sono registrati i dati di un disco ha un passo costante: le spire vicine formano, in ogni piccolo tratto, una serie di solchi paralleli ed equidistanti. Un disco ottico è un reticolo di riflessione.

## Il montaggio {#montaggio}

Ettore fissa un disco in verticale, con la faccia leggibile verso il laser, e punta un laser rosso da 650 nanometri perpendicolarmente alla superficie, vicino al bordo, in modo che il riflesso torni indietro sul laser. Davanti al disco, parallelo a esso, monta uno schermo di cartone bianco con un foro al centro, attraverso cui passa il fascio. Ai lati del foro compaiono due punti luminosi, i primi ordini, e con il CD due punti più lontani, i secondi ordini. Ettore misura con un metro la distanza $L$ fra il disco e lo schermo e la distanza $x$ fra il foro e il centro di un punto. L'angolo di diffrazione si ricava da $\tan\theta = x/L$, e il passo della traccia dall'equazione del reticolo,

$$d = \frac{m\lambda}{\sin\theta}.$$

Lavora in penombra, con un puntatore di classe 2, e osserva soltanto i punti sullo schermo, mai il fascio o i suoi riflessi diretti.

## Le misure {#misure}

| Disco | Laser (nm) | Ordine | $L$ (cm) | $x$ (cm) | $\theta$ | $d$ (nm) |
|---|---|---|---|---|---|---|
| CD | 650 | 1 | 25,0 | 11,2 | 24,1° | 1590 |
| CD | 650 | 2 | 25,0 | 35,4 | 54,8° | 1591 |
| DVD | 650 | 1 | 10,0 | 18,4 | 61,5° | 740 |
| DVD | 532 | 1 | 10,0 | 10,35 | 46,0° | 740 |

Il CD ha un passo di circa 1,59 micrometri, il DVD di circa 0,74 micrometri, in accordo con i valori standard dei due formati, 1,6 e 0,74 micrometri. Il primo e il secondo ordine del CD danno lo stesso passo, una buona prova che i due punti sono davvero ordini dello stesso reticolo. Con il DVD il laser rosso dà soltanto il primo ordine: il secondo richiederebbe $\sin\theta = 2 \times 650/740 > 1$, e manca. Il laser verde, con lunghezza d'onda più corta, cade a un angolo minore, e conferma il passo trovato con il rosso.

## Il laser senza etichetta {#viola}

Nella cassa c'è anche un piccolo laser viola, senza etichetta. Ettore lo usa con il DVD, di cui ora conosce il passo, e rovescia il metodo: dalla posizione del primo ordine ricava la lunghezza d'onda. Con lo schermo a 10,0 centimetri il punto viola cade a 6,55 centimetri dal foro, a un angolo di circa 33,2 gradi, e

$$\lambda = d\sin\theta = 740 \times \sin 33{,}2° \approx 405\ \text{nm}.$$

È la lunghezza d'onda dei laser dei lettori Blu-ray. Ettore prova anche un disco Blu-ray dell'archivio, e lo schermo resta buio ai lati del foro, sia con il rosso sia con il viola: la sua traccia ha un passo di circa 0,32 micrometri, più corto di entrambe le lunghezze d'onda, e l'equazione del reticolo non ha soluzioni con $m = 1$.

## L'incertezza {#incertezza}

Ettore valuta l'incertezza delle sue misure. Le distanze $x$ e $L$ sono lette a un millimetro. L'effetto di quell'errore sul passo dipende dall'angolo: la variazione relativa di $\sin\theta$ vale $\cos^2\theta\,(\Delta x/x - \Delta L/L)$, e il fattore $\cos^2\theta$ diventa piccolo per angoli grandi. Nella misura del CD al primo ordine, con un angolo di 24 gradi, un millimetro su ciascuna distanza pesa al massimo per circa l'1,1 per cento; nella misura del DVD con il rosso, a 61 gradi, soltanto per lo 0,35 per cento. Gli angoli grandi danno quindi misure più precise, a patto di misurare bene la distanza del foro dal centro del punto. Per il laser viola, a 33 gradi, l'incertezza arriva a circa l'1,8 per cento, perché la distanza $x$ è piccola: la lunghezza d'onda vale $405 \pm 7$ nanometri.

## Un reticolo da poco {#potere}

Un disco ottico è un reticolo modesto. Il fascio del laser, largo un paio di millimetri, illumina sul DVD circa 2700 spire: al primo ordine il potere risolutivo vale circa 2700, e separerebbe due lunghezze d'onda distanti un quarto di nanometro intorno a 650. Basta per distinguere le due righe gialle del sodio, ma è lontanissimo dai reticoli degli spettrografi. Allargando il fascio con una lente, Ettore potrebbe illuminare più spire e aumentare il potere risolutivo, ma la traccia di un disco è una spirale, e su un tratto largo le spire smettono di essere parallele.

Infine Ettore osserva il CD alla luce bianca di una lampada. La superficie si accende di strisce colorate che cambiano quando inclina il disco: ogni colore viene diffratto a un angolo diverso, e il disco è uno spettroscopio da tasca.

## Riassunto {#riassunto}

La traccia a spirale di un disco ottico è un reticolo di riflessione. Misurando con un laser di lunghezza d'onda nota la posizione degli ordini su uno schermo parallelo al disco, con $\tan\theta = x/L$ e $d = m\lambda/\sin\theta$, Ettore trova un passo di 1,59 µm per il CD e di 0,74 µm per il DVD. Con il DVD come riferimento ricava la lunghezza d'onda di un laser viola sconosciuto, $405 \pm 7$ nm. Un disco Blu-ray, con passo di 0,32 µm, resta senza primi ordini con queste lunghezze d'onda. Gli angoli grandi riducono l'effetto degli errori di lettura. Con un fascio di due millimetri il potere risolutivo del disco vale qualche migliaio.

## Domande di controllo {#controllo}

::: esercizio Il CD con il verde [base]
A quale angolo cade il primo ordine del CD, di passo 1,59 µm, con il laser verde da 532 nm?
>>> soluzione
$\sin\theta = 532/1590 \approx 0{,}335$, quindi $\theta \approx 19{,}5°$.
:::

::: esercizio Quanti ordini [medio]
Quanti ordini, da ciascuna parte, dà il CD con il laser viola da 405 nm?
>>> soluzione
Serve $m \le d/\lambda = 1590/405 \approx 3{,}9$, quindi tre ordini da ciascuna parte.
:::

::: esercizio Il fascio allargato [avanzato]
Ettore allarga il fascio rosso fino a 6 mm sul CD. Quale potere risolutivo ottiene al secondo ordine, e quale differenza di lunghezza d'onda distingue intorno a 650 nm?
>>> soluzione
Il fascio illumina circa $6/1{,}59 \times 10^{-3} \approx 3800$ spire, e al secondo ordine $R = 2 \times 3800 \approx 7500$, quindi $\Delta\lambda \approx 650/7500 \approx 0{,}09$ nm.
:::

::: esercizio Il DVD con il viola [medio]
A quale angolo cade il primo ordine del DVD, di passo 0,74 µm, con il laser viola da 405 nm, e a quale distanza dal foro su uno schermo a 10,0 cm?
>>> soluzione
$\sin\theta = 405/740 \approx 0{,}547$, $\theta \approx 33{,}2°$, e $x = 10{,}0 \times \tan 33{,}2° \approx 6{,}5$ cm, come nella misura di Ettore.
:::
