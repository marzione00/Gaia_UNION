---
id: m04
titolo: Le vasche delle Terrazze di Danor
sottotitolo: Un'analogia per l'integrale e il teorema fondamentale; le vasche di travertino come gradini che approssimano un pendio, la somma dei salti che ricostruisce il dislivello, il bordo che cresce sommando velocità di deposito, e i punti in cui l'immagine smette di funzionare
tipo: analogia
livello: base
minuti: 35
luogo: raro:travertino
concetti: somme di Riemann e integrale; teorema fondamentale del calcolo; derivata come approssimazione lineare
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «Rettangoli, sezioni e integrale di Riemann» e «Il teorema fondamentale e le primitive»; formazione del travertino per perdita di anidride carbonica; le misure delle vasche sono di fantasia
---
## Nove vasche sul pendio {#vasche}

Le Terrazze di Danor sono nove vasche di travertino disposte a gradini lungo un pendio, ciascuna più bassa della precedente. L'acqua sotterranea che le alimenta è ricca di anidride carbonica e scioglie il calcare delle rocce che attraversa. Quando sgorga, perde parte del gas, e il carbonato di calcio disciolto si deposita. Il deposito cresce più in fretta sui bordi, dove l'acqua scorre veloce e perde più gas, e così i bordi si alzano e le vasche restano piene. Gilberta Mazzocchi porta la classe della colonia {{colonia}} sulle terrazze, con la maschera e una stadia, e propone di usarle come immagine di due idee del calcolo.

Ninfa Bellagamba e i compagni misurano ogni vasca: la larghezza lungo il pendio e il salto fra la sua superficie e quella della vasca successiva. Le vasche sono larghe circa 3 m ciascuna, e i nove salti, dall'alto in basso, valgono 0,9, 0,8, 0,8, 0,7, 0,7, 0,6, 0,6, 0,5 e 0,4 m.

## Gradini e pendenza {#gradini}

In sezione le terrazze sono una scala: tratti orizzontali, le superfici dell'acqua, separati da salti verticali, i bordi. Il pendio su cui poggiano è invece una curva continua. Gilberta chiede di confrontare le due cose. Ogni gradino ha una larghezza e un salto, e il rapporto fra salto e larghezza è una pendenza media del pendio in quel tratto: 0,30 per la prima vasca, circa 0,13 per l'ultima. Il pendio è più ripido in alto e più dolce in basso.

Se le vasche fossero il doppio, ciascuna larga la metà, la scala seguirebbe il pendio più da vicino, e i rapporti fra salto e larghezza si avvicinerebbero alla pendenza del pendio in ogni punto. Con vasche sempre più strette, i rapporti tenderebbero alla derivata del profilo. È l'immagine della derivata come limite di rapporti incrementali, letta nella pietra.

## La somma dei salti è il dislivello {#somma}

Ninfa somma i nove salti e ottiene 6,0 m. Poi misura con la stadia il dislivello fra la superficie della prima vasca e il piede del bordo dell'ultima, e trova lo stesso numero. La coincidenza ha una ragione precisa: ogni salto è la differenza fra due superfici successive, e sommandoli tutte le superfici intermedie si cancellano, come nei termini di una somma telescopica. Resta la differenza fra la prima e l'ultima.

Gilberta traduce in simboli. Se $f$ è il profilo del pendio e le vasche dividono il tratto da $a$ a $b$ in parti di larghezza $\Delta x$, ogni salto è circa la pendenza per la larghezza, $f'(x_k)\,\Delta x$, e la somma dei salti è una somma di Riemann della derivata. Quando le vasche diventano sempre più strette, la somma tende all'integrale della derivata, e la cancellazione dei termini intermedi resta esatta a ogni passo:
$$\int_a^b f'(x)\,dx=f(b)-f(a).$$
È il teorema fondamentale del calcolo: sommare le variazioni locali restituisce la variazione totale. Ninfa osserva che il dislivello si può misurare in due modi, sommando i salti uno per uno o confrontando soltanto i due estremi, e che il teorema garantisce che i due modi danno lo stesso risultato.

## Il bordo che cresce {#bordo}

La seconda immagine riguarda il tempo. Olimpia Sbaraglia, la vulcanologa, ha misurato per anni la crescita del bordo della terza vasca: in media qualche millimetro all'anno, più in fretta nelle stagioni in cui la sorgente porta più acqua. La velocità di deposito cambia, e l'altezza guadagnata dal bordo in un periodo è la somma, istante per istante, della velocità per il tempo trascorso: un integrale.

