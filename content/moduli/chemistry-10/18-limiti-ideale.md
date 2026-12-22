---
id: m18
titolo: Fin dove regge il gas ideale
sottotitolo: Sotto un arco di roccia vicino a {{colonia}}, Mattias Lund e Darko Vuković mettono alla prova l'equazione di stato e quella di van der Waals con l'azoto, l'elio e l'anidride carbonica dell'aria di {{pianeta}}, e cercano i confini di ciascun modello
tipo: limiti
livello: approfondisci
minuti: 50
luogo: raro:arco
concetti: equazione di stato dei gas ideali; gas reali e fattore di compressibilità; equazione di van der Waals; temperatura critica e liquefazione; modello cinetico e temperatura; ordini di grandezza
fonti: P. Atkins, J. de Paula, J. Keeler, Atkins' Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 1C; J. H. Dymond, K. N. Marsh, R. C. Wilhoit, K. C. Wong, Virial Coefficients of Pure Gases, Landolt-Börnstein IV/21A, Springer, 2002; R. Span, W. Wagner, A new equation of state for carbon dioxide, Journal of Physical and Chemical Reference Data 25 (1996) 1509-1596; Libro della galassia, capitolo «Gas e stato aeriforme», sezione «I gas reali»
---
## Un arco e un modello {#arco}

A nord di {{colonia}}, il vento ha scavato in una cresta di arenaria un arco di roccia alto come una casa di più piani. Mattias Lund vi porta la classe per una lezione insolita, insieme a Darko Vuković. Un arco di pietra regge finché la sua forma segue la linea delle spinte, spiega Mattias; se il carico cambia troppo, la stessa forma non basta più. Con i modelli dei gas accade qualcosa di simile: ciascuno regge entro certe condizioni, e la lezione consiste nel trovarle.

## Le ipotesi del gas ideale {#ipotesi}

L'equazione $PV = nRT$ nasce da due ipotesi del modello cinetico: le molecole sono punti senza volume, e fra un urto e l'altro non si attirano né si respingono. Entrambe sono false, ma diventano buone approssimazioni quando le molecole sono lontane fra loro rispetto alle loro dimensioni e si muovono così in fretta che le attrazioni contano poco. All'aria di {{pianeta}}, a sedici bar, una mole di gas occupa circa 1,5 litri, e la distanza media fra due molecole è di circa 1,4 nanometri, meno di quattro volte il loro diametro. Sulla Terra, a un bar, la stessa distanza è di circa 3,4 nanometri. Le molecole dell'aria di {{pianeta}} sono quindi abbastanza vicine perché le loro attrazioni si facciano sentire.

## Il fattore di compressibilità {#z}

Per misurare quanto un gas si discosta dal modello ideale si usa il fattore di compressibilità, $Z = PV/nRT$. Darko porta i valori misurati in laboratorio per tre gas a sedici bar e 19 gradi:

| Gas | $Z$ misurato | $Z$ di van der Waals |
|---|---|---|
| Elio | 1,008 | 1,015 |
| Azoto | 0,997 | 0,989 |
| Anidride carbonica | 0,92 | 0,925 |

Per l'elio e l'azoto l'equazione ideale sbaglia di meno di un per cento: per la maggior parte dei calcoli della colonia, le camere stagne, i palloni sonda, le bombole d'aria, è più che sufficiente. Per l'anidride carbonica lo scarto è di circa l'otto per cento, e diventa importante quando servono numeri precisi, per esempio nel bilancio dei gas di una serra.

## Che cosa fa l'equazione di van der Waals {#vdw}

Nel 1873 van der Waals corresse l'equazione ideale con due costanti:

$$\left(P + \frac{a n^2}{V^2}\right)(V - nb) = nRT .$$

La costante $b$ tiene conto del volume proprio delle molecole, che riduce lo spazio in cui si muovono; la costante $a$ tiene conto delle attrazioni, che riducono la forza degli urti contro le pareti. L'elio, con molecole piccole e quasi senza attrazioni, ha un $a$ minuscolo, e il volume proprio prevale: $Z$ supera 1. L'anidride carbonica, con molecole grandi e polarizzabili, ha un $a$ grande, e le attrazioni prevalgono: $Z$ scende sotto 1.

La tabella mostra che l'equazione di van der Waals coglie il verso dello scarto per tutti e tre i gas, mentre ne sbaglia a volte l'entità. Per l'azoto prevede uno scarto quasi quattro volte più grande di quello misurato. La ragione è che le costanti $a$ e $b$ si ricavano dal punto critico del gas, a $-147$ gradi per l'azoto, e descrivono bene il gas vicino a quelle condizioni; a temperatura ambiente, molto lontano dal punto critico, l'azoto si comporta quasi come un gas ideale, e l'equazione esagera le attrazioni.

