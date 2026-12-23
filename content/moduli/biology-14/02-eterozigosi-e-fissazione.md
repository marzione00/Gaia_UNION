---
id: m02
titolo: La perdita di variabilità e la fissazione
sottotitolo: Eterozigosi che decade, alleli che si fissano, tempi attesi
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: eterozigosi; perdita di eterozigosi; fissazione; tempo di fissazione; probabilità di fissazione; popolazione efficace; mutazione neutra
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §21.5; M. Kimura, T. Ohta, Genetics 61, 763 (1969); Libro della galassia, capitolo «Deriva genetica», sezioni La perdita di variabilità e La fissazione
c-gr: g/9.81
---

La base avanzata all'imbocco del condotto ospita l'incubatore principale, e la parete porta la tavola che Zofia Krawiec aggiorna a ogni ciclo di conteggio.

## L'eterozigosi {#eterozigosi}

L'eterozigosi misura la probabilità che due copie prese a caso siano di alleli diversi, e vale $2pq$ per due alleli.

La deriva la riduce a ogni generazione, perché ogni copia ha probabilità $1/2N$ di provenire dalla stessa copia parentale di un'altra.

::: legge Decadimento dell'eterozigosi
$$H_{t+1} = \left(1 - \frac{1}{2N}\right) H_t, \qquad H_t = H_0\left(1-\frac{1}{2N}\right)^t \simeq H_0\,\mathrm e^{-t/2N}$$
L'eterozigosi decade in modo esponenziale, con tempo caratteristico pari a due volte la dimensione efficace.
:::

| Dimensione | Perdita per generazione | Generazioni per dimezzare H |
|---|---|---|
| 10 | 5,0 % | 14 |
| 50 | 1,0 % | 69 |
| 100 | 0,5 % | 139 |
| 1 000 | 0,05 % | 1 386 |
| 10 000 | 0,005 % | 13 863 |

La terza colonna vale $1{,}39$ volte la dimensione, quindi raddoppiare la popolazione raddoppia il tempo in cui la variabilità si conserva.

| Generazioni, N = 50 | Eterozigosi residua, partendo da 0,5 |
|---|---|
| 0 | 0,500 |
| 25 | 0,389 |
| 50 | 0,303 |
| 100 | 0,183 |
| 200 | 0,067 |
| 400 | 0,0090 |

L'ultima riga mostra una popolazione praticamente omogenea dopo quattrocento generazioni, cioè poche settimane per un ceppo microbico.

