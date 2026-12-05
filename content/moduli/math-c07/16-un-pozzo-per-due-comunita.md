---
id: m16
titolo: Un pozzo per due comunità
sottotitolo: La colonia e il villaggio vogliono un pozzo comune vicino alle Terrazze di Ulcor; l'asse di un segmento descrive i punti alla stessa distanza dalle due comunità, una circonferenza delimita la falda, e la scelta finale fra due rami separati e un solo innesto nella condotta esistente spetta alle persone
tipo: societa
livello: base
minuti: 30
luogo: raro:travertino
concetti: asse di un segmento; luogo geometrico; distanza fra due punti; distanza di un punto da una retta; posizione di una retta rispetto a una circonferenza
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Coordinate, distanze e punti medi», «Equazioni di luoghi e appartenenza», «Distanza di un punto da una retta» e «Circonferenze: distanza costante»; le coordinate e le distanze sono di fantasia
---
## Le terrazze e la falda {#terrazze}

Le Terrazze di Ulcor sono otto vasche di travertino disposte a gradini lungo un pendio. Le alimenta un'acqua sotterranea carica di anidride carbonica, che lungo il percorso scioglie il calcare; quando l'acqua esce all'aperto il gas si libera e il carbonato di calcio si deposita, più in fretta sui bordi delle vasche. Sotto le terrazze c'è dunque una falda, e nella stagione secca la colonia {{colonia}} e il {{villaggio}} hanno deciso di scavare insieme un pozzo per attingervi.

Noralu, che per il villaggio segue già i lavori della condotta d'acqua, ed Ercole Canossa, per la colonia, riportano i dati sulla mappa usata per la condotta, con le coordinate in metri. La stazione di pompaggio della colonia sta in $P(100,50)$, la cisterna del villaggio in $C(700,850)$, e la condotta esistente segue il segmento $PC$, sulla retta $4x-3y-250=0$. La sorgente principale delle terrazze sta in $S(800,300)$.

## Le condizioni del pozzo {#condizioni}

Saverio Lambertini, che conosce la geologia della zona, fissa due condizioni. La falda si raggiunge a profondità ragionevole entro 200 metri dalla sorgente: il pozzo deve stare dentro la circonferenza di centro $S$ e raggio 200. Per proteggere le terrazze, che crescono soltanto se l'acqua continua a sgorgare, il pozzo deve restare ad almeno 100 metri da $S$. La zona ammessa è quindi una corona circolare.

Resta una terza condizione, che riguarda il modo di dividere il lavoro, e su questa le due comunità discutono due proposte.

## Prima proposta: alla stessa distanza {#equidistanza}

Noralu propone che ognuna delle due comunità posi un proprio ramo dal pozzo ai propri impianti, e che i due rami abbiano la stessa lunghezza, perché il lavoro sia diviso in parti uguali. I punti alla stessa distanza da $P$ e da $C$ formano l'asse del segmento $PC$, la retta perpendicolare al segmento nel suo punto medio. Il punto medio è $M(400,450)$; il segmento ha pendenza $\tfrac43$, quindi l'asse ha pendenza $-\tfrac34$:

$$y-450=-\frac34\,(x-400)\quad\Longleftrightarrow\quad 3x+4y-3000=0.$$

Fulvio Gherardesca verifica l'equazione con il punto medio: $3\cdot400+4\cdot450=3000$.

La distanza della sorgente dall'asse vale $|3\cdot800+4\cdot300-3000|/5=600/5=120$ metri. L'asse passa dunque fuori dal cerchio protetto di raggio 100 e attraversa il cerchio della falda. Il piede della perpendicolare da $S$ all'asse è $H(728,204)$; per il teorema di Pitagora, l'asse resta dentro il cerchio della falda per $\sqrt{200^2-120^2}=160$ metri da una parte e dall'altra di $H$. Gli estremi di questo tratto sono $(600,300)$ e $(856,108)$.

Più il pozzo è vicino al punto medio $M$, più corti sono i rami. Il punto ammesso più vicino a $M$ è $W(600,300)$, e da lì

$$|WP|=\sqrt{500^2+250^2}\approx559\ \text{m},\qquad |WC|=\sqrt{100^2+550^2}\approx559\ \text{m}.$$

I due rami misurano insieme circa 1118 metri.

## Seconda proposta: un solo innesto {#innesto}

Ercole osserva che la condotta esistente passa già fra le due comunità, e che la manutenzione è già condivisa per accordo. Basterebbe portare l'acqua del pozzo fino alla condotta con un solo tubo, il più corto possibile. La sorgente dista dalla condotta $|4\cdot800-3\cdot300-250|/5=410$ metri; il punto della zona ammessa più vicino alla condotta sta sulla perpendicolare da $S$, a 200 metri dalla sorgente, in $W'(640,420)$, e da lì il tubo raggiunge la condotta in $(472,546)$ dopo $410-200=210$ metri. Il risparmio, rispetto ai due rami della prima proposta, supera i 900 metri di tubo.

