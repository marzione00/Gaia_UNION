---
id: m03
titolo: Potenza, perdite e paesaggi di energia
sottotitolo: Il lavoro delle forze dissipative, la potenza e il rendimento delle macchine, il costo di un chilowattora e i diagrammi di energia potenziale fino alla velocità di fuga, discussi fra le rovine dell'osservatorio
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: lavoro delle forze dissipative; potenza; rendimento; costo energetico; diagrammi di energia potenziale; punti di inversione; energia potenziale gravitazionale e velocità di fuga; conservazione dell'energia meccanica
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafi «Potenza, rendimento e costo energetico», «Diagrammi di energia ed equilibrio» e «Gravitazione come applicazione energetica, rotazione e sistemi»; J. Watt e la definizione del cavallo vapore, in R. L. Hills, Power from Steam (Cambridge University Press, 1989); D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), capitolo 5
c-pg: 2400*g*12/60
c-pf: 0.01*2400*g*180/60
c-pt: 2400*g*12/60+0.01*2400*g*180/60
c-pe: (2400*g*12/60+0.01*2400*g*180/60)/0.85
c-ev: (2400*g*12/60+0.01*2400*g*180/60)/0.85*60/3.6e6
c-ed: (2400*g*12/60+0.01*2400*g*180/60)/0.85*60/3.6e6*120
c-gm: 6.674e-11*M
c-ve: sqrt(2*6.674e-11*M/(R*1000))/1000
c-vee: sqrt(2*6.674e-11*5.972e24/6.371e6)/1000
c-uu: 6.674e-11*M*1/(R*1000)/1e6
c-dh: 100*1000/(R*1000)*100
---
## Le rovine dell'osservatorio {#rovine}

Sulla dorsale a ovest della colonia restano i muri di un osservatorio costruito per seguire le eclissi del pianeta, abbandonato quando la colonia trasferì gli strumenti in una cupola più vicina. Oksana Hrytsenko ci sale con Ananya Rao per recuperare il motore della cupola, che potrebbe servire alla miniera, e per misurarne la potenza. La visita diventa una lezione su tre domande che il bilancio dell'energia, da solo, lascia aperte: dove va l'energia che l'attrito sottrae, quanto in fretta una macchina compie lavoro, e che cosa si impara disegnando l'energia potenziale in funzione della posizione.

## Dove va l'energia dissipata {#dissipazione}

Nel modulo sulla miniera, l'attrito delle ruote riduceva l'energia meccanica del carrello lungo la discesa. Il bilancio si scrive in generale così: il lavoro delle forze non conservative è uguale alla variazione dell'energia meccanica,

$$ W_\text{nc} = \Delta K + \Delta U . $$

Per l'attrito il lavoro è negativo, e l'energia meccanica diminuisce. L'energia, però, scompare soltanto dal conto meccanico. Le ruote e la rotaia si scaldano, l'aria vibra con il rumore del carrello, la gomma e l'acciaio si deformano un poco. Tutte queste trasformazioni aumentano l'energia interna dei corpi coinvolti, l'energia associata al moto disordinato delle loro molecole. Se si include anche questa forma, l'energia totale di un sistema isolato si conserva sempre: è uno dei principi più solidi della fisica. La meccanica conserva l'energia meccanica soltanto quando l'attrito è trascurabile; la fisica conserva l'energia totale in ogni caso.

L'energia dissipata, tuttavia, è difficile da recuperare. Il calore delle ruote si disperde nell'aria fredda della galleria, e nessuna macchina può riconvertirlo interamente in lavoro. Per questo, in ingegneria, si parla di perdite: l'energia resta, ma in una forma meno utile.

## La potenza {#potenza}

Due argani che sollevano lo stesso carrello alla stessa quota compiono lo stesso lavoro, ma uno può impiegarci un minuto e l'altro un'ora. La grandezza che distingue i due argani è la potenza, il lavoro compiuto nell'unità di tempo:

$$ P = \frac{W}{\Delta t} . $$

La potenza si misura in watt, un joule al secondo. Il nome ricorda James Watt, che alla fine del Settecento, per vendere le sue macchine a vapore, le confrontava con i cavalli che sostituivano, e introdusse il cavallo vapore, circa 746 watt nella versione britannica.

