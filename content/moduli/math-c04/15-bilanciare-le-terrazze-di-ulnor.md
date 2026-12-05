---
id: m15
titolo: Bilanciare le terrazze di Ulnor
sottotitolo: La reazione che costruisce le vasche di travertino diventa un sistema lineare omogeneo, uno per ogni elemento chimico; bilanciare una reazione significa cercarne le soluzioni intere più piccole, e le proporzioni fra i coefficienti dicono quanta roccia si deposita
tipo: ponte
livello: applica
minuti: 35
luogo: raro:travertino
concetti: sistemi lineari e posizione delle rette; sostituzione, confronto e riduzione; proporzioni; dal testo all'equazione; insieme soluzione
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Proporzioni e sistemi» e «Costruire l'equazione dal testo»; Antoine-Laurent Lavoisier, Traité élémentaire de chimie, Parigi 1789
c-pco: co2*pBar
c-rco: co2*pBar/0.00042
---
## Le vasche a gradini {#vasche}

Le Terrazze di Ulnor sono nove vasche di travertino a gradini, scese una dall'altra lungo il pendio. L'acqua sotterranea, ricca di anidride carbonica, scioglie il calcare in profondità; quando sgorga perde anidride carbonica, e il carbonato di calcio precipita. Il deposito cresce più in fretta sui bordi, dove l'acqua scorre veloce e perde più gas, e così le vasche si alzano e restano piene.

Arrigo Sacchetti porta Livia Righini alle terrazze per un campionamento chiesto dai geochimici di {{colonia}}. Sul cartello del sito è scritta la reazione,
$$\mathrm{Ca^{2+}+2\,HCO_3^-\longrightarrow CaCO_3+CO_2+H_2O},$$
e Livia chiede da dove vengano quei numeri davanti alle formule, il 2 davanti allo ione bicarbonato e gli 1 sottintesi. Arrigo risponde che vengono da un sistema di equazioni.

## Una equazione per ogni elemento {#elementi}

In una reazione chimica gli atomi si riorganizzano senza crearsi né distruggersi: è la conservazione della massa, che Antoine-Laurent Lavoisier pose a fondamento della chimica nel trattato del 1789. Ogni elemento deve comparire con lo stesso numero di atomi prima e dopo la reazione, e anche la carica elettrica totale deve conservarsi.

Livia indica con lettere i coefficienti incogniti:
$$a\,\mathrm{Ca^{2+}}+b\,\mathrm{HCO_3^-}\longrightarrow c\,\mathrm{CaCO_3}+d\,\mathrm{CO_2}+e\,\mathrm{H_2O}.$$
Contando gli atomi di ogni elemento si ottiene un'equazione lineare per elemento:

- calcio: $a=c$;
- idrogeno: $b=2e$;
- carbonio: $b=c+d$;
- ossigeno: $3b=3c+2d+e$;
- carica: $2a-b=0$, perché lo ione calcio porta due cariche positive, il bicarbonato una negativa, e i prodotti sono neutri.

Sono cinque equazioni in cinque incognite, tutte con termine noto nullo: un sistema omogeneo. Un sistema omogeneo ha sempre la soluzione con tutte le incognite nulle, che qui non dice nulla di utile, perché descrive una reazione senza sostanze. Le soluzioni interessanti sono le altre.

## Risolvere per sostituzione {#soluzione}

Livia fissa una delle incognite, $a=1$, e ricava le altre a cascata. Dal calcio $c=1$, dalla carica $b=2$, dall'idrogeno $e=1$, dal carbonio $d=b-c=1$. Resta l'equazione dell'ossigeno, rimasta fuori dai passaggi, che diventa un controllo: $3\cdot2=6$ a sinistra, $3+2+1=6$ a destra. I coefficienti sono $1,2,1,1,1$, proprio quelli del cartello.

Ogni multiplo della soluzione è ancora una soluzione: $2,4,2,2,2$ descrive la stessa reazione con quantità doppie. Le soluzioni non nulle formano una famiglia di numeri proporzionali, e il bilanciamento sceglie quella con i coefficienti interi più piccoli. Che le cinque equazioni lascino libera una sola incognita, e quindi una sola famiglia di proporzioni, dipende dal fatto che una delle equazioni è conseguenza delle altre: l'ossigeno è servito soltanto da controllo. Se ne fossero rimaste libere due, la scrittura avrebbe descritto due reazioni diverse mescolate, e il bilanciamento non sarebbe stato unico.

## Quando le soluzioni sono troppe {#troppe}

Arrigo mostra a Livia un caso in cui il bilanciamento non è unico. Per la scrittura $a\,\mathrm{H_2}+b\,\mathrm{O_2}\to c\,\mathrm{H_2O}+d\,\mathrm{H_2O_2}$, con l'acqua e l'acqua ossigenata fra i prodotti, le equazioni sono due: idrogeno, $2a=2c+2d$; ossigeno, $2b=c+2d$. Le incognite sono quattro, e restano libere due di esse. Con $c=2$ e $d=0$ si ottiene $2\,\mathrm{H_2}+\mathrm{O_2}\to2\,\mathrm{H_2O}$; con $c=0$ e $d=1$ si ottiene $\mathrm{H_2}+\mathrm{O_2}\to\mathrm{H_2O_2}$; ogni altra soluzione è una combinazione delle due.

