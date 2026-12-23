---
id: m13
titolo: La curva del masso
sottotitolo: Una curva stretta attorno a un grande masso, l'accelerazione centripeta che le ruote devono dare e il limite di velocità deciso con il raggio, l'aderenza e il comfort dei passeggeri
tipo: caso
livello: applica
minuti: 35
luogo: raro:masso
concetti: accelerazione centripeta; moto circolare uniforme; componenti tangenziale e normale dell'accelerazione; velocità lungo la traiettoria; limiti delle idealizzazioni cinematiche
fonti: Libro della galassia, capitolo «Traiettorie e lanci», paragrafi «Moto circolare uniforme» e «Moto nel piano: componenti tangenziale e normale»; la curva della pista è di fantasia
c-ad: 0.6*g
c-vd: sqrt(ad*30)
c-kd: vd*3.6
c-aw: 0.3*g
c-vw: sqrt(aw*30)
c-kw: vw*3.6
c-ve: sqrt(0.6*9.81*30)
c-vc: sqrt(2*30)
c-kc: vc*3.6
c-bk: atan(100/(30*g))*180/pi
---
## La curva {#curva}

La pista che collega la colonia alla miniera aggira un masso enorme, un blocco di roccia caduto dalla scogliera migliaia di anni fa, con una curva stretta: un arco di circonferenza con un raggio di circa trenta metri, misurato sul centro della carreggiata. Prima e dopo la curva la pista è diritta per centinaia di metri, e i rover vi arrivano veloci. In un anno due rover sono usciti di strada nella curva, per fortuna senza feriti. Il consiglio della colonia chiede a Ines Calderón, che si occupa anche della sicurezza delle piste, di proporre un limite di velocità.

## Che cosa chiede la curva {#centripeta}

Un rover che percorre la curva a velocità costante si muove di moto circolare uniforme, e ha un'accelerazione centripeta $v^2/r$ diretta verso il centro della curva. Questa accelerazione deve essergli data da qualcosa. Su una pista piana, l'unica cosa che può spingere il rover verso il centro è l'attrito laterale fra gli pneumatici e il suolo. Lo studio delle forze, in un'altra unità, mostra che l'attrito può dare al massimo un'accelerazione pari al coefficiente di aderenza moltiplicato per la gravità, $\mu g$. Se la curva richiede un'accelerazione centripeta maggiore, gli pneumatici slittano, e il rover prosegue verso l'esterno, quasi in linea retta, come un sasso lasciato andare da una fionda.

La condizione di sicurezza è quindi

$$ \frac{v^2}{r} \le \mu\,g \qquad\Rightarrow\qquad v \le \sqrt{\mu\,g\,r} . $$

## I numeri {#numeri}

Sulla pista asciutta il coefficiente di aderenza dei rover vale circa 0,6. Con la gravità del pianeta l'accelerazione laterale massima vale circa {{ad|2}} m/s², e con un raggio di trenta metri la velocità massima vale circa {{vd|1}} m/s, cioè circa {{kd|0}} km/h. Sulla pista bagnata l'aderenza scende a circa 0,3, l'accelerazione massima a circa {{aw|2}} m/s², e la velocità massima a circa {{vw|1}} m/s, circa {{kw|0}} km/h.

I due incidenti dell'anno erano avvenuti a velocità stimate di circa 50 km/h, entrambe in giorni di pioggia. Il calcolo li spiega: a quella velocità la curva richiede un'accelerazione centripeta di circa 6,4 m/s², più del doppio di quella che le ruote possono dare sul bagnato.

La gravità del pianeta entra nel calcolo in un modo che i coloni arrivati dalla Terra tendono a dimenticare. Sulla Terra, con la stessa aderenza e lo stesso raggio, la velocità massima sull'asciutto sarebbe di circa {{ve|1}} m/s: la gravità più debole del pianeta riduce l'aderenza disponibile e, con essa, la velocità a cui si può affrontare una curva. Una curva che sulla Terra si prende tranquillamente a 48 km/h, qui richiede di rallentare.

## Il comfort dei passeggeri {#comfort}

Il limite di aderenza riguarda la sicurezza, più che la comodità. I passeggeri di un rover sentono l'accelerazione centripeta come una spinta verso l'esterno della curva, e un'accelerazione laterale di cinque metri al secondo quadrato, vicina al limite dell'asciutto, li schiaccia contro le portiere e fa scivolare i carichi non fissati. Le norme di progetto delle strade terrestri usano per il comfort accelerazioni laterali molto più basse, di uno o due decimi di g. Ines adotta come limite di comfort due metri al secondo quadrato, una spinta laterale che i passeggeri avvertono senza disagio. La velocità corrispondente vale $\sqrt{2 \times 30} \approx {{vc|1}}$ m/s, circa {{kc|0}} km/h.

## La proposta {#proposta}

