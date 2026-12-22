---
id: m03
titolo: Molecole in moto e gas reali
sottotitolo: Come il modello cinetico spiega la pressione e la temperatura, quanto corrono le molecole e quanto spazio hanno a sedici bar, perché l'elio sfugge dalle guarnizioni e quando un gas smette di essere ideale, all'avamposto dei compressori di {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:avamposto
concetti: modello cinetico e temperatura; velocità molecolari; effusione e legge di Graham; diffusione e cammino libero medio; gas reali e fattore di compressibilità; equazione di van der Waals; temperatura critica e liquefazione
fonti: J. C. Maxwell, Illustrations of the dynamical theory of gases, Philosophical Magazine 19 (1860) 19-32; T. Graham, On the motion of gases, Philosophical Transactions of the Royal Society 136 (1846) 573-631; J. D. van der Waals, Over de continuïteit van den gas- en vloeistoftoestand, tesi di dottorato, Leida, 1873; J. H. Dymond, R. C. Wilhoit, The Virial Coefficients of Pure Gases and Mixtures, Springer, 2002; Libro della galassia, capitolo «Gas e stato aeriforme», sezioni da «Il modello cinetico» a «I gas reali»
c-vn2: sqrt(3*8.314*T/0.028)
c-vhe: sqrt(3*8.314*T/0.004)
c-vco2: sqrt(3*8.314*T/0.044)
c-lam: 1.380649e-23*T/(sqrt(2)*pi*(3.7e-10)^2*pPa)*1e9
c-ek: 1.5*8.314*T/1000
---
## L'avamposto dei compressori {#avamposto}

All'avamposto settentrionale di {{colonia}}, Hamid Rostami gestisce i compressori che riempiono le bombole delle squadre e i serbatoi dei palloni. È un luogo dove i gas si comportano in modi che sfuggono alle leggi del primo capitolo: l'elio si perde dalle guarnizioni più in fretta dell'aria, le bombole d'aria a duecento bar contengono un po' meno gas di quanto prevede l'equazione di stato, e l'anidride carbonica, compressa, a un certo punto diventa liquida. Per capire questi comportamenti bisogna guardare dentro il gas, alle sue molecole.

## Il modello cinetico {#modello}

La teoria cinetica dei gas, sviluppata nell'Ottocento da Rudolf Clausius, James Clerk Maxwell e Ludwig Boltzmann, descrive un gas con quattro ipotesi: le molecole sono moltissime e in moto disordinato; il loro volume è trascurabile rispetto a quello del recipiente; fra un urto e l'altro si muovono in linea retta senza attrarsi né respingersi; gli urti sono elastici. La pressione è l'effetto medio degli urti contro le pareti, e un conto della quantità di moto trasferita dà

$$PV = \tfrac13\, N m\, \overline{v^2} ,$$

dove $N$ è il numero di molecole, $m$ la massa di ciascuna e $\overline{v^2}$ la media dei quadrati delle velocità. Confrontando con $PV = nRT$, l'energia cinetica media di traslazione di una mole di molecole risulta

$$E_c = \tfrac32 RT .$$

La temperatura assoluta misura l'energia cinetica media delle molecole, ed è la stessa per tutti i gas alla stessa temperatura: alla temperatura media di {{pianeta}} vale circa {{ek|2}} kilojoule per mole, per l'elio come per l'anidride carbonica.

## Quanto corrono {#velocita}

A parità di energia, le molecole leggere sono più veloci. La velocità quadratica media vale

$$v_{\mathrm{qm}} = \sqrt{\frac{3RT}{M}} ,$$

con la massa molare in chilogrammi per mole. Alla temperatura media di {{pianeta}} le molecole di azoto corrono in media a circa {{vn2|0}} metri al secondo, quelle di anidride carbonica a {{vco2|0}}, gli atomi di elio a {{vhe|0}}. La pressione lascia invariate queste velocità: a sedici bar le molecole sono più numerose, e corrono come sulla Terra alla stessa temperatura.

## Non tutte alla stessa velocità {#distribuzione}

La velocità quadratica media è una media: nel gas alcune molecole sono quasi ferme, altre corrono tre o quattro volte più in fretta. Nel 1860 Maxwell ricavò la distribuzione delle velocità, una curva a campana asimmetrica con una lunga coda verso le velocità alte; la sua forma è discussa nel volume di fisica. La coda ha conseguenze importanti per un pianeta. Negli strati più alti dell'atmosfera, dove le molecole non urtano quasi più nulla, quelle della coda che superano la velocità di fuga, circa {{vesc|1}} chilometri al secondo per {{pianeta}}, possono sfuggire nello spazio. Gli atomi leggeri, come l'idrogeno e l'elio, hanno code molto più lunghe, e nel corso di miliardi di anni un pianeta perde soprattutto quelli. È una delle ragioni per cui l'aria di {{pianeta}}, come quella della Terra, è fatta di molecole pesanti.

## Quanto spazio hanno {#spazio}

Un gas è soprattutto spazio vuoto, anche sotto l'aria densa di {{pianeta}}. A sedici bar e alla temperatura media, ogni molecola dispone in media di un cubetto di circa 1,4 nanometri di lato; una molecola di azoto ha un diametro di circa 0,37 nanometri. Le molecole occupano dunque un paio di centesimi del volume del gas, contro un millesimo circa nell'aria terrestre. Fra un urto e il successivo, una molecola di azoto percorre in media un tratto detto cammino libero medio,

$$\lambda = \frac{k_B T}{\sqrt2\, \pi d^2 P} ,$$

che sulla Terra vale circa 68 nanometri e su {{pianeta}}, sedici volte meno, circa {{lam|1}} nanometri. Ogni molecola subisce più di cento miliardi di urti al secondo.

## Effusione e diffusione {#effusione}

L'effusione è il passaggio di un gas attraverso un forellino verso una regione a pressione minore. Il numero di molecole che passano è proporzionale alla loro velocità media, e quindi inversamente proporzionale alla radice della massa molare. Thomas Graham lo scoprì sperimentalmente nel 1846:

$$\frac{v_\mathrm{A}}{v_\mathrm{B}} = \sqrt{\frac{M_\mathrm{B}}{M_\mathrm{A}}} .$$

L'elio effonde circa 2,65 volte più in fretta dell'azoto. Per questo le guarnizioni dei serbatoi d'elio dell'avamposto vanno controllate ogni settimana, mentre quelle delle bombole d'aria una volta al mese; e per questo Hamid cerca le fughe proprio con l'elio, che esce per primo da ogni difetto. La diffusione, il mescolamento spontaneo di un gas con un altro, segue una legge simile, ma è molto più lenta, perché ogni molecola procede a zigzag fra miliardi di urti; nell'aria densa di {{pianeta}}, con un cammino libero medio sedici volte più corto, è anche sedici volte più lenta che sulla Terra.

## La compressione scalda {#scalda}

Il modello cinetico spiega anche un fenomeno che Hamid conosce bene. Quando un pistone comprime un gas, le molecole che lo urtano rimbalzano più veloci, come una palla colpita da una racchetta che le va incontro: il gas si scalda. Se la compressione è rapida e il calore non ha il tempo di uscire, la temperatura sale molto. Comprimendo l'aria esterna da sedici a duecento bar in un solo colpo, la temperatura salirebbe in teoria oltre i trecento gradi. I compressori dell'avamposto lavorano quindi in più stadi, con un radiatore fra uno stadio e l'altro che riporta il gas vicino alla temperatura ambiente, e le bombole si riempiono lentamente, lasciandole raffreddare prima di leggerne la pressione definitiva.

## I gas reali {#reali}

L'equazione dei gas ideali vale quando le molecole sono lontane fra loro. Per misurare quanto un gas reale se ne discosta si usa il fattore di compressibilità, $Z = PV/(nRT)$, che vale 1 per un gas ideale. Valori minori di 1 indicano che prevalgono le attrazioni fra molecole, che le tengono più vicine; valori maggiori di 1 che prevale il volume proprio delle molecole.

Nel 1873 Johannes van der Waals propose di correggere l'equazione con due parametri: il volume escluso $b$ di una mole di molecole e un termine di attrazione proporzionale al quadrato della concentrazione:

$$\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT .$$

Per l'azoto, a sedici bar e venti gradi, lo scarto dall'idealità è di qualche millesimo, e l'aria di {{pianeta}} si può trattare come un gas ideale con un errore trascurabile per quasi tutti gli scopi. Per l'anidride carbonica pura, alla stessa pressione, le attrazioni fra molecole, più polarizzabili, abbassano $Z$ di circa l'otto per cento. Per l'elio $Z$ supera di poco 1: le attrazioni fra i suoi atomi sono debolissime, e prevale il volume proprio. A duecento bar, nelle bombole delle squadre, anche l'aria si discosta di qualche punto percentuale, e il registro corregge i calcoli con i valori di $Z$ misurati.

::: figura libro-z
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[200,""],"sx":1.2,"sy":260,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[0.15,"0,8"],[0.35,"1,0"],[0.55,"1,2"],[0.75,"1,4"]]},{"t":"text","p":[40,30],"s":"Z = PV/(nRT)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"pressione (bar)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[0,0.35],[420,0.35]],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[582.0,151.0],"s":"gas ideale","c":"muted","size":11,"a":"end"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3506695],[5,0.3533615],[10,0.3567572],[15,0.3601866],[20,0.3636496],[25,0.3671456],[30,0.3706743],[35,0.3742353],[40,0.3778282],[45,0.3814527],[50,0.3851083],[55,0.3887946],[60,0.3925113],[65,0.3962579],[70,0.400034],[75,0.4038393],[80,0.4076733],[85,0.4115357],[90,0.4154259],[95,0.4193436],[100,0.4232885],[105,0.42726],[110,0.4312579],[115,0.4352816],[120,0.4393308],[125,0.4434051],[130,0.4475041],[135,0.4516274],[140,0.4557746],[145,0.4599453],[150,0.4641392],[155,0.4683558],[160,0.4725947],[165,0.4768557],[170,0.4811383],[175,0.4854421],[180,0.4897668],[185,0.4941121],[190,0.4984775],[195,0.5028627],[200,0.5072674],[205,0.5116912],[210,0.5161337],[215,0.5205947],[220,0.5250739],[225,0.5295708],[230,0.5340851],[235,0.5386166],[240,0.5431649],[245,0.5477298],[250,0.5523108],[255,0.5569078],[260,0.5615203],[265,0.5661482],[270,0.5707912],[275,0.5754489],[280,0.580121],[285,0.5848074],[290,0.5895077],[295,0.5942218],[300,0.5989492],[305,0.6036898],[310,0.6084432],[315,0.6132094],[320,0.617988],[325,0.6227788],[330,0.6275815],[335,0.6323959],[340,0.6372219],[345,0.6420591],[350,0.6469074],[355,0.6517666],[360,0.6566364],[365,0.6615166],[370,0.6664071],[375,0.6713076],[380,0.6762179],[385,0.6811379],[390,0.6860674],[395,0.6910062],[400,0.695954],[405,0.7009108],[410,0.7058764],[415,0.7108505],[420,0.7158331]],"c":"force3","w":2.4},{"t":"text","p":[590.0,67.9],"s":"H₂","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3493515],[5,0.3467984],[10,0.3437019],[15,0.340717],[20,0.3378497],[25,0.3351068],[30,0.3324949],[35,0.3300206],[40,0.3276908],[45,0.3255123],[50,0.3234921],[55,0.3216368],[60,0.3199532],[65,0.3184478],[70,0.317127],[75,0.315997],[80,0.3150636],[85,0.3143322],[90,0.3138078],[95,0.3134952],[100,0.3133984],[105,0.313521],[110,0.313866],[115,0.3144358],[120,0.3152321],[125,0.3162561],[130,0.3175082],[135,0.3189884],[140,0.3206957],[145,0.3226288],[150,0.3247857],[155,0.3271638],[160,0.3297602],[165,0.3325711],[170,0.3355927],[175,0.3388205],[180,0.34225],[185,0.3458759],[190,0.3496933],[195,0.3536965],[200,0.35788],[205,0.3622381],[210,0.366765],[215,0.371455],[220,0.3763022],[225,0.3813009],[230,0.3864452],[235,0.3917297],[240,0.3971487],[245,0.4026967],[250,0.4083686],[255,0.414159],[260,0.4200631],[265,0.4260758],[270,0.4321925],[275,0.4384087],[280,0.4447199],[285,0.4511219],[290,0.4576107],[295,0.4641824],[300,0.4708331],[305,0.4775594],[310,0.4843577],[315,0.4912249],[320,0.4981577],[325,0.5051532],[330,0.5122085],[335,0.5193208],[340,0.5264875],[345,0.5337062],[350,0.5409744],[355,0.54829],[360,0.5556506],[365,0.5630543],[370,0.5704991],[375,0.5779832],[380,0.5855046],[385,0.5930618],[390,0.6006532],[395,0.6082771],[400,0.615932],[405,0.6236167],[410,0.6313297],[415,0.6390698],[420,0.6468357]],"c":"force2","w":2.4},{"t":"text","p":[590.0,85.8],"s":"N₂","c":"force2","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3480218],[5,0.3400913],[10,0.330142],[15,0.3201594],[20,0.3101521],[25,0.3001308],[30,0.2901078],[35,0.2800979],[40,0.2701184],[45,0.2601896],[50,0.2503351],[55,0.2405821],[60,0.2309622],[65,0.2215111],[70,0.2122694],[75,0.2032821],[80,0.1945991],[85,0.1862743],[90,0.1783651],[95,0.1709312],[100,0.1640328],[105,0.157729],[110,0.1520751],[115,0.1471207],[120,0.1429071],[125,0.1394653],[130,0.1368152],[135,0.1349647],[140,0.1339097],[145,0.1336357],[150,0.1341184],[155,0.1353264],[160,0.1372222],[165,0.139765],[170,0.1429117],[175,0.1466186],[180,0.1508426],[185,0.1555418],[190,0.1606765],[195,0.1662092],[200,0.1721049],[205,0.1783315],[210,0.1848593],[215,0.1916611],[220,0.1987123],[225,0.2059902],[230,0.2134747],[235,0.2211471],[240,0.2289907],[245,0.2369904],[250,0.2451325],[255,0.2534046],[260,0.2617954],[265,0.2702946],[270,0.2788932],[275,0.2875826],[280,0.2963553],[285,0.3052043],[290,0.3141233],[295,0.3231066],[300,0.3321488],[305,0.3412453],[310,0.3503916],[315,0.3595836],[320,0.3688178],[325,0.3780907],[330,0.3873993],[335,0.3967407],[340,0.4061123],[345,0.4155116],[350,0.4249365],[355,0.4343849],[360,0.4438549],[365,0.4533448],[370,0.4628528],[375,0.4723777],[380,0.4819178],[385,0.491472],[390,0.501039],[395,0.5106178],[400,0.5202074],[405,0.5298066],[410,0.5394148],[415,0.5490309],[420,0.5586543]],"c":"force","w":2.4},{"t":"text","p":[590.0,108.7],"s":"CH₄","c":"force","size":12,"a":"start"}]}
---
Fattore di compressibilità di idrogeno, azoto e metano a $300\un{K}$, calcolato con l'equazione di van der Waals, che riproduce l'andamento qualitativo delle misure. Per il metano, con forze di dispersione più intense, prevalgono a pressioni moderate le attrazioni; per l'idrogeno il volume molecolare prevale già a pressioni basse.
:::

