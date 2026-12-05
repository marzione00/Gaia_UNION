---
id: m13
titolo: Le lamiere della Miniera Duli
sottotitolo: La colonia vuole costruire depositi con le lamiere dei container rimasti in una miniera chiusa; una formula con un radicale dice quanto può essere grande un deposito quadrato, e un vincolo sulla copertura cambia la decisione finale
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: equazioni irrazionali e soluzioni estranee; razionalizzazione; leggi di scala; dominio di un radicale; stima e confronto di radicali
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Razionalizzare: usare una forma equivalente», «Dalla forma esatta a una misura» e «Ripasso e collegamenti»; il caso è di fantasia, con i dati del sito
c-ve: vesc
---
## Il problema {#problema}

La Miniera Duli è stata abbandonata ventisette anni fa, quando il filone di silicati si è esaurito. Portare il minerale in orbita richiedeva di raggiungere la velocità di fuga del pianeta, {{ve|1}} km/s, e il costo aveva superato il valore del carico. Sono rimasti i serbatoi, i container e le macchine ferme. Per la stessa ragione, spedire in orbita quelle lamiere d'acciaio non conviene; riusarle sul pianeta sì.

Il consiglio di {{colonia}} vuole ricavarne depositi per le attrezzature delle spedizioni. Corrado Bentivoglio, il geologo che conosce la miniera, ha fatto l'inventario: smontando i container e scartando le lamiere corrose restano circa 300 metri quadrati di superficie utile. Le pareti dei depositi devono essere alte 2,5 metri. Il pavimento è la roccia stessa, livellata, senza lamiere. Elena Castagnola e la sua classe ricevono il compito di preparare i calcoli per il consiglio.

## Un deposito quadrato {#quadrato}

La prima idea è un unico deposito a pianta quadrata. Indicando con $x$ il lato e con $H=2{,}5$ m l'altezza, servono quattro pareti di area $xH$ ciascuna e un tetto di area $x^2$. Le lamiere disponibili, $S=300\ \text{m}^2$, devono bastare:
$$x^2+4Hx=S.$$
È un'equazione di secondo grado in $x$. Completando il quadrato, $(x+2H)^2=S+4H^2$, e poiché $x+2H$ è positivo si può estrarre la radice senza ambiguità:
$$x=\sqrt{S+4H^2}-2H.$$
Con i numeri, $x=\sqrt{325}-5\approx18{,}03-5\approx13{,}03$ m, e il pavimento misura circa $169{,}7\ \text{m}^2$. L'altra soluzione dell'equazione, $-\sqrt{325}-5$, è negativa e va scartata: un lato non può essere negativo. È lo stesso controllo che si fa con le soluzioni estranee, applicato al significato fisico della variabile.

Nora Buscaglia propone di razionalizzare la formula, moltiplicando e dividendo per la somma $\sqrt{S+4H^2}+2H$:
$$x=\frac{S}{\sqrt{S+4H^2}+2H}.$$
Le due scritture sono equivalenti, ma la seconda ha due vantaggi. Mostra subito che $x$ è positivo per ogni $S>0$, e si calcola bene anche quando $S$ è piccolo: con la prima forma si sottraggono due numeri quasi uguali e si perdono cifre, mentre la seconda evita la sottrazione. Per $S$ molto piccolo la formula razionalizzata dà $x\approx S/(4H)$, cioè quasi tutta la lamiera finisce nelle pareti; per $S$ molto grande dà $x\approx\sqrt S$, cioè conta soprattutto il tetto.

## Uno, due o tre depositi? {#numero}

Un consigliere chiede se non convenga costruire più depositi, uno per ogni spedizione. La classe ripete il calcolo dividendo le lamiere in parti uguali. Con due depositi, ciascuno con 150 metri quadrati, il lato è $\sqrt{175}-5\approx8{,}23$ m e il pavimento totale circa $135\ \text{m}^2$. Con tre depositi da 100 metri quadrati il lato è $\sqrt{125}-5\approx6{,}18$ m e il pavimento totale scende a circa $115\ \text{m}^2$.

La ragione è una legge di scala. Se si vuole la stessa area totale di pavimento $A$, divisa in $n$ quadrati uguali, ciascun quadrato ha lato $\sqrt{A/n}$ e il perimetro totale vale
$$4n\sqrt{\frac An}=4\sqrt n\,\sqrt A.$$
Dividere un deposito in $n$ depositi separati moltiplica le pareti per $\sqrt n$. Con quattro depositi le pareti raddoppiano, con nove triplicano. A parità di lamiere, ogni deposito in più sottrae materiale al tetto, e quindi al pavimento.

## Il vincolo della copertura {#copertura}

La conclusione sembra netta, un unico deposito grande. Corrado però porta un dato che la classe ignorava: le lamiere dei container, senza travi intermedie, reggono una copertura piana soltanto fino a circa 6 metri di luce. Un tetto di 13 metri richiederebbe pilastri e travi, che la colonia non ha. Il vincolo è $x\le6$ m.

