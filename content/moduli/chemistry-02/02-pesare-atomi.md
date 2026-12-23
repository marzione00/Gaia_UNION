---
id: m02
titolo: Pesare gli atomi uno per uno
sottotitolo: L'unità di massa atomica, il principio dello spettrometro di massa, le abbondanze isotopiche e la massa atomica media di un elemento
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:osservatorio
concetti: unità di massa atomica; spettrometria di massa; abbondanza isotopica; massa atomica media; isotopi; ioni
fonti: T. Prohaska e altri, Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; J. Meija e altri, Isotopic compositions of the elements 2013 (IUPAC Technical Report), Pure and Applied Chemistry 88 (2016) 293-306; M. Wang e altri, The AME 2020 atomic mass evaluation, Chinese Physics C 45 (2021) 030003; Libro della galassia, capitolo «Atomi, isotopi e massa media», paragrafi «Lo spettrometro di massa» e «La massa atomica media»
c-m24: 24*1.66054e-27
c-v: 3000
c-b: 0.5
c-r24: sqrt(2*m24*v/1.602176634e-19)/b*100
c-r26: r24*sqrt(26/24)
c-dr: (r26-r24)*10
c-amg: 0.7899*23.985042+0.1000*24.985837+0.1101*25.982593
c-acl: 0.7576*34.968853+0.2424*36.965903
c-ab: 0.199*10.012937+0.801*11.009305
c-ane: 0.9048*19.992440+0.0027*20.993847+0.0925*21.991385
---
## Il problema della bilancia {#bilancia}

Un atomo di silicio ha una massa di circa $4{,}7\cdot10^{-26}$ chilogrammi. Nessuna bilancia può pesarlo direttamente, e anche se potesse, i chimici avrebbero bisogno di qualcosa di diverso: confrontare fra loro le masse degli atomi dei vari elementi, per capire in quali proporzioni si combinano. Per due secoli le masse atomiche sono state ricavate in modo indiretto, dalle proporzioni in massa dei composti. Oggi si misurano atomo per atomo con lo spettrometro di massa, lo strumento che Ingrid Solheim usa nel laboratorio di {{colonia}}.

## L'unità di massa atomica {#unita}

Per le masse degli atomi si usa un'unità comoda, l'unità di massa atomica, simbolo $u$, definita come un dodicesimo della massa di un atomo neutro di carbonio 12 nel suo stato fondamentale:

$$1\,u = \frac{m(^{12}\mathrm{C})}{12} \approx 1{,}66054\cdot10^{-27}\un{kg} .$$

Con questa definizione il carbonio 12 ha per costruzione una massa di esattamente 12 unità, e gli altri nuclidi hanno masse vicine al loro numero di massa, senza coincidere con esso. Il neon 20 ha una massa di 19,99244 unità, il magnesio 24 di 23,98504, il cloro 35 di 34,96885. Le piccole differenze hanno due origini. La prima è che protoni e neutroni hanno masse leggermente superiori a un'unità. La seconda, più interessante, è che un nucleo pesa un po' meno della somma dei suoi nucleoni separati: una parte della massa corrisponde all'energia che li tiene insieme. Il capitolo di approfondimento di questo pianeta spiega come calcolarla.

## Dalle masse dei composti alle masse degli atomi {#storia}

All'inizio dell'Ottocento John Dalton propose di attribuire a ogni elemento un peso relativo dei suoi atomi, prendendo come unità l'idrogeno, l'atomo più leggero. I pesi si ricavavano dalle proporzioni in massa dei composti, a patto di conoscerne la formula, e qui stava la difficoltà: Dalton supponeva che l'acqua avesse un atomo di idrogeno per uno di ossigeno, e ne ricavava per l'ossigeno un peso di circa 7, poi corretto in 8, invece di 16. Nei decenni successivi Jöns Jacob Berzelius e poi Jean Servais Stas misurarono i pesi atomici con analisi sempre più accurate, e i chimici adottarono come riferimento l'ossigeno, a cui attribuivano il valore 16.

La scoperta degli isotopi complicò le cose. I fisici, che con lo spettrometro di massa misuravano i singoli isotopi, presero come riferimento l'ossigeno 16; i chimici continuarono a usare l'ossigeno naturale, che contiene anche piccole quantità di ossigeno 17 e 18. Le due scale differivano di circa tre parti su diecimila, abbastanza da creare confusione nelle tabelle. Nel 1960 e nel 1961 le unioni internazionali dei fisici e dei chimici adottarono una scala comune, basata sul carbonio 12, che è quella in uso ancora oggi.

## Come funziona uno spettrometro di massa {#spettrometro}

Uno spettrometro di massa trasforma una differenza di massa in una differenza di posizione. Il principio, nella forma più semplice, richiede tre stadi.

