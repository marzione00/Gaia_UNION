---
id: m14
titolo: Sei cautele fra i camini di Norton
sottotitolo: Sei situazioni in cui le frequenze promettono più di quanto possano mantenere; le oscillazioni che restano vicino a un salto, un blocco finito che sparpaglia l'energia, un campionamento che nessun calcolo può correggere, le fasi che le intensità perdono, una diffusione che arriva ovunque all'istante e un mezzo che mescola le frequenze
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:camini
concetti: serie di Fourier e fenomeno di Gibbs; campionamento e aliasing; fattore di struttura e problema delle fasi; nucleo gaussiano e convoluzione continua; legge di Fick e bilancio di conservazione; decadimento dei modi nell'equazione del calore
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Dal blocco di dati a un segnale continuo», «Misure regolari e frequenze indistinguibili», «Il flusso di materia e il flusso di calore», «Conservare la quantità mentre diminuiscono i contrasti» e «La cella elementare, le estinzioni e le fasi mancanti»; le misure ai camini sono di fantasia
---
## Raffiche fra i pinnacoli {#camini}

I camini di Norton sono dieci pinnacoli di roccia tenera, alti fino a 18 metri, ciascuno protetto da un cappello di roccia più dura. Dove il cappello resiste la colonna resta in piedi; dove cade, la colonna si consuma in fretta e diventa un cono di detriti. Il vento carico di sabbia scava soprattutto la base, dove i granelli rimbalzano più spesso. Arduino Tamburrini ha montato fra i pinnacoli un anemometro rapido, e le sue registrazioni sono irregolari: raffiche improvvise, cali bruschi, vortici che passano. Gelsomina Rapisarda porta qui la classe della colonia {{colonia}} per l'ultimo esame degli strumenti del percorso. In quali situazioni le frequenze non bastano, o ingannano?

## Prima cautela: un salto non si riassume {#gibbs}

La velocità del vento, quando una raffica arriva da dietro un pinnacolo, sale quasi di colpo. Olindo Ceccarelli prova a descrivere il salto con una somma di poche oscillazioni, e vicino al salto la somma oscilla, superando il valore finale. Aggiungendo termini le oscillazioni si stringono verso il salto, ma il loro picco più alto resta: per un'onda quadra le somme parziali superano il salto di circa il 9 per cento della sua altezza, qualunque sia il numero di termini. È il fenomeno di Gibbs.

Gelsomina distingue due affermazioni. Per una funzione regolare a tratti, in ogni punto fisso la serie converge, alla media dei due limiti nei salti; ma la convergenza non è uniforme, e il grafico delle somme parziali non si avvicina al grafico della funzione vicino a un salto. Chi usa poche frequenze per rappresentare segnali con salti, come la telemetria compressa di una sonda o un'immagine con contorni netti, deve aspettarsi aloni e oscillazioni vicino ai bordi.

## Seconda cautela: un blocco che si ripete {#finestra}

La trasformata discreta tratta il blocco di campioni come un periodo che si ripete. Quando una raffica periodica, prodotta dal distacco regolare di vortici dietro un pinnacolo, compie nel blocco un numero di oscillazioni che lascia un resto, la ripetizione crea un salto fra la fine e l'inizio, e l'energia di quella sola frequenza si sparpaglia su molti coefficienti. Il picco si allarga e compare un fondo che non corrisponde a nessun fenomeno.

Arduino mostra il rimedio parziale: moltiplicare il blocco per una finestra che scende dolcemente a zero ai bordi, eliminando il salto. Il prezzo è un picco un po' più largo: la finestra riduce lo sparpagliamento lontano dal picco e peggiora la capacità di separare frequenze molto vicine. Nessuna finestra migliora entrambe le cose, perché la risoluzione resta fissata dalla durata del blocco.

## Terza cautela: una misura che nessun calcolo corregge {#aliasing}

Il teorema del campionamento garantisce la ricostruzione esatta di un segnale dai suoi campioni se il segnale non contiene frequenze sopra una soglia e i campioni sono presi a una frequenza più che doppia. Gelsomina sottolinea le due condizioni. La prima non vale mai in senso stretto per un segnale che comincia e finisce, come una registrazione reale: un segnale di durata limitata contiene sempre, in misura piccola, frequenze arbitrariamente alte. La seconda dipende da una scelta fatta prima della misura.

Le raffiche fra i pinnacoli contengono turbolenze a ogni scala, fino a frequenze di centinaia di cicli al secondo. Un anemometro campionato dieci volte al secondo, senza filtro, riporta quelle turbolenze travestite fra zero e cinque cicli al secondo, e nessun calcolo successivo può distinguerle dalle variazioni lente vere. Il filtro va messo prima del campionamento; dopo, l'informazione è confusa per sempre.

