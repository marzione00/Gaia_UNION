---
id: m02
titolo: Catene ordinate e catene per condensazione
sottotitolo: I catalizzatori stereospecifici, la tatticità e il secondo modo di polimerizzare
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: catalizzatore Ziegler-Natta; tatticità; polimerizzazione per condensazione; equazione di Carothers; grado di polimerizzazione; monomero
fonti: G. Natta, Une nouvelle classe de polymères d’alpha-oléfines ayant une régularité de structure exceptionnelle, Journal of Polymer Science 16 (1955) 143-154; W. H. Carothers, Polymers and Polyfunctionality, Transactions of the Faraday Society 32 (1936) 39-49; G. Odian, Principles of Polymerization, 4ª edizione, Wiley, 2004, capitoli 2 e 8; R. J. Young, P. A. Lovell, Introduction to Polymers, 3ª edizione, CRC Press, 2011, capitoli 2 e 3; Libro della galassia, capitolo «Polimeri e materiali», sezioni «Catene ordinate: Ziegler e Natta», «La polimerizzazione per condensazione» e «Catene lunghe da reazioni quasi complete»
---

## Il problema del propene {#propene}

L'etene polimerizza bene con un iniziatore radicalico, e il propene no.

La ragione sta nell'asimmetria. L'unità ripetuta del polipropilene, $\mathrm{-CH_2{-}CH(CH_3){-}}$, porta un metile su uno dei due atomi, e ogni volta che un monomero si addiziona quel metile può finire da una parte o dall'altra della catena.

Con un iniziatore radicalico la scelta è casuale, e il risultato è una catena in cui i metili si alternano senza ordine. Un polimero di questo tipo si chiama **atattico**, e le sue catene irregolari restano amorfe, perché la cristallizzazione richiede regolarità; il materiale è un solido appiccicoso, privo di resistenza meccanica e senza alcun uso.

Per decenni il polipropilene fu considerato impossibile da produrre in forma utile.

## La tatticità {#tatticita}

La disposizione regolare o irregolare dei sostituenti lungo la catena si chiama **tatticità**, e ne esistono tre forme.

**Isotattico**: tutti i metili dalla stessa parte della catena. La catena si avvolge in un'elica regolare e cristallizza bene.

**Sindiotattico**: metili alternati in modo regolare, uno da una parte e uno dall'altra. Anche questa catena è regolare e cristallizza.

**Atattico**: metili disposti a caso. La catena non ha regolarità e non cristallizza.

Le proprietà dei tre sono molto diverse.

| Forma | Cristallinità (%) | T. fusione (°C) | Resistenza a trazione (MPa) |
|---|---|---|---|
| isotattico | 60-70 | 165 | 35 |
| sindiotattico | 30-40 | 135 | 25 |
| atattico | 0 | nessuna | meno di 1 |

Il registro delle catene riporta la nota di Aurora Benedetti: la differenza fra un materiale strutturale e un residuo appiccicoso sta nella disposizione di un metile, e nessuna analisi di composizione la rileva.

## I catalizzatori Ziegler-Natta {#ziegler}

La soluzione arrivò nel 1953 e 1954, da due laboratori che lavoravano a problemi diversi.

Karl Ziegler, a Mülheim, cercava un modo di produrre polietilene lineare a pressioni basse invece delle duemila atmosfere richieste dal processo radicalico, e scoprì che una combinazione di tetracloruro di titanio e trietilalluminio lo faceva a pressione ordinaria.

Giulio Natta, a Milano, applicò lo stesso sistema al propene e scoprì che produceva polipropilene isotattico, cioè il materiale che non si sapeva fare.

Il meccanismo è diverso da quello radicalico. Il monomero si coordina a un atomo di titanio sulla superficie del catalizzatore, che ne orienta l'inserimento nella catena: la geometria del sito catalitico decide da quale parte il metile finisca, e la decide sempre allo stesso modo.

Il risultato è una catena regolare, e il controllo sulla tatticità viene dal catalizzatore invece che dal caso.

Ziegler e Natta ricevettero insieme il premio Nobel per la chimica nel 1963, nove anni dopo la scoperta, che è un intervallo breve per quel premio.

## La polimerizzazione per condensazione {#condensazione}

