---
id: m01
titolo: Radioactive decay as a clock
sottotitolo: Parent nuclide, daughter nuclide, half-life and closed system
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: radioactive decay; half-life; decay constant; parent nuclide; daughter nuclide; radiometric dating; closed system
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.6; G. B. Dalrymple, The Age of the Earth, 1991, chapters 3-4; Book of the galaxy, chapter “The first traces of life and geological time”, section “Radioactive decay as a clock”
c-gr: g/9.81
---

The laboratory of {{colonia}} occupies the underground level of the building on the bank, and the notebook of the ages opens with the table of the dating systems available on the planet.

## The phenomenon {#fenomeno}

| Quantity | Definition |
|---|---|
| parent nuclide | unstable isotope that decays |
| daughter nuclide | isotope produced by the decay |
| decay constant | probability of decay per unit of time |
| half-life | time in which half of the parent nuclei decay |
| activity | number of decays per unit of time |

The third row defines a probability for a single nucleus, independent of the age of the nucleus itself, of the temperature and of the pressure: it is this independence that makes decay a reliable clock.

The number of parent nuclei follows

$$P(t)=P_0\,\mathrm e^{-\lambda t}$$

with $\lambda$ the decay constant, tied to the half-life by $\lambda=\ln 2/t_{1/2}$.

| Time elapsed | Fraction of parent remaining |
|---|---|
| 0 | 1 |
| one half-life | 1/2 |
| two half-lives | 1/4 |
| three | 1/8 |
| ten | about 1/1000 |

The last row sets the practical limit of every system: after ten half-lives the parent remaining falls below a thousandth, and the measurement becomes dominated by the uncertainty.

## From the measurement to the age {#eta}

The present quantities of parent and of daughter are measured. If at the beginning the daughter was absent and the system has stayed closed,

$$t=\frac{t_{1/2}}{\ln 2}\,\ln\left(1+\frac DP\right)$$

| Ratio of daughter to parent | Age in half-lives |
|---|---|
| 0.1 | 0.14 |
| 0.5 | 0.58 |
| 1.0 | 1.00 |
| 3.0 | 2.00 |
| 7.0 | 3.00 |

The third row is the point of reference: when the quantities of parent and daughter become equal, exactly one half-life has elapsed.

| System | Half-life | Use on the planet |
|---|---|---|
| carbon-14 | 5,730 years | recent crusts and mats |
| potassium-40 | 1.25 billion years | lava flows |
| uranium-235 | 0.704 billion years | zircons |
| uranium-238 | 4.47 billion years | zircons and meteorites |
| rubidium-87 | 49.6 billion years | ancient rocks, with isochrons |

The first row covers only the most recent deposits, because after fifty thousand years the carbon-14 remaining is below the threshold of measurement, and the last two cover the whole history of the planet.

