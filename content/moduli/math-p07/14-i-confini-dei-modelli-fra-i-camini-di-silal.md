---
id: m14
titolo: I confini dei modelli fra i camini di Silal
sottotitolo: Sei situazioni in cui gli strumenti del percorso smettono di funzionare o richiedono cautela; misure che dipendono dalla stessa causa, una distribuzione senza varianza finita, una catena che oscilla per sempre, la curva normale nelle code, un numero intero scelto a caso e la lentezza del metodo Monte Carlo
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:camini
concetti: legge dei grandi numeri; teorema centrale del limite; catene di Markov e distribuzione stazionaria; paradosso di Bertrand; funzione di distribuzione e densità; metodo Monte Carlo
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Una disuguaglianza che controlla le frequenze», «La curva normale emerge dopo un cambio di scala», «Dipendere soltanto dallo stato presente», «Una corda scelta a caso: il paradosso di Bertrand» e «Calcolare un'area mediante punti casuali»; le misure ai camini sono di fantasia
---
## Pinnacoli con il cappello {#camini}

I camini di Silal sono undici pinnacoli di roccia tenera, alti fino a 23 metri, ciascuno protetto in cima da un cappello di roccia più dura. Finché il cappello resiste la colonna sotto resta in piedi; quando cade, la colonna si consuma in fretta e diventa un cono di detriti. Il vento carico di sabbia scava soprattutto la base, dove i granelli rimbalzano più spesso, e molti pinnacoli si assottigliano verso il basso. Speranza Cavalcanti porta qui la classe dalla colonia {{colonia}} per un ultimo esame degli strumenti: in quali situazioni la legge dei grandi numeri, la curva normale, le catene di Markov e i metodi di simulazione smettono di funzionare?

## Primo limite: undici pinnacoli e un solo vento {#dipendenza}

Zelinda Rocchetti vuole stimare quanto velocemente il vento consuma la base dei pinnacoli. Misura l'assottigliamento in un anno su tutti e undici e fa la media, convinta che l'incertezza si riduca di $\sqrt{11}$ rispetto a una sola misura. Speranza le fa notare che i pinnacoli sono stati colpiti dallo stesso vento: un anno di tempeste li consuma tutti di più, un anno calmo tutti di meno. La parte dell'oscillazione dovuta al vento comune è uguale per tutti, e nessuna media su pinnacoli dello stesso anno la riduce.

La legge dei grandi numeri richiede misure con oscillazioni indipendenti, o almeno poco correlate. Per eliminare l'effetto del vento comune servono molti anni di misure, e anni diversi possono essere considerati quasi indipendenti. Con undici pinnacoli e un solo anno si misura bene la differenza fra i pinnacoli; la velocità media di erosione resta incerta quanto il vento di quell'anno.

## Secondo limite: una media che non si stabilizza {#cauchy}

Sulla cima del pinnacolo più alto è montata una lampada di segnalazione, a 23 metri dal suolo. Una notte la staffa si allenta, e la lampada si inclina ogni volta in una direzione casuale, con un angolo $\theta$ distribuito uniformemente fra la verticale verso il basso e l'orizzontale, da una parte o dall'altra. Il fascio colpisce il suolo, supposto piano, a una distanza $x=23\tan\theta$ dalla base, misurata lungo una retta. La metà delle volte il punto cade entro 23 metri; nel 6 per cento circa dei casi oltre 230 metri, e ogni tanto a chilometri.

Zelinda annota molte posizioni e ne calcola la media, aspettandosi che si stabilizzi vicino a zero per simmetria. La media invece salta in modo irregolare anche dopo migliaia di misure. La distribuzione di $x$ si chiama di Cauchy, e il suo valore atteso manca, perché le code decrescono troppo lentamente. La media di $n$ misure ha esattamente la stessa distribuzione di una misura sola. La disuguaglianza di Chebyshev e la legge dei grandi numeri richiedono una varianza finita, e qui manca. La mediana delle misure, invece, si stabilizza correttamente intorno a zero.

## Terzo limite: una catena che oscilla {#periodica}

Sulla cresta fra due pinnacoli un granello di sabbia viene spinto da raffiche che arrivano, per un certo periodo, alternativamente da ovest e da est, e lo spostano ogni volta sull'altro versante. La catena di Markov che lo descrive scambia i due stati a ogni passo con certezza. La distribuzione $(\frac12;\frac12)$ è stazionaria, eppure un granello partito dal versante ovest si trova a ovest dopo ogni numero pari di raffiche e a est dopo ogni numero dispari: le probabilità oscillano fra 0 e 1 e non convergono.

La convergenza verso la distribuzione stazionaria richiede che i ritorni in uno stato possano avvenire dopo numeri di passi senza un divisore comune maggiore di uno. Basta una piccola probabilità che il granello resti dov'è per rompere la periodicità e ristabilire la convergenza. La frazione di tempo trascorsa su ciascun versante, invece, converge a $\frac12$ anche nella catena periodica: la distribuzione stazionaria conserva il significato di frequenza di lungo periodo.

