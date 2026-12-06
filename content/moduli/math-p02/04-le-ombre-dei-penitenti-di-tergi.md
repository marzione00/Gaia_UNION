---
id: m04
titolo: Le ombre dei penitenti di Tergi
sottotitolo: Le ombre delle lame di ghiaccio sul suolo come immagine delle proiezioni; la somma delle ombre che segue la somma dei bastoni, la lama allineata con i raggi che proietta quasi soltanto un punto, l'ombra perpendicolare che indica il punto più vicino, i minimi quadrati come ombra delle misure e i punti in cui l'immagine cede
tipo: analogia
livello: base
minuti: 30
luogo: raro:penitenti
concetti: trasformazioni lineari del piano; nucleo e insieme delle soluzioni; minimi quadrati e proiezione ortogonale; vettori e combinazioni lineari
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Le colonne indicano dove vanno i vettori», «La forma dell'insieme delle soluzioni» e «Tre misure, due parametri e una proiezione»
---
## Lame inclinate verso la stella {#lame}

Ai Penitenti di Tergi file di lame di neve e ghiaccio, alte fino a 4,7 m, corrono da est a ovest. Tutte pendono nella stessa direzione, verso il punto in cui la stella si trova a mezzogiorno, 39° sopra l'orizzonte verso nord. Nell'aria gelida e asciutta il ghiaccio sublima senza fondere, e la luce che rimbalza dentro gli avvallamenti li approfondisce più rapidamente di quanto consumi le punte. Romilda Ferracuti ha portato la classe della colonia {{colonia}} a mezzogiorno, quando le lame quasi non fanno ombra, e propone di usare le ombre per capire che cosa sia una proiezione.

## L'ombra di un bastone {#ombra}

Fosca Benvenuti pianta nella neve un bastone verticale lungo 2 m. La sua ombra si allunga sul terreno verso sud, e misura circa 2,47 m: la luce arriva con un'inclinazione di 39°, e la lunghezza dell'ombra è l'altezza divisa per la tangente di quell'angolo. Romilda chiede di pensare all'ombra come a una trasformazione: a ogni punto nello spazio corrisponde un punto sul suolo, quello in cui arriva il raggio di luce che lo attraversa.

La trasformazione ha due proprietà che la classe verifica con i bastoni. Se un bastone si raddoppia, raddoppia anche l'ombra. Se due bastoni vengono messi uno in fila all'altro, con l'inizio del secondo dove finisce il primo, l'ombra della coppia è l'ombra del primo seguita da quella del secondo. In termini di vettori, l'ombra di una somma è la somma delle ombre, e l'ombra di un multiplo è il multiplo dell'ombra: la proiezione lungo i raggi è una trasformazione lineare. Ogni ombra si calcola dalle ombre di tre bastoni di riferimento, uno per ciascuna direzione dello spazio, come una matrice si conosce dalle sue colonne.

## La lama che non fa ombra {#nucleo}

Le lame dei penitenti pendono verso la stella di mezzogiorno. Una lama sottile allineata esattamente con i raggi proietta sul suolo quasi soltanto la propria base: tutta la sua lunghezza finisce nello stesso punto d'ombra. Romilda la usa per il nucleo. Tutti i bastoni paralleli ai raggi hanno ombra nulla, cioè vengono mandati nel vettore zero, e formano il nucleo della proiezione.

Fosca ne vede la conseguenza. Due bastoni che differiscono per un tratto parallelo ai raggi hanno la stessa ombra: guardando soltanto l'ombra, è impossibile distinguerli. Così accade per un sistema lineare con un nucleo non nullo, nel quale soluzioni che differiscono per un elemento del nucleo danno lo stesso risultato. La proiezione perde un'informazione, la posizione lungo il raggio, ed è per questo che dall'ombra non si ricostruisce l'oggetto.

## L'ombra perpendicolare {#perpendicolare}

Romilda accende una lampada portatile e la tiene esattamente sopra un bastone inclinato, in modo che la luce scenda verticale. Ora l'ombra di ogni punto è il punto del suolo che gli sta proprio sotto: la proiezione è ortogonale. Fosca nota una proprietà che con la luce obliqua mancava. Il punto d'ombra è il punto del suolo più vicino al punto illuminato. Ogni altro punto del suolo dista di più, perché la distanza da esso è l'ipotenusa di un triangolo rettangolo che ha come cateto il segmento verticale.

È l'idea dei minimi quadrati. Per tre misure che non stanno su una retta si cerca la retta che le approssima meglio. Le tre misure formano un vettore con tre coordinate, che si può pensare come un punto in uno spazio a tre dimensioni. Le previsioni di tutte le rette possibili formano un piano in quello spazio, come il suolo. La previsione migliore, nel senso dei minimi quadrati, è l'ombra perpendicolare del vettore delle misure su quel piano: il punto del piano più vicino. Lo scarto fra misure e previsione è il segmento verticale, perpendicolare al piano, e il teorema di Pitagora dimostra che ogni altra previsione ha uno scarto più lungo.

