---
id: m13
titolo: La chiusura della miniera Tori
sottotitolo: Caso di studio sulla decisione di chiudere una miniera di silicati, ricostruita con le carote di sondaggio dell'ultimo anno; la media di un campione e il suo errore, Chebyshev e la curva normale, il confronto bayesiano fra un filone ancora sfruttabile e uno esaurito, e il peso della correlazione fra carote vicine
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: valore atteso e linearità; varianza e indipendenza; disuguaglianza di Chebyshev; teorema centrale del limite; aggiornamento bayesiano e probabilità predittiva; modelli di campionamento e simulazione
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Valore atteso e varianza come medie del modello», «Una disuguaglianza che controlla le frequenze», «La curva normale emerge dopo un cambio di scala» e «Aggiornare un'ipotesi dopo ogni osservazione»; i sondaggi, i tenori e i costi sono di fantasia
---
## Macchine ferme in una galleria {#miniera}

La miniera Tori fu chiusa undici anni fa, quando il filone di silicati per il vetro e i semiconduttori sembrò esaurito. Spedire il minerale lontano dal pianeta richiede di raggiungere la velocità di fuga, 12 chilometri al secondo, e con un filone povero il costo del trasporto superava il valore del carico. Nelle gallerie sono rimasti serbatoi vuoti, container accatastati e macchine che nessuno ha più acceso. Vitaliano Scognamiglio, che oggi dirige la miniera Soldu, all'epoca era un giovane tecnico della Tori e ha conservato i registri dei sondaggi. Speranza Cavalcanti propone alla classe di ricostruire la decisione con gli strumenti del percorso, per capire se fu presa per le ragioni giuste.

## I dati dell'ultimo anno {#dati}

Per anni il tenore del filone, cioè la frazione di silicato utilizzabile in una carota di sondaggio, era stato in media 0,30, con una deviazione standard di 0,12 da una carota all'altra. Per coprire i costi serviva un tenore medio di almeno 0,22. Nell'ultimo anno i tecnici prelevarono 40 carote dal fronte di scavo, e la media risultò 0,19. Zelinda Rocchetti riassume la domanda: un campione di 40 carote con media 0,19 basta a concludere che il tenore vero è sceso sotto la soglia?

Se le carote fossero indipendenti, la media avrebbe deviazione standard $0{,}12/\sqrt{40}\approx0{,}019$. Lo scarto dalla soglia, 0,03, varrebbe circa 1,6 deviazioni standard, e lo scarto dal tenore storico, 0,11, quasi sei.

## Due stime della sorpresa {#sorpresa}

La disuguaglianza di Chebyshev dà la garanzia più prudente: se il tenore vero fosse 0,22, la probabilità di una media lontana almeno 0,03 sarebbe al massimo
$$\frac{0{,}12^2}{40\cdot0{,}03^2}=0{,}4.$$
Una garanzia così debole lascia la questione aperta. Con 40 carote la media è una somma di molti termini, e la curva normale ne descrive bene la distribuzione: la probabilità di una media pari o inferiore a 0,19 con un tenore vero di 0,22 è circa 0,057. Il risultato è sospetto, eppure capiterebbe per caso una volta su diciotto circa.

## Due ipotesi a confronto {#bayes}

Il consiglio della miniera ragionò in modo diverso, e Vitaliano ne ricorda il verbale. I geologi avevano formulato due ipotesi: il filone poteva essere ancora sfruttabile, con un tenore medio di 0,26 nella zona di scavo, oppure esaurito, con un tenore di 0,16. Prima dei sondaggi giudicavano la prima ipotesi più probabile, con probabilità 0,7. Il dato da valutare era la media osservata di 0,19.

Con la curva normale e la deviazione standard di 0,019, il rapporto fra le verosimiglianze delle due ipotesi è
$$\frac{\exp\!\big(-(0{,}19-0{,}16)^2/(2\cdot0{,}019^2)\big)}{\exp\!\big(-(0{,}19-0{,}26)^2/(2\cdot0{,}019^2)\big)}\approx255$$
a favore dell'esaurimento. Moltiplicato per le quote iniziali, $0{,}3/0{,}7$, dà quote di circa 110 a 1, cioè una probabilità del filone sfruttabile inferiore all'uno per cento. Il consiglio aveva stimato che un altro anno di scavo sarebbe costato una unità di bilancio e, con un filone ancora sfruttabile, ne avrebbe rese tre; conveniva continuare soltanto con una probabilità del filone sfruttabile superiore a un terzo. Con meno dell'uno per cento la chiusura era la scelta ovvia.