Per una forza che spinge un corpo a velocità costante nella propria direzione, il lavoro in un intervallo breve vale la forza per lo spostamento, e la potenza vale la forza per la velocità, $P = F\, v$. La formula spiega perché un motore di potenza limitata può tirare un carico grande soltanto lentamente: a parità di potenza, forza e velocità sono inversamente proporzionali.

## L'argano della miniera {#argano}

L'argano della miniera traina i carrelli pieni, 2400 chilogrammi ciascuno, su per i 180 metri della rotaia, superando un dislivello di 12 metri, in un minuto, a velocità costante. Il lavoro contro il peso vale $m g h$, e la potenza corrispondente $m g h/\Delta t$, circa {{pg|0}} W. Il lavoro contro l'attrito volvente, con un coefficiente di un centesimo, richiede altri {{pf|0}} W circa. La potenza meccanica totale è di circa {{pt|0}} W.

Lungo la salita il carrello viaggia a tre metri al secondo, e la forza di trazione vale la potenza divisa per la velocità. Il risultato coincide, come deve, con la somma della componente del peso lungo la rotaia e dell'attrito: due modi di calcolare la stessa forza, uno con l'energia e uno con le forze.

## Il rendimento {#rendimento}

Il motore elettrico dell'argano assorbe dalla rete più potenza di quella che fornisce al carrello, perché una parte si disperde in calore negli avvolgimenti, nei cuscinetti e negli ingranaggi. Il rapporto fra la potenza utile e la potenza assorbita è il rendimento,

$$ \eta = \frac{P_\text{utile}}{P_\text{assorbita}} , $$

un numero compreso fra zero e uno. I motori elettrici moderni hanno rendimenti alti, fra l'85 e il 95 per cento; un motore a combustione interna raramente supera il 40. Con un rendimento complessivo dell'85 per cento, l'argano della miniera assorbe circa {{pe|0}} W.

Il rendimento di una catena di macchine è il prodotto dei rendimenti delle singole macchine. Se la centrale produce elettricità con un rendimento del 35 per cento, la linea la trasporta con un rendimento del 95 e il motore la usa con un rendimento dell'85, il rendimento complessivo, dal combustibile al carrello, è circa il 28 per cento. Ogni anello della catena aggiunge le sue perdite.

## Il costo energetico {#costo}

Oksana conta l'energia in chilowattora, un'unità di energia pari al lavoro di una potenza di mille watt per un'ora, cioè 3,6 milioni di joule. Ogni salita di un carrello pieno costa alla centrale circa {{ev|3}} kWh, e con centoventi salite al giorno la miniera consuma, per il solo argano, circa {{ed|1}} kWh. Il numero entra nel piano energetico della colonia accanto al riscaldamento dei moduli, alle lampade delle serre e ai rover.

Il costo energetico di un'operazione si esprime spesso per unità di prodotto: per l'argano, circa quattro centesimi di chilowattora per tonnellata di minerale estratta. Il confronto fra operazioni diverse, su questa base, guida le scelte: se un metodo di trasporto più lento ma più efficiente riduce il costo per tonnellata, conviene, a patto che la produzione giornaliera resti sufficiente.

## I diagrammi di energia potenziale {#diagrammi}

Ananya ha portato una pista per biglie con due avvallamenti e una gobba fra loro, e Oksana la usa per introdurre uno strumento che i fisici adoperano ovunque: il diagramma di energia potenziale. Si disegna l'energia potenziale della biglia in funzione della posizione lungo la pista: la curva ha la stessa forma della pista, perché l'energia potenziale è proporzionale alla quota. Poi si traccia una linea orizzontale all'altezza dell'energia meccanica totale della biglia, che, senza attrito, resta costante.

In ogni punto, la distanza fra la linea dell'energia totale e la curva dell'energia potenziale è l'energia cinetica. Dove la curva sta sotto la linea, la biglia si muove; dove la curva tocca la linea, l'energia cinetica è nulla e la biglia si ferma per un istante e torna indietro: sono i punti di inversione. Dove la curva supera la linea, la biglia non può arrivare, perché vi avrebbe un'energia cinetica negativa. Il diagramma mostra a colpo d'occhio dove il moto è possibile e dove è vietato.

Una biglia lasciata andare in uno degli avvallamenti, con un'energia minore della cima della gobba, oscilla fra due punti di inversione, sempre nello stesso avvallamento. Con un'energia maggiore supera la gobba e percorre tutta la pista. La pendenza della curva, infine, dà la forza: dove l'energia potenziale scende, la forza spinge verso valle, e la sua intensità è tanto maggiore quanto più ripida è la curva. Nei minimi la forza è nulla e l'equilibrio è stabile; nella cima della gobba la forza è nulla e l'equilibrio è instabile.