::: figura libro-eterozigosi
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[680,"generazioni"],"y":[240,"eterozigosi H / H₀"],"sx":1.12,"sy":220,"xt":[[0,"0"],[100,"100"],[200,"200"],[300,"300"],[400,"400"],[500,"500"]],"yt":[[0,"0"],[0.25,"0,25"],[0.5,"0,5"],[0.75,"0,75"],[1.0,"1,0"]]},{"t":"plot","o":[80,250],"sx":1.12,"sy":220,"pts":[[0,1.0],[2,0.9025],[4,0.8145062],[6,0.7350919],[8,0.6634204],[10,0.5987369],[12,0.5403601],[14,0.487675],[16,0.4401267],[18,0.3972143],[20,0.3584859],[22,0.3235335],[24,0.291989],[26,0.2635201],[28,0.2378269],[30,0.2146388],[32,0.1937115],[34,0.1748246],[36,0.1577792],[38,0.1423957],[40,0.1285122],[42,0.1159822],[44,0.104674],[46,0.0944682],[48,0.0852576],[50,0.076945],[52,0.0694428],[54,0.0626722],[56,0.0565616],[58,0.0510469],[60,0.0460698],[62,0.041578],[64,0.0375241],[66,0.0338655],[68,0.0305636],[70,0.0275837],[72,0.0248943],[74,0.0224671],[76,0.0202765],[78,0.0182996],[80,0.0165154],[82,0.0149051],[84,0.0134519],[86,0.0121403],[88,0.0109566],[90,0.0098884],[92,0.0089242],[94,0.0080541],[96,0.0072689],[98,0.0065601],[100,0.0059205],[102,0.0053433],[104,0.0048223],[106,0.0043521],[108,0.0039278],[110,0.0035448],[112,0.0031992],[114,0.0028873],[116,0.0026058],[118,0.0023517],[120,0.0021224],[122,0.0019155],[124,0.0017287],[126,0.0015602],[128,0.0014081],[130,0.0012708],[132,0.0011469],[134,0.0010351],[136,0.0009341],[138,0.0008431],[140,0.0007609],[142,0.0006867],[144,0.0006197],[146,0.0005593],[148,0.0005048],[150,0.0004556],[152,0.0004111],[154,0.0003711],[156,0.0003349],[158,0.0003022],[160,0.0002728],[162,0.0002462],[164,0.0002222],[166,0.0002005],[168,0.000181],[170,0.0001633],[172,0.0001474],[174,0.000133],[176,0.00012],[178,0.0001083],[180,9.78e-05],[182,8.82e-05],[184,7.96e-05],[186,7.19e-05],[188,6.49e-05],[190,5.85e-05],[192,5.28e-05],[194,4.77e-05],[196,4.3e-05],[198,3.88e-05],[200,3.51e-05],[202,3.16e-05],[204,2.86e-05],[206,2.58e-05],[208,2.33e-05],[210,2.1e-05],[212,1.89e-05],[214,1.71e-05],[216,1.54e-05],[218,1.39e-05],[220,1.26e-05],[222,1.13e-05],[224,1.02e-05],[226,9.2e-06],[228,8.3e-06],[230,7.5e-06],[232,6.8e-06],[234,6.1e-06],[236,5.5e-06],[238,5e-06],[240,4.5e-06],[242,4.1e-06],[244,3.7e-06],[246,3.3e-06],[248,3e-06],[250,2.7e-06],[252,2.4e-06],[254,2.2e-06],[256,2e-06],[258,1.8e-06],[260,1.6e-06],[262,1.5e-06],[264,1.3e-06],[266,1.2e-06],[268,1.1e-06],[270,1e-06],[272,9e-07],[274,8e-07],[276,7e-07],[278,6e-07],[280,6e-07],[282,5e-07],[284,5e-07],[286,4e-07],[288,4e-07],[290,3e-07],[292,3e-07],[294,3e-07],[296,3e-07],[298,2e-07],[300,2e-07],[302,2e-07],[304,2e-07],[306,2e-07],[308,1e-07],[310,1e-07],[312,1e-07],[314,1e-07],[316,1e-07],[318,1e-07],[320,1e-07],[322,1e-07],[324,1e-07],[326,1e-07],[328,0.0],[330,0.0],[332,0.0],[334,0.0],[336,0.0],[338,0.0],[340,0.0],[342,0.0],[344,0.0],[346,0.0],[348,0.0],[350,0.0],[352,0.0],[354,0.0],[356,0.0],[358,0.0],[360,0.0],[362,0.0],[364,0.0],[366,0.0],[368,0.0],[370,0.0],[372,0.0],[374,0.0],[376,0.0],[378,0.0],[380,0.0],[382,0.0],[384,0.0],[386,0.0],[388,0.0],[390,0.0],[392,0.0],[394,0.0],[396,0.0],[398,0.0],[400,0.0],[402,0.0],[404,0.0],[406,0.0],[408,0.0],[410,0.0],[412,0.0],[414,0.0],[416,0.0],[418,0.0],[420,0.0],[422,0.0],[424,0.0],[426,0.0],[428,0.0],[430,0.0],[432,0.0],[434,0.0],[436,0.0],[438,0.0],[440,0.0],[442,0.0],[444,0.0],[446,0.0],[448,0.0],[450,0.0],[452,0.0],[454,0.0],[456,0.0],[458,0.0],[460,0.0],[462,0.0],[464,0.0],[466,0.0],[468,0.0],[470,0.0],[472,0.0],[474,0.0],[476,0.0],[478,0.0],[480,0.0],[482,0.0],[484,0.0],[486,0.0],[488,0.0],[490,0.0],[492,0.0],[494,0.0],[496,0.0],[498,0.0],[500,0.0]],"c":"force","w":2.6},{"t":"circle","p":[102.4,169.1,4],"c":"force"},{"t":"text","p":[123.8,201.4],"s":"N = 10","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":1.12,"sy":220,"pts":[[0,1.0],[2,0.9801],[4,0.960596],[6,0.9414801],[8,0.9227447],[10,0.9043821],[12,0.8863849],[14,0.8687458],[16,0.8514578],[18,0.8345138],[20,0.8179069],[22,0.8016306],[24,0.7856781],[26,0.7700431],[28,0.7547193],[30,0.7397004],[32,0.7249803],[34,0.7105532],[36,0.6964132],[38,0.6825546],[40,0.6689718],[42,0.6556592],[44,0.6426116],[46,0.6298236],[48,0.6172901],[50,0.6050061],[52,0.5929664],[54,0.5811664],[56,0.5696012],[58,0.5582661],[60,0.5471566],[62,0.5362682],[64,0.5255965],[66,0.5151371],[68,0.5048859],[70,0.4948387],[72,0.4849914],[74,0.47534],[76,0.4658808],[78,0.4566097],[80,0.4475232],[82,0.4386175],[84,0.429889],[86,0.4213342],[88,0.4129497],[90,0.404732],[92,0.3966778],[94,0.3887839],[96,0.3810471],[98,0.3734643],[100,0.3660323],[102,0.3587483],[104,0.3516092],[106,0.3446122],[108,0.3377544],[110,0.3310331],[112,0.3244455],[114,0.3179891],[116,0.3116611],[118,0.305459],[120,0.2993804],[122,0.2934227],[124,0.2875836],[126,0.2818607],[128,0.2762517],[130,0.2707543],[132,0.2653662],[134,0.2600855],[136,0.2549098],[138,0.2498371],[140,0.2448653],[142,0.2399925],[144,0.2352166],[146,0.2305358],[148,0.2259482],[150,0.2214518],[152,0.2170449],[154,0.2127257],[156,0.2084925],[158,0.2043435],[160,0.200277],[162,0.1962915],[164,0.1923853],[166,0.1885568],[168,0.1848046],[170,0.181127],[172,0.1775225],[174,0.1739898],[176,0.1705274],[178,0.1671339],[180,0.163808],[182,0.1605482],[184,0.1573533],[186,0.154222],[188,0.1511529],[190,0.148145],[192,0.1451969],[194,0.1423075],[196,0.1394756],[198,0.1367],[200,0.1339797],[202,0.1313135],[204,0.1287003],[206,0.1261392],[208,0.123629],[210,0.1211688],[212,0.1187576],[214,0.1163943],[216,0.114078],[218,0.1118079],[220,0.1095829],[222,0.1074022],[224,0.1052649],[226,0.1031701],[228,0.101117],[230,0.0991048],[232,0.0971326],[234,0.0951997],[236,0.0933052],[238,0.0914484],[240,0.0896286],[242,0.087845],[244,0.0860969],[246,0.0843836],[248,0.0827043],[250,0.0810585],[252,0.0794455],[254,0.0778645],[256,0.076315],[258,0.0747963],[260,0.0733079],[262,0.071849],[264,0.0704192],[266,0.0690179],[268,0.0676444],[270,0.0662983],[272,0.064979],[274,0.0636859],[276,0.0624186],[278,0.0611764],[280,0.059959],[282,0.0587658],[284,0.0575964],[286,0.0564502],[288,0.0553269],[290,0.0542259],[292,0.0531468],[294,0.0520891],[296,0.0510526],[298,0.0500366],[300,0.0490409],[302,0.048065],[304,0.0471085],[306,0.046171],[308,0.0452522],[310,0.0443517],[312,0.0434691],[314,0.0426041],[316,0.0417563],[318,0.0409253],[320,0.0401109],[322,0.0393127],[324,0.0385304],[326,0.0377636],[328,0.0370121],[330,0.0362756],[332,0.0355537],[334,0.0348462],[336,0.0341527],[338,0.0334731],[340,0.032807],[342,0.0321541],[344,0.0315142],[346,0.0308871],[348,0.0302725],[350,0.02967],[352,0.0290796],[354,0.0285009],[356,0.0279338],[358,0.0273779],[360,0.0268331],[362,0.0262991],[364,0.0257757],[366,0.0252628],[368,0.0247601],[370,0.0242673],[372,0.0237844],[374,0.0233111],[376,0.0228472],[378,0.0223926],[380,0.0219469],[382,0.0215102],[384,0.0210821],[386,0.0206626],[388,0.0202514],[390,0.0198484],[392,0.0194534],[394,0.0190663],[396,0.0186869],[398,0.018315],[400,0.0179506],[402,0.0175933],[404,0.0172432],[406,0.0169001],[408,0.0165638],[410,0.0162342],[412,0.0159111],[414,0.0155945],[416,0.0152841],[418,0.01498],[420,0.0146819],[422,0.0143897],[424,0.0141034],[426,0.0138227],[428,0.0135476],[430,0.013278],[432,0.0130138],[434,0.0127548],[436,0.012501],[438,0.0122522],[440,0.0120084],[442,0.0117694],[444,0.0115352],[446,0.0113057],[448,0.0110807],[450,0.0108602],[452,0.0106441],[454,0.0104323],[456,0.0102247],[458,0.0100212],[460,0.0098218],[462,0.0096263],[464,0.0094347],[466,0.009247],[468,0.009063],[470,0.0088826],[472,0.0087059],[474,0.0085326],[476,0.0083628],[478,0.0081964],[480,0.0080333],[482,0.0078734],[484,0.0077167],[486,0.0075632],[488,0.0074127],[490,0.0072652],[492,0.0071206],[494,0.0069789],[496,0.00684],[498,0.0067039],[500,0.0065705]],"c":"force2","w":2.6},{"t":"circle","p":[192.0,169.1,4],"c":"force2"},{"t":"text","p":[213.4,172.6],"s":"N = 50","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":1.12,"sy":220,"pts":[[0,1.0],[2,0.996004],[4,0.992024],[6,0.9880598],[8,0.9841116],[10,0.980179],[12,0.9762622],[14,0.9723611],[16,0.9684755],[18,0.9646055],[20,0.960751],[22,0.9569118],[24,0.953088],[26,0.9492794],[28,0.9454861],[30,0.941708],[32,0.9379449],[34,0.9341969],[36,0.9304638],[38,0.9267457],[40,0.9230424],[42,0.9193539],[44,0.9156802],[46,0.9120211],[48,0.9083767],[50,0.9047468],[52,0.9011314],[54,0.8975305],[56,0.893944],[58,0.8903718],[60,0.8868139],[62,0.8832702],[64,0.8797406],[66,0.8762252],[68,0.8727238],[70,0.8692364],[72,0.8657629],[74,0.8623033],[76,0.8588576],[78,0.8554256],[80,0.8520073],[82,0.8486027],[84,0.8452116],[86,0.8418342],[88,0.8384702],[90,0.8351197],[92,0.8317825],[94,0.8284587],[96,0.8251482],[98,0.8218509],[100,0.8185668],[102,0.8152958],[104,0.8120379],[106,0.808793],[108,0.805561],[110,0.802342],[112,0.7991359],[114,0.7959425],[116,0.7927619],[118,0.7895941],[120,0.7864388],[122,0.7832962],[124,0.7801662],[126,0.7770486],[128,0.7739435],[130,0.7708509],[132,0.7677706],[134,0.7647025],[136,0.7616468],[138,0.7586032],[140,0.7555719],[142,0.7525526],[144,0.7495454],[146,0.7465502],[148,0.743567],[150,0.7405957],[152,0.7376363],[154,0.7346887],[156,0.7317529],[158,0.7288288],[160,0.7259164],[162,0.7230156],[164,0.7201265],[166,0.7172488],[168,0.7143827],[170,0.711528],[172,0.7086848],[174,0.7058529],[176,0.7030323],[178,0.700223],[180,0.6974249],[182,0.694638],[184,0.6918622],[186,0.6890975],[188,0.6863439],[190,0.6836012],[192,0.6808696],[194,0.6781488],[196,0.6754389],[198,0.6727399],[200,0.6700516],[202,0.6673741],[204,0.6647073],[206,0.6620511],[208,0.6594055],[210,0.6567705],[212,0.6541461],[214,0.6515321],[216,0.6489286],[218,0.6463355],[220,0.6437527],[222,0.6411803],[224,0.6386181],[226,0.6360662],[228,0.6335245],[230,0.6309929],[232,0.6284715],[234,0.6259601],[236,0.6234588],[238,0.6209674],[240,0.6184861],[242,0.6160146],[244,0.613553],[246,0.6111012],[248,0.6086593],[250,0.6062271],[252,0.6038046],[254,0.6013918],[256,0.5989886],[258,0.5965951],[260,0.5942111],[262,0.5918366],[264,0.5894716],[266,0.5871161],[268,0.58477],[270,0.5824332],[272,0.5801058],[274,0.5777877],[276,0.5754789],[278,0.5731793],[280,0.5708888],[282,0.5686076],[284,0.5663354],[286,0.5640723],[288,0.5618183],[290,0.5595733],[292,0.5573372],[294,0.5551101],[296,0.5528919],[298,0.5506825],[300,0.548482],[302,0.5462903],[304,0.5441073],[306,0.541933],[308,0.5397675],[310,0.5376106],[312,0.5354623],[314,0.5333226],[316,0.5311914],[318,0.5290688],[320,0.5269546],[322,0.5248489],[324,0.5227516],[326,0.5206627],[328,0.5185821],[330,0.5165099],[332,0.5144459],[334,0.5123902],[336,0.5103427],[338,0.5083033],[340,0.5062722],[342,0.5042491],[344,0.5022341],[346,0.5002272],[348,0.4982283],[350,0.4962374],[352,0.4942544],[354,0.4922793],[356,0.4903122],[358,0.4883529],[360,0.4864015],[362,0.4844578],[364,0.4825219],[366,0.4805937],[368,0.4786733],[370,0.4767605],[372,0.4748554],[374,0.4729579],[376,0.4710679],[378,0.4691855],[380,0.4673107],[382,0.4654433],[384,0.4635834],[386,0.4617309],[388,0.4598858],[390,0.4580481],[392,0.4562178],[394,0.4543947],[396,0.4525789],[398,0.4507704],[400,0.4489692],[402,0.4471751],[404,0.4453882],[406,0.4436084],[408,0.4418357],[410,0.4400702],[412,0.4383116],[414,0.4365602],[416,0.4348157],[418,0.4330781],[420,0.4313476],[422,0.4296239],[424,0.4279071],[426,0.4261972],[428,0.4244941],[430,0.4227978],[432,0.4211083],[434,0.4194256],[436,0.4177496],[438,0.4160802],[440,0.4144176],[442,0.4127616],[444,0.4111122],[446,0.4094694],[448,0.4078331],[450,0.4062034],[452,0.4045802],[454,0.4029635],[456,0.4013533],[458,0.3997495],[460,0.3981521],[462,0.3965611],[464,0.3949764],[466,0.3933981],[468,0.3918261],[470,0.3902603],[472,0.3887008],[474,0.3871476],[476,0.3856006],[478,0.3840597],[480,0.382525],[482,0.3809964],[484,0.379474],[486,0.3779576],[488,0.3764473],[490,0.374943],[492,0.3734447],[494,0.3719524],[496,0.3704661],[498,0.3689857],[500,0.3675113]],"c":"force3","w":2.6},{"t":"circle","p":[640.0,169.1,4],"c":"force3"},{"t":"text","p":[648.0,163.1],"s":"N = 250","c":"force3","size":11,"a":"start"},{"t":"line","p":[80.0,169.1,640.0,169.1],"c":"muted","w":1,"dash":true}]}
---
Frazione dell'eterozigosi iniziale che resta dopo $t$ generazioni, per tre dimensioni della popolazione. La diminuzione è esponenziale, con tempo caratteristico $2N$: le popolazioni piccole perdono la loro variabilità in poche decine di generazioni.
:::

