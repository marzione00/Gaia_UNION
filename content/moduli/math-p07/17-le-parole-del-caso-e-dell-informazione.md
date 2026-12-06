---
id: m17
titolo: Le parole del caso e dell'informazione
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dal valore atteso al metodo Monte Carlo, con il significato di ogni termine, un esempio preso dai luoghi visitati e l'equivoco più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: valore atteso e linearità; varianza e indipendenza; passeggiata aleatoria; polinomi generatori e convoluzione; disuguaglianza di Chebyshev; legge dei grandi numeri; teorema centrale del limite; catene di Markov e distribuzione stazionaria; aggiornamento bayesiano e probabilità predittiva; bit e codici di lunghezza fissa; autoinformazione ed entropia; codici prefissi e algoritmo di Huffman; disuguaglianza di Kraft e limite dell'entropia; divergenza relativa; paradosso di Bertrand; funzione di distribuzione e densità; modelli di campionamento e simulazione; metodo Monte Carlo
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi da «Valore atteso e varianza come medie del modello» a «Calcolare un'area mediante punti casuali»
---
Zelinda Rocchetti ha tenuto per tutto il percorso un quaderno in cui, accanto a ogni termine nuovo, scriveva il luogo in cui lo aveva incontrato e l'errore che aveva rischiato di commettere. Con Speranza Cavalcanti ne ha ricavato trenta voci per la scuola della colonia {{colonia}}: ciascuna dà il significato del termine, un esempio tratto dal pianeta e, quando serve, l'equivoco da evitare.

## Come sono ordinate le voci {#ordine}

I cinque gruppi seguono il cammino del percorso, dalle medie di una sola variabile fino alle simulazioni. Il primo raccoglie i termini che descrivono il centro e la dispersione, il secondo quelli delle somme di molte prove, il terzo i modelli che cambiano nel tempo o con i dati. Il quarto riguarda l'informazione e i codici, il quinto le probabilità su insiemi infiniti e il calcolo con numeri casuali. Ogni voce usa soltanto termini spiegati prima di lei, nello stesso gruppo o in uno precedente.

## Centro e dispersione {#medie}

**Valore atteso.** La media dei valori di una variabile, pesati con le loro probabilità. Per un dado vale $7/2$, un risultato che nessun lancio può dare: il valore atteso descrive la media di molte prove, e il singolo esito può esserne lontano.

**Linearità del valore atteso.** La proprietà per cui la media di una somma è la somma delle medie, anche per variabili dipendenti. Permette di contare i pannelli difettosi del nodo di comando sommando quaranta contributi di 0,15, o le perforazioni attese della colonia sommando superfici e anni.

**Varianza.** La media del quadrato dello scarto dalla media. Misura la dispersione in unità al quadrato: per una prova che riesce con probabilità $p$ vale $p(1-p)$. Raddoppiare una variabile ne quadruplica la varianza.

**Deviazione standard.** La radice della varianza, espressa nelle stesse unità della variabile. Per il conteggio dei fotoni dell'osservatorio Semar è circa la radice della media: 10 fotoni attesi oscillano tipicamente di circa 3.

**Indipendenza.** Due variabili sono indipendenti se la probabilità di ogni coppia di valori è il prodotto delle probabilità. Due sensori montati sullo stesso circuito, come nell'avamposto Isli, possono sembrare separati e sbagliare insieme.

**Covarianza.** La media del prodotto degli scarti di due variabili, $E[XY]-E[X]E[Y]$. Compare nella varianza di una somma e si annulla per variabili indipendenti. Le carote vicine della miniera Tori avevano covarianza positiva, e valevano meno del loro numero.

## Somme di molte prove {#somme}

**Passeggiata aleatoria.** La posizione di chi fa passi casuali indipendenti, sommati uno dopo l'altro. Dopo $n$ passi la media cresce come $n$ e la dispersione come $\sqrt n$: il granello delle barcane di Osrin è dominato dal caso per pochi giorni e dal vento per molti.