La proposta di Ines al consiglio ha tre parti. La prima è un limite di velocità di 25 km/h nella curva, che sta sotto il limite di comfort e ben sotto il limite di aderenza anche sulla pista bagnata. La seconda è un cartello di avviso e un rallentatore a cento metri dalla curva, sul rettilineo, perché i rover arrivino già lenti: la frenata deve avvenire prima della curva, sul tratto diritto, dove le ruote possono usare tutta la loro aderenza per frenare. In curva, una parte dell'aderenza è già impegnata a dare l'accelerazione centripeta, e ne resta meno per frenare. La terza è una sopraelevazione della carreggiata, cioè un'inclinazione verso l'interno della curva.

## La sopraelevazione {#sopraelevazione}

Su una carreggiata inclinata verso l'interno, la reazione del suolo, perpendicolare alla carreggiata, ha anch'essa una componente diretta verso il centro della curva, e contribuisce all'accelerazione centripeta insieme all'attrito. Per ogni velocità esiste un angolo di inclinazione per cui la reazione del suolo basta da sola, senza bisogno di attrito laterale: lo studio delle forze mostra che vale $\tan\beta = v^2/(r g)$. Per una velocità di progetto di 10 m/s, circa 36 km/h, sulla curva del masso l'angolo vale circa {{bk|0}} gradi. Ines propone un'inclinazione più modesta, di sei gradi, che aiuta senza rendere la curva pericolosa per i rover lenti o fermi, che con un'inclinazione forte tenderebbero a scivolare verso l'interno sul fondo bagnato.

## Entrare e uscire dalla curva {#raccordo}

Un dettaglio della curva del masso sfugge a chi la guarda sulla carta. Fra il rettilineo e l'arco di circonferenza, la pista passava di colpo da un raggio di curvatura infinito a uno di trenta metri. Un rover che entrava in curva a velocità costante passava quindi in un istante da un'accelerazione centripeta nulla a una di qualche metro al secondo quadrato. L'autista doveva girare il volante di scatto, e i passeggeri sentivano uno strattone laterale. Le strade e le ferrovie della Terra evitano questi salti con tratti di raccordo, in cui il raggio di curvatura diminuisce gradualmente lungo la strada: l'accelerazione centripeta cresce allora in modo continuo, e il volante si gira lentamente.

Ines propone di ridisegnare l'ingresso e l'uscita della curva con due raccordi di una quarantina di metri ciascuno. Sui raccordi il raggio passa gradualmente da molto grande a trenta metri, e l'accelerazione laterale cresce in circa quattro secondi alla velocità di progetto. La modifica costa poco, perché il terreno ai lati della pista è libero, e rende la curva più prevedibile: un autista che entra un po' troppo veloce se ne accorge sul raccordo, quando l'accelerazione laterale cresce più del previsto, e ha il tempo di frenare prima del tratto più stretto.

## Che cosa insegna il caso {#insegna}

Il caso usa l'accelerazione centripeta come una richiesta: per percorrere un arco di raggio $r$ alla velocità $v$, un veicolo deve ricevere un'accelerazione $v^2/r$ verso il centro, e qualcuno deve fornirla. Il limite di velocità di una curva nasce dal confronto fra questa richiesta e ciò che le ruote, il suolo e i passeggeri possono dare. Il raggio della curva conta in proporzione inversa, la velocità con il suo quadrato: raddoppiare la velocità quadruplica l'accelerazione richiesta, come raddoppiarla quadruplica lo spazio di frenata. Il consiglio approva la proposta, e i lavori di sopraelevazione cominciano nella stagione secca.

## Domande di controllo {#controllo}

::: esercizio Una curva più larga [medio]
Se la curva avesse un raggio di 60 m, quale velocità massima si potrebbe tenere sul bagnato su {{pianeta}}? E con il limite di comfort di 2 m/s²?
>>> soluzione
Sul bagnato: $\sqrt{{{aw|2}} \times 60} \approx 12{,}3$ m/s, circa 44 km/h. Con il comfort: $\sqrt{2 \times 60} \approx 11{,}0$ m/s, circa 39 km/h. Raddoppiare il raggio moltiplica le velocità massime per $\sqrt 2$.
:::

::: esercizio Frenare in curva [avanzato]
Sul bagnato l'aderenza dà al massimo {{aw|2}} m/s² in tutte le direzioni. Un rover percorre la curva di 30 m a 6 m/s e frena. Quale decelerazione massima può usare senza slittare?
>>> soluzione
L'accelerazione centripeta vale $36/30 = 1{,}2$ m/s². La somma vettoriale delle componenti normale e tangenziale non deve superare {{aw|2}} m/s², quindi la decelerazione massima vale $\sqrt{{{aw|2}}^2 - 1{,}2^2} \approx 2{,}2$ m/s², meno di quella disponibile sul rettilineo.
:::

::: esercizio La sopraelevazione [medio]
Con quale inclinazione della carreggiata la curva di 30 m si percorrerebbe a 8 m/s senza bisogno di attrito laterale, su {{pianeta}}? E sulla Terra?
>>> soluzione
$\tan\beta = v^2/(rg) = 64/(30 \times {{g|2}}) \approx 0{,}254$, cioè circa $14^\circ$. Sulla Terra $64/(30 \times 9{,}81) \approx 0{,}217$, circa $12^\circ$: con la gravità minore serve un'inclinazione maggiore.
:::