Il secondo modo di costruire una catena usa monomeri con due gruppi funzionali ciascuno, che reagiscono fra loro eliminando una molecola piccola.

L'esempio è il nylon 6,6, ottenuto da un diacido e una diammina:

$$\mathrm{HOOC{-}(CH_2)_4{-}COOH} + \mathrm{H_2N{-}(CH_2)_6{-}NH_2} \rightarrow {-}\mathrm{[CO{-}(CH_2)_4{-}CO{-}NH{-}(CH_2)_6{-}NH]}{-} + \mathrm{H_2O}$$

Ogni legame formato elimina una molecola d'acqua, e la reazione è la stessa che forma un'ammide fra un acido e un'ammina semplici.

La differenza rispetto all'addizione è profonda, e riguarda il modo in cui le catene crescono.

Nell'addizione, le catene crescono una per volta fino alla lunghezza finale, e in ogni istante coesistono monomero e polimero completo.

Nella condensazione, tutte le molecole crescono insieme: due monomeri formano un dimero, due dimeri un tetramero, e la lunghezza media cresce progressivamente. Il polimero di grado elevato compare soltanto alla fine.

## L'equazione di Carothers {#carothers}

La conseguenza quantitativa della crescita graduale è una relazione che Wallace Carothers stabilì nel 1936 e che governa tutta la chimica delle policondensazioni.

Sia $p$ la frazione di gruppi funzionali che hanno reagito, cioè il grado di conversione. Il grado di polimerizzazione medio vale

$$\bar{X}_n = \frac{1}{1-p} .$$

La relazione si ricava contando: se si parte da $N_0$ molecole e ne restano $N$, ciascuna reazione ne elimina una, quindi $N = N_0(1-p)$ e il grado medio è $N_0/N$.

La tabella mostra che cosa significa.

| Conversione $p$ | Grado di polimerizzazione |
|---|---|
| 0,50 | 2 |
| 0,90 | 10 |
| 0,99 | 100 |
| 0,995 | 200 |
| 0,999 | 1 000 |
| 0,9995 | 2 000 |

Il risultato è severo. Per ottenere catene di duecento unità, una lunghezza comune per nylon e poliesteri, serve una conversione del 99,5 per cento, e per mille unità del 99,9: un gruppo funzionale in più su mille che resta senza reagire basta a dimezzare la lunghezza.

