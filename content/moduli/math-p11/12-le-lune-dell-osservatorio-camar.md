---
id: m12
titolo: Le lune dell'osservatorio Camar
sottotitolo: Le orbite delle due lune e di un satellite della colonia, raccolte in una tabella e analizzate con la terza legge di Keplero; la costante gravitazionale del pianeta da ciascun corpo, la retta dei logaritmi con pendenza tre mezzi, la massa e la densità del pianeta, il controllo con la gravità al suolo e con la velocità di fuga, e l'orbita che resta ferma nel cielo della colonia
tipo: dati
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: energia orbitale, vis viva e legge dei periodi; orbite coniche ed eccentricità; retta di calibrazione e incertezza; dimensioni e omogeneità delle leggi
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «Una legge di forza disegna una conica» ed «Energia ed eccentricità»; le distanze e i periodi delle lune e del satellite sono di fantasia, coerenti con la massa del pianeta
---
## Un registro di lune {#registro}

L'osservatorio Camar è uno dei due che la prima spedizione costruì prima della fondazione della colonia {{colonia}}. Fu abbandonato quando la colonia ebbe il proprio, e oggi la cupola è crollata; il telescopio è stato portato all'avamposto. Fra le carte rimaste c'è un registro dedicato alle due lune del pianeta, con le loro distanze, misurate con il metodo della parallasse, e i loro periodi, ricavati dalle eclissi che le lune producono passando davanti alla stella. Gregorio Cavazzuti lo ha confrontato con i dati del satellite per le comunicazioni che la colonia ha messo in orbita qualche anno fa, e propone alla classe di Tecla Pedrazzini un'analisi: tre corpi che girano intorno allo stesso pianeta devono obbedire alla stessa legge dei periodi.

## I dati {#dati}

| corpo | semiasse maggiore, km | periodo, ore |
|---|---|---|
| satellite della colonia | 9 000 | 3,08 |
| prima luna | 18 500 | 9,09 |
| seconda luna | 47 000 | 36,8 |

Le orbite sono quasi circolari, e il semiasse maggiore coincide con buona approssimazione con il raggio. I periodi sono dati con tre cifre significative, le distanze con due o tre: l'incertezza relativa è di qualche millesimo per i periodi e di qualche per mille o per cento per le distanze delle lune, misurate con meno precisione di quella del satellite.

## La stessa costante da tre corpi {#costante}

Per un corpo di massa trascurabile che orbita intorno al pianeta, la terza legge di Keplero si scrive
$$\gamma=GM=\frac{4\pi^2a^3}{T_p^2},$$
dove $M$ è la massa del pianeta. Se la legge vale, i tre corpi devono dare lo stesso valore di $\gamma$. Arcangelo Iacobelli fa il calcolo convertendo le distanze in metri e i periodi in secondi. Per il satellite, $a=9{,}0\cdot10^6$ metri e $T_p=11\,088$ secondi, quindi $\gamma\approx2{,}341\cdot10^{14}$ metri cubi al secondo quadrato. Per la prima luna $\gamma\approx2{,}334\cdot10^{14}$, per la seconda $\gamma\approx2{,}335\cdot10^{14}$. I tre valori differiscono di circa tre parti su mille, compatibilmente con l'arrotondamento dei dati, e la media è $\gamma\approx2{,}337\cdot10^{14}$ metri cubi al secondo quadrato.

## La retta dei logaritmi {#logaritmi}

Tecla propone un controllo che non presuppone l'esponente della legge. Se il periodo è proporzionale a una potenza del semiasse, $T_p=Ca^n$, i logaritmi sono legati da una retta: $\log T_p=\log C+n\log a$. Con i logaritmi in base dieci delle distanze in chilometri e dei periodi in ore, i tre punti sono $(3{,}954;\,0{,}489)$, $(4{,}267;\,0{,}959)$ e $(4{,}672;\,1{,}566)$, e la retta dei minimi quadrati ha pendenza 1,501. Il valore è a un millesimo dall'esponente tre mezzi previsto dalla legge. Con tre punti la verifica è limitata, ma i tre corpi coprono un intervallo di distanze di un fattore cinque, e un esponente diverso, per esempio 1,4 o 1,6, avrebbe prodotto un disaccordo di alcune ore sul periodo della seconda luna.

## La massa e la densità del pianeta {#massa}

Con la costante di gravitazione universale, $G\approx6{,}674\cdot10^{-11}$ nelle unità del Sistema Internazionale, la massa del pianeta è
$$M=\frac\gamma G\approx3{,}50\cdot10^{24}\ \mathrm{kg},$$
circa 0,586 volte la massa della Terra. Il raggio del pianeta, misurato dalla spedizione con le immagini dall'orbita, è di circa 5333 chilometri, e il volume di una sfera di quel raggio è circa $6{,}35\cdot10^{20}$ metri cubi. La densità media risulta circa 5510 chilogrammi per metro cubo, praticamente quella della Terra. Ambrogina Tomasello, che ascolta la discussione, osserva che il ghiaccio della superficie ha una densità sei volte minore: sotto la crosta di ghiaccio deve esserci molta roccia e probabilmente un nucleo metallico.

## Due controlli indipendenti {#controlli}

