---
id: m10
titolo: Il calcolatore di orbite dell'osservatorio Arca
sottotitolo: Lo strumento con cui la prima spedizione prevedeva la posizione dei corpi in orbita, letto come un'iterazione; l'equazione di Keplero, l'iterazione di punto fisso che è una contrazione con fattore uguale all'eccentricità, il metodo di Newton, il valore iniziale e il criterio di arresto
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: contrazioni e stime dell'errore; orbite e punti fissi; metodo di Newton e convergenza quadratica; stabilità e derivata nel punto fisso
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Un intero intervallo che si contrae» e «La tangente come algoritmo e le sue ipotesi»; J. Kepler, «Astronomia nova» (1609), per l'equazione che porta il suo nome; il calcolatore e la cometa sono di fantasia
---
## Una cupola crollata e un calcolatore {#osservatorio}

L'osservatorio Arca fu costruito dalla prima spedizione e lasciato quando la colonia {{colonia}} ebbe un osservatorio proprio. Da qui furono misurati l'anno del pianeta, 258 giorni terrestri, e la distanza dalla stella, 0,74 unità astronomiche; Soravi, studente che viene dal {{villaggio}}, verifica con la terza legge di Keplero che le due misure indicano una stella di circa otto decimi della massa del Sole, come ci si aspetta da una nana arancione. La cupola è crollata e il telescopio è stato portato alla colonia, ma in un armadio metallico è rimasto il piccolo calcolatore che la spedizione usava per prevedere le posizioni dei corpi in orbita. Desiderio Sbarbaro, astronomo della colonia, lo ha rimesso in funzione e mostra alla classe di Benvenuta Lazzarotto come lavora.

## L'equazione di Keplero {#keplero}

Un corpo su un'orbita ellittica percorre archi diversi in tempi uguali: corre di più vicino alla stella e rallenta lontano, perché il segmento che lo unisce alla stella spazza aree uguali in tempi uguali. Per sapere dove si trova dopo un certo tempo, Keplero introdusse nel 1609, nell'«Astronomia nova», due angoli. L'anomalia media $M=2\pi t/T$ cresce in modo uniforme con il tempo $t$ trascorso dal passaggio più vicino alla stella, dove $T$ è il periodo. L'anomalia eccentrica $E$ fissa la posizione vera: la distanza dalla stella è $a(1-e\cos E)$, dove $a$ è il semiasse maggiore ed $e$ l'eccentricità. I due angoli sono legati dall'equazione di Keplero
$$E-e\sin E=M.$$
Dato $E$ si calcola $M$ con una sola operazione; dato $M$, che è ciò che si conosce, bisogna risolvere l'equazione rispetto a $E$, e nessuna formula finita con le funzioni elementari lo permette. Il calcolatore dell'osservatorio la risolve per iterazione.

## Il primo procedimento: un punto fisso {#puntofisso}

Il programma più antico del calcolatore riscrive l'equazione come $E=M+e\sin E$ e itera
$$E_{k+1}=g(E_k)=M+e\sin E_k,$$
partendo da $E_0=M$. Benvenuta mostra che si tratta di una contrazione: la derivata di $g$ vale $e\cos E$, quindi $|g'|\le e$, e per il teorema del valor medio $|g(x)-g(y)|\le e\,|x-y|$. Per ogni orbita ellittica l'eccentricità è minore di 1, l'equazione ha una sola soluzione, e l'iterazione converge da ogni valore iniziale. Il fattore di contrazione è l'eccentricità stessa.

Per l'orbita del pianeta, quasi circolare, Desiderio usa un'eccentricità di 0,03. Con $M=1$ radiante gli iterati sono circa 1,025244, poi 1,025645, poi 1,025651: ogni passo guadagna circa una cifra e mezza, perché l'errore si moltiplica ogni volta per un fattore non superiore a 0,03. Dopo quattro passi la soluzione, circa 1,0256516, è nota con otto cifre. Desiderio ne ricava la distanza del pianeta dalla stella in quel momento, $0{,}742\,(1-0{,}03\cos1{,}0257)\approx0{,}730$ unità astronomiche, poco meno della distanza media, e Soravi osserva che per un'orbita quasi circolare un errore nella terza cifra di $E$ cambierebbe la distanza soltanto alla quinta cifra.

## Una cometa allungata {#cometa}

Desiderio propone un caso più difficile: una cometa scoperta dall'osservatorio della colonia, su un'orbita molto allungata con eccentricità 0,9, osservata poco dopo il passaggio vicino alla stella, quando $M=0{,}05$ radianti. Il procedimento di punto fisso parte da 0,05 e procede lentamente: 0,095, 0,135, 0,171, 0,204, 0,232. Servono 95 passi per arrivare a un errore di un centomilionesimo dalla soluzione, circa 0,4027779. Soravi nota che la convergenza è garantita ma lenta, e Benvenuta spiega perché: vicino alla soluzione la pendenza di $g$ vale $0{,}9\cos E\approx0{,}83$, e ogni passo riduce l'errore soltanto del 17 per cento circa.

La stima a priori, con $q=0{,}9$, prevede addirittura più di 150 passi; la stima a posteriori, $|E_k-E^*|\le\frac q{1-q}|E_k-E_{k-1}|$, moltiplica per 9 la differenza fra due iterati. Il calcolatore della spedizione usava proprio questo criterio per fermarsi: due iterati che differiscono di un miliardesimo garantiscono un errore inferiore a nove miliardesimi.