## L'equilibrio con la mutazione {#equilibrio}

La deriva distrugge variabilità e la mutazione ne produce, quindi esiste un equilibrio.

::: legge Eterozigosi all'equilibrio
$$H \simeq \frac{4N\mu}{1+4N\mu}$$
dove $\mu$ è il tasso di mutazione per sito per generazione.
:::

| 4Nμ | H all'equilibrio |
|---|---|
| 0,01 | 0,0099 |
| 0,1 | 0,091 |
| 1 | 0,500 |
| 10 | 0,909 |
| 100 | 0,990 |

La riga centrale segna la transizione: quando il prodotto vale uno, metà delle coppie di copie è di alleli diversi.

| Popolazione | μ | 4Nμ | H attesa |
|---|---|---|---|
| linee sperimentali, N = 50 | 10⁻⁹ | 2,0×10⁻⁷ | 2,0×10⁻⁷ |
| colture di laboratorio, N = 10⁶ | 10⁻⁹ | 4,0×10⁻³ | 4,0×10⁻³ |
| riciclo dell'aria, N = 10⁹ | 10⁻⁹ | 4,0 | 0,80 |
| popolazione umana, N = 10⁴ | 1,2×10⁻⁸ | 4,8×10⁻⁴ | 4,8×10⁻⁴ |

