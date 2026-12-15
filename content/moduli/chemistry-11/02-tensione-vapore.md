---
id: m02
titolo: Tensione di vapore ed ebollizione
sottotitolo: Perché un liquido in un recipiente chiuso raggiunge una pressione di vapore che dipende soltanto dalla temperatura, come l'equazione di Clausius e Clapeyron la calcola, e perché all'aperto su {{pianeta}} l'acqua bolle a circa diciannove gradi
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: evaporazione e tensione di vapore; equazione di Clausius e Clapeyron; ebollizione e pressione esterna; umidità e punto di brina; calore latente
fonti: W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; D. M. Murphy, T. Koop, Review of the vapour pressures of ice and supercooled water for atmospheric applications, Quarterly Journal of the Royal Meteorological Society 131 (2005) 1539-1565; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 12-2 e 12-3; Libro della galassia, capitolo «Stati della materia e transizioni», sezioni «Evaporazione e tensione di vapore», «L'equazione di Clausius e Clapeyron» e «L'ebollizione»
c-pmb: pBar*1000
---
## La pentola della stazione {#pentola}

La stazione meteorologica di {{pianeta}} è un piccolo modulo pressurizzato a qualche ora di cammino da {{colonia}}. Chi vi passa la notte scalda l'acqua per il tè su un fornello elettrico, nella cabina a un bar, e la vede bollire a cento gradi. Una sera un tecnico, per curiosità, lascia una tazza d'acqua tiepida nella camera stagna e ne abbassa la pressione fino a quella esterna, circa {{pmb|0}} millibar. Attraverso l'oblò vede l'acqua, a venti gradi, mettersi a bollire senza alcun fornello, e poi, in pochi minuti, coprirsi di uno strato di ghiaccio. Questo modulo spiega entrambi i fenomeni.

## Perché un liquido evapora {#evaporazione}

Le molecole di un liquido non si muovono tutte alla stessa velocità. A ogni temperatura una piccola parte di esse ha un'energia cinetica molto più alta della media, sufficiente a vincere le attrazioni delle vicine. Se una di queste molecole si trova vicino alla superficie e si muove verso l'esterno, sfugge nel gas sovrastante: il liquido evapora. Poiché sfuggono le molecole più veloci, quelle che restano hanno in media un'energia minore, e il liquido si raffredda. È lo stesso raffreddamento che si sente sulla pelle bagnata, e che spiega la tazza ghiacciata della stazione.

## L'equilibrio in un recipiente chiuso {#equilibrio}

In un recipiente aperto le molecole evaporate si allontanano, e il liquido finisce per evaporare tutto. In un recipiente chiuso, invece, le molecole di vapore si accumulano sopra il liquido, urtano la sua superficie e in parte vi rientrano: condensano. All'inizio prevale l'evaporazione; man mano che il vapore cresce, cresce anche la condensazione, finché le due velocità si eguagliano. Da quel momento la quantità di liquido e la pressione del vapore restano costanti, anche se le molecole continuano a passare da uno stato all'altro. È un equilibrio dinamico.

La pressione del vapore in equilibrio con il suo liquido si chiama tensione di vapore. Dipende dalla sostanza e dalla temperatura, e resta la stessa qualunque sia la quantità di liquido o il volume del recipiente. Se si allarga il recipiente, altro liquido evapora fino a riportare la pressione al valore di prima; se lo si restringe, una parte del vapore condensa.

## I valori della tensione di vapore {#valori}

La tensione di vapore cresce rapidamente con la temperatura, perché cresce rapidamente la frazione di molecole abbastanza veloci per sfuggire.

| Temperatura (°C) | Tensione di vapore dell'acqua (kPa) |
|---|---|
| 0 | 0,611 |
| 20 | 2,34 |
| 40 | 7,38 |
| 60 | 19,9 |
| 80 | 47,4 |
| 100 | 101,3 |

