---
id: m03
titolo: La risposta del sottosuolo
sottotitolo: Capitolo di campo nell'avamposto di Nemo, dove due magnetometri, uno al suolo e uno su un satellite, registrano insieme le oscillazioni del campo portato dal vento della stella, per capire che un campo magnetico che cambia crea un campo elettrico con linee chiuse anche senza fili, come le correnti indotte in un corpo conduttore rispondono secondo la legge di Lenz e come questa risposta ha rivelato l'oceano di Europa e permette di guardare dentro un pianeta
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: campi elettrici indotti; legge di Lenz; sondaggi a induzione; forza elettromotrice di moto; legge di Faraday
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Campi elettrici indotti» e «L'induzione nel sistema di Giove»; per la Luna, i lavori di Dyal e Parkin sui magnetometri di Apollo e di Explorer 35 e quello di Hood e colleghi sui dati di Lunar Prospector, pubblicato nel 1999
c-dsk: sqrt(2/(4*pi*1e-7*1e-2*2*pi/1000))/1000
c-dsk2: sqrt(2/(4*pi*1e-7*1e-2*2*pi/10))/1000
---
## Due magnetometri {#magnetometri}

L'avamposto di Nemo è una cupola isolata su un altopiano di basalto, a due giorni di rover da {{colonia}}, lontano da ogni corrente prodotta dalla colonia. Yuki Hasegawa vi ha installato un magnetometro in un pozzetto scavato nella roccia, e un secondo magnetometro gira attorno al pianeta su un piccolo satellite. Matilde Rovelli la accompagna per una settimana. Il pianeta non ha un campo magnetico proprio, e i due strumenti registrano il campo portato dal vento della stella: qualche decina di nanotesla, che cambia continuamente di direzione e di intensità, con oscillazioni da pochi secondi a molte ore. Yuki mostra a Matilde i due tracciati sovrapposti. Si somigliano molto, con una differenza: al suolo le oscillazioni rapide della componente orizzontale sono un poco più ampie. Il pianeta, dice Yuki, risponde.

## Un campo elettrico senza cariche {#indotto}

Per capire la risposta, Yuki torna alla legge di Faraday. In una spira ferma, attraversata da un campo magnetico che cambia, compare una forza elettromotrice. Qualcosa deve spingere le cariche lungo la spira, e la spira è ferma: la spinta viene da un **campo elettrico indotto**, che il campo magnetico variabile produce nello spazio anche senza la spira. La legge si scrive in forma generale

$$\oint\vec E\cdot d\vec s = -\frac{d\Phi_B}{dt}:$$

la circuitazione del campo elettrico lungo qualunque linea chiusa è uguale alla rapidità con cui cambia il flusso magnetico attraverso la linea, con il segno meno. Le linee di questo campo sono chiuse, come quelle di un vortice, e per un campo di questo tipo il potenziale perde significato, perché percorrendo una linea chiusa si torna al punto di partenza con un lavoro diverso da zero. In una regione circolare di raggio $R$ in cui un campo uniforme cambia con rapidità $dB/dt$, il campo elettrico indotto a distanza $r$ dal centro vale $(r/2)\,dB/dt$, e cresce allontanandosi dal centro.

## Le correnti nella roccia {#correnti}

Se nella regione dove il campo cambia c'è un materiale che conduce, il campo elettrico indotto vi spinge correnti, dette correnti parassite o correnti di Foucault. Per la legge di Lenz quelle correnti producono un campo che si oppone alla variazione del campo esterno. Sotto la superficie di {{pianeta}}, quando il campo del vento cambia in fretta, le correnti indotte negli strati conduttori creano un campo di risposta che respinge le variazioni verso l'esterno. Alla superficie si somma al campo esterno nella componente orizzontale e lo riduce in quella verticale. È ciò che vede il magnetometro del pozzetto. Il satellite, in orbita, misura il campo che arriva; il pozzetto misura il campo che arriva più la risposta del pianeta. Dal confronto fra i due Yuki ricava quanto il sottosuolo conduce e a che profondità.

## La profondità che si sceglie {#profondita}

Il segreto del metodo, spiega Yuki, è la frequenza. Un campo che oscilla penetra in un conduttore per una profondità caratteristica, detta profondità di penetrazione,