La terza riga descrive l'unica popolazione della colonia in cui la mutazione mantiene variabilità, e la quarta un valore confrontabile con quello osservato nelle popolazioni umane.

## La fissazione {#fissazione}

Un allele che raggiunge la frequenza uno è fissato, e la popolazione diventa omogenea in quel sito.

| Grandezza | Valore per un allele neutro |
|---|---|
| probabilità di fissazione | pari alla frequenza iniziale |
| probabilità per una mutazione nuova | 1/2N |
| tempo medio fino alla fissazione o alla perdita, partendo da p | −4N[p ln p + (1−p)ln(1−p)] |
| tempo medio per una mutazione nuova che si fissa | circa 4N |

La quarta riga sorprende: una mutazione nuova che per caso si fissa impiega in media quattro volte la dimensione della popolazione, quindi il processo è lento anche quando riesce.

| Frequenza iniziale | Tempo medio fino all'esito, N = 50 |
|---|---|
| 0,10 | 65 generazioni |
| 0,25 | 112 |
| 0,50 | 139 |
| 0,75 | 112 |
| 0,90 | 65 |

La tabella è simmetrica, perché la formula contiene entrambi gli alleli in modo simmetrico, e il tempo va inteso come media su tutte le linee, qualunque sia l'esito.

::: figura libro-fissazione
{"w":640,"h":295,"items":[{"t":"line","p":[68,250,580,250],"c":"ax","w":1.2},{"t":"arrow","p":[260,250,260,24.0],"c":"ax","w":1.6,"head":9},{"t":"text","p":[268,28.0],"s":"probabilità di fissazione / valore neutro","c":"ax","size":11,"a":"start"},{"t":"line","p":[68,250,68,255],"c":"ax","w":1},{"t":"text","p":[68,270],"s":"−6","c":"muted","size":11},{"t":"line","p":[132,250,132,255],"c":"ax","w":1},{"t":"text","p":[132,270],"s":"−4","c":"muted","size":11},{"t":"line","p":[196,250,196,255],"c":"ax","w":1},{"t":"text","p":[196,270],"s":"−2","c":"muted","size":11},{"t":"line","p":[260,250,260,255],"c":"ax","w":1},{"t":"text","p":[260,270],"s":"0","c":"muted","size":11},{"t":"line","p":[324,250,324,255],"c":"ax","w":1},{"t":"text","p":[324,270],"s":"2","c":"muted","size":11},{"t":"line","p":[388,250,388,255],"c":"ax","w":1},{"t":"text","p":[388,270],"s":"4","c":"muted","size":11},{"t":"line","p":[452,250,452,255],"c":"ax","w":1},{"t":"text","p":[452,270],"s":"6","c":"muted","size":11},{"t":"line","p":[516,250,516,255],"c":"ax","w":1},{"t":"text","p":[516,270],"s":"8","c":"muted","size":11},{"t":"line","p":[580,250,580,255],"c":"ax","w":1},{"t":"text","p":[580,270],"s":"10","c":"muted","size":11},{"t":"line","p":[255,210,260,210],"c":"ax","w":1},{"t":"text","p":[251,214],"s":"2","c":"muted","size":11,"a":"end"},{"t":"line","p":[255,170,260,170],"c":"ax","w":1},{"t":"text","p":[251,174],"s":"4","c":"muted","size":11,"a":"end"},{"t":"line","p":[255,130,260,130],"c":"ax","w":1},{"t":"text","p":[251,134],"s":"6","c":"muted","size":11,"a":"end"},{"t":"line","p":[255,90,260,90],"c":"ax","w":1},{"t":"text","p":[251,94],"s":"8","c":"muted","size":11,"a":"end"},{"t":"line","p":[255,50,260,50],"c":"ax","w":1},{"t":"text","p":[251,54],"s":"10","c":"muted","size":11,"a":"end"},{"t":"text","p":[580,290],"s":"S = 4Ns","c":"ax","size":12,"a":"end"},{"t":"plot","o":[260,250],"sx":32,"sy":20,"pts":[[-6.0,0.0149095],[-5.9,0.0162071],[-5.8,0.0176131],[-5.7,0.019136],[-5.6,0.0207849],[-5.5,0.0225695],[-5.4,0.0245002],[-5.3,0.0265882],[-5.2,0.0288453],[-5.1,0.0312841],[-5.0,0.0339183],[-4.9,0.036762],[-4.8,0.0398306],[-4.7,0.0431402],[-4.6,0.0467079],[-4.5,0.0505521],[-4.4,0.0546918],[-4.3,0.0591473],[-4.2,0.0639402],[-4.1,0.069093],[-4.0,0.0746294],[-3.9,0.0805744],[-3.8,0.0869542],[-3.7,0.093796],[-3.6,0.1011286],[-3.5,0.1089818],[-3.4,0.1173867],[-3.3,0.1263756],[-3.2,0.135982],[-3.1,0.1462405],[-3.0,0.1571871],[-2.9,0.1688585],[-2.8,0.1812926],[-2.7,0.1945283],[-2.6,0.2086052],[-2.5,0.2235637],[-2.4,0.2394451],[-2.3,0.2562908],[-2.2,0.2741428],[-2.1,0.2930436],[-2.0,0.3130353],[-1.9,0.3341603],[-1.8,0.3564605],[-1.7,0.3799776],[-1.6,0.4047526],[-1.5,0.4308254],[-1.4,0.4582351],[-1.3,0.4870197],[-1.2,0.5172153],[-1.1,0.5488567],[-1.0,0.5819767],[-0.9,0.616606],[-0.8,0.652773],[-0.7,0.6905037],[-0.6,0.7298215],[-0.5,0.770747],[-0.4,0.8132979],[-0.3,0.8574888],[-0.2,0.9033311],[-0.1,0.9508332],[0.0,1.0],[0.1,1.0508332],[0.2,1.1033311],[0.3,1.1574888],[0.4,1.2132979],[0.5,1.270747],[0.6,1.3298215],[0.7,1.3905037],[0.8,1.452773],[0.9,1.516606],[1.0,1.5819767],[1.1,1.6488567],[1.2,1.7172153],[1.3,1.7870197],[1.4,1.8582351],[1.5,1.9308254],[1.6,2.0047526],[1.7,2.0799776],[1.8,2.1564605],[1.9,2.2341603],[2.0,2.3130353],[2.1,2.3930436],[2.2,2.4741428],[2.3,2.5562908],[2.4,2.6394451],[2.5,2.7235637],[2.6,2.8086052],[2.7,2.8945283],[2.8,2.9812926],[2.9,3.0688585],[3.0,3.1571871],[3.1,3.2462405],[3.2,3.335982],[3.3,3.4263756],[3.4,3.5173867],[3.5,3.6089818],[3.6,3.7011286],[3.7,3.793796],[3.8,3.8869542],[3.9,3.9805744],[4.0,4.0746294],[4.1,4.169093],[4.2,4.2639402],[4.3,4.3591473],[4.4,4.4546918],[4.5,4.5505521],[4.6,4.6467079],[4.7,4.7431402],[4.8,4.8398306],[4.9,4.936762],[5.0,5.0339183],[5.1,5.1312841],[5.2,5.2288453],[5.3,5.3265882],[5.4,5.4245002],[5.5,5.5225695],[5.6,5.6207849],[5.7,5.719136],[5.8,5.8176131],[5.9,5.9162071],[6.0,6.0149095],[6.1,6.1137122],[6.2,6.2126081],[6.3,6.31159],[6.4,6.4106517],[6.5,6.5097871],[6.6,6.6089907],[6.7,6.7082573],[6.8,6.8075821],[6.9,6.9069607],[7.0,7.006389],[7.1,7.1058631],[7.2,7.2053794],[7.3,7.3049348],[7.4,7.404526],[7.5,7.5041504],[7.6,7.6038053],[7.7,7.7034883],[7.8,7.8031972],[7.9,7.90293],[8.0,8.0026846],[8.1,8.1024594],[8.2,8.2022528],[8.3,8.3020632],[8.4,8.4018893],[8.5,8.5017298],[8.6,8.6015836],[8.7,8.7014495],[8.8,8.8013267],[8.9,8.901214],[9.0,9.0011108],[9.1,9.1010163],[9.2,9.2009297],[9.3,9.3008503],[9.4,9.4007777],[9.5,9.5007111],[9.6,9.6006502],[9.7,9.7005945],[9.8,9.8005435],[9.9,9.9004968],[10.0,10.000454]],"c":"force2","w":2.6},{"t":"circle","p":[260,230,5],"c":"force"},{"t":"text","p":[268,222],"s":"neutro: 1","c":"force","size":11,"a":"start"},{"t":"line","p":[260,250,580,50],"c":"muted","w":1,"dash":true},{"t":"text","p":[540,66],"s":"≈ S","c":"muted","size":11,"a":"end"}]}
---
Probabilità di fissazione di una mutazione nuova, divisa per il valore neutro $1/(2N)$, in funzione del prodotto $S=4Ns$. Per $S=0$ il rapporto vale $1$; per $S$ grande cresce come $S$, per $S$ negativo si avvicina rapidamente a zero.
:::

