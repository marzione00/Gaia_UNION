---
id: m01
titolo: Una luna con un'atmosfera
sottotitolo: Perché un corpo più piccolo di Mercurio trattiene più aria della Terra
tipo: capitolo
livello: base
minuti: 65
luogo: colonia
concetti: atmosfera di azoto; altezza di scala; densità dell'atmosfera; velocità di fuga
fonti: registro delle pozze di {{colonia}}, quaderno di apertura; A. M. Shaw, Astrochemistry, capitolo 10; Libro della galassia, capitolo «Titano, la chimica senza acqua», sezione Un'atmosfera più densa della nostra
c-gr: g/9.81
c-co2p: 100*co2
c-dayh: dayH
---

{{colonia}} sorge su una piana sedimentaria a quattordici chilometri dalle pozze, e il primo modulo del programma si tiene negli uffici del porto, dove sono esposti i profili di pressione dei due corpi messi a confronto.

## Le grandezze di Titano {#grandezze}

| Grandezza | Valore |
|---|---|
| raggio | 2 574,7 chilometri |
| massa | $1{,}345\times10^{23}$ chilogrammi |
| densità media | 1,88 grammi al centimetro cubo |
| gravità alla superficie | 1,352 metri al secondo quadrato |
| velocità di fuga | 2,64 chilometri al secondo |
| distanza da Saturno | circa 1,22 milioni di chilometri |
| periodo orbitale | poco meno di sedici giorni |
| temperatura al suolo | 93,65 kelvin |
| pressione al suolo | 1 467 ettopascal |

La densità media di 1,88 grammi al centimetro cubo indica un corpo composto per circa metà di roccia e per metà di ghiaccio d'acqua, struttura simile a quella di Ganimede e di Callisto.

Il confronto con Mercurio chiarisce la particolarità del satellite. Titano ha un raggio maggiore di quello di Mercurio, 2 574,7 chilometri contro 2 439,7, e una massa inferiore alla metà, perché metà del suo volume è occupata da ghiaccio invece che da roccia e metallo. Mercurio, con una gravità quasi tre volte maggiore, ha un'atmosfera trascurabile; Titano, con una gravità inferiore a quella della Luna, ha l'atmosfera più massiccia di tutti i corpi solidi del sistema solare dopo Venere. La spiegazione richiede due elementi distinti: la temperatura, che rende lenta la fuga dei gas, e l'origine dell'azoto, che va cercata nei ghiacci da cui il satellite si formò.

## Perché il gas resta {#resta}

La fuga di un'atmosfera dipende dal rapporto fra la velocità tipica delle molecole e la velocità di fuga del corpo. A novantaquattro kelvin la velocità quadratica media delle molecole di azoto vale circa duecentonovanta metri al secondo, contro i duemilaseicentoquaranta della velocità di fuga di Titano: il rapporto è di circa nove a uno, e la coda veloce della distribuzione di Maxwell contiene una frazione piccolissima di molecole. In queste condizioni la perdita per fuga termica diventa trascurabile sui tempi dell'età del sistema solare.

| Corpo | Temperatura | Velocità quadratica media dell'azoto | Velocità di fuga | Rapporto |
|---|---|---|---|---|
| Titano | 94 kelvin | 290 metri al secondo | 2,64 chilometri al secondo | 9,1 |
| Terra | 288 kelvin | 507 | 11,19 | 22,1 |
| Marte | 210 kelvin | 433 | 5,03 | 11,6 |
| {{pianeta}} | {{T|0}} kelvin | 505 | {{vesc|2}} | 28,0 |

La quarta riga mostra che {{pianeta}} trattiene l'azoto meglio della Terra, perché la sua velocità di fuga è maggiore mentre la temperatura è simile.

Il rapporto da solo lascia aperta la questione dell'origine. L'atmosfera di Titano potrebbe essere stata catturata dalla nebulosa durante la formazione, oppure prodotta dai ghiacci del satellite stesso. Lo spettrometro di Huygens ha deciso fra le due ipotesi misurando l'argon. L'argon primordiale, catturato come gas, sarebbe presente in quantità confrontabile con quella dell'azoto, e risulta invece quasi assente. Il rapporto fra azoto quattordici e azoto quindici, circa centosessantotto, è inoltre più basso di quello terrestre, segno che l'azoto leggero è in parte fuggito nel tempo oppure che la sorgente aveva una composizione diversa. L'interpretazione prevalente attribuisce l'azoto all'ammoniaca contenuta nei ghiacci originari, trasformata in azoto molecolare dalla luce, dagli impatti o dal calore interno.