::: figura libro-z
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[200,""],"sx":1.2,"sy":260,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[0.15,"0,8"],[0.35,"1,0"],[0.55,"1,2"],[0.75,"1,4"]]},{"t":"text","p":[40,30],"s":"Z = PV/(nRT)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"pressione (bar)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[0,0.35],[420,0.35]],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[582.0,151.0],"s":"gas ideale","c":"muted","size":11,"a":"end"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3506695],[5,0.3533615],[10,0.3567572],[15,0.3601866],[20,0.3636496],[25,0.3671456],[30,0.3706743],[35,0.3742353],[40,0.3778282],[45,0.3814527],[50,0.3851083],[55,0.3887946],[60,0.3925113],[65,0.3962579],[70,0.400034],[75,0.4038393],[80,0.4076733],[85,0.4115357],[90,0.4154259],[95,0.4193436],[100,0.4232885],[105,0.42726],[110,0.4312579],[115,0.4352816],[120,0.4393308],[125,0.4434051],[130,0.4475041],[135,0.4516274],[140,0.4557746],[145,0.4599453],[150,0.4641392],[155,0.4683558],[160,0.4725947],[165,0.4768557],[170,0.4811383],[175,0.4854421],[180,0.4897668],[185,0.4941121],[190,0.4984775],[195,0.5028627],[200,0.5072674],[205,0.5116912],[210,0.5161337],[215,0.5205947],[220,0.5250739],[225,0.5295708],[230,0.5340851],[235,0.5386166],[240,0.5431649],[245,0.5477298],[250,0.5523108],[255,0.5569078],[260,0.5615203],[265,0.5661482],[270,0.5707912],[275,0.5754489],[280,0.580121],[285,0.5848074],[290,0.5895077],[295,0.5942218],[300,0.5989492],[305,0.6036898],[310,0.6084432],[315,0.6132094],[320,0.617988],[325,0.6227788],[330,0.6275815],[335,0.6323959],[340,0.6372219],[345,0.6420591],[350,0.6469074],[355,0.6517666],[360,0.6566364],[365,0.6615166],[370,0.6664071],[375,0.6713076],[380,0.6762179],[385,0.6811379],[390,0.6860674],[395,0.6910062],[400,0.695954],[405,0.7009108],[410,0.7058764],[415,0.7108505],[420,0.7158331]],"c":"force3","w":2.4},{"t":"text","p":[590.0,67.9],"s":"H₂","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3493515],[5,0.3467984],[10,0.3437019],[15,0.340717],[20,0.3378497],[25,0.3351068],[30,0.3324949],[35,0.3300206],[40,0.3276908],[45,0.3255123],[50,0.3234921],[55,0.3216368],[60,0.3199532],[65,0.3184478],[70,0.317127],[75,0.315997],[80,0.3150636],[85,0.3143322],[90,0.3138078],[95,0.3134952],[100,0.3133984],[105,0.313521],[110,0.313866],[115,0.3144358],[120,0.3152321],[125,0.3162561],[130,0.3175082],[135,0.3189884],[140,0.3206957],[145,0.3226288],[150,0.3247857],[155,0.3271638],[160,0.3297602],[165,0.3325711],[170,0.3355927],[175,0.3388205],[180,0.34225],[185,0.3458759],[190,0.3496933],[195,0.3536965],[200,0.35788],[205,0.3622381],[210,0.366765],[215,0.371455],[220,0.3763022],[225,0.3813009],[230,0.3864452],[235,0.3917297],[240,0.3971487],[245,0.4026967],[250,0.4083686],[255,0.414159],[260,0.4200631],[265,0.4260758],[270,0.4321925],[275,0.4384087],[280,0.4447199],[285,0.4511219],[290,0.4576107],[295,0.4641824],[300,0.4708331],[305,0.4775594],[310,0.4843577],[315,0.4912249],[320,0.4981577],[325,0.5051532],[330,0.5122085],[335,0.5193208],[340,0.5264875],[345,0.5337062],[350,0.5409744],[355,0.54829],[360,0.5556506],[365,0.5630543],[370,0.5704991],[375,0.5779832],[380,0.5855046],[385,0.5930618],[390,0.6006532],[395,0.6082771],[400,0.615932],[405,0.6236167],[410,0.6313297],[415,0.6390698],[420,0.6468357]],"c":"force2","w":2.4},{"t":"text","p":[590.0,85.8],"s":"N₂","c":"force2","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3480218],[5,0.3400913],[10,0.330142],[15,0.3201594],[20,0.3101521],[25,0.3001308],[30,0.2901078],[35,0.2800979],[40,0.2701184],[45,0.2601896],[50,0.2503351],[55,0.2405821],[60,0.2309622],[65,0.2215111],[70,0.2122694],[75,0.2032821],[80,0.1945991],[85,0.1862743],[90,0.1783651],[95,0.1709312],[100,0.1640328],[105,0.157729],[110,0.1520751],[115,0.1471207],[120,0.1429071],[125,0.1394653],[130,0.1368152],[135,0.1349647],[140,0.1339097],[145,0.1336357],[150,0.1341184],[155,0.1353264],[160,0.1372222],[165,0.139765],[170,0.1429117],[175,0.1466186],[180,0.1508426],[185,0.1555418],[190,0.1606765],[195,0.1662092],[200,0.1721049],[205,0.1783315],[210,0.1848593],[215,0.1916611],[220,0.1987123],[225,0.2059902],[230,0.2134747],[235,0.2211471],[240,0.2289907],[245,0.2369904],[250,0.2451325],[255,0.2534046],[260,0.2617954],[265,0.2702946],[270,0.2788932],[275,0.2875826],[280,0.2963553],[285,0.3052043],[290,0.3141233],[295,0.3231066],[300,0.3321488],[305,0.3412453],[310,0.3503916],[315,0.3595836],[320,0.3688178],[325,0.3780907],[330,0.3873993],[335,0.3967407],[340,0.4061123],[345,0.4155116],[350,0.4249365],[355,0.4343849],[360,0.4438549],[365,0.4533448],[370,0.4628528],[375,0.4723777],[380,0.4819178],[385,0.491472],[390,0.501039],[395,0.5106178],[400,0.5202074],[405,0.5298066],[410,0.5394148],[415,0.5490309],[420,0.5586543]],"c":"force","w":2.4},{"t":"text","p":[590.0,108.7],"s":"CH₄","c":"force","size":12,"a":"start"}]}
---
Fattore di compressibilità di idrogeno, azoto e metano a $300\un{K}$, calcolato con l'equazione di van der Waals, che riproduce l'andamento qualitativo delle misure. Per il metano, con forze di dispersione più intense, prevalgono a pressioni moderate le attrazioni; per l'idrogeno il volume molecolare prevale già a pressioni basse.
:::

