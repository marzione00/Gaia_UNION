---
id: m02
titolo: Ordered chains and condensation chains
sottotitolo: Stereospecific catalysts, tacticity and the second way of polymerising
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: Ziegler-Natta catalyst; tacticity; condensation polymerisation; Carothers equation; degree of polymerisation; monomer
fonti: G. Natta, Une nouvelle classe de polymères d’alpha-oléfines ayant une régularité de structure exceptionnelle, Journal of Polymer Science 16 (1955) 143-154; W. H. Carothers, Polymers and Polyfunctionality, Transactions of the Faraday Society 32 (1936) 39-49; G. Odian, Principles of Polymerization, 4th edition, Wiley, 2004, chapters 2 and 8; R. J. Young, P. A. Lovell, Introduction to Polymers, 3rd edition, CRC Press, 2011, chapters 2 and 3; Book of the galaxy, chapter “Polymers and materials”, sections “Ordered chains: Ziegler and Natta”, “Condensation polymerisation” and “Long chains from almost complete reactions”
---

## The problem of propene {#propene}

Ethene polymerises well with a radical initiator, and propene does not.

The reason lies in the asymmetry. The repeating unit of polypropylene, $\mathrm{-CH_2{-}CH(CH_3){-}}$, carries a methyl on one of its two atoms, and every time a monomer is added that methyl can end up on one side or the other of the chain.

With a non-selective catalyst the choice is random, and the result is a chain in which the methyls alternate without order. A polymer of this type is called **atactic**, and its irregular chains stay amorphous, because crystallisation requires regularity; the material is a sticky solid, without mechanical strength and with hardly any use.

For decades polypropylene was considered impossible to produce in a useful form.

## Tacticity {#tatticita}

The regular or irregular arrangement of the substituents along the chain is called **tacticity**, and there are three forms of it.

**Isotactic**: all the methyls on the same side of the chain. The chain winds into a regular helix and crystallises well.

**Syndiotactic**: methyls alternating in a regular way, one on one side and one on the other. This chain too is regular and crystallises.

**Atactic**: methyls arranged at random. The chain has no regularity and does not crystallise.

The properties of the three are very different.

| Form | Crystallinity (%) | Melting point (°C) | Tensile strength (MPa) |
|---|---|---|---|
| isotactic | 60-70 | 165 | 35 |
| syndiotactic | 30-40 | 135 | 25 |
| atactic | 0 | none | less than 1 |

The chain register gives Aurora Benedetti’s note: the difference between a structural material and a sticky residue lies in the arrangement of a methyl, and no analysis of the composition detects it.

## Ziegler-Natta catalysts {#ziegler}

The solution arrived in 1953 and 1954, from two laboratories that were working on different problems.

Karl Ziegler, in Mülheim, was looking for a way of producing linear polyethylene at low pressures instead of the two thousand atmospheres required by the radical process, and discovered that a combination of titanium tetrachloride and triethylaluminium did it at ordinary pressure.

Giulio Natta, in Milan, applied the same system to propene and discovered that it produced isotactic polypropylene, that is, the material that nobody knew how to make.

The mechanism is different from the radical one. The monomer coordinates to a titanium atom on the surface of the catalyst, which orients its insertion into the chain: the geometry of the catalytic site decides on which side the methyl ends up, and always decides it in the same way.

The result is a regular chain, and the control over tacticity comes from the catalyst instead of from chance.

Ziegler and Natta together received the Nobel Prize in Chemistry in 1963, nine years after the discovery, which is a short interval for that prize.

## Condensation polymerisation {#condensazione}

The second way of building a chain uses monomers with two functional groups each, which react with one another eliminating a small molecule.

The example is nylon 6,6, obtained from a diacid and a diamine:

$$\mathrm{HOOC{-}(CH_2)_4{-}COOH} + \mathrm{H_2N{-}(CH_2)_6{-}NH_2} \rightarrow {-}\mathrm{[CO{-}(CH_2)_4{-}CO{-}NH{-}(CH_2)_6{-}NH]}{-} + \mathrm{H_2O}$$

Every bond formed eliminates a molecule of water, and the reaction is the same one that forms an amide between a simple acid and a simple amine.

The difference from addition is a profound one, and concerns the way in which the chains grow.

In addition, the chains grow one at a time up to their final length, and at every instant monomer and complete polymer coexist.

In condensation, all the molecules grow together: two monomers form a dimer, two dimers a tetramer, and the average length grows progressively. Polymer of a high degree appears only at the end.

