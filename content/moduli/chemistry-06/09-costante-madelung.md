---
id: m09
titolo: La costante di Madelung
sottotitolo: Sommare le attrazioni e le repulsioni di infiniti ioni, prima in una fila, poi nel cristallo, e ricavare l'equazione di Born e Landé dal minimo dell'energia
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: sito:abbandonato
concetti: costante di Madelung ed equazione di Born e Landé; legge di Coulomb; energia reticolare; reticolo cristallino e cella elementare
fonti: E. Madelung, Das elektrische Feld in Systemen von regelmäßig angeordneten Punktladungen, Physikalische Zeitschrift 19 (1918) 524-532; H. M. Evjen, On the stability of certain heteropolar crystals, Physical Review 39 (1932) 675-687; C. Kittel, Introduction to Solid State Physics, 8ª edizione, Wiley, 2005, capitolo 3 e appendice B; Libro della galassia, capitolo «Legame ionico e interazioni elettrostatiche», riquadro «L'energia reticolare calcolata»
---
## Che cosa si vuole dimostrare {#obiettivo}

In un capannone abbandonato delle prime saline di {{colonia}}, che la scuola usa come aula per le lezioni sul campo, Kenji Moriyama traccia sul pavimento di cemento una fila di cerchi alternati, bianchi e neri. Gli obiettivi della lezione sono tre. Mostrare che l'energia di uno ione in un cristallo si ottiene sommando le sue interazioni con tutti gli altri, e che la somma dà l'energia di una coppia moltiplicata per un numero, la costante di Madelung. Calcolare quel numero per una fila di ioni, e vedere perché per il cristallo tridimensionale il calcolo richiede un'astuzia. Ricavare infine l'equazione di Born e Landé dalla condizione che l'energia del cristallo sia minima.

## Una fila di ioni {#fila}

Si considera una fila infinita di ioni con cariche alternate $+e$ e $-e$, a distanza $r$ l'uno dall'altro. Uno ione positivo ha due vicini negativi a distanza $r$, due positivi a $2r$, due negativi a $3r$, e così via. La sua energia elettrostatica è la somma delle energie di Coulomb con tutti:

$$E = -\frac{e^2}{4\pi\varepsilon_0 r}\cdot 2\left(1 - \frac12 + \frac13 - \frac14 + \dots\right).$$

La serie fra parentesi è la serie armonica a segni alterni, che converge al logaritmo naturale di due. L'energia vale quindi $-M e^2/(4\pi\varepsilon_0 r)$ con $M = 2\ln 2 \simeq 1{,}386$: uno ione nella fila è legato circa il 39 per cento più di uno ione in una coppia isolata alla stessa distanza. Le attrazioni dei vicini prevalgono sulle repulsioni degli ioni più lontani, che sono dello stesso segno ma più distanti.

## Una convergenza lenta {#convergenza}

La serie converge, ma lentamente. Fermandosi al primo termine si ottiene 2, con due termini 1, con tre circa 1,67, con dieci circa 1,29. Ogni termine aggiunto fa oscillare la somma attorno al valore finale, e l'oscillazione si smorza soltanto come l'inverso del numero di termini. È il segno di un fatto fisico: le interazioni di Coulomb diminuiscono lentamente con la distanza, e anche ioni molto lontani contano.

## Il cristallo tridimensionale {#cubo}

Per il reticolo del salgemma lo ione centrale ha sei vicini di carica opposta a distanza $r$, dodici della stessa carica a $r\sqrt2$, otto di carica opposta a $r\sqrt3$, sei della stessa carica a $2r$, ventiquattro di carica opposta a $r\sqrt5$, e così via. Sommando guscio per guscio si ottengono le somme parziali 6, poi $6 - 12/\sqrt2 \simeq -2{,}49$, poi 2,13, poi $-0{,}87$, poi 9,87: i numeri oscillano sempre più ampiamente e la somma non si avvicina a nessun valore. Il motivo è che ogni guscio contiene molti ioni di un solo segno, e un guscio dopo l'altro la carica totale inclusa nella somma cambia bruscamente.

L'astuzia, proposta da Harry Evjen nel 1932, consiste nel sommare su cubi elettricamente neutri. Si prende un cubo centrato sullo ione e si contano gli ioni sulle sue facce, sui suoi spigoli e sui suoi vertici con i pesi un mezzo, un quarto e un ottavo, come nel conto degli ioni di una cella elementare. Per il cubo più piccolo, di lato $2r$, i sei vicini sulle facce danno $6 \times \tfrac12 = 3$, i dodici sugli spigoli $-12 \times \tfrac14/\sqrt2 \simeq -2{,}12$, gli otto sui vertici $8 \times \tfrac18/\sqrt3 \simeq 0{,}58$: in tutto circa 1,46. Con il cubo successivo si ottiene circa 1,75, e i cubi ancora più grandi convergono rapidamente al valore esatto, $M = 1{,}7476$. Il valore è maggiore di quello della fila, perché nel cristallo ogni ione ha più vicini che lo attirano.

