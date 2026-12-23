---
id: m03
titolo: L'energia delle orbite
sottotitolo: Quanta energia possiede un satellite, perché per salire su un'orbita più alta bisogna dargli energia e ritrovarlo più lento, come l'energia decide se un'orbita è chiusa o aperta e che cosa mostra il potenziale efficace, studiati all'avamposto da cui partono le capsule di minerale
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: energia di un'orbita circolare; energia di legame; velocità di fuga; orbite ellittiche, paraboliche e iperboliche; potenziale efficace; velocità orbitale circolare; orbite basse
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafi «Energia delle orbite e velocità di fuga» e «Potenziale efficace e classificazione delle orbite»; H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), capitoli 2 e 3; G. K. O'Neill, «The colonization of space», Physics Today 27 (1974), 32
c-vc: sqrt(g*(R*1000)^2/((R+100)*1000))
c-ec: g*(R*1000)^2/(2*(R+100)*1000)/1e6
c-ve: sqrt(2*g*R*1000)/1000
c-ef: g*R*1000/1e6
c-dl: (g*(R*1000)^2/(2*(R+100)*1000)-g*(R*1000)^2/(2*(R+200)*1000))/1e6
c-v2: sqrt(g*(R*1000)^2/((R+200)*1000))
c-vh: sqrt(2*g*R*1000+3000^2)/1000
c-gm: g*(R*1000)^2/1e14
c-vv: sqrt(g*(R*1000)^2*(2/7e6-1/1e7))
---
## Le capsule dell'avamposto {#avamposto}

L'avamposto a est di {{colonia}} è una miniera di titanio, e il minerale che estrae deve arrivare alla stazione orbitale, dove viene lavorato per costruire le parti delle navi. Sul pianeta senz'aria, invece di razzi, l'avamposto usa un lanciatore elettromagnetico: una rotaia lunga alcuni chilometri, posata su una pianura, che accelera capsule di minerale fino a velocità orbitale, come i lanciatori proposti negli anni Settanta per la Luna da Gerard O'Neill. Sigrid Holm porta Dmitri Volkov a vedere un lancio, e durante l'attesa gli pone una domanda: la capsula, una volta in orbita, possiede energia? E quanta?

## L'energia di un'orbita circolare {#circolare}

Un satellite di massa $m$ su un'orbita circolare di raggio $r$ ha un'energia cinetica e un'energia potenziale. Con la velocità circolare, $v^2 = GM/r$, l'energia cinetica vale

$$ K = \tfrac12 m v^2 = \frac{G M m}{2 r} , $$

e l'energia potenziale, con lo zero all'infinito, vale $U = -GMm/r$. L'energia meccanica totale è la loro somma:

$$ E = K + U = -\frac{G M m}{2 r} . $$

L'energia totale è negativa, uguale a metà dell'energia potenziale e all'opposto dell'energia cinetica. Il segno negativo dice che il satellite è legato al pianeta: per portarlo all'infinito bisogna fornirgli un'energia pari almeno a $|E|$, l'energia di legame. Per una capsula di una tonnellata su un'orbita a 100 km di quota, che gira a circa {{vc|0}} m/s, l'energia di legame vale circa {{ec|1}} milioni di joule per chilogrammo, e per l'intera capsula mille volte tanto, circa {{ec|0}} miliardi di joule.

## Più in alto e più lento {#paradosso}

Dmitri osserva che, per portare la capsula da 100 a 200 km di quota, bisogna darle energia, perché l'energia totale, $-GMm/(2r)$, cresce, diventando meno negativa, quando $r$ cresce: per ogni chilogrammo servono circa {{dl|2}} milioni di joule. Eppure, a 200 km, la capsula gira più lentamente, a circa {{v2|0}} m/s. Dove va l'energia fornita? Sigrid gli mostra i conti. Salendo, l'energia potenziale cresce del doppio di quanto cala l'energia cinetica: la capsula perde velocità, ma guadagna più energia potenziale di quanta ne perda in energia cinetica, e il bilancio è positivo.