## The Carothers equation {#carothers}

The quantitative consequence of gradual growth is a relation that Wallace Carothers established in 1936 and that governs the whole chemistry of polycondensations.

Let $p$ be the fraction of functional groups that have reacted, that is, the degree of conversion. The average degree of polymerisation is

$$\bar{X}_n = \frac{1}{1-p} .$$

The relation is obtained by counting: if one starts from $N_0$ molecules and $N$ remain, each reaction eliminates one of them, so $N = N_0(1-p)$ and the average degree is $N_0/N$.

The table shows what this means.

| Conversion $p$ | Degree of polymerisation |
|---|---|
| 0.50 | 2 |
| 0.90 | 10 |
| 0.99 | 100 |
| 0.995 | 200 |
| 0.999 | 1 000 |
| 0.9995 | 2 000 |

The result is severe. To obtain chains of two hundred units, a common length for nylons and polyesters, a conversion of 99.5 per cent is needed, and for a thousand units 99.9: one more functional group in a thousand left unreacted is enough to halve the length.

::: figura libro-carothers
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[215,""],"sx":5200,"sy":0.18,"xt":[[0.02,"0.92"],[0.04,"0.94"],[0.06,"0.96"],[0.08,"0.98"],[0.1,"1.00"]],"yt":[[200,"200"],[400,"400"],[600,"600"],[800,"800"],[1000,"1000"]]},{"t":"text","p":[40,28],"s":"average degree of polymerisation","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"fraction of groups reacted, p","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5200,"sy":0.18,"pts":[[0,10],[0.0002,10.0200401],[0.0004,10.0401606],[0.0006,10.0603622],[0.0008,10.0806452],[0.001,10.1010101],[0.0012,10.1214575],[0.0014,10.1419878],[0.0016,10.1626016],[0.0018,10.1832994],[0.002,10.2040816],[0.0022,10.2249489],[0.0024,10.2459016],[0.0026,10.2669405],[0.0028,10.2880658],[0.003,10.3092784],[0.0032,10.3305785],[0.0034,10.3519669],[0.0036,10.373444],[0.0038,10.3950104],[0.004,10.4166667],[0.0042,10.4384134],[0.0044,10.460251],[0.0046,10.4821803],[0.0048,10.5042017],[0.005,10.5263158],[0.0052,10.5485232],[0.0054,10.5708245],[0.0056,10.5932203],[0.0058,10.6157113],[0.006,10.6382979],[0.0062,10.6609808],[0.0064,10.6837607],[0.0066,10.7066381],[0.0068,10.7296137],[0.007,10.7526882],[0.0072,10.7758621],[0.0074,10.7991361],[0.0076,10.8225108],[0.0078,10.845987],[0.008,10.8695652],[0.0082,10.8932462],[0.0084,10.9170306],[0.0086,10.940919],[0.0088,10.9649123],[0.009,10.989011],[0.0092,11.0132159],[0.0094,11.0375276],[0.0096,11.0619469],[0.0098,11.0864745],[0.01,11.1111111],[0.0102,11.1358575],[0.0104,11.1607143],[0.0106,11.1856823],[0.0108,11.2107623],[0.011,11.2359551],[0.0112,11.2612613],[0.0114,11.2866817],[0.0116,11.3122172],[0.0118,11.3378685],[0.012,11.3636364],[0.0122,11.3895216],[0.0124,11.4155251],[0.0126,11.4416476],[0.0128,11.4678899],[0.013,11.4942529],[0.0132,11.5207373],[0.0134,11.5473441],[0.0136,11.5740741],[0.0138,11.6009281],[0.014,11.627907],[0.0142,11.6550117],[0.0144,11.682243],[0.0146,11.7096019],[0.0148,11.7370892],[0.015,11.7647059],[0.0152,11.7924528],[0.0154,11.820331],[0.0156,11.8483412],[0.0158,11.8764846],[0.016,11.9047619],[0.0162,11.9331742],[0.0164,11.9617225],[0.0166,11.9904077],[0.0168,12.0192308],[0.017,12.0481928],[0.0172,12.0772947],[0.0174,12.1065375],[0.0176,12.1359223],[0.0178,12.1654501],[0.018,12.195122],[0.0182,12.2249389],[0.0184,12.254902],[0.0186,12.2850123],[0.0188,12.3152709],[0.019,12.345679],[0.0192,12.3762376],[0.0194,12.4069479],[0.0196,12.4378109],[0.0198,12.4688279],[0.02,12.5],[0.0202,12.5313283],[0.0204,12.5628141],[0.0206,12.5944584],[0.0208,12.6262626],[0.021,12.6582278],[0.0212,12.6903553],[0.0214,12.7226463],[0.0216,12.755102],[0.0218,12.7877238],[0.022,12.8205128],[0.0222,12.8534704],[0.0224,12.8865979],[0.0226,12.9198966],[0.0228,12.9533679],[0.023,12.987013],[0.0232,13.0208333],[0.0234,13.0548303],[0.0236,13.0890052],[0.0238,13.1233596],[0.024,13.1578947],[0.0242,13.1926121],[0.0244,13.2275132],[0.0246,13.2625995],[0.0248,13.2978723],[0.025,13.3333333],[0.0252,13.368984],[0.0254,13.4048257],[0.0256,13.4408602],[0.0258,13.4770889],[0.026,13.5135135],[0.0262,13.5501355],[0.0264,13.5869565],[0.0266,13.6239782],[0.0268,13.6612022],[0.027,13.6986301],[0.0272,13.7362637],[0.0274,13.7741047],[0.0276,13.8121547],[0.0278,13.8504155],[0.028,13.8888889],[0.0282,13.9275766],[0.0284,13.9664804],[0.0286,14.0056022],[0.0288,14.0449438],[0.029,14.084507],[0.0292,14.1242938],[0.0294,14.1643059],[0.0296,14.2045455],[0.0298,14.2450142],[0.03,14.2857143],[0.0302,14.3266476],[0.0304,14.3678161],[0.0306,14.4092219],[0.0308,14.4508671],[0.031,14.4927536],[0.0312,14.5348837],[0.0314,14.5772595],[0.0316,14.619883],[0.0318,14.6627566],[0.032,14.7058824],[0.0322,14.7492625],[0.0324,14.7928994],[0.0326,14.8367953],[0.0328,14.8809524],[0.033,14.9253731],[0.0332,14.9700599],[0.0334,15.015015],[0.0336,15.060241],[0.0338,15.1057402],[0.034,15.1515152],[0.0342,15.1975684],[0.0344,15.2439024],[0.0346,15.2905199],[0.0348,15.3374233],[0.035,15.3846154],[0.0352,15.4320988],[0.0354,15.4798762],[0.0356,15.5279503],[0.0358,15.576324],[0.036,15.625],[0.0362,15.6739812],[0.0364,15.7232704],[0.0366,15.7728707],[0.0368,15.8227848],[0.037,15.8730159],[0.0372,15.9235669],[0.0374,15.9744409],[0.0376,16.025641],[0.0378,16.0771704],[0.038,16.1290323],[0.0382,16.1812298],[0.0384,16.2337662],[0.0386,16.286645],[0.0388,16.3398693],[0.039,16.3934426],[0.0392,16.4473684],[0.0394,16.5016502],[0.0396,16.5562914],[0.0398,16.6112957],[0.04,16.6666667],[0.0402,16.722408],[0.0404,16.7785235],[0.0406,16.8350168],[0.0408,16.8918919],[0.041,16.9491525],[0.0412,17.0068027],[0.0414,17.0648464],[0.0416,17.1232877],[0.0418,17.1821306],[0.042,17.2413793],[0.0422,17.3010381],[0.0424,17.3611111],[0.0426,17.4216028],[0.0428,17.4825175],[0.043,17.5438596],[0.0432,17.6056338],[0.0434,17.6678445],[0.0436,17.7304965],[0.0438,17.7935943],[0.044,17.8571429],[0.0442,17.921147],[0.0444,17.9856115],[0.0446,18.0505415],[0.0448,18.115942],[0.045,18.1818182],[0.0452,18.2481752],[0.0454,18.3150183],[0.0456,18.3823529],[0.0458,18.4501845],[0.046,18.5185185],[0.0462,18.5873606],[0.0464,18.6567164],[0.0466,18.7265918],[0.0468,18.7969925],[0.047,18.8679245],[0.0472,18.9393939],[0.0474,19.0114068],[0.0476,19.0839695],[0.0478,19.1570881],[0.048,19.2307692],[0.0482,19.3050193],[0.0484,19.379845],[0.0486,19.4552529],[0.0488,19.53125],[0.049,19.6078431],[0.0492,19.6850394],[0.0494,19.7628458],[0.0496,19.8412698],[0.0498,19.9203187],[0.05,20],[0.0502,20.0803213],[0.0504,20.1612903],[0.0506,20.242915],[0.0508,20.3252033],[0.051,20.4081633],[0.0512,20.4918033],[0.0514,20.5761317],[0.0516,20.661157],[0.0518,20.746888],[0.052,20.8333333],[0.0522,20.9205021],[0.0524,21.0084034],[0.0526,21.0970464],[0.0528,21.1864407],[0.053,21.2765957],[0.0532,21.3675214],[0.0534,21.4592275],[0.0536,21.5517241],[0.0538,21.6450216],[0.054,21.7391304],[0.0542,21.8340611],[0.0544,21.9298246],[0.0546,22.0264317],[0.0548,22.1238938],[0.055,22.2222222],[0.0552,22.3214286],[0.0554,22.4215247],[0.0556,22.5225225],[0.0558,22.6244344],[0.056,22.7272727],[0.0562,22.8310502],[0.0564,22.9357798],[0.0566,23.0414747],[0.0568,23.1481481],[0.057,23.255814],[0.0572,23.364486],[0.0574,23.4741784],[0.0576,23.5849057],[0.0578,23.6966825],[0.058,23.8095238],[0.0582,23.923445],[0.0584,24.0384615],[0.0586,24.1545894],[0.0588,24.2718447],[0.059,24.3902439],[0.0592,24.5098039],[0.0594,24.6305419],[0.0596,24.7524752],[0.0598,24.8756219],[0.06,25],[0.0602,25.1256281],[0.0604,25.2525253],[0.0606,25.3807107],[0.0608,25.5102041],[0.061,25.6410256],[0.0612,25.7731959],[0.0614,25.9067358],[0.0616,26.0416667],[0.0618,26.1780105],[0.062,26.3157895],[0.0622,26.4550265],[0.0624,26.5957447],[0.0626,26.7379679],[0.0628,26.8817204],[0.063,27.027027],[0.0632,27.173913],[0.0634,27.3224044],[0.0636,27.4725275],[0.0638,27.6243094],[0.064,27.7777778],[0.0642,27.9329609],[0.0644,28.0898876],[0.0646,28.2485876],[0.0648,28.4090909],[0.065,28.5714286],[0.0652,28.7356322],[0.0654,28.9017341],[0.0656,29.0697674],[0.0658,29.2397661],[0.066,29.4117647],[0.0662,29.5857988],[0.0664,29.7619048],[0.0666,29.9401198],[0.0668,30.1204819],[0.067,30.3030303],[0.0672,30.4878049],[0.0674,30.6748466],[0.0676,30.8641975],[0.0678,31.0559006],[0.068,31.25],[0.0682,31.4465409],[0.0684,31.6455696],[0.0686,31.8471338],[0.0688,32.0512821],[0.069,32.2580645],[0.0692,32.4675325],[0.0694,32.6797386],[0.0696,32.8947368],[0.0698,33.1125828],[0.07,33.3333333],[0.0702,33.557047],[0.0704,33.7837838],[0.0706,34.0136054],[0.0708,34.2465753],[0.071,34.4827586],[0.0712,34.7222222],[0.0714,34.965035],[0.0716,35.2112676],[0.0718,35.4609929],[0.072,35.7142857],[0.0722,35.971223],[0.0724,36.2318841],[0.0726,36.4963504],[0.0728,36.7647059],[0.073,37.037037],[0.0732,37.3134328],[0.0734,37.593985],[0.0736,37.8787879],[0.0738,38.1679389],[0.074,38.4615385],[0.0742,38.7596899],[0.0744,39.0625],[0.0746,39.3700787],[0.0748,39.6825397],[0.075,40],[0.0752,40.3225806],[0.0754,40.6504065],[0.0756,40.9836066],[0.0758,41.322314],[0.076,41.6666667],[0.0762,42.0168067],[0.0764,42.3728814],[0.0766,42.7350427],[0.0768,43.1034483],[0.077,43.4782609],[0.0772,43.8596491],[0.0774,44.2477876],[0.0776,44.6428571],[0.0778,45.045045],[0.078,45.4545455],[0.0782,45.8715596],[0.0784,46.2962963],[0.0786,46.728972],[0.0788,47.1698113],[0.079,47.6190476],[0.0792,48.0769231],[0.0794,48.5436893],[0.0796,49.0196078],[0.0798,49.5049505],[0.08,50],[0.0802,50.5050505],[0.0804,51.0204082],[0.0806,51.5463918],[0.0808,52.0833333],[0.081,52.6315789],[0.0812,53.1914894],[0.0814,53.7634409],[0.0816,54.3478261],[0.0818,54.9450549],[0.082,55.5555556],[0.0822,56.1797753],[0.0824,56.8181818],[0.0826,57.4712644],[0.0828,58.1395349],[0.083,58.8235294],[0.0832,59.5238095],[0.0834,60.2409639],[0.0836,60.9756098],[0.0838,61.7283951],[0.084,62.5],[0.0842,63.2911392],[0.0844,64.1025641],[0.0846,64.9350649],[0.0848,65.7894737],[0.085,66.6666667],[0.0852,67.5675676],[0.0854,68.4931507],[0.0856,69.4444444],[0.0858,70.4225352],[0.086,71.4285714],[0.0862,72.4637681],[0.0864,73.5294118],[0.0866,74.6268657],[0.0868,75.7575758],[0.087,76.9230769],[0.0872,78.125],[0.0874,79.3650794],[0.0876,80.6451613],[0.0878,81.9672131],[0.088,83.3333333],[0.0882,84.7457627],[0.0884,86.2068966],[0.0886,87.7192982],[0.0888,89.2857143],[0.089,90.9090909],[0.0892,92.5925926],[0.0894,94.3396226],[0.0896,96.1538462],[0.0898,98.0392157],[0.09,100],[0.0902,102.0408163],[0.0904,104.1666667],[0.0906,106.3829787],[0.0908,108.6956522],[0.091,111.1111111],[0.0912,113.6363636],[0.0914,116.2790698],[0.0916,119.047619],[0.0918,121.9512195],[0.092,125],[0.0922,128.2051282],[0.0924,131.5789474],[0.0926,135.1351351],[0.0928,138.8888889],[0.093,142.8571429],[0.0932,147.0588235],[0.0934,151.5151515],[0.0936,156.25],[0.0938,161.2903226],[0.094,166.6666667],[0.0942,172.4137931],[0.0944,178.5714286],[0.0946,185.1851852],[0.0948,192.3076923],[0.095,200],[0.0952,208.3333333],[0.0954,217.3913043],[0.0956,227.2727273],[0.0958,238.0952381],[0.096,250],[0.0962,263.1578947],[0.0964,277.7777778],[0.0966,294.1176471],[0.0968,312.5],[0.097,333.3333333],[0.0972,357.1428571],[0.0974,384.6153846],[0.0976,416.6666667],[0.0978,454.5454545],[0.098,500],[0.0982,555.5555556],[0.0984,625],[0.0986,714.2857143],[0.0988,833.3333333],[0.099,1000]],"c":"force2","w":2.6},{"t":"circle","p":[340,246.4,4.5],"c":"force4"},{"t":"text","p":[332,238.4],"s":"p = 0.95: 20","c":"ax","size":11,"a":"end"},{"t":"circle","p":[548,232,4.5],"c":"force4"},{"t":"text","p":[540,224],"s":"p = 0.99: 100","c":"ax","size":11,"a":"end"},{"t":"circle","p":[574,214,4.5],"c":"force4"},{"t":"text","p":[566,206],"s":"p = 0.995: 200","c":"ax","size":11,"a":"end"}]}
---
Average degree of polymerisation as a function of the fraction of functional groups that have reacted, according to the Carothers equation. With $95\%$ of the groups reacted the chains contain on average twenty units; $99\%$ is needed to reach a hundred and $99.9\%$ to reach a thousand.
:::

