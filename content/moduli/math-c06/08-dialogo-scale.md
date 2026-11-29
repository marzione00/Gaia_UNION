---
id: m08
titolo: Una scala che inganna?
sottotitolo: Dialogo alla stazione meteorologica sui vantaggi e le trappole delle scale logaritmiche
tipo: dialogo
livello: applica
minuti: 25
luogo: sito:stazione
concetti: scale logaritmiche (decibel, magnitudini, pH); grafici semilogaritmici; definizione di logaritmo; proprietà dei logaritmi
fonti: Matematica di base, dispensa del corso; Libro della galassia, capitolo «Acidi, basi e pH», sezione sulla scala del pH; i personaggi sono di fantasia
c-db: 10*log10(1000)
c-m3: 10^(6-3)
c-e3: 10^(1.5*3)
---
## La scena {#scena}

Nella stazione meteorologica della zona, durante una tempesta di sabbia che impedisce di uscire, la responsabile delle scorte Amira Selassié e il geologo Pavel Okonkwo aspettano che il vento cali. Sullo schermo della stazione scorrono i grafici dei sensori: la pressione, la polvere nell'aria, le vibrazioni del suolo. Uno dei grafici ha l'asse verticale con le tacche 1, 10, 100, 1000 equidistanti. Il dialogo che segue nasce da lì. Il lettore è invitato a giudicare ogni argomento.

## Il dialogo {#dialogo}

**Amira.** Ecco un grafico che non sopporto. L'asse va da 1 a 1000, ma 10 e 100 stanno alla stessa distanza di 100 e 1000. Così una differenza di 900 sembra uguale a una di 90. È un modo per far sembrare piccole le cose grandi.

**Pavel.** È un grafico della concentrazione di polvere. Nelle giornate calme è di qualche unità, nelle tempeste arriva a migliaia. Su un asse normale le giornate calme sarebbero schiacciate sul fondo, tutte uguali a zero. Su questo asse vedi sia le une sia le altre.

**Amira.** Ma vedo anche una tempesta che sembra appena tre volte più alta di una giornata calma, quando in realtà la polvere è mille volte di più.

**Pavel.** È vero, se lo leggi come un asse normale. Il trucco è leggere le distanze come rapporti. Ogni tacca è un fattore dieci. Una tempesta che sta tre tacche sopra una giornata calma ha mille volte la sua polvere. È lo stesso principio dei logaritmi: le moltiplicazioni diventano spostamenti uguali.

**Amira.** E chi non lo sa?

**Pavel.** Chi non lo sa legge male. È un rischio reale: le scale logaritmiche funzionano soltanto se chi le legge le riconosce. Per questo un buon grafico lo dichiara nella didascalia, e le tacche portano i valori veri invece dei loro logaritmi.

**Amira.** Allora prendiamo un'altra scala. La sismografa della colonia dice che il tremore di ieri era di magnitudine 6 e quello della settimana scorsa di magnitudine 3. Quindi ieri ha tremato il doppio.

**Pavel.** No, ed è l'errore più comune con queste scale. La magnitudine dei terremoti è il logaritmo decimale dell'ampiezza delle oscillazioni registrate, con alcune correzioni. Tre unità di differenza significano un'ampiezza {{m3|0}} volte maggiore. E l'energia liberata cresce ancora più in fretta: circa trentadue volte per ogni unità, quindi tre unità sono un fattore di circa trentamila.

**Amira.** Trentamila volte. E il numero è passato soltanto da 3 a 6. Questo conferma quello che dicevo: la scala nasconde le differenze.

**Pavel.** La scala comprime le differenze, è il suo scopo. I terremoti vanno da tremori impercettibili a eventi catastrofici, con energie che differiscono di decine di ordini di grandezza. Una scala lineare avrebbe numeri con venti cifre. Il prezzo da pagare è che bisogna ricordare che ogni unità è un fattore.

**Amira.** Facciamo la prova con un'altra. Il rumore delle pompe della serra si misura in decibel. Se la pompa nuova fa 30 decibel in più di quella vecchia, è trenta volte più rumorosa?

