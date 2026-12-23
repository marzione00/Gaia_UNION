---
id: m15
titolo: Le frange del suolo
sottotitolo: Ponte fra fisica e scienze della Terra accanto ai resti della sonda di Para, che prima di cadere fotografò il pianeta con il radar, dove una geofisica confronta due immagini prese dalla stessa orbita a mesi di distanza e ne ricava una mappa a frange dei millimetri di cui il suolo si è abbassato, per seguire l'interferometria radar dai satelliti terrestri ai vulcani, ai terremoti e alle città che sprofondano
tipo: ponte
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: misure di lunghezza con la luce; differenza di cammino; sovrapposizione e fase; coerenza
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «Fase, cammino e coerenza» e «L'interferometro di Michelson»; per l'interferogramma del terremoto di Landers, l'articolo di Massonnet e collaboratori su Nature del 1993; la sonda, le sue immagini e le misure del pianeta sono di fantasia
c-fr: 10/2
---
## La sonda di Para {#sonda}

La sonda di Para fu messa in orbita dalla prima spedizione per cartografare il pianeta prima dell'arrivo dei coloni. Per tre anni lo sorvolò con un radar ad apertura sintetica, che illumina il suolo con impulsi di microonde da dieci centimetri di lunghezza d'onda e ne registra gli echi; poi, esaurito il propellente, cadde sulla piana dove oggi si vedono i suoi resti. La colonia {{colonia}} ne ha recuperato la memoria, e Galina Petrova, la geofisica della stazione, ci ha trovato un tesoro: centinaia di immagini radar della stessa regione, prese dalla stessa orbita a mesi di distanza.

## Un'immagine che contiene la fase {#fase}

Un'immagine radar differisce da una fotografia in un punto essenziale. Il radar emette un'onda coerente e ne registra l'eco con la sua ampiezza e con la sua fase, cioè con la posizione esatta della cresta dell'onda al ritorno. La fase dipende dalla distanza fra l'antenna e il punto del suolo: un'andata e un ritorno di lunghezza $2r$ contengono $2r/\lambda$ lunghezze d'onda, e la frazione che avanza è la fase misurata. Da sola, la fase di un'immagine è un rumore senza senso, perché ogni zona del suolo contiene molti piccoli riflettori che sommano i loro echi in modo casuale. Ma se la sonda ripassa nello stesso punto dell'orbita e il suolo è rimasto uguale, quella somma casuale si ripete identica.

## L'interferogramma {#interferogramma}

Galina sottrae, punto per punto, la fase della seconda immagine da quella della prima. Il contributo casuale dei riflettori si cancella, e resta la differenza fra le due distanze. Se un punto del suolo si è avvicinato o allontanato dalla sonda di $\Delta r$, la fase è cambiata di

$$\Delta\varphi = \frac{4\pi\,\Delta r}{\lambda},$$

perché la variazione si conta due volte, all'andata e al ritorno. Il risultato, rappresentato con un ciclo di colori per ogni giro di fase, è un interferogramma: una mappa a frange in cui ogni frangia corrisponde a uno spostamento di mezza lunghezza d'onda nella direzione della sonda, {{fr|0}} centimetri per il radar di Para. Le frange sono le linee di uguale spostamento, come le curve di livello di una carta topografica.

## Che cosa ha trovato Galina {#trovato}

L'interferogramma della piana intorno alla miniera di Duora mostra quattro frange concentriche, centrate sopra le gallerie più profonde: in quattordici mesi il suolo, al centro, si è allontanato dalla sonda di circa venti centimetri abbassandosi, mentre a qualche chilometro di distanza è rimasto fermo entro il centimetro. La roccia sopra le gallerie si assesta lentamente, e la mappa indica dove non costruire i nuovi telescopi dell'interferometro della colonia. Un'altra zona, vicino al cratere di Alton, mostra una sola frangia allungata lungo una faglia: un movimento di cinque centimetri, forse legato alle maree della stella.

## Il terremoto di Landers {#landers}

La prima mappa di questo tipo che fece il giro del mondo riguardava la Terra. Nel 1992 un terremoto di magnitudo 7,3 colpì il deserto di Landers, in California. Didier Massonnet e i suoi collaboratori confrontarono due immagini del satellite europeo ERS-1, prese prima e dopo la scossa, e nel 1993 pubblicarono su Nature l'interferogramma della deformazione: decine di frange colorate disegnavano intorno alla faglia il campo degli spostamenti del suolo, in accordo con i modelli costruiti dai sismologi con le misure a terra. Da allora l'interferometria radar da satellite è diventata uno strumento ordinario delle scienze della Terra.