::: figura libro-carothers
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[215,""],"sx":5200,"sy":0.18,"xt":[[0.02,"0,92"],[0.04,"0,94"],[0.06,"0,96"],[0.08,"0,98"],[0.1,"1,00"]],"yt":[[200,"200"],[400,"400"],[600,"600"],[800,"800"],[1000,"1000"]]},{"t":"text","p":[40,28],"s":"grado di polimerizzazione medio","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"frazione di gruppi reagiti, p","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5200,"sy":0.18,"pts":[[0.0,10.0],[0.0002,10.0200401],[0.0004,10.0401606],[0.0006,10.0603622],[0.0008,10.0806452],[0.001,10.1010101],[0.0012,10.1214575],[0.0014,10.1419878],[0.0016,10.1626016],[0.0018,10.1832994],[0.002,10.2040816],[0.0022,10.2249489],[0.0024,10.2459016],[0.0026,10.2669405],[0.0028,10.2880658],[0.003,10.3092784],[0.0032,10.3305785],[0.0034,10.3519669],[0.0036,10.373444],[0.0038,10.3950104],[0.004,10.4166667],[0.0042,10.4384134],[0.0044,10.460251],[0.0046,10.4821803],[0.0048,10.5042017],[0.005,10.5263158],[0.0052,10.5485232],[0.0054,10.5708245],[0.0056,10.5932203],[0.0058,10.6157113],[0.006,10.6382979],[0.0062,10.6609808],[0.0064,10.6837607],[0.0066,10.7066381],[0.0068,10.7296137],[0.007,10.7526882],[0.0072,10.7758621],[0.0074,10.7991361],[0.0076,10.8225108],[0.0078,10.845987],[0.008,10.8695652],[0.0082,10.8932462],[0.0084,10.9170306],[0.0086,10.940919],[0.0088,10.9649123],[0.009,10.989011],[0.0092,11.0132159],[0.0094,11.0375276],[0.0096,11.0619469],[0.0098,11.0864745],[0.01,11.1111111],[0.0102,11.1358575],[0.0104,11.1607143],[0.0106,11.1856823],[0.0108,11.2107623],[0.011,11.2359551],[0.0112,11.2612613],[0.0114,11.2866817],[0.0116,11.3122172],[0.0118,11.3378685],[0.012,11.3636364],[0.0122,11.3895216],[0.0124,11.4155251],[0.0126,11.4416476],[0.0128,11.4678899],[0.013,11.4942529],[0.0132,11.5207373],[0.0134,11.5473441],[0.0136,11.5740741],[0.0138,11.6009281],[0.014,11.627907],[0.0142,11.6550117],[0.0144,11.682243],[0.0146,11.7096019],[0.0148,11.7370892],[0.015,11.7647059],[0.0152,11.7924528],[0.0154,11.820331],[0.0156,11.8483412],[0.0158,11.8764846],[0.016,11.9047619],[0.0162,11.9331742],[0.0164,11.9617225],[0.0166,11.9904077],[0.0168,12.0192308],[0.017,12.0481928],[0.0172,12.0772947],[0.0174,12.1065375],[0.0176,12.1359223],[0.0178,12.1654501],[0.018,12.195122],[0.0182,12.2249389],[0.0184,12.254902],[0.0186,12.2850123],[0.0188,12.3152709],[0.019,12.345679],[0.0192,12.3762376],[0.0194,12.4069479],[0.0196,12.4378109],[0.0198,12.4688279],[0.02,12.5],[0.0202,12.5313283],[0.0204,12.5628141],[0.0206,12.5944584],[0.0208,12.6262626],[0.021,12.6582278],[0.0212,12.6903553],[0.0214,12.7226463],[0.0216,12.755102],[0.0218,12.7877238],[0.022,12.8205128],[0.0222,12.8534704],[0.0224,12.8865979],[0.0226,12.9198966],[0.0228,12.9533679],[0.023,12.987013],[0.0232,13.0208333],[0.0234,13.0548303],[0.0236,13.0890052],[0.0238,13.1233596],[0.024,13.1578947],[0.0242,13.1926121],[0.0244,13.2275132],[0.0246,13.2625995],[0.0248,13.2978723],[0.025,13.3333333],[0.0252,13.368984],[0.0254,13.4048257],[0.0256,13.4408602],[0.0258,13.4770889],[0.026,13.5135135],[0.0262,13.5501355],[0.0264,13.5869565],[0.0266,13.6239782],[0.0268,13.6612022],[0.027,13.6986301],[0.0272,13.7362637],[0.0274,13.7741047],[0.0276,13.8121547],[0.0278,13.8504155],[0.028,13.8888889],[0.0282,13.9275766],[0.0284,13.9664804],[0.0286,14.0056022],[0.0288,14.0449438],[0.029,14.084507],[0.0292,14.1242938],[0.0294,14.1643059],[0.0296,14.2045455],[0.0298,14.2450142],[0.03,14.2857143],[0.0302,14.3266476],[0.0304,14.3678161],[0.0306,14.4092219],[0.0308,14.4508671],[0.031,14.4927536],[0.0312,14.5348837],[0.0314,14.5772595],[0.0316,14.619883],[0.0318,14.6627566],[0.032,14.7058824],[0.0322,14.7492625],[0.0324,14.7928994],[0.0326,14.8367953],[0.0328,14.8809524],[0.033,14.9253731],[0.0332,14.9700599],[0.0334,15.015015],[0.0336,15.060241],[0.0338,15.1057402],[0.034,15.1515152],[0.0342,15.1975684],[0.0344,15.2439024],[0.0346,15.2905199],[0.0348,15.3374233],[0.035,15.3846154],[0.0352,15.4320988],[0.0354,15.4798762],[0.0356,15.5279503],[0.0358,15.576324],[0.036,15.625],[0.0362,15.6739812],[0.0364,15.7232704],[0.0366,15.7728707],[0.0368,15.8227848],[0.037,15.8730159],[0.0372,15.9235669],[0.0374,15.9744409],[0.0376,16.025641],[0.0378,16.0771704],[0.038,16.1290323],[0.0382,16.1812298],[0.0384,16.2337662],[0.0386,16.286645],[0.0388,16.3398693],[0.039,16.3934426],[0.0392,16.4473684],[0.0394,16.5016502],[0.0396,16.5562914],[0.0398,16.6112957],[0.04,16.6666667],[0.0402,16.722408],[0.0404,16.7785235],[0.0406,16.8350168],[0.0408,16.8918919],[0.041,16.9491525],[0.0412,17.0068027],[0.0414,17.0648464],[0.0416,17.1232877],[0.0418,17.1821306],[0.042,17.2413793],[0.0422,17.3010381],[0.0424,17.3611111],[0.0426,17.4216028],[0.0428,17.4825175],[0.043,17.5438596],[0.0432,17.6056338],[0.0434,17.6678445],[0.0436,17.7304965],[0.0438,17.7935943],[0.044,17.8571429],[0.0442,17.921147],[0.0444,17.9856115],[0.0446,18.0505415],[0.0448,18.115942],[0.045,18.1818182],[0.0452,18.2481752],[0.0454,18.3150183],[0.0456,18.3823529],[0.0458,18.4501845],[0.046,18.5185185],[0.0462,18.5873606],[0.0464,18.6567164],[0.0466,18.7265918],[0.0468,18.7969925],[0.047,18.8679245],[0.0472,18.9393939],[0.0474,19.0114068],[0.0476,19.0839695],[0.0478,19.1570881],[0.048,19.2307692],[0.0482,19.3050193],[0.0484,19.379845],[0.0486,19.4552529],[0.0488,19.53125],[0.049,19.6078431],[0.0492,19.6850394],[0.0494,19.7628458],[0.0496,19.8412698],[0.0498,19.9203187],[0.05,20.0],[0.0502,20.0803213],[0.0504,20.1612903],[0.0506,20.242915],[0.0508,20.3252033],[0.051,20.4081633],[0.0512,20.4918033],[0.0514,20.5761317],[0.0516,20.661157],[0.0518,20.746888],[0.052,20.8333333],[0.0522,20.9205021],[0.0524,21.0084034],[0.0526,21.0970464],[0.0528,21.1864407],[0.053,21.2765957],[0.0532,21.3675214],[0.0534,21.4592275],[0.0536,21.5517241],[0.0538,21.6450216],[0.054,21.7391304],[0.0542,21.8340611],[0.0544,21.9298246],[0.0546,22.0264317],[0.0548,22.1238938],[0.055,22.2222222],[0.0552,22.3214286],[0.0554,22.4215247],[0.0556,22.5225225],[0.0558,22.6244344],[0.056,22.7272727],[0.0562,22.8310502],[0.0564,22.9357798],[0.0566,23.0414747],[0.0568,23.1481481],[0.057,23.255814],[0.0572,23.364486],[0.0574,23.4741784],[0.0576,23.5849057],[0.0578,23.6966825],[0.058,23.8095238],[0.0582,23.923445],[0.0584,24.0384615],[0.0586,24.1545894],[0.0588,24.2718447],[0.059,24.3902439],[0.0592,24.5098039],[0.0594,24.6305419],[0.0596,24.7524752],[0.0598,24.8756219],[0.06,25.0],[0.0602,25.1256281],[0.0604,25.2525253],[0.0606,25.3807107],[0.0608,25.5102041],[0.061,25.6410256],[0.0612,25.7731959],[0.0614,25.9067358],[0.0616,26.0416667],[0.0618,26.1780105],[0.062,26.3157895],[0.0622,26.4550265],[0.0624,26.5957447],[0.0626,26.7379679],[0.0628,26.8817204],[0.063,27.027027],[0.0632,27.173913],[0.0634,27.3224044],[0.0636,27.4725275],[0.0638,27.6243094],[0.064,27.7777778],[0.0642,27.9329609],[0.0644,28.0898876],[0.0646,28.2485876],[0.0648,28.4090909],[0.065,28.5714286],[0.0652,28.7356322],[0.0654,28.9017341],[0.0656,29.0697674],[0.0658,29.2397661],[0.066,29.4117647],[0.0662,29.5857988],[0.0664,29.7619048],[0.0666,29.9401198],[0.0668,30.1204819],[0.067,30.3030303],[0.0672,30.4878049],[0.0674,30.6748466],[0.0676,30.8641975],[0.0678,31.0559006],[0.068,31.25],[0.0682,31.4465409],[0.0684,31.6455696],[0.0686,31.8471338],[0.0688,32.0512821],[0.069,32.2580645],[0.0692,32.4675325],[0.0694,32.6797386],[0.0696,32.8947368],[0.0698,33.1125828],[0.07,33.3333333],[0.0702,33.557047],[0.0704,33.7837838],[0.0706,34.0136054],[0.0708,34.2465753],[0.071,34.4827586],[0.0712,34.7222222],[0.0714,34.965035],[0.0716,35.2112676],[0.0718,35.4609929],[0.072,35.7142857],[0.0722,35.971223],[0.0724,36.2318841],[0.0726,36.4963504],[0.0728,36.7647059],[0.073,37.037037],[0.0732,37.3134328],[0.0734,37.593985],[0.0736,37.8787879],[0.0738,38.1679389],[0.074,38.4615385],[0.0742,38.7596899],[0.0744,39.0625],[0.0746,39.3700787],[0.0748,39.6825397],[0.075,40.0],[0.0752,40.3225806],[0.0754,40.6504065],[0.0756,40.9836066],[0.0758,41.322314],[0.076,41.6666667],[0.0762,42.0168067],[0.0764,42.3728814],[0.0766,42.7350427],[0.0768,43.1034483],[0.077,43.4782609],[0.0772,43.8596491],[0.0774,44.2477876],[0.0776,44.6428571],[0.0778,45.045045],[0.078,45.4545455],[0.0782,45.8715596],[0.0784,46.2962963],[0.0786,46.728972],[0.0788,47.1698113],[0.079,47.6190476],[0.0792,48.0769231],[0.0794,48.5436893],[0.0796,49.0196078],[0.0798,49.5049505],[0.08,50.0],[0.0802,50.5050505],[0.0804,51.0204082],[0.0806,51.5463918],[0.0808,52.0833333],[0.081,52.6315789],[0.0812,53.1914894],[0.0814,53.7634409],[0.0816,54.3478261],[0.0818,54.9450549],[0.082,55.5555556],[0.0822,56.1797753],[0.0824,56.8181818],[0.0826,57.4712644],[0.0828,58.1395349],[0.083,58.8235294],[0.0832,59.5238095],[0.0834,60.2409639],[0.0836,60.9756098],[0.0838,61.7283951],[0.084,62.5],[0.0842,63.2911392],[0.0844,64.1025641],[0.0846,64.9350649],[0.0848,65.7894737],[0.085,66.6666667],[0.0852,67.5675676],[0.0854,68.4931507],[0.0856,69.4444444],[0.0858,70.4225352],[0.086,71.4285714],[0.0862,72.4637681],[0.0864,73.5294118],[0.0866,74.6268657],[0.0868,75.7575758],[0.087,76.9230769],[0.0872,78.125],[0.0874,79.3650794],[0.0876,80.6451613],[0.0878,81.9672131],[0.088,83.3333333],[0.0882,84.7457627],[0.0884,86.2068966],[0.0886,87.7192982],[0.0888,89.2857143],[0.089,90.9090909],[0.0892,92.5925926],[0.0894,94.3396226],[0.0896,96.1538462],[0.0898,98.0392157],[0.09,100.0],[0.0902,102.0408163],[0.0904,104.1666667],[0.0906,106.3829787],[0.0908,108.6956522],[0.091,111.1111111],[0.0912,113.6363636],[0.0914,116.2790698],[0.0916,119.047619],[0.0918,121.9512195],[0.092,125.0],[0.0922,128.2051282],[0.0924,131.5789474],[0.0926,135.1351351],[0.0928,138.8888889],[0.093,142.8571429],[0.0932,147.0588235],[0.0934,151.5151515],[0.0936,156.25],[0.0938,161.2903226],[0.094,166.6666667],[0.0942,172.4137931],[0.0944,178.5714286],[0.0946,185.1851852],[0.0948,192.3076923],[0.095,200.0],[0.0952,208.3333333],[0.0954,217.3913043],[0.0956,227.2727273],[0.0958,238.0952381],[0.096,250.0],[0.0962,263.1578947],[0.0964,277.7777778],[0.0966,294.1176471],[0.0968,312.5],[0.097,333.3333333],[0.0972,357.1428571],[0.0974,384.6153846],[0.0976,416.6666667],[0.0978,454.5454545],[0.098,500.0],[0.0982,555.5555556],[0.0984,625.0],[0.0986,714.2857143],[0.0988,833.3333333],[0.099,1000.0]],"c":"force2","w":2.6},{"t":"circle","p":[340.0,246.4,4.5],"c":"force4"},{"t":"text","p":[332.0,238.4],"s":"p = 0,95: 20","c":"ax","size":11,"a":"end"},{"t":"circle","p":[548.0,232.0,4.5],"c":"force4"},{"t":"text","p":[540.0,224.0],"s":"p = 0,99: 100","c":"ax","size":11,"a":"end"},{"t":"circle","p":[574.0,214.0,4.5],"c":"force4"},{"t":"text","p":[566.0,206.0],"s":"p = 0,995: 200","c":"ax","size":11,"a":"end"}]}
---
Grado di polimerizzazione medio in funzione della frazione di gruppi funzionali che hanno reagito, secondo l'equazione di Carothers. Con il $95\%$ dei gruppi reagiti le catene contengono in media venti unità; servono il $99\%$ per arrivare a cento e il $99{,}9\%$ per arrivare a mille.
:::