::: figura libro-eta
{"w":740,"h":305,"items":[{"t":"axes","o":[80,270],"x":[640,"daughter/parent ratio D/P"],"y":[250,"age, billions of years"],"sx":230,"sy":30,"xt":[[0,"0"],[0.5,"0.5"],[1,"1"],[1.5,"1.5"],[2,"2"]],"yt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"],[7,"7"]]},{"t":"plot","o":[80,270],"sx":230,"sy":30,"pts":[[0,0],[0.01,0.0641394],[0.02,0.127647],[0.03,0.1905349],[0.04,0.2528152],[0.05,0.3144995],[0.06,0.3755991],[0.07,0.436125],[0.08,0.4960879],[0.09,0.5554981],[0.1,0.6143657],[0.11,0.6727006],[0.12,0.7305123],[0.13,0.7878101],[0.14,0.8446031],[0.15,0.9009001],[0.16,0.9567096],[0.17,1.0120401],[0.18,1.0668997],[0.19,1.1212963],[0.2,1.1752377],[0.21,1.2287315],[0.22,1.281785],[0.23,1.3344054],[0.24,1.3865997],[0.25,1.4383747],[0.26,1.4897372],[0.27,1.5406937],[0.28,1.5912505],[0.29,1.6414139],[0.3,1.6911899],[0.31,1.7405845],[0.32,1.7896035],[0.33,1.8382525],[0.34,1.886537],[0.35,1.9344626],[0.36,1.9820345],[0.37,2.0292579],[0.38,2.0761378],[0.39,2.1226793],[0.4,2.1688871],[0.41,2.214766],[0.42,2.2603207],[0.43,2.3055557],[0.44,2.3504755],[0.45,2.3950844],[0.46,2.4393867],[0.47,2.4833866],[0.48,2.5270882],[0.49,2.5704955],[0.5,2.6136125],[0.51,2.6564429],[0.52,2.6989907],[0.53,2.7412594],[0.54,2.7832528],[0.55,2.8249744],[0.56,2.8664277],[0.57,2.9076161],[0.58,2.9485429],[0.59,2.9892116],[0.6,3.0296253],[0.61,3.0697872],[0.62,3.1097004],[0.63,3.1493679],[0.64,3.1887929],[0.65,3.2279782],[0.66,3.2669267],[0.67,3.3056413],[0.68,3.3441248],[0.69,3.3823799],[0.7,3.4204092],[0.71,3.4582156],[0.72,3.4958015],[0.73,3.5331695],[0.74,3.5703221],[0.75,3.6072618],[0.76,3.643991],[0.77,3.6805121],[0.78,3.7168275],[0.79,3.7529394],[0.8,3.7888502],[0.81,3.824562],[0.82,3.860077],[0.83,3.8953974],[0.84,3.9305254],[0.85,3.9654629],[0.86,4.0002121],[0.87,4.034775],[0.88,4.0691535],[0.89,4.1033497],[0.9,4.1373654],[0.91,4.1712025],[0.92,4.204863],[0.93,4.2383486],[0.94,4.2716611],[0.95,4.3048024],[0.96,4.3377741],[0.97,4.3705781],[0.98,4.4032159],[0.99,4.4356893],[1,4.468],[1.01,4.5001495],[1.02,4.5321394],[1.03,4.5639714],[1.04,4.595647],[1.05,4.6271676],[1.06,4.6585349],[1.07,4.6897503],[1.08,4.7208152],[1.09,4.7517311],[1.1,4.7824995],[1.11,4.8131217],[1.12,4.8435991],[1.13,4.8739331],[1.14,4.904125],[1.15,4.9341762],[1.16,4.9640879],[1.17,4.9938615],[1.18,5.0234981],[1.19,5.0529991],[1.2,5.0823657],[1.21,5.1115992],[1.22,5.1407006],[1.23,5.1696713],[1.24,5.1985123],[1.25,5.2272249],[1.26,5.2558101],[1.27,5.2842692],[1.28,5.3126031],[1.29,5.3408131],[1.3,5.3689001],[1.31,5.3968653],[1.32,5.4247096],[1.33,5.4524342],[1.34,5.4800401],[1.35,5.5075283],[1.36,5.5348997],[1.37,5.5621554],[1.38,5.5892963],[1.39,5.6163234],[1.4,5.6432377],[1.41,5.6700401],[1.42,5.6967315],[1.43,5.7233128],[1.44,5.749785],[1.45,5.7761489],[1.46,5.8024054],[1.47,5.8285553],[1.48,5.8545997],[1.49,5.8805392],[1.5,5.9063747],[1.51,5.9321071],[1.52,5.9577372],[1.53,5.9832658],[1.54,6.0086937],[1.55,6.0340217],[1.56,6.0592505],[1.57,6.084381],[1.58,6.1094139],[1.59,6.13435],[1.6,6.1591899],[1.61,6.1839345],[1.62,6.2085845],[1.63,6.2331406],[1.64,6.2576035],[1.65,6.2819739],[1.66,6.3062525],[1.67,6.33044],[1.68,6.354537],[1.69,6.3785444],[1.7,6.4024626],[1.71,6.4262925],[1.72,6.4500345],[1.73,6.4736894],[1.74,6.4972579],[1.75,6.5207405],[1.76,6.5441378],[1.77,6.5674505],[1.78,6.5906793],[1.79,6.6138246],[1.8,6.6368871],[1.81,6.6598673],[1.82,6.682766],[1.83,6.7055836],[1.84,6.7283207],[1.85,6.7509779],[1.86,6.7735557],[1.87,6.7960547],[1.88,6.8184755],[1.89,6.8408185],[1.9,6.8630844],[1.91,6.8852736],[1.92,6.9073867],[1.93,6.9294242],[1.94,6.9513866],[1.95,6.9732744],[1.96,6.9950882],[1.97,7.0168284],[1.98,7.0384955],[1.99,7.06009],[2,7.0816125]],"c":"force2","w":2.6},{"t":"line","p":[310,136,80,136],"c":"muted","w":1,"dash":true},{"t":"circle","p":[310,136,5],"c":"force2"},{"t":"plot","o":[80,270],"sx":230,"sy":30,"pts":[[0,0],[0.01,0.0101061],[0.02,0.0201127],[0.03,0.0300216],[0.04,0.0398348],[0.05,0.0495541],[0.06,0.0591812],[0.07,0.068718],[0.08,0.078166],[0.09,0.087527],[0.1,0.0968025],[0.11,0.105994],[0.12,0.1151031],[0.13,0.1241312],[0.14,0.1330798],[0.15,0.1419502],[0.16,0.1507439],[0.17,0.159462],[0.18,0.1681059],[0.19,0.1766769],[0.2,0.1851762],[0.21,0.193605],[0.22,0.2019643],[0.23,0.2102555],[0.24,0.2184794],[0.25,0.2266374],[0.26,0.2347303],[0.27,0.2427593],[0.28,0.2507252],[0.29,0.2586292],[0.3,0.2664722],[0.31,0.274255],[0.32,0.2819787],[0.33,0.2896441],[0.34,0.297252],[0.35,0.3048034],[0.36,0.3122991],[0.37,0.3197398],[0.38,0.3271265],[0.39,0.3344598],[0.4,0.3417405],[0.41,0.3489694],[0.42,0.3561472],[0.43,0.3632747],[0.44,0.3703524],[0.45,0.3773812],[0.46,0.3843617],[0.47,0.3912946],[0.48,0.3981804],[0.49,0.4050199],[0.5,0.4118136],[0.51,0.4185622],[0.52,0.4252662],[0.53,0.4319263],[0.54,0.438543],[0.55,0.4451168],[0.56,0.4516484],[0.57,0.4581382],[0.58,0.4645869],[0.59,0.4709948],[0.6,0.4773626],[0.61,0.4836907],[0.62,0.4899796],[0.63,0.4962299],[0.64,0.5024419],[0.65,0.5086161],[0.66,0.514753],[0.67,0.5208531],[0.68,0.5269167],[0.69,0.5329444],[0.7,0.5389365],[0.71,0.5448934],[0.72,0.5508156],[0.73,0.5567035],[0.74,0.5625575],[0.75,0.5683779],[0.76,0.5741651],[0.77,0.5799195],[0.78,0.5856416],[0.79,0.5913315],[0.8,0.5969898],[0.81,0.6026167],[0.82,0.6082127],[0.83,0.6137779],[0.84,0.6193129],[0.85,0.6248178],[0.86,0.630293],[0.87,0.6357389],[0.88,0.6411558],[0.89,0.6465439],[0.9,0.6519036],[0.91,0.6572351],[0.92,0.6625388],[0.93,0.667815],[0.94,0.6730639],[0.95,0.6782858],[0.96,0.683481],[0.97,0.6886497],[0.98,0.6937923],[0.99,0.698909],[1,0.704],[1.01,0.7090656],[1.02,0.7141061],[1.03,0.7191217],[1.04,0.7241127],[1.05,0.7290792],[1.06,0.7340216],[1.07,0.7389401],[1.08,0.7438348],[1.09,0.7487061],[1.1,0.7535541],[1.11,0.7583791],[1.12,0.7631812],[1.13,0.7679608],[1.14,0.772718],[1.15,0.777453],[1.16,0.782166],[1.17,0.7868573],[1.18,0.791527],[1.19,0.7961753],[1.2,0.8008025],[1.21,0.8054086],[1.22,0.809994],[1.23,0.8145588],[1.24,0.8191031],[1.25,0.8236272],[1.26,0.8281312],[1.27,0.8326154],[1.28,0.8370798],[1.29,0.8415247],[1.3,0.8459502],[1.31,0.8503566],[1.32,0.8547439],[1.33,0.8591123],[1.34,0.863462],[1.35,0.8677932],[1.36,0.8721059],[1.37,0.8764005],[1.38,0.8806769],[1.39,0.8849355],[1.4,0.8891762],[1.41,0.8933993],[1.42,0.897605],[1.43,0.9017932],[1.44,0.9059643],[1.45,0.9101184],[1.46,0.9142555],[1.47,0.9183758],[1.48,0.9224794],[1.49,0.9265666],[1.5,0.9306374],[1.51,0.9346919],[1.52,0.9387303],[1.53,0.9427527],[1.54,0.9467593],[1.55,0.9507501],[1.56,0.9547252],[1.57,0.9586849],[1.58,0.9626292],[1.59,0.9665583],[1.6,0.9704722],[1.61,0.9743711],[1.62,0.978255],[1.63,0.9821242],[1.64,0.9859787],[1.65,0.9898186],[1.66,0.9936441],[1.67,0.9974552],[1.68,1.001252],[1.69,1.0050347],[1.7,1.0088034],[1.71,1.0125582],[1.72,1.0162991],[1.73,1.0200263],[1.74,1.0237398],[1.75,1.0274399],[1.76,1.0311265],[1.77,1.0347997],[1.78,1.0384598],[1.79,1.0421066],[1.8,1.0457405],[1.81,1.0493614],[1.82,1.0529694],[1.83,1.0565646],[1.84,1.0601472],[1.85,1.0637172],[1.86,1.0672747],[1.87,1.0708197],[1.88,1.0743524],[1.89,1.0778729],[1.9,1.0813812],[1.91,1.0848775],[1.92,1.0883617],[1.93,1.0918341],[1.94,1.0952946],[1.95,1.0987433],[1.96,1.1021804],[1.97,1.1056059],[1.98,1.1090199],[1.99,1.1124224],[2,1.1158136]],"c":"force","w":2.6},{"t":"line","p":[310,248.9,80,248.9],"c":"muted","w":1,"dash":true},{"t":"circle","p":[310,248.9,5],"c":"force"},{"t":"line","p":[310,270,310,136],"c":"muted","w":1,"dash":true},{"t":"text","p":[318,128],"s":"t = 4.47","c":"force2","size":11,"a":"start"},{"t":"text","p":[318,238.9],"s":"t = 0.70","c":"force","size":11,"a":"start"},{"t":"text","p":[534,45.6],"s":"uranium-238","c":"force2","size":12,"a":"end"},{"t":"text","p":[534,224.5],"s":"uranium-235","c":"force","size":12,"a":"end"}]}
---
Age of a sample as a function of the ratio of daughters to parents, for uranium-235 and for uranium-238. For the same ratio, the age is proportional to the half-life; the point at which the ratio is $1$ corresponds to one half-life.
:::

