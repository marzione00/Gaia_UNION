---
id: m15
titolo: Le increspature delle barcane di Lerbe
sottotitolo: Ponte fra le frequenze dei segnali e quelle delle immagini, a partire dalle increspature che il vento disegna sul dorso delle dune; la trasformata discreta in due dimensioni, i picchi che indicano passo e direzione delle creste, le armoniche di un profilo asimmetrico, la somiglianza con il reticolo reciproco dei cristalli e la compressione delle fotografie
tipo: ponte
livello: applica
minuti: 40
luogo: raro:barcane
concetti: trasformata discreta di Fourier; reticolo reciproco e somme geometriche; ricostruzione e identità di Parseval; radici dell'unità e ortogonalità; traslazioni, fasi e filtri
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Quattro campioni, quattro frequenze», «La stessa energia in coordinate diverse» e «Il reticolo reciproco e la somma geometrica»; G. K. Wallace, «The JPEG still picture compression standard», IEEE Transactions on Consumer Electronics 38 (1992); le fotografie e le misure sono di fantasia
---
## Dune che camminano {#barcane}

Le barcane di Lerbe sono cinque dune a mezzaluna, alte da 3,0 a 7,7 metri, con le corna rivolte verso est: il vento dominante soffia da ovest. Il fianco esposto al vento è dolce, quello opposto ripido. Le dune piccole avanzano più in fretta, perché la portata di sabbia sulla cresta è simile per tutte e una duna alta deve spostare più sabbia per avanzare di un metro: la più bassa corre circa 2,6 volte più della più alta. Ernestina Malvezzi, ricercatrice dell'avamposto, studia la superficie delle dune, coperta di increspature regolari come le onde di un mare in miniatura, e porta la classe di Gelsomina Rapisarda, partita dalla colonia {{colonia}}, a fotografarle.

Gelsomina vuole costruire un ponte. Le frequenze del percorso sono servite per segnali che cambiano nel tempo; le stesse idee valgono per immagini che cambiano nello spazio, e collegano le increspature della sabbia ai cristalli di gesso e alle fotografie compresse dei calcolatori.

## Frequenze nello spazio {#spazio}

Una fotografia digitale è una tabella di numeri, la luminosità di ogni punto. Gelsomina considera un'immagine quadrata di $N\times N$ punti, con luminosità $x_{m,n}$, e definisce la trasformata discreta in due dimensioni,
$$X_{k,\ell}=\sum_{m=0}^{N-1}\sum_{n=0}^{N-1}x_{m,n}\,e^{-2\pi i(km+\ell n)/N}.$$
Ogni coefficiente confronta l'immagine con un'onda piana, a strisce, che compie $k$ oscillazioni lungo un lato e $\ell$ lungo l'altro. Le strisce sono perpendicolari alla direzione $(k,\ell)$, e la loro distanza è $N/\sqrt{k^2+\ell^2}$ punti. L'ortogonalità delle radici dell'unità vale in ciascuna delle due direzioni, quindi la trasformata si inverte esattamente e conserva l'energia, come in una dimensione.

## Il passo e la direzione delle creste {#creste}

Ernestina fotografa dall'alto un tratto di duna di 1,28 metri di lato, con un'immagine di 256 per 256 punti, cinque millimetri per punto. Arduino Tamburrini calcola la trasformata con l'algoritmo veloce, applicandolo prima alle righe e poi alle colonne. Nell'immagine dei moduli dei coefficienti compaiono, oltre al punto centrale che rappresenta la luminosità media, due macchie brillanti simmetriche rispetto al centro, a una distanza di circa 10,7 unità di frequenza dal centro, lungo una direzione quasi orizzontale.

Olindo Ceccarelli traduce le macchie in misure. La distanza dal centro dice quante creste stanno in un lato dell'immagine: circa 10,7 creste in 1,28 metri, cioè un passo di circa 12 centimetri. La direzione delle macchie è perpendicolare alle creste, quindi indica la direzione del vento che le ha formate: qui da ovest verso est, come le corna delle barcane. Le due macchie simmetriche sono le due frequenze opposte di un'immagine reale, che vengono sempre in coppie coniugate.

Ernestina confronta i risultati con le misure a mano, fatte con un metro lungo il dorso della duna, e trova un passo di 12 centimetri. Il metodo delle frequenze ha però un vantaggio: usa tutte le creste dell'immagine insieme, invece di poche misurate a mano, e dà anche la direzione con precisione. Fotografando la stessa zona ogni ora, Ernestina può seguire lo spostamento delle creste attraverso il cambiamento delle fasi dei coefficienti, che per una traslazione cambiano senza che cambino i moduli.

