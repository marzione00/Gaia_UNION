---
id: m03
titolo: Lo spettrografo di Arora
sottotitolo: Capitolo di campo nel laboratorio dell'avamposto di Arora, dove uno spettroscopista monta in una camera a vuoto un reticolo che separa la luce delle stelle in migliaia di righe, per capire come molte fenditure trasformano le frange in righe sottili, che cosa fissa il potere risolutivo di un reticolo e come uno spettrografo misura la velocità di una stella con una precisione mille volte migliore della larghezza delle sue righe
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: reticoli di diffrazione; potere risolutivo di un reticolo; spettrografi e velocità radiali
fonti: Libro della galassia, capitolo «Diffrazione e potere risolutivo», paragrafi «Reticoli di diffrazione» e «Spettrografi e velocità radiali»
c-vrot: 2*pi*R*1000/(dayH*3600)
c-vorb: 2*pi*a*1.496e11/(year*86400)/1000
---
## Il laboratorio di Arora {#laboratorio}

L'avamposto di Arora sta su una cresta rocciosa, lontano dalle vibrazioni della miniera e dagli impianti della base di {{colonia}}. Nel suo laboratorio sotterraneo Iñaki Echeverría ha montato uno spettrografo dentro una camera a vuoto termostatata, collegato con una fibra ottica al telescopio della cresta. Lo scopo è ambizioso: misurare le piccole oscillazioni delle stelle vicine prodotte dai pianeti che girano loro intorno. Ettore Valsecchi, che lo aiuta da qualche settimana, vede per la prima volta il cuore dello strumento: una lastra di vetro lunga una trentina di centimetri, rivestita d'alluminio e incisa con decine di migliaia di solchi paralleli, che riflette la luce in strisce di colori. È un reticolo di diffrazione.

## Da due fenditure a molte {#reticolo}

Iñaki comincia dalle due fenditure di Young. Le onde di due fenditure distanti $d$ si rinforzano nelle direzioni in cui la differenza di cammino, $d\sin\theta$, è un multiplo intero della lunghezza d'onda, e fra una direzione e l'altra l'intensità cambia dolcemente: le frange sono larghe quanto gli intervalli bui. Con tre, dieci, mille fenditure equidistanti, le direzioni di rinforzo restano le stesse, perché ogni coppia di fenditure vicine è in fase esattamente come prima. Cambia ciò che succede appena ci si allontana. Basta un piccolo angolo perché le onde delle fenditure lontane arrivino con fasi sparpagliate, e la loro somma si annulla. I massimi diventano righe sottilissime, la cui larghezza angolare diminuisce in proporzione a $1/N$, dove $N$ è il numero di fenditure illuminate. Le righe si trovano agli angoli

$$d\sin\theta = m\lambda, \qquad m = 0, \pm 1, \pm 2, \dots$$

e il numero intero $m$ si chiama ordine. Un reticolo vero ha solchi incisi su una superficie riflettente, invece di fenditure, e funziona allo stesso modo.

## Un prisma calcolabile {#calcolabile}

La posizione delle righe dipende dalla lunghezza d'onda, e un reticolo separa i colori come un prisma, con una differenza importante: la separazione segue una legge geometrica semplice, che non dipende dal materiale. Un reticolo con 600 solchi per millimetro ha un passo di circa 1,67 micrometri. La riga rossa dell'idrogeno, a 656 nanometri, al primo ordine cade a circa 23 gradi; al secondo ordine a circa 52 gradi; il terzo ordine richiederebbe $\sin\theta > 1$, e manca. La luce viola, a 400 nanometri, al primo ordine cade a circa 14 gradi. Misurando l'angolo di una riga si ricava la sua lunghezza d'onda con un calcolo diretto, ed è così che a partire dall'Ottocento gli spettroscopisti hanno compilato le tavole delle righe degli elementi.

## Il potere risolutivo {#potere}