## Vulcani, ghiacciai e città {#applicazioni}

Un vulcano che si gonfia perché il magma risale sotto di lui produce frange concentriche come quelle di Duora, con il segno opposto, e l'interferometria radar ha mostrato rigonfiamenti di centimetri in vulcani ritenuti spenti. I ghiacciai che scorrono producono frange fitte lungo le loro lingue, e permettono di misurarne la velocità. Molte città costruite su sedimenti sprofondano per l'estrazione dell'acqua dal sottosuolo, in alcuni casi di decine di centimetri all'anno, e le mappe radar le seguono edificio per edificio. Combinando molte immagini e scegliendo i punti più stabili, come gli spigoli degli edifici e le rocce nude, si arriva a misurare velocità di pochi millimetri all'anno. I satelliti europei Sentinel-1, in orbita dal 2014, ripetono queste misure su tutte le terre emerse e rendono pubblici i dati.

## La topografia {#topografia}

Se le due immagini sono prese da posizioni leggermente diverse, anche la forma del suolo produce frange, perché un punto più alto e uno più basso hanno distanze che cambiano in modo diverso passando da un'antenna all'altra. Per misurare gli spostamenti questo contributo va sottratto con un modello del rilievo; ma lo stesso effetto, usato di proposito, serve a costruire il modello. Nel 2000 la missione SRTM dello Space Shuttle portava due antenne radar, una nella stiva e una in cima a un'asta di sessanta metri, e in undici giorni misurò il rilievo di gran parte delle terre emerse.

## Che cosa disturba le frange {#disturbi}

Sulla Terra il disturbo principale è l'atmosfera. Il vapore acqueo rallenta le microonde in modo variabile da un giorno all'altro, e aggiunge alle mappe falsi spostamenti di qualche centimetro. Su un pianeta senza aria questo problema manca, e le mappe della sonda di Para sono più pulite di quelle terrestri. Il secondo disturbo è la perdita di coerenza: se fra le due immagini la superficie cambia, per la vegetazione che cresce, per la neve o per l'aratura, la somma casuale dei riflettori non si ripete più e le frange si sciolgono in rumore. Sul pianeta lo stesso accade dove una pioggia di meteoriti ha rimescolato la polvere della superficie, e i punti colpiti appaiono negli interferogrammi come macchie di rumore.

## Riassunto {#riassunto}

Un radar ad apertura sintetica registra l'eco del suolo con la sua fase. Due immagini prese dalla stessa orbita in tempi diversi, sottratte punto per punto, danno un interferogramma in cui ogni frangia vale mezza lunghezza d'onda di spostamento verso il satellite, cinque centimetri con il radar di Para. Le frange mostrano l'assestamento del suolo sopra la miniera di Duora e, sulla Terra, la deformazione del terremoto di Landers del 1992, il rigonfiamento dei vulcani, la velocità dei ghiacciai e lo sprofondamento delle città. Lo stesso principio, con due antenne, misura il rilievo. Le frange si perdono se la superficie cambia, e sulla Terra il vapore acqueo aggiunge errori di qualche centimetro.

## Domande di controllo {#controllo}

::: esercizio Le frange di Duora [base]
Quattro frange con il radar di Para: di quanto si è spostato il suolo nella direzione della sonda?
>>> soluzione
Ogni frangia vale $\lambda/2 = 5$ cm, quindi quattro frange corrispondono a circa 20 cm.
:::

::: esercizio Un radar più corto [medio]
Un satellite terrestre usa microonde da 5,6 cm. Quante frange produrrebbe lo stesso abbassamento di 20 cm?
>>> soluzione
Ogni frangia vale 2,8 cm, quindi $20/2{,}8 \approx 7$ frange.
:::

::: esercizio La fase di un millimetro [avanzato]
Con il radar da 5,6 cm, quale cambiamento di fase produce uno spostamento di 1 mm verso il satellite? Perché questa precisione si raggiunge soltanto combinando molte immagini?
>>> soluzione
$\Delta\varphi = 4\pi \times 0{,}001/0{,}056 \approx 0{,}22$ rad, circa 13°. Il rumore di fase di una singola coppia d'immagini, dovuto al vapore acqueo e alla perdita di coerenza, è dello stesso ordine o maggiore, e si riduce mediando molte coppie e scegliendo i punti più stabili.
:::