Nel primo stadio il campione viene vaporizzato e i suoi atomi vengono ionizzati, di solito bombardandoli con elettroni che strappano loro un elettrone. Si ottengono ioni positivi con carica $+e$. Nel secondo stadio gli ioni vengono accelerati da una differenza di potenziale $V$: ciascuno acquista un'energia cinetica uguale a $eV$, la stessa per tutti, e quindi una velocità che dipende dalla massa,

$$\tfrac{1}{2} m v^2 = eV \quad\Rightarrow\quad v = \sqrt{\frac{2eV}{m}} .$$

Nel terzo stadio gli ioni entrano in un campo magnetico $B$ perpendicolare alla loro velocità. La forza magnetica li costringe su una traiettoria circolare di raggio $r = mv/(eB)$. Sostituendo la velocità si ottiene

$$r = \frac{1}{B}\sqrt{\frac{2mV}{e}} .$$

Il raggio cresce con la radice quadrata della massa. Ioni di masse diverse percorrono archi diversi e arrivano in punti diversi di un rivelatore. Con una tensione di {{v|0}} volt e un campo di {{b|1}} tesla, uno ione di magnesio 24 percorre un arco di raggio {{r24|2}} centimetri, uno di magnesio 26 di {{r26|2}} centimetri: due fasci separati di circa {{dr|1}} millimetri, che un rivelatore distingue senza difficoltà. L'intensità di ciascun fascio, cioè il numero di ioni che arrivano al secondo, è proporzionale all'abbondanza dell'isotopo nel campione.

Gli strumenti moderni usano anche altri metodi di separazione, come il tempo di volo, in cui gli ioni più leggeri arrivano prima al rivelatore, o i campi elettrici oscillanti, in cui soltanto ioni di una certa massa attraversano il filtro. Il risultato è sempre uno spettro di massa: un grafico dell'intensità in funzione del rapporto fra massa e carica.