$$\delta = \sqrt{\frac{2}{\mu_0\sigma\omega}},$$

con $\sigma$ conducibilità e $\omega$ pulsazione dell'oscillazione. Le oscillazioni rapide restano in superficie, quelle lente scendono in profondità. In una roccia con una conducibilità di un centesimo di siemens al metro, un'oscillazione con un periodo di dieci secondi penetra per circa {{dsk2|0}} chilometri, una con un periodo di mille secondi per circa {{dsk|0}}. Analizzando separatamente le oscillazioni di periodi diversi, Yuki ottiene la conducibilità a profondità diverse, come un medico che cambia la lunghezza d'onda di un'ecografia.

## Che cosa c'è sotto Nemo {#nemo}

Dopo mesi di registrazioni, il risultato è sorprendente. Fino a una ventina di chilometri la roccia conduce pochissimo, come ci si aspetta da un basalto freddo e secco. Fra circa 20 e 30 chilometri di profondità c'è uno strato con una conducibilità di qualche siemens al metro, mille volte maggiore, che soltanto un liquido salato può spiegare: acqua ricca di sali, resa liquida dal calore interno del pianeta, intrappolata nella roccia porosa. Più in basso la conducibilità torna a calare, e verso il centro cresce di nuovo, segno di un nucleo metallico. Matilde guarda il grafico in silenzio, poi chiede se l'acqua sotto i suoi piedi possa ospitare la vita. Yuki risponde che l'induzione dice che l'acqua c'è, salata e liquida; per sapere che cosa contiene bisognerà trivellare.

## Le correnti nelle reti {#reti}

Matilde chiede se lo stesso campo indotto possa fare danni. Yuki le racconta che sulla Terra, durante le tempeste magnetiche più forti, il campo al suolo cambia di centinaia di nanotesla in pochi minuti, e il campo elettrico indotto nel terreno raggiunge qualche volt per chilometro. Una linea elettrica lunga centinaia di chilometri, collegata a terra alle due estremità, chiude un circuito enorme, e in essa scorrono correnti quasi continue che saturano i trasformatori. Su {{pianeta}}, senza un campo magnetico proprio e senza una magnetosfera che smorzi le variazioni, il campo del vento arriva diretto al suolo, e la colonia ha costruito la sua rete corta e collegata a terra in un solo punto, perché nessun circuito lungo possa raccogliere quelle correnti.

## L'oceano di Europa {#europa}

La stessa domanda se la posero, sulla Terra, gli scienziati della sonda Galileo, in orbita attorno a Giove dal 1995. Il campo di Giove ha l'asse inclinato di circa 10 gradi rispetto all'asse di rotazione, e il campo che investe Europa cambia direzione con un periodo di circa 11 ore, il tempo che Giove impiega a ruotare rispetto alla luna. Fra il 1996 e il 2000 il magnetometro di Galileo, in diversi sorvoli, misurò vicino a Europa un campo che cambiava verso seguendo il campo di Giove, come quello di un dipolo indotto che si oppone alla variazione. Il sorvolo del gennaio 2000 fu programmato in modo che il campo gioviano avesse verso opposto a quello dei sorvoli precedenti, e il campo di Europa si invertì come previsto. Il ghiaccio conduce troppo poco: la spiegazione più naturale è uno strato di acqua salata, spesso almeno qualche chilometro, sotto la crosta. Misure simili indicano oceani anche dentro Callisto e Ganimede, e la sonda Europa Clipper, attesa nel sistema di Giove nel 2030, ripeterà la misura con molti sorvoli a più frequenze, proprio come fa Yuki con le oscillazioni del vento.