## Che cosa la relazione impone {#impone}

Tre requisiti discendono dall'equazione di Carothers, e il registro delle catene li riporta come condizioni di progetto per ogni linea di policondensazione.

**La reazione deve essere pulita.** Qualunque reazione secondaria consuma gruppi funzionali senza allungare la catena, e il suo effetto sulla conversione è diretto. Una reazione secondaria all'uno per cento limita il grado di polimerizzazione a cento.

**La stechiometria deve essere esatta.** Un eccesso di uno dei due monomeri lascia le catene terminate dal gruppo in eccesso, e il grado massimo raggiungibile si riduce. Il modulo sull'errore quantifica il caso.

**Il sottoprodotto va rimosso.** La reazione è un equilibrio, e l'acqua prodotta lo sposta indietro. La rimozione dell'acqua, per distillazione sotto vuoto, è la condizione per raggiungere conversioni superiori al 99,5 per cento.

Il terzo punto collega questo pianeta a quello delle perturbazioni dell'equilibrio: la sottrazione continua del prodotto è la tecnica che porta una reazione oltre il suo limite di equilibrio, e qui è la condizione perché un polimero esista.

## Come il catalizzatore impone la tatticità {#impone-tatticita}

Resta da spiegare in che modo un solido possa decidere l'orientamento di ogni monomero che si aggiunge, e la spiegazione sta nella geometria del sito attivo.

