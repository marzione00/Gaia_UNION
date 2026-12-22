---
id: m09
titolo: Da Archimede a Riemann
sottotitolo: Come entrarono nella matematica le aree, le tangenti e i limiti; i triangoli di Archimede sotto una parabola, gli indivisibili di Cavalieri, le flussioni di Newton e le differenze di Leibniz, la prova di Bolzano per i valori intermedi e le definizioni dell'Ottocento che resero precisi il limite e l'integrale
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: somme di Riemann e integrale; convergenza e tolleranza; continuità e teorema dei valori intermedi; derivata come approssimazione lineare; teorema fondamentale del calcolo
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione»; Archimede, Quadratura della parabola (III secolo a.C.); B. Cavalieri, Geometria indivisibilibus continuorum (1635); I. Newton, trattato sulle flussioni dell'ottobre 1666 e Method of fluxions (scritto nel 1671, pubblicato nel 1736); G. W. Leibniz, «Nova methodus pro maximis et minimis», Acta Eruditorum (ottobre 1684); B. Bolzano, Rein analytischer Beweis (1817); A.-L. Cauchy, Cours d'analyse (1821); B. Riemann, tesi di abilitazione del 1854, pubblicata nel 1868
---
## Gli scafi del primo campo {#campo}

Ventinove anni fa otto persone vissero per alcuni mesi in un campo di moduli prefabbricati, a qualche chilometro dal luogo dove sorge la colonia {{colonia}}. Misurarono il suolo, l'acqua e la radiazione, e scelsero il sito della città. Del campo restano gli scafi dei moduli, contorti e mezzo sepolti dalla polvere. Gilberta Mazzocchi porta la classe al Castrum primae expeditionis per raccontare un'altra lunga preparazione: quella delle idee che oggi si usano per calcolare velocità e aree. Ninfa Bellagamba prende appunti, e accanto a ogni idea segna la domanda che l'ha fatta nascere.

## Triangoli sotto una parabola {#archimede}

Nel terzo secolo a.C. Archimede di Siracusa scrisse all'amico Dositeo una lettera, nota come Quadratura della parabola, in cui calcolava l'area di un segmento di parabola, la regione compresa fra la curva e una corda. Archimede inscriveva nel segmento un triangolo, poi due triangoli più piccoli negli spazi rimasti, poi quattro, e così via. Ogni nuova generazione di triangoli aveva in tutto un quarto dell'area della precedente. L'area cercata era quindi la somma
$$T\Bigl(1+\frac14+\frac1{16}+\frac1{64}+\cdots\Bigr)=\frac43\,T,$$
dove $T$ è l'area del primo triangolo. Archimede evitava le somme infinite. Dimostrava invece che l'area era incompatibile sia con un valore più grande sia con uno più piccolo di $\tfrac43T$, perché ogni differenza, per quanto piccola, sarebbe stata superata dopo un numero sufficiente di passi. È il metodo di esaustione, e Ninfa riconosce la struttura della definizione di limite, con la tolleranza scelta per prima.

## Indivisibili e tangenti {#seicento}

Quasi diciannove secoli dopo, nel 1635, Bonaventura Cavalieri, professore a Bologna, pubblicò la Geometria indivisibilibus continuorum, in cui confrontava aree e volumi attraverso le loro sezioni. Due solidi con sezioni di uguale area a ogni altezza hanno lo stesso volume: il principio che porta il suo nome e che la classe ha usato per il cratere del Lacus ignis Terpe. Il metodo era potente, ma le sue basi apparivano fragili: che cosa voleva dire sommare infinite sezioni prive di spessore?

Nella seconda metà del secolo due matematici trovarono, in modo indipendente, i procedimenti generali per calcolare tangenti e aree e il legame fra le due operazioni. Isaac Newton scrisse nell'ottobre del 1666 un trattato sulle flussioni, le velocità con cui scorrono le grandezze, e nel 1671 un trattato più ampio, pubblicato soltanto nel 1736. Gottfried Wilhelm Leibniz cominciò a lavorare al suo calcolo nel 1674 e pubblicò il primo articolo nell'ottobre del 1684, sulla rivista Acta Eruditorum, con il titolo «Nova methodus pro maximis et minimis». Le notazioni $dx$ e $\int$, che si usano ancora, sono sue. Fra i sostenitori dei due nacque presto una lunga disputa sulla priorità, che esplose nel 1711.

Ninfa nota che entrambi riconobbero che derivare e integrare sono operazioni inverse, il contenuto del teorema fondamentale. Gilberta aggiunge che per più di un secolo il calcolo funzionò benissimo nelle applicazioni, alla meccanica e all'astronomia, mentre le sue fondamenta restavano discusse: le quantità infinitamente piccole venivano trattate ora come diverse da zero, ora come nulle.

