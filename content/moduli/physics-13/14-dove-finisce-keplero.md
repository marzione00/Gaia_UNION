---
id: m14
titolo: Dove finisce Keplero
sottotitolo: Fra le rovine del campo della prima spedizione, il diario di una boa radio perduta diventa l'occasione per elencare le ipotesi delle orbite di Keplero e stimare quando cedono, dallo schiacciamento del pianeta alle lune, dalla stella ai punti di Lagrange, fino alla relatività
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:spedizione
concetti: perturbazioni e problema dei tre corpi; punti di Lagrange; orbite basse; orbita sincrona; terza legge di Keplero; leggi di Keplero
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafo «Perturbazioni, tre corpi e punti di Lagrange»; J.-L. Lagrange, «Essai sur le problème des trois corps» (1772); H. Poincaré, «Sur le problème des trois corps et les équations de la dynamique», Acta Mathematica 13 (1890); il diario della spedizione è di fantasia
c-ms: a^3/(year/365.25)^2
c-mp: g*(R*1000)^2/6.674e-11/1e24
c-rh: a*1.496e8*((g*(R*1000)^2/6.674e-11)/(3*ms*1.989e30))^(1/3)/1e6
c-rh2: rh/2
c-th: 2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))/60
c-gr: 6*pi*g*(R*1000)^2/(299792458^2*(R+100)*1000)*(365.25*1440/th)*206265
c-pr: 9.1*Lstar/a^2
---
## Il diario della boa {#diario}

Il campo della prima spedizione è una spianata a ovest di {{colonia}}, dove l'equipaggio montò le prime tende pressurizzate prima di scavare le cupole. Oggi restano le fondazioni, qualche telaio piegato dai meteoriti e un container sventrato. Nel container, anni fa, è stato ritrovato un diario di bordo, e Sigrid Holm lo usa ogni anno per una lezione che chiama «dove finisce Keplero».

Una delle pagine del diario racconta la storia di una boa radio. Prima di scendere, l'equipaggio aveva lasciato in un'orbita alta, fuori dalla portata delle lune, un piccolo trasmettitore che doveva segnalare la posizione del pianeta alle navi in arrivo. L'orbita, calcolata con le leggi di Keplero, era circolare e stabile. Dopo tre anni la boa aveva un'orbita allungata; dopo cinque, il suo segnale si spense. I calcoli successivi mostrarono che le lune e la stella ne avevano deformato l'orbita fino a portarla a un incontro ravvicinato con la luna più esterna, che l'aveva lanciata fuori dal sistema del pianeta.

La storia della boa serve a Sigrid per elencare le ipotesi delle leggi di Keplero, e per mostrare che ciascuna, in un caso pratico, prima o poi cede.

## Prima ipotesi: un pianeta perfettamente sferico {#sfera}

Le leggi di Keplero valgono per un satellite attratto da un punto, o da una sfera a strati omogenei, che per il teorema dei gusci attrae come un punto. Un pianeta che ruota, però, è un poco schiacciato ai poli e rigonfio all'equatore, e il rigonfiamento attira il satellite verso il piano equatoriale. L'effetto principale è una rotazione lenta del piano dell'orbita attorno all'asse del pianeta, la precessione dei nodi, tanto più rapida quanto più l'orbita è bassa.

Sulla Terra la precessione dei nodi è usata per un'orbita particolare, l'orbita eliosincrona: scegliendo con cura la quota e l'inclinazione, il piano dell'orbita ruota di circa un grado al giorno, lo stesso angolo di cui la Terra avanza lungo la sua orbita attorno al Sole. Un satellite su quest'orbita passa sopra ogni luogo sempre alla stessa ora locale, e le sue fotografie hanno sempre la stessa illuminazione. Una perturbazione, opportunamente sfruttata, diventa uno strumento.

## Seconda ipotesi: due corpi soltanto {#due}

Le leggi di Keplero descrivono due corpi isolati. Attorno al pianeta, però, girano due lune, e il pianeta stesso gira attorno a una stella di circa {{ms|2}} masse solari. Ogni corpo aggiunto esercita sul satellite una forza in più, che per i satelliti bassi è piccolissima rispetto a quella del pianeta e per quelli alti diventa paragonabile.

Il problema dei tre corpi è privo, a differenza di quello dei due, di una soluzione generale in forma chiusa. Nel 1889 il re Oscar II di Svezia premiò una memoria di Henri Poincaré sul problema; durante la revisione emerse un errore, e nella versione corretta, pubblicata nel 1890, Poincaré scoprì che in certe condizioni le traiettorie di tre corpi sono estremamente sensibili ai dati iniziali: due satelliti partiti quasi dallo stesso punto, con quasi la stessa velocità, possono finire su orbite completamente diverse. È il fenomeno che oggi si chiama caos. La boa radio del diario ne è un esempio: un errore di pochi metri al secondo nella sua velocità iniziale avrebbe cambiato in modo radicale la data e l'esito del suo incontro con la luna.

## Fin dove comanda il pianeta {#hill}

Lontano dal pianeta, l'attrazione della stella e quella del pianeta diventano confrontabili. La regione in cui il pianeta riesce a trattenere un satellite contro l'attrazione della stella si chiama sfera di Hill, e il suo raggio si stima con

$$r_H \approx a \sqrt[3]{\frac{m}{3M_\star}},$$

