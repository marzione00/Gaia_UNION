---
id: m08
titolo: Più luce, meno luce
sottotitolo: Errore discusso nella cabina del relitto di Marten, davanti al vecchio telemetro laser della navetta, sull'idea che aggiungere un secondo fascio di luce renda sempre ogni punto più luminoso, sui punti che diventano bui quando si apre la seconda fenditura, e sull'equivoco opposto, secondo cui nelle frange scure l'energia della luce verrebbe distrutta, con la domanda su dove vada la luce quando l'uscita di un interferometro è nera
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: sovrapposizione e fase; intensità delle frange; interferometro di Michelson; esperimento di Young
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «L'intensità delle frange», «L'interferometro di Michelson» ed «Errori frequenti»
---
## Il telemetro del relitto {#telemetro}

Il relitto di Marten è una navetta da trasporto che, anni fa, atterrò male in una piana di sassi a poche ore da {{colonia}}. Marisol Quintero ci porta Nicolò Arena per smontare il telemetro laser del muso, che contiene un piccolo interferometro e alcuni specchi utili al laboratorio. Mentre lavorano, Marisol propone a Nicolò una domanda. Su uno schermo, un punto è illuminato da una fenditura con una certa intensità. Si apre una seconda fenditura accanto alla prima, illuminata dallo stesso laser. Quel punto diventa più luminoso o meno luminoso? Nicolò risponde senza esitare: più luminoso, perché arriva più luce.

## L'errore {#errore}

È la risposta che darebbe chiunque pensando alla luce come a un fiume di particelle o a una somma di lampade: due sorgenti illuminano più di una. Ma per luce coerente la risposta dipende dal punto. Marisol lo mostra con il laser del telemetro e una lamina con due fenditure. Coprendo una fenditura, sullo schermo c'è una macchia allungata e uniforme. Scoprendola, la macchia si divide in frange, e nei punti delle frange scure, che prima erano illuminati, ora non arriva luce. Aprire la seconda fenditura ha spento quei punti.

## Perché {#perche}

Le due onde che arrivano in un punto si sommano come campi, con il loro segno, prima di diventare intensità. Dove arrivano in opposizione di fase, il campo dell'una cancella quello dell'altra, e la somma è zero. L'intensità, che è proporzionale al quadrato del campo, si annulla. Nei punti in cui arrivano in fase, invece, il campo raddoppia e l'intensità quadruplica, il doppio di quanto darebbero le due fenditure se le loro intensità si sommassero semplicemente. La regola delle intensità che si sommano vale soltanto per luce incoerente, come quella di due lampade diverse, in cui le frange cambiano così in fretta da sparire nella media.

## L'equivoco opposto {#opposto}

Nicolò, convinto, passa all'estremo opposto: se nelle frange scure la luce si annulla, allora l'interferenza distrugge energia, e un interferometro è un modo per far sparire la luce. Marisol lo invita a guardare tutto lo schermo. Nelle frange chiare l'intensità è quattro volte quella di una fenditura sola; in quelle scure è nulla; la media, su molte frange, è due volte quella di una fenditura sola, esattamente la somma della luce che passa dalle due. L'energia resta tutta, spostata dalle frange scure a quelle chiare.

## Due torce e due laser {#torce}

Nicolò prova a obiettare con un'esperienza quotidiana. Due torce puntate sulla stessa parete disegnano sempre una macchia uniforme, e una stanza illuminata da due lampade è sempre più chiara di una stanza illuminata da una sola. Marisol gli dà ragione, e spiega perché. La luce di una lampada è fatta di treni d'onda emessi da atomi diversi, ciascuno con una fase sua, che si susseguono senza ordine: la fase complessiva cambia in modo casuale in pochi femtosecondi. Le frange fra due torce esistono, ma si spostano centinaia di milioni di volte in un milionesimo di secondo, e l'occhio, come ogni rivelatore lento, ne vede soltanto la media, che è la somma delle intensità.

Con due laser indipendenti la fase di ciascuno resta stabile molto più a lungo, ma la differenza fra le due fasi continua a vagare, e le frange scorrono a una velocità pari alla differenza delle frequenze. Nel 1963 Magyar e Mandel, all'Imperial College di Londra, sovrapposero i fasci di due laser a rubino indipendenti su un tubo per immagini che si apriva per un tempo brevissimo, e registrarono frange d'interferenza ben visibili. L'esperimento mostrò che per avere interferenza basta che la differenza di fase resti costante durante la misura, anche con due sorgenti distinte. Una torcia e un laser stanno ai due estremi della stessa scala, quella della coerenza.