## L'altezza di scala {#altezza}

La pressione di un'atmosfera in equilibrio idrostatico decresce con la quota secondo

$$p(z)=p_0\,\mathrm e^{-z/H},\qquad H=\frac{RT}{Mg}$$

dove $H$ prende il nome di altezza di scala ed è la quota sulla quale la pressione si riduce di un fattore pari alla base dei logaritmi naturali. L'espressione mostra che l'atmosfera si estende quando la temperatura è alta, quando le molecole sono leggere e quando la gravità è debole.

| Corpo | Temperatura | Massa molare | Gravità | Altezza di scala |
|---|---|---|---|---|
| Titano | 94 kelvin | 28 grammi per mole | 1,352 | 20,6 chilometri |
| Terra | 288 | 29 | 9,81 | 8,4 |
| {{pianeta}} | {{T|0}} | 42 | {{g|2}} | 4,56 |

L'ultima riga descrive l'atmosfera di {{pianeta}}, la più schiacciata delle tre: molecole pesanti e gravità elevata riducono l'altezza di scala a poco più di un quinto di quella di Titano.

Il freddo di Titano agisce in direzione opposta alla gravità debole, e la gravità prevale: l'atmosfera risulta alta, con una pressione che diminuisce lentamente salendo. Per questo la nebbia organica si estende per centinaia di chilometri sopra la superficie e lo strato superiore dell'atmosfera si trova oltre i mille chilometri di quota. Su {{pianeta}} accade il contrario, e una salita di tre chilometri dimezza la pressione: le squadre che lavorano sull'altopiano a nord delle pozze portano respiratori, perché a quella quota la pressione parziale dell'ossigeno prodotto dagli impianti scende sotto la soglia utile.