**Pavel.** Ogni dieci decibel corrispondono a un fattore dieci nell'intensità del suono. Trenta decibel in più sono un fattore mille nell'intensità: $10\log_{10}1000 = {{db|0}}$ decibel. Ma qui c'è un dettaglio che ti darà parzialmente ragione. L'orecchio umano percepisce l'intensità più o meno in modo logaritmico: un suono dieci volte più intenso viene percepito circa il doppio più forte, ben meno di dieci volte. Quindi la scala dei decibel, oltre a essere comoda, è vicina a come sentiamo.

**Amira.** Allora qualche volta il logaritmo descrive le cose come le percepiamo. Ma sulla polvere e sui terremoti?

**Pavel.** Sulla polvere conta quanta ne respiri, e lì il fattore mille è reale. Sui terremoti conta l'energia, e lì il fattore trentamila è reale. In quei casi la scala logaritmica è uno strumento di calcolo più che una descrizione della percezione.

**Amira.** Un'ultima obiezione. Sul tuo grafico manca lo zero. Non esistono giornate senza polvere?

**Pavel.** Ottima osservazione. Su un asse logaritmico lo zero è escluso, perché il logaritmo di zero non esiste, e avvicinandosi a zero il grafico scende senza fine. Una giornata con polvere esattamente nulla non si può rappresentare, e nemmeno un valore negativo. Per i dati che possono annullarsi le scale logaritmiche non vanno usate, oppure si sposta lo zero aggiungendo una costante e lo si dichiara.

## Il giudizio {#giudizio}

Il dialogo contiene affermazioni corrette, affermazioni sbagliate e affermazioni corrette solo in parte. Ecco una possibile valutazione.

1. **«La scala fa sembrare piccole le cose grandi» (Amira).** Corretta solo in parte. La scala logaritmica comprime le differenze grandi, ed è un rischio per chi non la riconosce; ma rende leggibili, nello stesso grafico, valori che differiscono di molti ordini di grandezza, cosa impossibile su una scala lineare.
2. **«Le distanze si leggono come rapporti» (Pavel).** Corretta. Su un asse logaritmico distanze uguali corrispondono a rapporti uguali: è la proprietà $\log(ab) = \log a + \log b$.
3. **«Magnitudine 6 è il doppio di magnitudine 3» (Amira).** Sbagliata. Ogni unità di magnitudine moltiplica l'ampiezza per dieci; tre unità per mille.
4. **«Trenta decibel in più sono un fattore mille» (Pavel).** Corretta, per l'intensità sonora.
5. **«L'orecchio percepisce in modo circa logaritmico» (Pavel).** Corretta come approssimazione: la sensazione di intensità cresce molto più lentamente dell'intensità fisica. Il dettaglio numerico, il raddoppio della sensazione per un fattore dieci, è una regola pratica approssimata.
6. **«Lo zero non può stare su un asse logaritmico» (Pavel, su obiezione di Amira).** Corretta, e l'obiezione di Amira è la più acuta del dialogo: individua un limite reale delle scale logaritmiche.

Il dialogo mostra che le scale logaritmiche sono uno strumento potente con una condizione d'uso: chi le legge deve sapere che ogni passo è un fattore moltiplicativo. Il pH, che il libro presenta nel capitolo sugli acidi e le basi, è un'altra scala di questo tipo: una soluzione a pH 3 ha una concentrazione di ioni idrogeno cento volte maggiore di una a pH 5.

## Domande di controllo {#controllo}

::: esercizio Due tacche più in alto [base]
Su un asse logaritmico con tacche 1, 10, 100, 1000, un punto sta a metà strada fra le tacche 10 e 100. Quale valore rappresenta?
>>> soluzione
Il valore il cui logaritmo è a metà fra 1 e 2, cioè $10^{1{,}5} \approx 31{,}6$. Su un asse logaritmico il punto medio fra due valori è la loro media geometrica, $\sqrt{10\cdot 100}$, e la media aritmetica 55 cade più in alto.
:::

::: esercizio Il pH del ghiaccio fuso [medio]
Un campione d'acqua ottenuto fondendo il ghiaccio del sottosuolo ha pH 4, l'acqua delle vasche pH 7. Quante volte è più alta la concentrazione di ioni idrogeno nel campione?
>>> soluzione
Tre unità di pH corrispondono a un fattore $10^3 = 1000$: il campione ha una concentrazione di ioni idrogeno mille volte maggiore.
:::