## Il secondo procedimento: Newton {#newton}

Un programma più recente, aggiunto da Romualdo Pezzimenti, applica il metodo di Newton alla funzione $f(E)=E-e\sin E-M$, la cui derivata è $1-e\cos E$:
$$E_{k+1}=E_k-\frac{E_k-e\sin E_k-M}{1-e\cos E_k}.$$
Per la cometa, partendo da $E_0=M=0{,}05$, gli iterati sono circa 0,4948, 0,4110, 0,40285, 0,402778: in quattro passi si arriva alla precisione che il punto fisso raggiunge in novantacinque. La derivata $1-e\cos E$ è sempre almeno $1-e=0{,}1$, quindi la divisione è sempre lecita, ma per eccentricità vicine a 1 e anomalie piccole può diventare piccola e produrre un primo passo molto lungo.

Desiderio racconta che per le comete più allungate il programma parte da $E_0=\pi$, un valore iniziale prudente: per la cometa dell'esempio servono sette passi invece di quattro, ma il percorso degli iterati, 1,51, 0,92, 0,58, 0,43, 0,404, 0,40278, scende con regolarità verso la soluzione. Benvenuta osserva che la scelta del valore iniziale fa parte dell'algoritmo, perché la garanzia della convergenza quadratica è locale. Desiderio aggiunge che per prevedere il percorso della cometa nel cielo il calcolatore deve risolvere l'equazione migliaia di volte, una per ogni istante della tabella delle posizioni. Con il punto fisso servirebbero centinaia di migliaia di passi, con Newton poche decine di migliaia: sul vecchio calcolatore della spedizione la differenza separava un calcolo di una notte da un calcolo di pochi minuti.

## Il criterio di arresto {#arresto}

Soravi chiede come il programma decida di fermarsi. Desiderio mostra due criteri. Il primo confronta il residuo $|E_k-e\sin E_k-M|$ con una soglia: poiché la derivata della funzione è compresa fra $1-e$ e $1+e$, il teorema del valor medio garantisce che l'errore sia al massimo il residuo diviso per $1-e$. Per la cometa il fattore vale 10, e un residuo di un miliardesimo garantisce un errore inferiore a dieci miliardesimi. Il secondo criterio confronta due iterati di Newton successivi: vicino alla soluzione, con convergenza quadratica, la differenza fra due iterati è quasi uguale all'errore del penultimo, e l'ultimo è molto più preciso.

Benvenuta riassume la lezione dello strumento. Lo stesso problema ammette due procedimenti: uno lento, con una garanzia globale semplice, e uno rapido, con una garanzia locale e la necessità di un buon punto di partenza. Il calcolatore della spedizione li usava insieme: qualche passo di punto fisso per avvicinarsi, poi Newton per le ultime cifre.

## Che cosa resta {#bilancio}

L'equazione di Keplero mostra in un problema reale tutte le idee delle iterazioni. Riscritta come punto fisso è una contrazione con fattore uguale all'eccentricità, e la velocità effettiva dipende dalla pendenza vicino alla soluzione; Newton converge in pochi passi se parte abbastanza vicino; il residuo, diviso per un limite inferiore della pendenza, certifica l'errore.

## Domande di controllo {#controllo}

::: esercizio La massa della stella [base]
Con un anno di 258 giorni, cioè circa 0,706 anni terrestri, e una distanza di 0,742 unità astronomiche, la terza legge di Keplero dà la massa della stella in masse solari come $a^3/T^2$. Quanto vale?
>>> soluzione
$0{,}742^3/0{,}706^2\approx0{,}4085/0{,}499\approx0{,}82$ masse solari.
:::

::: esercizio Un passo di punto fisso [base]
Con $e=0{,}5$ e $M=1$, esegui due passi dell'iterazione $E_{k+1}=M+e\sin E_k$ partendo da $E_0=1$.
>>> soluzione
$E_1=1+0{,}5\sin1\approx1{,}4207$, $E_2=1+0{,}5\sin1{,}4207\approx1{,}4943$.
:::

::: esercizio La garanzia del residuo [medio]
Per un'orbita con eccentricità 0,6, un valore $E_k$ ha residuo $|E_k-e\sin E_k-M|=2\cdot10^{-7}$. Quale errore massimo garantisce il teorema del valor medio?
>>> soluzione
La derivata è almeno $1-e=0{,}4$, quindi l'errore è al massimo $2\cdot10^{-7}/0{,}4=5\cdot10^{-7}$.
:::

::: esercizio Quanti passi per il pianeta [medio]
Per l'orbita del pianeta, con $e=0{,}03$ e $M=1$, il primo passo del punto fisso sposta l'anomalia di circa $0{,}0252$. Quanti passi garantisce la stima a priori per un errore inferiore a $10^{-8}$?
>>> soluzione
Serve $0{,}03^n\cdot0{,}0252/0{,}97<10^{-8}$. Con $n=4$ il membro sinistro vale circa $2{,}1\cdot10^{-8}$, con $n=5$ circa $6{,}3\cdot10^{-10}$: bastano 5 passi.
:::