::: figura libro-pressione
{"w":760,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"quota, km"],"y":[230,"pressione, bar"],"sx":5,"sy":140,"xt":[[0,"0"],[10,"10"],[20,"20"],[30,"30"],[40,"40"],[50,"50"],[60,"60"],[70,"70"],[80,"80"],[90,"90"]],"yt":[[0,"0"],[0.5,"0,5"],[1,"1"],[1.5,"1,5"]]},{"t":"plot","o":[80,250],"sx":5,"sy":140,"pts":[[0,1.467],[1,1.3974873],[2,1.3312683],[3,1.2681871],[4,1.208095],[5,1.1508503],[6,1.0963181],[7,1.0443698],[8,0.9948831],[9,0.9477413],[10,0.9028333],[11,0.8600532],[12,0.8193002],[13,0.7804782],[14,0.7434958],[15,0.7082658],[16,0.6747051],[17,0.6427347],[18,0.6122792],[19,0.5832668],[20,0.5556291],[21,0.529301],[22,0.5042205],[23,0.4803283],[24,0.4575683],[25,0.4358868],[26,0.4152326],[27,0.3955571],[28,0.3768139],[29,0.3589589],[30,0.3419499],[31,0.3257468],[32,0.3103115],[33,0.2956076],[34,0.2816005],[35,0.268257],[36,0.2555459],[37,0.243437],[38,0.2319019],[39,0.2209134],[40,0.2104456],[41,0.2004738],[42,0.1909745],[43,0.1819253],[44,0.1733049],[45,0.165093],[46,0.1572702],[47,0.149818],[48,0.142719],[49,0.1359564],[50,0.1295142],[51,0.1233772],[52,0.1175311],[53,0.111962],[54,0.1066567],[55,0.1016029],[56,0.0967885],[57,0.0922022],[58,0.0878333],[59,0.0836714],[60,0.0797067],[61,0.0759298],[62,0.072332],[63,0.0689046],[64,0.0656396],[65,0.0625293],[66,0.0595664],[67,0.0567439],[68,0.0540551],[69,0.0514937],[70,0.0490537],[71,0.0467294],[72,0.0445151],[73,0.0424058],[74,0.0403964],[75,0.0384823],[76,0.0366588],[77,0.0349218],[78,0.033267],[79,0.0316907],[80,0.0301891],[81,0.0287586],[82,0.0273959],[83,0.0260977],[84,0.0248611],[85,0.0236831],[86,0.0225609],[87,0.0214919],[88,0.0204735],[89,0.0195034],[90,0.0185792]],"c":"force","w":2.6},{"t":"plot","o":[80,250],"sx":5,"sy":140,"pts":[[0,1.013],[1,0.8993065],[2,0.7983733],[3,0.7087683],[4,0.62922],[5,0.5585999],[6,0.4959057],[7,0.440248],[8,0.390837],[9,0.3469716],[10,0.3080294],[11,0.2734579],[12,0.2427665],[13,0.2155197],[14,0.191331],[15,0.1698571],[16,0.1507932],[17,0.133869],[18,0.1188443],[19,0.1055059],[20,0.0936645],[21,0.0831521],[22,0.0738196],[23,0.0655345],[24,0.0581792],[25,0.0516495],[26,0.0458527],[27,0.0407064],[28,0.0361378],[29,0.0320819],[30,0.0284812],[31,0.0252846],[32,0.0224468],[33,0.0199275],[34,0.0176909],[35,0.0157054],[36,0.0139427],[37,0.0123779],[38,0.0109886],[39,0.0097553],[40,0.0086605],[41,0.0076884],[42,0.0068255],[43,0.0060595],[44,0.0053794],[45,0.0047756],[46,0.0042397],[47,0.0037638],[48,0.0033414],[49,0.0029664],[50,0.0026334],[51,0.0023379],[52,0.0020755],[53,0.0018425],[54,0.0016357],[55,0.0014522],[56,0.0012892],[57,0.0011445],[58,0.001016],[59,0.000902],[60,0.0008008],[61,0.0007109],[62,0.0006311],[63,0.0005603],[64,0.0004974],[65,0.0004416],[66,0.000392],[67,0.000348],[68,0.000309],[69,0.0002743],[70,0.0002435],[71,0.0002162],[72,0.0001919],[73,0.0001704],[74,0.0001512],[75,0.0001343],[76,0.0001192],[77,0.0001058],[78,9.39e-05],[79,8.34e-05],[80,7.4e-05],[81,6.57e-05],[82,5.84e-05],[83,5.18e-05],[84,4.6e-05],[85,4.08e-05],[86,3.62e-05],[87,3.22e-05],[88,2.86e-05],[89,2.54e-05],[90,2.25e-05]],"c":"force2","w":2.6},{"t":"text","p":[236,194.1],"s":"Titano, H circa 20,6 km","c":"force","size":10,"a":"start"},{"t":"text","p":[158,219.2],"s":"Terra, H circa 8,4 km","c":"force2","size":10,"a":"start"}]}
---
Pressione in funzione della quota per un'atmosfera isoterma, $p=p_0\mathrm e^{-z/H}$, con i valori al suolo e le altezze di scala di Titano, circa $20{,}6$ km, e della Terra, circa $8{,}4$ km. Il modello trascura la variazione della temperatura con la quota, ed è indicativo per i primi chilometri.
:::

## La massa d'aria {#massa}

La massa di atmosfera sopra ogni metro quadrato di superficie vale $p/g$, perché la pressione al suolo è il peso della colonna divisa per la sua area. La relazione separa la pressione, che si misura, dalla quantità di gas, che interessa per la chimica.

| Corpo | Pressione al suolo | Gravità | Massa d'aria per metro quadrato |
|---|---|---|---|
| Titano | 1 467 ettopascal | 1,352 | 108 500 chilogrammi |
| Terra | 1 013 | 9,81 | 10 300 |
| {{pianeta}} | {{pBar|3}} bar | {{g|2}} | 3 320 |

La prima riga supera la seconda di oltre dieci volte, e la terza ne è circa un terzo: la colonna d'aria di Titano contiene 32,7 volte il gas di quella di {{pianeta}} a parità di superficie.