::: figura libro-europa
{"w":760,"h":290,"items":[{"t":"circle","p":[380,150,92],"c":"muted"},{"t":"circle","p":[380,150,80],"c":"force2"},{"t":"circle","p":[380,150,64],"c":"body"},{"t":"text","p":[380,180],"s":"interno roccioso","c":"ax","size":10},{"t":"text","p":[480,58],"s":"ghiaccio","c":"ax","size":10,"a":"start"},{"t":"text","p":[484,90],"s":"oceano salato","c":"force2","size":10,"a":"start"},{"t":"arrow","p":[40,60,170,60],"c":"force","w":2,"head":8},{"t":"arrow","p":[40,105,170,105],"c":"force","w":2,"head":8},{"t":"arrow","p":[40,195,170,195],"c":"force","w":2,"head":8},{"t":"arrow","p":[40,240,170,240],"c":"force","w":2,"head":8},{"t":"text","p":[40,40],"s":"componente variabile del campo di Giove","c":"force","size":10,"a":"start"},{"t":"poly","pts":[[369.2,242.6],[371.3,243.3],[373.4,243.8],[375.6,244.2],[377.8,244.4],[380.0,244.5],[382.2,244.4],[384.4,244.2],[386.6,243.8],[388.7,243.3],[390.8,242.6]],"c":"accent","w":1.4,"dash":true},{"t":"poly","pts":[[369.2,57.4],[371.3,56.7],[373.4,56.2],[375.6,55.8],[377.8,55.6],[380.0,55.5],[382.2,55.6],[384.4,55.8],[386.6,56.2],[388.7,56.7],[390.8,57.4]],"c":"accent","w":1.4,"dash":true},{"t":"poly","pts":[[332.5,230.2],[333.1,233.5],[333.9,236.7],[334.8,239.9],[336.0,243.0],[337.2,246.1],[338.7,249.0],[340.2,251.8],[341.9,254.6],[343.8,257.1],[345.8,259.6],[347.9,261.9],[350.1,264.1],[352.5,266.1],[354.9,267.9],[357.5,269.6],[360.1,271.1],[362.8,272.4],[365.6,273.5],[368.4,274.4],[371.3,275.1],[374.2,275.6],[377.1,275.9],[380.0,276.0],[382.9,275.9],[385.8,275.6],[388.7,275.1],[391.6,274.4],[394.4,273.5],[397.2,272.4],[399.9,271.1],[402.5,269.6],[405.1,267.9],[407.5,266.1],[409.9,264.1],[412.1,261.9],[414.2,259.6],[416.2,257.1],[418.1,254.6],[419.8,251.8],[421.3,249.0],[422.8,246.1],[424.0,243.0],[425.2,239.9],[426.1,236.7],[426.9,233.5],[427.5,230.2]],"c":"accent","w":1.4,"dash":true},{"t":"poly","pts":[[332.5,69.8],[333.1,66.5],[333.9,63.3],[334.8,60.1],[336.0,57.0],[337.2,53.9],[338.7,51.0],[340.2,48.2],[341.9,45.4],[343.8,42.9],[345.8,40.4],[347.9,38.1],[350.1,35.9],[352.5,33.9],[354.9,32.1],[357.5,30.4],[360.1,28.9],[362.8,27.6],[365.6,26.5],[368.4,25.6],[371.3,24.9],[374.2,24.4],[377.1,24.1],[380.0,24.0],[382.9,24.1],[385.8,24.4],[388.7,24.9],[391.6,25.6],[394.4,26.5],[397.2,27.6],[399.9,28.9],[402.5,30.4],[405.1,32.1],[407.5,33.9],[409.9,35.9],[412.1,38.1],[414.2,40.4],[416.2,42.9],[418.1,45.4],[419.8,48.2],[421.3,51.0],[422.8,53.9],[424.0,57.0],[425.2,60.1],[426.1,63.3],[426.9,66.5],[427.5,69.8]],"c":"accent","w":1.4,"dash":true},{"t":"arrow","p":[420,150,340,150],"c":"accent","w":2.4,"head":9},{"t":"text","p":[570,260],"s":"campo indotto, verso opposto","c":"accent","size":10,"a":"start"}]}
---
Induzione in un oceano salato. Il campo di Giove che investe Europa ha una componente che cambia verso ogni mezzo periodo di rotazione del pianeta; le correnti indotte nello strato conduttore producono un campo di risposta che si oppone alla variazione, secondo la legge di Lenz. Il campo misurato vicino alla luna è la somma dei due.
:::

## La Luna e il suo nucleo {#luna}