Il paradosso ha un rovescio, che sulla Terra si osserva ogni giorno. Un satellite in un'orbita bassa, frenato dall'aria residua, perde energia; ma perdendo energia scende su orbite più basse, dove va più veloce. L'attrito dell'aria, che dovrebbe rallentarlo, lo fa accelerare: la sua energia cinetica cresce, mentre l'energia potenziale cala del doppio. Sul pianeta senz'aria il fenomeno non si vede, e le capsule restano sulle loro orbite.

## Il conto dell'energia {#conto}

Dmitri trasforma l'energia in una bolletta. Per portare una tonnellata di minerale dal suolo a un'orbita circolare a 100 km servono, nel caso ideale, la sua energia cinetica orbitale più la differenza di energia potenziale fra il suolo e la quota: circa 32 miliardi di joule, poco meno di nove megawattora. Il lanciatore elettromagnetico, con le perdite dei suoi magneti, ne consuma forse il doppio, e i pannelli solari dell'avamposto lo ricaricano in qualche giorno di sole. Sulla Terra la stessa tonnellata richiederebbe un'energia simile, perché il campo e il raggio sono quasi gli stessi, ma servirebbe un razzo, perché nessun proiettile sopravviverebbe all'attraversamento dell'atmosfera a otto chilometri al secondo, e il razzo dovrebbe sollevare anche il proprio propellente. Sul pianeta senz'aria, conclude Sigrid, l'energia dell'orbita si può comprare con l'elettricità, ed è per questo che l'avamposto è nato qui.

## Lasciare il pianeta {#fuga}

Se l'energia totale di un corpo è zero, il corpo può arrivare all'infinito con velocità nulla. Dalla superficie, questo richiede una velocità di $\sqrt{2GM/R}$, la velocità di fuga, circa {{ve|2}} km/s per il pianeta, $\sqrt2$ volte la velocità di un'orbita radente. Per ogni chilogrammo l'energia necessaria vale circa {{ef|1}} milioni di joule. Da un'orbita circolare, la fuga richiede di portare la velocità al valore $\sqrt2$ volte quello circolare, con un aumento di circa il 41 per cento.

## L'energia decide la forma {#forma}

Newton dimostrò che un corpo attratto da una forza inversamente proporzionale al quadrato della distanza percorre sempre una sezione conica: un'ellisse, di cui il cerchio è un caso particolare, una parabola o un'iperbole. La forma dipende dall'energia totale. Con energia negativa l'orbita è un'ellisse, chiusa, e il corpo resta legato. Con energia nulla è una parabola, il confine fra le orbite chiuse e quelle aperte. Con energia positiva è un'iperbole: il corpo passa vicino al pianeta una sola volta e se ne allontana, arrivando all'infinito con una velocità residua. Una sonda che lontano dal pianeta deve conservare una velocità di 3 km/s, per esempio, parte dalla superficie a circa {{vh|1}} km/s, appena quattro decimi più della velocità di fuga.

Per un'ellisse di semiasse maggiore $a$, l'energia vale $E = -GMm/(2a)$, la stessa formula del cerchio con il semiasse al posto del raggio. Ne segue una relazione fra la velocità e la distanza in ogni punto dell'orbita, che i progettisti di missioni chiamano equazione di vis viva:

$$ v^2 = G M \left( \frac{2}{r} - \frac{1}{a} \right) . $$

Conoscendo la distanza dal centro e il semiasse, si conosce la velocità, senza bisogno di calcolare l'intera traiettoria.

## Il potenziale efficace {#efficace}

Sigrid mostra a Dmitri un ultimo strumento, il più elegante. Per un corpo che si muove attorno al pianeta, il momento angolare $L$ si conserva. Si può allora separare l'energia cinetica in una parte radiale, dovuta al moto di avvicinamento o di allontanamento, e una parte dovuta alla rotazione attorno al pianeta, che vale $L^2/(2mr^2)$ e dipende soltanto dalla distanza. Sommando questa parte all'energia potenziale si ottiene un potenziale efficace,

$$ U_\text{eff}(r) = -\frac{G M m}{r} + \frac{L^2}{2 m r^2} , $$