La densità dell'aria al suolo segue dalla legge dei gas, $\rho=pM/(RT)$, e vale circa 5,2 chilogrammi al metro cubo su Titano, 1,22 sulla Terra e 0,73 su {{pianeta}}. Le tre cifre hanno conseguenze pratiche immediate: su Titano un oggetto in volo riceve dai rotori una portanza quattro volte maggiore che sulla Terra a parità di velocità, mentre su {{pianeta}} ne riceve il sessanta per cento. Insieme alla gravità, questo fissa la potenza necessaria a sostenere un drone, questione che il modulo sulla stima affronta con i numeri delle due missioni e dei velivoli della colonia.

## La composizione {#composizione}

| Componente | Frazione in volume vicino al suolo |
|---|---|
| azoto molecolare | circa il 95 per cento |
| metano | circa il 5,7 |
| idrogeno, argon, idrocarburi | frazioni minori |

Il metano scende a circa l'uno e mezzo per cento nella stratosfera, dove la luce ultravioletta lo distrugge, e il modulo sulla fotochimica segue il destino dei frammenti.

L'atmosfera di {{pianeta}} ha una composizione affatto diversa, con il {{co2p|1}} per cento di anidride carbonica e il resto quasi tutto azoto, quindi manca un'analogia chimica diretta. Offre invece un'analogia di metodo, perché le stesse relazioni, la legge dei gas, l'equilibrio idrostatico e l'altezza di scala, descrivono entrambe le atmosfere con parametri diversi. Oddveig Sandnes usa questa somiglianza formale nelle sessioni di apertura: le squadre calcolano le grandezze locali, che possono verificare con i propri strumenti, e applicano poi lo stesso procedimento ai dati di Huygens, che nessuno può verificare sul posto.

## Che cosa il capitolo prepara {#prepara}

| Questione | Modulo che la sviluppa |
|---|---|
| destino del metano distrutto dalla luce | fotochimica e nebbie |
| temperatura della superficie | serra e anti-serra |
| laghi, piogge e dune | ciclo del metano |
| velocità delle reazioni al freddo | chimica al freddo |
| stato dell'interno | la scoperta del 2025 |
| possibilità di una vita senza acqua | il dialogo sui solventi |

Le sei righe seguono l'ordine del capitolo del Libro della galassia, e il programma le affronta nello stesso ordine perché ciascuna usa i risultati della precedente.

## Domande {#esercizi}

::: esercizio Il confronto con Mercurio [base]
Perché Titano trattiene un'atmosfera densa mentre Mercurio ne è quasi privo?
>>> soluzione
Per la temperatura: a novantaquattro kelvin la velocità quadratica media delle molecole di azoto vale circa duecentonovanta metri al secondo contro una velocità di fuga di 2,64 chilometri al secondo, quindi la fuga termica diventa trascurabile. Su Mercurio, molto più caldo, i gas sfuggono rapidamente malgrado la gravità maggiore.
:::

::: esercizio L'altezza di scala [medio]
Perché l'atmosfera di {{pianeta}} è più schiacciata di quella di Titano?
>>> soluzione
Perché $H=RT/(Mg)$ dipende da tre fattori che qui agiscono tutti nella stessa direzione: la massa molare è 42 grammi per mole contro 28, la gravità è {{g|2}} metri al secondo quadrato contro 1,352, e la temperatura superiore di tre volte non basta a compensare. L'altezza di scala risulta 4,56 chilometri contro 20,6.
:::

::: esercizio Pressione e quantità di gas [avanzato]
Perché la pressione al suolo di Titano, una volta e mezza quella terrestre, corrisponde a dieci volte la massa d'aria?
>>> soluzione
Perché la pressione misura il peso della colonna d'aria per unità di area, cioè il prodotto della massa per la gravità, e la gravità di Titano vale 1,352 metri al secondo quadrato contro 9,81. La massa per metro quadrato, $p/g$, risulta quindi 108 500 chilogrammi contro 10 300: a parità di pressione una gravità sette volte minore richiede sette volte più gas. La distinzione conta per la chimica, perché le reazioni dipendono dal numero di molecole disponibili invece che dalla pressione.
:::

## Fonti {#fonti}

Registro delle pozze di {{colonia}}, quaderno di apertura della prima stagione. A. M. Shaw, Astrochemistry, capitolo 10, paragrafi 10.1 e 10.2. Libro della galassia, capitolo «Titano, la chimica senza acqua», sezione Un'atmosfera più densa della nostra.
