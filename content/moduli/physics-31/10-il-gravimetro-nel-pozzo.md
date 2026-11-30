---
id: m10
titolo: Il gravimetro nel pozzo
sottotitolo: Strumento descritto nel pozzo principale della miniera di Verel, dove un gravimetro calato a cinquecento metri di profondità misura una gravità un poco più forte che in superficie, per capire come funzionano i gravimetri a molla, a superconduttore e a caduta libera, perché scendendo nella crosta la gravità aumenta e come dalla differenza fra la cima e il fondo del pozzo si ricava la densità media del pianeta
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: gravità all'interno dei pianeti; legge di Gauss per la gravità; massa e struttura dei pianeti
fonti: Libro della galassia, capitolo «Legge di Gauss: gusci, pianeti e condensatori», paragrafi «La legge di Gauss per la gravità» e «La massa dei pianeti e il loro interno»; per l'esperimento della miniera di Harton, le storie della geodesia e le biografie di George Biddell Airy
c-dgg: (500/(R*1000))*(2-3*2700/(g/(4/3*pi*6.674e-11*R*1000)))*1e5
c-dgm: (500/(R*1000))*(2-3*2700/(g/(4/3*pi*6.674e-11*R*1000)))*g*1e5
c-rhom: g/(4/3*pi*6.674e-11*R*1000)
---
## Il pozzo di Verel {#pozzo}

La miniera di Verel estrae minerali metallici da un pozzo verticale profondo cinquecento metri, scavato nella roccia a qualche chilometro da {{colonia}}. Ruggero Bellandi vi scende con Viola Sartirana nella gabbia dell'ascensore, portando una cassa imbottita: dentro c'è un gravimetro, lo strumento che misura la gravità con una precisione di miliardesimi. In superficie Ruggero ha già fatto una misura. In fondo al pozzo ne fa un'altra, e lo schermo mostra un numero che sorprende Viola: la gravità in fondo al pozzo è più forte che in superficie, di circa {{dgg|1}} parti su centomila.

## Perché la gravità cresce {#cresce}

Viola ricorda che dentro un pianeta uniforme la gravità cala scendendo, e resta perplessa. Ruggero le mostra con la legge di Gauss che scendendo agiscono due effetti opposti. Il primo riguarda la distanza dal centro: in fondo al pozzo si è cinquecento metri più vicini al centro del pianeta, e la gravità della massa sottostante cresce come l'inverso del quadrato della distanza, di una frazione $2d/R$, dove $d$ è la profondità. Il secondo riguarda lo strato attraversato: la roccia che si lascia sopra, un guscio spesso cinquecento metri, per il teorema del guscio non attira più verso il basso, e la massa racchiusa diminuisce. Il guscio sottile si comporta come un piano infinito, e la sua attrazione vale $2\pi G\rho_c d$ da ciascun lato: passando da sopra a sotto il guscio, la gravità diminuisce di $4\pi G\rho_c d$, dove $\rho_c$ è la densità della crosta.

Mettendo insieme i due effetti e usando $g = \tfrac43\pi G\bar\rho R$, la variazione relativa vale

$$\frac{\Delta g}{g} = \frac{d}{R}\left(2 - \frac{3\rho_c}{\bar\rho}\right),$$

dove $\bar\rho$ è la densità media del pianeta. Se il pianeta fosse uniforme, con $\rho_c = \bar\rho$, la parentesi varrebbe $-1$ e la gravità calerebbe. Ma la crosta è leggera, circa 2700 chilogrammi per metro cubo contro una media di circa {{rhom|0}}, la parentesi vale circa 0,53, e la gravità cresce scendendo. È il primo tratto della stessa curva che, nella Terra, porta la gravità al suo massimo al confine con il nucleo.

## La densità del pianeta da un pozzo {#densita}

Ruggero rovescia il ragionamento. Misurando $\Delta g/g$ e conoscendo la profondità del pozzo, il raggio del pianeta e la densità delle rocce del pozzo, la formula dà la densità media del pianeta:

$$\bar\rho = \frac{3\rho_c}{2 - (\Delta g/g)(R/d)}.$$

Con le misure di Verel, un aumento di circa {{dgm|1}} milligal su cinquecento metri, il risultato coincide con la densità ricavata dalle orbite della sonda. Un pozzo e un gravimetro pesano il pianeta.

## L'esperimento di Harton {#airy}

Sulla Terra lo stesso metodo fu usato nel 1854 dall'astronomo reale inglese George Biddell Airy, nella miniera di carbone di Harton, nel nord dell'Inghilterra, profonda circa 380 metri. Al posto di un gravimetro, Airy confrontò due pendoli identici, uno in superficie e uno in fondo al pozzo, sincronizzati con segnali telegrafici. Il pendolo del fondo, sotto una gravità un poco più forte, oscillava un poco più in fretta, e guadagnava circa due secondi e un quarto al giorno sul pendolo di superficie. Airy ne ricavò un aumento della gravità di circa una parte su ventimila, e una densità media della Terra di circa 6,6 grammi per centimetro cubo, un poco più del valore vero, 5,5, a causa delle incertezze sulla densità delle rocce del pozzo.