## What the relation imposes {#impone}

Three requirements follow from the Carothers equation, and the chain register gives them as design conditions for every polycondensation line.

**The reaction must be clean.** Any side reaction consumes functional groups without lengthening the chain, and its effect on the conversion is direct. A side reaction of one per cent limits the degree of polymerisation to a hundred.

**The stoichiometry must be exact.** An excess of one of the two monomers leaves the chains ending in the group in excess, and the maximum degree attainable is reduced. The module on the mistake quantifies the case.

**The by-product has to be removed.** The reaction is an equilibrium, and the water produced shifts it back. Removing the water, by distillation under vacuum, is the condition for reaching conversions above 99.5 per cent.

The third point links this planet to that of the disturbances of equilibrium: the continuous removal of the product is the technique that takes a reaction beyond its equilibrium limit, and here it is the condition for a polymer to exist.

## How the catalyst imposes tacticity {#impone-tatticita}

It remains to be explained how a solid can decide the orientation of every monomer that is added, and the explanation lies in the geometry of the active site.

The site is a titanium atom on the surface of the trichloride crystal, in a position in which it lacks one bond with respect to complete coordination. That vacant position is the point where the monomer bonds before being inserted into the chain.

The titanium atom is surrounded by the chlorine atoms of the crystal, which form around the vacant position a cavity of definite shape. Propene, which has a protruding methyl group, enters the cavity in one way only, because the other orientation would make the methyl collide with a chlorine.

