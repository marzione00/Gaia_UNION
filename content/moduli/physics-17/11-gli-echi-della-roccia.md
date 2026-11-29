---
id: m11
titolo: Gli echi della roccia
sottotitolo: Dialogo nella miniera fra il sismologo e lo studente, che non capisce come si possa vedere un filone di minerale sotto cento metri di roccia con un martello e una fila di sensori, e scopre con lui le onde longitudinali e trasversali, le riflessioni sui confini fra rocce diverse e il limite che la lunghezza d'onda pone ai dettagli
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:miniera
concetti: onde trasversali e longitudinali; riflessione; impedenza; lunghezza d'onda, frequenza e velocità; onda meccanica
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafi «Onde meccaniche: propagazione e trasporto di energia» e «Onde reali: spettro, dispersione e impedenza»; il dialogo è di fantasia
c-te: 2*120/5500*1000
c-ls: 5500/50
c-rf: (2700*5500-3400*6000)/(2700*5500+3400*6000)
---
## La scena {#scena}

La miniera di {{colonia}} scava un giacimento di minerali metallici sotto una dorsale di roccia, a pochi chilometri dalla costa. La direzione vuole sapere dove prosegue il filone principale, che a cento metri di profondità sembra interrompersi, e ha chiesto aiuto a Kwabena Ofori. Kwabena arriva con una mazza, una piastra d'acciaio e una fila di ventiquattro geofoni, piccoli sensori di vibrazione che pianta nel terreno ogni cinque metri. Davi Brandão lo aiuta a stendere i cavi.

## Il dialogo {#dialogo}

**Davi.** Davvero basta un colpo di mazza per vedere a cento metri sotto terra?

**Kwabena.** Un colpo di mazza sulla piastra manda nella roccia un'onda, e la roccia la trasmette molto meglio dell'aria. In un granito l'onda di compressione viaggia a cinque o sei chilometri al secondo, venti volte più veloce del suono nell'aria del pianeta. Quando incontra il confine fra due rocce diverse, una parte dell'onda si riflette e torna in superficie. I geofoni registrano l'istante in cui arriva l'eco.

**Davi.** Come il sonar di una nave.

**Kwabena.** Proprio così. Se l'onda viaggia a 5500 metri al secondo e il confine sta a 120 metri, l'eco torna dopo circa {{te|1}} millesimi di secondo. Dal tempo e dalla velocità ricavo la profondità.

**Davi.** E perché si riflette? La roccia è roccia.

**Kwabena.** Ogni roccia ha una sua impedenza, il prodotto della sua densità per la velocità delle onde che la attraversano. Dove due rocce con impedenze diverse si toccano, una parte dell'onda torna indietro, tanto più grande quanto più diverse sono le impedenze. È lo stesso fenomeno che fa riflettere il suono sul casco di una tuta, in piccolo. Il filone che cerchiamo è ricco di ossidi di ferro, più denso della roccia intorno: fra il granito e il filone, l'eco ha un'ampiezza di circa {{rf|2}} volte quella dell'onda incidente, abbastanza per vederla.

**Davi.** Il segno meno che cosa vuol dire?

**Kwabena.** Che l'eco torna capovolta. Quando un'onda passa da una roccia con impedenza minore a una con impedenza maggiore, si riflette con il segno invertito, come un impulso su una corda che arriva a un estremo fisso. Il segno dell'eco ci dice se sotto c'è una roccia più rigida o più cedevole.

**Davi.** I geofoni registrano soltanto le onde di compressione?

**Kwabena.** Registrano anche quelle di taglio, in cui la roccia si sposta di lato rispetto alla direzione di propagazione. Le onde di taglio sono più lente, circa la metà delle onde di compressione nel granito, e arrivano dopo. Si fermano davanti ai liquidi, perché un liquido è privo di resistenza al taglio: se sotto il filone ci fosse una sacca d'acqua o di fango, le onde di taglio si fermerebbero lì. È così che, sulla Terra, i sismologi scoprirono che il nucleo esterno del pianeta è liquido: le onde di taglio dei terremoti non lo attraversano mai.

**Davi.** Che dettagli posso vedere? Un filone sottile, di pochi metri?

**Kwabena.** Qui c'è il limite. Il colpo di mazza produce onde con frequenze di qualche decina di hertz. A 50 hertz, con una velocità di 5500 metri al secondo, la lunghezza d'onda è di circa {{ls|0}} metri. Un'onda non riesce a distinguere bene due confini più vicini di una frazione della sua lunghezza d'onda, circa un quarto. Un filone spesso venti metri lo vedo come un unico riflesso; uno di tre metri quasi non lo vedo.