Fra zero e cento gradi la tensione di vapore cresce di centosessanta volte. Sostanze con attrazioni più deboli fra le molecole hanno tensioni di vapore più alte alla stessa temperatura: a venti gradi l'etanolo ha circa 5,9 kilopascal, l'etere etilico circa 58. Si dicono più volatili. Anche un solido ha la sua tensione di vapore: per il ghiaccio, a {{Tc|0}} gradi, è di circa cinque pascal.

## L'equazione di Clausius e Clapeyron {#clausius}

Il legame fra tensione di vapore e temperatura ha una forma semplice. Se si riporta il logaritmo della tensione di vapore in funzione dell'inverso della temperatura assoluta, i punti stanno quasi su una retta, con una pendenza proporzionale all'entalpia di vaporizzazione. Scritta per due temperature, la relazione diventa

$$\ln\frac{P_2}{P_1} = -\frac{\Delta H_{\mathrm{vap}}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) ,$$

ed è nota come equazione di Clausius e Clapeyron. Permette di calcolare la tensione di vapore a una temperatura conoscendola a un'altra, oppure di ricavare l'entalpia di vaporizzazione da due misure.

Per esempio, con una tensione di vapore di 2,34 kilopascal a venti gradi e un'entalpia di vaporizzazione di 44,0 kilojoule per mole, a trenta gradi si trova

$$\ln\frac{P_2}{2{,}34} = \frac{44\,000}{8{,}314}\left(\frac{1}{293{,}15} - \frac{1}{303{,}15}\right) \approx 0{,}596 ,$$

cioè $P_2 \approx 2{,}34 \times 1{,}81 \approx 4{,}24$ kilopascal. Il valore misurato è 4,25. L'equazione presuppone un'entalpia di vaporizzazione costante e un vapore ideale, e funziona bene su intervalli di qualche decina di gradi.

## L'ebollizione {#ebollizione}

Quando un liquido si scalda, la sua tensione di vapore cresce. Finché resta più bassa della pressione esterna, il vapore si forma soltanto alla superficie. Quando la raggiunge, possono formarsi bolle di vapore anche dentro il liquido, perché il vapore all'interno di una bolla riesce a spingere indietro il liquido circostante: il liquido bolle. La temperatura di ebollizione è quindi la temperatura alla quale la tensione di vapore eguaglia la pressione esterna. Quella a un'atmosfera si chiama temperatura normale di ebollizione: per l'acqua cento gradi.

Durante l'ebollizione la temperatura resta costante, perché tutto il calore fornito serve a vaporizzare il liquido. Una fiamma più forte fa bollire l'acqua più in fretta, senza scaldarla di più.

## La pressione cambia tutto {#pressione}

Poiché dipende dalla pressione esterna, la temperatura di ebollizione cambia con l'altitudine e con il recipiente. Sulla cima dell'Everest, a circa un terzo di atmosfera, l'acqua bolle a poco più di 70 gradi, e la pasta cuoce male. In una pentola a pressione, a circa due bar, bolle a circa 120 gradi, e i cibi cuociono più in fretta. All'aperto su {{pianeta}}, con circa {{pmb|0}} millibar, l'acqua bolle a circa 19 gradi: è la temperatura alla quale la sua tensione di vapore vale 2,24 kilopascal. L'acqua della tazza, a venti gradi, si trovava appena sopra quella temperatura, e ha cominciato a bollire non appena la pressione è scesa.

## Perché la tazza ha gelato {#gelo}

L'ebollizione ha portato via molecole d'acqua a grande velocità, e ogni mole vaporizzata si è presa circa 44 kilojoule dal liquido rimasto. Senza un fornello a fornire calore, l'acqua si è raffreddata. Raffreddandosi, la sua tensione di vapore è scesa sotto la pressione della camera e l'ebollizione si è fermata, ma l'evaporazione dalla superficie è continuata, perché nella camera c'era poco vapore. A zero gradi la superficie ha cominciato a gelare. Per ogni chilogrammo d'acqua che congela si liberano 334 kilojoule, e per raffreddare un chilogrammo da venti a zero gradi bisogna toglierne circa 84: basta vaporizzarne circa un settimo per portare a zero gradi e congelare quasi tutto il resto.

