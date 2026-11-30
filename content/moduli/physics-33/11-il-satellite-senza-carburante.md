---
id: m11
titolo: Il satellite senza carburante
sottotitolo: Dialogo nella stazione di Elmo, durante un passaggio del piccolo satellite del borgo sopra l'antenna, fra uno studente e l'ingegnera che lo guida, che scoprono insieme come tre bobine di filo bastano a far ruotare un satellite nel campo del pianeta, perché quelle bobine non possono farlo girare attorno alla direzione del campo e a che cosa servono allora le ruote di reazione
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:stazione
concetti: orientamento magnetico dei satelliti; momento magnetico e momento torcente; campo di dipolo; solenoidi e toroidi
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafi «Spire e dipoli magnetici» e «Bobine che orientano i satelliti»; il dialogo è di fantasia
c-bo: 34*(R/(R+500))^3
---
## La scena {#scena}

La stazione di Elmo sta su un altopiano a nord di {{colonia}}, e sul suo tetto ruota l'antenna che parla con i satelliti del borgo. Ngozi Okeke vi passa le notti in cui uno di essi passa sopra la stazione, e stanotte Edoardo Caprioli le tiene compagnia davanti agli schermi. Il satellite, grande come una scatola da scarpe allungata e pesante quattro chilogrammi, deve ruotare per puntare la sua telecamera verso un cratere. Edoardo si aspetta di sentir parlare di razzi e di getti di gas, e invece Ngozi digita sul terminale tre numeri: tre correnti, in milliampere.

## Il dialogo {#dialogo}

**Edoardo.** Tre correnti? Il satellite non ha motori?

**Ngozi.** Ha tre bobine. Sono tre sbarrette di materiale magnetico, lunghe come una matita, avvolte da centinaia di spire di filo, disposte lungo tre assi perpendicolari. Quando passa corrente in una bobina, il satellite diventa una piccola calamita, con un momento magnetico lungo quella bobina.

**Edoardo.** E il campo del pianeta lo fa ruotare, come una bussola.

**Ngozi.** Proprio così. Su un dipolo di momento $\vec\mu$ in un campo $\vec B$ agisce il momento torcente $\vec\mu\times\vec B$, che tende ad allineare il dipolo con il campo. Scegliendo le tre correnti, il computer sceglie la direzione del momento magnetico, e quindi quella del momento torcente.

**Edoardo.** Quanto è forte il campo lassù?

**Ngozi.** Il satellite vola a 500 chilometri di quota. Il campo di dipolo cala con il cubo della distanza dal centro, e sopra l'equatore magnetico, dove al suolo vale 34 microtesla, a quella quota vale circa {{bo|0}} microtesla. Sopra i poli il doppio.

**Edoardo.** E le bobine quanto momento danno?

**Ngozi.** Al massimo circa 0,2 ampere per metro quadrato ciascuna. Il momento torcente vale quindi qualche milionesimo di newton per metro. È il peso di un granello di sabbia appoggiato all'estremità di un righello.

**Edoardo.** Così poco? E basta?

**Ngozi.** Basta, perché lassù non c'è attrito. Il satellite ha un momento d'inerzia di qualche centesimo di chilogrammo per metro quadrato. Con cinque milionesimi di newton per metro accelera di poco più di un decimillesimo di radiante al secondo quadrato, e accelerando per metà del tempo e frenando per l'altra metà ruota di novanta gradi in meno di quattro minuti. Per puntare la telecamera ne abbiamo dieci.

**Edoardo.** E non consuma niente?

**Ngozi.** Consuma un po' di energia elettrica, qualche decimo di watt, che i pannelli producono. Carburante, nessuno. Per questo quasi tutti i piccoli satelliti in orbita bassa hanno bobine magnetiche. Anche il telescopio spaziale Hubble, che è grande come un autobus, usa barre magnetiche appoggiandosi al campo terrestre.

**Edoardo.** Allora posso far girare il satellite come voglio.

**Ngozi.** Quasi. Il momento torcente è un prodotto vettoriale, ed è sempre perpendicolare al campo. Qualunque corrente tu scelga, il satellite non riceve nessuna spinta a ruotare attorno alla direzione del campo.

**Edoardo.** Quindi c'è un asse che le bobine non controllano.

**Ngozi.** In ogni istante, sì: l'asse lungo il campo locale. Ma il campo cambia direzione mentre il satellite percorre l'orbita, perché le linee del dipolo sono inclinate in modo diverso a latitudini diverse. In mezza orbita l'asse proibito si sposta, e alla fine si riesce a ottenere qualunque rotazione. Richiede tempo.

**Edoardo.** E se serve una rotazione rapida, attorno a qualunque asse?

