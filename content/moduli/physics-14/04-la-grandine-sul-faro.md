---
id: m04
titolo: La grandine sul faro
sottotitolo: Durante una grandinata, riparati nel faro di navigazione, il palombaro e lo studente traducono il tamburellare dei chicchi sulla cupola nell'immagine con cui Daniel Bernoulli spiegò la pressione di un gas, e cercano il punto in cui l'immagine smette di funzionare
tipo: analogia
livello: base
minuti: 30
luogo: minore:faro
concetti: pressione; pressione atmosferica; pressione assoluta e relativa; limiti del fluido ideale
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafo «La pressione come grandezza»; D. Bernoulli, Hydrodynamica (Strasburgo, 1738), sezione decima, sulle proprietà dei fluidi elastici
c-pg: 0.002*12*400
c-vr: sqrt(3*pPa/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-nn: pPa/(1.381e-23*T)/1e25
c-vm: sqrt(8*8.314*T/(pi*(co2*0.044+(1-co2)*0.028)))
c-fl: 0.25*pPa/(1.381e-23*T)*sqrt(8*8.314*T/(pi*(co2*0.044+(1-co2)*0.028)))/1e27
---
## Il faro {#faro}

Il faro di navigazione sulla punta della barra di {{colonia}} è una torre di una decina di metri, con una lampada e un'antenna radio in cima, che guida i rover e le barche quando la nebbia sale dal mare. Jonah Petrakis e Haruto Mori vi si riparano un pomeriggio, sorpresi da un temporale. Pochi minuti dopo, sulla cupola metallica della lanterna comincia a cadere la grandine. Il rumore, all'inizio, è fatto di colpi distinti; poi i colpi diventano così fitti da fondersi in un rombo continuo.

Haruto chiede a Jonah quanto spinga quella grandine sulla cupola. Jonah ci pensa: ogni chicco, colpendo il metallo e fermandosi, cede la sua quantità di moto; molti chicchi al secondo producono una forza; divisa per la superficie della cupola, la forza diventa una pressione. La grandine, in quel momento, preme sulla cupola come un fluido.

## La pressione dei chicchi {#chicchi}

Jonah fa una stima. Un chicco di grandine di 2 grammi, nell'aria densa del pianeta, cade a una dozzina di metri al secondo; se colpisce la cupola e si ferma, le cede una quantità di moto di $0{,}002 \times 12 = 0{,}024$ kg·m/s. Se ogni secondo cadono quattrocento chicchi su ogni metro quadrato, la forza su un metro quadrato vale $400 \times 0{,}024 \approx {{pg|0}}$ newton, e la pressione della grandine è di circa una decina di pascal. Il conto mostra la ricetta: la pressione cresce con il numero di urti per unità di superficie e di tempo, con la massa dei proiettili e con la loro velocità.

La seconda osservazione riguarda la regolarità. Pochi chicchi producono una serie di colpi, ciascuno distinguibile; molti chicchi producono una spinta quasi costante, perché le fluttuazioni dei singoli colpi si compensano. Una pressione stabile è il risultato medio di un numero enorme di urti.

## L'immagine di Bernoulli {#bernoulli}

Nel 1738, nella sua Hydrodynamica, Daniel Bernoulli propose di spiegare la pressione dell'aria in questo modo. Immaginò l'aria come un insieme di particelle minuscole in moto rapidissimo, che urtano di continuo le pareti del recipiente, rimbalzano e tornano indietro. La pressione dell'aria sulle pareti sarebbe la media di questi urti. Con questa immagine Bernoulli ricavò che, a parità di velocità delle particelle, la pressione è proporzionale alla loro densità, la legge che Robert Boyle aveva trovato sperimentalmente quasi ottant'anni prima, e che la pressione cresce quando la velocità delle particelle cresce, come accade scaldando un gas.

La sua idea fu quasi dimenticata per un secolo, e tornò a metà dell'Ottocento con la teoria cinetica dei gas. Oggi si sa che l'aria del pianeta, alla temperatura e alla pressione del suolo, contiene circa {{nn|1}} × 10²⁵ molecole per metro cubo, che si muovono in media a circa {{vm|0}} metri al secondo, veloci quanto un proiettile di pistola. Su ogni metro quadrato della cupola del faro arrivano circa {{fl|1}} × 10²⁷ urti al secondo. Con numeri così grandi le fluttuazioni scompaiono del tutto, e la pressione dell'aria è perfettamente regolare.

## Che cosa spiega l'analogia {#spiega}

L'immagine dei chicchi spiega alcune proprietà della pressione dei gas che altrimenti sembrerebbero arbitrarie. Spiega perché la pressione cresce comprimendo un gas: nello stesso volume ci sono più molecole, e gli urti diventano più frequenti. Spiega perché cresce scaldandolo: le molecole vanno più veloci, e ogni urto è più forte e più frequente. Spiega perché un gas preme in tutte le direzioni con la stessa intensità: le molecole si muovono in direzioni casuali, e nessuna direzione è privilegiata. E spiega perché una parete sottile resiste alla pressione dell'aria finché l'aria la colpisce da entrambe le parti: gli urti sulle due facce si bilanciano.

## Dove l'analogia si ferma {#limiti}

Haruto, che conosce l'acqua meglio dell'aria, fa notare a Jonah tre differenze.

La prima: la grandine cade dall'alto, e preme soltanto sulle superfici rivolte verso il cielo. Le pareti verticali del faro restano asciutte. Le molecole di un gas si muovono in tutte le direzioni, e premono allo stesso modo sul tetto, sulle pareti e sul pavimento; anche dentro il faro, dove la grandine non entra, l'aria preme sui vetri da dentro con la stessa forza con cui preme da fuori.

La seconda: i chicchi cadono quasi tutti alla stessa velocità, mentre le molecole hanno velocità molto diverse, distribuite attorno a un valore medio, e si urtano anche fra loro, miliardi di volte al secondo. Gli urti fra molecole sono essenziali, perché redistribuiscono le velocità e mantengono il gas in equilibrio.

La terza riguarda i liquidi, che sono il mestiere di Haruto. In un liquido le molecole sono a contatto l'una con l'altra, e la pressione nasce più dalla loro resistenza a essere avvicinate ancora che dagli urti di molecole libere. L'acqua del porto, a dieci metri di profondità, preme sul casco di Haruto perché è compressa, impercettibilmente, dal peso dell'acqua sovrastante, e le sue molecole spingono contro quelle del casco. L'immagine della grandine, adatta ai gas, si applica ai liquidi soltanto in parte.

## Che cosa resta {#resta}

Quando la grandine smette, Jonah annota nel quaderno una frase: la pressione di un gas è grandine invisibile, fitta e veloce, che cade da tutte le parti. È una frase imprecisa, come tutte le analogie; ma gli permetterà di ricordare perché la pressione di uno pneumatico sale al sole, perché una bombola si svuota più in fretta quando è calda e perché un pallone gonfiato in pianura si gonfia ancora salendo in montagna.

## Domande di controllo {#controllo}

::: esercizio Il doppio dei chicchi [base]
Se il numero di chicchi che cadono ogni secondo raddoppia, e la loro velocità resta la stessa, che cosa accade alla pressione sulla cupola? Qual è la proprietà dei gas che corrisponde a questo caso?
>>> soluzione
La pressione raddoppia. Per un gas, è il caso di una densità doppia alla stessa temperatura: la pressione è proporzionale alla densità, come dice la legge di Boyle.
:::

::: esercizio Il chicco che rimbalza [medio]
Se i chicchi rimbalzassero sulla cupola con la stessa velocità con cui la colpiscono, invece di fermarsi, la pressione sarebbe uguale, doppia o dimezzata?
>>> soluzione
Doppia: in un rimbalzo elastico la quantità di moto del chicco si inverte, e la variazione è il doppio di quella di un chicco che si ferma. Le molecole di un gas rimbalzano sulle pareti in questo modo.
:::
