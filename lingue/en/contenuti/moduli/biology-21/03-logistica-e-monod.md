---
id: m03
titolo: Limited resources, carrying capacity and nutrients
sottotitolo: The logistic model and the Monod equation applied to the reactors
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: carrying capacity; logistic growth; inflection point; Monod equation; maximum growth rate; half-saturation constant; growth yield; oligotroph
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §46.2; J. Monod, The growth of bacterial cultures, Annual Review of Microbiology, 1949; Book of the galaxy, chapter “Growth of microbial populations”, section “Limited resources”
c-gr: g/9.81
---

The second base of the plateau houses the experimental reactors of fixed volume, where the programme measures carrying capacity and yield for every waste water treated.

## The logistic model {#logistico}

| Element | Expression |
|---|---|
| differential equation | $\mathrm dN/\mathrm dt=rN(1-N/K)$ |
| solution | $N(t)=K/[1+(K/N_0-1)e^{-rt}]$ |
| factor of limitation | $1-N/K$, fraction of capacity available |
| time of the inflection | $t^*=\ln(K/N_0-1)/r$ |

The third row describes the mechanism of the model: when the population is small the factor is worth almost one and the growth is exponential, and when it approaches the carrying capacity it tends to zero.

| Quantity in the experimental reactor | Value |
|---|---|
| carrying capacity | 1.0×10⁹ cells per millilitre |
| initial population | 1.0×10⁴ |
| intrinsic rate | 0.35 per hour |
| time of the inflection | 32.9 hours |
| population at the inflection | 5.0×10⁸ |
| maximum speed of growth | 8.75×10⁷ cells per millilitre per hour |

The fourth row and the fifth describe the same instant, because the inflection always falls at half of the carrying capacity, whatever the rate and the initial population are.

| Time | Population calculated |
|---|---|
| 10 hours | 3.31×10⁵ |
| 20 | 1.09×10⁷ |
| 30 | 2.66×10⁸ |
| 40 | 9.23×10⁸ |

The four rows show the S shape: the first two almost exponential, the third in full curvature, the fourth close to the carrying capacity.

