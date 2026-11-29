---
id: m10
titolo: Fin dove valgono le formule dell'energia
sottotitolo: Le formule mgh, un mezzo di kx quadro e un mezzo di mv quadro messe alla prova con la caduta di una sonda dall'orbita, un respingente compresso oltre misura e una velocità vicina a quella della luce
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: energia potenziale gravitazionale e velocità di fuga; energia potenziale gravitazionale; energia potenziale elastica; energia cinetica; conservazione dell'energia meccanica; lavoro delle forze dissipative
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafi [«Gravitazione come applicazione energetica»](unit:physics-08#s-3-8) e [«Forze conservative ed energia potenziale»](unit:physics-08#s-3-4); A. Einstein, Ist die Trägheit eines Körpers von seinem Energieinhalt abhängig?, Annalen der Physik 18 (1905); D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), capitoli 5 e 13
c-va: sqrt(2*g*5e5)
c-vb: sqrt(2*6.674e-11*M*(1/(R*1000)-1/(R*1000+5e5)))
c-rr: sqrt((R*1000+5e5)/(R*1000))
c-hr: 5e5/(R*1000)*100
c-vf: sqrt(2*6.674e-11*M/(R*1000))/1000
c-rel: 0.75*(sqrt(2*6.674e-11*M/(R*1000))/2.99792458e8)^2
c-k9: (1/sqrt(1-0.9^2)-1)/(0.5*0.9^2)
c-k5: (1/sqrt(1-0.5^2)-1)/(0.5*0.5^2)
---
## La sonda caduta {#sonda}

A una giornata di cammino dalla colonia, sulla pianura di brina, giacciono i resti di una sonda che i primi esploratori del sistema lasciarono in orbita attorno al pianeta, a cinquecento chilometri di quota, e che decenni dopo, esaurito il carburante dei motori di controllo, cadde. Il cratere che scavò è poco profondo, e i rottami sono sparsi per centinaia di metri. Oksana Hrytsenko ci accompagna Ananya Rao con una domanda: con quale velocità sarebbe arrivata al suolo la sonda se fosse caduta dritta, partendo da ferma dalla quota dell'orbita? La domanda è artificiale, perché una sonda in orbita si muove già a velocità altissima, ma serve a mettere alla prova una formula molto usata.

## La formula vicina alla superficie {#mgh}

Con la formula $m g h$, la conservazione dell'energia dà $\tfrac12 v^2 = g h$, e per una caduta da cinquecento chilometri, trascurando l'aria, $v = \sqrt{2 g h}$, circa {{va|0}} m/s. La formula, però, suppone che il peso resti costante durante tutta la caduta. A cinquecento chilometri di quota la sonda è più lontana dal centro del pianeta, e la gravità, che diminuisce con il quadrato della distanza, è più debole.

Con l'energia potenziale esatta, $-G M m/r$, il bilancio diventa

$$ \tfrac12\, v^2 = G M \left(\frac{1}{R} - \frac{1}{R + h}\right) , $$

e la velocità al suolo risulta circa {{vb|0}} m/s. La formula approssimata sovrastima la velocità: il rapporto fra le due, circa {{rr|3}}, cresce con la quota. Per una caduta da cento metri le due formule differiscono di qualche milionesimo; da cinquecento chilometri, una quota pari a circa il {{hr|0}} per cento del raggio, la differenza è di qualche per cento. La regola pratica è semplice: la formula $m g h$ vale finché il dislivello resta piccolo rispetto al raggio del pianeta.

Per una caduta da distanza infinita la formula approssimata dà una velocità infinita, un risultato assurdo, mentre quella esatta dà la velocità di fuga, circa {{vf|2}} km/s su {{pianeta}}. Ogni corpo che cade sul pianeta da molto lontano, partendo da fermo, arriva al suolo con questa velocità, aria a parte: è anche la velocità minima con cui le meteoriti colpiscono la superficie.

## L'aria sottile {#aria}

L'atmosfera del pianeta è molto rarefatta, con una pressione di pochi centesimi di bar, e alla velocità di caduta della sonda la sua resistenza è comunque enorme. Una sonda che entra nell'atmosfera a due o tre chilometri al secondo comprime l'aria davanti a sé e la riscalda, e una parte importante della sua energia cinetica diventa calore. I rottami sparsi intorno al cratere mostrano segni di fusione superficiale. La conservazione dell'energia meccanica, in questa fase, smette di valere: il lavoro della resistenza dell'aria, negativo, sottrae energia meccanica, e il bilancio corretto deve includerlo. Sul pianeta, con un'aria così sottile, una sonda pesante perde soltanto una parte della sua velocità prima dell'impatto; su un pianeta con un'atmosfera densa la frenata sarebbe molto maggiore.

## Il respingente compresso oltre misura {#molla}

La formula $\tfrac12 k x^2$ per l'energia potenziale elastica ha anch'essa un dominio di validità. Vale per una molla che segue la legge di Hooke, con una forza proporzionale alla deformazione. Il respingente della miniera, una molla d'acciaio, segue la legge di Hooke finché le sue spire restano separate. Se un carrello lo urta troppo veloce, le spire si toccano, la molla diventa un blocco d'acciaio quasi rigido, e la forza cresce di colpo, molto più di quanto preveda la legge lineare. Oltre un certo carico, inoltre, l'acciaio si deforma in modo permanente, e la molla, scaricata, resta più corta: una parte dell'energia è stata dissipata nella deformazione del metallo, e la molla ne restituisce meno di quanta ne abbia ricevuta.

La corda elastica dell'hangar, misurata nel primo modulo del pianeta, mostra un limite diverso: la sua forza cresce meno che in proporzione all'allungamento, e la formula $\tfrac12 k x^2$ sbaglia anche per allungamenti moderati. Per quella corda l'energia si calcola come area sotto il grafico misurato, senza una formula chiusa.

## La velocità della luce {#relativita}

Anche la formula dell'energia cinetica, $\tfrac12 m v^2$, ha un limite. Nella relatività ristretta l'energia cinetica di un corpo vale $(\gamma - 1)\, m c^2$, dove $c$ è la velocità della luce e $\gamma = 1/\sqrt{1 - v^2/c^2}$. Per velocità piccole rispetto a quella della luce, l'espressione relativistica si riduce a $\tfrac12 m v^2$, con una correzione relativa di circa $\tfrac34 (v/c)^2$. Alla velocità di fuga del pianeta la correzione vale circa {{rel}}: del tutto trascurabile.

La correzione cresce rapidamente quando la velocità si avvicina a quella della luce. A metà della velocità della luce, l'energia cinetica relativistica è circa {{k5|2}} volte quella calcolata con la formula di Newton; a nove decimi, circa {{k9|1}} volte. Per le particelle degli acceleratori, che viaggiano a velocità vicinissime a quella della luce, la formula $\tfrac12 m v^2$ sbaglia di fattori enormi. Nel 1905 Einstein dedusse dalla relatività che anche l'energia contenuta in un corpo fermo contribuisce alla sua massa, e che un corpo che perde energia perde anche massa: un risultato che la meccanica di Newton non poteva prevedere.

## L'energia di un sistema che ruota {#rotazione}

Un ultimo limite riguarda i corpi estesi. La formula $\tfrac12 m v^2$ vale per un corpo che si muove tutto con la stessa velocità, come un punto. Una ruota che rotola, un volano, un pianeta che gira su sé stesso hanno parti che si muovono con velocità diverse, e la loro energia cinetica comprende un termine di rotazione. Una biglia che rotola giù per una pista arriva in fondo più lenta di un blocco che scivola senza attrito dalla stessa altezza, perché una parte della sua energia potenziale diventa energia di rotazione: per una sfera piena, circa due settimi. Il capitolo sulla rotazione, in un altro pianeta del libro, tratta questa energia in modo completo.

L'esempio mostra che le formule dell'energia, oltre a un dominio di validità, hanno un dominio di applicazione: descrivono un modello del corpo, puntiforme, rigido o elastico, e il modello va scelto prima della formula, come il sistema.

## Che cosa resta {#resta}

Le tre formule della meccanica dell'energia sono approssimazioni con domini chiari. La formula $m g h$ vale per dislivelli piccoli rispetto al raggio del pianeta; $\tfrac12 k x^2$ per deformazioni entro il limite di proporzionalità del materiale; $\tfrac12 m v^2$ per velocità piccole rispetto a quella della luce. La conservazione dell'energia meccanica vale soltanto in assenza di dissipazione. La conservazione dell'energia totale, invece, resta valida in tutti questi casi, a patto di includere tutte le forme dell'energia, dal calore dell'impatto della sonda all'energia di massa della relatività.

## Esercizi {#esercizi}

::: esercizio L'errore per una montagna [base]
Una spedizione sale di 3000 m su una montagna del pianeta. Di quale frazione differisce il lavoro contro il peso calcolato con $m g h$ da quello calcolato con la formula esatta?
>>> soluzione
La differenza relativa è dell'ordine del rapporto fra il dislivello e il raggio, $3/{{R|0}}$, circa sei decimillesimi: del tutto trascurabile per una spedizione.
:::

::: esercizio Il quarto della correzione [avanzato]
Partendo da $\gamma \approx 1 + \tfrac12 x + \tfrac38 x^2$ per $x = v^2/c^2$ piccolo, ricava la correzione relativa dell'energia cinetica rispetto a $\tfrac12 m v^2$.
>>> soluzione
$(\gamma - 1)\,m c^2 \approx \tfrac12 m v^2 + \tfrac38 m v^4/c^2 = \tfrac12 m v^2 \left(1 + \tfrac34\, v^2/c^2\right)$. La correzione relativa vale $\tfrac34 (v/c)^2$.
:::