::: figura libro-decadimento
{"w":860,"h":290,"items":[{"t":"axes","o":[80,250],"x":[760,"time, in half-lives"],"y":[240,"fraction of the nuclei"],"sx":100,"sy":200,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"]],"yt":[[0,"0"],[0.25,"0.25"],[0.5,"0.50"],[0.75,"0.75"],[1,"1"]]},{"t":"plot","o":[80,250],"sx":100,"sy":200,"pts":[[0,1],[0.02,0.9862327],[0.04,0.9726549],[0.06,0.9592641],[0.08,0.9460576],[0.1,0.933033],[0.12,0.9201877],[0.14,0.9075192],[0.16,0.8950251],[0.18,0.882703],[0.2,0.8705506],[0.22,0.8585654],[0.24,0.8467453],[0.26,0.8350879],[0.28,0.823591],[0.3,0.8122524],[0.32,0.8010699],[0.34,0.7900413],[0.36,0.7791646],[0.38,0.7684376],[0.4,0.7578583],[0.42,0.7474246],[0.44,0.7371346],[0.46,0.7269863],[0.48,0.7169776],[0.5,0.7071068],[0.52,0.6973718],[0.54,0.6877709],[0.56,0.6783022],[0.58,0.6689638],[0.6,0.659754],[0.62,0.6506709],[0.64,0.6417129],[0.66,0.6328783],[0.68,0.6241653],[0.7,0.6155722],[0.72,0.6070974],[0.74,0.5987394],[0.76,0.5904963],[0.78,0.5823668],[0.8,0.5743492],[0.82,0.5664419],[0.84,0.5586436],[0.86,0.5509526],[0.88,0.5433674],[0.9,0.5358867],[0.92,0.528509],[0.94,0.5212329],[0.96,0.5140569],[0.98,0.5069797],[1,0.5],[1.02,0.4931164],[1.04,0.4863275],[1.06,0.4796321],[1.08,0.4730288],[1.1,0.4665165],[1.12,0.4600938],[1.14,0.4537596],[1.16,0.4475125],[1.18,0.4413515],[1.2,0.4352753],[1.22,0.4292827],[1.24,0.4233727],[1.26,0.417544],[1.28,0.4117955],[1.3,0.4061262],[1.32,0.4005349],[1.34,0.3950207],[1.36,0.3895823],[1.38,0.3842188],[1.4,0.3789291],[1.42,0.3737123],[1.44,0.3685673],[1.46,0.3634931],[1.48,0.3584888],[1.5,0.3535534],[1.52,0.3486859],[1.54,0.3438855],[1.56,0.3391511],[1.58,0.3344819],[1.6,0.329877],[1.62,0.3253355],[1.64,0.3208565],[1.66,0.3164391],[1.68,0.3120826],[1.7,0.3077861],[1.72,0.3035487],[1.74,0.2993697],[1.76,0.2952482],[1.78,0.2911834],[1.8,0.2871746],[1.82,0.283221],[1.84,0.2793218],[1.86,0.2754763],[1.88,0.2716837],[1.9,0.2679434],[1.92,0.2642545],[1.94,0.2606164],[1.96,0.2570285],[1.98,0.2534899],[2,0.25],[2.02,0.2465582],[2.04,0.2431637],[2.06,0.239816],[2.08,0.2365144],[2.1,0.2332582],[2.12,0.2300469],[2.14,0.2268798],[2.16,0.2237563],[2.18,0.2206757],[2.2,0.2176376],[2.22,0.2146414],[2.24,0.2116863],[2.26,0.208772],[2.28,0.2058978],[2.3,0.2030631],[2.32,0.2002675],[2.34,0.1975103],[2.36,0.1947911],[2.38,0.1921094],[2.4,0.1894646],[2.42,0.1868562],[2.44,0.1842837],[2.46,0.1817466],[2.48,0.1792444],[2.5,0.1767767],[2.52,0.174343],[2.54,0.1719427],[2.56,0.1695755],[2.58,0.1672409],[2.6,0.1649385],[2.62,0.1626677],[2.64,0.1604282],[2.66,0.1582196],[2.68,0.1560413],[2.7,0.1538931],[2.72,0.1517744],[2.74,0.1496848],[2.76,0.1476241],[2.78,0.1455917],[2.8,0.1435873],[2.82,0.1416105],[2.84,0.1396609],[2.86,0.1377381],[2.88,0.1358419],[2.9,0.1339717],[2.92,0.1321273],[2.94,0.1303082],[2.96,0.1285142],[2.98,0.1267449],[3,0.125],[3.02,0.1232791],[3.04,0.1215819],[3.06,0.119908],[3.08,0.1182572],[3.1,0.1166291],[3.12,0.1150235],[3.14,0.1134399],[3.16,0.1118781],[3.18,0.1103379],[3.2,0.1088188],[3.22,0.1073207],[3.24,0.1058432],[3.26,0.104386],[3.28,0.1029489],[3.3,0.1015315],[3.32,0.1001337],[3.34,0.0987552],[3.36,0.0973956],[3.38,0.0960547],[3.4,0.0947323],[3.42,0.0934281],[3.44,0.0921418],[3.46,0.0908733],[3.48,0.0896222],[3.5,0.0883883],[3.52,0.0871715],[3.54,0.0859714],[3.56,0.0847878],[3.58,0.0836205],[3.6,0.0824692],[3.62,0.0813339],[3.64,0.0802141],[3.66,0.0791098],[3.68,0.0780207],[3.7,0.0769465],[3.72,0.0758872],[3.74,0.0748424],[3.76,0.073812],[3.78,0.0727958],[3.8,0.0717936],[3.82,0.0708052],[3.84,0.0698304],[3.86,0.0688691],[3.88,0.0679209],[3.9,0.0669858],[3.92,0.0660636],[3.94,0.0651541],[3.96,0.0642571],[3.98,0.0633725],[4,0.0625],[4.02,0.0616395],[4.04,0.0607909],[4.06,0.059954],[4.08,0.0591286],[4.1,0.0583146],[4.12,0.0575117],[4.14,0.0567199],[4.16,0.0559391],[4.18,0.0551689],[4.2,0.0544094],[4.22,0.0536603],[4.24,0.0529216],[4.26,0.052193],[4.28,0.0514744],[4.3,0.0507658],[4.32,0.0500669],[4.34,0.0493776],[4.36,0.0486978],[4.38,0.0480273],[4.4,0.0473661],[4.42,0.046714],[4.44,0.0460709],[4.46,0.0454366],[4.48,0.0448111],[4.5,0.0441942],[4.52,0.0435857],[4.54,0.0429857],[4.56,0.0423939],[4.58,0.0418102],[4.6,0.0412346],[4.62,0.0406669],[4.64,0.0401071],[4.66,0.0395549],[4.68,0.0390103],[4.7,0.0384733],[4.72,0.0379436],[4.74,0.0374212],[4.76,0.036906],[4.78,0.0363979],[4.8,0.0358968],[4.82,0.0354026],[4.84,0.0349152],[4.86,0.0344345],[4.88,0.0339605],[4.9,0.0334929],[4.92,0.0330318],[4.94,0.0325771],[4.96,0.0321286],[4.98,0.0316862],[5,0.03125]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":100,"sy":200,"pts":[[0,0],[0.02,0.0137673],[0.04,0.0273451],[0.06,0.0407359],[0.08,0.0539424],[0.1,0.066967],[0.12,0.0798123],[0.14,0.0924808],[0.16,0.1049749],[0.18,0.117297],[0.2,0.1294494],[0.22,0.1414346],[0.24,0.1532547],[0.26,0.1649121],[0.28,0.176409],[0.3,0.1877476],[0.32,0.1989301],[0.34,0.2099587],[0.36,0.2208354],[0.38,0.2315624],[0.4,0.2421417],[0.42,0.2525754],[0.44,0.2628654],[0.46,0.2730137],[0.48,0.2830224],[0.5,0.2928932],[0.52,0.3026282],[0.54,0.3122291],[0.56,0.3216978],[0.58,0.3310362],[0.6,0.340246],[0.62,0.3493291],[0.64,0.3582871],[0.66,0.3671217],[0.68,0.3758347],[0.7,0.3844278],[0.72,0.3929026],[0.74,0.4012606],[0.76,0.4095037],[0.78,0.4176332],[0.8,0.4256508],[0.82,0.4335581],[0.84,0.4413564],[0.86,0.4490474],[0.88,0.4566326],[0.9,0.4641133],[0.92,0.471491],[0.94,0.4787671],[0.96,0.4859431],[0.98,0.4930203],[1,0.5],[1.02,0.5068836],[1.04,0.5136725],[1.06,0.5203679],[1.08,0.5269712],[1.1,0.5334835],[1.12,0.5399062],[1.14,0.5462404],[1.16,0.5524875],[1.18,0.5586485],[1.2,0.5647247],[1.22,0.5707173],[1.24,0.5766273],[1.26,0.582456],[1.28,0.5882045],[1.3,0.5938738],[1.32,0.5994651],[1.34,0.6049793],[1.36,0.6104177],[1.38,0.6157812],[1.4,0.6210709],[1.42,0.6262877],[1.44,0.6314327],[1.46,0.6365069],[1.48,0.6415112],[1.5,0.6464466],[1.52,0.6513141],[1.54,0.6561145],[1.56,0.6608489],[1.58,0.6655181],[1.6,0.670123],[1.62,0.6746645],[1.64,0.6791435],[1.66,0.6835609],[1.68,0.6879174],[1.7,0.6922139],[1.72,0.6964513],[1.74,0.7006303],[1.76,0.7047518],[1.78,0.7088166],[1.8,0.7128254],[1.82,0.716779],[1.84,0.7206782],[1.86,0.7245237],[1.88,0.7283163],[1.9,0.7320566],[1.92,0.7357455],[1.94,0.7393836],[1.96,0.7429715],[1.98,0.7465101],[2,0.75],[2.02,0.7534418],[2.04,0.7568363],[2.06,0.760184],[2.08,0.7634856],[2.1,0.7667418],[2.12,0.7699531],[2.14,0.7731202],[2.16,0.7762437],[2.18,0.7793243],[2.2,0.7823624],[2.22,0.7853586],[2.24,0.7883137],[2.26,0.791228],[2.28,0.7941022],[2.3,0.7969369],[2.32,0.7997325],[2.34,0.8024897],[2.36,0.8052089],[2.38,0.8078906],[2.4,0.8105354],[2.42,0.8131438],[2.44,0.8157163],[2.46,0.8182534],[2.48,0.8207556],[2.5,0.8232233],[2.52,0.825657],[2.54,0.8280573],[2.56,0.8304245],[2.58,0.8327591],[2.6,0.8350615],[2.62,0.8373323],[2.64,0.8395718],[2.66,0.8417804],[2.68,0.8439587],[2.7,0.8461069],[2.72,0.8482256],[2.74,0.8503152],[2.76,0.8523759],[2.78,0.8544083],[2.8,0.8564127],[2.82,0.8583895],[2.84,0.8603391],[2.86,0.8622619],[2.88,0.8641581],[2.9,0.8660283],[2.92,0.8678727],[2.94,0.8696918],[2.96,0.8714858],[2.98,0.8732551],[3,0.875],[3.02,0.8767209],[3.04,0.8784181],[3.06,0.880092],[3.08,0.8817428],[3.1,0.8833709],[3.12,0.8849765],[3.14,0.8865601],[3.16,0.8881219],[3.18,0.8896621],[3.2,0.8911812],[3.22,0.8926793],[3.24,0.8941568],[3.26,0.895614],[3.28,0.8970511],[3.3,0.8984685],[3.32,0.8998663],[3.34,0.9012448],[3.36,0.9026044],[3.38,0.9039453],[3.4,0.9052677],[3.42,0.9065719],[3.44,0.9078582],[3.46,0.9091267],[3.48,0.9103778],[3.5,0.9116117],[3.52,0.9128285],[3.54,0.9140286],[3.56,0.9152122],[3.58,0.9163795],[3.6,0.9175308],[3.62,0.9186661],[3.64,0.9197859],[3.66,0.9208902],[3.68,0.9219793],[3.7,0.9230535],[3.72,0.9241128],[3.74,0.9251576],[3.76,0.926188],[3.78,0.9272042],[3.8,0.9282064],[3.82,0.9291948],[3.84,0.9301696],[3.86,0.9311309],[3.88,0.9320791],[3.9,0.9330142],[3.92,0.9339364],[3.94,0.9348459],[3.96,0.9357429],[3.98,0.9366275],[4,0.9375],[4.02,0.9383605],[4.04,0.9392091],[4.06,0.940046],[4.08,0.9408714],[4.1,0.9416854],[4.12,0.9424883],[4.14,0.9432801],[4.16,0.9440609],[4.18,0.9448311],[4.2,0.9455906],[4.22,0.9463397],[4.24,0.9470784],[4.26,0.947807],[4.28,0.9485256],[4.3,0.9492342],[4.32,0.9499331],[4.34,0.9506224],[4.36,0.9513022],[4.38,0.9519727],[4.4,0.9526339],[4.42,0.953286],[4.44,0.9539291],[4.46,0.9545634],[4.48,0.9551889],[4.5,0.9558058],[4.52,0.9564143],[4.54,0.9570143],[4.56,0.9576061],[4.58,0.9581898],[4.6,0.9587654],[4.62,0.9593331],[4.64,0.9598929],[4.66,0.9604451],[4.68,0.9609897],[4.7,0.9615267],[4.72,0.9620564],[4.74,0.9625788],[4.76,0.963094],[4.78,0.9636021],[4.8,0.9641032],[4.82,0.9645974],[4.84,0.9650848],[4.86,0.9655655],[4.88,0.9660395],[4.9,0.9665071],[4.92,0.9669682],[4.94,0.9674229],[4.96,0.9678714],[4.98,0.9683138],[5,0.96875]],"c":"force","w":2.6},{"t":"line","p":[180,250,180,150],"c":"muted","w":1,"dash":true},{"t":"line","p":[280,250,280,100],"c":"muted","w":1,"dash":true},{"t":"line","p":[380,250,380,75],"c":"muted","w":1,"dash":true},{"t":"circle","p":[180,150,5],"c":"force4"},{"t":"text","p":[200,154],"s":"parents = daughters","c":"force4","size":11,"a":"start"},{"t":"circle","p":[280,200,4],"c":"force2"},{"t":"circle","p":[280,100,4],"c":"force"},{"t":"text","p":[288,192],"s":"1/4","c":"force2","size":11,"a":"start"},{"t":"text","p":[288,116],"s":"3/4","c":"force","size":11,"a":"start"},{"t":"circle","p":[380,225,4],"c":"force2"},{"t":"text","p":[388,217],"s":"1/8","c":"force2","size":11,"a":"start"},{"t":"text","p":[540,229.8],"s":"parents P","c":"force2","size":12},{"t":"text","p":[540,76.2],"s":"daughters D","c":"force","size":12}]}
---
Fraction of parent nuclei and of daughter nuclei in a closed system, as a function of the time measured in half-lives. After one half-life parents and daughters are equal in number; after two the daughters are three times the parents.
:::

