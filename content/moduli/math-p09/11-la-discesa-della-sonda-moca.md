---
id: m11
titolo: La discesa della sonda Moca
sottotitolo: Dialogo davanti ai dati di una sonda che scese con il paracadute registrando la temperatura due volte al secondo; un'oscillazione lenta che era un'oscillazione rapida travestita, il filtro che mancava, la compressione della telemetria con i coefficienti più grandi e il prezzo pagato vicino a un salto
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: campionamento e aliasing; ricostruzione e identità di Parseval; serie di Fourier e fenomeno di Gibbs; traslazioni, fasi e filtri; trasformata discreta di Fourier
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «La stessa energia in coordinate diverse», «Dal blocco di dati a un segnale continuo» e «Misure regolari e frequenze indistinguibili»; la sonda, i suoi dati e il dialogo sono di fantasia
---
## La scena {#scena}

La sonda Moca fu lanciata dalla colonia {{colonia}} per studiare l'atmosfera. Perse il contatto durante la discesa, ma il suo registratore continuò a funzionare: scese con il paracadute misurando pressione e temperatura fino al suolo, dove registrò {{pBar|2}} bar e {{Tc|0}} gradi. Una squadra della colonia ne ha recuperato la memoria, e Arduino Tamburrini, il tecnico delle comunicazioni, sta esaminando i dati. Olindo Ceccarelli lo raggiunge nel laboratorio, dove il grafico della temperatura durante la discesa occupa tutto lo schermo.

## Il dialogo {#dialogo}

**Olindo.** La temperatura sale man mano che la sonda scende, e questo me lo aspettavo. Ma sopra l'andamento c'è un'ondulazione regolare, con un periodo di circa tre secondi. Che cos'è?

**Arduino.** È la domanda su cui la squadra ha discusso per settimane. Qualcuno ha proposto che fossero onde dell'atmosfera, strati d'aria più caldi e più freddi attraversati uno dopo l'altro. Io penso che sia il paracadute.

**Olindo.** Il paracadute oscillava ogni tre secondi?

**Arduino.** No, ed è questo il punto. Sotto il paracadute la sonda ruotava su sé stessa, molto più in fretta. Dal sensore di sole, che registrava la direzione della stella cento volte al secondo, risulta un periodo di rotazione di circa sei decimi di secondo, cioè circa 1,67 giri al secondo. A ogni giro il sensore di temperatura passava dal lato esposto alla stella a quello in ombra.

**Olindo.** Ma il registratore della temperatura prendeva due campioni al secondo. Un'oscillazione di 1,67 al secondo è più veloce della metà della frequenza di campionamento.

**Arduino.** Esatto. Con due campioni al secondo, una frequenza di 1,67 dà gli stessi campioni di una frequenza di $1{,}67-2=-0{,}33$, cioè di 0,33 oscillazioni al secondo. Un periodo di circa tre secondi. L'ondulazione è la rotazione travestita.

**Olindo.** Si può dimostrare? Le onde dell'atmosfera produrrebbero un'ondulazione simile.

**Arduino.** Ci sono due controlli. Il primo: il sensore di sole, campionato abbastanza in fretta, mostra la rotazione per quello che era, e la frequenza che ne risulta, travestita dal campionamento della temperatura, dà proprio 0,33 cicli al secondo. Il secondo: se fossero strati d'aria, il periodo dell'ondulazione cambierebbe con la velocità di discesa, che diminuisce man mano che l'aria si fa più densa. Invece l'ondulazione ha lo stesso periodo dall'inizio alla fine.

**Olindo.** Allora basta togliere l'ondulazione dai dati e si ha la temperatura vera.

**Arduino.** Si può togliere la componente a 0,33, perché sappiamo che non è un fenomeno atmosferico. Ma ciò che il campionamento ha distrutto resta perduto. Se nell'aria ci fossero davvero strati alternati con quel periodo, il loro segnale sarebbe mescolato a quello della rotazione, nello stesso coefficiente, e nessun calcolo potrebbe separarli. Due frequenze che differiscono di un multiplo della frequenza di campionamento sono indistinguibili, una volta prese le misure.

**Olindo.** I progettisti potevano evitarlo?

**Arduino.** Con un filtro prima del campionamento: un sensore che risponde lentamente, o un circuito che attenua le variazioni più rapide di un ciclo al secondo. La rotazione sarebbe sparita dai dati invece di comparire travestita. Oppure campionando più di 3,3 volte al secondo, per vedere la rotazione per quello che era. Il registratore della pressione aveva un filtro, e infatti la pressione non mostra l'ondulazione.

**Olindo.** C'è un'altra cosa strana. Nella telemetria ricevuta dalla colonia prima della perdita del contatto, la curva della temperatura è più liscia di quella registrata in memoria.