Olimpia aggiunge un dettaglio che rende l'immagine precisa. Se in una stagione la portata della sorgente raddoppia per un mese, il bordo cresce di più in quel mese; ma l'altezza totale dopo dieci anni dipende soltanto dalla somma di tutte le crescite, qualunque sia l'ordine in cui sono avvenute. L'accumulazione dimentica l'ordine e conserva il totale. Al contrario, la velocità di deposito in un certo istante si ricava dall'altezza del bordo soltanto guardando come questa cambia attorno a quell'istante: è la derivata della funzione accumulata.

Ninfa propone di usare le terrazze anche al contrario. Se si conoscesse soltanto l'altezza del bordo anno per anno, si potrebbe ricostruire la velocità di deposito guardando di quanto cresce il bordo da un anno all'altro: è il rapporto incrementale, e al limite la derivata. Le due operazioni, sommare le crescite per avere l'altezza e confrontare le altezze per avere la crescita, sono una l'inversa dell'altra. Olimpia nota che nella pratica la seconda è più delicata: le misure dell'altezza hanno un errore di qualche millimetro, simile alla crescita di un anno, e la velocità ricavata da due misure vicine è molto incerta, mentre la somma di molte crescite è affidabile.

## Dove l'immagine cede {#limiti}

Gilberta chiede di trovare i punti in cui l'analogia smette di funzionare. Il primo è la grandezza dei gradini: le vasche non possono diventare arbitrariamente strette, e la loro scala resta sempre una scala, mentre il limite che definisce l'integrale richiede suddivisioni sempre più fini. Il secondo riguarda il segno: nel pendio ogni salto scende, mentre un integrale può sommare anche contributi negativi, come una salita, e i contributi di segno opposto possono annullarsi. Il terzo è la regolarità: il teorema fondamentale chiede una derivata continua, e un pendio con una parete verticale, dove la pendenza è infinita, sfugge all'immagine.

Ninfa trova un quarto limite. Le superfici dell'acqua sono orizzontali per la gravità, e la scala delle vasche approssima sempre il pendio dal basso o dall'alto in modo determinato dalla fisica, mentre nelle somme di Riemann i punti in cui si calcola la funzione si possono scegliere liberamente. Gilberta conferma: proprio l'indipendenza dalla scelta dei punti è ciò che rende l'integrale ben definito, e le vasche ne mostrano un solo caso.

## Che cosa resta {#bilancio}

Una scala di vasche approssima un pendio come una somma di rettangoli approssima l'area sotto una curva, e restringendo le vasche i rapporti fra salto e larghezza tendono alla derivata del profilo. La somma dei salti è il dislivello totale, perché i termini intermedi si cancellano: è il teorema fondamentale, che lega l'integrale della derivata alla differenza dei valori agli estremi. L'altezza di un bordo che cresce è l'integrale della velocità di deposito. L'immagine non contiene i contributi negativi, il limite delle suddivisioni infinitamente fini e la libertà nella scelta dei punti.

## Domande di controllo {#controllo}

::: esercizio La pendenza media [base]
Con i dati delle vasche, qual è la pendenza media del pendio su tutto il tratto delle terrazze?
>>> soluzione
Il dislivello è 6,0 m su $9\cdot3=27$ m di larghezza: la pendenza media è $6{,}0/27\approx0{,}22$.
:::

::: esercizio Vasche più strette [base]
Se il profilo del pendio fosse $f(x)=0{,}01\,x^2$ in metri, con $x$ da 0 a 30, quanto varrebbe il dislivello totale? Verificalo come integrale della derivata.
>>> soluzione
$f(30)-f(0)=9$ m. La derivata è $0{,}02\,x$, e $\int_0^{30}0{,}02\,x\,dx=0{,}01\cdot30^2=9$ m.
:::

::: esercizio Il bordo in dieci anni [medio]
Il bordo di una vasca cresce di 3 mm all'anno per sette anni e di 6 mm all'anno per tre anni. Di quanto è cresciuto in dieci anni? Cambierebbe qualcosa se i tre anni più rapidi fossero i primi?
>>> soluzione
$7\cdot3+3\cdot6=39$ mm. L'ordine è indifferente: il totale è la somma delle crescite, cioè l'integrale della velocità sul periodo.
:::
