---
id: m10
titolo: Il magnetometro sul braccio
sottotitolo: Strumento recuperato dalla sonda caduta, un magnetometro a saturazione montato in cima a un braccio di quattro metri, per capire come un nucleo di materiale magneticamente dolce, portato avanti e indietro lungo il suo ciclo di isteresi, misura campi di un nanotesla e perché sulle sonde il sensore sta sempre lontano dal corpo del veicolo
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: ferromagnetismo e domini; isteresi e temperatura di Curie; magnetismo fossile dei pianeti
fonti: Libro della galassia, capitolo «Equazioni di Maxwell e magnetismo della materia», paragrafi «Ferromagnetismo, domini e isteresi» e «Il magnetismo fossile di Marte e della Luna»; per la storia dello strumento, la sintesi pubblicata su Physics Today nel 2008 sulla misura del campo terrestre
---
## Il relitto di Arsol {#arsol}

La sonda Arsol fu mandata in orbita attorno al pianeta prima della fondazione di {{colonia}}, per cartografarne la superficie, e cadde quando il suo combustibile si esaurì. I resti sono sparsi su un pendio a sud dell'altopiano: un corpo centrale schiacciato, due pannelli solari strappati e, a qualche metro, un braccio di fibra di carbonio lungo quattro metri, piegato ma intero. In cima al braccio c'è un cilindro grande come un pugno. Costanza Scalzi lo riconosce: è un magnetometro a saturazione, lo strumento con cui la sonda misurava il campo delle rocce dall'orbita, e vuole provare a rimetterlo in funzione per il suo drone.

## Un nucleo dolce {#nucleo}

Nel laboratorio dell'avamposto di Isri, Costanza apre il cilindro con Gioele Albertini. Dentro ci sono tre sensori identici, montati ad angolo retto per misurare le tre componenti del campo. Ognuno è un anello sottile di una lega di ferro e nichel, avvolto da due bobine: una di eccitazione, che gira attorno all'anello come una ciambella, e una di lettura, avvolta attorno all'intero anello.

La lega è un materiale magneticamente **dolce**. Il suo ciclo di isteresi è strettissimo: i domini si orientano con campi minimi, si saturano con pochi decimi di millitesla e perdono quasi del tutto la magnetizzazione appena il campo cala. È l'opposto di una calamita permanente, e proprio per questo è adatto allo strumento.

## Come funziona {#funziona}

La bobina di eccitazione è percorsa da una corrente alternata di qualche kilohertz, abbastanza intensa da portare l'anello alla saturazione due volte a ogni periodo, una volta in un verso e una volta nell'altro. Le due metà dell'anello sono magnetizzate in versi opposti rispetto alla bobina di lettura, che le abbraccia entrambe, e senza un campo esterno i loro contributi si annullano: la bobina di lettura resta muta.

Un campo esterno lungo l'asse della bobina di lettura rompe la simmetria. In una metà dell'anello si somma al campo di eccitazione, nell'altra si sottrae, e le due metà raggiungono la saturazione in istanti leggermente diversi. Il flusso totale attraverso la bobina di lettura non si annulla più, e cambia due volte per ogni periodo dell'eccitazione. Nella bobina compare una tensione al doppio della frequenza di eccitazione, con un'ampiezza proporzionale al campo esterno e un segno che ne indica il verso. Il nome inglese dello strumento, fluxgate, ricorda proprio questo cancello che il nucleo saturato apre e chiude al flusso.

Negli strumenti moderni una terza bobina produce un campo che annulla quello esterno, e l'elettronica regola la sua corrente finché il segnale al doppio della frequenza scompare: la corrente necessaria misura il campo. Un buon magnetometro a saturazione misura campi da qualche decimo di nanotesla fino a circa un millitesla.

## Una storia breve {#storia}

Il primo sensore di questo tipo fu descritto nel 1936 da Hans Aschenbrenner e Georg Goubau, che usarono un anello fatto di un fascio di sottile filo di ferro dolce e raggiunsero una risoluzione migliore di un nanotesla. Durante la seconda guerra mondiale strumenti simili, montati sugli aerei, servirono a cercare i sottomarini immersi, che con il loro scafo d'acciaio deformano il campo terrestre; dopo la guerra gli stessi strumenti passarono ai geofisici, per mappare le rocce dall'aria e dal mare. Nel 1958 un magnetometro a saturazione costruito da Shmaia Dolginov volò sul satellite sovietico Sputnik 3. Da allora quasi ogni sonda che studia campi magnetici ne porta uno.