Il sito è un atomo di titanio che si trova sulla superficie del cristallo di tricloruro, in una posizione in cui gli manca un legame rispetto alla coordinazione completa. Quella posizione vacante è il punto in cui il monomero si lega prima di inserirsi nella catena.

L'atomo di titanio è circondato dagli atomi di cloro del cristallo, che formano attorno alla posizione vacante una cavità di forma definita. Il propene, che ha un gruppo metile sporgente, entra nella cavità in un solo modo, perché l'altro orientamento porterebbe il metile a urtare contro un cloro.

L'inserimento avviene quindi sempre con la stessa geometria, e ogni unità aggiunta ripete l'orientamento della precedente. Il risultato è la catena isotattica.

Il registro delle catene riporta tre conseguenze verificabili di questo meccanismo, che il reparto ha controllato tutte.

La prima è che la stereoregolarità dipende dalla faccia del cristallo: le facce con cavità più aperte danno catene meno regolari, e la macinazione del catalizzatore, che espone facce diverse, cambia la tatticità del prodotto.

La seconda riguarda un monomero senza sostituenti sporgenti, come l'etene, che resta insensibile alla cavità. Con lo stesso catalizzatore si ottiene polietilene lineare, dove di tatticità non si può parlare.

La terza è che un monomero con un sostituente molto ingombrante si lega male o non si lega affatto, il che spiega perché il sistema polimerizzi bene propene e butene e male gli alcheni con una catena laterale ingombrante.