## I due esiti {#esiti}

| Esito | Probabilità con p = 0,1 | Tempo medio |
|---|---|---|
| fissazione | 0,10 | 190 generazioni |
| perdita | 0,90 | 51 generazioni |

L'esito più probabile è anche il più rapido, e questo rende difficile osservare le fissazioni, perché la maggior parte delle linee perde l'allele raro prima che accada qualunque altra cosa.

| Linee partite da p = 0,1 | Esito dopo 200 generazioni, N = 50 |
|---|---|
| 100 | 89 perse, 10 fissate, 1 ancora polimorfica |

Il registro delle linee riporta questo risultato come il più istruttivo del programma, perché corrisponde esattamente alla previsione e la classe tende a non credervi prima di eseguirlo.

## Perché l'eterozigosi decade così {#perche}

Il fattore $1-1/2N$ ha un'origine semplice: due copie prese a caso nella generazione successiva hanno probabilità $1/2N$ di provenire dalla stessa copia parentale, e in quel caso sono identiche per forza.

| Evento | Probabilità | Contributo all'eterozigosi |
|---|---|---|
| le due copie discendono dalla stessa parentale | 1/2N | nullo |
| discendono da parentali diverse | 1−1/2N | pari a H della generazione precedente |

La seconda riga fornisce direttamente la formula del decadimento, e il ragionamento non richiede alcun calcolo di varianza.