**Polinomio generatore.** Il polinomio i cui coefficienti sono le probabilità dei valori di una variabile intera. La derivata in 1 dà la media, la derivata seconda permette di ricavare la varianza. Un polinomio con coefficienti negativi, o con somma diversa da uno, descrive una variabile impossibile.

**Convoluzione.** L'operazione che dà la distribuzione della somma di due variabili indipendenti, sommando i prodotti delle probabilità delle coppie compatibili. Corrisponde al prodotto dei polinomi generatori, come per le crepe contate dai due sensori sotto il monolite Osza.

**Disuguaglianza di Chebyshev.** La stima $P(|X-\mu|\ge\varepsilon)\le\sigma^2/\varepsilon^2$. Vale per ogni variabile con varianza finita ed è spesso molto prudente. Un limite maggiore di 1, come quello calcolato per l'evaporazione dell'avamposto Isli, è vero ma privo di contenuto.

**Legge dei grandi numeri.** L'affermazione per cui la frequenza di un evento in molte prove indipendenti si avvicina alla sua probabilità. Riguarda le frequenze: il numero assoluto di successi in eccesso può crescere, e una serie lunga di giorni limpidi non chiama la polvere.

**Teorema centrale del limite.** Il risultato per cui la somma di molti termini indipendenti con varianza finita, riportata a media zero e deviazione standard uno, segue la curva normale. Descrive bene il centro della distribuzione; nelle code, come per le cadute dei cappelli dei camini di Silal, l'errore relativo può essere grande.

## Modelli che cambiano {#modelli}

**Catena di Markov.** Una successione di stati in cui la probabilità del prossimo dipende soltanto dal presente. Il cielo delle serre di Isca, limpido o polveroso, ne è un esempio. La proprietà riguarda il modello, che si può controllare con i dati come alla stazione Lira.

**Matrice di transizione.** La tabella delle probabilità di passare da uno stato a ciascun altro; ogni riga somma a uno. Si stima dividendo i conteggi delle coppie di stati consecutivi per i totali delle righe. Sommare per colonne dà un risultato privo di significato.

**Distribuzione stazionaria.** Una distribuzione degli stati che la matrice lascia invariata, $\pi P=\pi$. Per il cielo di Isca è $(0{,}6;0{,}4)$. Stazionarie sono le probabilità complessive: i singoli passaggi fra gli stati continuano, come i traccianti nei poligoni di Fenpe.

**Periodicità.** La situazione in cui i ritorni in uno stato avvengono soltanto dopo multipli di un intero maggiore di uno. In una catena periodica, come il granello che cambia versante a ogni raffica, le probabilità oscillano e non convergono, anche se esiste una distribuzione stazionaria.

**Aggiornamento bayesiano.** Il calcolo della probabilità di un'ipotesi dopo un'osservazione, con la formula di Bayes. Nelle serre di Isca ogni seme germogliato moltiplica per tre le quote del lotto buono. Con le frequenze di base trascurate, un test sui semi sembra molto più affidabile di quanto sia.

**Probabilità predittiva.** La probabilità del prossimo esito, ottenuta facendo la media sulle ipotesi ancora possibili, pesate con le loro probabilità aggiornate. Dopo due germogli e un fallimento vale $5/8$, diversa dalla probabilità $3/4$ che il lotto sia buono.

## Informazione e codici {#codici}

**Bit.** L'unità di informazione corrispondente a una scelta fra due possibilità. Per distinguere $N$ messaggi con parole di uguale lunghezza servono $\lceil\log_2N\rceil$ bit: due per i quattro stati della crosta dell'avamposto Seli, tre per cinque stati.

**Autoinformazione.** La quantità $\log_2(1/p)$ associata a un esito di probabilità $p$. Misura quanto l'esito era inatteso nel modello adottato: un allarme raro porta molta informazione, e un allarme quotidiano poca, qualunque sia la loro importanza pratica.

