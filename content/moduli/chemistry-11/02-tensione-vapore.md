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

Fra zero e cento gradi la tensione di vapore cresce di oltre centosessanta volte. Sostanze con attrazioni più deboli fra le molecole hanno tensioni di vapore più alte alla stessa temperatura: a venti gradi l'etanolo ha circa 5,9 kilopascal, l'etere etilico circa 58. Si dicono più volatili. Anche un solido ha la sua tensione di vapore: per il ghiaccio, a {{Tc|0}} gradi, è di circa cinque pascal.

::: figura libro-tensione
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[205,""],"sx":5.0,"sy":1.6,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[25,"25"],[50,"50"],[75,"75"],[100,"100"],[125,"125"]]},{"t":"text","p":[40,30],"s":"tensione di vapore (kPa)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"temperatura (°C)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5.0,"sy":1.6,"pts":[[0,101.325],[104,101.325]],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[86.0,79.9],"s":"1 atm","c":"muted","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":5.0,"sy":1.6,"pts":[[0.0,26.6671526],[0.50625,27.2601451],[1.0125,27.8640606],[1.51875,28.4790546],[2.025,29.1052843],[2.53125,29.7429082],[3.0375,30.3920861],[3.54375,31.0529797],[4.05,31.7257518],[4.55625,32.4105668],[5.0625,33.1075906],[5.56875,33.8169906],[6.075,34.5389357],[6.58125,35.2735962],[7.0875,36.0211439],[7.59375,36.7817524],[8.1,37.5555963],[8.60625,38.342852],[9.1125,39.1436975],[9.61875,39.9583121],[10.125,40.7868767],[10.63125,41.6295737],[11.1375,42.486587],[11.64375,43.3581021],[12.15,44.244306],[12.65625,45.145387],[13.1625,46.0615353],[13.66875,46.9929424],[14.175,47.9398014],[14.68125,48.9023068],[15.1875,49.8806549],[15.69375,50.8750433],[16.2,51.8856711],[16.70625,52.9127393],[17.2125,53.95645],[17.71875,55.017007],[18.225,56.0946159],[18.73125,57.1894834],[19.2375,58.301818],[19.74375,59.4318298],[20.25,60.5797303],[20.75625,61.7457326],[21.2625,62.9300513],[21.76875,64.1329027],[22.275,65.3545044],[22.78125,66.5950758],[23.2875,67.8548377],[23.79375,69.1340125],[24.3,70.4328241],[24.80625,71.751498],[25.3125,73.0902612],[25.81875,74.4493423],[26.325,75.8289714],[26.83125,77.2293803],[27.3375,78.6508021],[27.84375,80.0934716],[28.35,81.557625],[28.85625,83.0435004],[29.3625,84.551337],[29.86875,86.0813758],[30.375,87.6338593],[30.88125,89.2090315],[31.3875,90.8071381],[31.89375,92.428426],[32.4,94.0731439],[32.90625,95.7415421],[33.4125,97.4338722],[33.91875,99.1503875],[34.425,100.8913427],[34.93125,102.6569942],[35.4375,104.4475998],[35.94375,106.2634188],[36.45,108.1047121],[36.95625,109.9717422],[37.4625,111.864773],[37.96875,113.7840698],[38.475,115.7298996],[38.98125,117.702531],[39.4875,119.7022338],[39.99375,121.7292795],[40.5,123.7839412]],"c":"force4","w":2.4},{"t":"text","p":[288.5,55.9],"s":"etere dietilico","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5.0,"sy":1.6,"pts":[[0.0,1.649112],[1.075,1.7731066],[2.15,1.9053452],[3.225,2.0463008],[4.3,2.1964691],[5.375,2.356369],[6.45,2.5265438],[7.525,2.7075618],[8.6,2.9000175],[9.675,3.1045321],[10.75,3.3217547],[11.825,3.5523633],[12.9,3.7970655],[13.975,4.0565998],[15.05,4.3317366],[16.125,4.6232788],[17.2,4.9320636],[18.275,5.2589628],[19.35,5.6048844],[20.425,5.9707736],[21.5,6.3576139],[22.575,6.7664283],[23.65,7.1982804],[24.725,7.6542757],[25.8,8.1355626],[26.875,8.6433341],[27.95,9.1788287],[29.025,9.7433315],[30.1,10.338176],[31.175,10.9647452],[32.25,11.6244727],[33.325,12.3188444],[34.4,13.0493997],[35.475,13.8177329],[36.55,14.6254948],[37.625,15.4743937],[38.7,16.3661974],[39.775,17.3027342],[40.85,18.2858947],[41.925,19.317633],[43.0,20.3999685],[44.075,21.5349874],[45.15,22.724844],[46.225,23.9717626],[47.3,25.2780387],[48.375,26.6460411],[49.45,28.0782129],[50.525,29.5770738],[51.6,31.1452211],[52.675,32.7853318],[53.75,34.5001641],[54.825,36.292559],[55.9,38.1654422],[56.975,40.1218257],[58.05,42.1648092],[59.125,44.2975826],[60.2,46.523427],[61.275,48.8457168],[62.35,51.2679212],[63.425,53.7936064],[64.5,56.426437],[65.575,59.170178],[66.65,62.0286964],[67.725,65.0059631],[68.8,68.1060548],[69.875,71.3331557],[70.95,74.6915595],[72.025,78.1856708],[73.1,81.8200074],[74.175,85.599202],[75.25,89.5280039],[76.325,93.6112809],[77.4,97.8540214],[78.475,102.2613359],[79.55,106.8384591],[80.625,111.5907514],[81.7,116.5237015],[82.775,121.6429273],[83.85,126.9541784]],"c":"force","w":2.4},{"t":"text","p":[505.2,50.9],"s":"etanolo","c":"force","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5.0,"sy":1.6,"pts":[[0.0,0.6112128],[1.3,0.6714204],[2.6,0.7368255],[3.9,0.8078098],[5.2,0.8847778],[6.5,0.9681572],[7.8,1.0584009],[9.1,1.155987],[10.4,1.2614205],[11.7,1.3752343],[13.0,1.4979898],[14.3,1.6302788],[15.6,1.7727238],[16.9,1.9259798],[18.2,2.0907349],[19.5,2.2677119],[20.8,2.4576694],[22.1,2.6614027],[23.4,2.8797455],[24.7,3.1135706],[26.0,3.3637915],[27.3,3.6313637],[28.6,3.9172856],[29.9,4.2226],[31.2,4.5483956],[32.5,4.8958078],[33.8,5.2660203],[35.1,5.6602662],[36.4,6.0798296],[37.7,6.5260467],[39.0,7.000307],[40.3,7.5040548],[41.6,8.0387906],[42.9,8.6060719],[44.2,9.2075152],[45.5,9.8447966],[46.8,10.5196537],[48.1,11.2338865],[49.4,11.9893588],[50.7,12.7879995],[52.0,13.6318039],[53.3,14.5228348],[54.6,15.463224],[55.9,16.4551731],[57.2,17.5009555],[58.5,18.6029166],[59.8,19.763476],[61.1,20.9851278],[62.4,22.2704426],[63.7,23.6220678],[65.0,25.0427295],[66.3,26.5352333],[67.6,28.1024652],[68.9,29.7473929],[70.2,31.4730671],[71.5,33.282622],[72.8,35.1792768],[74.1,37.1663363],[75.4,39.2471923],[76.7,41.4253243],[78.0,43.7043004],[79.3,46.0877783],[80.6,48.5795063],[81.9,51.1833239],[83.2,53.903163],[84.5,56.7430481],[85.8,59.7070978],[87.1,62.7995252],[88.4,66.0246387],[89.7,69.3868426],[91.0,72.8906379],[92.3,76.5406231],[93.6,80.3414944],[94.9,84.2980469],[96.2,88.4151748],[97.5,92.6978719],[98.8,97.1512323],[100.1,101.780451],[101.4,106.5908241],[102.7,111.5877495],[104.0,116.7767273]],"c":"force2","w":2.4},{"t":"text","p":[592.0,67.2],"s":"acqua","c":"force2","size":12,"a":"end"},{"t":"circle","p":[253.0,87.9,4],"c":"force4"},{"t":"circle","p":[471.5,87.9,4],"c":"force"},{"t":"circle","p":[580.0,87.9,4],"c":"force2"}]}
---
Tensioni di vapore di etere dietilico, etanolo e acqua. La curva dell'acqua è calcolata con la formulazione di riferimento dell'IAPWS; quelle di etere ed etanolo sono stimate con l'equazione di Clausius e Clapeyron. Dove ogni curva incontra la retta di $1\un{atm}$ cade la temperatura di ebollizione normale.
:::