## L'ombra di un'ombra {#idempotenza}

Fosca nota un'ultima proprietà. Se sul suolo si stende un bastone esattamente lungo l'ombra di un altro, la sua ombra coincide con il bastone stesso: un oggetto che sta già sul suolo non cambia. Proiettare due volte dà lo stesso risultato che proiettare una volta. Romilda scrive la proprietà per la matrice $P$ della proiezione: $P\cdot P=P$. Nei minimi quadrati significa che, se le misure stessero già esattamente su una retta del modello, la retta trovata passerebbe per tutte, con residuo nullo, e ripetere il calcolo sulle previsioni darebbe di nuovo le stesse previsioni. Un'operazione che resta immutata quando la si ripete è il segno di una proiezione.

## Dove l'immagine cede {#limiti}

A queste latitudini la stella resta sempre lontana dalla verticale: a mezzogiorno è alta circa 39°, anche nella stagione più favorevole arriva al più a una cinquantina di gradi, e le ombre sul suolo sono sempre oblique. L'ombra perpendicolare, quella che dà il punto più vicino, sul pianeta si ottiene soltanto con una lampada. Romilda ne trae una lezione: una proiezione obliqua è ancora lineare, ma il punto che indica dipende dalla direzione della luce. Nei minimi quadrati la direzione si sceglie dichiarando come si misurano gli scarti; se alcune misure valgono più di altre, i pesi cambiano la direzione della proiezione, come una luce che arriva inclinata.

Il secondo limite riguarda le dimensioni. Le ombre vivono nello spazio in cui vivono i bastoni, a tre dimensioni. Il vettore delle misure ha tante coordinate quante sono le misure, cento o mille, e lo spazio in cui lo si proietta è astratto: nessuno può vedere l'ombra di cento misure. La geometria resta la stessa, con il teorema di Pitagora che vale in qualunque numero di dimensioni.

Il terzo limite riguarda il significato. Un'ombra perde informazione senza conseguenze per il bastone, che resta dov'è. Nei minimi quadrati, invece, lo scarto scartato contiene qualcosa: errori di misura, oppure un fenomeno che il modello non descrive. Fosca osserva che, guardando soltanto la retta, nessuno saprebbe se gli scarti sono piccoli e casuali o grandi e sistematici; per questo vanno sempre guardati.

## Che cosa resta {#bilancio}

L'ombra di un oggetto sul suolo è una proiezione lineare: l'ombra di una somma è la somma delle ombre. I bastoni allineati con i raggi hanno ombra nulla e formano il nucleo, e due oggetti che differiscono per un elemento del nucleo hanno la stessa ombra. Quando la luce è perpendicolare al suolo, l'ombra indica il punto più vicino, e i minimi quadrati scelgono la previsione che è l'ombra perpendicolare delle misure sul piano delle previsioni. L'immagine cede sulla direzione della luce, che nei minimi quadrati si sceglie con i pesi, sul numero delle dimensioni e sul significato di ciò che la proiezione scarta. Al tramonto le ombre dei penitenti si allungano verso est, e la classe torna alla colonia.

## Domande di controllo {#controllo}

::: esercizio Un bastone più lungo [base]
Con la stella alta 39° sull'orizzonte, quanto è lunga l'ombra di un bastone verticale di 4,7 m, l'altezza della lama più alta? Usa $\tan39^\circ\approx0{,}81$.
>>> soluzione
$4{,}7/0{,}81\approx5{,}8$ m.
:::

::: esercizio La somma delle ombre [base]
Con la luce verticale, i bastoni $(3,1,2)$ e $(1,2,4)$, con la terza coordinata in altezza, hanno per ombra $(3,1,0)$ e $(1,2,0)$. Qual è l'ombra della loro somma? Verifica che è la somma delle ombre.
>>> soluzione
La somma è $(4,3,6)$, con ombra $(4,3,0)$, uguale a $(3,1,0)+(1,2,0)$.
:::

::: esercizio Il punto più vicino [base]
Con la luce verticale, il punto $(2,1,3)$ ha ombra $(2,1,0)$. Calcola la sua distanza dall'ombra e dal punto $(2,5,0)$ del suolo, e spiega con il teorema di Pitagora perché la seconda è maggiore.
>>> soluzione
Dall'ombra dista 3. Da $(2,5,0)$ dista $\sqrt{0+16+9}=5$. Il triangolo con vertici nel punto, nella sua ombra e in $(2,5,0)$ è rettangolo nell'ombra, e l'ipotenusa supera il cateto verticale.
:::