Il diagramma funziona per qualunque forza conservativa, anche quando non c'è nessuna pista. Per due atomi di una molecola, l'energia potenziale in funzione della distanza ha un minimo, che corrisponde alla lunghezza del legame: gli atomi oscillano attorno a quella distanza, fra due punti di inversione, e se ricevono abbastanza energia si separano, e la molecola si rompe.

## L'energia potenziale di un pianeta intero {#gravitazione}

La formula $m g h$ vale vicino alla superficie, dove il peso è quasi costante. Lontano dal pianeta, la forza di gravità diminuisce con il quadrato della distanza dal centro, e l'energia potenziale gravitazionale di un corpo di massa $m$ a distanza $r$ dal centro di un pianeta di massa $M$ si scrive

$$ U(r) = -\frac{G\, M\, m}{r} , $$

con lo zero scelto a distanza infinita. Il valore è negativo, e cresce verso lo zero allontanandosi. Il diagramma di questa energia potenziale è un pozzo, profondo vicino al pianeta e sempre più piatto lontano. Su {{pianeta}}, il prodotto $G M$ vale circa {{gm}} m³/s², e un chilogrammo sulla superficie si trova a circa {{uu|1}} milioni di joule sotto il bordo del pozzo.

Un corpo lanciato verso l'alto con un'energia meccanica negativa resta nel pozzo: sale fino a un punto di inversione e ricade. Con un'energia meccanica nulla o positiva esce dal pozzo e non torna più. La velocità minima per uscire, la velocità di fuga, si ottiene imponendo un'energia totale nulla alla superficie:

$$ \tfrac12\, v_f^2 - \frac{G M}{R} = 0 \qquad\Rightarrow\qquad v_f = \sqrt{\frac{2 G M}{R}} , $$

circa {{ve|2}} km/s su {{pianeta}}, contro i circa {{vee|1}} km/s della Terra. La formula $m g h$ è l'approssimazione di questa energia per dislivelli piccoli rispetto al raggio del pianeta: per un dislivello di cento chilometri, circa l'{{dh|1}} per cento del raggio, l'errore della formula approssimata è già di quell'ordine.

## Che cosa portare con sé {#portare}

Le forze dissipative trasformano energia meccanica in energia interna; l'energia totale si conserva sempre, quella meccanica soltanto in assenza di dissipazione. La potenza è il lavoro nell'unità di tempo, e vale $F v$ per una forza parallela alla velocità. Il rendimento è il rapporto fra potenza utile e potenza assorbita, e in una catena di macchine si moltiplica. Il diagramma di energia potenziale mostra le regioni permesse, i punti di inversione e gli equilibri. Lontano da un pianeta l'energia potenziale vale $-G M m/r$, e la velocità di fuga è quella che porta l'energia meccanica a zero.

I diagrammi di energia e l'equilibrio sono trattati più a fondo nel paragrafo [«Diagrammi di energia ed equilibrio»](unit:physics-08#s-3-7).

## Domande di controllo {#controllo}

::: esercizio L'argano più lento [base]
Se l'argano impiegasse due minuti invece di uno per la stessa salita, come cambierebbero il lavoro, la potenza e l'energia consumata?
>>> soluzione
Il lavoro e l'energia consumata restano gli stessi, se il rendimento non cambia. La potenza si dimezza.
:::

::: esercizio Il rendimento della catena [medio]
Una lampada delle serre riceve energia da una catena formata da pannelli solari con rendimento del 22 per cento, accumulatori con rendimento del 90 per cento e una lampada che converte in luce utile il 45 per cento dell'energia elettrica. Quale frazione della luce della stella diventa luce per le piante?
>>> soluzione
Il rendimento complessivo è $0{,}22 \times 0{,}90 \times 0{,}45 \approx 0{,}089$, circa il 9 per cento.
:::

::: esercizio Il punto di inversione [medio]
Una biglia parte da ferma a 30 cm di quota su una pista senza attrito, con una gobba alta 25 cm e un secondo avvallamento. A quale quota si trova il punto di inversione dall'altra parte?
>>> soluzione
A 30 cm, la stessa quota di partenza: la biglia supera la gobba, perché 30 cm è più di 25, e si ferma dove l'energia potenziale torna uguale all'energia totale.
:::