## The conditions to be checked {#condizioni}

| Condition | What it requires |
|---|---|
| closed system | no loss or addition of parent or daughter |
| initial daughter known | absent, or measurable |
| decay constant known | measured in the laboratory |
| homogeneous sample | no mixture of materials of different ages |

The first row is the condition that the notebook of the ages recalls most often, because its violation produces wrong ages with no sign at all in the data of a single mineral.

| Violation of the closed system | Effect on the age |
|---|---|
| loss of daughter | apparent age too young |
| loss of parent | apparent age too ancient |
| addition of daughter from outside | apparent age too ancient |

The first row describes the commonest case in heated rocks: the daughter, often a gas or a mobile element, escapes, and the clock is partly reset.

## The case of argon {#argon}

| Characteristic of the potassium-argon system | Consequence |
|---|---|
| the daughter is a noble gas | it escapes above a closure temperature |
| closure temperature of the feldspars | 150-350 degrees |
| mean temperature of {{pianeta}} | {{Tc|1}} degrees |
| atmospheric argon | it contaminates the samples, it has to be corrected |

The third row is the reason why the system works here: the surface temperature stays below the closure threshold of all the minerals used, so the clock is not reset by the ambient heat alone.

| Correction for the atmospheric argon | Method |
|---|---|
| measurement of argon-36, present only through contamination | yes |
| proportional subtraction of the associated argon-40 | yes |
| reference atmospheric ratio | measured locally |

