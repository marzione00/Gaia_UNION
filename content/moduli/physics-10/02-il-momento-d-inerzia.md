---
id: m02
titolo: Il momento d'inerzia
sottotitolo: L'energia di un corpo che ruota, la grandezza che misura la sua resistenza a cambiare rotazione e il momento di una forza che la cambia, studiati sul tamburo dell'argano della miniera
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:miniera
concetti: energia cinetica di rotazione; momento d'inerzia; momenti d'inerzia notevoli; teorema degli assi paralleli; momento di una forza e accelerazione angolare; corpo rigido
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafi «Cinematica angolare e corpi rigidi» e «Momenti d'inerzia notevoli»; D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), capitolo 7
c-id: 0.5*600*0.8^2
c-ie: 0.5*600*0.8^2/0.8^2
c-aa: 300*g/(300+0.5*600*0.8^2/0.8^2)
c-tt: 300*(g-300*g/(300+0.5*600*0.8^2/0.8^2))
c-tq: 300*(g-300*g/(300+0.5*600*0.8^2/0.8^2))*0.8
c-al: 300*g/(300+0.5*600*0.8^2/0.8^2)/0.8
c-vv: sqrt(2*300*g/(300+0.5*600*0.8^2/0.8^2)*5)
c-kb: 0.5*300*2*300*g/(300+0.5*600*0.8^2/0.8^2)*5
c-ut: 300*g*5
c-ir: 600*0.8^2
c-ar: 300*g/(300+600)
c-ip: 0.5*600*0.8^2+600*0.3^2
c-l1: 100*g/400
c-a5: 50*g/350
c-t5: sqrt(4/(50*g/350))
c-kg: sqrt(0.5*0.8^2)
---
## Il tamburo dell'argano {#tamburo}

Nel pozzo della miniera attiva, a ovest di {{colonia}}, un argano solleva il minerale in secchi d'acciaio appesi a un cavo. Il cavo si avvolge su un tamburo, un cilindro di acciaio di ottanta centimetri di raggio e seicento chilogrammi di massa, che un motore fa girare. Henrik Aalto, chiamato per un problema al freno, spiega a Ravi Menon che cosa succederebbe se il freno cedesse con un secchio pieno appeso: il secchio scenderebbe, il cavo si srotolerebbe, il tamburo girerebbe sempre più veloce. Ma quanto in fretta? La risposta richiede una grandezza che descrive come un corpo resiste a cambiare la propria rotazione.

## L'energia di un corpo che ruota {#energia}

Un corpo rigido che ruota possiede energia cinetica, anche se nel suo complesso resta fermo: ogni suo pezzo si muove lungo una circonferenza. Un piccolo pezzo di massa $m_i$, a distanza $r_i$ dall'asse, ha una velocità $\omega\, r_i$ e un'energia cinetica $\tfrac12 m_i \omega^2 r_i^2$. Sommando su tutti i pezzi, e osservando che la velocità angolare è la stessa per tutti, l'energia cinetica del corpo è

$$ K = \tfrac12\, I\, \omega^2 , \qquad I = \sum_i m_i\, r_i^2 . $$

La grandezza $I$ è il momento d'inerzia del corpo rispetto all'asse di rotazione, e si misura in chilogrammi per metro quadrato. Nella formula dell'energia occupa il posto che la massa occupa nell'energia cinetica di traslazione, e la velocità angolare occupa il posto della velocità.

## La massa e la sua distanza {#distanza}

Il momento d'inerzia dipende dalla massa, ma anche da dove la massa si trova. Ogni pezzo pesa nel conto con il quadrato della sua distanza dall'asse: un chilogrammo a un metro dall'asse vale quanto quattro chilogrammi a mezzo metro. Due corpi della stessa massa possono avere momenti d'inerzia molto diversi.

Il tamburo dell'argano è un cilindro pieno. Se la sua massa fosse tutta concentrata sul bordo, come in un anello sottile, il suo momento d'inerzia varrebbe la massa per il quadrato del raggio, circa {{ir|0}} kg·m². In un cilindro pieno, invece, molta massa sta vicino all'asse, e il calcolo, che somma i contributi di anelli concentrici di raggio crescente, dà la metà: $I = \tfrac12 M R^2$, circa {{id|0}} kg·m². Per una sfera piena il fattore scende a due quinti, perché una sfera ha ancora più massa vicino all'asse; per un'asta sottile che ruota attorno al suo centro vale un dodicesimo della massa per il quadrato della lunghezza.

Il libro della galassia raccoglie in una tabella i momenti d'inerzia dei corpi più comuni. Tutti hanno la stessa forma: la massa per il quadrato di una lunghezza caratteristica, moltiplicata per un numero puro che dipende dalla forma e dall'asse.