Due lunghezze d'onda vicine, $\lambda$ e $\lambda + \Delta\lambda$, danno righe vicine, e si distinguono se la loro separazione supera la larghezza di una riga. Il risultato è una formula di sorprendente semplicità:

$$R = \frac{\lambda}{\Delta\lambda} = Nm.$$

Il potere risolutivo dipende soltanto dal numero di solchi illuminati e dall'ordine. Per separare le due righe gialle del sodio, a 589,0 e 589,6 nanometri, serve un potere risolutivo di circa mille: basta un reticolo con un migliaio di solchi illuminati, al primo ordine. Il reticolo di Iñaki, illuminato su trenta centimetri con 300 solchi per millimetro, ha novantamila solchi in uso; al primo ordine distinguerebbe righe distanti meno di un centesimo di nanometro.

Gli spettrografi per le stelle usano reticoli a scala, detti echelle, con solchi inclinati come i gradini di una scala, che concentrano la luce in ordini alti, decine o centinaia. Gli ordini si sovrappongono, e un secondo elemento dispersivo, un prisma o un altro reticolo, li separa in verticale: lo spettro esce dallo strumento come una pila di strisce orizzontali, ciascuna un ordine, che riempiono un sensore rettangolare. Con questi reticoli i poteri risolutivi arrivano a centinaia di migliaia.

## Dove va la luce {#blaze}

Un reticolo semplice divide la luce fra molti ordini, e una buona parte finisce nell'ordine zero, dove tutti i colori escono insieme senza separarsi e la luce è inutile per uno spettro. Per uno spettrografo che lavora con stelle deboli, ogni fotone conta. I solchi dei reticoli moderni hanno quindi un profilo a dente di sega, con facce inclinate di un angolo scelto, detto angolo di blaze: ogni faccia si comporta come un piccolo specchio, e rimanda la luce nella direzione in cui la riflessione speculare coincide con un ordine scelto. In quell'ordine, intorno alla lunghezza d'onda di progetto, un reticolo di questo tipo concentra la maggior parte della luce. I reticoli a scala portano l'idea all'estremo, con facce molto inclinate che servono ordini alti.

## Le righe che si spostano {#doppler}

Lo spettro di una stella contiene migliaia di righe scure, alle lunghezze d'onda fissate dagli atomi della sua atmosfera. Se la stella si avvicina o si allontana dall'osservatore con velocità $v$ lungo la linea di vista, tutte le righe si spostano per effetto Doppler di

$$\frac{\Delta\lambda}{\lambda} = \frac{v}{c},$$

verso il blu se si avvicina, verso il rosso se si allontana. Un pianeta che gira attorno a una stella la fa oscillare attorno al centro di massa comune, e le righe della stella si spostano avanti e indietro con il periodo dell'orbita. La velocità misurata in questo modo si chiama velocità radiale.

## Più fine delle righe {#precisione}

Ettore fa un conto e si preoccupa. Uno spettrografo con potere risolutivo di centoquindicimila separa righe che differiscono di $\lambda/115\,000$, cioè di una velocità $c/R$ di circa 2,6 chilometri al secondo. I pianeti producono oscillazioni di metri al secondo. Come può lo strumento vederle? Iñaki gli spiega che la larghezza di una riga e la precisione con cui se ne misura la posizione sono due cose diverse. Il centro di una riga registrata su molti pixel si trova con una precisione molto migliore della sua larghezza, come si trova il centro di una collina anche se la collina è larga. Migliaia di righe misurate insieme riducono ancora l'errore. Restano due condizioni severe: lo strumento deve stare fermo e la scala delle lunghezze d'onda deve essere nota con grande esattezza. Per questo lo spettrografo di Arora sta nel vuoto, a temperatura costante entro un centesimo di grado, e viene calibrato ogni notte con la luce di una lampada di riferimento e con un pettine di frequenze, un laser che produce migliaia di righe equidistanti di frequenza nota.

## I pianeti scoperti con le righe {#pianeti}