## Un numero che dipende soltanto dalla geometria {#geometria}

La costante di Madelung è indipendente dalle cariche e dalle dimensioni degli ioni, e dipende soltanto dalla disposizione geometrica. Per questo è la stessa per tutti i cristalli con la struttura del salgemma, dal fluoruro di litio all'ossido di bario, e la tabella dei quattordici sali di questo pianeta ha potuto usare un unico fattore. Strutture diverse hanno costanti diverse: 1,7627 per il cloruro di cesio, dove ogni ione ha otto vicini un poco più lontani, e 1,6381 per la blenda, il solfuro di zinco, dove ogni ione ne ha soltanto quattro. Le differenze sono piccole, e spiegano perché la scelta fra una struttura e l'altra dipende soprattutto dal rapporto fra i raggi degli ioni, che decide quanti vicini possono stare attorno a ciascuno senza che ioni della stessa carica si tocchino.

## Il minimo dell'energia {#minimo}

L'energia elettrostatica per mole di unità formula, con cariche $z_+e$ e $z_-e$, è $-A/r$, con $A = N_A M |z_+z_-| e^2/(4\pi\varepsilon_0)$. Da sola diventerebbe infinitamente negativa avvicinando gli ioni. Born vi aggiunse una repulsione a corto raggio della forma $B/r^n$, con $n$ grande, che rappresenta la resistenza delle nubi elettroniche a sovrapporsi:

$$E(r) = -\frac{A}{r} + \frac{B}{r^n}.$$

All'equilibrio la derivata si annulla: $A/r_0^2 - nB/r_0^{n+1} = 0$, da cui $B = A r_0^{n-1}/n$. Sostituendo nell'energia,

$$E(r_0) = -\frac{A}{r_0}\left(1 - \frac1n\right).$$

L'energia reticolare è l'opposto di questa energia, ed è l'equazione di Born e Landé. La repulsione, al minimo, riduce l'attrazione soltanto della frazione $1/n$: con $n$ intorno a 8, un ottavo. Il valore di $n$ si ricava dalla compressibilità del cristallo, cioè da quanto il suo volume diminuisce sotto pressione, perché una repulsione più ripida rende il cristallo più difficile da comprimere.

## I numeri per il salgemma {#numeri}

Con $M = 1{,}7476$, $r_0 = 282$ picometri e $n = 8$, e con il prodotto delle costanti $N_A e^2/(4\pi\varepsilon_0) \simeq 1{,}389\cdot10^{5}$ kilojoule per picometro per mole, si ottiene

$$U \simeq \frac{1{,}389\cdot10^{5} \times 1{,}7476}{282} \times \frac78 \simeq 753\un{kJ/mol}.$$

Il ciclo di Born e Haber, costruito con misure indipendenti, dà 787. Un modello di cariche puntiformi con una repulsione semplice riproduce l'energia del cristallo entro il quattro per cento. La differenza residua viene dalle attrazioni deboli fra le nubi elettroniche, che il modello trascura, e da una piccola parte di legame condiviso fra gli ioni.

## Che cosa lascia fuori {#fuori}

La dimostrazione tratta gli ioni come sfere rigide con una carica concentrata nel centro, ignora le vibrazioni degli ioni attorno alle loro posizioni e la loro deformabilità. Per gli alogenuri alcalini queste approssimazioni funzionano bene; per i sali di argento o di rame, con ioni più deformabili, l'accordo con il ciclo peggiora, come discute il modulo sui limiti del modello ionico.

## Domande {#esercizi}

::: esercizio La fila con quattro termini [base]
Calcola la somma parziale della serie della fila con quattro termini e confrontala con $2\ln 2$. Di quanto differisce?
>>> soluzione
$2(1 - \tfrac12 + \tfrac13 - \tfrac14) \approx 1{,}167$, circa il 16 per cento meno di 1,386.
:::

::: esercizio Il cloruro di cesio [avanzato]
Il cloruro di cesio ha costante di Madelung 1,7627, distanza fra ioni vicini 357 picometri ed esponente di Born circa 10,5. Stima la sua energia reticolare con l'equazione di Born e Landé.
>>> soluzione
$U \approx 1{,}389\cdot10^{5} \times 1{,}7627/357 \times (1 - 1/10{,}5) \approx 620$ kilojoule per mole, vicino al valore del ciclo, circa 650.
:::

::: esercizio Cariche doppie [medio]
L'ossido di magnesio ha la struttura del salgemma con una distanza fra ioni vicini di 211 picometri ed esponente di Born circa 7. Stima l'energia reticolare con l'equazione di Born e Landé e confrontala con il valore del ciclo, circa 3790.
>>> soluzione
$U \approx 1{,}389\cdot10^{5} \times 1{,}7476 \times 4/211 \times 6/7 \approx 3950$ kilojoule per mole, il 4 per cento più del valore del ciclo.
:::