Le due notazioni raccontano due modi di pensare. Newton indicava la flussione con un punto sopra la lettera, e pensava a grandezze che scorrono nel tempo, come la posizione di un corpo in moto. Leibniz scriveva $dy/dx$, un rapporto fra differenze piccolissime delle due grandezze, e $\int y\,dx$, una somma di infiniti rettangoli di base $dx$. Ninfa nota che la notazione di Leibniz suggerisce da sola molte regole: la regola della catena sembra una semplificazione di frazioni, $\frac{dz}{dx}=\frac{dz}{dy}\cdot\frac{dy}{dx}$. Gilberta avverte che la somiglianza è utile e ingannevole insieme: $dy$ e $dx$ non sono numeri, e la regola va dimostrata con i limiti, come si è fatto in classe.

## Una prova senza geometria {#bolzano}

All'inizio dell'Ottocento alcuni matematici cercarono di dare al calcolo basi solide. Nel 1817 il praghese Bernard Bolzano pubblicò una «dimostrazione puramente analitica» del teorema dei valori intermedi. Le prove precedenti si appoggiavano su un fatto che sembrava evidente in geometria: una linea continua che passa da un lato all'altro di un'altra deve incontrarla. Bolzano osservò che proprio quel fatto andava dimostrato, e per farlo introdusse una definizione di continuità e un principio sull'esistenza dell'estremo superiore, vicino a quella che oggi si chiama completezza dei reali.

Nel 1821 Augustin-Louis Cauchy pubblicò il Cours d'analyse per gli studenti dell'École polytechnique di Parigi, con definizioni di limite e di continuità che resero sistematico il nuovo rigore. Le formulazioni con $\varepsilon$ e $\delta$ usate oggi si consolidarono più tardi, nelle lezioni che Karl Weierstrass tenne a Berlino nella seconda metà del secolo.

## Le somme di Riemann {#riemann}

Restava l'integrale. Nella tesi di abilitazione del 1854, pubblicata nel 1868, Bernhard Riemann definì l'integrale di una funzione come limite delle somme di rettangoli, con partizioni sempre più fini e punti scelti liberamente in ogni intervallo: la definizione che la classe ha studiato. Riemann voleva sapere quali funzioni, anche molto irregolari, si potessero integrare, e la sua definizione permise di rispondere con precisione. Ninfa osserva che i rettangoli di Riemann somigliano ai triangoli di Archimede: in entrambi i casi l'area si ottiene stringendola fra approssimazioni sempre migliori.

## Che cosa resta {#bilancio}

Le idee del calcolo nacquero da domande concrete: l'area sotto una curva, la tangente a una curva, la velocità di un corpo. Archimede calcolò l'area di un segmento di parabola con il metodo di esaustione; Cavalieri confrontò i volumi attraverso le sezioni; Newton e Leibniz trovarono procedimenti generali e il legame fra derivata e integrale. Il rigore arrivò soltanto nell'Ottocento, con Bolzano, Cauchy, Weierstrass e Riemann, quando le intuizioni geometriche furono sostituite da definizioni basate su tolleranze e limiti. Ninfa conclude che il calcolo fu usato con successo per più di un secolo prima di essere dimostrato.

## Domande di controllo {#controllo}

::: esercizio La somma di Archimede [base]
Verifica che $1+\tfrac14+\tfrac1{16}+\cdots+\tfrac1{4^n}$ tende a $\tfrac43$, calcolando quanto manca a $\tfrac43$ dopo $n$ passi.
>>> soluzione
La somma vale $\frac{1-(1/4)^{n+1}}{1-1/4}=\frac43\bigl(1-4^{-(n+1)}\bigr)$, e a $\tfrac43$ manca $\tfrac13\cdot4^{-n}$, che tende a zero.
:::

::: esercizio Quanti passi per Archimede [base]
Dopo quante generazioni di triangoli l'area inscritta supera il 99,9% dell'area del segmento?
>>> soluzione
La frazione mancante è $4^{-(n+1)}$, se si contano $n+1$ generazioni a partire dal primo triangolo. Serve $4^{-(n+1)}<0{,}001$, cioè $4^{n+1}>1000$: cinque generazioni, perché $4^5=1024$.
:::

::: esercizio Sezioni uguali [medio]
Un cilindro di raggio 1 e altezza 1 e una pila di monete di raggio 1, alta anch'essa 1 in tutto e con le monete spostate di lato l'una rispetto all'altra, hanno lo stesso volume? Quale principio lo garantisce?
>>> soluzione
Sì: a ogni altezza le sezioni sono cerchi di raggio 1, con la stessa area. Il principio di Cavalieri garantisce che i volumi coincidono, pari a $\pi$.
:::

::: esercizio La notazione di Leibniz [medio]
Con $z=y^3$ e $y=1+x^2$, calcola $dz/dx$ con la regola della catena scritta alla Leibniz e controlla sostituendo prima.
>>> soluzione
$\frac{dz}{dy}=3y^2$ e $\frac{dy}{dx}=2x$, quindi $\frac{dz}{dx}=6x(1+x^2)^2$. Sostituendo, $z=(1+x^2)^3$, la cui derivata è $3(1+x^2)^2\cdot2x$, lo stesso risultato.
:::