Gregorio propone due verifiche con grandezze misurate in modi del tutto diversi. La prima è la gravità al suolo, misurata dalla colonia con un pendolo e con accelerometri: dovrebbe valere $\gamma/R^2\approx2{,}337\cdot10^{14}/(5{,}333\cdot10^6)^2\approx8{,}22$ metri al secondo quadrato. Il valore misurato è 8,21, e la differenza di uno su mille è dentro l'incertezza del raggio. La seconda è la velocità di fuga, $\sqrt{2\gamma/R}\approx9{,}36$ chilometri al secondo, che coincide con il valore usato dalla colonia per progettare i lanci verso l'orbita. Tre misure di natura diversa, i periodi delle lune, la gravità al suolo e il raggio del pianeta, sono coerenti fra loro attraverso la stessa costante.

## Come il satellite arrivò in orbita {#trasferimento}

Bonifacio Brugnoli ha partecipato al lancio del satellite e racconta come fu portato sulla sua orbita. Il razzo lo lasciò prima su un'orbita circolare bassa, a 500 chilometri di quota, cioè a 5833 chilometri dal centro, dove la velocità circolare è $\sqrt{\gamma/r}\approx6{,}33$ chilometri al secondo. Da lì un'accensione del motore lo spinse su un'ellisse con il punto più vicino a 5833 chilometri e il più lontano a 9000, di semiasse maggiore circa 7417 chilometri. La vis viva dà la velocità necessaria nel punto più vicino, circa 6,97 chilometri al secondo, e quella con cui il satellite arrivò nel punto più lontano, circa 4,52. Lì una seconda accensione lo portò alla velocità circolare di 9000 chilometri, circa 5,10 chilometri al secondo. Le due spinte valevano quindi circa 0,64 e 0,58 chilometri al secondo, e il viaggio lungo mezza ellisse durò mezzo periodo dell'ellisse, circa 69 minuti. Arcangelo controlla la conservazione del momento angolare: il prodotto della distanza per la velocità vale circa $4{,}07\cdot10^{10}$ metri quadrati al secondo in entrambi gli estremi dell'ellisse. I numeri del lancio, tratti dal registro della colonia, sono dunque coerenti con la stessa costante $\gamma$ ricavata dalle lune.

## Un'orbita ferma nel cielo della colonia {#stazionaria}

Bonifacio Brugnoli chiede a quale distanza dovrebbe girare un satellite per apparire sempre fermo nello stesso punto del cielo della colonia, come i satelliti per le telecomunicazioni sulla Terra. La sua orbita dovrebbe stare nel piano dell'equatore, il suo periodo dovrebbe coincidere con la rotazione del pianeta, 15,96 ore, e la legge dei periodi dà
$$a=\left(\frac{\gamma T_p^2}{4\pi^2}\right)^{1/3}\approx2{,}69\cdot10^7\ \mathrm m,$$
cioè circa 26 900 chilometri dal centro. L'orbita cadrebbe fra la prima e la seconda luna, e Gregorio avverte che le perturbazioni delle due lune, assenti nel caso terrestre, andrebbero studiate con attenzione prima di metterci un satellite: la terza legge di Keplero vale per un corpo che sente soltanto il pianeta.

## Che cosa dicono i dati {#bilancio}

Tecla riassume. La tabella conferma la terza legge con un esponente misurato a meno di un millesimo da tre mezzi; la costante del pianeta, ricavata da tre corpi diversi, è la stessa entro l'arrotondamento; la massa che ne segue è coerente con la gravità al suolo e con la velocità di fuga. L'unica grandezza che non viene dai dati è la costante di gravitazione universale, misurata sulla Terra in laboratorio: senza di essa la tabella darebbe il prodotto $GM$, ma non la massa.

## Domande sui dati {#esercizi}

::: esercizio La costante dalla prima luna [base]
Verifica il valore di $\gamma$ ricavato dalla prima luna, con $a=1{,}85\cdot10^7$ metri e $T_p=9{,}09$ ore.
>>> soluzione
$T_p=9{,}09\cdot3600=32\,724$ secondi. Allora $\gamma=4\pi^2(1{,}85\cdot10^7)^3/32\,724^2\approx39{,}48\cdot6{,}332\cdot10^{21}/1{,}071\cdot10^9\approx2{,}334\cdot10^{14}$ metri cubi al secondo quadrato.
:::

::: esercizio Una terza luna ipotetica [medio]
Se il pianeta avesse una terza luna a 30 000 chilometri dal centro, quale sarebbe il suo periodo?
>>> soluzione
Con $T_p=2\pi\sqrt{a^3/\gamma}$ si ottiene $2\pi\sqrt{(3\cdot10^7)^3/2{,}337\cdot10^{14}}\approx67\,500$ secondi, cioè circa 18,8 ore.
:::

::: esercizio La massa con un errore sulla distanza [medio]
Se la distanza della seconda luna fosse sovrastimata del 2 per cento, di quanto sarebbe sbagliata la massa del pianeta ricavata da quella luna?
>>> soluzione
La massa è proporzionale ad $a^3$, quindi un errore relativo del 2 per cento sulla distanza produce circa il 6 per cento sulla massa, perché $1{,}02^3\approx1{,}061$. Le distanze vanno misurate con una precisione tre volte migliore di quella desiderata per la massa.
:::