## I catalizzatori metallocenici {#metalloceni}

Dagli anni ottanta una seconda famiglia di catalizzatori ha affiancato quella di Ziegler e Natta, con un principio diverso.

Un metallocene è un composto di un metallo di transizione, zirconio o titanio, racchiuso fra due anelli organici che ne definiscono l'intorno geometrico. A differenza del solido di Ziegler, che ha siti attivi di tipi diversi sulle sue facce, un metallocene ha un solo tipo di sito, identico in tutte le molecole di catalizzatore.

La conseguenza principale è la distribuzione delle lunghezze. Un sito solo dà una distribuzione stretta, con indice di polidispersione attorno a due, mentre il sistema Ziegler, che ha siti con reattività diverse, ne dà una larga, fra quattro e otto.

| Caratteristica | Ziegler-Natta | Metallocene |
|---|---|---|
| tipi di sito attivo | molti | uno |
| indice di polidispersione | 4-8 | 2,0-2,5 |
| controllo della tatticità | buono | regolabile a piacere |
| inserimento di comonomeri | disuniforme | uniforme |
| costo | basso | elevato |

La seconda conseguenza riguarda il controllo della stereochimica. Cambiando la forma degli anelli che racchiudono il metallo si ottengono catalizzatori che producono a scelta polipropilene isotattico, sindiotattico o atattico, e persino catene in cui blocchi isotattici e atattici si alternano, con proprietà elastomeriche.