## Gli assi paralleli {#assi}

Il momento d'inerzia dipende anche dall'asse. Il tamburo, montato su un albero che passa per il suo centro, ha il momento d'inerzia calcolato sopra. Se lo stesso tamburo ruotasse attorno a un asse parallelo, spostato di trenta centimetri dal centro, il suo momento d'inerzia aumenterebbe. Il teorema degli assi paralleli dice di quanto: il momento d'inerzia rispetto a un asse qualsiasi è quello rispetto a un asse parallelo passante per il centro di massa, più la massa per il quadrato della distanza fra i due assi,

$$ I = I_\text{cm} + M\, d^2 . $$

Per il tamburo spostato di trenta centimetri, il momento d'inerzia salirebbe a circa {{ip|0}} kg·m². Il teorema spiega perché un tamburo montato fuori centro è pericoloso: oltre a richiedere più energia per girare, scuote l'albero a ogni giro, perché il suo centro di massa descrive una circonferenza. Un modulo del pianeta ne dà la dimostrazione.

## Il momento di una forza {#momento}

Per far girare un corpo, o per cambiarne la rotazione, contano il punto e la direzione in cui si applica una forza, oltre alla sua intensità. Una porta si apre facilmente spingendo vicino alla maniglia, a fatica spingendo vicino ai cardini, per niente spingendo verso i cardini. La grandezza che misura l'efficacia di una forza nel far ruotare un corpo attorno a un asse è il momento della forza,

$$ \tau = r\, F \sin\varphi , $$

dove $r$ è la distanza dall'asse del punto in cui la forza è applicata e $\varphi$ l'angolo fra la forza e il segmento che va dall'asse al punto. Il momento è massimo quando la forza è perpendicolare al segmento, nullo quando la forza punta verso l'asse. Si misura in newton per metro.

## La seconda legge della rotazione {#seconda}

Per un corpo rigido che ruota attorno a un asse fisso, il momento risultante delle forze è uguale al momento d'inerzia per l'accelerazione angolare:

$$ \tau = I\, \alpha . $$

È la seconda legge di Newton per la rotazione, e si ricava applicando il secondo principio a ogni pezzo del corpo e sommando: le forze interne fra i pezzi, uguali e opposte e lungo la stessa retta, danno momenti che si cancellano. Il momento d'inerzia, in questa legge, occupa il posto della massa: un corpo con un grande momento d'inerzia richiede un grande momento per cambiare la sua rotazione, come un corpo pesante richiede una grande forza per cambiare la sua velocità.

## Il freno che cede {#freno}

Ora si può rispondere a Henrik. Un secchio di 300 chilogrammi pende dal cavo, che si avvolge sul tamburo. Se il freno cede, il secchio scende con un'accelerazione $a$, e il tamburo gira con un'accelerazione angolare $\alpha = a/R$, perché il cavo non scivola. Sul secchio agiscono il peso, verso il basso, e la tensione del cavo, verso l'alto: $m g - T = m a$. Sul tamburo agisce il momento della tensione, $T R$: $T R = I \alpha = I a/R$. Mettendo insieme le due equazioni,

$$ a = \frac{m g}{m + I/R^2} . $$

Il tamburo si comporta come una massa aggiuntiva, pari al suo momento d'inerzia diviso il quadrato del raggio, che il peso del secchio deve trascinare. Per il tamburo dell'argano, questa massa equivalente vale circa {{ie|0}} kg, la stessa del secchio, e il secchio scende con un'accelerazione di circa {{aa|2}} m/s², metà della gravità. La tensione del cavo vale circa {{tt|0}} N, il momento sul tamburo circa {{tq|0}} N·m, l'accelerazione angolare circa {{al|2}} rad/s².

Se il tamburo fosse un anello sottile della stessa massa, la massa equivalente sarebbe doppia, e il secchio scenderebbe più lentamente, a circa {{ar|2}} m/s². La forma del tamburo conta quanto la sua massa.

## Misurare il momento d'inerzia {#misurare}

Il calcolo di $\tfrac12 MR^2$ presuppone un cilindro omogeneo, e il tamburo vero ha un mozzo, due flange e un albero. Henrik preferisce misurare. Appende al cavo una massa campione di 50 chilogrammi, la lascia scendere da ferma per due metri, a freno aperto, e misura il tempo con un cronometro. Dalla legge del moto uniformemente accelerato ricava l'accelerazione, $a = 2h/t^2$, e dalla relazione trovata sopra ricava il momento d'inerzia,

$$ I = m R^2 \left( \frac{g}{a} - 1 \right) . $$

