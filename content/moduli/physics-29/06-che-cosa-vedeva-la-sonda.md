---
id: m06
titolo: Che cosa vedeva la sonda
sottotitolo: Stima fatta sul bordo del cratere di Gisil, dove la base vuole sapere se le vecchie immagini della sonda in orbita mostrano le tracce dei rover della prima spedizione, per calcolare il dettaglio più piccolo che un telescopio in orbita distingue sul suolo, la velocità con cui il suolo scorre sotto di lui e il tempo di posa che non sfoca l'immagine, e per rovesciare il problema guardando la sonda dal telescopio della base
tipo: stima
livello: applica
minuti: 35
luogo: raro:cratere
concetti: criterio di Rayleigh; risoluzione dell'occhio e degli strumenti; campionamento e pixel
fonti: Libro della galassia, capitolo «Diffrazione e potere risolutivo», paragrafi «Il criterio di Rayleigh» e «Pixel e campionamento»
c-gm: g*(R*1000)^2
c-vo: sqrt(gm/((R+250)*1000))
c-vg: sqrt(gm/((R+250)*1000))*R/(R+250)
c-to: 2*pi*(R+250)*1000/sqrt(gm/((R+250)*1000))/60
c-tx: 0.67/(sqrt(gm/((R+250)*1000))*R/(R+250))*1e6
---
## Il cratere di Gisil {#cratere}

Il cratere di Gisil è una conca larga tre chilometri, con un fondo piatto coperto di polvere scura, a qualche ora di rover da {{colonia}}. I registri della prima spedizione dicono che i suoi rover lo attraversarono più volte, e che le loro ruote lasciarono sul fondo due solchi chiari, distanti un metro e ottanta. Ludovica Ferrandi ed Ettore Valsecchi si fermano sul bordo con una domanda: le immagini della sonda che la spedizione mise in orbita, conservate nell'archivio, sono abbastanza nitide da mostrare quelle tracce? Prima di cercarle fra migliaia di fotografie, conviene stimare se possono esserci.

## Il dettaglio più piccolo {#dettaglio}

La sonda orbitava a circa 250 chilometri di quota, e la sua fotocamera guardava il suolo attraverso un telescopio di 25 centimetri di diametro. Il dettaglio più fine che un'apertura di diametro $D$ distingue è un angolo di circa $1{,}22\lambda/D$, e a una distanza $h$ corrisponde a una lunghezza

$$s \approx 1{,}22\,\frac{\lambda h}{D} = 1{,}22 \times \frac{550 \times 10^{-9} \times 2{,}5 \times 10^{5}}{0{,}25} \approx 0{,}67\ \text{m}.$$

Due solchi distanti un metro e ottanta sono quasi tre volte più lontani di questo limite, e il telescopio della sonda li separava. Ogni solco da solo, largo una trentina di centimetri, era più stretto del limite; una riga sottile e chiara su un fondo scuro resta però visibile anche quando la sua larghezza sfugge alla misura, e la sonda poteva registrare i solchi come due linee, senza mostrarne la larghezza vera. Un rover fermo, lungo tre metri, appariva come una macchia di quattro o cinque elementi di risoluzione.

## I pixel della fotocamera {#pixel}

Il telescopio separa dettagli di 67 centimetri soltanto se la fotocamera li campiona abbastanza fitti. Secondo il criterio di Nyquist, ogni pixel proiettato sul suolo dovrebbe coprire al massimo metà di $\lambda h/D$, cioè circa 27 centimetri. I registri dicono che i pixel della sonda coprivano 40 centimetri: l'immagine era sottocampionata, e due righe distanti un metro e ottanta cadevano in pixel distanti quattro o cinque posizioni. Le tracce dovevano comunque vedersi, con contorni un poco seghettati. Ludovica spiega a Ettore che la scelta dei progettisti aveva le sue ragioni. Pixel più piccoli avrebbero coperto, con lo stesso sensore, una striscia di suolo più stretta, e la sonda avrebbe impiegato più orbite per fotografare tutto il pianeta; avrebbero anche raccolto meno luce ciascuno e prodotto più dati da trasmettere a terra, lungo un collegamento radio di capacità limitata. Quaranta centimetri erano un compromesso fra nitidezza, copertura e quantità di dati, e un compromesso di questo tipo si ritrova in quasi tutte le fotocamere spaziali.

## Il suolo che corre {#corsa}

Resta un problema che la sola diffrazione ignora. Un satellite a 250 chilometri di quota gira attorno al pianeta a una velocità fissata dalla gravità: con il raggio e la gravità di {{pianeta}} la velocità orbitale vale circa {{vo|0}} metri al secondo, e un giro dura circa {{to|0}} minuti. Il punto del suolo sotto la sonda scorre a circa {{vg|0}} metri al secondo. Perché l'immagine non si sfochi, durante la posa il suolo deve spostarsi meno di un elemento di risoluzione, 67 centimetri, e la posa deve durare meno di circa {{tx|0}} microsecondi. Un tempo così breve raccoglie pochissima luce. Le fotocamere da orbita risolvono il problema con sensori a scansione, che spostano le cariche raccolte lungo le righe del sensore alla stessa velocità con cui l'immagine del suolo scorre, e accumulano così la luce di molte righe senza sfocare.

## La luce disponibile {#luce}