## L'equazione di Clausius e Clapeyron {#clausius}

Il legame fra tensione di vapore e temperatura ha una forma semplice. Se si riporta il logaritmo della tensione di vapore in funzione dell'inverso della temperatura assoluta, i punti stanno quasi su una retta, con una pendenza proporzionale all'entalpia di vaporizzazione. Scritta per due temperature, la relazione diventa

$$\ln\frac{P_2}{P_1} = -\frac{\Delta H_{\mathrm{vap}}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) ,$$

ed è nota come equazione di Clausius e Clapeyron. Permette di calcolare la tensione di vapore a una temperatura conoscendola a un'altra, oppure di ricavare l'entalpia di vaporizzazione da due misure.

Per esempio, con una tensione di vapore di 2,34 kilopascal a venti gradi e un'entalpia di vaporizzazione di 44,0 kilojoule per mole, a trenta gradi si trova

$$\ln\frac{P_2}{2{,}34} = \frac{44\,000}{8{,}314}\left(\frac{1}{293{,}15} - \frac{1}{303{,}15}\right) \approx 0{,}596 ,$$

cioè $P_2 \approx 2{,}34 \times 1{,}81 \approx 4{,}24$ kilopascal. Il valore misurato è 4,25. L'equazione presuppone un'entalpia di vaporizzazione costante e un vapore ideale, e funziona bene su intervalli di qualche decina di gradi.