Il metodo dei due magnetometri, uno che misura il campo esterno e uno che misura il campo al suolo, fu usato per la prima volta sulla Luna. Il satellite Explorer 35, in orbita lunare dal luglio 1967, misurava il campo del vento solare; il magnetometro lasciato dagli astronauti di Apollo 12, nel novembre 1969, misurava il campo sulla superficie. Dal confronto risultò una conducibilità che cresce con la profondità, dalla roccia quasi isolante della superficie a valori molto maggiori a centinaia di chilometri, dove la roccia è più calda. Nel 1998 la sonda Lunar Prospector misurò il campo indotto mentre la Luna attraversava la coda della magnetosfera terrestre, dove il campo esterno cambia in modo netto: l'analisi, pubblicata nel 1999, indicò un nucleo metallico con un raggio di circa 340 chilometri, con un'incertezza di un centinaio.

## Il circuito di Io {#io}

Yuki racconta a Matilde il caso più spettacolare di induzione nel Sistema solare. Io, la luna vulcanica di Giove, percorre la sua orbita dove il campo di Giove vale circa 2 microtesla. Il plasma della magnetosfera ruota con Giove, una volta ogni dieci ore, e supera Io a circa 57 chilometri al secondo. Rispetto al plasma, Io è un conduttore largo 3640 chilometri che attraversa le linee di campo, e fra i suoi due lati compare una forza elettromotrice di moto $B\ell v$ di circa 400 mila volt. Le linee del campo, che conducono bene lungo la loro direzione, chiudono il circuito attraverso l'alta atmosfera di Giove: scorrono correnti stimate in milioni di ampere, che accendono sopra i poli di Giove una macchia aurorale che segue Io lungo la sua orbita.

## Riassunto {#riassunto}

Un campo magnetico che cambia produce un campo elettrico indotto, anche senza conduttori, con linee chiuse e circuitazione uguale a $-d\Phi_B/dt$; un campo così non ammette un potenziale. In un materiale conduttore il campo indotto spinge correnti parassite, che per la legge di Lenz producono un campo opposto alla variazione. Le oscillazioni di periodo diverso penetrano a profondità $\delta = \sqrt{2/(\mu_0\sigma\omega)}$ diverse, e confrontando il campo esterno con quello al suolo si ricava la conducibilità del sottosuolo a varie profondità. Così Galileo ha rivelato l'oceano di Europa, i magnetometri di Apollo e di Explorer 35 la conducibilità della Luna e Lunar Prospector il suo nucleo; così Yuki ha trovato acqua salata sotto Nemo. Io, attraversando il campo di Giove, genera circa 400 kV.

## Domande di controllo {#controllo}

::: esercizio Il campo indotto [base]
In una regione circolare il campo magnetico uniforme cresce di 0,50 T/s. Quanto vale il campo elettrico indotto a 10 cm dal centro?
>>> soluzione
$E = (r/2)\,dB/dt = 0{,}050\times0{,}50 = 0{,}025$ V/m.
:::

::: esercizio La profondità di penetrazione [medio]
In un'acqua salata con conducibilità di 3,0 S/m, quanto penetra un'oscillazione con periodo di 100 s? E una con periodo di 11 ore, come quella del campo di Giove su Europa?
>>> soluzione
Con $T = 100$ s si ha $\omega \approx 0{,}0628$ rad/s e $\delta = \sqrt{2/(4\pi\times10^{-7}\times3{,}0\times0{,}0628)} \approx 2{,}9$ km. Con 11 ore, circa 39 600 s, $\omega \approx 1{,}59\times10^{-4}$ rad/s e $\delta \approx 58$ km.
:::

::: esercizio La forza elettromotrice di Io [avanzato]
Verifica il valore di circa 400 kV per Io, con un campo di 2,0 µT, una velocità relativa di 57 km/s e un diametro di 3640 km. Quale corrente scorrerebbe con una resistenza totale del circuito di 0,1 Ω?
>>> soluzione
$\mathcal E = B\ell v = 2{,}0\times10^{-6}\times3{,}64\times10^{6}\times5{,}7\times10^{4} \approx 4{,}1\times10^{5}$ V. Con 0,1 Ω la corrente sarebbe di circa $4\times10^{6}$ A, milioni di ampere, come stimato.
:::
