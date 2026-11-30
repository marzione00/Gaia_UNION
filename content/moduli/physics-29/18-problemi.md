---
id: m18
titolo: Problemi di diffrazione e potere risolutivo su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla fessura del laser alla massa della stella, passando per il telescopio della cresta, la pupilla di notte, il reticolo fitto, il quarzo nel diffrattometro, il disco sul sensore, la sonda sopra la base, il doppietto al secondo ordine, la rotazione nelle righe, il cielo terrestre a confronto, il capello, gli ordini mancanti, il pianeta troppo vicino alla sua stella e l'antenna orientabile
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: diffrazione da una fenditura; principio di Babinet; disco di Airy; criterio di Rayleigh; risoluzione dell'occhio e degli strumenti; turbolenza e ottica adattiva; campionamento e pixel; coronografi e pianeti extrasolari; reticoli di diffrazione; potere risolutivo di un reticolo; spettrografi e velocità radiali; legge di Bragg e raggi X
fonti: Libro della galassia, capitolo «Diffrazione e potere risolutivo», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-dh: dayH
c-yy: year/365.25
c-v4: sqrt(g*(R*1000)^2/((R+400)*1000))
c-vg4: sqrt(g*(R*1000)^2/((R+400)*1000))*R/(R+400)
c-tp: 0.895/(sqrt(g*(R*1000)^2/((R+400)*1000))*R/(R+400))*1e6
c-vrot: 2*pi*R*1000/(dayH*3600)
c-dl: 2*pi*R*1000/(dayH*3600)/3e8*550e-9*1e12
c-ms: a^3/(year/365.25)^2
---
## I dati {#dati}

I problemi usano la velocità della luce $c = 3{,}00 \times 10^{8}$ m/s, il fattore di conversione di 206 265 secondi d'arco per radiante e, quando non è indicato altro, luce visibile da 550 nm. Su {{pianeta}} la gravità vale {{g|2}} m/s², il raggio {{R|0}} km, il giorno dura {{dh|2}} ore e l'anno circa {{yy|2}} anni terrestri; l'orbita ha un raggio di {{a|3}} unità astronomiche. Senza atmosfera, i telescopi del pianeta lavorano al loro limite di diffrazione.

## Come verificare un risultato {#verifica}

In questi problemi gli errori più frequenti sono tre, e ciascuno ha il suo controllo. Il primo è confondere i minimi di una fenditura con i massimi di un reticolo: prima di usare $a\sin\theta = m\lambda$ o $d\sin\theta = m\lambda$ conviene chiedersi se si cercano bui o righe. Il secondo è l'unità degli angoli: le formule danno radianti, e il passaggio ai secondi d'arco va fatto alla fine, con 206 265. Il terzo riguarda l'angolo della legge di Bragg, che si misura dai piani e vale metà della deviazione del fascio. Un controllo d'insieme è sempre disponibile: un telescopio di qualche decimetro, nel visibile, risolve qualche decimo di secondo d'arco, e un risultato lontano da questo ordine di grandezza va ricontrollato.

## Livello base {#base}

::: esercizio La fessura del laser [base]
Un laser da 633 nm illumina una fessura larga 0,20 mm. Quanto è larga la macchia centrale su una parete a 2,5 m?
>>> soluzione
Il primo minimo cade a $\sin\theta = 633 \times 10^{-9}/2{,}0 \times 10^{-4} \approx 3{,}2 \times 10^{-3}$, e la macchia è larga $2 \times 2{,}5 \times 3{,}2 \times 10^{-3} \approx 1{,}6$ cm.
:::

::: esercizio Il telescopio della cresta [base]
Quale separazione minima risolve a 500 nm un telescopio di 40 cm?
>>> soluzione
$\theta_R = 1{,}22 \times 5{,}0 \times 10^{-7}/0{,}40 \times 206\,265 \approx 0{,}31''$.
:::

::: esercizio La pupilla di notte [base]
Di notte la pupilla si allarga fino a 7 mm. Quale limite di Rayleigh avrebbe l'occhio a 550 nm, e perché la vista non migliora in proporzione?
>>> soluzione
$\theta_R = 1{,}22 \times 550 \times 10^{-9}/7 \times 10^{-3} \times 206\,265 \approx 20''$. La vista resta intorno a un primo d'arco, perché la retina campiona l'immagine con cellule troppo distanti e perché con la pupilla larga crescono i difetti ottici dell'occhio.
:::

::: esercizio Il reticolo fitto [base]
Un reticolo ha 1000 solchi per millimetro. A quale angolo cade il primo ordine della luce da 600 nm, ed esiste il secondo?
>>> soluzione
$d = 1$ µm, $\sin\theta = 0{,}60$ e $\theta \approx 36{,}9°$. Il secondo ordine richiederebbe $\sin\theta = 1{,}2$, e manca.
:::

::: esercizio Il quarzo nel diffrattometro [base]
Una famiglia di piani del quarzo ha una distanza di 0,426 nm. A quale angolo $2\theta$ cade la sua riflessione con i raggi X del rame, di 0,154 nm?
>>> soluzione
$\sin\theta = 0{,}154/(2 \times 0{,}426) \approx 0{,}181$, $\theta \approx 10{,}4°$ e $2\theta \approx 20{,}8°$.
:::

## Livello medio {#medio}

