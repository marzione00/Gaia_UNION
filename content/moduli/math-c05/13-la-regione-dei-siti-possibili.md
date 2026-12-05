---
id: m13
titolo: La regione dei siti possibili
sottotitolo: I tre membri della prima spedizione dovevano scegliere dove fondare la colonia; nel loro quaderno ogni vincolo del terreno è una disequazione in due variabili, l'insieme dei siti possibili è un poligono, e il sito migliore dipende dal criterio, ma sta sempre in un vertice
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:spedizione
concetti: regioni del piano e vincoli lineari; sistemi di disequazioni; disequazioni lineari; vincoli geometrici; intervalli, intersezione e unione
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Vincoli geometrici e quantità discrete» e «Ripasso e collegamenti»; il caso è di fantasia, ricostruito su un modello semplificato del terreno
c-anni: 20
---
## Il quaderno della spedizione {#quaderno}

Sono passati {{anni|0}} anni da quando la prima spedizione atterrò qui per preparare la nascita di {{colonia}}. Tre persone vissero qui alcuni mesi per scegliere il sito, misurando il suolo, l'acqua e la radiazione. Dei loro moduli restano gli scafi, piegati, coperti dalla polvere e dal ghiaccio sottile delle notti. Nell'archivio della colonia si conserva il loro quaderno, e Sveva Chiaramonti ne ha fotografato una pagina per la classe: una mappa a quadretti, alcune rette tracciate a matita e una regione tratteggiata.

Galeazzo Malaspina riconosce subito che le rette sono disequazioni. Sveva propone di ricostruire il ragionamento della spedizione, con un modello semplificato del terreno, e di usare il caso per studiare le regioni del piano definite da più vincoli.

## I vincoli {#vincoli}

Sulla mappa le coordinate $x$ e $y$ sono le distanze dal campo, in chilometri, verso est e verso nord. La spedizione aveva fissato quattro condizioni.

**Lontano dalla pista d'atterraggio.** Le navi scendevano a ovest del campo, e la colonia doveva stare almeno a un chilometro verso est: $x\ge1$.

**A nord della zona dei crateri.** A sud del campo il terreno era punteggiato di piccoli crateri recenti, segno di frequenti cadute di meteoroidi: $y\ge0$.

**Raggiungibile con il rover.** Il rover della spedizione percorreva le piste del terreno, che correvano soltanto verso est e verso nord, e doveva poter tornare al campo con una carica: la somma dei due tratti non doveva superare 6 chilometri, $x+y\le6$.

**Fuori dai pendii ripidi.** A nord-ovest il terreno saliva verso una cresta troppo ripida per costruire; la linea del pendio, sulla mappa, era la retta $y=2x$, e la zona costruibile stava sotto: $y\le2x$.

## La regione ammessa {#regione}

Ogni disequazione lineare in due variabili divide il piano in due semipiani, separati da una retta. La retta $x=1$ divide il piano in una parte a destra e una a sinistra; la condizione $x\ge1$ sceglie la parte destra, retta compresa. Per capire quale semipiano sceglie una condizione come $y\le2x$, Galeazzo prova un punto esterno alla retta, per esempio $(1,0)$, e trova $0\le2$, una disuguaglianza vera; quindi il semipiano ammesso è quello che contiene $(1,0)$, sotto la retta.

L'insieme dei siti possibili è l'intersezione dei quattro semipiani: un quadrilatero. I suoi vertici sono i punti in cui due rette di confine si incontrano. Galeazzo li trova risolvendo sistemi di due equazioni: $x=1$ e $y=0$ danno $(1,0)$; $y=0$ e $x+y=6$ danno $(6,0)$; $x+y=6$ e $y=2x$ danno $3x=6$, cioè $(2,4)$; $y=2x$ e $x=1$ danno $(1,2)$. Ogni vertice va controllato con tutte le altre condizioni: $(2,4)$ soddisfa $x\ge1$ e $y\ge0$, quindi appartiene davvero alla regione.

La regione è convessa: il segmento che congiunge due suoi punti sta tutto dentro la regione. È una proprietà di ogni intersezione di semipiani, e ha una conseguenza pratica. Se due siti vanno bene, va bene anche ogni punto intermedio.

## Siti su una griglia {#griglia}

Il quaderno della spedizione aggiunge un dettaglio: i siti erano stati esaminati soltanto nei punti di una griglia con un chilometro di lato, dove la spedizione aveva prelevato campioni di suolo. I siti candidati erano quindi i punti a coordinate intere della regione. Galeazzo li conta: per $x=1$, $y$ va da 0 a 2, tre punti; per $x=2$, da 0 a 4, cinque punti; per $x=3$, da 0 a 3, quattro punti; per $x=4$, tre; per $x=5$, due; per $x=6$, uno. In tutto diciotto siti candidati. Il vertice $(2,4)$ è uno di essi, e quindi la restrizione alla griglia lascia invariata la scelta, perché quando il vertice migliore ha coordinate intere, è anche il migliore fra i punti della griglia.

## Il criterio di scelta {#criterio}