**Entropia.** La media delle autoinformazioni di una sorgente. Vale $7/4$ bit per gli stati della crosta di Seli, zero per una sorgente che ripete sempre lo stesso simbolo, $\log_2m$ per $m$ esiti equiprobabili. È il limite inferiore per la lunghezza media di ogni codice prefisso.

**Codice prefisso.** Un codice in cui nessuna parola è l'inizio di un'altra, e che si legge quindi senza separatori. Il codice 0, 10, 110, 111 lo è; il codice 0, 1, 01 dei registri di Isli è ambiguo.

**Algoritmo di Huffman.** Il procedimento che costruisce un codice prefisso di lunghezza media minima unendo ripetutamente i due simboli meno probabili. Per la sonda Elpa dà 1,75 bit per differenza di pressione. È ottimo fra i codici simbolo per simbolo, e codificare blocchi di simboli può fare meglio.

**Disuguaglianza di Kraft.** La condizione $\sum_i2^{-\ell_i}\le1$ sulle lunghezze delle parole di un codice prefisso binario, che è anche sufficiente per costruirne uno. Le lunghezze 1, 1, 2 la violano, e nessun codice prefisso con tre parole può averle.

## Infinito e simulazione {#simulazione}

**Divergenza relativa.** La quantità $\sum_ip_i\log_2(p_i/q_i)$, maggiore o uguale a zero e nulla soltanto per distribuzioni uguali. Misura il costo, in bit per simbolo, di un codice ideale tarato su $q$ e usato su dati con distribuzione $p$. Scambiando le due distribuzioni il valore cambia.

**Paradosso di Bertrand.** Le tre risposte, $1/3$, $1/2$ e $1/4$, alla stessa domanda su una corda scelta a caso in un cerchio. La parola «a caso» va sostituita con la descrizione del procedimento, come mostrano le bacchette lanciate nella miniera Soldu.

**Funzione di distribuzione.** La funzione $F(t)=P(X\le t)$, crescente da 0 a 1. Confronta modelli diversi senza fissare una soglia: per la distanza di una corda dal centro vale $t$, $t^2$ o $\frac2\pi\arcsin t$ secondo il procedimento.

**Densità.** La derivata della funzione di distribuzione, cioè la probabilità per unità di lunghezza. Può superare 1 e perfino crescere senza limite vicino a un estremo; il valore di una densità in un punto non è la probabilità di quel punto, che per una variabile continua è zero.

**Campionamento.** La generazione di esiti casuali con una distribuzione stabilita, a partire da numeri uniformi. Per un punto uniforme nel disco il raggio va preso come $\sqrt U$: usando $U$ i punti si affollano al centro.

**Metodo Monte Carlo.** Il calcolo di una quantità attraverso la frequenza di esiti casuali, come l'area dell'aiuola di Ercolino Sgambati o il valore di $\pi$. L'errore decresce come $1/\sqrt N$: per una cifra in più servono cento volte più punti.

## Per verificare le voci {#verifica}

::: esercizio Due voci da distinguere [base]
Spiega con un esempio del pianeta la differenza fra la probabilità che il lotto di semi sia buono e la probabilità predittiva del prossimo germoglio.
>>> soluzione
Dopo due germogli e un fallimento, la probabilità che il lotto sia buono è $3/4$. La probabilità predittiva del prossimo germoglio è $\frac34\cdot\frac34+\frac14\cdot\frac14=\frac58$, perché anche un lotto buono fallisce un seme su quattro e un lotto scadente ne fa germogliare uno su quattro.
:::

::: esercizio La voce che serve [base]
Un tecnico somma le deviazioni standard di cento pose indipendenti del contatore di fotoni. Quale voce del glossario indica l'errore, e quale deviazione standard avrebbe dovuto ottenere partendo da 3,2 fotoni per posa?
>>> soluzione
Le voci di indipendenza e varianza: per pose indipendenti si sommano le varianze. La varianza totale è $100\cdot3{,}2^2\approx1000$, e la deviazione standard circa 32, invece di 320.
:::