Con quel limite i depositi quadrati possono avere al massimo 6 metri di lato. Ciascuno richiede $36+4\cdot2{,}5\cdot6=96$ metri quadrati di lamiera; con 300 metri quadrati se ne costruiscono tre, con un pavimento totale di 108 metri quadrati e un avanzo di 12.

Elena chiede alla classe se il quadrato sia ancora la forma migliore. Il vincolo riguarda soltanto la larghezza: un deposito lungo e stretto, largo 6 m e lungo $L$, rispetta il limite della copertura per qualunque lunghezza. Le lamiere necessarie sono $6L$ per il tetto e $2\cdot2{,}5\cdot(6+L)$ per le pareti, in totale $11L+30$. Ponendo $11L+30=300$ si ottiene $L\approx24{,}5$ m, e il pavimento sale a circa 147 metri quadrati, più di un terzo in più dei tre quadrati. Le pareti interne, se servono, possono essere tende o scaffali.

## Quanto pesa il vincolo {#vincolo}

Il consiglio chiede alla classe che cosa succederebbe se un'analisi più accurata spostasse il limite della copertura. Nora generalizza il calcolo a una larghezza qualsiasi $w$: le lamiere necessarie sono $wL+2H(w+L)$, e uguagliandole a $S$ si ottiene
$$L=\frac{S-2Hw}{w+2H}.$$
Con $w=5$ m il deposito è lungo 27,5 m e il pavimento misura 137,5 metri quadrati; con $w=6$ m, come si è visto, circa 147; con $w=7$ m la lunghezza scende a circa 22,1 m e il pavimento sale a circa 155 metri quadrati. Il pavimento cresce con la larghezza fino al quadrato di 13 metri, che resta il massimo assoluto.

In linguaggio tecnico si dice che il vincolo è attivo: la soluzione migliore sta proprio sul limite, e ogni metro in più di copertura consentita si traduce in pavimento. Per questo vale la pena di chiedere agli ingegneri se il limite di 6 metri sia prudente o preciso. Un vincolo attivo merita una misura accurata; un vincolo lontano dalla soluzione si può stimare grossolanamente.

## La decisione {#decisione}

Il consiglio sceglie il deposito lungo, diviso all'interno in tre settori, uno per spedizione. La classe consegna una nota che riassume il percorso. Senza vincoli, la forma migliore è un unico quadrato, e la formula $x=\sqrt{S+4H^2}-2H$ dice quanto può essere grande. Dividere in più depositi costa pareti in proporzione a $\sqrt n$. Il vincolo della copertura sposta l'ottimo, e una forma allungata, che senza vincolo sarebbe peggiore del quadrato, diventa la migliore.

Elena sottolinea con la classe un aspetto del caso che va oltre i radicali. La matematica ha risposto bene a ogni domanda che le è stata posta, ma la domanda giusta è arrivata da una persona che conosceva le lamiere. Un modello vale quanto i vincoli che contiene.

## Domande di controllo {#controllo}

::: esercizio Con meno lamiere [avanzato]
Se le lamiere utili fossero 200 metri quadrati, con pareti alte 2,5 m, quale sarebbe il lato del deposito quadrato più grande? Verifica il risultato con la formula razionalizzata.
>>> soluzione
Con la prima forma $x=\sqrt{200+25}-5=15-5=10$ m. Con la forma razionalizzata $x=200/(15+5)=10$ m. Il controllo diretto conferma: tetto di 100 m² più pareti per $4\cdot2{,}5\cdot10=100$ m², in totale 200 m². Con il vincolo dei 6 m il lato di 10 m andrebbe però ridotto.
:::

::: esercizio Quattro depositi [avanzato]
Spiega perché quattro depositi quadrati con la stessa area totale di uno solo richiedono pareti di lunghezza doppia, e verifica con un'area totale di 144 metri quadrati.
>>> soluzione
Il perimetro totale è $4\sqrt n\sqrt A$, e per $n=4$ il fattore $\sqrt4=2$ raddoppia le pareti. Con $A=144$: un solo quadrato di lato 12 ha perimetro 48 m; quattro quadrati di lato 6 hanno perimetro $4\cdot24=96$ m, il doppio.
:::

::: esercizio La forma che conviene [avanzato]
Senza il vincolo della copertura, il deposito largo 6 m e lungo 24,5 m sarebbe la scelta migliore? Confronta il suo pavimento con quello del quadrato costruito con la stessa lamiera.
>>> soluzione
Senza vincolo, il quadrato con 300 m² di lamiera ha un pavimento di circa 170 m², contro i circa 147 m² del deposito lungo. A parità di area, la forma allungata ha più pareti, e le pareti consumano lamiera. Il deposito lungo diventa la scelta migliore soltanto quando il quadrato da 13 m è escluso dal limite sulla copertura.
:::