The third row tells the work on this planet apart from the terrestrial one: the ratio between the isotopes of argon in the atmosphere of {{pianeta}} differs from the terrestrial one, and the programme had to measure it before it could correct anything at all.

## The ages of the planet {#eta2}

| Material dated | System | Age |
|---|---|---|
| flow of the eastern plain | potassium-argon | 14 million years |
| flow of the northern escarpment | potassium-argon | 740 million years |
| zircon of the high outcrop | uranium-lead | 3.42 billion years |
| meteorite of the southern field | uranium-lead | 4.55 billion years |
| carbonate crust of the bank | carbon-14 | 9,400 years |

The fourth row supplies the age of the planetary system, because the meteorites formed with it and have undergone no later heating, and the other rows all place within that limit.

Haraldsen notes in the notebook that the column of the ages makes sense only beside that of the materials: dating a flow means dating the moment at which it cooled, dating a zircon the moment at which it crystallised, and neither of the two coincides with the age of the rock that contains them today.

## Why the probability does not change {#probabilita}

The decay of a nucleus depends on processes internal to the nucleus itself, at energies millions of times higher than those of the chemical bonds.

| Quantity | Typical energy |
|---|---|
| chemical bond | a few electronvolts |
| thermal agitation at {{Tc|1}} degrees | about 0.03 electronvolts |
| nuclear transition | millions of electronvolts |