::: figura libro-clapeyron
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[205,""],"sx":420,"sy":34,"xt":[[0.1,"2,7"],[0.4,"3,0"],[0.7,"3,3"],[1.0,"3,6"]],"yt":[[1,"0"],[2,"1"],[3,"2"],[4,"3"],[5,"4"]]},{"t":"text","p":[40,30],"s":"ln(P/kPa)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"1000/T (1/K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":420,"sy":34,"pts":[[0.02,5.9312644],[1.1,0.3044588]],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[525.6,232.7,5],"c":"force2"},{"t":"text","p":[533.6,226.7],"s":"0 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[420.7,187.1,5],"c":"force2"},{"t":"text","p":[428.7,181.1],"s":"20 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[329.2,148.0,5],"c":"force2"},{"t":"text","p":[337.2,142.0],"s":"40 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[248.7,114.2,5],"c":"force2"},{"t":"text","p":[256.7,108.2],"s":"60 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[177.3,84.8,5],"c":"force2"},{"t":"text","p":[185.3,78.8],"s":"80 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[113.6,58.9,5],"c":"force2"},{"t":"text","p":[121.6,52.9],"s":"100 °C","c":"ax","size":11,"a":"start"},{"t":"text","p":[430,80],"s":"pendenza: −ΔH di vaporizzazione / R","c":"force3","size":12}]}
---
Logaritmo naturale della tensione di vapore dell'acqua in funzione di $1000/T$, fra $0$ e $100\,^\circ\mathrm{C}$. I punti stanno quasi su una retta, la cui pendenza è legata all'entalpia di vaporizzazione.
:::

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
