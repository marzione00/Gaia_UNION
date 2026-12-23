---
id: m12
titolo: Gli echi del cratere
sottotitolo: I tempi delle eco prodotte da piccoli scoppi davanti alla parete di un cratere, presi a cinque distanze in un pomeriggio e in una notte, analizzati per ricavare la velocità del suono, verificare che cresce con la radice della temperatura e ricavare dalla misura il rapporto fra i calori specifici dell'aria del pianeta
tipo: dati
livello: applica
minuti: 40
luogo: raro:cratere
concetti: velocità del suono; riflessione; lunghezza d'onda, frequenza e velocità; onda meccanica
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafo «Suono: velocità, intensità, risonanza e Doppler»; le misure sono di fantasia, costruite per l'esercizio a partire dai dati del pianeta
c-cd: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-cn: sqrt(1.35*8.314*(T-20.5)/(co2*0.044+(1-co2)*0.028))
c-rc: (sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/sqrt(1.35*8.314*(T-20.5)/(co2*0.044+(1-co2)*0.028)))^2
c-rt: T/(T-20.5)
c-tn: T-20.5
c-gm: 400/1.538*400/1.538*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-dd: 2*600/sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
---
## Il cratere {#cratere}

Il cratere da impatto a sud di {{colonia}} ha una parete interna alta e liscia, una scarpata di roccia quasi verticale che si alza sopra il fondo pianeggiante. Davi Brandão vi porta il kit con cui Freya Halvorsen misura la velocità del suono: una pistola a salve, un microfono sul casco collegato a un registratore, un telemetro laser e un termometro. Il metodo è il più antico che esista: produrre un suono breve davanti alla parete e cronometrare l'eco.

Davi si mette di fronte alla parete, a una distanza misurata con il telemetro, spara un colpo, e il registratore cattura due impulsi: lo scoppio, e dopo un intervallo l'eco riflessa dalla roccia. Nell'aria sottile l'eco è debole, ma il microfono sensibile la distingue. Davi ripete la misura a cinque distanze, nel pomeriggio, e poi di nuovo nella notte, quando il fondo del cratere si è raffreddato di una ventina di gradi.

## Le tabelle {#tabelle}

Il pomeriggio la temperatura dell'aria è di {{Tc|1}} gradi; la notte, di circa {{tn|0}} kelvin, una ventina di gradi meno.

| distanza dalla parete (m) | ritardo dell'eco, pomeriggio (s) | ritardo dell'eco, notte (s) |
|---:|---:|---:|
| 40 | 0,309 | 0,321 |
| 80 | 0,614 | 0,645 |
| 120 | 0,924 | 0,965 |
| 160 | 1,229 | 1,289 |
| 200 | 1,538 | 1,610 |

## La prima lettura {#prima}

Il ritardo cresce in proporzione alla distanza, come previsto: il suono percorre andata e ritorno, una distanza doppia, a velocità costante. Il rapporto fra il ritardo e la distanza è quasi lo stesso a tutte le distanze, con piccole differenze dovute alla difficoltà di riconoscere l'inizio dell'eco, un impulso sfrangiato e debole. La notte i ritardi sono tutti più lunghi di qualche punto percentuale: il suono, nell'aria fredda, è più lento.

## La velocità {#velocita}

Davi riporta in un grafico il ritardo in funzione del doppio della distanza. I cinque punti di ciascuna serie stanno su una retta che passa per l'origine, e l'inverso della pendenza è la velocità del suono. Per il pomeriggio la velocità vale circa {{cd|0}} m/s, per la notte circa {{cn|0}} m/s. Davi controlla che la retta passi davvero per l'origine: se non passasse, ci sarebbe un ritardo costante, per esempio un tempo di risposta del registratore, che il grafico permetterebbe di misurare e di togliere.

## La legge della temperatura {#temperatura}

La teoria prevede che la velocità del suono cresca con la radice della temperatura assoluta, $c = \sqrt{\gamma RT/M}$. Il rapporto fra i quadrati delle due velocità misurate vale circa {{rc|3}}; il rapporto fra le due temperature assolute vale circa {{rt|3}}. I due numeri coincidono entro l'incertezza: la velocità del suono cresce davvero con la radice della temperatura, e la composizione dell'aria, nel fondo del cratere, è la stessa di giorno e di notte.

