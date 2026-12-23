---
id: m03
titolo: La fascia delle Domus vitreae Liva
sottotitolo: Capitolo di campo nelle serre pressurizzate, dove la fascia di temperatura delle colture, le distanze dalle lampade e i rapporti fra grandezze portano alle disequazioni con valore assoluto, a quelle fratte con i punti vietati, a quelle irrazionali e ai sistemi di disequazioni
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:serre
concetti: valore assoluto come distanza; disequazioni con valore assoluto; disequazioni fratte e punti esclusi; disequazioni irrazionali; sistemi di disequazioni; intervalli, intersezione e unione
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Frazioni: distinguere zeri e punti vietati», «Il valore assoluto misura una distanza» e «Radicali: prima il segno, poi il quadrato»
c-fl: flux
c-yr: year
---
## La fascia di temperatura {#fascia}

Nelle Domus vitreae Liva dieci coltivatori producono cibo per {{colonia}}. La stella dà a questa distanza un flusso di energia pari a {{fl|2}} volte quello che la Terra riceve dal Sole, e un anno del pianeta dura circa {{yr|0}} giorni terrestri: le serre seguono stagioni proprie, regolate da lampade e da riscaldatori più che dal cielo. Fuori la temperatura media è di {{Tc|0}} gradi; dentro, Mirella Scarabelli, la coltivatrice responsabile, mantiene i pomodori fra 19 e 25 gradi.

Galeazzo Malaspina passa una settimana nelle serre per il suo progetto di fine anno. Mirella gli mostra il pannello di controllo, dove la condizione è scritta in un modo che lo sorprende: $|T-22|\le3$. Mirella spiega che 22 è la temperatura ideale per quella varietà e 3 lo scarto massimo tollerato, in un senso o nell'altro.

Mirella racconta che la fascia cambia nel corso dell'anno, perché durante la fioritura i pomodori sopportano meno il caldo, e la condizione diventa $|T-21|\le2$, cioè $19\le T\le23$. Il centro e la semiampiezza cambiano con la stagione delle piante, e il pannello di controllo li legge da una tabella. Galeazzo nota che le due fasce hanno lo stesso estremo inferiore e diversi estremi superiori, e che la fascia della fioritura è contenuta in quella normale.

## Il valore assoluto è una distanza {#distanza}

Il valore assoluto $|x-c|$ è la distanza fra $x$ e $c$ sulla retta. La condizione $|x-c|\le r$, con $r\ge0$, chiede che $x$ disti al più $r$ da $c$, e si traduce in
$$c-r\le x\le c+r.$$
Per la serra, $|T-22|\le3$ significa $19\le T\le25$. La condizione opposta, quella dell'allarme, è $|T-22|>3$: la temperatura sta fuori dalla fascia, $T<19$ oppure $T>25$. Una distanza minore di una soglia descrive un intervallo centrato, una distanza maggiore descrive due semirette.

Il segno della soglia va guardato prima di ogni calcolo. Un valore assoluto è positivo o nullo, quindi $|A|<-2$ è impossibile e $|A|\ge-2$ è sempre vera, dovunque $A$ abbia significato. Il pannello di Mirella usa tre livelli. Con $|T-22|\le3$ la serra è in condizioni normali; con $3<|T-22|\le7$ scatta un avviso; con $|T-22|>7$ scatta l'allarme critico. Il livello di avviso è una differenza fra due insiemi: i punti che distano al più 7 da 22, cioè $[15;29]$, tolti quelli che distano al più 3, cioè $[19;25]$. Restano due intervalli separati, $[15;19)$ e $(25;29]$, uno per il freddo e uno per il caldo. Galeazzo li disegna su tre righe sovrapposte e vede che i tre livelli coprono l'intera retta senza sovrapporsi: ogni temperatura appartiene a uno e a uno solo dei livelli, come deve accadere in un buon sistema di allarme.

Galeazzo ricorda poi un errore visto in classe: chi scioglie meccanicamente $|x-2|<-1$ in $-(-1)<x-2<-1$ ottiene una catena contraddittoria e si confonde, mentre bastava osservare che una distanza non è mai negativa.

## Due lampade {#lampade}

