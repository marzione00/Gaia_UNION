---
id: m10
titolo: Il fotometro dell'osservatorio Lora
sottotitolo: Lo strumento che misura la luce di una stella variabile, letto attraverso le frequenze; il periodogramma ricavato dalla trasformata discreta, l'ampiezza di una variazione dai coefficienti, la risoluzione fissata dalla durata delle osservazioni, la frequenza più alta fissata dalla cadenza, e i picchi fantasma prodotti dalle notti interrotte dal giorno
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: trasformata discreta di Fourier; campionamento e aliasing; convoluzione e prodotto di polinomi; ricostruzione e identità di Parseval; trasformata veloce di Fourier
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Quattro campioni, quattro frequenze», «Moltiplicare polinomi attraverso le frequenze», «Misure regolari e frequenze indistinguibili» e «Dal blocco di dati a un segnale continuo»; il fotometro, la stella e le misure sono di fantasia
---
## Un osservatorio sotto le macerie {#osservatorio}

L'osservatorio Lora fu costruito dalla prima spedizione e lasciato quando la colonia {{colonia}} ebbe un osservatorio proprio. Da qui furono misurati l'anno del pianeta, 201 giorni terrestri, e la distanza dalla stella, 0,67 unità astronomiche. La cupola è crollata e il telescopio principale è stato portato alla colonia, ma Ariberto Scalise, l'astronomo della colonia, ha montato sulle rovine un piccolo telescopio con un fotometro, uno strumento che misura con precisione la quantità di luce che arriva da una stella. Lo usa per seguire una stella variabile, la cui luminosità cambia di qualche percento con un periodo di poche ore. Gelsomina Rapisarda porta qui la classe durante la lunga notte del pianeta, che dura quasi ventiquattro ore.

## Lo strumento {#fotometro}

Il fotometro misura la luce della stella ogni due minuti e la confronta con quella di una stella vicina e costante, per eliminare le variazioni dovute all'atmosfera. Una notte intera produce circa 720 misure. Ariberto mostra il grafico: la luminosità oscilla attorno al valore medio con un'ampiezza di circa il 2 per cento, e le misure sono disperse attorno all'oscillazione da un rumore di circa lo 0,5 per cento. Olindo Ceccarelli chiede come si possa misurare il periodo con precisione, quando il rumore nasconde i dettagli delle singole oscillazioni.

## Il periodogramma {#periodogramma}

Ariberto calcola, con l'algoritmo veloce, la trasformata discreta delle misure, dopo aver sottratto la media. Per ogni coefficiente riporta il quadrato del modulo in funzione della frequenza: il grafico si chiama periodogramma. Con $N$ misure distanti $\Delta t$ e una durata $T=N\Delta t$, il coefficiente di indice $k$ corrisponde alla frequenza $k/T$. Nel periodogramma della notte compare un picco netto a circa 0,2 cicli all'ora, cioè un periodo di circa 5 ore, e il resto è un fondo basso e irregolare prodotto dal rumore.

Gelsomina spiega perché il picco emerge. Il rumore, che cambia in modo casuale da una misura all'altra, distribuisce la propria energia su tutti i coefficienti, mentre l'oscillazione la concentra in due coefficienti coniugati. Per l'identità di Parseval l'energia totale si conserva, e la stessa energia, raccolta in pochi coefficienti invece che sparsa su centinaia, si stacca dal fondo. L'ampiezza dell'oscillazione si ricava dal modulo del coefficiente, $2|X_k|/N$: Ariberto ottiene il 2,0 per cento.

## Quanto finemente si distinguono le frequenze {#risoluzione}

Con una sola notte di 24 ore i coefficienti distano $1/24$ di ciclo all'ora, circa 0,042. Il picco a 0,2 cicli all'ora è largo quanto questa distanza, e il periodo è noto soltanto con un'incertezza di qualche decimo d'ora. Olindo propone di osservare più a lungo. Ariberto conferma: la capacità di separare due frequenze vicine è fissata dalla durata complessiva delle osservazioni. Una stella che avesse due oscillazioni, una a 0,200 e una a 0,210 cicli all'ora, richiederebbe almeno cento ore di dati per mostrare due picchi distinti, perché la differenza è un centesimo di ciclo all'ora.