The insertion therefore always happens with the same geometry, and every unit added repeats the orientation of the previous one. The result is the isotactic chain.

The chain register gives three verifiable consequences of this mechanism, all of which the department has checked.

The first is that the stereoregularity depends on the face of the crystal: faces with more open cavities give less regular chains, and grinding the catalyst, which exposes different faces, changes the tacticity of the product.

The second concerns a monomer without protruding substituents, such as ethene, which stays insensitive to the cavity. With the same catalyst one obtains linear polyethylene, where one cannot speak of tacticity.

The third is that a monomer with a very bulky substituent bonds badly or does not bond at all, which explains why the system polymerises propene and butene well and alkenes with a bulky side chain badly.

## Metallocene catalysts {#metalloceni}

Since the nineteen-eighties a second family of catalysts has stood beside that of Ziegler and Natta, with a different principle.

A metallocene is a compound of a transition metal, zirconium or titanium, enclosed between two organic rings that define its geometric surroundings. Unlike Ziegler’s solid, which has active sites of different types on its faces, a metallocene has a single type of site, identical in all the molecules of catalyst.

The main consequence is the distribution of the lengths. A single site gives a narrow distribution, with a polydispersity index of around two, while the Ziegler system, which has sites with different reactivities, gives a wide one, between four and eight.