Lungo il bancone dei germogli ci sono due lampade, a un metro a sinistra e a un metro a destra del centro. Un sensore deve stare in un punto in cui la somma delle distanze dalle due lampade sia al più 4 metri, perché il cavo che lo collega a entrambe ha quella lunghezza. Con l'asse sul bancone e l'origine nel centro, Galeazzo scrive
$$|x-1|+|x+1|\le4.$$
Le espressioni nei valori assoluti cambiano segno in $-1$ e in 1, e dividono l'asse in tre casi. Per $x<-1$ entrambe sono negative, e la somma vale $(1-x)+(-x-1)=-2x$; da $-2x\le4$ segue $x\ge-2$, e intersecando con il caso si ottiene $[-2;-1)$. Per $-1\le x\le1$ la somma vale $(1-x)+(x+1)=2$, e $2\le4$ è sempre vera: tutto l'intervallo $[-1;1]$ va bene. Per $x>1$ la somma vale $2x$, e da $2x\le4$ segue $x\le2$, quindi $(1;2]$. I casi sono alternativi, e le loro soluzioni si uniscono: $[-2;2]$.

La geometria spiega il risultato senza calcoli. Fra le due lampade la somma delle distanze è sempre 2, la distanza fra le lampade stesse; fuori, ogni passo verso l'esterno aumenta la somma di 2. Il grafico della somma ha un tratto orizzontale fra $-1$ e 1 e due tratti obliqui all'esterno, e taglia la soglia 4 in $-2$ e in 2.

## Frazioni: zeri e punti vietati {#frazioni}

Mirella misura la resa del sistema di irrigazione con un rapporto fra due grandezze, e il rapporto deve essere positivo o nullo perché l'impianto lavori nel verso giusto. In una forma semplificata, la condizione è
$$\frac{x-1}{x+2}\ge0,$$
dove $x$ è una regolazione della pompa. Un quoziente segue la stessa regola dei segni di un prodotto, con una differenza: lo zero del numeratore può essere una soluzione, se la richiesta comprende l'uguaglianza, mentre lo zero del denominatore è sempre vietato. Qui il numeratore si annulla in 1, il denominatore in $-2$. La tabella dei segni dà un quoziente positivo per $x<-2$, negativo fra $-2$ e 1, nullo in 1, positivo per $x>1$. L'insieme soluzione è $(-\infty;-2)\cup[1;+\infty)$: l'estremo 1 è incluso, l'estremo $-2$ escluso.

Avvicinandosi a $-2$ il quoziente cresce in valore assoluto senza limite: la retta verticale $x=-2$ è un asintoto del grafico, una retta che il grafico non tocca mai. Galeazzo nota che i due numeri 1 e $-2$ separano entrambi la retta in tratti di segno costante, ma con ruoli diversi: il primo è uno zero, il secondo un punto escluso dal dominio.

La dispensa del corso mostra un caso più insidioso. Nella disequazione
$$\frac{(x-2)^2}{x-2}\ge0$$
si può semplificare il quoziente in $x-2$, ma soltanto dove esiste, cioè per $x\neq2$. La disequazione semplificata chiederebbe $x\ge2$; intersecando con il dominio resta $(2;+\infty)$. Il punto 2, in cui l'espressione di partenza non esiste, rimane escluso anche se la richiesta comprende l'uguaglianza.

## Un quoziente da semplificare {#semplificare}

Per l'ultimo controllo della settimana Mirella usa una formula più lunga, e Galeazzo la tratta con il metodo della dispensa. La disequazione è
$$\frac{2x^2-5x+2}{x^2+x-6}\le0.$$
Il numeratore si scompone raccogliendo a gruppi: $2x^2-4x-x+2=2x(x-2)-(x-2)=(2x-1)(x-2)$. Il denominatore è $(x+3)(x-2)$, perché $3-2=1$ e $3\cdot(-2)=-6$. Il dominio esclude $-3$ e 2. Sul dominio si può cancellare il fattore comune $x-2$ e studiare $(2x-1)/(x+3)$: negativo fra $-3$ e $\tfrac12$, nullo in $\tfrac12$, positivo altrove. L'insieme soluzione è $\left(-3;\tfrac12\right]$. Il punto 2 resta vietato anche dopo la cancellazione; del resto il quoziente è positivo ai suoi due lati, e il punto resterebbe fuori comunque.

Lo stesso studio dei segni serve per i domini. La radice $\sqrt{(x-1)/(x+2)}$ esiste dove il quoziente è positivo o nullo e il denominatore diverso da zero, cioè, per quanto visto prima, su $(-\infty;-2)\cup[1;+\infty)$. Una disequazione fratta, in questo caso, decide dove un'espressione ha significato.

## Radici: prima il segno, poi il quadrato {#radici}

Elevare al quadrato conserva l'ordine fra numeri positivi o nulli, e soltanto fra essi: $-3<2$, ma $9>4$. Per confrontare una radice con un'altra espressione bisogna quindi controllare il dominio e il segno dell'altro membro prima di elevare.

