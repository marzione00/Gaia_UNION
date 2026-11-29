---
id: m06
titolo: La rampa del magazzino
sottotitolo: Un esperimento con un carrello, una rampa di tre metri e una fotocellula per verificare la conservazione dell'energia e misurare quanta ne sottrae l'attrito, nel magazzino dell'avamposto
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: conservazione dell'energia meccanica; lavoro delle forze dissipative; energia cinetica; energia potenziale gravitazionale; teorema dell'energia cinetica
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafi [«Conservazione dell'energia meccanica e dissipazione»](unit:physics-08#s-3-5) e [«Casi di studio e attività sperimentali»](unit:physics-08#casi); misure della classe di Ananya Rao, dati di fantasia costruiti per l'esercizio
c-vi: sqrt(2*g*0.6)
c-ep: 2*g*0.6
c-ek: 0.5*2*(0.05/0.017)^2
c-dl: 2*g*0.6-0.5*2*(0.05/0.017)^2
c-ff: (2*g*0.6-0.5*2*(0.05/0.017)^2)/3
c-mu: (2*g*0.6-0.5*2*(0.05/0.017)^2)/3/(2*g*cos(asin(0.2)))
---
## Il magazzino dell'avamposto {#magazzino}

L'avamposto a sud della colonia ha un magazzino lungo e stretto, con un pavimento di cemento e una rampa di carico che i tecnici usano per far scendere i carrelli dai camion. Ananya Rao e i suoi compagni ottengono il permesso di usarla per un pomeriggio, con un carrello da laboratorio di due chilogrammi, quattro ruote su cuscinetti e una bandierina di cinque centimetri fissata sopra. La rampa è lunga tre metri; alla base, una fotocellula misura il tempo che la bandierina impiega a passare davanti al raggio. La domanda dell'esperimento è semplice: l'energia potenziale persa dal carrello nella discesa diventa tutta energia cinetica?

## La previsione {#previsione}

Se l'unica forza che compie lavoro è il peso, l'energia meccanica si conserva, e il carrello, partito da fermo, arriva alla base con $\tfrac12 m v^2 = m g h$. Con la rampa sollevata di 60 cm all'estremità alta, la previsione è $v = \sqrt{2 g h}$, circa {{vi|2}} m/s. La massa del carrello, la lunghezza della rampa e la sua forma non contano. La previsione ignora tre effetti: l'attrito nei cuscinetti e fra ruote e rampa, la resistenza dell'aria e l'energia cinetica di rotazione delle ruote. L'aria del pianeta è così rarefatta che la sua resistenza, alle velocità del carrello, è del tutto trascurabile; le ruote sono leggere, e la loro rotazione assorbe meno dell'uno per cento dell'energia. Resta l'attrito, ed è proprio ciò che l'esperimento vuole misurare.

## La misura {#misura}

La classe ripete la discesa per quattro altezze dell'estremità alta, lasciando il carrello da fermo con un fermo a scatto, sempre dallo stesso punto, e misura cinque volte il tempo di passaggio per ciascuna altezza. La velocità alla base è la lunghezza della bandierina divisa per il tempo di passaggio.

| altezza (m) | tempo di passaggio medio (ms) | velocità misurata (m/s) | velocità senza attrito (m/s) |
|---:|---:|---:|---:|
| 0,30 | 26,1 | 1,92 | 2,23 |
| 0,45 | 20,1 | 2,49 | 2,73 |
| 0,60 | 17,0 | 2,94 | 3,15 |
| 0,75 | 15,0 | 3,33 | 3,52 |

Le velocità misurate sono sempre minori di quelle previste, come ci si aspetta se l'attrito sottrae energia. La differenza assoluta diminuisce un poco al crescere dell'altezza; quella relativa diminuisce di più, dal 14 per cento della discesa più bassa al 5 per cento della più alta.

## L'energia perduta {#perduta}

Per l'altezza di 60 cm, il carrello perde un'energia potenziale $m g h$ di circa {{ep|2}} J e arriva alla base con un'energia cinetica di circa {{ek|2}} J. La differenza, circa {{dl|2}} J, è l'energia sottratta dall'attrito lungo i tre metri della rampa, cioè il lavoro, cambiato di segno, delle forze dissipative. Ripetendo il conto per le altre altezze, la classe trova valori molto simili: 1,29 J, 1,25 J, 1,27 J e 1,29 J, dalla discesa più bassa alla più alta.

Il risultato ha una spiegazione semplice. Il lavoro dell'attrito è il prodotto della forza di attrito per la lunghezza percorsa, e la lunghezza è sempre la stessa, tre metri. La forza di attrito volvente è proporzionale alla forza normale, che vale $m g \cos\theta$ e cambia pochissimo per inclinazioni di pochi gradi. L'energia perduta dovrebbe quindi essere quasi indipendente dall'altezza, con una diminuzione di un paio di centesimi di joule fra la rampa meno inclinata e la più inclinata, e i dati, entro le loro incertezze, lo confermano.

## Il coefficiente di attrito {#coefficiente}

Dall'energia perduta si ricava la forza media di attrito: divisa per tre metri, l'energia di circa {{dl|2}} J dà una forza di circa {{ff|2}} N. Il rapporto fra questa forza e la forza normale, il coefficiente di attrito volvente efficace del carrello, vale circa {{mu|3}}. Il valore comprende l'attrito dei cuscinetti, quello delle ruote sul cemento della rampa e il piccolo contributo della rotazione delle ruote. È un valore tipico per un carrello da laboratorio su cuscinetti.

## Le incertezze {#incertezze}

La fotocellula misura i tempi con una risoluzione di un decimo di millisecondo, e la dispersione delle cinque misure è di circa due decimi di millisecondo: l'incertezza sulla velocità è di circa l'uno per cento, e quella sull'energia cinetica del due per cento, circa 0,2 J. L'energia perduta, che è una differenza fra due numeri grandi e vicini, ha quindi un'incertezza relativa molto maggiore, circa il quindici per cento. È una lezione generale: quando una grandezza si ricava come differenza di due misure simili, l'incertezza relativa cresce. Le differenze fra i quattro valori dell'energia perduta, di pochi centesimi di joule, sono più piccole dell'incertezza: i dati sono compatibili con un'energia perduta costante, e la piccola diminuzione prevista resta al di sotto di ciò che la misura può rivelare.

## Che cosa ne ricava la classe {#conclusione}

La conservazione dell'energia meccanica, con il solo peso, prevede velocità un poco più alte di quelle misurate. Il bilancio corretto, che include il lavoro dell'attrito, spiega i dati di tutte e quattro le altezze con un unico coefficiente. La classe conclude che il modello con un attrito volvente costante descrive bene la rampa, e che l'energia sottratta dall'attrito, poco più di un joule per discesa, diventa energia interna dei cuscinetti, delle ruote e del cemento, che si scaldano di una quantità troppo piccola per essere misurata con un termometro.

## Il pianeta e la Terra {#terra}

Ananya propone di confrontare il risultato con quello che la stessa classe otterrebbe sulla Terra. Con la stessa rampa e lo stesso carrello, la velocità senza attrito alla base crescerebbe con la radice della gravità, e l'energia potenziale persa sarebbe circa il 19 per cento più grande. Anche l'attrito volvente crescerebbe nella stessa proporzione, perché è proporzionale alla forza normale, e quindi al peso. Il rapporto fra l'energia dissipata e l'energia potenziale persa, che dipende soltanto dal coefficiente e dall'inclinazione, resterebbe lo stesso. La conclusione dell'esperimento, il modello di un attrito volvente costante, è quindi indipendente dal pianeta in cui la si verifica; cambiano soltanto i numeri.

## Esercizi {#esercizi}

::: esercizio Una rampa più lunga [medio]
Se la rampa fosse lunga 6 m invece di 3, con la stessa altezza di 60 cm, quale velocità si aspetterebbe la classe alla base?
>>> soluzione
L'energia perduta raddoppia, circa 2,53 J, e l'energia cinetica alla base scende a circa $9{,}92 - 2{,}53 \approx 7{,}39$ J. La velocità vale $\sqrt{2 \times 7{,}39/2} \approx 2{,}72$ m/s.
:::

::: esercizio La differenza di due numeri vicini [base]
Con un'incertezza di 0,2 J sull'energia cinetica e di 0,05 J sull'energia potenziale, quale incertezza ha l'energia perduta di circa 1,26 J? Quale incertezza relativa?
>>> soluzione
Sommando le incertezze, circa 0,25 J; l'incertezza relativa è circa il 20 per cento. Combinandole come incertezze indipendenti, circa 0,21 J, poco meno del 17 per cento.
:::