L'impianto di {{colonia}} usa il sistema Ziegler per la produzione ordinaria, per via del costo, e tiene una piccola linea metallocenica per i materiali che richiedono distribuzioni strette, come le membrane e i film di precisione.

## Il confronto fra i due meccanismi {#confronto-finale}

Vale la pena di affiancare addizione e condensazione su una stessa tabella, perché l'intero capitolo vi fa riferimento.

| Aspetto | Addizione | Condensazione |
|---|---|---|
| legame che si forma | apertura di un doppio legame | reazione fra gruppi funzionali |
| sottoprodotto | nessuno | acqua o alcol |
| chi può reagire | solo l'estremità attiva | qualunque coppia di molecole |
| massa molare a metà conversione | già elevata | ancora bassa |
| composizione a metà conversione | polimero e monomero | oligomeri di ogni lunghezza |
| conversione richiesta | qualunque | oltre il 99 % |
| leva per la lunghezza | iniziatore e trasferimento | stechiometria e rimozione del sottoprodotto |
| indice tipico | 2-10 | 2,0 |

La riga che Ingmar Falk indica come più istruttiva è la quinta. A metà conversione, una polimerizzazione per addizione contiene polimero finito e monomero intatto, mentre una per condensazione contiene una collezione di frammenti intermedi e quasi nessun polimero.

Chi osservasse i due recipienti a metà strada, senza sapere quale reazione vi avviene, potrebbe concludere che il secondo sta fallendo. Il registro delle catene annota che è successo.

## Domande {#esercizi}

::: esercizio Le tre tatticità [base]
Che cosa distingue un polipropilene isotattico da uno atattico, e perché solo il primo è utile?
>>> soluzione
Nell'isotattico tutti i metili stanno dalla stessa parte della catena, nell'atattico sono disposti a caso. Solo la catena regolare cristallizza, e senza cristallinità il materiale non ha resistenza meccanica.
:::

::: esercizio Il ruolo del catalizzatore [medio]
Come fa un catalizzatore Ziegler-Natta a controllare la tatticità?
>>> soluzione
Il monomero si coordina a un atomo di titanio sulla superficie, la cui geometria orienta l'inserimento nella catena sempre nello stesso modo. Il controllo viene dalla struttura del sito catalitico invece che dal caso.
:::

::: esercizio L'equazione di Carothers [medio]
Quale conversione serve per ottenere un grado di polimerizzazione di cinquecento?
>>> soluzione
$\bar{X}_n = 1/(1-p) = 500$ dà $p = 0{,}998$, cioè il 99,8 per cento di conversione.
:::

::: esercizio La differenza fra i due meccanismi [avanzato]
Perché in una polimerizzazione per addizione coesistono monomero e polimero completo, mentre in una per condensazione no?
>>> soluzione
Perché nell'addizione ogni catena raggiunge la lunghezza finale in frazioni di secondo, quindi in ogni istante ci sono catene finite e monomero intatto; nella condensazione tutte le molecole crescono insieme in modo graduale, e il grado elevato si raggiunge solo alla fine.
:::