::: figura libro-spettrometro
{"w":640,"h":295,"items":[{"t":"rect","p":[30,100,90,60],"c":"muted","r":4,"s":"ionizzazione"},{"t":"line","p":[140,95,140,165],"c":"force4","w":2.4},{"t":"line","p":[160,95,160,165],"c":"force2","w":2.4},{"t":"text","p":[150,85],"s":"accelerazione","c":"ax","size":11},{"t":"arrow","p":[120,130,260,130],"c":"force","w":2,"head":8},{"t":"poly","pts":[[260,60],[500,60],[500,250],[260,250]],"c":"muted","w":1.2,"close":true,"dash":true},{"t":"text","p":[380,50],"s":"campo magnetico","c":"muted","size":12},{"t":"poly","pts":[[260.0,130.0],[261.9,130.0],[263.8,130.1],[265.8,130.2],[267.7,130.3],[269.6,130.4],[271.5,130.6],[273.4,130.8],[275.3,131.1],[277.2,131.4],[279.1,131.7],[281.0,132.0],[282.9,132.4],[284.7,132.8],[286.6,133.3],[288.5,133.7],[290.3,134.3],[292.2,134.8],[294.0,135.4],[295.8,136.0],[297.6,136.6],[299.4,137.3],[301.2,138.0],[303.0,138.7],[304.7,139.5],[306.5,140.3],[308.2,141.1],[309.9,142.0],[311.6,142.9],[313.3,143.8],[315.0,144.7],[316.7,145.7],[318.3,146.7],[319.9,147.7],[321.5,148.8],[323.1,149.9],[324.7,151.0],[326.2,152.2],[327.7,153.3],[329.2,154.5],[330.7,155.7],[332.2,157.0],[333.6,158.3],[335.0,159.6],[336.4,160.9],[337.8,162.2],[339.1,163.6],[340.4,165.0],[341.7,166.4],[343.0,167.8],[344.3,169.3],[345.5,170.8],[346.7,172.3],[347.8,173.8],[349.0,175.3],[350.1,176.9],[351.2,178.5],[352.3,180.1],[353.3,181.7],[354.3,183.3],[355.3,185.0],[356.2,186.7],[357.1,188.4],[358.0,190.1],[358.9,191.8],[359.7,193.5],[360.5,195.3],[361.3,197.0],[362.0,198.8],[362.7,200.6],[363.4,202.4],[364.0,204.2],[364.6,206.0],[365.2,207.8],[365.7,209.7],[366.3,211.5],[366.7,213.4],[367.2,215.3],[367.6,217.1],[368.0,219.0],[368.3,220.9],[368.6,222.8],[368.9,224.7],[369.2,226.6],[369.4,228.5]],"c":"force4","w":2},{"t":"text","p":[365.4,248],"s":"leggeri","c":"force4","size":11,"a":"end"},{"t":"poly","pts":[[260.0,130.0],[262.4,130.0],[264.9,130.1],[267.3,130.2],[269.8,130.3],[272.2,130.5],[274.6,130.8],[277.1,131.0],[279.5,131.4],[281.9,131.7],[284.3,132.1],[286.7,132.6],[289.1,133.1],[291.5,133.6],[293.9,134.2],[296.2,134.8],[298.6,135.4],[300.9,136.1],[303.3,136.9],[305.6,137.6],[307.9,138.4],[310.2,139.3],[312.4,140.2],[314.7,141.1],[316.9,142.1],[319.2,143.1],[321.4,144.2],[323.6,145.3],[325.7,146.4],[327.9,147.6],[330.0,148.8],[332.1,150.0],[334.2,151.3],[336.2,152.6],[338.3,153.9],[340.3,155.3],[342.3,156.7],[344.3,158.2],[346.2,159.7],[348.1,161.2],[350.0,162.8],[351.8,164.3],[353.7,166.0],[355.5,167.6],[357.3,169.3],[359.0,171.0],[360.7,172.7],[362.4,174.5],[364.0,176.3],[365.7,178.2],[367.2,180.0],[368.8,181.9],[370.3,183.8],[371.8,185.7],[373.3,187.7],[374.7,189.7],[376.1,191.7],[377.4,193.8],[378.7,195.8],[380.0,197.9],[381.2,200.0],[382.4,202.1],[383.6,204.3],[384.7,206.4],[385.8,208.6],[386.9,210.8],[387.9,213.1],[388.9,215.3],[389.8,217.6],[390.7,219.8],[391.6,222.1],[392.4,224.4],[393.1,226.7],[393.9,229.1]],"c":"force","w":2},{"t":"text","p":[393.9,264],"s":"intermedi","c":"force","size":11},{"t":"poly","pts":[[260.0,130.0],[263.0,130.0],[265.9,130.1],[268.9,130.2],[271.9,130.4],[274.8,130.6],[277.8,130.9],[280.7,131.3],[283.7,131.7],[286.6,132.1],[289.5,132.6],[292.4,133.1],[295.3,133.7],[298.2,134.4],[301.1,135.0],[304.0,135.8],[306.9,136.6],[309.7,137.4],[312.5,138.3],[315.3,139.3],[318.1,140.3],[320.9,141.3],[323.7,142.4],[326.4,143.5],[329.1,144.7],[331.8,145.9],[334.5,147.2],[337.2,148.5],[339.8,149.9],[342.4,151.3],[345.0,152.8],[347.6,154.3],[350.1,155.8],[352.6,157.4],[355.1,159.1],[357.5,160.7],[359.9,162.5],[362.3,164.2],[364.7,166.0],[367.0,167.9],[369.3,169.8],[371.5,171.7],[373.8,173.7],[375.9,175.7],[378.1,177.7],[380.2,179.8],[382.3,181.9],[384.3,184.1],[386.3,186.2],[388.3,188.5],[390.2,190.7],[392.1,193.0],[394.0,195.3],[395.8,197.7],[397.5,200.1],[399.3,202.5],[400.9,204.9],[402.6,207.4],[404.2,209.9],[405.7,212.4],[407.2,215.0],[408.7,217.6],[410.1,220.2],[411.5,222.8],[412.8,225.5],[414.1,228.2]],"c":"force3","w":2},{"t":"text","p":[418.1,280],"s":"pesanti","c":"force3","size":11,"a":"start"},{"t":"line","p":[250,230,580,230],"c":"ax","w":3},{"t":"text","p":[560,220],"s":"rivelatore","c":"ax","size":12,"a":"end"}]}
---
Schema di uno spettrometro di massa a settore magnetico. Gli ioni, prodotti e accelerati a sinistra, entrano nel campo magnetico e descrivono archi di cerchio di raggio crescente con la massa; il rivelatore li conta separatamente.
:::

## Leggere uno spettro reale {#lettura}

Uno spettro reale contiene più righe di quante ne preveda la lista degli isotopi, e Ingrid insegna a Matteo a riconoscerle prima di fidarsi dei numeri. Alcuni atomi perdono due elettroni invece di uno: uno ione doppiamente carico si comporta nello strumento come uno ione di massa dimezzata, e l'argon 40 doppiamente ionizzato compare vicino alla massa 20, sopra il neon 20. Altre righe appartengono a molecole ionizzate, come quelle dell'acqua residua nello strumento, che compaiono alle masse 17, 18 e 19 e possono sovrapporsi agli isotopi di interesse.

Per separare due righe vicine serve un potere risolutivo adeguato, cioè un rapporto abbastanza grande fra la massa e la più piccola differenza di massa che lo strumento distingue. L'argon 40 doppiamente carico cade a 19,981 e il neon 20 a 19,992: per separarli serve un potere risolutivo di quasi duemila. Uno strumento meno risolutivo li vede come un'unica riga, e chi non lo sa attribuisce al neon segnale che appartiene all'argon. Nel laboratorio di {{colonia}} il problema si affronta in due modi: con uno spettrometro più risolutivo, oppure separando chimicamente i gas nobili prima dell'analisi, sfruttando il fatto che l'argon si condensa su una superficie fredda a temperature alle quali il neon resta gassoso.