## Quarta cautela: le fasi perdute {#fasi}

Molti strumenti misurano soltanto l'intensità delle frequenze, cioè il quadrato del modulo dei coefficienti. Il diffrattometro dei cristalli di gesso ne è un esempio, e anche un orecchio umano è poco sensibile alle fasi. Gelsomina ricorda che due segnali traslati hanno le stesse intensità, e che l'inversa delle intensità restituisce soltanto l'autocorrelazione, le distanze fra i contributi. Esistono perfino strutture diverse, che nessuna traslazione o riflessione porta l'una sull'altra, con esattamente lo stesso insieme di distanze e quindi le stesse intensità.

Gelsomina mostra un esempio con sei punti su una retta, nelle posizioni 0, 1, 2, 6, 8, 11 e nelle posizioni 0, 1, 6, 7, 9, 11. Le quindici distanze fra le coppie formano in entrambi i casi lo stesso elenco, eppure le due disposizioni restano diverse anche dopo averle spostate o specchiate. Da misure delle sole distanze, o delle sole intensità, le due strutture sono indistinguibili. Servono informazioni in più: la chimica, la simmetria, altre misure.

## Quinta cautela: una diffusione troppo rapida {#velocita}

Il nucleo gaussiano, che descrive una macchia che si diffonde, è positivo ovunque per ogni tempo positivo. Nel modello, una goccia di colorante versata in un punto produce all'istante una concentrazione diversa da zero anche a un chilometro di distanza. Gelsomina spiega che la concentrazione a quella distanza è così piccola da non avere alcun significato fisico, e che il modello descrive bene le scale grandi rispetto al passo delle molecole e ai tempi lunghi rispetto ai loro urti. Le molecole vere hanno una velocità finita, e su scale piccole e tempi brevi il cammino casuale descrive meglio il fenomeno dell'equazione.

La legge di Fick ha poi le sue condizioni. Nella sabbia fra i pinnacoli il vento muove l'aria nei pori, e il trasporto per corrente può superare di molto la diffusione; se la diffusività cambia da un punto all'altro, il termine corretto è $(D\,c_x)_x$, che non si riduce a $D\,c_{xx}$. Usare l'equazione semplice fuori dalle sue ipotesi produce tempi sbagliati anche di ordini di grandezza.

## Sesta cautela: frequenze che si mescolano {#linearita}

La scomposizione in frequenze funziona così bene per l'equazione del calore perché l'equazione è lineare: la somma di due soluzioni è una soluzione, e ogni frequenza evolve per conto proprio. Se la diffusività dipende dalla temperatura, come accade in molti terreni secchi, l'equazione non è più lineare, e due oscillazioni presenti insieme ne generano altre, a frequenze somma e differenza. Lo stesso accade nel vento turbolento fra i pinnacoli, dove i vortici grandi si spezzano in vortici più piccoli: l'energia passa da una frequenza all'altra, e lo spettro descrive il risultato senza che ogni frequenza abbia una storia indipendente.

## Che cosa resta {#bilancio}

Le sei cautele indicano che cosa controllare prima di affidarsi alle frequenze: se il segnale ha salti, se il blocco contiene periodi interi, se il campionamento è stato fatto con un filtro adeguato, se le fasi sono state misurate, se le scale sono quelle in cui il modello della diffusione vale, se il fenomeno è lineare. In ogni caso le frequenze restano uno strumento potente; i loro limiti dicono dove servono finestre, filtri, informazioni aggiuntive o modelli diversi.

## Domande di controllo {#controllo}

::: esercizio Il superamento di un salto [base]
Una registrazione salta da 2 a 8 metri al secondo. A quale valore arrivano, circa, le somme parziali di Fourier vicino al salto?
>>> soluzione
Il salto è di 6 metri al secondo; il 9 per cento vale circa 0,54, e le somme parziali arrivano a circa 8,5 metri al secondo.
:::

::: esercizio Un anemometro troppo lento [base]
Un anemometro campiona 10 volte al secondo senza filtro. A quale frequenza compare una turbolenza a 23 cicli al secondo?
>>> soluzione
$23-20=3$ cicli al secondo.
:::

::: esercizio Le distanze di due strutture [medio]
Le disposizioni $\{0,1,4,6\}$ e $\{0,2,5,6\}$ hanno le stesse distanze fra coppie. Perché non sono un esempio di strutture indistinguibili nel senso del testo?
>>> soluzione
Le distanze sono $1,2,3,4,5,6$ in entrambi i casi, ma la seconda disposizione si ottiene dalla prima specchiandola: $6-0=6$, $6-1=5$, $6-4=2$, $6-6=0$. Specchio e traslazione lasciano invariate le intensità, quindi questa coppia mostra soltanto un'ambiguità già nota.
:::
