---
id: m10
titolo: L'orologio al quarzo dell'osservatorio Duora
sottotitolo: Lo strumento che dava il tempo alle misure della prima spedizione; un diapason di quarzo che oscilla a 32 768 hertz, il circuito equivalente con cui l'elettronica lo vede, il fattore di qualità di decine di migliaia, la divisione binaria fino al secondo e gli errori dovuti alla tolleranza e alla temperatura
tipo: strumento
livello: applica
minuti: 35
luogo: sito:osservatorio
concetti: oscillazioni forzate e risonanza; larghezza del picco e fattore di qualità; circuito RLC e bilancio di energia; modi normali di oscillatori accoppiati
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «L'impedenza e la risonanza della corrente» e «La larghezza del massimo»; schede tecniche di cristalli commerciali a diapason da 32,768 chilohertz, con tolleranza di 20 parti per milione a 25 gradi, coefficiente di temperatura tipico di 0,034 parti per milione per grado al quadrato, capacità mozionale tipica di 0,0035 picofarad e fattori di qualità tipici fra 30 000 e 90 000; l'orologio dell'osservatorio è di fantasia
---
## Un cronometro sotto la cupola {#scena}

L'osservatorio Duora fu costruito dalla prima spedizione, e da lì si misurarono la durata dell'anno e la distanza del pianeta dalla stella. Quando la colonia {{colonia}} ha costruito un osservatorio proprio, il telescopio è stato trasferito e la cupola, abbandonata, è crollata. Fra i detriti Giacinta Pittaluga ha ritrovato il cronometro che dava il tempo alle osservazioni: una scatola metallica con un display, una batteria scarica e, sulla scheda, un minuscolo cilindro argentato lungo pochi millimetri. Dentro il cilindro c'è un diapason di quarzo, che oscilla 32 768 volte al secondo. Giacinta lo propone alla classe come lo strumento più preciso che si possa tenere in tasca, e chiede di capire da dove venga quella precisione.

## Un diapason che parla con un circuito {#piezo}

Il quarzo è un cristallo piezoelettrico: quando viene deformato compaiono cariche elettriche sulle sue facce, e quando gli si applica una tensione si deforma. Sul diapason sono depositati due elettrodi sottili, e così l'oscillazione meccanica dei rebbi e la corrente nel circuito diventano due aspetti dello stesso fenomeno. Un amplificatore preleva il segnale del cristallo e lo rimanda indietro in fase, fornendo a ogni ciclo l'energia che il cristallo perde. Nel bilancio di energia la sorgente compensa la dissipazione, e l'oscillazione si mantiene con ampiezza costante alla frequenza in cui il cristallo risponde meglio.

La forma a diapason ha una ragione precisa. I due rebbi vibrano in versi opposti, come i carrelli del laboratorio nel modo in opposizione di fase. In questo modo normale il centro di massa resta fermo e la base del diapason quasi non si muove, quindi pochissima energia passa al supporto. È la prima ragione della qualità del cristallo.

## Il circuito equivalente {#equivalente}

Per l'elettronica il cristallo si comporta come un circuito con un resistore, un induttore e un condensatore in serie, detti mozionali perché rappresentano il moto meccanico, con in parallelo una piccola capacità dovuta agli elettrodi. La massa vibrante corrisponde all'induttanza, l'elasticità del quarzo all'inverso della capacità, le perdite alla resistenza. Le schede tecniche di un cristallo commerciale riportano una capacità mozionale di circa 0,0035 picofarad e una resistenza di qualche decina di chiloohm. Dalla condizione di risonanza $\omega_0^2=1/(L_1C_1)$ si ricava l'induttanza:
$$L_1=\frac1{(2\pi\cdot32\,768)^2\cdot3{,}5\cdot10^{-15}}\approx6{,}7\cdot10^3\ \text{henry}.$$
Rosolino Landolfi trova il numero assurdo, perché un induttore di quasi settemila henry sarebbe un oggetto enorme, mentre il cristallo pesa una frazione di grammo. Giacinta spiega che nessun avvolgimento esiste davvero; il numero esprime soltanto quanto il cristallo resiste ai cambiamenti di corrente, attraverso la sua inerzia meccanica.

## Un fattore di qualità enorme {#qualita}

Con una resistenza mozionale di 35 chiloohm il fattore di qualità vale
$$Q=\frac1{R_1}\sqrt{\frac{L_1}{C_1}}\approx\frac{1{,}39\cdot10^9}{3{,}5\cdot10^4}\approx4\cdot10^4.$$
Le schede tecniche riportano valori tipici fra trentamila e novantamila. Il picco di risonanza è largo $f_0/Q$, meno di un hertz su 32 768: il cristallo risponde soltanto in un intervallo di frequenze di poche decine di parti per milione. Se l'amplificatore e i condensatori del circuito cambiano un poco, la frequenza di oscillazione si sposta di pochissimo, perché è il picco stretto del cristallo a fissarla. Clementina Bertolini mette a confronto i fattori di qualità incontrati nel pianeta: circa 4,5 per la piattaforma del porto, 63 per il circuito del faro, decine di migliaia per il quarzo.