| Dimensione | Probabilità di coincidenza per generazione | Generazioni attese prima di una coincidenza |
|---|---|---|
| 10 | 0,050 | 20 |
| 50 | 0,010 | 100 |
| 100 | 0,005 | 200 |
| 1 000 | 0,0005 | 2 000 |

La terza colonna vale due volte la dimensione, ed è il tempo caratteristico che compare nell'esponenziale.

## L'eterozigosi misurata nelle colture {#misurata}

Il programma misura l'eterozigosi su sei siti polimorfici del ceppo di riferimento.

| Coltura | H attesa all'equilibrio | H misurata |
|---|---|---|
| riciclo dell'aria | 0,80 | 0,71 |
| laboratorio | 0,0040 | 0,0061 |
| linee parallele, media su 100 | prossima a zero | 0,019 |

La terza riga eccede l'attesa, e la spiegazione sta nel tempo: le linee hanno duemilanovecento generazioni di età, quindi l'eterozigosi residua dovrebbe essere nulla, e il valore misurato proviene da mutazioni comparse dopo la fondazione.

| Sorgente dell'eterozigosi residua | Contributo stimato |
|---|---|
| variabilità della fondazione | sotto lo 0,1 % |
| mutazioni comparse nelle linee | il resto |
| contaminazione fra linee | escluso dai controlli |