## Un altro criterio di equità {#criteri}

Durante la discussione, Ludmilla Ghislieri propone alla classe una variante. Supponiamo che la colonia usi due terzi dell'acqua del pozzo e il villaggio un terzo, e che i rami debbano avere lunghezze proporzionali all'uso: il ramo della colonia lungo il doppio di quello del villaggio. I punti con $|WP|=2\,|WC|$ formano ancora un luogo geometrico. Elevando al quadrato,

$$(x-100)^2+(y-50)^2=4\left[(x-700)^2+(y-850)^2\right],$$

e svolgendo i calcoli si arriva a $x^2+y^2-1800x-\tfrac{6700}3y+1\,612\,500=0$. È una circonferenza, con centro circa in $(900;1117)$ e raggio circa 667 metri. I luoghi di questo tipo si chiamano circonferenze di Apollonio, dal nome del geometra che li studiò; l'asse del segmento è il caso particolare in cui il rapporto vale 1.

Per sapere se la variante ammette un pozzo dentro la falda basta confrontare le due circonferenze. La distanza fra i centri, da $(900;1117)$ a $S(800,300)$, è circa 823 metri; la somma dei raggi vale circa 867 metri e la loro differenza circa 467. La distanza fra i centri sta fra la differenza e la somma, quindi le due circonferenze si tagliano, e anche la variante ha punti ammessi. Fulvio osserva che il criterio cambia la forma del luogo, una retta in un caso e una circonferenza nell'altro, e che la scelta del criterio precede ogni calcolo.

## Che cosa decide la geometria {#decisione}

La geometria ha dato a ogni proposta una lunghezza e ha mostrato quali punti rispettano le condizioni sulla falda e sulle terrazze. La scelta fra le due proposte dipende da altre domande. Con due rami separati, ogni comunità controlla il proprio prelievo e la propria manutenzione, e un guasto su un ramo lascia funzionare l'altro. Con un solo innesto si risparmia molto materiale, e l'acqua del pozzo entra nella condotta comune: servono allora un contatore per ogni comunità, una regola per dividere l'acqua nei periodi di scarsità e una valvola che entrambe possano manovrare.

Dopo la discussione, l'assemblea della colonia e i rappresentanti del villaggio scelgono l'innesto, con due contatori e una regola scritta per la stagione secca. Noralu chiede che la regola preveda anche un limite al prelievo totale, per non abbassare la falda che alimenta le terrazze, e la richiesta entra nell'accordo.

## Che cosa resta {#bilancio}

L'asse di un segmento è il luogo dei punti equidistanti dai suoi estremi, e si scrive come la perpendicolare per il punto medio. La distanza di un punto da una retta dice se la retta attraversa un cerchio, e il teorema di Pitagora dà la lunghezza del tratto interno. Un criterio di proporzionalità cambia il luogo: i punti le cui distanze da due punti fissi stanno in un rapporto diverso da 1 formano una circonferenza di Apollonio. La geometria misura le alternative e ne verifica i vincoli; il criterio per scegliere fra equità del lavoro, risparmio e autonomia resta una decisione delle comunità.

## Domande di controllo {#controllo}

::: esercizio L'altro estremo [base]
Verifica che il punto $(856,108)$ sta sull'asse di $PC$ e a 200 metri da $S$. Perché la prima proposta lo scarta?
>>> soluzione
$3\cdot856+4\cdot108=2568+432=3000$, quindi sta sull'asse. La distanza da $S$ è $\sqrt{56^2+192^2}=\sqrt{40\,000}=200$. Da questo punto i rami misurerebbero circa 758 metri ciascuno, contro 559: la proposta sceglie il punto ammesso più vicino al punto medio.
:::

::: esercizio Un altro asse [base]
Scrivi l'equazione dell'asse del segmento di estremi $A(0,0)$ e $B(8,4)$.
>>> soluzione
Il punto medio è $(4,2)$, la pendenza di $AB$ è $\tfrac12$, quella dell'asse $-2$: $y-2=-2(x-4)$, cioè $2x+y-10=0$.
:::

::: esercizio Il risparmio [base]
Di quanti metri e di quale percentuale l'innesto accorcia i tubi rispetto ai due rami?
>>> soluzione
$1118-210=908$ metri, cioè circa l'81% della lunghezza dei due rami.
:::

::: esercizio Un punto della variante [base]
Verifica che il punto $(900,450)$ dista da $P$ il doppio che da $C$, e quindi appartiene al luogo della variante.
>>> soluzione
$|WP|=\sqrt{800^2+400^2}=\sqrt{800\,000}\approx894$ metri; $|WC|=\sqrt{200^2+400^2}=\sqrt{200\,000}\approx447$ metri. Il rapporto è 2.
:::