## Dal cristallo al secondo {#divisione}

Il numero 32 768 è uguale a $2^{15}$. Un circuito logico elementare, detto divisore per due, produce un impulso ogni due impulsi ricevuti; quindici divisori in cascata portano la frequenza da 32 768 hertz a uno, e il display avanza di un secondo. La scelta di una potenza di due rende la divisione semplice ed economica. La frequenza relativamente bassa riduce il consumo, e un cristallo di queste dimensioni può oscillare per anni con una piccola batteria.

## Gli errori dell'orologio {#errori}

La precisione ha dei limiti, e le schede tecniche li dichiarano. La tolleranza di fabbricazione è tipicamente di 20 parti per milione a 25 gradi. Un errore relativo di $2\cdot10^{-5}$ produce, in un giorno di 86 400 secondi, uno scarto di circa 1,7 secondi, e in un mese di una cinquantina di secondi.

Più insidiosa è la temperatura. Per un cristallo a diapason lo scarto relativo di frequenza segue una parabola rovesciata attorno a una temperatura di inversione vicina a 25 gradi:
$$\frac{\Delta f}f\approx-0{,}034\cdot10^{-6}\,(T-25)^2,$$
con $T$ in gradi. Alla temperatura media del pianeta, 21 gradi, lo scarto è di circa mezza parte per milione, trascurabile. Nella cupola non riscaldata, durante una notte d'inverno a dieci gradi sotto zero, sale a circa 42 parti per milione, e l'orologio perde quasi quattro secondi al giorno. Lo scarto è sempre negativo: qualunque allontanamento dalla temperatura di inversione fa ritardare l'orologio. Giacinta racconta che gli astronomi della spedizione confrontavano il cronometro con i segnali orari del faro radio.

## L'invecchiamento e l'anno del pianeta {#invecchiamento}

C'è un terzo errore, più lento. Con il passare dei mesi il cristallo cambia leggermente, per piccole variazioni del materiale e degli elettrodi e per le tensioni del supporto, e la sua frequenza deriva. Le schede tecniche indicano per il primo anno una deriva massima di circa 3 parti per milione. Sommata per un anno intero, corrisponde a circa un minuto e mezzo.

Rosolino chiede quanto pesassero questi errori sulla misura più importante dell'osservatorio, la durata dell'anno. Giacinta risponde che l'errore relativo dell'orologio passa tale e quale nella durata misurata. Con 20 parti per milione, su 406 giorni, lo scarto sarebbe di circa dodici minuti, cioè due centomillesimi della durata: più che sufficiente per legare l'anno alla distanza dalla stella con la terza legge di Keplero. Per misure di precisione maggiore, come i tempi di passaggio delle stelle al meridiano, gli astronomi correggevano l'orologio ogni sera.

## Che cosa insegna lo strumento {#lezione}

L'orologio al quarzo riunisce quasi tutti i temi del pianeta: un modo normale scelto per non disperdere energia, un oscillatore meccanico che l'elettronica vede come un circuito risonante, un fattore di qualità che rende il picco strettissimo, una sorgente che compensa la dissipazione. La sua precisione nasce dalla larghezza minima della risonanza, e i suoi errori dalle piccole variazioni dei parametri meccanici del cristallo.

::: esercizio Divisori in cascata [base]
Quanti divisori per due servono per ottenere un hertz da un cristallo a 32 768 hertz? E da uno a 4 194 304 hertz?
>>> soluzione
$32\,768=2^{15}$, quindi quindici divisori; $4\,194\,304=2^{22}$, quindi ventidue.
:::

::: esercizio Lo scarto di un mese [base]
Un orologio ha un errore relativo costante di 12 parti per milione. Quanti secondi accumula in 30 giorni?
>>> soluzione
$12\cdot10^{-6}\cdot30\cdot86\,400\approx31$ secondi.
:::

::: esercizio Un cristallo con più perdite [medio]
Con la stessa capacità mozionale di 0,0035 picofarad e una resistenza di 50 chiloohm, calcola il fattore di qualità e la larghezza del picco in hertz.
>>> soluzione
L'induttanza resta circa 6740 henry e $\sqrt{L_1/C_1}\approx1{,}39\cdot10^9$ ohm; $Q\approx1{,}39\cdot10^9/5\cdot10^4\approx2{,}8\cdot10^4$, larghezza $32\,768/(2{,}8\cdot10^4)\approx1{,}2$ hertz.
:::