Il fondo del cratere riflette poca luce, perché la polvere è scura, e la stella, lontana, dà al suolo meno luce di quella del Sole sulla Terra. Ettore stima che, con un telescopio di 25 centimetri e una posa di cento microsecondi, ogni pixel raccolga un centinaio di fotoni: abbastanza per una buona immagine se il sensore accumula un centinaio di righe. La stima è grossolana, e serve soltanto a stabilire che la ricerca vale la pena. Il giorno dopo Ludovica trova nell'archivio un'immagine del cratere con due righe sottili e parallele che lo attraversano da parte a parte.

## Che cosa vede l'occhio dal bordo {#occhio}

Prima di tornare alla base, Ettore prova a rispondere a una domanda più semplice: dal bordo del cratere, a occhio nudo, si vedrebbero le tracce sul fondo? Il centro del cratere dista un chilometro e mezzo. L'occhio separa in pratica circa un primo d'arco, cioè $2{,}9 \times 10^{-4}$ radianti, che a un chilometro e mezzo corrispondono a circa 44 centimetri. I due solchi di un rover, distanti un metro e ottanta, sarebbero quindi separati, come due righe sottili. Il casco aggiunge però una visiera, che diffonde un poco la luce, e il fondo del cratere è scuro: Ettore guarda a lungo e non vede nulla. Con il binocolo del rover, che ingrandisce dieci volte, le tracce compaiono subito, due fili chiari sulla polvere. Lo stesso calcolo, ripetuto per la sonda, spiega perché un telescopio piccolo in orbita vede dettagli che un occhio sul bordo del cratere fatica a cogliere: il rapporto fra il diametro e la distanza è più favorevole.

## Il problema rovesciato {#rovescio}

Ettore si chiede che cosa vedrebbe il telescopio della base, con il suo specchio di un metro e venti, guardando una sonda in orbita a 250 chilometri. Il limite di Rayleigh a 550 nanometri vale circa $0{,}115''$, cioè $5{,}6 \times 10^{-7}$ radianti; a 250 chilometri corrisponde a circa 14 centimetri. Una sonda lunga due metri apparirebbe come una figura di una quindicina di elementi di risoluzione, e se ne riconoscerebbero i pannelli solari. Sulla Terra la turbolenza dell'aria rende queste immagini difficili senza ottica adattiva; sul pianeta il telescopio arriva al suo limite. La difficoltà vera sarebbe inseguire la sonda, che attraversa il cielo da un orizzonte all'altro in una decina di minuti.

## Riassunto {#riassunto}

Un telescopio di 25 cm in orbita a 250 km distingue sul suolo dettagli di circa $1{,}22\lambda h/D \approx 0{,}67$ m: separa i due solchi di un rover, distanti 1,8 m, e registra come righe anche solchi più stretti del limite. Per il criterio di Nyquist i pixel dovrebbero coprire circa 27 cm, e i 40 cm della sonda sottocampionavano un poco l'immagine. Con la gravità del pianeta la sonda corre a migliaia di metri al secondo, e una posa più lunga di un centinaio di microsecondi sfoca l'immagine: i sensori a scansione accumulano la luce seguendo lo scorrimento. Dal suolo, il telescopio di 1,2 m della base vedrebbe una sonda a 250 km con dettagli di circa 14 cm.

## Domande di controllo {#controllo}

::: esercizio Il telescopio più piccolo [base]
Quale dettaglio distinguerebbe sul suolo, dalla stessa quota, un telescopio di 10 cm?
>>> soluzione
$s \approx 1{,}22 \times 550 \times 10^{-9} \times 2{,}5 \times 10^{5}/0{,}10 \approx 1{,}7$ m: i due solchi, distanti 1,8 m, si distinguerebbero a malapena.
:::

::: esercizio Nel vicino infrarosso [medio]
La sonda aveva anche un canale a 1,1 µm con lo stesso telescopio. Quale dettaglio distingueva, e quali pixel sul suolo sarebbero serviti per il criterio di Nyquist?
>>> soluzione
$s \approx 1{,}22 \times 1{,}1 \times 10^{-6} \times 2{,}5 \times 10^{5}/0{,}25 \approx 1{,}3$ m, e i pixel avrebbero dovuto coprire al massimo $\lambda h/(2D) = 0{,}55$ m.
:::

::: esercizio La sonda più bassa [avanzato]
Se la sonda scendesse a 125 km, come cambierebbero il dettaglio sul suolo e il tempo massimo di posa, trascurando il piccolo aumento della velocità?
>>> soluzione
Il dettaglio si dimezza, a circa 0,34 m, e con la stessa velocità del suolo anche il tempo massimo di posa si dimezza, perché il suolo deve spostarsi meno di un elemento di risoluzione più piccolo.
:::

::: esercizio Il binocolo del rover [medio]
Il binocolo del rover ha obiettivi di 50 mm. Quale dettaglio distingue, per diffrazione, sul fondo del cratere a 1,5 km?
>>> soluzione
$1{,}22 \times 550 \times 10^{-9}/0{,}050 \approx 1{,}3 \times 10^{-5}$ rad, che a 1500 m corrispondono a circa 2 cm: il limite pratico lo fissano l'ingrandimento e l'occhio, mentre l'ottica da sola farebbe molto meglio.
:::