## Quarto limite: le code della campana {#code}

Negli ultimi decenni i cappelli dei pinnacoli sono caduti in media due volte ogni dieci anni, e Zelinda modella il numero di cadute in un decennio come un conteggio di eventi rari e indipendenti, con media 2 e varianza 2. Vuole la probabilità di almeno sette cadute in un decennio, e usa la curva normale con media 2 e deviazione standard $\sqrt2$, ottenendo circa sette su diecimila. Il calcolo esatto per un conteggio di eventi rari con media 2 dà circa 45 su diecimila, sei volte di più.

La curva normale approssima bene la parte centrale della distribuzione di una somma di molti termini, mentre nelle code l'errore relativo può essere grande. Con una media di 2 il conteggio è molto asimmetrico, perché non può scendere sotto zero e può salire molto, e la campana simmetrica sottostima gli eventi estremi. Proprio le code, in questo caso, interessano a chi deve decidere se mettere in sicurezza il sentiero fra i pinnacoli.

## Quinto limite: un numero scelto a caso {#interi}

Un compagno di Zelinda propone un gioco: scegliere a caso un numero intero positivo, ciascuno con la stessa probabilità, e chiedersi quanto spesso sia pari. Speranza mostra che la richiesta è impossibile. Se ogni intero avesse la stessa probabilità $c$, la somma delle probabilità di tutti gli interi sarebbe infinita per $c>0$ e nulla per $c=0$, mentre deve valere 1. Su un insieme infinito di esiti una probabilità uniforme può mancare del tutto, oppure esistere in più modi, come mostrano le corde di Bertrand.

Si può dare un senso alla domanda in un altro modo: la frazione di numeri pari fra 1 e $N$ tende a $\frac12$ quando $N$ cresce. Questa densità è un limite di frequenze, diverso da una probabilità nel senso del percorso; per esempio, l'additività su infinite parti per essa fallisce.

## Sesto limite: la lentezza della radice {#montecarlo}

Per stimare il volume di detriti di un cono crollato, Zelinda usa il metodo Monte Carlo, che per costruzione ha un errore proporzionale a $1/\sqrt N$. Per una cifra decimale in più servono cento volte più punti; per un errore di un decimillesimo, con una deviazione standard dell'ordine di $0{,}5$ per punto, ne servono circa venticinque milioni. Per un integrale in una sola variabile la regola dei trapezi, con mille punti, raggiunge spesso la stessa precisione, perché il suo errore decresce come $1/N^2$ per funzioni regolari.

Il vantaggio del metodo Monte Carlo emerge in molte dimensioni, dove le griglie regolari richiedono un numero di punti che cresce come una potenza con esponente uguale al numero delle variabili, mentre l'errore della simulazione resta $1/\sqrt N$. Per il cono di detriti, che dipende da tre coordinate, le precisioni dei due metodi sono ancora confrontabili; per problemi con decine di variabili la simulazione è spesso l'unica via.

## Che cosa resta {#bilancio}

I sei limiti indicano le ipotesi da controllare prima di usare ogni strumento: indipendenza delle misure, varianza finita, assenza di periodicità, ampiezza dei conteggi rispetto alle code che interessano, esistenza di una probabilità ben definita sugli esiti, numero di variabili in gioco. Speranza aggiunge che ogni limite ha una via d'uscita: misure in anni diversi, la mediana al posto della media, una piccola probabilità di restare fermi, il calcolo esatto nelle code, le densità, i metodi deterministici in poche dimensioni.

## Domande di controllo {#controllo}

::: esercizio La lampada inclinata [base]
Con la lampada a 23 metri e l'angolo uniforme, qual è la probabilità che il fascio cada entro 23 metri dalla base?
>>> soluzione
Serve $|\tan\theta|\le1$, cioè $|\theta|\le45^\circ$: metà dell'intervallo di 180 gradi. La probabilità è $\frac12$.
:::

::: esercizio Nessuna caduta in un decennio [base]
Per un conteggio di eventi rari con media 2, la probabilità di nessun evento è $e^{-2}$. Quanto vale?
>>> soluzione
$e^{-2}\approx0{,}135$.
:::

::: esercizio Una catena quasi periodica [medio]
Il granello cambia versante con probabilità 0,9 e resta dov'è con probabilità 0,1. Partendo da ovest, scrivi la probabilità di trovarsi a ovest dopo $n$ raffiche.
>>> soluzione
Con $w_{n+1}=0{,}1\,w_n+0{,}9\,(1-w_n)=0{,}9-0{,}8\,w_n$ e punto fisso $\frac12$, si ha $w_n=\frac12+\frac12(-0{,}8)^n$. Le probabilità oscillano attorno a $\frac12$ con ampiezza decrescente e convergono.
:::