| Characteristic | Ziegler-Natta | Metallocene |
|---|---|---|
| types of active site | many | one |
| polydispersity index | 4-8 | 2.0-2.5 |
| control of tacticity | good | adjustable at will |
| insertion of comonomers | non-uniform | uniform |
| cost | low | high |

The second consequence concerns the control of the stereochemistry. By changing the shape of the rings that enclose the metal one obtains catalysts that produce, as required, isotactic, syndiotactic or atactic polypropylene, and even chains in which isotactic and atactic blocks alternate, with elastomeric properties.

The plant of {{colonia}} uses the Ziegler system for ordinary production, because of the cost, and keeps a small metallocene line for the materials that require narrow distributions, such as membranes and precision films.

## The comparison between the two mechanisms {#confronto-finale}

It is worth placing addition and condensation side by side in one table, because the whole chapter refers to it.

| Aspect | Addition | Condensation |
|---|---|---|
| bond that is formed | opening of a double bond | reaction between functional groups |
| by-product | none | water or alcohol |
| what can react | only the active end | any pair of molecules |
| molar mass at half conversion | already high | still low |
| composition at half conversion | polymer and monomer | oligomers of every length |
| conversion required | any | over 99 % |
| lever for the length | initiator and transfer | stoichiometry and removal of the by-product |
| typical index | 2-10 | 2.0 |