The third row exceeds the second by eight orders of magnitude, so no condition attainable on the surface of a planet modifies the speed of the decay appreciably.

| Condition | Effect measured on the decay constant |
|---|---|
| temperature up to a thousand degrees | none measurable |
| pressure up to thousands of atmospheres | none measurable |
| chemical state of the element | variations below one per cent in a few particular cases |
| complete ionisation in an accelerator | large variations, a condition unattainable in nature |

The third row gathers the only known exceptions, which concern decays by electron capture and stay negligible for the systems used in geochronology.

| Consequence for the dating | Content |
|---|---|
| the clock starts at the closure of the system | crystallisation or cooling |
| the pace stays constant for the whole history | no environmental correction |
| the age measured is an interval of time | between the closure and today |

The third row contains the clarification that the notebook of the ages requires in every deposit: a dating measures the time elapsed since a defined physical event, and saying which event that is forms part of the result.

## What is really dated {#davvero}

| Material | Event dated |
|---|---|
| lava flow | cooling below the closure temperature |
| zircon in a sedimentary rock | crystallisation in the magma of origin |
| carbonate crust | precipitation of the carbonate |
| organic remain | death of the organism |
| metamorphic rock | last heating above the closure |

The second row carries the distinction that Haraldsen recalls at every sampling: a zircon found in a sandstone dates the magma from which it was born, which can precede the deposition of the sandstone by billions of years.