che descrive il moto radiale come quello di una pallina su una curva. Il primo termine attira verso il centro; il secondo, che cresce rapidamente a piccole distanze, respinge: è la barriera del momento angolare. La curva ha un minimo. Un corpo con l'energia esattamente uguale al minimo resta alla distanza del minimo: è l'orbita circolare. Un corpo con energia un poco maggiore oscilla fra due distanze, il pericentro e l'apocentro: è l'orbita ellittica. Un corpo con energia positiva arriva da lontano, rimbalza sulla barriera e torna all'infinito: è l'iperbole. Dmitri riconosce nel disegno tutte le orbite viste finora, in un solo grafico.

![I punti di inversione radiale sono le intersezioni fra l'energia totale e il potenziale efficace.](../../libro/fig/physics-13-02.svg "355x366")

## Orbite che si chiudono {#chiuse}

Dmitri nota un'ultima cosa nel grafico del potenziale efficace: un corpo che oscilla fra pericentro e apocentro potrebbe, in principio, tornare al pericentro in un punto diverso del cielo, e l'orbita, invece di un'ellisse, sarebbe una rosetta che non si chiude mai. Sigrid gli spiega che la forza di gravità di Newton lo esclude: il tempo di un'oscillazione radiale è esattamente uguale al tempo di un giro, e l'orbita si chiude su se stessa. È una proprietà rara. Nel 1873 il matematico francese Joseph Bertrand dimostrò che, fra tutte le forze centrali che dipendono da una potenza della distanza, soltanto due producono orbite legate sempre chiuse: quella inversamente proporzionale al quadrato della distanza e quella proporzionale alla distanza, come una molla. Le piccole rosette che si osservano davvero, come quella dell'orbita di Mercurio, sono il segno di qualcosa che si aggiunge alla legge di Newton.

## Il lancio {#lancio}

La capsula parte. La rotaia la accelera in poco più di un secondo, con un'accelerazione che nessun essere umano sopporterebbe, fino a poco più della velocità circolare a livello del suolo, e la capsula sale lungo un'ellisse il cui apocentro si trova all'altezza della stazione. Lassù un piccolo razzo a bordo la spinge ancora, quanto basta per rendere circolare l'orbita: senza quella spinta, la capsula tornerebbe a sfiorare il suolo al giro successivo. Sigrid annota sul registro l'energia fornita: quasi tutta dalla rotaia, alimentata dai pannelli solari dell'avamposto, e soltanto una piccola parte dal razzo.

## Che cosa portare con sé {#portare}

Un satellite su un'orbita circolare ha un'energia totale negativa, $-GMm/(2r)$, uguale all'opposto della sua energia cinetica. Per salire su un'orbita più alta bisogna dargli energia, e il satellite ne esce più lento. L'energia totale decide la forma dell'orbita: ellisse se negativa, parabola se nulla, iperbole se positiva. Il potenziale efficace riassume il moto radiale in una curva con un minimo, che corrisponde all'orbita circolare. I paragrafi del libro [«Energia delle orbite e velocità di fuga»](unit:physics-13#s-4-8) e [«Potenziale efficace e classificazione delle orbite»](unit:physics-13#s-4-9) ne contengono le dimostrazioni.

## Domande di controllo {#controllo}

::: esercizio Il rapporto fra le energie [base]
Per un satellite su un'orbita circolare, quanto vale il rapporto fra l'energia cinetica e l'energia potenziale?
>>> soluzione
$K/U = -1/2$: l'energia cinetica è metà, con il segno opposto, dell'energia potenziale.
:::

::: esercizio La velocità al pericentro [medio]
Un satellite su un'ellisse con semiasse di 10 000 km passa al pericentro a 7000 km dal centro del pianeta. Con l'equazione di vis viva, quanto vale la sua velocità al pericentro?
>>> soluzione
$v^2 = GM(2/r - 1/a)$, con $GM$ circa {{gm|2}} × 10¹⁴ m³/s²: $v$ circa {{vv|0}} m/s.
:::

::: esercizio L'energia per salire [medio]
Perché portare un satellite da un'orbita circolare bassa a una più alta richiede energia, anche se sull'orbita più alta il satellite va più piano?
>>> soluzione
Perché l'energia potenziale cresce più di quanto cali l'energia cinetica: l'energia totale, $-GMm/(2r)$, diventa meno negativa al crescere di $r$.
:::