La prima riga è trascurabile come atteso, e il registro delle linee annota che la misura fornisce una stima indipendente del tasso di mutazione: dall'eterozigosi residua e dall'età delle linee si ricava un valore di $1{,}6\times10^{-9}$ per sito per generazione, compatibile con quello misurato direttamente.

| Metodo di stima del tasso | Valore |
|---|---|
| conteggio diretto dei mutanti | 1,4×10⁻⁹ |
| eterozigosi residua nelle linee | 1,6×10⁻⁹ |
| divergenza fra le linee | 1,5×10⁻⁹ |

I tre valori concordano entro il quindici per cento, e la loro concordanza è il controllo più forte che il programma possiede sulla propria catena di misura.

## La fissazione nelle linee del programma {#linee}

Il programma segue la fissazione su sei siti polimorfici in cento linee, ed è l'unico esperimento della colonia che produce statistica sufficiente.

| Sito | Frequenza iniziale | Linee fissate dopo 200 generazioni | Attese |
|---|---|---|---|
| A | 0,50 | 39 | 50 |
| B | 0,50 | 44 | 50 |
| C | 0,25 | 21 | 25 |
| D | 0,25 | 28 | 25 |
| E | 0,10 | 10 | 10 |
| F | 0,10 | 7 | 10 |

La terza colonna va confrontata con la quarta, e gli scarti sono compatibili con la fluttuazione attesa, pari alla radice del prodotto fra numero di linee e le due probabilità.

| Frequenza iniziale | Fissazioni attese su 100 | Scarto tipo |
|---|---|---|
| 0,50 | 50 | 5,0 |
| 0,25 | 25 | 4,3 |
| 0,10 | 10 | 3,0 |