## Carote troppo vicine {#correlazione}

Zelinda chiede dove fossero state prelevate le carote. Vitaliano risponde che venivano tutte dal fronte di scavo, a pochi metri l'una dall'altra, perché perforare più lontano costava troppo. Speranza riconosce il punto debole del ragionamento. Carote vicine attraversano la stessa porzione di roccia, e i loro tenori tendono a essere simili: se una è povera, lo sono probabilmente anche le vicine. La varianza della media di carote correlate contiene i termini di covarianza, che il calcolo precedente aveva ignorato.

Speranza ipotizza una correlazione di 0,2 fra due carote qualunque del campione. La varianza della media diventa
$$\frac{0{,}12^2}{40}\big(1+39\cdot0{,}2\big)\approx0{,}0032,$$
con una deviazione standard di circa 0,056, tre volte quella del calcolo indipendente. Le 40 carote valgono quanto circa quattro carote e mezzo indipendenti. Con questa deviazione standard il rapporto fra le verosimiglianze scende a circa 1,9, le quote a favore dell'esaurimento a circa 0,8, e la probabilità del filone sfruttabile sale a circa 0,55, sopra la soglia di un terzo. Con i dati di allora, e con una correlazione modesta, la decisione corretta sarebbe stata continuare a scavare, oppure prelevare carote più lontane prima di decidere.

## Che cosa accadde dopo {#dopo}

Tre anni dopo la chiusura, una squadra di prospezione della colonia {{colonia}} perforò sei carote lungo il prolungamento del filone, a centinaia di metri l'una dall'altra, abbastanza lontane da poterle trattare come indipendenti. La media fu 0,15, con una deviazione standard della media di $0{,}12/\sqrt6\approx0{,}049$. Partendo dalle quote corrette dopo i sondaggi del fronte, circa 0,8 a favore dell'esaurimento, il nuovo rapporto fra le verosimiglianze, circa 12, porta le quote a circa 10 a 1, e la probabilità del filone sfruttabile a circa il 9 per cento. Il filone era davvero esaurito.

Vitaliano commenta che la miniera chiuse al momento giusto per una ragione sbagliata. Speranza distingue l'esito dalla qualità della decisione: una decisione si giudica dalle informazioni disponibili e dal modo in cui furono usate, e quella del consiglio trattò come indipendenti misure che non lo erano, attribuendo ai dati una sicurezza che non avevano. Con un esito diverso, lo stesso errore avrebbe fatto abbandonare un filone ricco.

## Che cosa il caso insegna {#lezione}

La classe raccoglie tre lezioni. La prima riguarda il campionamento: il numero di misure conta meno della loro indipendenza, e carote prelevate vicine possono valere molto meno del loro numero. La seconda riguarda gli strumenti: Chebyshev dà garanzie sicure e deboli, la curva normale dà stime precise sotto ipotesi più forti, e l'aggiornamento bayesiano combina i dati con le conoscenze iniziali. La terza riguarda le decisioni: il valore atteso di un'azione dipende dalle probabilità delle ipotesi, e un errore nella varianza può capovolgere la scelta.

## Domande di controllo {#controllo}

::: esercizio La media di cento carote [base]
Con carote indipendenti e deviazione standard 0,12, quale deviazione standard ha la media di cento carote?
>>> soluzione
$0{,}12/\sqrt{100}=0{,}012$.
:::

::: esercizio La dimensione efficace [medio]
Con una correlazione di 0,1 fra due carote qualunque, a quante carote indipendenti equivalgono 40 carote correlate? E 400?
>>> soluzione
La dimensione efficace è $n/(1+(n-1)\rho)$: per 40 carote $40/4{,}9\approx8{,}2$, per 400 carote $400/40{,}9\approx9{,}8$. Aumentare le carote vicine serve poco: la dimensione efficace non supera mai $1/\rho=10$.
:::

::: esercizio La soglia della decisione [medio]
Con un costo di una unità e un guadagno di tre unità in caso di filone sfruttabile, per quale probabilità del filone sfruttabile il valore atteso di continuare è positivo?
>>> soluzione
Il valore atteso è $3p-1$, positivo per $p>1/3$.
:::