Se il tamburo fosse davvero un cilindro omogeneo, la massa campione scenderebbe con un'accelerazione di circa {{a5|2}} m/s² e impiegherebbe circa {{t5|2}} s per i due metri. Un tempo più lungo indica un momento d'inerzia maggiore, cioè massa spostata verso il bordo, come accade con flange pesanti. Il metodo ha un punto debole che Henrik conosce: l'attrito nei cuscinetti frena il tamburo e fa sembrare il momento d'inerzia più grande del vero. Per correggerlo, ripete la prova con due masse diverse e confronta i risultati, perché l'attrito pesa di più nella prova con la massa leggera.

Un modo compatto di riassumere la distribuzione della massa è il raggio d'inerzia, la distanza dall'asse alla quale bisognerebbe concentrare tutta la massa per ottenere lo stesso momento d'inerzia: $k = \sqrt{I/M}$. Per un cilindro pieno vale il raggio diviso la radice di due, circa {{kg|2}} m per il tamburo; per un anello sottile coincide con il raggio.

## Ordini di grandezza {#ordini}

Ravi compila, alla fine della giornata in miniera, una tabella dei momenti d'inerzia che ha incontrato nella colonia, per farsi un'idea delle grandezze in gioco. Una ruota di bicicletta vale circa un decimo di kg·m². La porta della sala dell'argano, una lastra d'acciaio larga un metro, circa sessanta. Il tamburo dell'argano, come calcolato sopra, quasi duecento. Il rotore di una delle grandi turbine della centrale, con le sue tre pale lunghe cinquanta metri, decine di milioni. Il pianeta, infine, un numero con trentotto cifre.

La tabella mostra che il momento d'inerzia cresce molto più in fretta della massa, perché ogni dimensione conta al quadrato. Un rotore lungo dieci volte, con la stessa forma e lo stesso materiale, ha una massa mille volte maggiore e un momento d'inerzia centomila volte maggiore. Per questo le grandi turbine accelerano e rallentano lentamente, e per questo i volani si costruiscono larghi e con la massa sul bordo.

## Dove va l'energia {#dove}

Dopo cinque metri di caduta, il secchio viaggia a circa {{vv|2}} m/s. La sua energia cinetica vale circa {{kb|0}} J, e il tamburo, che gira con la velocità angolare corrispondente, ha esattamente la stessa energia cinetica di rotazione, perché la sua massa equivalente è uguale a quella del secchio. La somma, circa {{ut|0}} J, è l'energia potenziale persa dal secchio in cinque metri. La conservazione dell'energia vale anche con i corpi che ruotano, purché si conti l'energia di rotazione: una parte dell'energia del secchio che cade se ne va nel tamburo, ed è per questo che il secchio scende più lentamente di un sasso.

## Che cosa portare con sé {#portare}

Un corpo che ruota ha un'energia cinetica $\tfrac12 I \omega^2$, dove il momento d'inerzia $I$ somma le masse dei suoi pezzi per il quadrato della loro distanza dall'asse. Il momento d'inerzia dipende dalla massa, dalla sua distribuzione e dall'asse; il teorema degli assi paralleli lo calcola per un asse spostato. Il momento di una forza misura la sua capacità di far ruotare, e la seconda legge della rotazione, $\tau = I\alpha$, lega il momento risultante all'accelerazione angolare. La tabella dei momenti d'inerzia notevoli è nel paragrafo del libro [«Momenti d'inerzia notevoli»](unit:physics-10#g-momenti-notevoli).

## Domande di controllo {#controllo}

::: esercizio Due ruote [base]
Una ruota di bicicletta di 1,2 kg, con quasi tutta la massa sul cerchione di raggio 0,33 m, e un disco pieno della stessa massa e dello stesso raggio. Quale dei due ha il momento d'inerzia maggiore, e di quanto?
>>> soluzione
La ruota, come un anello: $1{,}2 \times 0{,}33^2 \approx 0{,}131$ kg·m². Il disco: la metà, circa 0,065 kg·m².
:::

::: esercizio La porta [base]
Una porta larga 0,9 m viene spinta con 20 N, perpendicolarmente, prima sul bordo opposto ai cardini e poi a 30 cm dai cardini. Quanto vale il momento nei due casi?
>>> soluzione
Sul bordo: $0{,}9 \times 20 = 18$ N·m. A 30 cm: $0{,}3 \times 20 = 6$ N·m, un terzo.
:::

::: esercizio Il secchio più leggero [medio]
Con lo stesso tamburo, un secchio di 100 kg scende liberamente. Quale accelerazione raggiunge? Perché è più piccola di quella del secchio da 300 kg?
>>> soluzione
$a = 100\,g/(100 + 300) = g/4$, circa {{l1|2}} m/s². Il tamburo, con la sua massa equivalente di 300 kg, pesa nel conto più del secchio leggero, che deve trascinarlo.
:::