## Un profilo asimmetrico {#armoniche}

Nell'immagine delle frequenze compaiono anche macchie più deboli, a distanza doppia e tripla dal centro lungo la stessa direzione. Gelsomina spiega che il profilo delle increspature è asimmetrico, come quello delle dune: dolce sul lato del vento e ripido sull'altro. Una curva periodica che non è una sinusoide contiene, oltre alla frequenza fondamentale, le sue armoniche, multipli interi della fondamentale. Il rapporto fra le altezze delle armoniche e della fondamentale misura quanto il profilo si allontana da una sinusoide.

## Lo stesso disegno dei cristalli {#cristalli}

Olindo nota che le macchie dell'immagine ricordano le direzioni di diffrazione dei cristalli di gesso. Gelsomina conferma che il legame è stretto. Il diffrattometro misura, per un cristallo, i moduli delle componenti di frequenza spaziale della densità degli elettroni, e i riflessi cadono sui punti del reticolo reciproco. Le increspature della sabbia sono un reticolo in una sola direzione, con un passo di 12 centimetri invece che di qualche decimo di nanometro, e le macchie della trasformata cadono sui multipli del vettore reciproco, di modulo $2\pi/(12\text{ cm})$. Anche la regola delle scale è la stessa: un passo reale più corto produce macchie più lontane dal centro.

Un campo di increspature che si incrociano in due direzioni, come capita dove il vento cambia, darebbe macchie disposte su una griglia, come le macchie di un cristallo bidimensionale. E come per i cristalli, i soli moduli dei coefficienti perdono le fasi: l'immagine dei moduli dice il passo e la direzione delle creste, ma non dove si trovi una cresta particolare.

## Comprimere le fotografie {#compressione}

Ernestina scatta centinaia di fotografie al giorno, e il ponte radio dell'avamposto è lento. Arduino spiega che le fotografie vengono compresse con un metodo della stessa famiglia della trasformata. Il formato JPEG, adottato come norma internazionale nei primi anni Novanta, divide l'immagine in blocchi di 8 per 8 punti, calcola per ogni blocco una trasformata del coseno, una variante reale della trasformata discreta, e conserva con precisione i coefficienti delle frequenze basse, approssimando grossolanamente o scartando quelli delle frequenze alte, a cui l'occhio è meno sensibile.

L'identità di Parseval misura l'errore della compressione: l'energia dell'errore è proporzionale alla somma dei quadrati dei coefficienti scartati. Per le immagini delle increspature, con poche frequenze dominanti, la compressione è molto efficace. Gelsomina aggiunge un'avvertenza che il percorso ha già incontrato: vicino ai contorni netti, come il bordo di una pietra sulla sabbia, i coefficienti scartati producono piccoli aloni, la versione bidimensionale del fenomeno di Gibbs.

## Che cosa resta {#bilancio}

La trasformata discreta in due dimensioni legge un'immagine come una somma di onde piane. Il passo e la direzione delle increspature compaiono come macchie nel piano delle frequenze, le armoniche dicono quanto il profilo è asimmetrico, le fasi seguono gli spostamenti. Lo stesso calcolo descrive i riflessi di un cristallo e permette di comprimere le fotografie, perché in tutti questi casi poche frequenze contengono quasi tutta l'informazione.

## Domande di controllo {#controllo}

::: esercizio Il passo da una macchia [base]
In un'immagine di 2 metri di lato, la macchia principale dista 25 unità di frequenza dal centro. Qual è il passo delle creste?
>>> soluzione
25 creste in 2 metri: un passo di 8 centimetri.
:::

::: esercizio La distanza delle strisce [base]
In un'immagine di 256 per 256 punti, quale distanza fra le strisce, in punti, corrisponde al coefficiente di indici $(k,\ell)=(3,4)$?
>>> soluzione
$256/\sqrt{3^2+4^2}=256/5\approx51$ punti.
:::

::: esercizio Uno spostamento delle creste [medio]
In un'ora l'angolo del coefficiente principale, con 10,7 creste per lato in un'immagine di 1,28 metri, cambia di un quarto di giro. Di quanto si sono spostate le creste?
>>> soluzione
Un quarto di giro di fase corrisponde a un quarto di passo, cioè circa 3 centimetri, nella direzione perpendicolare alle creste.
:::