## Il gravimetro a molla {#molla}

Il gravimetro di Ruggero è uno strumento a molla, nato dagli studi degli anni Trenta del Novecento. Una piccola massa è appesa a una molla progettata in modo che una variazione minima della gravità produca uno spostamento ampio, misurato da un sensore elettronico. Lo strumento misura le differenze di gravità fra un punto e l'altro, senza darne il valore assoluto, con una precisione di qualche microgal, miliardesimi della gravità. Per misure così fini Ruggero deve correggere le letture per le maree della stella, che fanno oscillare la gravità di alcune centinaia di microgal ogni giorno, e per la lenta deriva della molla, che si allunga con il tempo.

## Gli altri gravimetri {#altri}

Viola chiede se esistano strumenti che misurino il valore vero della gravità. Ruggero gliene descrive due. Il gravimetro assoluto lascia cadere nel vuoto un prisma riflettente e ne segue la caduta con un interferometro laser, contando le frange: dalla posizione misurata a intervalli di tempo precisissimi ricava l'accelerazione, con una precisione di qualche microgal. Il gravimetro a superconduttore fa levitare una piccola sfera di niobio, raffreddata a pochi kelvin, nel campo magnetico di una bobina superconduttrice; la corrente necessaria per tenerla ferma misura la gravità con una stabilità straordinaria, e questi strumenti registrano per anni le maree, le variazioni delle falde d'acqua e perfino le lente oscillazioni del pianeta dopo i grandi terremoti.

## Le maree nel gravimetro {#maree}

Prima di risalire, Ruggero mostra a Viola il registro di una settimana del gravimetro, lasciato fermo in fondo al pozzo. La lettura oscilla con un ritmo regolare, due volte al giorno del pianeta, con un'ampiezza di qualche centinaio di microgal. È la marea della stella: la stella tira la parte del pianeta a lei più vicina un poco più forte del centro, e quella più lontana un poco meno, e la differenza deforma il pianeta e cambia la gravità in ogni punto. Sul pianeta, che orbita molto vicino alla sua stella, la marea è più forte di quella che il Sole produce sulla Terra, e senza lune è l'unica marea. Il gravimetro la vede anche nella roccia, perché il suolo stesso si solleva e si abbassa di alcune decine di centimetri due volte al giorno. Per le misure del pozzo, Ruggero sottrae la marea calcolata dalla posizione della stella, e soltanto dopo confronta la cima e il fondo.

## Riassunto {#riassunto}

Scendendo in un pozzo agiscono due effetti: la gravità della massa sottostante cresce, di una frazione $2d/R$, e lo strato attraversato smette di attirare verso il basso, togliendo $4\pi G\rho_c d$. Il risultato è $\Delta g/g = (d/R)(2 - 3\rho_c/\bar\rho)$: in un pianeta con crosta leggera e interno denso la gravità cresce scendendo, di circa 40 milligal nei 500 m del pozzo di Verel. Dalla misura si ricava la densità media, come fece Airy nel 1854 nella miniera di Harton con due pendoli, trovando circa 6,6 g/cm³. I gravimetri a molla misurano differenze di gravità al microgal, quelli assoluti seguono la caduta di un prisma con un interferometro, quelli a superconduttore tengono sospesa una sfera di niobio e registrano per anni le più piccole variazioni.

## Domande di controllo {#controllo}

::: esercizio Il pendolo più veloce [base]
Se la gravità aumenta di una parte su ventimila, di quanto cambia il periodo di un pendolo, che va come $1/\sqrt g$?
>>> soluzione
Diminuisce di circa metà della variazione relativa, cioè di una parte su quarantamila: in un giorno di 86 400 secondi il pendolo guadagna circa 2,2 secondi.
:::

::: esercizio Un pianeta uniforme [medio]
In un pianeta uniforme, di quanto cambierebbe la gravità in fondo al pozzo di Verel, rispetto alla superficie?
>>> soluzione
Con $\rho_c = \bar\rho$ la parentesi vale $-1$, e $\Delta g/g = -d/R = -500/5{,}728 \times 10^{6} \approx -8{,}7 \times 10^{-5}$: la gravità diminuirebbe.
:::

::: esercizio La densità della Terra di Airy [avanzato]
Airy misurò $\Delta g/g \approx 5{,}2 \times 10^{-5}$ in un pozzo di 383 m, con $R = 6371$ km. Quale densità media ottieni con rocce di 2,5 g/cm³?
>>> soluzione
$(\Delta g/g)(R/d) \approx 5{,}2 \times 10^{-5} \times 1{,}66 \times 10^{4} \approx 0{,}87$, e $\bar\rho = 3 \times 2{,}5/(2 - 0{,}87) \approx 6{,}6$ g/cm³.
:::