**Ngozi.** Allora entrano le ruote di reazione, tre volani mossi da motori elettrici. Se il computer fa girare un volano in un verso, il satellite ruota nel verso opposto, perché il momento angolare totale resta lo stesso. Le ruote sono rapide e precise.

**Edoardo.** Allora le bobine non servono più.

**Ngozi.** Servono ancora. Il satellite subisce piccoli disturbi, la pressione della luce della stella, il residuo d'aria, la gravità che tira di più sulla parte più vicina. Le ruote li compensano girando sempre più in fretta, e prima o poi arriverebbero al limite di velocità. Le bobine, con il campo del pianeta, applicano un momento torcente esterno che permette di rallentare le ruote senza far ruotare il satellite. Scaricano il momento angolare accumulato.

**Edoardo.** Come svuotare un secchio che si riempie.

**Ngozi.** Bella immagine. C'è un altro momento in cui le bobine sono preziose: subito dopo il lancio, quando il satellite si stacca dal razzo e rotola su se stesso. Il computer misura con il magnetometro come cambia il campo visto dal satellite, e dà alle bobine correnti che si oppongono alla rotazione. In qualche ora il satellite si ferma.

**Edoardo.** E come fa il computer a sapere da che parte è girato il satellite?

**Ngozi.** In parte con lo stesso campo. Il magnetometro di bordo misura le tre componenti del campo, e il computer le confronta con il campo che il modello di dipolo prevede in quel punto dell'orbita. La differenza dice come è orientato il satellite rispetto al campo. Per l'angolo attorno al campo, che il magnetometro non vede, usa un sensore che trova la direzione della stella.

**Edoardo.** E durante le tempeste, quando il campo cambia?

**Ngozi.** Allora le misure peggiorano, perché il campo vero si allontana dal modello di qualche centinaio di nanotesla. A 500 chilometri, su 27 microtesla, è un errore di meno di un grado, e per la telecamera è ancora accettabile.

**Edoardo.** Il satellite è in vista. Mandi le correnti?

**Ngozi.** Le mando. Guarda la telecamera girare.

## Che cosa resta {#bilancio}

Una bobina percorsa da corrente ha un momento magnetico $\mu = NIA$, e in un campo subisce il momento torcente $\vec\mu\times\vec B$. Tre bobine perpendicolari permettono di scegliere la direzione del momento magnetico di un satellite e di farlo ruotare nel campo del pianeta senza carburante. Il momento torcente, di qualche milionesimo di newton per metro, basta in assenza di attrito a ruotare un piccolo satellite in pochi minuti. È sempre perpendicolare al campo locale, e la rotazione attorno al campo si ottiene soltanto aspettando che il campo cambi direzione lungo l'orbita. Le ruote di reazione danno rotazioni rapide, e le bobine ne scaricano il momento angolare accumulato.

## Domande di controllo {#controllo}

::: esercizio Il campo a 500 km [base]
Quanto vale il campo di dipolo sopra l'equatore magnetico a 500 km di quota, se al suolo vale 34 µT e il raggio del pianeta è di 6244 km?
>>> soluzione
$B = 34\times(6244/6744)^3 \approx 34\times0{,}794 \approx 27$ µT.
:::

::: esercizio La rotazione di novanta gradi [medio]
Con un momento torcente di $5{,}4\times10^{-6}$ N·m e un momento d'inerzia di 0,042 kg·m², quanto tempo serve per ruotare di 90°, accelerando per metà dell'angolo e frenando per l'altra metà?
>>> soluzione
L'accelerazione angolare vale $\alpha = \tau/I \approx 1{,}29\times10^{-4}$ rad/s². Per metà angolo, $\pi/4$, serve $t = \sqrt{2\times0{,}785/1{,}29\times10^{-4}} \approx 110$ s, e il tempo totale è il doppio, circa 220 s.
:::

::: esercizio Fermare il rotolamento [avanzato]
Dopo il distacco il satellite ruota a 5° al secondo attorno all'asse con momento d'inerzia 0,042 kg·m². Quanto tempo servirebbe a fermarlo con un momento torcente costante di $5{,}4\times10^{-6}$ N·m sempre opposto alla rotazione? Perché in pratica serve di più?
>>> soluzione
Il momento angolare vale $0{,}042\times0{,}0873 \approx 3{,}7\times10^{-3}$ kg·m²/s, e il tempo $3{,}7\times10^{-3}/5{,}4\times10^{-6} \approx 680$ s, circa 11 minuti. In pratica il momento torcente utile è minore, perché è sempre perpendicolare al campo e soltanto una parte si oppone alla rotazione: servono ore.
:::