Le prime due righe della tavola precedente differiscono dall'atteso di due scarti tipo, quindi restano entro l'intervallo plausibile.

| Sito | Linee ancora polimorfiche alla generazione 200 | Attese |
|---|---|---|
| A | 4 | 6 |
| B | 2 | 6 |
| C | 3 | 4 |
| D | 5 | 4 |
| E | 1 | 2 |
| F | 2 | 2 |

Le linee ancora polimorfiche sono poche come previsto, perché duecento generazioni corrispondono a quattro volte la dimensione efficace.

Zofia Krawiec annota nel registro che sei siti su cento linee danno seicento traiettorie indipendenti, cioè la statistica che rende l'esperimento confrontabile con la teoria, e che ottenere lo stesso numero con una popolazione naturale richiederebbe un campionamento impraticabile.

Il registro aggiunge che le quattro linee perdute per contaminazione nella terza stagione sono state escluse dall'analisi invece di essere sostituite, perché una linea reintrodotta avrebbe un'età diversa dalle altre e falserebbe il confronto con la previsione, che dipende dal numero di generazioni trascorse.

## Perché la colonia misura su sei siti {#sei}

| Numero di siti | Traiettorie indipendenti su 100 linee | Incertezza relativa sulla frazione fissata |
|---|---|---|
| 1 | 100 | 10 % |
| 3 | 300 | 5,8 % |
| 6 | 600 | 4,1 % |
| 12 | 1 200 | 2,9 % |
| 24 | 2 400 | 2,0 % |

La terza colonna decresce come la radice del numero di traiettorie, quindi raddoppiare i siti guadagna il trenta per cento di precisione.

| Numero di siti | Ore di conteggio per ciclo |
|---|---|
| 1 | 4 |
| 6 | 22 |
| 12 | 44 |
| 24 | 88 |

Il programma si è fermato a sei perché il tempo di conteggio cresce linearmente mentre la precisione migliora come la radice, e ventidue ore per ciclo sono già un terzo del lavoro settimanale del laboratorio.

Una precisazione chiude il modulo. Le formule di questo capitolo valgono per un sito con due alleli, mentre un sito reale può averne di più: in quel caso l'eterozigosi si calcola come uno meno la somma dei quadrati delle frequenze, e il decadimento per deriva segue la stessa legge. Il programma usa sei siti scelti perché biallelici, scelta che semplifica i conti e restringe il campione.

## Che cosa la colonia perde ogni giorno {#perde}

Il registro delle linee riporta il calcolo che Zofia Krawiec esegue a ogni fine stagione, cioè quanta variabilità le colture di {{colonia}} abbiano perso.

| Coltura | Perdita di eterozigosi per giorno locale | In un anno locale |
|---|---|---|
| linee sperimentali | 5,8 % | oltre il 99 % |
| colture di laboratorio | 2,9×10⁻⁴ % | 2,4×10⁻² % |
| riciclo dell'aria | 1,0×10⁻⁶ % | 8,3×10⁻⁵ % |

La prima riga è il motivo per cui le linee sperimentali si esauriscono in una stagione, e la terza quello per cui la coltura di riciclo conserva la variabilità portata dalla fondazione.

| Coltura | Tempo per dimezzare l'eterozigosi |
|---|---|
| linee sperimentali | 12 giorni locali |
| colture di laboratorio | 2 900 anni locali |
| riciclo dell'aria | 8,3×10⁵ anni locali |

La terza riga eccede di molto l'età del pianeta come sede della colonia, quindi la coltura di riciclo è, a tutti gli effetti pratici, una popolazione in cui la deriva è assente.

Il registro annota che la colonia dipende dalla coltura di riciclo per l'aria, quindi il suo interesse pratico coincide con il caso meno interessante dal punto di vista della deriva, e che questa coincidenza è stata la ragione per cui il programma ha allestito linee piccole di proposito.

## Domande {#esercizi}

::: esercizio L'eterozigosi residua [base]
Con N = 50 e H₀ = 0,5, quale eterozigosi dopo 50 generazioni?
>>> soluzione
$H = 0{,}5 \times (1-1/100)^{50} = 0{,}5 \times 0{,}605 = 0{,}303$.
:::

::: esercizio L'equilibrio con la mutazione [medio]
Con N = 10⁹ e μ = 10⁻⁹, quale eterozigosi all'equilibrio?
>>> soluzione
$4N\mu = 4$, quindi $H = 4/5 = 0{,}80$.
:::

::: esercizio Il tempo di fissazione [avanzato]
Perché una mutazione nuova che si fissa impiega in media quattro volte la dimensione della popolazione?
>>> soluzione
Perché deve attraversare l'intero intervallo di frequenze partendo da una singola copia, e la deriva la sposta di una quantità proporzionale alla radice di uno su due volte la dimensione per generazione. Il percorso richiede quindi un numero di generazioni proporzionale alla dimensione, e il coefficiente quattro segue dal calcolo del tempo medio condizionato alla fissazione.
:::