Il sistema dice dunque che la scrittura descrive due reazioni indipendenti, che possono avvenire in qualunque proporzione. Quale proporzione avvenga davvero dipende dalle condizioni, e va misurato: l'algebra conserva gli atomi e lascia alla chimica il compito di scegliere. Un sistema omogeneo con troppe incognite libere segnala che la domanda, così come è scritta, mescola più fenomeni.

## Un esempio dai vulcani {#vulcani}

Le fumarole intorno alla colonia emettono acido solfidrico, che nell'aria si ossida. Arrigo propone a Livia di bilanciare la reazione
$$a\,\mathrm{H_2S}+b\,\mathrm{O_2}\longrightarrow c\,\mathrm{SO_2}+d\,\mathrm{H_2O}.$$
Le equazioni sono: zolfo, $a=c$; idrogeno, $2a=2d$; ossigeno, $2b=2c+d$. Con $a=1$ si ha $c=1$, $d=1$ e $2b=3$, cioè $b=3/2$. Un coefficiente frazionario è accettabile per il sistema, ma la chimica conta molecole intere: moltiplicando tutto per 2 si ottiene
$$\mathrm{2\,H_2S+3\,O_2\longrightarrow2\,SO_2+2\,H_2O}.$$
Il passaggio dalle frazioni agli interi è una proporzione: si moltiplicano tutti i coefficienti per il minimo comune multiplo dei denominatori.

Un caso più impegnativo viene dalla miniera di zolfo, dove la pirite, un solfuro di ferro, viene arrostita in forno. Per $a\,\mathrm{FeS_2}+b\,\mathrm{O_2}\to c\,\mathrm{Fe_2O_3}+d\,\mathrm{SO_2}$ le equazioni sono $a=2c$ per il ferro, $2a=d$ per lo zolfo e $2b=3c+2d$ per l'ossigeno. Con $c=1$: $a=2$, $d=4$, $2b=11$. Moltiplicando per 2: $4\,\mathrm{FeS_2}+11\,\mathrm{O_2}\to2\,\mathrm{Fe_2O_3}+8\,\mathrm{SO_2}$.

## Quanta roccia si deposita {#deposito}

Le proporzioni fra i coefficienti diventano proporzioni fra quantità. Ogni ione calcio che precipita produce una molecola di carbonato di calcio e libera una molecola di anidride carbonica. I geochimici stimano che l'acqua delle terrazze, scendendo da una vasca all'altra, depositi circa 2 millimoli di carbonato di calcio per litro. In un metro cubo d'acqua, mille litri, precipitano allora 2 moli, e con una massa molare di 100 grammi per mole si depositano 200 grammi di travertino, mentre si liberano 2 moli di anidride carbonica, 88 grammi. Una sorgente che versa un litro al secondo deposita così circa 17 chilogrammi di roccia al giorno, se la stima vale tutto il giorno.

La perdita di anidride carbonica dipende anche dall'aria. Su questo pianeta la pressione parziale dell'anidride carbonica, cioè la frazione di gas moltiplicata per la pressione totale, vale circa {{pco|2}} bar, circa {{rco|0}} volte quella dell'aria terrestre. L'acqua che sgorga a contatto con un'aria così ricca di gas ne libera probabilmente meno che sulla Terra, e i geochimici vogliono capire se per questo le terrazze crescano più adagio: una domanda che porterà a un altro sistema, quello degli equilibri chimici.

## Che cosa resta {#bilancio}

Bilanciare una reazione significa risolvere un sistema lineare omogeneo, con un'equazione per ogni elemento e una per la carica. La soluzione nulla esiste sempre ed è inutile; le soluzioni utili formano una famiglia di numeri proporzionali, da cui si sceglie quella con gli interi più piccoli. Un'equazione che risulta conseguenza delle altre serve da controllo. Le proporzioni fra i coefficienti, infine, diventano proporzioni fra le masse, e permettono di stimare quanta roccia cresce sui bordi delle vasche.

## Domande di controllo {#controllo}

::: esercizio Il controllo dell'ossigeno [medio]
Nella reazione del travertino, verifica che l'equazione della carica, $2a=b$, si ottiene dalle altre quattro con $a=1$.
>>> soluzione
Con $a=1$, il calcio dà $c=1$. Le equazioni di idrogeno, carbonio e ossigeno danno $b=2e$, $b=1+d$ e $3b=3+2d+e$. Sostituendo $d=b-1$ ed $e=b/2$ nell'ultima: $3b=3+2b-2+b/2$, cioè $b/2=1$ e $b=2$. Si ottiene $2a=b$ senza usare l'equazione della carica, che quindi è conseguenza delle altre.
:::

::: esercizio La combustione dello zolfo [medio]
Bilancia la reazione $a\,\mathrm{S_8}+b\,\mathrm{O_2}\to c\,\mathrm{SO_2}$.
>>> soluzione
Lo zolfo dà $8a=c$, l'ossigeno $2b=2c$. Con $a=1$: $c=8$ e $b=8$. La reazione bilanciata è $\mathrm{S_8+8\,O_2\to8\,SO_2}$.
:::

::: esercizio La massa liberata [medio]
Se l'acqua delle terrazze depositasse 3 millimoli di carbonato di calcio per litro, quanti grammi di anidride carbonica si libererebbero per ogni metro cubo d'acqua? La massa molare dell'anidride carbonica è 44 grammi per mole.
>>> soluzione
Ogni mole di carbonato depositato libera una mole di anidride carbonica. In mille litri si depositano 3 moli, quindi si liberano 3 moli di gas, cioè $3\cdot44=132$ grammi.
:::