::: esercizio Il disco sul sensore [medio]
Una fotocamera con rapporto focale 8 riprende una stella a 650 nm su un sensore con pixel di 3,45 µm. Quanto è grande il diametro del disco di Airy in pixel, e il campionamento rispetta il criterio di Nyquist?
>>> soluzione
Il raggio vale $1{,}22 \times 650 \times 10^{-9} \times 8 \approx 6{,}3$ µm, il diametro circa 12,7 µm, cioè circa 3,7 pixel. Nyquist chiede pixel di al massimo $\lambda f/(2D) = 650 \times 10^{-9} \times 8/2 = 2{,}6$ µm: con 3,45 µm il campionamento è un poco insufficiente.
:::

::: esercizio La sonda sopra la base [medio]
Una sonda con un telescopio di 30 cm orbita a 400 km sopra il pianeta. Quale dettaglio distingue sul suolo, e quanto può durare al massimo una posa senza sfocare?
>>> soluzione
Il dettaglio vale $1{,}22 \times 550 \times 10^{-9} \times 4 \times 10^{5}/0{,}30 \approx 0{,}89$ m. Con la gravità e il raggio del pianeta la sonda orbita a circa {{v4|0}} m/s e il suolo scorre sotto di lei a circa {{vg4|0}} m/s, quindi la posa deve durare meno di circa {{tp|0}} microsecondi.
:::

::: esercizio Il doppietto al secondo ordine [medio]
Un reticolo da 300 solchi per millimetro è illuminato su 5,0 cm. Quale differenza di lunghezza d'onda distingue a 600 nm al secondo ordine?
>>> soluzione
$N = 300 \times 50 = 15\,000$, $R = 2N = 30\,000$ e $\Delta\lambda = 600/30\,000 = 0{,}020$ nm.
:::

::: esercizio La rotazione nelle righe [medio]
Di quanto sposta una riga a 550 nm la velocità di un telescopio posto sull'equatore del pianeta, dovuta alla rotazione?
>>> soluzione
La velocità all'equatore vale circa {{vrot|0}} m/s, e lo spostamento $\lambda v/c$ vale circa {{dl|2}} picometri, un'enormità rispetto agli spostamenti prodotti dai pianeti, che vanno sottratta con cura.
:::

::: esercizio Il cielo terrestre a confronto [medio]
In un osservatorio terrestre il parametro di Fried vale 12 cm a 500 nm. Di quanto è più nitido, alla stessa lunghezza d'onda, il telescopio di 1,20 m del pianeta?
>>> soluzione
Il seeing vale $\lambda/r_0 \approx 5{,}0 \times 10^{-7}/0{,}12 \times 206\,265 \approx 0{,}86''$, il limite di Rayleigh del telescopio $1{,}22 \times 5{,}0 \times 10^{-7}/1{,}20 \times 206\,265 \approx 0{,}105''$: circa otto volte più nitido.
:::

## Livello avanzato {#avanzato}

::: esercizio Il capello [avanzato]
Un capello illuminato con un laser da 532 nm dà su uno schermo a 2,0 m minimi distanti 3,0 cm l'uno dall'altro. Quanto è spesso il capello?
>>> soluzione
Per il principio di Babinet diffrange come una fessura della stessa larghezza, con minimi distanti $\lambda L/a$. Quindi $a = 532 \times 10^{-9} \times 2{,}0/0{,}030 \approx 35$ µm.
:::

::: esercizio Gli ordini mancanti [avanzato]
In un reticolo le fenditure sono larghe un quarto del passo. Quali ordini mancano, e quanto vale l'inviluppo della fenditura singola al secondo ordine?
>>> soluzione
Con $d = 4a$ mancano gli ordini 4, 8, 12. Al secondo ordine $\alpha = \pi a \sin\theta/\lambda = 2\pi a/d = \pi/2$, e l'inviluppo vale $(\sin(\pi/2)/(\pi/2))^2 = 4/\pi^2 \approx 0{,}41$.
:::

::: esercizio Il pianeta troppo vicino [avanzato]
Un pianeta orbita a 1 unità astronomica da una stella distante 10 parsec, e appare a $0{,}1''$ dalla stella. A quante volte $\lambda/D$ cade per il telescopio di 1,20 m a 550 nm? Quale diametro servirebbe perché cadesse a tre volte $\lambda/D$?
>>> soluzione
$\lambda/D \approx 0{,}0945''$, quindi il pianeta cade a circa $1{,}06\,\lambda/D$, dentro il primo anello scuro della stella. Per tre volte $\lambda/D$ serve $D = 3\lambda/\theta = 3 \times 550 \times 10^{-9}/4{,}85 \times 10^{-7} \approx 3{,}4$ m.
:::

::: esercizio La massa della stella [avanzato]
Dal raggio dell'orbita e dalla durata dell'anno del pianeta, quale massa ha la stella, in masse solari?
>>> soluzione
Con $a$ in unità astronomiche e $P$ in anni, la terza legge di Keplero dà $M = a^3/P^2$, cioè circa {{ms|2}} masse solari.
:::

::: esercizio L'antenna orientabile [avanzato]
Sul pianeta si progetta un'antenna orientabile di 200 m. Quale nitidezza ha a 21 cm, e quanta area guadagna rispetto a un'antenna terrestre di 100 m?
>>> soluzione
$\theta_R = 1{,}22 \times 0{,}21/200 \approx 1{,}3 \times 10^{-3}$ rad, circa $4{,}4'$, metà di quella dell'antenna di 100 m; l'area cresce con il quadrato del diametro ed è quattro volte maggiore.
:::