## Dove va la luce {#dove}

Marisol passa al caso più sottile. Nel telemetro c'è un interferometro di Michelson: il fascio del laser viene diviso in due, mandato su due specchi e ricombinato. Se i due cammini sono regolati in modo che le onde arrivino al rivelatore in opposizione di fase, il rivelatore resta al buio. Nicolò chiede dove sia andata la luce, visto che qui mancano frange chiare accanto alle scure e il rivelatore è un punto solo.

La risposta è che un interferometro di Michelson ha due uscite. Il divisore di fascio rimanda la luce ricombinata in due direzioni: verso il rivelatore e indietro, verso il laser. Quando le onde si cancellano nella prima uscita, si rinforzano nella seconda, perché nelle riflessioni sul divisore le due onde acquistano differenze di fase diverse nelle due direzioni. Tutta la luce torna verso il laser. Negli interferometri per le onde gravitazionali, che lavorano proprio con l'uscita al buio, questa luce che torna indietro viene recuperata: uno specchio la rimanda nell'interferometro, e la potenza che circola nei bracci cresce fino a centinaia di kilowatt.

::: figura libro-michelson
{"w":760,"h":320,"items":[{"t":"rect","p":[40,155,70,30],"c":"force","r":4},{"t":"text","p":[75,205],"s":"laser","c":"force","size":11},{"t":"line","p":[308,192,352,148],"c":"ax","w":3.2},{"t":"text","p":[360,204],"s":"divisore","c":"ax","size":11,"a":"start"},{"t":"line","p":[650,140,650,200],"c":"body","w":5},{"t":"text","p":[650,215],"s":"specchio 1","c":"body","size":11},{"t":"line","p":[300,40,360,40],"c":"body","w":5},{"t":"text","p":[372,44],"s":"specchio 2","c":"body","size":11,"a":"start"},{"t":"rect","p":[310,290,40,18],"c":"force3","r":3},{"t":"text","p":[372,304],"s":"rivelatore","c":"force3","size":11,"a":"start"},{"t":"line","p":[110,170,330,170],"c":"force","w":2},{"t":"line","p":[330,170,650,170],"c":"force","w":2},{"t":"line","p":[330,170,330,40],"c":"force2","w":2},{"t":"line","p":[330,170,330,290],"c":"force3","w":2.2},{"t":"text","p":[490,160],"s":"braccio L₁","c":"force","size":11},{"t":"text","p":[300,100],"s":"braccio L₂","c":"force2","size":11,"a":"end"},{"t":"arrow","p":[660,170,700,170],"c":"muted","w":1.4,"head":8},{"t":"text","p":[700,190],"s":"λ/4","c":"muted","size":11}]}
---
Schema dell'interferometro di Michelson. Il divisore di fascio separa la luce del laser lungo due bracci perpendicolari; gli specchi la rimandano indietro e i due fasci si ricombinano sul rivelatore. Se un braccio si allunga di $\lambda/4$, la differenza di cammino cambia di $\lambda/2$ e una frangia chiara diventa scura.
:::

## Riassunto {#riassunto}

Per luce coerente, aggiungere un secondo fascio può spegnere alcuni punti: dove le onde arrivano in opposizione di fase i campi si cancellano, e punti prima illuminati diventano bui. Le intensità si sommano soltanto per luce incoerente. L'interferenza però conserva l'energia: nelle frange chiare l'intensità è quattro volte quella di un fascio, e la media è la somma delle due. In un interferometro di Michelson con l'uscita al buio, la luce torna indietro dalla seconda uscita, verso il laser, e i rivelatori di onde gravitazionali la riciclano.

## Domande di controllo {#controllo}

::: esercizio La seconda fenditura [base]
Un punto riceve da una fenditura un'intensità $I_0$. Quale intensità riceve con due fenditure, se le due onde arrivano in fase? E se arrivano sfasate di un quarto di periodo?
>>> soluzione
In fase $4I_0$; con un quarto di periodo, cioè $\varphi = \pi/2$, $4I_0\cos^2(\pi/4) = 2I_0$.
:::

::: esercizio Due lampade [base]
Due lampade uguali illuminano lo stesso punto con $I_0$ ciascuna. Quale intensità si misura?
>>> soluzione
$2I_0$, perché le lampade sono incoerenti e le intensità si sommano.
:::

::: esercizio Le due uscite [medio]
In un interferometro di Michelson senza perdite entra 1 mW di luce. Se un'uscita riceve 0,3 mW, quanta luce riceve l'altra?
>>> soluzione
0,7 mW: la somma delle due uscite è sempre uguale alla luce entrata.
:::