| Relation between the two events | Consequence |
|---|---|
| age of the mineral greater than the age of the deposit | always |
| age of the mineral equal to the age of the deposit | only for minerals grown in place |
| age of the deposit derivable from the mineral | as an upper limit |

The third row describes the correct use: the youngest zircon of a sandstone sets the limit beyond which the deposition cannot have happened, and nothing more.

Mbeki notes that this distinction is the origin of half of the dating errors corrected by the programme in the first two seasons, and the notebook of the ages reserves a column for the event dated beside that of the number.

## The uncertainties declared {#incertezze}

Every age in the notebook carries an uncertainty, and the programme distinguishes three components of it.

| Component | Origin | Typical extent |
|---|---|---|
| uncertainty of measurement | spectrometer and preparation | 0.5-2 per cent |
| uncertainty on the decay constant | laboratory experiments | 0.1-1 per cent |
| uncertainty on the initial daughter | assumption about the starting composition | variable, even over 10 per cent |

The third row dominates for the ancient rocks dated with a single mineral, and it is precisely the component that the isochron method eliminates by measuring the initial daughter instead of assuming it.

| Age deposited | Uncertainty declared |
|---|---|
| flow of the eastern plain | 14.0 ± 0.3 million years |
| flow of the northern escarpment | 740 ± 12 million years |
| zircon of the high outcrop | 3.42 ± 0.02 billion years |
| meteorite of the southern field | 4.55 ± 0.01 billion years |

The last row carries the lowest relative uncertainty of the list, equal to two parts in a thousand, because the meteorites contain little initial lead and therefore offer the most favourable case for the uranium-lead system. The notebook reports beside each age the number of minerals measured, because a small uncertainty derived from a single crystal describes the precision of the instrument instead of the reliability of the age.

## Questions {#esercizi}

::: esercizio One half-life [base]
What does a ratio between daughter and parent equal to one indicate?
>>> soluzione
That exactly one half-life has elapsed, because half of the initial parent nuclei has decayed and has produced as many daughter nuclei.
:::

::: esercizio Loss of daughter [medio]
Why does the loss of daughter nuclide produce an age that is too young?
>>> soluzione
Because the age is derived from the ratio between daughter and parent: if part of the daughter has left the system, the ratio measured is lower than the one accumulated, and the formula gives back a time smaller than the real one.
:::

::: esercizio The limit of the ten half-lives [avanzato]
Why does every system become unusable after about ten half-lives?
>>> soluzione
Because the parent remaining falls to a thousandth of the initial value. The measurement of so small a quantity carries a large relative uncertainty, which passes amplified to the age through the logarithm, and small errors of measurement or traces of contamination produce enormous differences of age.
:::