## Che cosa dice la velocità sull'aria {#aria}

Dalla velocità, Davi può ricavare un'informazione sull'aria. La formula, rovesciata, dà il rapporto fra i calori specifici:

$$\gamma = \frac{c^2 M}{R T}.$$

Con la massa molare dell'aria del pianeta, circa 38,4 grammi per mole, che la stazione misura dalla composizione chimica, e con la velocità del pomeriggio, Davi ottiene $\gamma \approx {{gm|2}}$. È un valore intermedio fra quello dell'azoto, circa 1,40, e quello dell'anidride carbonica alle basse temperature, circa 1,33: proprio quello che ci si aspetta da una miscela fatta per due terzi di anidride carbonica. La molecola di anidride carbonica, lineare e fatta di tre atomi, può immagazzinare energia nelle sue vibrazioni, e un gas che assorbe più calore per riscaldarsi ha un $\gamma$ più piccolo.

## L'eco della parete lontana {#lontana}

Nelle registrazioni Davi trova un secondo impulso, molto più debole e molto più tardi del primo: un'eco che non viene dalla parete vicina. Il cratere è largo circa ottocento metri, e dalla postazione a duecento metri la parete opposta dista circa seicento metri. Un'eco da quella parete deve tornare dopo circa {{dd|1}} secondi, e il secondo impulso arriva proprio allora. È debolissimo, perché il suono ha percorso più di un chilometro nell'aria sottile, che lo ha assorbito e diluito su una superficie sempre più grande, e perché la parete lontana è più irregolare.

Freya gli fa notare che le due eco, in un cratere più piccolo, avrebbero potuto confondersi, e che le registrazioni ripetute a distanze diverse servono proprio a distinguerle: l'eco della parete vicina si sposta con la distanza in un modo, quella della parete lontana nel modo opposto. Fra due pareti parallele, vicine e lisce, un singolo colpo può produrre una serie di eco ravvicinate, che rimbalzano avanti e indietro, un fenomeno che gli architetti chiamano eco palpitante e che cercano di evitare nelle sale da concerto.

## Le fonti d'errore {#errori}

Freya ricorda a Davi i limiti delle misure. L'eco arriva sfrangiata, perché la parete del cratere ha irregolarità di qualche decimetro, e il suo inizio si individua con un'incertezza di qualche millisecondo. A distanze piccole questo errore pesa di più: per la distanza di 40 metri, due millisecondi d'incertezza su un ritardo di trecento sono quasi l'uno per cento. Il vento, se soffia perpendicolarmente alla parete, accelera il suono all'andata e lo rallenta al ritorno, e l'effetto si cancella quasi del tutto; ma un vento obliquo allunga il percorso. La temperatura dell'aria cambia da un punto all'altro: vicino al suolo, di notte, l'aria è più fredda che a qualche metro d'altezza. Per tutte queste ragioni Davi attribuisce alla velocità un'incertezza di circa mezzo punto percentuale, e a $\gamma$ di circa l'uno per cento.

## Domande di controllo {#controllo}

::: esercizio L'eco più lontana [base]
Con la velocità del pomeriggio, dopo quanto tempo tornerebbe l'eco di una parete a 500 metri?
>>> soluzione
Il suono percorre 1000 m: circa $1000/{{cd|0}} \approx 3{,}8$ s.
:::

::: esercizio La notte più fredda [medio]
Se la notte la temperatura scendesse fino a 190 K, quale velocità del suono si misurerebbe, a parità di composizione?
>>> soluzione
La velocità scala con la radice della temperatura: ${{cd|0}} \times \sqrt{190/{{T|1}}}$, circa 236 m/s.
:::

::: esercizio Due eco che si incrociano [avanzato]
Davi si sposta di 40 metri verso la parete vicina. Come cambiano i ritardi delle due eco?
>>> soluzione
L'eco della parete vicina arriva prima, di $2 \times 40/{{cd|0}} \approx 0{,}31$ s; quella della parete lontana arriva dopo, dello stesso intervallo, perché la parete lontana è ora 40 metri più distante.
:::