Dentro la regione tutti i siti rispettano i vincoli, e bisogna sceglierne uno. Il quaderno riporta un punteggio, costruito dalla spedizione: verso nord il ghiaccio del sottosuolo era più abbondante, verso est il terreno era più pianeggiante, e la spedizione pesava il ghiaccio il doppio della pianura. Il punteggio di un sito era $P=x+2y$.

Le linee in cui $P$ ha un valore costante sono rette parallele, $x+2y=c$; al crescere di $c$ si spostano verso nord-est. Il valore massimo di $P$ sulla regione si raggiunge nell'ultimo punto toccato da queste rette, che è un vertice. Galeazzo calcola il punteggio nei quattro vertici: 1 in $(1,0)$, 6 in $(6,0)$, 10 in $(2,4)$, 5 in $(1,2)$. Il sito migliore è $(2,4)$, all'incrocio fra il limite del rover e il piede del pendio.

Il risultato illustra il principio della programmazione lineare: quando i vincoli sono disequazioni lineari e il criterio è una funzione lineare, il massimo e il minimo, se esistono, si trovano nei vertici della regione. Basta calcolare il criterio in un numero finito di punti.

## Un criterio diverso {#altro}

Sveva propone di cambiare i pesi: se la spedizione avesse dato il doppio del peso alla pianura, il punteggio sarebbe stato $P'=2x+y$. Nei vertici valgono 2, 12, 8 e 4, e il sito migliore diventa $(6,0)$, all'estremo orientale della regione, lontano dal ghiaccio. Un cambio di pesi sposta la scelta da un vertice all'altro. Esiste anche un caso intermedio: con $P''=x+y$ i vertici $(6,0)$ e $(2,4)$ valgono entrambi 6, e tutti i punti del lato che li congiunge sono ugualmente buoni.

Galeazzo osserva che i vincoli e i pesi hanno nature diverse. I vincoli vengono dal terreno e dalle macchine: crateri, pendii, autonomia del rover. I pesi vengono da una decisione: quanto conti il ghiaccio rispetto alla pianura. La matematica trova la regione e calcola i vertici; la scelta dei pesi resta alle persone. Nel quaderno, accanto al punteggio, la spedizione aveva annotato il motivo dei suoi pesi: senza acqua nessuna colonia sopravvive.

Sveva aggiunge che i pesi del punteggio si possono discutere con una disequazione. Il sito $(2,4)$ resta il migliore finché il peso del ghiaccio, rispetto a quello della pianura, è maggiore di 1: con un punteggio $x+wy$, il vertice $(2,4)$ batte $(6,0)$ quando $2+4w>6$, cioè $w>1$. Per $w<1$ vince $(6,0)$, per $w=1$ i due siti si equivalgono. Una disequazione sul peso dice quanto la decisione dipende dalla scelta dei valori.

## La decisione {#decisione}

La spedizione indicò un sito vicino al vertice $(2,4)$, spostato di qualche centinaio di metri verso l'interno della regione per allontanarsi dal piede del pendio, dove cadevano pietre. Un sito sul confine rispetta i vincoli con margine nullo, e un piccolo errore nelle misure del terreno potrebbe farlo uscire. La convessità della regione garantiva che spostarsi verso l'interno non violasse nessun vincolo.

## Che cosa resta {#bilancio}

Una disequazione lineare in due variabili descrive un semipiano, e un sistema di disequazioni descrive l'intersezione dei semipiani, una regione convessa con i vertici nei punti d'incontro delle rette di confine. Quando il criterio di scelta è lineare, il migliore si trova in un vertice. I vincoli vengono dalla situazione, i pesi del criterio da una decisione, e un sito scelto con prudenza si allontana un poco dal confine.

## Domande di controllo {#controllo}

::: esercizio Un punto nella regione [avanzato]
Il punto $(3,2)$ appartiene alla regione dei siti possibili? E il punto $(1{,}5;3{,}5)$?
>>> soluzione
Per $(3,2)$: $3\ge1$, $2\ge0$, $3+2=5\le6$, $2\le6$: tutte le condizioni sono soddisfatte. Per $(1{,}5;3{,}5)$: $1{,}5+3{,}5=5\le6$, ma $3{,}5\le2\cdot1{,}5=3$ è falso: il punto sta sul pendio, fuori dalla regione.
:::

::: esercizio Il minimo [avanzato]
In quale vertice il punteggio $P=x+2y$ è minimo? Che cosa significherebbe per la spedizione?
>>> soluzione
Il minimo è 1, nel vertice $(1,0)$: il sito più vicino alla pista e ai crateri, con meno ghiaccio. Con il criterio della spedizione sarebbe la scelta peggiore fra quelle ammesse.
:::

::: esercizio Un vincolo in più [avanzato]
Se il rover avesse avuto un'autonomia di 4 chilometri, con il vincolo $x+y\le4$, quali sarebbero i vertici della regione e il sito migliore con $P=x+2y$?
>>> soluzione
I vertici diventano $(1,0)$, $(4,0)$, l'incrocio di $x+y=4$ con $y=2x$, cioè $(\tfrac43;\tfrac83)$, e $(1,2)$. I punteggi sono 1, 4, circa 6,67 e 5: il migliore è ancora l'incrocio fra il limite del rover e il pendio, $(\tfrac43;\tfrac83)$.
:::