dove $a$ è la distanza del pianeta dalla stella, $m$ la sua massa e $M_\star$ quella della stella. Per il pianeta, con una massa di {{mp|2}} × 10²⁴ kg, una distanza di {{a|2}} unità astronomiche e una stella di {{ms|2}} masse solari, il raggio di Hill vale circa {{rh|1}} milioni di chilometri. Le simulazioni numeriche mostrano che le orbite stabili stanno ben dentro questa sfera, in genere entro la metà del raggio, qui circa {{rh2|1}} milioni di chilometri. Più in là, un satellite del pianeta diventa, prima o poi, un satellite della stella.

## I punti di Lagrange {#lagrange}

Il problema dei tre corpi ha però alcune soluzioni esatte. Nel 1772 Joseph-Louis Lagrange dimostrò che, se due corpi girano su orbite circolari l'uno attorno all'altro, esistono cinque punti in cui un terzo corpo piccolo resta fermo rispetto a loro, ruotando con il sistema. Tre punti stanno sulla retta che unisce i due corpi e sono instabili: un satellite che si allontana un poco tende ad allontanarsi sempre di più, e per restarci deve correggere spesso la sua posizione. Gli altri due, ai vertici di due triangoli equilateri con i due corpi, sono stabili se la massa del corpo maggiore supera di circa venticinque volte quella del corpo minore. Per oltre un secolo quei punti restarono un risultato matematico; nel 1906 Max Wolf scoprì l'asteroide 588 Achilles nei pressi di uno dei punti triangolari di Giove, il primo dei cosiddetti asteroidi troiani.

Per la colonia, i punti di Lagrange fra il pianeta e la stella sono posti ideali per un osservatorio solare o per un deposito di propellente, che resta in posizione con poche manovre. Quelli fra il pianeta e ciascuna luna sono più difficili da usare, perché le due lune si perturbano a vicenda.

## Terza ipotesi: la gravità di Newton {#relativita}

L'ultima ipotesi è la teoria di Newton stessa. La relatività generale, formulata da Einstein nel 1915, prevede che un'orbita ellittica ruoti lentamente nel suo piano anche in assenza di altri corpi. Per Mercurio la rotazione aggiuntiva è di circa 43 secondi d'arco per secolo, la discrepanza che l'astronomia dell'Ottocento non riusciva a spiegare. Per un satellite su un'orbita poco ellittica alla quota della stazione orbitale, che compie un giro ogni {{th|1}} minuti, la rotazione relativistica dell'ellisse vale circa {{gr|0}} secondi d'arco all'anno: un effetto misurabile con strumenti di precisione, e irrilevante per la navigazione della navetta.

## Una forza senza massa: la luce {#luce}

Fra le perturbazioni ce n'è una che la gravitazione ignora del tutto: la pressione della luce. Un fotone trasporta quantità di moto, e una superficie che lo assorbe o lo riflette riceve una piccola spinta. Alla distanza della Terra dal Sole, una superficie che riflette tutta la luce ricevuta subisce una pressione di circa 9 micropascal; alla distanza del pianeta dalla sua stella, con un flusso di luce pari a circa {{flux|2}} volte quello che arriva alla Terra, la pressione vale circa {{pr|1}} micropascal. È una forza minuscola, ma agisce sempre, e per un oggetto leggero e con una grande superficie, come una vela sottile o lo specchio immaginato da Dmitri nelle serre, finisce per contare quanto le lune.

La pressione della luce, che per i satelliti è un disturbo, è anche un motore. Nel 2010 la sonda giapponese IKAROS dispiegò nello spazio interplanetario una vela di plastica sottilissima, larga una ventina di metri da un vertice all'altro, e dimostrò di poter cambiare la propria traiettoria usando soltanto la luce del Sole. La spinta era di circa un millesimo di newton, ma senza consumo di propellente; su tempi lunghi una vela accumula variazioni di velocità che un razzo pagherebbe con tonnellate di carburante.

## Il bilancio {#bilancio}

Sigrid riassume la lezione in una graduatoria, dalle orbite più basse alle più alte. Per un satellite vicino al pianeta, la correzione più importante viene dallo schiacciamento; per un satellite sincrono, dalle lune e dalla stella; per un satellite lontano, l'attrazione della stella diventa la forza principale, e le leggi di Keplero attorno al pianeta perdono significato. In tutti i casi, le orbite di Keplero restano il punto di partenza: le perturbazioni si calcolano come piccole correzioni a un'ellisse, e la boa del diario si sarebbe salvata con qualche manovra all'anno, se qualcuno avesse previsto la deriva.

## Domande di controllo {#controllo}

::: esercizio La sfera di Hill della Terra [medio]
Stima il raggio della sfera di Hill della Terra, con $m/M_\odot \approx 3 \times 10^{-6}$ e $a = 1{,}5 \times 10^{8}$ km.
>>> soluzione
$r_H \approx 1{,}5 \times 10^8 \times (10^{-6})^{1/3} = 1{,}5 \times 10^8 \times 10^{-2} = 1{,}5 \times 10^6$ km, circa un milione e mezzo di chilometri: la Luna, a 384 000 km, sta ben dentro.
:::

::: esercizio Il caos della boa [avanzato]
Perché un calcolo numerico molto preciso dell'orbita della boa, ripetuto con le stesse condizioni iniziali, darebbe sempre lo stesso risultato, e ciò nonostante la sua previsione a lungo termine resterebbe inaffidabile?
>>> soluzione
Perché il sistema è deterministico: le stesse condizioni iniziali producono la stessa traiettoria. Ma le condizioni iniziali reali si conoscono con un errore, e in un sistema caotico l'errore cresce esponenzialmente nel tempo, fino a rendere la previsione priva di significato.
:::