**Davi.** Allora bisogna usare frequenze più alte.

**Kwabena.** Le frequenze alte danno dettagli più fini, ma la roccia le assorbe più in fretta, e arrivano meno in profondità. È la stessa scelta che si fa con i suoni nell'aria sottile, e con le onde in tutti i mezzi: dettaglio contro portata. Per un filone a cento metri, usiamo un vibratore meccanico che scuote la piastra con una frequenza che sale da venti a duecento hertz in pochi secondi, e poi il calcolatore ricompone le eco.

**Davi.** E se il filone si interrompe davvero?

**Kwabena.** Allora l'eco si interrompe anche lei. Se invece il filone prosegue spostato più in basso, perché una faglia l'ha tagliato e fatto scivolare, vedremo l'eco ricomparire più tardi, sui geofoni più lontani. Prepara il primo colpo: comincia dalla piastra vicina alla galleria.

## Il primo colpo {#colpo}

Il primo colpo di mazza produce, sullo schermo del portatile di Kwabena, ventiquattro tracce sovrapposte, una per geofono. In tutte compare, dopo pochi millisecondi, un primo arrivo, che corre quasi in linea retta da un geofono all'altro: è l'onda diretta, che viaggia appena sotto la superficie. Più tardi, su tutte le tracce, compare un secondo arrivo, più debole, il cui ritardo cresce lentamente con la distanza dalla piastra, lungo una curva a forma di iperbole: è l'eco del confine profondo. Dalla forma dell'iperbole Kwabena ricava sia la profondità del confine sia la velocità media delle onde nella roccia sopra di esso, senza bisogno di conoscerla in anticipo.

Davi chiede perché la curva sia un'iperbole. Kwabena gliela fa ricavare con un disegno: l'eco che arriva a un geofono distante $x$ dalla piastra ha percorso un cammino che scende al confine e risale, come un raggio di luce riflesso da uno specchio, e la sua lunghezza vale $\sqrt{x^2 + 4d^2}$, dove $d$ è la profondità. Il tempo, diviso per la velocità, segue la stessa forma. Vicino alla piastra il ritardo è quello dell'eco verticale; lontano, l'eco arriva quasi insieme all'onda diretta.

## Che cosa resta del dialogo {#resta}

Nel quaderno di Davi il pomeriggio nella miniera diventa una lista. Nelle rocce si propagano onde di compressione e onde di taglio, con velocità diverse, e soltanto le prime attraversano i liquidi. Un'onda si riflette sul confine fra due mezzi con impedenze diverse, e l'eco, cronometrata, dà la profondità del confine; il suo segno dice se la roccia sottostante è più rigida o più cedevole. La lunghezza d'onda fissa il dettaglio minimo che un'onda può distinguere, e le frequenze alte, più precise, arrivano meno lontano. Sono gli stessi principi con cui si cercano il petrolio e i minerali, si studiano i ghiacciai e si è scoperto, guardando i terremoti, che il centro della Terra ha un nucleo liquido.

## Domande di controllo {#controllo}

::: esercizio La profondità dell'eco [base]
Un'eco torna dopo 60 millisecondi, in una roccia in cui l'onda di compressione viaggia a 5000 m/s. A che profondità sta il confine?
>>> soluzione
L'onda percorre andata e ritorno in 0,060 s, cioè 300 m: il confine sta a 150 m.
:::

::: esercizio Le due onde del terremoto [medio]
Un sismografo registra l'onda di compressione e, 10 secondi dopo, l'onda di taglio di un terremoto. Se le due onde viaggiano a 6 e a 3,5 km/s, a che distanza è avvenuto il terremoto?
>>> soluzione
La differenza dei tempi vale $d(1/3{,}5 - 1/6) = 10$ s, e quindi $d \approx 84$ km.
:::

::: esercizio L'iperbole dell'eco [avanzato]
Con un confine a 120 m e una velocità di 5500 m/s, dopo quanto tempo arriva l'eco a un geofono distante 100 m dalla piastra?
>>> soluzione
Il cammino vale $\sqrt{100^2 + 240^2} = 260$ m, e il tempo $260/5500 \approx 47$ ms, contro i circa 44 ms dell'eco verticale.
:::