## L'umidità dell'aria e il punto di brina {#umidita}

Nell'aria aperta il vapore acqueo raramente raggiunge la tensione di vapore. Il rapporto fra la pressione parziale del vapore e la tensione di vapore alla stessa temperatura si chiama umidità relativa, e si esprime in percentuale. Se si raffredda l'aria senza cambiarne la composizione, l'umidità relativa cresce, finché il vapore raggiunge la tensione di vapore e comincia a condensare in goccioline, la rugiada, o a brinare in cristalli di ghiaccio, la brina. La temperatura alla quale accade si chiama punto di rugiada, o punto di brina sotto zero.

Gli strumenti della stazione misurano il punto di brina dell'aria di {{pianeta}}: in una notte tipica vale circa $-70$ gradi, che corrisponde a una pressione parziale del vapore acqueo di circa un quarto di pascal. L'aria è quindi estremamente secca. A {{Tc|0}} gradi, dove la tensione di vapore del ghiaccio vale circa cinque pascal, l'umidità relativa rispetto al ghiaccio è di circa il cinque per cento. È questa secchezza a far sublimare il ghiaccio lasciato all'aperto.

## Le bolle hanno bisogno di un inizio {#nuclei}

Perché una bolla di vapore cresca dentro un liquido, deve prima formarsi, e una bolla piccolissima è svantaggiata: la tensione superficiale la comprime con una pressione tanto più grande quanto più è piccola. Le bolle nascono quindi più facilmente su un granello di polvere, su un graffio del recipiente o su una minuscola sacca d'aria intrappolata, che fanno da nuclei. In un recipiente liscio e pulito, con acqua priva di gas disciolti, il liquido può superare di alcuni gradi la temperatura di ebollizione senza bollire: si dice surriscaldato. Quando infine una bolla si forma, cresce di colpo e può far schizzare l'acqua fuori dal recipiente. Nei laboratori si aggiungono per questo piccoli frammenti di ceramica porosa, che offrono nuclei e rendono l'ebollizione regolare. Nella tazza della stazione i nuclei abbondavano, perché l'acqua conteneva aria disciolta, che alla pressione bassa della camera è uscita per prima, in bollicine su cui il vapore ha trovato dove crescere.

## Che cosa ricordare {#ricordare}

La tensione di vapore misura la tendenza delle molecole a sfuggire da un liquido o da un solido, e dipende soltanto dalla sostanza e dalla temperatura. Un liquido bolle quando la sua tensione di vapore eguaglia la pressione esterna, e per questo su {{pianeta}}, all'aperto, l'acqua bolle a una temperatura che sulla Terra sarebbe quella di una stanza. L'equazione di Clausius e Clapeyron collega tensione di vapore, temperatura ed entalpia di vaporizzazione, e i moduli successivi la useranno per calcolare temperature di ebollizione, punti di brina e calori latenti.

## Domande {#esercizi}

::: esercizio La pentola a pressione [medio]
In una pentola a pressione la pressione interna è 2,0 bar. Usando l'equazione di Clausius e Clapeyron con un'entalpia di vaporizzazione di 40,7 kilojoule per mole e la temperatura normale di ebollizione dell'acqua, 373,15 kelvin a 1,013 bar, stima la temperatura di ebollizione.
>>> soluzione
$1/T_2 = 1/373{,}15 - (8{,}314/40\,700)\ln(2{,}0/1{,}013) \approx 0{,}0026799 - 0{,}0001389 = 0{,}0025410$, cioè $T_2 \approx 393{,}5$ kelvin, circa 120 gradi.
:::

::: esercizio L'umidità della stazione [medio]
Dentro la cabina della stazione, a venti gradi, la pressione parziale del vapore acqueo è 1,0 kilopascal. Qual è l'umidità relativa, con una tensione di vapore di 2,34 kilopascal?
>>> soluzione
$1{,}0/2{,}34 \approx 0{,}43$: circa il 43 per cento.
:::