Nel 1995 gli astronomi svizzeri Michel Mayor e Didier Queloz scoprirono con questo metodo il primo pianeta attorno a una stella simile al Sole, 51 Pegasi b: la stella oscilla con un'ampiezza di circa 59 metri al secondo e un periodo di 4,2 giorni, segno di un pianeta gigante più vicino alla sua stella di quanto Mercurio sia al Sole. Lo spettrografo HARPS, entrato in funzione nel 2003 all'osservatorio di La Silla, in Cile, raggiunge una precisione di circa un metro al secondo; ESPRESSO, al Very Large Telescope, è progettato per arrivare a circa dieci centimetri al secondo. Visto da lontano, il Sole oscilla di circa 12,5 metri al secondo per effetto di Giove e soltanto di 9 centimetri al secondo per effetto della Terra.

## Il moto della base {#moto}

Iñaki mostra a Ettore la prima correzione che i suoi dati richiedono, e che riguarda il pianeta stesso. Lo spettrografo misura la velocità della stella rispetto al telescopio, e il telescopio si muove. La rotazione del pianeta porta un punto dell'equatore a circa {{vrot|0}} metri al secondo, e l'orbita attorno alla stella porta il pianeta a circa {{vorb|1}} chilometri al secondo. Entrambi i moti aggiungono alle velocità misurate segnali enormi rispetto a quelli dei pianeti cercati: il primo con il ritmo del giorno, il secondo con quello dell'anno. Iñaki li calcola dalla posizione del telescopio e dal moto del pianeta, con una precisione di centimetri al secondo, e li sottrae prima di cercare le oscillazioni delle stelle. Sulla Terra gli astronomi fanno lo stesso, con la rotazione terrestre, che vale circa 460 metri al secondo all'equatore, e con l'orbita, che vale circa trenta chilometri al secondo.

## Riassunto {#riassunto}

Un reticolo con $N$ fenditure o solchi equidistanti, di passo $d$, produce righe sottili agli angoli $d\sin\theta = m\lambda$, con una larghezza che diminuisce come $1/N$. Il suo potere risolutivo vale $R = \lambda/\Delta\lambda = Nm$: per separare il doppietto del sodio basta $R \approx 1000$, e i reticoli a scala arrivano a centinaia di migliaia. Lo spostamento Doppler delle righe, $\Delta\lambda/\lambda = v/c$, misura la velocità radiale delle stelle. La posizione delle righe si misura con una precisione molto più fine di $c/R$, e gli spettrografi stabilizzati e calibrati arrivano a un metro al secondo e meno: così si scoprì nel 1995 il pianeta di 51 Pegasi. Le velocità del telescopio dovute alla rotazione e all'orbita del pianeta vanno calcolate e sottratte.

## Domande di controllo {#controllo}

::: esercizio La riga verde [base]
A quale angolo cade al primo ordine la riga a 500 nm con un reticolo da 600 solchi per millimetro?
>>> soluzione
$\sin\theta = 500 \times 10^{-9}/1{,}667 \times 10^{-6} \approx 0{,}30$, quindi $\theta \approx 17{,}5°$.
:::

::: esercizio I solchi per il sodio [medio]
Quanti solchi deve illuminare un reticolo per separare al secondo ordine le righe del sodio a 589,0 e 589,6 nm?
>>> soluzione
Serve $R = 589{,}3/0{,}6 \approx 980$, quindi $N = R/m \approx 490$ solchi.
:::

::: esercizio Lo spostamento di un metro al secondo [avanzato]
Di quanto si sposta una riga a 550 nm se la stella cambia velocità di 1 m/s? In un sensore in cui un pixel corrisponde a 0,0015 nm, che frazione di pixel è?
>>> soluzione
$\Delta\lambda = 550 \times 1/(3{,}00 \times 10^{8}) \approx 1{,}8 \times 10^{-6}$ nm, circa un millesimo di pixel: la misura si ottiene combinando migliaia di righe in uno strumento stabilissimo.
:::