## L'anidride carbonica vicino al punto critico {#critico}

L'anidride carbonica, a 19 gradi, si trova poco sotto la sua temperatura critica, 31 gradi. Comprimendola a temperatura costante, a circa 56 bar comincia a liquefarsi. Lì il modello ideale fallisce del tutto: prevede un gas che si comprime sempre, mentre in realtà il volume crolla di colpo, a pressione costante, fino al volume del liquido. L'equazione di van der Waals, invece, prevede la liquefazione, e con le costanti dell'anidride carbonica dà una temperatura critica di 31 gradi e una pressione critica di 74 bar, vicine ai valori misurati. Ma sbaglia altrove: prevede al punto critico un fattore di compressibilità di 0,375, mentre il valore misurato è 0,274, e dà densità del liquido sbagliate di decine di per cento. Per i calcoli precisi, come quelli delle bombole del laboratorio, Darko usa equazioni di stato con decine di parametri, ricavate da migliaia di misure.

## I limiti del modello cinetico {#cinetico}

Anche il modello cinetico ha i suoi confini. Tratta le molecole come palline rigide, mentre le molecole vere ruotano e vibrano, e assorbono una parte dell'energia: per questo scaldare una mole d'azoto a volume costante richiede circa 5/3 dell'energia necessaria per una mole di elio. Tratta gli urti come istantanei, e a sedici bar le molecole passano una frazione non trascurabile del tempo vicino ad altre molecole. E prevede che a temperature bassissime le molecole si fermino, mentre la meccanica quantistica assegna loro un moto residuo che le leggi classiche ignorano. Per l'aria di {{pianeta}} a 19 gradi, nessuno di questi effetti cambia i risultati delle leggi dei gas più di qualche per cento.

## La regola che Darko insegna {#regola}

Darko riassume i confini in una regola pratica. L'equazione ideale va bene, a meno dell'un per cento, per i gas lontani dalla liquefazione, come l'azoto, l'elio, l'argon e l'ossigeno a temperatura ambiente, fino a qualche decina di bar. Serve una correzione per i gas vicini alla loro temperatura critica, come l'anidride carbonica a temperatura ambiente, già a pochi bar. E serve un'equazione di stato accurata, invece di quella di van der Waals, quando si lavora vicino al punto critico o con i liquidi. La forma dell'arco, conclude Mattias guardando la roccia, regge perché qualcuno ha capito dove passano le spinte; un modello regge se si sa dove passano i suoi confini.

## Domande {#esercizi}

::: esercizio L'errore sulle moli [medio]
Una bombola da 10 litri contiene anidride carbonica a 16 bar e 19 gradi. Di quanto per cento sbaglia l'equazione ideale sul numero di moli, se il fattore di compressibilità vale 0,92?
>>> soluzione
Il numero vero è $n = PV/(ZRT)$: quello ideale è più piccolo di un fattore 0,92, cioè di circa l'8 per cento.
:::

::: esercizio La temperatura di Boyle [avanzato]
Nel modello di van der Waals, il fattore di compressibilità resta vicino a 1 a bassa pressione quando $T = a/(Rb)$. Calcola questa temperatura per l'azoto, con $a = 1{,}370$ litri al quadrato per bar per mole al quadrato, $b = 0{,}0387$ litri per mole e $R = 0{,}08314$ litri per bar per mole per kelvin, e confrontala con il valore misurato, circa 327 kelvin.
>>> soluzione
$T = 1{,}370/(0{,}08314 \times 0{,}0387) \approx 426$ kelvin, circa cento kelvin più del valore misurato: il modello esagera le attrazioni dell'azoto.
:::