## Lontano dal corpo {#braccio}

Gioele chiede perché il sensore stia in cima a un braccio così lungo. Costanza risponde con la legge che descrive il campo di una piccola sorgente. Il corpo di una sonda contiene motori, relè, batterie, pezzi d'acciaio e circuiti, che insieme si comportano come un debole dipolo magnetico. Il campo di un dipolo di momento $m$, lungo il suo asse, vale

$$B=\frac{\mu_0}{2\pi}\,\frac{m}{r^3},$$

e diminuisce con il cubo della distanza. Raddoppiando la lunghezza del braccio il disturbo cala di otto volte. Molte sonde montano due sensori sullo stesso braccio, uno a metà e uno in cima: il campo esterno è lo stesso per entrambi, mentre il disturbo della sonda è otto volte più forte su quello interno, e il confronto fra le due letture permette di sottrarlo.

Le misure dall'orbita hanno un limite. Un'anomalia della crosta larga qualche chilometro, vista da trecento chilometri di quota, si confonde con le vicine, e il campo che produce è migliaia di volte più debole che al suolo. Per questo le carte di Arsol mostrano soltanto le grandi province magnetiche del pianeta, e il drone di Costanza, a cento metri dal suolo, vede i dettagli che la sonda perdeva.

## Un altro modo di misurare {#protoni}

Nel laboratorio di Isri c'è anche un secondo strumento, più semplice e più lento, che Costanza usa per controllare il magnetometro a saturazione: una bottiglia di cherosene avvolta da una bobina. I nuclei d'idrogeno del liquido, cioè i protoni, hanno un momento magnetico proprio. Una corrente nella bobina li allinea per qualche secondo; quando la corrente si spegne, i momenti ruotano attorno al campo esterno con una frequenza proporzionale al campo, 42,58 megahertz per tesla, e inducono nella bobina un segnale che si smorza lentamente. In un campo terrestre di 50 microtesla la frequenza è di circa 2100 hertz; sull'altopiano, con poco più di un microtesla, scende a una cinquantina di hertz. Misurare una frequenza è facile e preciso, e lo strumento dà il modulo del campo senza bisogno di calibrazione, perché la costante di proporzionalità dipende soltanto dal protone. Il magnetometro a saturazione, in cambio, dà anche la direzione e misura cento volte al secondo.

## Il nucleo e il freddo {#freddo}

Prima di montarlo sul drone, Costanza prova il sensore in una camera fredda a {{Tc|0}} gradi, la temperatura media dell'altopiano. Il nucleo è lontanissimo dalla sua temperatura di Curie, che per queste leghe supera i quattrocento gradi, e il suo ciclo resta stretto. Cambia però di poco lo zero dello strumento, perché le dimensioni dell'anello e la resistenza delle bobine variano con la temperatura. Costanza misura lo spostamento dello zero a diverse temperature e lo annota in una tabella di correzione; poi calibra le tre componenti ruotando il sensore in un campo noto, prodotto da una grande bobina in laboratorio. Dopo vent'anni sul pendio, il magnetometro di Arsol torna a misurare.

## Domande di controllo {#controllo}

::: esercizio Il braccio più lungo [base]
Il disturbo magnetico di una sonda si comporta come un dipolo. Di quante volte si riduce passando da un sensore a 1 m a uno a 4 m dal corpo?
>>> soluzione
Il campo di un dipolo cala come $1/r^3$: il disturbo si riduce di $4^3=64$ volte.
:::

::: esercizio Il disturbo in cima al braccio [medio]
Il corpo di una sonda ha un momento magnetico di 0,50 A·m². Quanto vale il suo campo lungo l'asse, a 4,0 m di distanza?
>>> soluzione
$B=\mu_0m/(2\pi r^3)=2\times10^{-7}\times0{,}50/64\approx1{,}6\times10^{-9}$ T, cioè circa 1,6 nT.
:::

::: esercizio I due sensori [avanzato]
Un sensore a 2,0 m dal corpo della sonda misura 120 nT, uno a 4,0 m, sulla stessa retta, 106 nT. Supponendo che il disturbo della sonda cali come $1/r^3$, quanto vale il campo esterno?
>>> soluzione
Detto $x$ il disturbo a 4 m, a 2 m vale $8x$: $120=B_0+8x$ e $106=B_0+x$. Sottraendo, $7x=14$ nT e $x=2$ nT, quindi $B_0=104$ nT.
:::