Galeazzo risolve $\sqrt{x+2}<x$. Il dominio della radice è $x\ge-2$. Poiché la radice è positiva o nulla, perché la disuguaglianza stretta valga serve anche $x>0$. Con entrambi i membri positivi o nulli il quadrato conserva l'ordine, e si procede per equivalenze: $x+2<x^2$, cioè $x^2-x-2>0$, cioè $(x-2)(x+1)>0$, vera per $x<-1$ oppure $x>2$. Intersecando con $x>0$ resta $(2;+\infty)$. In 2 i due membri valgono entrambi 2, quindi il punto è escluso.

Il verso opposto richiede di separare i casi. Nella disequazione $\sqrt{x+2}\ge x$, tutti i valori del dominio con $x\le0$ la soddisfano già, perché una radice è positiva o nulla e il secondo membro è negativo o nullo. Per $x>0$ si può elevare al quadrato: $x+2\ge x^2$, cioè $(x-2)(x+1)\le0$, vera fra $-1$ e 2, e quindi, con $x>0$, per $0<x\le2$. Unendo i due gruppi si ottiene $[-2;2]$. La scelta dei casi dipende dal verso della disuguaglianza, anche quando le espressioni sono le stesse.

## Più condizioni insieme {#sistemi}

Un sistema di disequazioni chiede che più condizioni valgano insieme, e la sua soluzione è l'intersezione delle singole soluzioni. Nelle serre la temperatura deve stare nella fascia, $|T-22|\le3$, e una seconda regola, legata all'umidità, chiede $T\ge20$ nelle ore di irrigazione. L'intersezione di $[19;25]$ con $[20;+\infty)$ è $[20;25]$. Galeazzo disegna le due condizioni su righe separate e una terza riga con i soli valori coperti da entrambe, come nel capitolo introduttivo.

Un sistema può anche essere impossibile, se le condizioni restano senza punti comuni, come $T<19$ e $T>25$, che insieme non si verificano mai. Al contrario, l'unione compare quando basta una condizione: un allarme che scatta per temperatura fuori fascia oppure per umidità fuori fascia copre l'unione dei due casi. Leggere bene le congiunzioni del testo, «e» oppure «oppure», è la prima parte della soluzione. Mirella aggiunge che nei regolamenti delle serre le due parole sono scritte in maiuscolo proprio per questo: un tecnico che confonde un'intersezione con un'unione può spegnere un allarme quando dovrebbe accenderlo, o lasciare acceso un riscaldatore quando la temperatura è già alta.

## Che cosa resta {#bilancio}

Il valore assoluto è una distanza, e le disequazioni che lo contengono si leggono come intervalli centrati o come semirette esterne; quando i valori assoluti sono più d'uno si separano i casi e si uniscono le soluzioni. Nei quozienti gli zeri del numeratore possono entrare nella soluzione, quelli del denominatore mai, nemmeno dopo una semplificazione. Con le radici si controllano il dominio e il segno dell'altro membro prima di elevare al quadrato, e il verso decide come separare i casi. Un sistema interseca, un «oppure» unisce. Il sensore delle lampade finisce a un metro e mezzo dal centro, dentro l'intervallo ammesso, e il pannello della serra mostra ancora la sua condizione con il valore assoluto.

## Domande di controllo {#controllo}

::: esercizio Una distanza [avanzato]
Risolvi $|2x-3|\le5$ e $|2x-3|>5$, e spiega perché i due insiemi sono complementari.
>>> soluzione
La prima equivale a $-5\le2x-3\le5$, cioè $-1\le x\le4$. La seconda a $2x-3<-5$ oppure $2x-3>5$, cioè $x<-1$ oppure $x>4$. Le due condizioni sono una la negazione dell'altra, quindi ogni numero reale soddisfa esattamente una delle due.
:::

::: esercizio Un quoziente [avanzato]
Risolvi $\dfrac{x+3}{x-1}<0$.
>>> soluzione
Il numeratore si annulla in $-3$, il denominatore in 1, che è escluso. Il quoziente è negativo fra $-3$ e 1. La richiesta stretta esclude anche $-3$: l'insieme è $(-3;1)$.
:::

::: esercizio Una radice [avanzato]
Risolvi $\sqrt{x+6}<x$.
>>> soluzione
Il dominio è $x\ge-6$, e la disuguaglianza stretta richiede $x>0$. Elevando al quadrato: $x+6<x^2$, cioè $(x-3)(x+2)>0$, vera per $x<-2$ oppure $x>3$. Con $x>0$ resta $(3;+\infty)$; in 3 i due membri sono uguali, quindi l'estremo è escluso.
:::