**Arduino.** Perché la sonda comprimeva i dati prima di trasmetterli. Il ponte radio era lento. Ogni blocco di 64 misure veniva trasformato con la trasformata discreta di Fourier, e la sonda trasmetteva soltanto i coefficienti più grandi, in genere otto, con le coppie coniugate prese insieme. A terra si ricostruiva il blocco con la trasformata inversa.

**Olindo.** E quanto si perdeva?

**Arduino.** L'identità di Parseval lo dice esattamente: l'energia dell'errore è un sessantaquattresimo della somma dei quadrati dei coefficienti scartati. Per un tratto di discesa tranquilla gli otto coefficienti conservavano più del 99 per cento dell'energia delle variazioni, e l'errore era di qualche centesimo di grado. L'ondulazione della rotazione, che stava in un'unica coppia di coefficienti, era ben rappresentata; il rumore del sensore, sparso su tutti i coefficienti, veniva quasi tutto eliminato.

**Olindo.** Quindi la compressione puliva anche i dati.

**Arduino.** In quei tratti sì. Guarda però l'ultimo blocco, quello dell'atterraggio. Quando la sonda ha toccato il suolo, il sensore è passato in un istante dall'aria al terreno rovente, e la temperatura misurata è salita di colpo di molti gradi. Nella versione compressa, intorno al salto, compaiono oscillazioni che nella memoria non ci sono.

**Olindo.** Le oscillazioni di Gibbs. Un salto ha bisogno di tutte le frequenze, e con otto coefficienti la somma oscilla vicino al salto.

**Arduino.** Proprio così, con una complicazione. La trasformata discreta tratta il blocco come un periodo che si ripete, quindi vede un salto anche fra l'ultima misura e la prima del blocco, se sono diverse. Nel blocco dell'atterraggio la fine è molto più calda dell'inizio, e la ricostruzione oscilla anche ai bordi. Chi ha analizzato la telemetria all'epoca ha scambiato quelle oscillazioni per un rimbalzo della sonda.

**Olindo.** Si poteva fare meglio?

**Arduino.** Sottraendo dal blocco la retta che unisce il primo e l'ultimo valore prima di trasformarlo, il salto ai bordi sarebbe sparito. Per il salto vero dell'atterraggio, invece, serviva trasmettere più coefficienti, oppure segnalare il salto a parte. La trasformata è innocente. Un segnale con un salto, semplicemente, si riassume male con poche oscillazioni.

**Olindo.** E la temperatura al suolo? È affidabile?

**Arduino.** Quella in memoria sì. Dopo l'atterraggio la sonda è rimasta ferma, la rotazione era cessata, e il sensore ha registrato per ore la temperatura del terreno e dell'aria. Il valore medio coincide con quello delle nostre stazioni.

## Che cosa resta {#bilancio}

La discesa della sonda mostra il campionamento e la compressione nel loro uso reale. Un'oscillazione più rapida della metà della frequenza di campionamento compare travestita da oscillazione lenta, e dopo la misura nessun calcolo può separarla da un segnale vero alla stessa frequenza apparente; il rimedio è un filtro prima del campionamento o una cadenza più alta. La compressione con i coefficienti più grandi conserva bene i segnali regolari e misura l'errore con l'identità di Parseval, ma produce oscillazioni vicino ai salti e ai bordi dei blocchi.

## Domande di controllo {#controllo}

::: esercizio Il periodo apparente [base]
Se la sonda avesse ruotato con un periodo di 0,8 secondi, con due campioni al secondo, quale periodo apparente avrebbe avuto l'ondulazione?
>>> soluzione
La frequenza è 1,25 al secondo, e quella apparente $|1{,}25-2|=0{,}75$ al secondo: un periodo apparente di circa 1,33 secondi.
:::

::: esercizio L'errore della compressione [medio]
In un blocco di 64 misure, i coefficienti scartati hanno una somma dei quadrati dei moduli pari a 6,4 gradi quadrati. Quale scarto quadratico medio per misura produce la compressione?
>>> soluzione
L'energia dell'errore è $6{,}4/64=0{,}1$ gradi quadrati sull'intero blocco, cioè $0{,}1/64$ per misura. Lo scarto quadratico medio è $\sqrt{0{,}1/64}\approx0{,}04$ gradi.
:::

::: esercizio La retta sottratta [medio]
Un blocco di quattro misure vale $(20,22,24,26)$. Sottrai la retta che passa per il primo e l'ultimo valore, e spiega perché il nuovo blocco si presta meglio alla compressione.
>>> soluzione
La retta va da 20 a 26 in tre passi, con valori $(20,22,24,26)$, e la differenza è $(0,0,0,0)$. Il blocco originale, ripetuto periodicamente, salterebbe da 26 a 20; quello corretto è privo di salti, e quindi delle oscillazioni dovute al raccordo.
:::