## Che cosa misura il parametro delle attrazioni {#parametro}

Il parametro $a$ dell'equazione di van der Waals misura l'intensità delle attrazioni fra le molecole, e quindi le stesse forze studiate nel capitolo precedente del libro. Vale circa 0,035 litri quadrati per bar per mole quadrata per l'elio, 1,37 per l'azoto, 3,64 per l'anidride carbonica, 5,54 per l'acqua: lo stesso ordine delle temperature di ebollizione, da $-269$ gradi per l'elio a 100 per l'acqua. Un gas con un parametro $a$ grande si discosta di più dalla legge ideale e si liquefa più facilmente. Il parametro $b$, il volume escluso, va da circa 0,024 litri per mole per l'elio a circa 0,04 per l'anidride carbonica: un'altra misura, indiretta, delle dimensioni delle molecole.

::: figura libro-vdw-a
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":1.25,"sy":34,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"]]},{"t":"text","p":[40,26],"s":"a (bar L²/mol²)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"temperatura di ebollizione (K)","c":"ax","size":13,"a":"end"},{"t":"circle","p":[85.2,248.8,5],"c":"force"},{"t":"text","p":[93.2,242.8],"s":"He","c":"ax","size":12,"a":"start"},{"t":"circle","p":[176.8,203.4,5],"c":"force"},{"t":"text","p":[168.8,195.4],"s":"N₂","c":"ax","size":12,"a":"end"},{"t":"circle","p":[189.1,203.9,5],"c":"force"},{"t":"text","p":[197.1,215.9],"s":"Ar","c":"ax","size":12,"a":"start"},{"t":"circle","p":[219.6,171.7,5],"c":"force"},{"t":"text","p":[227.6,165.7],"s":"CH₄","c":"ax","size":12,"a":"start"},{"t":"circle","p":[286.4,107.5,5],"c":"force"},{"t":"text","p":[278.4,101.5],"s":"Xe","c":"ax","size":12,"a":"end"},{"t":"circle","p":[379.8,106.4,5],"c":"force"},{"t":"text","p":[387.8,118.4],"s":"NH₃","c":"ax","size":12,"a":"start"},{"t":"circle","p":[546.4,61.8,5],"c":"force"},{"t":"text","p":[538.4,53.8],"s":"H₂O","c":"ax","size":12,"a":"end"}]}
---
Il parametro $a$ dell'equazione di van der Waals in funzione della temperatura di ebollizione. Le sostanze con forze intermolecolari più intense hanno valori di $a$ maggiori e bollono a temperature più alte.
:::

## La temperatura critica {#critica}

Comprimendo un gas a temperatura costante, le molecole si avvicinano, e se l'energia termica non basta a vincere le attrazioni il gas condensa. Al di sopra di una temperatura caratteristica, la temperatura critica, nessuna compressione produce un liquido distinto dal gas. Per l'anidride carbonica la temperatura critica è 31,0 gradi: alla temperatura media di {{pianeta}}, una ventina di gradi, comprimendo anidride carbonica pura si ottiene un liquido già intorno a 57 bar. L'avamposto conserva così in bombole liquide l'anidride carbonica separata dall'aria per le serre. Per l'azoto la temperatura critica è $-147$ gradi, e per liquefarlo bisogna prima raffreddarlo molto.

## Il modello all'opera {#opera}

Alla fine di ogni turno Hamid annota nel registro le tre regole pratiche che il modello gli ha insegnato. La prima: un gas leggero sfugge più in fretta, e il primo segno di una guarnizione difettosa è sempre la pressione dei serbatoi d'elio. La seconda: in un'aria densa la diffusione è lenta, e una perdita di anidride carbonica in una sala chiusa resta concentrata vicino al pavimento per ore se nessun ventilatore la rimescola; per questo i sensori dell'avamposto stanno in basso. La terza: a pressioni fino a qualche decina di bar l'aria si tratta come un gas ideale, ma l'anidride carbonica no, e i serbatoi di anidride carbonica si riempiono pesandoli, mai leggendo soltanto il manometro.

## Domande {#esercizi}

::: esercizio Elio e anidride carbonica [avanzato]
Quante volte più in fretta dell'anidride carbonica effonde l'elio, alla stessa temperatura e pressione?
>>> soluzione
$\sqrt{44{,}0/4{,}00} = \sqrt{11} \approx 3{,}3$ volte.
:::

::: esercizio La bombola reale [avanzato]
Una bombola d'aria contiene, secondo l'equazione dei gas ideali, 100 moli. Se il fattore di compressibilità alle sue condizioni vale 1,04, quante moli contiene davvero?
>>> soluzione
$n = PV/(ZRT)$: le moli vere sono $100/1{,}04 \approx 96$, il 4 per cento in meno di quanto prevede l'equazione ideale.
:::