La cadenza delle misure fissa invece la frequenza più alta che lo strumento può vedere correttamente. Con una misura ogni due minuti, cioè trenta all'ora, sono rappresentate fedelmente le frequenze fino a quindici cicli all'ora; una variazione più rapida comparirebbe travestita da una variazione più lenta. Per la stella di Ariberto la cadenza è più che sufficiente.

## I picchi fantasma {#finestra}

Per misurare il periodo con più precisione Ariberto unisce tre notti di osservazione. Fra una notte e l'altra c'è il giorno, quasi ventiquattro ore in cui la stella non si può osservare. Nel periodogramma delle tre notti il picco principale è più stretto, ma ai suoi lati compaiono picchi minori, distanti circa 0,021 cicli all'ora dal principale. Olindo chiede se la stella abbia altre oscillazioni.

Gelsomina spiega che i picchi minori sono prodotti dalle interruzioni. I dati osservati sono il segnale della stella moltiplicato per una funzione che vale 1 durante le notti e 0 durante i giorni, la funzione finestra. Il teorema della convoluzione, letto nel verso opposto, dice che il prodotto nel tempo diventa una convoluzione nelle frequenze: il periodogramma osservato è lo spettro della stella convoluto con lo spettro della finestra. La finestra si ripete ogni giorno del pianeta, cioè ogni 47,8 ore, e il suo spettro ha picchi a multipli di $1/47{,}8\approx0{,}021$ cicli all'ora. Ogni picco vero della stella si ritrova quindi accompagnato da copie spostate di questa quantità. Gli astronomi terrestri conoscono bene lo stesso problema, con copie a distanza di un ciclo al giorno terrestre.

Ariberto mostra il rimedio. Si calcola lo spettro della finestra, che dipende soltanto dagli istanti delle osservazioni e non dalla stella, e si riconoscono le copie per la loro posizione e la loro altezza relativa. Un rimedio più efficace è osservare la stella da due luoghi lontani del pianeta, in modo che la notte dell'uno copra il giorno dell'altro: la finestra diventa quasi continua e le copie quasi scompaiono.

## La precisione del periodo {#precisione}

Con le tre notti, che coprono circa 120 ore dall'inizio della prima alla fine della terza, la larghezza del picco principale è circa $1/120$ di ciclo all'ora. Ariberto spiega che il centro del picco si può individuare con una precisione migliore della sua larghezza, tanto più quanto più il picco si stacca dal fondo. Il periodo misurato è $4{,}98$ ore, con un'incertezza di circa due centesimi d'ora. Olindo calcola che, se il periodo fosse sbagliato di due centesimi d'ora, dopo cento oscillazioni la previsione del massimo successivo sarebbe in errore di due ore: per prevedere a lungo termine servono osservazioni lunghe.

## Che cosa resta {#bilancio}

Il fotometro mostra come la trasformata discreta trovi un segnale periodico nascosto nel rumore. L'oscillazione concentra la propria energia in pochi coefficienti, e il periodogramma la rende visibile; la durata delle osservazioni fissa la risoluzione in frequenza, la cadenza la frequenza più alta, e le interruzioni delle osservazioni producono copie dei picchi che il teorema della convoluzione spiega e permette di riconoscere.

## Domande di controllo {#controllo}

::: esercizio L'ampiezza da un coefficiente [base]
Con 720 misure, il coefficiente della frequenza della stella ha modulo 7,2, in percento della luminosità. Qual è l'ampiezza dell'oscillazione?
>>> soluzione
$2\cdot7{,}2/720=0{,}02$, cioè il 2 per cento.
:::

::: esercizio La cadenza minima [base]
Quale cadenza serve, almeno, per vedere correttamente una variazione con periodo di 10 minuti?
>>> soluzione
La frequenza è 6 cicli all'ora, quindi servono più di 12 misure all'ora, cioè un intervallo inferiore a 5 minuti fra due misure.
:::

::: esercizio I picchi fantasma di un giorno terrestre [medio]
Su un pianeta con un giorno di 24 ore, a quale distanza dal picco principale compaiono le copie dovute all'alternanza delle notti?
>>> soluzione
A multipli di $1/24\approx0{,}042$ cicli all'ora, cioè di un ciclo al giorno.
:::