::: figura libro-logistica
{"w":740,"h":285,"items":[{"t":"axes","o":[70,250],"x":[640,"time"],"y":[225,"population N"],"sx":18,"sy":2.1,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"],[30,"30"]],"yt":[[0,"0"],[25,"25"],[50,"50"],[75,"75"],[100,"100"]]},{"t":"line","p":[70,40,610,40],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[610,32],"s":"carrying capacity K = 100","c":"muted","size":10,"a":"end"},{"t":"plot","o":[70,250],"sx":18,"sy":2.1,"pts":[[0,10],[0.2,10.1814455],[0.4,10.3658041],[0.6,10.5531087],[0.8,10.7433921],[1,10.936687],[1.2,11.1330259],[1.4,11.3324411],[1.6,11.5349645],[1.8,11.7406281],[2,11.9494632],[2.2,12.1615011],[2.4,12.3767726],[2.6,12.5953083],[2.8,12.8171382],[3,13.042292],[3.2,13.270799],[3.4,13.5026878],[3.6,13.7379868],[3.8,13.9767235],[4,14.2189251],[4.2,14.4646181],[4.4,14.7138283],[4.6,14.9665808],[4.8,15.2229001],[5,15.4828099],[5.2,15.746333],[5.4,16.0134916],[5.6,16.2843069],[5.8,16.5587991],[6,16.8369876],[6.2,17.1188909],[6.4,17.4045263],[6.6,17.6939102],[6.8,17.9870578],[7,18.2839833],[7.2,18.5846997],[7.4,18.8892186],[7.6,19.1975507],[7.8,19.5097051],[8,19.8256899],[8.2,20.1455115],[8.4,20.4691751],[8.6,20.7966846],[8.8,21.1280422],[9,21.4632487],[9.2,21.8023032],[9.4,22.1452036],[9.6,22.4919458],[9.8,22.8425242],[10,23.1969317],[10.2,23.5551592],[10.4,23.917196],[10.6,24.2830296],[10.8,24.6526459],[11,25.0260286],[11.2,25.4031599],[11.4,25.7840199],[11.6,26.1685868],[11.8,26.5568372],[12,26.9487452],[12.2,27.3442835],[12.4,27.7434225],[12.6,28.1461306],[12.8,28.5523743],[13,28.9621181],[13.2,29.3753245],[13.4,29.7919537],[13.6,30.2119642],[13.8,30.6353122],[14,31.0619522],[14.2,31.4918361],[14.4,31.9249144],[14.6,32.361135],[14.8,32.8004442],[15,33.2427862],[15.2,33.6881029],[15.4,34.1363347],[15.6,34.5874197],[15.8,35.0412941],[16,35.4978923],[16.2,35.9571468],[16.4,36.4189882],[16.6,36.8833452],[16.8,37.3501449],[17,37.8193125],[17.2,38.2907715],[17.4,38.7644437],[17.6,39.2402495],[17.8,39.7181075],[18,40.1979347],[18.2,40.6796469],[18.4,41.1631583],[18.6,41.6483818],[18.8,42.1352288],[19,42.6236098],[19.2,43.1134339],[19.4,43.6046091],[19.6,44.0970423],[19.8,44.5906396],[20,45.085306],[20.2,45.5809459],[20.4,46.0774625],[20.6,46.5747588],[20.8,47.0727369],[21,47.5712984],[21.2,48.0703445],[21.4,48.5697758],[21.6,49.069493],[21.8,49.5693962],[22,50.0693855],[22.2,50.569361],[22.4,51.0692225],[22.6,51.5688704],[22.8,52.0682048],[23,52.5671263],[23.2,53.0655358],[23.4,53.5633345],[23.6,54.0604242],[23.8,54.5567072],[24,55.0520865],[24.2,55.5464658],[24.4,56.0397495],[24.6,56.5318429],[24.8,57.0226524],[25,57.5120851],[25.2,58.0000495],[25.4,58.4864548],[25.6,58.9712119],[25.8,59.4542326],[26,59.9354302],[26.2,60.4147193],[26.4,60.8920159],[26.6,61.3672377],[26.8,61.8403036],[27,62.3111344],[27.2,62.7796524],[27.4,63.2457815],[27.6,63.7094476],[27.8,64.1705781],[28,64.6291022],[28.2,65.0849512],[28.4,65.5380579],[28.6,65.9883573],[28.8,66.4357861],[29,66.8802832],[29.2,67.3217891],[29.4,67.7602466],[29.6,68.1956005],[29.8,68.6277973],[30,69.0567858]],"c":"force","w":2.6},{"t":"plot","o":[70,250],"sx":18,"sy":2.1,"pts":[[0,10],[0.2,10.5531087],[0.4,11.1330259],[0.6,11.7406281],[0.8,12.3767726],[1,13.042292],[1.2,13.7379868],[1.4,14.4646181],[1.6,15.2229001],[1.8,16.0134916],[2,16.8369876],[2.2,17.6939102],[2.4,18.5846997],[2.6,19.5097051],[2.8,20.4691751],[3,21.4632487],[3.2,22.4919458],[3.4,23.5551592],[3.6,24.6526459],[3.8,25.7840199],[4,26.9487452],[4.2,28.1461306],[4.4,29.3753245],[4.6,30.6353122],[4.8,31.9249144],[5,33.2427862],[5.2,34.5874197],[5.4,35.9571468],[5.6,37.3501449],[5.8,38.7644437],[6,40.1979347],[6.2,41.6483818],[6.4,43.1134339],[6.6,44.5906396],[6.8,46.0774625],[7,47.5712984],[7.2,49.069493],[7.4,50.569361],[7.6,52.0682048],[7.8,53.5633345],[8,55.0520865],[8.2,56.5318429],[8.4,58.0000495],[8.6,59.4542326],[8.8,60.8920159],[9,62.3111344],[9.2,63.7094476],[9.4,65.0849512],[9.6,66.4357861],[9.8,67.7602466],[10,69.0567858],[10.2,70.3240193],[10.4,71.560728],[10.6,72.7658574],[10.8,73.9385171],[11,75.0779775],[11.2,76.1836658],[11.4,77.2551603],[11.6,78.2921844],[11.8,79.2945988],[12,80.2623937],[12.2,81.1956801],[12.4,82.0946812],[12.6,82.9597226],[12.8,83.7912236],[13,84.5896874],[13.2,85.3556922],[13.4,86.0898823],[13.6,86.7929592],[13.8,87.4656736],[14,88.1088172],[14.2,88.7232153],[14.4,89.3097201],[14.6,89.8692039],[14.8,90.4025533],[15,90.9106638],[15.2,91.3944344],[15.4,91.8547637],[15.6,92.2925457],[15.8,92.7086659],[16,93.1039988],[16.2,93.4794044],[16.4,93.8357268],[16.6,94.1737912],[16.8,94.4944031],[17,94.7983466],[17.2,95.0863829],[17.4,95.3592503],[17.6,95.617663],[17.8,95.8623108],[18,96.0938588],[18.2,96.3129476],[18.4,96.520193],[18.6,96.7161866],[18.8,96.9014956],[19,97.0766635],[19.2,97.2422105],[19.4,97.3986338],[19.6,97.5464086],[19.8,97.6859882],[20,97.8178051],[20.2,97.9422713],[20.4,98.059779],[20.6,98.1707018],[20.8,98.2753946],[21,98.374195],[21.2,98.4674234],[21.4,98.5553844],[21.6,98.6383668],[21.8,98.7166445],[22,98.7904773],[22.2,98.8601115],[22.4,98.9257804],[22.6,98.9877048],[22.8,99.0460939],[23,99.1011458],[23.2,99.1530476],[23.4,99.2019767],[23.6,99.2481005],[23.8,99.2915775],[24,99.3325575],[24.2,99.3711819],[24.4,99.4075845],[24.6,99.4418915],[24.8,99.4742224],[25,99.5046896],[25.2,99.5333996],[25.4,99.5604529],[25.6,99.5859441],[25.8,99.6099628],[26,99.6325934],[26.2,99.6539154],[26.4,99.6740041],[26.6,99.6929303],[26.8,99.710761],[27,99.727559],[27.2,99.7433841],[27.4,99.7582921],[27.6,99.772336],[27.8,99.7855657],[28,99.7980282],[28.2,99.8097677],[28.4,99.8208261],[28.6,99.8312428],[28.8,99.8410548],[29,99.8502972],[29.2,99.8590029],[29.4,99.8672031],[29.6,99.8749269],[29.8,99.882202],[30,99.8890544]],"c":"force2","w":2.6},{"t":"plot","o":[70,250],"sx":18,"sy":2.1,"pts":[[0,10],[0.2,11.1330259],[0.4,12.3767726],[0.6,13.7379868],[0.8,15.2229001],[1,16.8369876],[1.2,18.5846997],[1.4,20.4691751],[1.6,22.4919458],[1.8,24.6526459],[2,26.9487452],[2.2,29.3753245],[2.4,31.9249144],[2.6,34.5874197],[2.8,37.3501449],[3,40.1979347],[3.2,43.1134339],[3.4,46.0774625],[3.6,49.069493],[3.8,52.0682048],[4,55.0520865],[4.2,58.0000495],[4.4,60.8920159],[4.6,63.7094476],[4.8,66.4357861],[5,69.0567858],[5.2,71.560728],[5.4,73.9385171],[5.6,76.1836658],[5.8,78.2921844],[6,80.2623937],[6.2,82.0946812],[6.4,83.7912236],[6.6,85.3556922],[6.8,86.7929592],[7,88.1088172],[7.2,89.3097201],[7.4,90.4025533],[7.6,91.3944344],[7.8,92.2925457],[8,93.1039988],[8.2,93.8357268],[8.4,94.4944031],[8.6,95.0863829],[8.8,95.617663],[9,96.0938588],[9.2,96.520193],[9.4,96.9014956],[9.6,97.2422105],[9.8,97.5464086],[10,97.8178051],[10.2,98.059779],[10.4,98.2753946],[10.6,98.4674234],[10.8,98.6383668],[11,98.7904773],[11.2,98.9257804],[11.4,99.0460939],[11.6,99.1530476],[11.8,99.2481005],[12,99.3325575],[12.2,99.4075845],[12.4,99.4742224],[12.6,99.5333996],[12.8,99.5859441],[13,99.6325934],[13.2,99.6740041],[13.4,99.710761],[13.6,99.7433841],[13.8,99.772336],[14,99.7980282],[14.2,99.8208261],[14.4,99.8410548],[14.6,99.8590029],[14.8,99.8749269],[15,99.8890544],[15.2,99.9015877],[15.4,99.9127064],[15.6,99.9225699],[15.8,99.9313197],[16,99.9390813],[16.2,99.9459662],[16.4,99.9520734],[16.6,99.9574906],[16.8,99.9622957],[17,99.9665579],[17.2,99.9703384],[17.4,99.9736916],[17.6,99.9766659],[17.8,99.9793039],[18,99.9816438],[18.2,99.9837192],[18.4,99.9855599],[18.6,99.9871926],[18.8,99.9886407],[19,99.9899251],[19.2,99.9910642],[19.4,99.9920746],[19.6,99.9929708],[19.8,99.9937656],[20,99.9944705],[20.2,99.9950958],[20.4,99.9956503],[20.6,99.9961421],[20.8,99.9965784],[21,99.9969653],[21.2,99.9973084],[21.4,99.9976128],[21.6,99.9978827],[21.8,99.9981221],[22,99.9983345],[22.2,99.9985228],[22.4,99.9986899],[22.6,99.998838],[22.8,99.9989694],[23,99.9990859],[23.2,99.9991893],[23.4,99.999281],[23.6,99.9993623],[23.8,99.9994344],[24,99.9994984],[24.2,99.9995551],[24.4,99.9996054],[24.6,99.99965],[24.8,99.9996896],[25,99.9997247],[25.2,99.9997558],[25.4,99.9997834],[25.6,99.9998079],[25.8,99.9998296],[26,99.9998489],[26.2,99.999866],[26.4,99.9998811],[26.6,99.9998946],[26.8,99.9999065],[27,99.9999171],[27.2,99.9999265],[27.4,99.9999348],[27.6,99.9999421],[27.8,99.9999487],[28,99.9999545],[28.2,99.9999596],[28.4,99.9999642],[28.6,99.9999682],[28.8,99.9999718],[29,99.999975],[29.2,99.9999778],[29.4,99.9999804],[29.6,99.9999826],[29.8,99.9999845],[30,99.9999863]],"c":"force3","w":2.6},{"t":"text","p":[137.6,128.2],"s":"r = 0.6","c":"force3","size":11,"a":"end"},{"t":"text","p":[294,97.4],"s":"r = 0.3","c":"force2","size":11,"a":"start"},{"t":"text","p":[528,145.2],"s":"r = 0.1","c":"force","size":11,"a":"start"},{"t":"circle","p":[201.8,145,5],"c":"force2"},{"t":"text","p":[211.8,149],"s":"inflection, N = K/2","c":"ax","size":10,"a":"start"}]}
---
Logistic growth with carrying capacity $K=100$ and initial population $N_0=10$, for three values of the intrinsic rate $r$, in arbitrary units of time. The point marks the inflection of the curve with $r=0.3$, at half of the capacity, where growth is fastest.
:::

## What fixes the carrying capacity {#fissa}

| Factor | In the reactor |
|---|---|
| initial quantity of the limiting nutrient | dominant |
| yield of growth | it multiplies the nutrient |
| accumulation of unfavourable products | secondary |
| space available | negligible in the liquids |

The first two rows together determine the value, because the final biomass is worth about the yield multiplied by the initial concentration of the nutrient.

| Waste water | Initial organic carbon | Yield | Carrying capacity calculated | Measured |
|---|---|---|---|---|
| greenhouses | 410 milligrams per litre | 0.42 | 1.03×10⁹ | 1.0×10⁹ |
| washrooms | 290 | 0.39 | 6.8×10⁸ | 7.1×10⁸ |
| mixture | 350 | 0.41 | 8.6×10⁸ | 8.2×10⁸ |

The three rows show an agreement within five per cent between calculation and measurement, and the register of the cultures reports it as the confirmation that the limiting nutrient is the organic carbon instead of the nitrogen or the phosphorus.

## The Monod equation {#monod}

| Element | Content |
|---|---|
| expression | $\mu=\mu_{max}S/(K_s+S)$ |
| maximum rate | value reached at abundant nutrient |
| constant of half saturation | concentration at which the rate is half of the maximum |
| formal analogy | kinetics of Michaelis and Menten |

The fourth row has a precise cause, because the growth is often limited by the speed with which a membrane transporter captures the nutrient, and that transporter saturates like an enzyme.

| Concentration of the substrate | Rate calculated |
|---|---|
| 0.5 milligrams per litre | 0.058 per hour |
| 1.0 | 0.102 |
| 3.1 | 0.210 |
| 10 | 0.321 |
| 30 | 0.381 |

The third row coincides with the constant of half saturation of the strain of the reactors, equal to 3.1 milligrams per litre, and the rate there is worth exactly half of the maximum of 0.42 per hour.

::: figura libro-monod
{"w":760,"h":280,"items":[{"t":"axes","o":[70,250],"x":[660,"nutrient S, mg/L"],"y":[215,"growth rate μ, 1/h"],"sx":16,"sy":250,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"],[30,"30"]],"yt":[[0,"0"],[0.2,"0.2"],[0.4,"0.4"],[0.6,"0.6"],[0.8,"0.8"]]},{"t":"line","p":[70,50,550,50],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[550,42],"s":"maximum μ = 0.8","c":"muted","size":10,"a":"end"},{"t":"plot","o":[70,250],"sx":16,"sy":250,"pts":[[0,0],[0.1,0.0380952],[0.2,0.0727273],[0.3,0.1043478],[0.4,0.1333333],[0.5,0.16],[0.6,0.1846154],[0.7,0.2074074],[0.8,0.2285714],[0.9,0.2482759],[1,0.2666667],[1.1,0.283871],[1.2,0.3],[1.3,0.3151515],[1.4,0.3294118],[1.5,0.3428571],[1.6,0.3555556],[1.7,0.3675676],[1.8,0.3789474],[1.9,0.3897436],[2,0.4],[2.1,0.4097561],[2.2,0.4190476],[2.3,0.427907],[2.4,0.4363636],[2.5,0.4444444],[2.6,0.4521739],[2.7,0.4595745],[2.8,0.4666667],[2.9,0.4734694],[3,0.48],[3.1,0.4862745],[3.2,0.4923077],[3.3,0.4981132],[3.4,0.5037037],[3.5,0.5090909],[3.6,0.5142857],[3.7,0.5192982],[3.8,0.5241379],[3.9,0.5288136],[4,0.5333333],[4.1,0.5377049],[4.2,0.5419355],[4.3,0.5460317],[4.4,0.55],[4.5,0.5538462],[4.6,0.5575758],[4.7,0.561194],[4.8,0.5647059],[4.9,0.5681159],[5,0.5714286],[5.1,0.5746479],[5.2,0.5777778],[5.3,0.5808219],[5.4,0.5837838],[5.5,0.5866667],[5.6,0.5894737],[5.7,0.5922078],[5.8,0.5948718],[5.9,0.5974684],[6,0.6],[6.1,0.6024691],[6.2,0.604878],[6.3,0.6072289],[6.4,0.6095238],[6.5,0.6117647],[6.6,0.6139535],[6.7,0.616092],[6.8,0.6181818],[6.9,0.6202247],[7,0.6222222],[7.1,0.6241758],[7.2,0.626087],[7.3,0.627957],[7.4,0.6297872],[7.5,0.6315789],[7.6,0.6333333],[7.7,0.6350515],[7.8,0.6367347],[7.9,0.6383838],[8,0.64],[8.1,0.6415842],[8.2,0.6431373],[8.3,0.6446602],[8.4,0.6461538],[8.5,0.647619],[8.6,0.6490566],[8.7,0.6504673],[8.8,0.6518519],[8.9,0.653211],[9,0.6545455],[9.1,0.6558559],[9.2,0.6571429],[9.3,0.6584071],[9.4,0.6596491],[9.5,0.6608696],[9.6,0.662069],[9.7,0.6632479],[9.8,0.6644068],[9.9,0.6655462],[10,0.6666667],[10.1,0.6677686],[10.2,0.6688525],[10.3,0.6699187],[10.4,0.6709677],[10.5,0.672],[10.6,0.6730159],[10.7,0.6740157],[10.8,0.675],[10.9,0.675969],[11,0.6769231],[11.1,0.6778626],[11.2,0.6787879],[11.3,0.6796992],[11.4,0.680597],[11.5,0.6814815],[11.6,0.6823529],[11.7,0.6832117],[11.8,0.684058],[11.9,0.6848921],[12,0.6857143],[12.1,0.6865248],[12.2,0.6873239],[12.3,0.6881119],[12.4,0.6888889],[12.5,0.6896552],[12.6,0.690411],[12.7,0.6911565],[12.8,0.6918919],[12.9,0.6926174],[13,0.6933333],[13.1,0.6940397],[13.2,0.6947368],[13.3,0.6954248],[13.4,0.6961039],[13.5,0.6967742],[13.6,0.6974359],[13.7,0.6980892],[13.8,0.6987342],[13.9,0.6993711],[14,0.7],[14.1,0.7006211],[14.2,0.7012346],[14.3,0.7018405],[14.4,0.702439],[14.5,0.7030303],[14.6,0.7036145],[14.7,0.7041916],[14.8,0.7047619],[14.9,0.7053254],[15,0.7058824],[15.1,0.7064327],[15.2,0.7069767],[15.3,0.7075145],[15.4,0.708046],[15.5,0.7085714],[15.6,0.7090909],[15.7,0.7096045],[15.8,0.7101124],[15.9,0.7106145],[16,0.7111111],[16.1,0.7116022],[16.2,0.7120879],[16.3,0.7125683],[16.4,0.7130435],[16.5,0.7135135],[16.6,0.7139785],[16.7,0.7144385],[16.8,0.7148936],[16.9,0.7153439],[17,0.7157895],[17.1,0.7162304],[17.2,0.7166667],[17.3,0.7170984],[17.4,0.7175258],[17.5,0.7179487],[17.6,0.7183673],[17.7,0.7187817],[17.8,0.7191919],[17.9,0.719598],[18,0.72],[18.1,0.720398],[18.2,0.7207921],[18.3,0.7211823],[18.4,0.7215686],[18.5,0.7219512],[18.6,0.7223301],[18.7,0.7227053],[18.8,0.7230769],[18.9,0.723445],[19,0.7238095],[19.1,0.7241706],[19.2,0.7245283],[19.3,0.7248826],[19.4,0.7252336],[19.5,0.7255814],[19.6,0.7259259],[19.7,0.7262673],[19.8,0.7266055],[19.9,0.7269406],[20,0.7272727],[20.1,0.7276018],[20.2,0.7279279],[20.3,0.7282511],[20.4,0.7285714],[20.5,0.7288889],[20.6,0.7292035],[20.7,0.7295154],[20.8,0.7298246],[20.9,0.730131],[21,0.7304348],[21.1,0.7307359],[21.2,0.7310345],[21.3,0.7313305],[21.4,0.7316239],[21.5,0.7319149],[21.6,0.7322034],[21.7,0.7324895],[21.8,0.7327731],[21.9,0.7330544],[22,0.7333333],[22.1,0.73361],[22.2,0.7338843],[22.3,0.7341564],[22.4,0.7344262],[22.5,0.7346939],[22.6,0.7349593],[22.7,0.7352227],[22.8,0.7354839],[22.9,0.735743],[23,0.736],[23.1,0.736255],[23.2,0.7365079],[23.3,0.7367589],[23.4,0.7370079],[23.5,0.7372549],[23.6,0.7375],[23.7,0.7377432],[23.8,0.7379845],[23.9,0.7382239],[24,0.7384615],[24.1,0.7386973],[24.2,0.7389313],[24.3,0.7391635],[24.4,0.7393939],[24.5,0.7396226],[24.6,0.7398496],[24.7,0.7400749],[24.8,0.7402985],[24.9,0.7405204],[25,0.7407407],[25.1,0.7409594],[25.2,0.7411765],[25.3,0.7413919],[25.4,0.7416058],[25.5,0.7418182],[25.6,0.742029],[25.7,0.7422383],[25.8,0.742446],[25.9,0.7426523],[26,0.7428571],[26.1,0.7430605],[26.2,0.7432624],[26.3,0.7434629],[26.4,0.743662],[26.5,0.7438596],[26.6,0.7440559],[26.7,0.7442509],[26.8,0.7444444],[26.9,0.7446367],[27,0.7448276],[27.1,0.7450172],[27.2,0.7452055],[27.3,0.7453925],[27.4,0.7455782],[27.5,0.7457627],[27.6,0.7459459],[27.7,0.7461279],[27.8,0.7463087],[27.9,0.7464883],[28,0.7466667],[28.1,0.7468439],[28.2,0.7470199],[28.3,0.7471947],[28.4,0.7473684],[28.5,0.747541],[28.6,0.7477124],[28.7,0.7478827],[28.8,0.7480519],[28.9,0.7482201],[29,0.7483871],[29.1,0.7485531],[29.2,0.7487179],[29.3,0.7488818],[29.4,0.7490446],[29.5,0.7492063],[29.6,0.7493671],[29.7,0.7495268],[29.8,0.7496855],[29.9,0.7498433],[30,0.75]],"c":"force2","w":2.8},{"t":"line","p":[102,250,102,150],"c":"ax","w":1,"dash":true},{"t":"line","p":[70,150,102,150],"c":"ax","w":1,"dash":true},{"t":"circle","p":[102,150,5],"c":"force2"},{"t":"text","p":[112,168],"s":"S = Ks: half of the maximum","c":"ax","size":11,"a":"start"}]}
---
Monod equation with $\mu_\text{max}=0.8$ per hour and $K_s=2$ mg/L. At low concentrations the rate grows almost in proportion to the nutrient; at high concentrations it approaches the maximum. For $S=K_s$ the rate is half of the maximum.
:::

## Affinity and maximum rate {#affinita}

| Type of organism | Constant of half saturation | Maximum rate |
|---|---|---|
| strain of the reactors | 3.1 milligrams per litre | 0.42 per hour |
| strain of the tanks of the greenhouses | 1.4 | 0.28 |
| population of the gallery | below 0.05 | below 0.002 |
| terrestrial reference oligotroph | 0.01 | 0.01 |

The last two rows describe organisms adapted to scarcity, with high affinity and a modest maximum rate, and the programme observes that the gallery selects precisely this type.

| Consequence of the comparison | Content |
|---|---|
| a fast strain dominates where the nutrient is abundant | yes, in the reactors |
| a strain with affinity dominates where the nutrient is scarce | yes, in the gallery |
| the two constraints are not optimised together | recurrent result in the literature |

The last row sums up a general compromise, and Benedetta Craveri recalls it in order to explain why the strains of the reactors do not establish themselves in the galleries even when they end up there with the discharges.

## The inflection as an operational criterion {#flesso}

| Moment of the culture | Speed of growth | Choice of the programme |
|---|---|---|
| before the inflection | growing | to let it grow |
| at the inflection | maximum | to draw off for the following inoculum |
| after the inflection | decreasing | to discharge within a day |

The second row identifies the moment at which a culture supplies the best inoculum, because the cells are numerous and still in active growth.

| Quantity | Drawing off at the inflection | Drawing off in the stationary phase |
|---|---|---|
| cells drawn off per millilitre | 5.0×10⁸ | 9.8×10⁸ |
| latency of the following cycle | 18 minutes | 52 |
| overall time to reach the inflection | 33.2 hours | 33.8 |

The last row differs little, and the programme draws off at the inflection all the same because the earlier drawing off frees the reactor for the following cycle half a day sooner.

## The limits of the logistic model {#limiti}

| Hypothesis | Reality in the reactors |
|---|---|
| every cell feels the density at once | the effect arrives with a delay |
| carrying capacity constant | it depends on the waste water arriving |
| uniform population | age and state vary among the cells |
| continuous time | verified |

The first row produces the most visible departure, because the population transitorily passes the carrying capacity before settling, with a maximum of nine per cent in the data of the programme.

| Quantity | Model | Measurement |
|---|---|---|
| maximum population reached | 1.00×10⁹ | 1.09×10⁹ |
| population after two terrestrial days | 1.00×10⁹ | 9.6×10⁸ |
| time of the inflection | 32.9 hours | 34.1 |

The first row shows the transitory overshoot, and the second the later settling below the carrying capacity, because a part of the cells produced in excess dies and its remains feed the others.

## From the inflection to the conduct of the reactor {#conduzione}

| Mode of operation | Population kept | Treatment per local day |
|---|---|---|
| discontinuous, discharge at the carrying capacity | up to 10⁹ | 310 litres |
| discontinuous, discharge at the inflection | up to 5×10⁸ | 980 |
| continuous, constant dilution | 4.1×10⁶ | 1,420 |

The last row describes the present mode, in which a constant flow of waste water in entry and of culture in exit keeps the population at a fixed value, far from the carrying capacity.

| Quantity in the continuous mode | Value |
|---|---|
| rate of dilution | 0.35 per hour |
| rate of growth at equilibrium | 0.35 per hour |
| concentration of the substrate at equilibrium | 15.6 milligrams per litre |
| margin before the washout | maximum rate of 0.42 per hour |

The last row fixes the operational limit, because a rate of dilution higher than the maximum rate of growth empties the reactor of the cells before they can reproduce.

## The yield of growth {#rendimento}

| Definition | Content |
|---|---|
| quantity | biomass produced per unit of nutrient consumed |
| unit | grams of cells per gram of substrate |
| value in the reactors | from 0.39 to 0.42 |
| destiny of the rest of the substrate | oxidised in order to obtain energy |

The last row explains why the yield stays well below unity: a part of the carbon consumed becomes cellular structure and the rest is oxidised in order to feed the synthesis.

| Condition | Yield measured |
|---|---|
| rapid growth, abundant substrate | 0.42 |
| slow growth, scarce substrate | 0.24 |
| growth at a suboptimal temperature | 0.31 |

The second row shows the fall of the yield in scarcity, because a growing fraction of the energy serves the maintenance of the cell instead of the production of new biomass.

| Consequence for the gallery | Content |
|---|---|
| yield expected | very low |
| fraction of the energy spent on the maintenance | prevalent |
| biomass produced per unit of nutrient | minimal |

The last row anticipates the result that the module on life in slow motion quantifies, where the doubling time is measured in years instead of in hours.

## Carrying capacity and planetary protection {#protezione}

| Normative question | Quantity required |
|---|---|
| whether an organism introduced can replicate outside the containers | positive rate of growth |
| whether the population can increase over time | carrying capacity higher than the present population |
| whether the growth is sustained or transitory | resupply of the limiting nutrient |

The third row is the most difficult to ascertain, because it requires establishing whether the alteration of the rocks resupplies the nutrient continuously instead of having yielded a finite reserve.

| Environment of {{pianeta}} | Liquid water | Nutrient | Provisional judgement |
|---|---|---|---|
| surface | absent | present in the dust | no replication possible |
| flooded galleries | present | scarce, of mineral origin | extremely slow replication, to be ascertained |
| containers of the programme | present | abundant | replication certain, confined |

The second row is the only one that requires an investigation, and the programme has conducted it for six local years with repeated samplings at the same depths.

| Sampling of the gallery | Depth | Cells per millilitre |
|---|---|---|
| first local year | 240 metres | 2.4×10⁵ |
| third | 240 | 2.6×10⁵ |
| sixth | 240 | 2.8×10⁵ |

The three rows show an increase of seventeen per cent in six local years, equal to 3,587 terrestrial days, and the programme obtains from it a doubling time of the order of sixteen thousand terrestrial days, with an uncertainty that comprises the absence of growth as well.

## The choice between the two models {#scelta}

| Situation | Model adequate |
|---|---|
| discontinuous cycle followed by the inoculum at the plateau | logistic |
| continuous culture at constant dilution | Monod |
| measurement of the rate at known concentrations | Monod |
| prediction of the final biomass | logistic, with the carrying capacity from the yield |
| natural environment with nutrient in flow | neither of the two without adaptation |

The last row describes the gallery of {{pianeta}}, where the nutrient comes from the alteration of the rocks and neither of the two formalisms has been verified.

| Quantity | Supplied by the logistic | Supplied by Monod |
|---|---|---|
| carrying capacity | yes | no |
| time of the inflection | yes | no |
| dependence on the concentration | no | yes |
| concentration at equilibrium in a continuous culture | no | yes |

The four rows show that the two models answer disjoint questions, and the programme uses them together instead of choosing one of them.

## Questions {#esercizi}

::: esercizio The inflection [base]
At which population does the inflection of the logistic curve fall?
>>> soluzione
At half of the carrying capacity, that is, at $K/2$: in the experimental reactor 5.0×10⁸ cells per millilitre, reached after 32.9 hours.
:::

::: esercizio Carrying capacity and nutrient [medio]
How is the carrying capacity of a waste water predicted?
>>> soluzione
By multiplying the initial concentration of the limiting nutrient by the yield of growth: with 410 milligrams of organic carbon per litre and a yield of 0.42 the calculation gives 1.03×10⁹ cells per millilitre, in agreement with the value measured within five per cent.
:::

::: esercizio Affinity and speed [avanzato]
Why do the strains of the reactors not establish themselves in the galleries?
>>> soluzione
Because the two environments reward incompatible properties. In the reactors the nutrient is abundant and the strain with the greater maximum rate wins, equal to 0.42 per hour. In the galleries the concentration stays below 0.05 milligrams per litre, where the rate depends almost linearly on the ratio between maximum rate and constant of half saturation: there the strain of the reactors grows much more slowly than the resident population, which has an affinity at least sixty times higher. An organism optimised for abundance stays at a disadvantage in scarcity, and the other way round.
:::