## Le abbondanze isotopiche {#abbondanze}

Lo spettro del magnesio mostra tre righe, alle masse 24, 25 e 26. Le loro intensità relative danno le abbondanze isotopiche, cioè le frazioni degli atomi di magnesio che appartengono a ciascun isotopo. Per il magnesio dei materiali terrestri la commissione internazionale che se ne occupa, nell'ambito della IUPAC, indica il 78,99% di magnesio 24, il 10,00% di magnesio 25 e l'11,01% di magnesio 26. Le abbondanze si riferiscono al numero di atomi. La frazione in massa di ciascun isotopo è diversa: il magnesio 24, il più leggero, rappresenta il 78,99% degli atomi e circa il 77,95% della massa, perché ogni suo atomo pesa meno della media. Confondere le due frazioni produce errori piccoli per gli elementi pesanti e sensibili per quelli leggeri, come l'idrogeno, dove il deuterio pesa il doppio del prozio.

| Isotopo | Massa (u) | Abbondanza |
|---|---:|---:|
| $^{24}\mathrm{Mg}$ | 23,98504 | 78,99% |
| $^{25}\mathrm{Mg}$ | 24,98584 | 10,00% |
| $^{26}\mathrm{Mg}$ | 25,98259 | 11,01% |

Alcuni elementi hanno un solo isotopo stabile: il fluoro, il sodio, l'alluminio, il fosforo, l'oro. Altri ne hanno molti: lo stagno ne ha dieci. Le abbondanze sono quasi le stesse in tutti i campioni di un sistema planetario, ma piccole variazioni esistono, e per alcuni elementi sono abbastanza grandi da incidere sulla terza o quarta cifra della massa media.

## La massa atomica media {#media}

Un campione di magnesio contiene i tre isotopi mescolati. La massa media di un suo atomo è la media delle masse dei tre isotopi pesata con le loro abbondanze:

$$\bar m = \sum_i x_i\, m_i = 0{,}7899 \times 23{,}98504 + 0{,}1000 \times 24{,}98584 + 0{,}1101 \times 25{,}98259 \approx {{amg|3}}\, u .$$

È il numero che compare nella tavola periodica sotto il simbolo del magnesio, e che i chimici chiamano peso atomico o massa atomica relativa. Per il cloro, con il 75,76% di cloro 35 e il 24,24% di cloro 37, la media è {{acl|2}}; per il boro, con il 19,9% di boro 10 e l'80,1% di boro 11, è {{ab|2}}. Per il neon dell'atmosfera terrestre, con tre isotopi, risulta {{ane|2}}.

Nessun atomo di cloro ha una massa di {{acl|2}} unità. Il valore è una media, utile perché in qualunque quantità di cloro che si possa pesare ci sono miliardi di miliardi di atomi, e le proporzioni fra gli isotopi sono sempre quelle. Quando un chimico pesa 35,45 grammi di cloro sa di avere un numero ben preciso di atomi, anche se nessuno di essi ha la massa media.

Dal 2009 la IUPAC indica per alcuni elementi, come l'idrogeno, il boro, il carbonio e il cloro, un intervallo invece di un valore singolo: per il boro da 10,806 a 10,821. L'intervallo riflette le variazioni naturali delle abbondanze fra materiali di origine diversa sulla Terra. Su {{pianeta}}, dove il regolito ha accumulato per milioni di anni gli isotopi del vento stellare, le masse medie di alcuni elementi leggeri possono uscire dagli intervalli terrestri, e il laboratorio di {{colonia}} le misura invece di copiarle da una tabella.

## Domande di controllo {#controllo}

::: esercizio Il raggio del cloro [medio]
Nello spettrometro descritto, con le stesse tensione e campo magnetico, quale raggio percorrono gli ioni di cloro 35 e cloro 37?
>>> soluzione
Il raggio cresce con la radice della massa: $r_{35} = {{r24|2}} \times \sqrt{35/24} \approx 9{,}3$ centimetri e $r_{37} \approx 9{,}6$ centimetri. Raddoppiare la massa non raddoppia il raggio, perché la dipendenza è dalla radice quadrata.
:::

::: esercizio Una media che nessuno possiede [base]
Perché la massa atomica media del cloro non è un numero vicino a un intero, mentre quella del fluoro sì?
>>> soluzione
Il fluoro ha un solo isotopo stabile, di massa 18,998, vicina a 19. Il cloro ha due isotopi abbondanti, con masse vicine a 35 e a 37, e la media pesata cade fra i due, lontano da un intero.
:::