The row that Ingmar Falk indicates as the most instructive is the fifth. At half conversion, an addition polymerisation contains finished polymer and intact monomer, while a condensation one contains a collection of intermediate fragments and almost no polymer.

Anyone observing the two vessels halfway, without knowing which reaction happens in them, might conclude that the second is failing. The chain register notes that this has happened.

## Questions {#esercizi}

::: esercizio The three tacticities [base]
What distinguishes an isotactic polypropylene from an atactic one, and why is only the first useful as a structural material?
>>> soluzione
In the isotactic one all the methyls are on the same side of the chain, in the atactic one they are arranged at random. Only the regular chain crystallises, and without crystallinity the material has no mechanical strength.
:::

::: esercizio The role of the catalyst [medio]
How does a Ziegler-Natta catalyst control tacticity?
>>> soluzione
The monomer coordinates to a titanium atom on the surface, whose geometry orients the insertion into the chain always in the same way. The control comes from the structure of the catalytic site instead of from chance.
:::

::: esercizio The Carothers equation [medio]
What conversion is needed to obtain a degree of polymerisation of five hundred?
>>> soluzione
$\bar{X}_n = 1/(1-p) = 500$ gives $p = 0.998$, that is, a conversion of 99.8 per cent.
:::

::: esercizio The difference between the two mechanisms [avanzato]
Why do monomer and complete polymer coexist in an addition polymerisation, while in a condensation one they do not?
>>> soluzione
Because in addition every chain reaches its final length in fractions of a second, so at every instant there are finished chains and intact monomer; in condensation all the molecules grow together gradually, and a high degree is reached only at the end.
:::
