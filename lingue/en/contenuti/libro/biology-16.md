---
unit: biology-16
titolo: The first traces of life and geological time
sottotitolo: Radiometric dating, zircons, stromatolites, carbon isotopes and the debates on the oldest fossils
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §6.4, 7.3, 7.5; J. R. Morris et al., Biology: How Life Works, 2nd ed., §23.3, 26.6
---

## Before you start {#apertura}

In 1862 William Thomson, the future Lord Kelvin, calculated the age of the Earth by assuming that it had been born as a sphere of molten rock and that since then it had cooled by conduction. He obtained a value between twenty and four hundred million years, too little for the slow evolution imagined by Darwin, who was troubled by it. Kelvin’s calculations were correct; his model overlooked a source of heat that nobody knew of, radioactivity, discovered by Henri Becquerel in 1896. A few years later radioactivity also supplied the method for measuring deep time. In 1907 Bertram Boltwood dated some rocks by measuring the lead produced by the decay of uranium and found ages between about four hundred million and over two billion years.

Today we know that the Earth is about $4.54$ billion years old and that the first certain traces of life are about $3.5$ billion years old: life occupies at least three quarters of the history of the planet. How certain, however, is a trace of life so ancient? Rocks of that age are rare, deformed, heated, crossed by fluids that have altered their chemistry. Structures that look like fossils may have formed without life, and molecules that look ancient may be recent contamination. The study of the first traces of life is an investigation in which every piece of evidence has to be examined with suspicion, and it is the same type of investigation that probes will have to carry out on Mars.

This chapter explains how rocks are dated by radioactive decay, presents the geological time scale and the oldest minerals, describes the three main families of evidence for ancient life, that is, carbon isotopes, stromatolites and microfossils, and reconstructs the debates on the oldest evidence.

::: obiettivi
- use the law of radioactive decay and calculate the age of a sample from the ratio of daughter isotope to parent isotope;
- choose the radiometric system suited to a time interval and discuss its assumptions;
- describe the geological time scale and the oldest minerals and rocks;
- calculate and interpret the value $\delta^{13}\mathrm C$ of a sample;
- describe stromatolites and microfossils and the criteria for recognising their biological origin;
- discuss the oldest evidence of life and the reasons for the debates that accompany it.
:::

The chapter uses the radioactive decay of the chapter [Photons and quantised energy](unit:physics-25), the isotopes of the chapter [Atoms, isotopes and average mass](unit:chemistry-02) and the isotope ratios of meteorites of the chapter [Meteorites, comets and asteroid samples](unit:biology-05).

## Radioactive decay as a clock {#decadimento}

A radioactive nucleus turns into another nucleus at an entirely random instant, while a population of many identical nuclei decays predictably: in every interval of time a fixed fraction of the nuclei still present is transformed. The number $P$ of parent nuclei therefore follows the exponential law

$$P(t)=P_0\,\mathrm e^{-\lambda t},$$

where $\lambda$ is the decay constant. The **half-life** $t_{1/2}$ is the time in which the nuclei fall to half, and is $t_{1/2}=\ln2/\lambda$. After one half-life half of the parents remain, after two a quarter, after three an eighth. The half-life is in practice independent of the temperature, of the pressure and of the chemical state of the element, and this is why it is a reliable clock.

Every parent nucleus that decays becomes a **daughter** nucleus. If a mineral formed without daughters and since then has neither lost nor gained atoms of either, the number of daughters is $D=P_0-P$, and the ratio of daughters to parents grows in time (figure 1).

::: figura decadimento
{"w":860,"h":290,"items":[{"t":"axes","o":[80,250],"x":[760,"time, in half-lives"],"y":[240,"fraction of the nuclei"],"sx":100,"sy":200,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"]],"yt":[[0,"0"],[0.25,"0.25"],[0.5,"0.50"],[0.75,"0.75"],[1,"1"]]},{"t":"plot","o":[80,250],"sx":100,"sy":200,"pts":[[0,1],[0.02,0.9862327],[0.04,0.9726549],[0.06,0.9592641],[0.08,0.9460576],[0.1,0.933033],[0.12,0.9201877],[0.14,0.9075192],[0.16,0.8950251],[0.18,0.882703],[0.2,0.8705506],[0.22,0.8585654],[0.24,0.8467453],[0.26,0.8350879],[0.28,0.823591],[0.3,0.8122524],[0.32,0.8010699],[0.34,0.7900413],[0.36,0.7791646],[0.38,0.7684376],[0.4,0.7578583],[0.42,0.7474246],[0.44,0.7371346],[0.46,0.7269863],[0.48,0.7169776],[0.5,0.7071068],[0.52,0.6973718],[0.54,0.6877709],[0.56,0.6783022],[0.58,0.6689638],[0.6,0.659754],[0.62,0.6506709],[0.64,0.6417129],[0.66,0.6328783],[0.68,0.6241653],[0.7,0.6155722],[0.72,0.6070974],[0.74,0.5987394],[0.76,0.5904963],[0.78,0.5823668],[0.8,0.5743492],[0.82,0.5664419],[0.84,0.5586436],[0.86,0.5509526],[0.88,0.5433674],[0.9,0.5358867],[0.92,0.528509],[0.94,0.5212329],[0.96,0.5140569],[0.98,0.5069797],[1,0.5],[1.02,0.4931164],[1.04,0.4863275],[1.06,0.4796321],[1.08,0.4730288],[1.1,0.4665165],[1.12,0.4600938],[1.14,0.4537596],[1.16,0.4475125],[1.18,0.4413515],[1.2,0.4352753],[1.22,0.4292827],[1.24,0.4233727],[1.26,0.417544],[1.28,0.4117955],[1.3,0.4061262],[1.32,0.4005349],[1.34,0.3950207],[1.36,0.3895823],[1.38,0.3842188],[1.4,0.3789291],[1.42,0.3737123],[1.44,0.3685673],[1.46,0.3634931],[1.48,0.3584888],[1.5,0.3535534],[1.52,0.3486859],[1.54,0.3438855],[1.56,0.3391511],[1.58,0.3344819],[1.6,0.329877],[1.62,0.3253355],[1.64,0.3208565],[1.66,0.3164391],[1.68,0.3120826],[1.7,0.3077861],[1.72,0.3035487],[1.74,0.2993697],[1.76,0.2952482],[1.78,0.2911834],[1.8,0.2871746],[1.82,0.283221],[1.84,0.2793218],[1.86,0.2754763],[1.88,0.2716837],[1.9,0.2679434],[1.92,0.2642545],[1.94,0.2606164],[1.96,0.2570285],[1.98,0.2534899],[2,0.25],[2.02,0.2465582],[2.04,0.2431637],[2.06,0.239816],[2.08,0.2365144],[2.1,0.2332582],[2.12,0.2300469],[2.14,0.2268798],[2.16,0.2237563],[2.18,0.2206757],[2.2,0.2176376],[2.22,0.2146414],[2.24,0.2116863],[2.26,0.208772],[2.28,0.2058978],[2.3,0.2030631],[2.32,0.2002675],[2.34,0.1975103],[2.36,0.1947911],[2.38,0.1921094],[2.4,0.1894646],[2.42,0.1868562],[2.44,0.1842837],[2.46,0.1817466],[2.48,0.1792444],[2.5,0.1767767],[2.52,0.174343],[2.54,0.1719427],[2.56,0.1695755],[2.58,0.1672409],[2.6,0.1649385],[2.62,0.1626677],[2.64,0.1604282],[2.66,0.1582196],[2.68,0.1560413],[2.7,0.1538931],[2.72,0.1517744],[2.74,0.1496848],[2.76,0.1476241],[2.78,0.1455917],[2.8,0.1435873],[2.82,0.1416105],[2.84,0.1396609],[2.86,0.1377381],[2.88,0.1358419],[2.9,0.1339717],[2.92,0.1321273],[2.94,0.1303082],[2.96,0.1285142],[2.98,0.1267449],[3,0.125],[3.02,0.1232791],[3.04,0.1215819],[3.06,0.119908],[3.08,0.1182572],[3.1,0.1166291],[3.12,0.1150235],[3.14,0.1134399],[3.16,0.1118781],[3.18,0.1103379],[3.2,0.1088188],[3.22,0.1073207],[3.24,0.1058432],[3.26,0.104386],[3.28,0.1029489],[3.3,0.1015315],[3.32,0.1001337],[3.34,0.0987552],[3.36,0.0973956],[3.38,0.0960547],[3.4,0.0947323],[3.42,0.0934281],[3.44,0.0921418],[3.46,0.0908733],[3.48,0.0896222],[3.5,0.0883883],[3.52,0.0871715],[3.54,0.0859714],[3.56,0.0847878],[3.58,0.0836205],[3.6,0.0824692],[3.62,0.0813339],[3.64,0.0802141],[3.66,0.0791098],[3.68,0.0780207],[3.7,0.0769465],[3.72,0.0758872],[3.74,0.0748424],[3.76,0.073812],[3.78,0.0727958],[3.8,0.0717936],[3.82,0.0708052],[3.84,0.0698304],[3.86,0.0688691],[3.88,0.0679209],[3.9,0.0669858],[3.92,0.0660636],[3.94,0.0651541],[3.96,0.0642571],[3.98,0.0633725],[4,0.0625],[4.02,0.0616395],[4.04,0.0607909],[4.06,0.059954],[4.08,0.0591286],[4.1,0.0583146],[4.12,0.0575117],[4.14,0.0567199],[4.16,0.0559391],[4.18,0.0551689],[4.2,0.0544094],[4.22,0.0536603],[4.24,0.0529216],[4.26,0.052193],[4.28,0.0514744],[4.3,0.0507658],[4.32,0.0500669],[4.34,0.0493776],[4.36,0.0486978],[4.38,0.0480273],[4.4,0.0473661],[4.42,0.046714],[4.44,0.0460709],[4.46,0.0454366],[4.48,0.0448111],[4.5,0.0441942],[4.52,0.0435857],[4.54,0.0429857],[4.56,0.0423939],[4.58,0.0418102],[4.6,0.0412346],[4.62,0.0406669],[4.64,0.0401071],[4.66,0.0395549],[4.68,0.0390103],[4.7,0.0384733],[4.72,0.0379436],[4.74,0.0374212],[4.76,0.036906],[4.78,0.0363979],[4.8,0.0358968],[4.82,0.0354026],[4.84,0.0349152],[4.86,0.0344345],[4.88,0.0339605],[4.9,0.0334929],[4.92,0.0330318],[4.94,0.0325771],[4.96,0.0321286],[4.98,0.0316862],[5,0.03125]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":100,"sy":200,"pts":[[0,0],[0.02,0.0137673],[0.04,0.0273451],[0.06,0.0407359],[0.08,0.0539424],[0.1,0.066967],[0.12,0.0798123],[0.14,0.0924808],[0.16,0.1049749],[0.18,0.117297],[0.2,0.1294494],[0.22,0.1414346],[0.24,0.1532547],[0.26,0.1649121],[0.28,0.176409],[0.3,0.1877476],[0.32,0.1989301],[0.34,0.2099587],[0.36,0.2208354],[0.38,0.2315624],[0.4,0.2421417],[0.42,0.2525754],[0.44,0.2628654],[0.46,0.2730137],[0.48,0.2830224],[0.5,0.2928932],[0.52,0.3026282],[0.54,0.3122291],[0.56,0.3216978],[0.58,0.3310362],[0.6,0.340246],[0.62,0.3493291],[0.64,0.3582871],[0.66,0.3671217],[0.68,0.3758347],[0.7,0.3844278],[0.72,0.3929026],[0.74,0.4012606],[0.76,0.4095037],[0.78,0.4176332],[0.8,0.4256508],[0.82,0.4335581],[0.84,0.4413564],[0.86,0.4490474],[0.88,0.4566326],[0.9,0.4641133],[0.92,0.471491],[0.94,0.4787671],[0.96,0.4859431],[0.98,0.4930203],[1,0.5],[1.02,0.5068836],[1.04,0.5136725],[1.06,0.5203679],[1.08,0.5269712],[1.1,0.5334835],[1.12,0.5399062],[1.14,0.5462404],[1.16,0.5524875],[1.18,0.5586485],[1.2,0.5647247],[1.22,0.5707173],[1.24,0.5766273],[1.26,0.582456],[1.28,0.5882045],[1.3,0.5938738],[1.32,0.5994651],[1.34,0.6049793],[1.36,0.6104177],[1.38,0.6157812],[1.4,0.6210709],[1.42,0.6262877],[1.44,0.6314327],[1.46,0.6365069],[1.48,0.6415112],[1.5,0.6464466],[1.52,0.6513141],[1.54,0.6561145],[1.56,0.6608489],[1.58,0.6655181],[1.6,0.670123],[1.62,0.6746645],[1.64,0.6791435],[1.66,0.6835609],[1.68,0.6879174],[1.7,0.6922139],[1.72,0.6964513],[1.74,0.7006303],[1.76,0.7047518],[1.78,0.7088166],[1.8,0.7128254],[1.82,0.716779],[1.84,0.7206782],[1.86,0.7245237],[1.88,0.7283163],[1.9,0.7320566],[1.92,0.7357455],[1.94,0.7393836],[1.96,0.7429715],[1.98,0.7465101],[2,0.75],[2.02,0.7534418],[2.04,0.7568363],[2.06,0.760184],[2.08,0.7634856],[2.1,0.7667418],[2.12,0.7699531],[2.14,0.7731202],[2.16,0.7762437],[2.18,0.7793243],[2.2,0.7823624],[2.22,0.7853586],[2.24,0.7883137],[2.26,0.791228],[2.28,0.7941022],[2.3,0.7969369],[2.32,0.7997325],[2.34,0.8024897],[2.36,0.8052089],[2.38,0.8078906],[2.4,0.8105354],[2.42,0.8131438],[2.44,0.8157163],[2.46,0.8182534],[2.48,0.8207556],[2.5,0.8232233],[2.52,0.825657],[2.54,0.8280573],[2.56,0.8304245],[2.58,0.8327591],[2.6,0.8350615],[2.62,0.8373323],[2.64,0.8395718],[2.66,0.8417804],[2.68,0.8439587],[2.7,0.8461069],[2.72,0.8482256],[2.74,0.8503152],[2.76,0.8523759],[2.78,0.8544083],[2.8,0.8564127],[2.82,0.8583895],[2.84,0.8603391],[2.86,0.8622619],[2.88,0.8641581],[2.9,0.8660283],[2.92,0.8678727],[2.94,0.8696918],[2.96,0.8714858],[2.98,0.8732551],[3,0.875],[3.02,0.8767209],[3.04,0.8784181],[3.06,0.880092],[3.08,0.8817428],[3.1,0.8833709],[3.12,0.8849765],[3.14,0.8865601],[3.16,0.8881219],[3.18,0.8896621],[3.2,0.8911812],[3.22,0.8926793],[3.24,0.8941568],[3.26,0.895614],[3.28,0.8970511],[3.3,0.8984685],[3.32,0.8998663],[3.34,0.9012448],[3.36,0.9026044],[3.38,0.9039453],[3.4,0.9052677],[3.42,0.9065719],[3.44,0.9078582],[3.46,0.9091267],[3.48,0.9103778],[3.5,0.9116117],[3.52,0.9128285],[3.54,0.9140286],[3.56,0.9152122],[3.58,0.9163795],[3.6,0.9175308],[3.62,0.9186661],[3.64,0.9197859],[3.66,0.9208902],[3.68,0.9219793],[3.7,0.9230535],[3.72,0.9241128],[3.74,0.9251576],[3.76,0.926188],[3.78,0.9272042],[3.8,0.9282064],[3.82,0.9291948],[3.84,0.9301696],[3.86,0.9311309],[3.88,0.9320791],[3.9,0.9330142],[3.92,0.9339364],[3.94,0.9348459],[3.96,0.9357429],[3.98,0.9366275],[4,0.9375],[4.02,0.9383605],[4.04,0.9392091],[4.06,0.940046],[4.08,0.9408714],[4.1,0.9416854],[4.12,0.9424883],[4.14,0.9432801],[4.16,0.9440609],[4.18,0.9448311],[4.2,0.9455906],[4.22,0.9463397],[4.24,0.9470784],[4.26,0.947807],[4.28,0.9485256],[4.3,0.9492342],[4.32,0.9499331],[4.34,0.9506224],[4.36,0.9513022],[4.38,0.9519727],[4.4,0.9526339],[4.42,0.953286],[4.44,0.9539291],[4.46,0.9545634],[4.48,0.9551889],[4.5,0.9558058],[4.52,0.9564143],[4.54,0.9570143],[4.56,0.9576061],[4.58,0.9581898],[4.6,0.9587654],[4.62,0.9593331],[4.64,0.9598929],[4.66,0.9604451],[4.68,0.9609897],[4.7,0.9615267],[4.72,0.9620564],[4.74,0.9625788],[4.76,0.963094],[4.78,0.9636021],[4.8,0.9641032],[4.82,0.9645974],[4.84,0.9650848],[4.86,0.9655655],[4.88,0.9660395],[4.9,0.9665071],[4.92,0.9669682],[4.94,0.9674229],[4.96,0.9678714],[4.98,0.9683138],[5,0.96875]],"c":"force","w":2.6},{"t":"line","p":[180,250,180,150],"c":"muted","w":1,"dash":true},{"t":"line","p":[280,250,280,100],"c":"muted","w":1,"dash":true},{"t":"line","p":[380,250,380,75],"c":"muted","w":1,"dash":true},{"t":"circle","p":[180,150,5],"c":"force4"},{"t":"text","p":[200,154],"s":"parents = daughters","c":"force4","size":11,"a":"start"},{"t":"circle","p":[280,200,4],"c":"force2"},{"t":"circle","p":[280,100,4],"c":"force"},{"t":"text","p":[288,192],"s":"1/4","c":"force2","size":11,"a":"start"},{"t":"text","p":[288,116],"s":"3/4","c":"force","size":11,"a":"start"},{"t":"circle","p":[380,225,4],"c":"force2"},{"t":"text","p":[388,217],"s":"1/8","c":"force2","size":11,"a":"start"},{"t":"text","p":[540,229.8],"s":"parents P","c":"force2","size":12},{"t":"text","p":[540,76.2],"s":"daughters D","c":"force","size":12}]}
---
Fraction of parent nuclei and of daughter nuclei in a closed system, as a function of the time measured in half-lives. After one half-life parents and daughters are equal in number; after two the daughters are three times the parents.
:::

::: legge Radiometric age
In a closed system, without daughters at the beginning, we have $P_0/P=1+D/P=\mathrm e^{\lambda t}$, and the age is

$$t=\frac{t_{1/2}}{\ln2}\,\ln\left(1+\frac DP\right).$$
:::

If the ratio of daughters to parents is $1$, the age is exactly one half-life; if it is $3$, two half-lives; if it is $7$, three. The relation is logarithmic, and the sensitivity of the method is greatest when the age is of the order of the half-life (figure 2). This is why the system suited to the time interval to be measured is chosen. The formula holds as it stands when every decay of the parent produces the daughter measured. Potassium-40 is an exception: only about $11\%$ of its decays produce argon-40, while the others produce calcium-40, which cannot be told apart from the calcium already present in the rock; in the potassium-argon method the measured ratio must therefore be divided by this fraction before the formula is applied.

| System | Half-life | Typical use |
|---|---|---|
| carbon-14 → nitrogen-14 | $5730$ years | organic remains up to about $50{,}000$ years |
| potassium-40 → argon-40 | $1.25$ billion years | volcanic rocks (with a correction) |
| uranium-235 → lead-207 | $0.704$ billion years | zircons |
| uranium-238 → lead-206 | $4.47$ billion years | zircons, meteorites |
| rubidium-87 → strontium-87 | $49.6$ billion years | ancient rocks, isochrons |

::: figura eta
{"w":740,"h":305,"items":[{"t":"axes","o":[80,270],"x":[640,"daughter/parent ratio D/P"],"y":[250,"age, billions of years"],"sx":230,"sy":30,"xt":[[0,"0"],[0.5,"0.5"],[1,"1"],[1.5,"1.5"],[2,"2"]],"yt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"],[7,"7"]]},{"t":"plot","o":[80,270],"sx":230,"sy":30,"pts":[[0,0],[0.01,0.0641394],[0.02,0.127647],[0.03,0.1905349],[0.04,0.2528152],[0.05,0.3144995],[0.06,0.3755991],[0.07,0.436125],[0.08,0.4960879],[0.09,0.5554981],[0.1,0.6143657],[0.11,0.6727006],[0.12,0.7305123],[0.13,0.7878101],[0.14,0.8446031],[0.15,0.9009001],[0.16,0.9567096],[0.17,1.0120401],[0.18,1.0668997],[0.19,1.1212963],[0.2,1.1752377],[0.21,1.2287315],[0.22,1.281785],[0.23,1.3344054],[0.24,1.3865997],[0.25,1.4383747],[0.26,1.4897372],[0.27,1.5406937],[0.28,1.5912505],[0.29,1.6414139],[0.3,1.6911899],[0.31,1.7405845],[0.32,1.7896035],[0.33,1.8382525],[0.34,1.886537],[0.35,1.9344626],[0.36,1.9820345],[0.37,2.0292579],[0.38,2.0761378],[0.39,2.1226793],[0.4,2.1688871],[0.41,2.214766],[0.42,2.2603207],[0.43,2.3055557],[0.44,2.3504755],[0.45,2.3950844],[0.46,2.4393867],[0.47,2.4833866],[0.48,2.5270882],[0.49,2.5704955],[0.5,2.6136125],[0.51,2.6564429],[0.52,2.6989907],[0.53,2.7412594],[0.54,2.7832528],[0.55,2.8249744],[0.56,2.8664277],[0.57,2.9076161],[0.58,2.9485429],[0.59,2.9892116],[0.6,3.0296253],[0.61,3.0697872],[0.62,3.1097004],[0.63,3.1493679],[0.64,3.1887929],[0.65,3.2279782],[0.66,3.2669267],[0.67,3.3056413],[0.68,3.3441248],[0.69,3.3823799],[0.7,3.4204092],[0.71,3.4582156],[0.72,3.4958015],[0.73,3.5331695],[0.74,3.5703221],[0.75,3.6072618],[0.76,3.643991],[0.77,3.6805121],[0.78,3.7168275],[0.79,3.7529394],[0.8,3.7888502],[0.81,3.824562],[0.82,3.860077],[0.83,3.8953974],[0.84,3.9305254],[0.85,3.9654629],[0.86,4.0002121],[0.87,4.034775],[0.88,4.0691535],[0.89,4.1033497],[0.9,4.1373654],[0.91,4.1712025],[0.92,4.204863],[0.93,4.2383486],[0.94,4.2716611],[0.95,4.3048024],[0.96,4.3377741],[0.97,4.3705781],[0.98,4.4032159],[0.99,4.4356893],[1,4.468],[1.01,4.5001495],[1.02,4.5321394],[1.03,4.5639714],[1.04,4.595647],[1.05,4.6271676],[1.06,4.6585349],[1.07,4.6897503],[1.08,4.7208152],[1.09,4.7517311],[1.1,4.7824995],[1.11,4.8131217],[1.12,4.8435991],[1.13,4.8739331],[1.14,4.904125],[1.15,4.9341762],[1.16,4.9640879],[1.17,4.9938615],[1.18,5.0234981],[1.19,5.0529991],[1.2,5.0823657],[1.21,5.1115992],[1.22,5.1407006],[1.23,5.1696713],[1.24,5.1985123],[1.25,5.2272249],[1.26,5.2558101],[1.27,5.2842692],[1.28,5.3126031],[1.29,5.3408131],[1.3,5.3689001],[1.31,5.3968653],[1.32,5.4247096],[1.33,5.4524342],[1.34,5.4800401],[1.35,5.5075283],[1.36,5.5348997],[1.37,5.5621554],[1.38,5.5892963],[1.39,5.6163234],[1.4,5.6432377],[1.41,5.6700401],[1.42,5.6967315],[1.43,5.7233128],[1.44,5.749785],[1.45,5.7761489],[1.46,5.8024054],[1.47,5.8285553],[1.48,5.8545997],[1.49,5.8805392],[1.5,5.9063747],[1.51,5.9321071],[1.52,5.9577372],[1.53,5.9832658],[1.54,6.0086937],[1.55,6.0340217],[1.56,6.0592505],[1.57,6.084381],[1.58,6.1094139],[1.59,6.13435],[1.6,6.1591899],[1.61,6.1839345],[1.62,6.2085845],[1.63,6.2331406],[1.64,6.2576035],[1.65,6.2819739],[1.66,6.3062525],[1.67,6.33044],[1.68,6.354537],[1.69,6.3785444],[1.7,6.4024626],[1.71,6.4262925],[1.72,6.4500345],[1.73,6.4736894],[1.74,6.4972579],[1.75,6.5207405],[1.76,6.5441378],[1.77,6.5674505],[1.78,6.5906793],[1.79,6.6138246],[1.8,6.6368871],[1.81,6.6598673],[1.82,6.682766],[1.83,6.7055836],[1.84,6.7283207],[1.85,6.7509779],[1.86,6.7735557],[1.87,6.7960547],[1.88,6.8184755],[1.89,6.8408185],[1.9,6.8630844],[1.91,6.8852736],[1.92,6.9073867],[1.93,6.9294242],[1.94,6.9513866],[1.95,6.9732744],[1.96,6.9950882],[1.97,7.0168284],[1.98,7.0384955],[1.99,7.06009],[2,7.0816125]],"c":"force2","w":2.6},{"t":"line","p":[310,136,80,136],"c":"muted","w":1,"dash":true},{"t":"circle","p":[310,136,5],"c":"force2"},{"t":"plot","o":[80,270],"sx":230,"sy":30,"pts":[[0,0],[0.01,0.0101061],[0.02,0.0201127],[0.03,0.0300216],[0.04,0.0398348],[0.05,0.0495541],[0.06,0.0591812],[0.07,0.068718],[0.08,0.078166],[0.09,0.087527],[0.1,0.0968025],[0.11,0.105994],[0.12,0.1151031],[0.13,0.1241312],[0.14,0.1330798],[0.15,0.1419502],[0.16,0.1507439],[0.17,0.159462],[0.18,0.1681059],[0.19,0.1766769],[0.2,0.1851762],[0.21,0.193605],[0.22,0.2019643],[0.23,0.2102555],[0.24,0.2184794],[0.25,0.2266374],[0.26,0.2347303],[0.27,0.2427593],[0.28,0.2507252],[0.29,0.2586292],[0.3,0.2664722],[0.31,0.274255],[0.32,0.2819787],[0.33,0.2896441],[0.34,0.297252],[0.35,0.3048034],[0.36,0.3122991],[0.37,0.3197398],[0.38,0.3271265],[0.39,0.3344598],[0.4,0.3417405],[0.41,0.3489694],[0.42,0.3561472],[0.43,0.3632747],[0.44,0.3703524],[0.45,0.3773812],[0.46,0.3843617],[0.47,0.3912946],[0.48,0.3981804],[0.49,0.4050199],[0.5,0.4118136],[0.51,0.4185622],[0.52,0.4252662],[0.53,0.4319263],[0.54,0.438543],[0.55,0.4451168],[0.56,0.4516484],[0.57,0.4581382],[0.58,0.4645869],[0.59,0.4709948],[0.6,0.4773626],[0.61,0.4836907],[0.62,0.4899796],[0.63,0.4962299],[0.64,0.5024419],[0.65,0.5086161],[0.66,0.514753],[0.67,0.5208531],[0.68,0.5269167],[0.69,0.5329444],[0.7,0.5389365],[0.71,0.5448934],[0.72,0.5508156],[0.73,0.5567035],[0.74,0.5625575],[0.75,0.5683779],[0.76,0.5741651],[0.77,0.5799195],[0.78,0.5856416],[0.79,0.5913315],[0.8,0.5969898],[0.81,0.6026167],[0.82,0.6082127],[0.83,0.6137779],[0.84,0.6193129],[0.85,0.6248178],[0.86,0.630293],[0.87,0.6357389],[0.88,0.6411558],[0.89,0.6465439],[0.9,0.6519036],[0.91,0.6572351],[0.92,0.6625388],[0.93,0.667815],[0.94,0.6730639],[0.95,0.6782858],[0.96,0.683481],[0.97,0.6886497],[0.98,0.6937923],[0.99,0.698909],[1,0.704],[1.01,0.7090656],[1.02,0.7141061],[1.03,0.7191217],[1.04,0.7241127],[1.05,0.7290792],[1.06,0.7340216],[1.07,0.7389401],[1.08,0.7438348],[1.09,0.7487061],[1.1,0.7535541],[1.11,0.7583791],[1.12,0.7631812],[1.13,0.7679608],[1.14,0.772718],[1.15,0.777453],[1.16,0.782166],[1.17,0.7868573],[1.18,0.791527],[1.19,0.7961753],[1.2,0.8008025],[1.21,0.8054086],[1.22,0.809994],[1.23,0.8145588],[1.24,0.8191031],[1.25,0.8236272],[1.26,0.8281312],[1.27,0.8326154],[1.28,0.8370798],[1.29,0.8415247],[1.3,0.8459502],[1.31,0.8503566],[1.32,0.8547439],[1.33,0.8591123],[1.34,0.863462],[1.35,0.8677932],[1.36,0.8721059],[1.37,0.8764005],[1.38,0.8806769],[1.39,0.8849355],[1.4,0.8891762],[1.41,0.8933993],[1.42,0.897605],[1.43,0.9017932],[1.44,0.9059643],[1.45,0.9101184],[1.46,0.9142555],[1.47,0.9183758],[1.48,0.9224794],[1.49,0.9265666],[1.5,0.9306374],[1.51,0.9346919],[1.52,0.9387303],[1.53,0.9427527],[1.54,0.9467593],[1.55,0.9507501],[1.56,0.9547252],[1.57,0.9586849],[1.58,0.9626292],[1.59,0.9665583],[1.6,0.9704722],[1.61,0.9743711],[1.62,0.978255],[1.63,0.9821242],[1.64,0.9859787],[1.65,0.9898186],[1.66,0.9936441],[1.67,0.9974552],[1.68,1.001252],[1.69,1.0050347],[1.7,1.0088034],[1.71,1.0125582],[1.72,1.0162991],[1.73,1.0200263],[1.74,1.0237398],[1.75,1.0274399],[1.76,1.0311265],[1.77,1.0347997],[1.78,1.0384598],[1.79,1.0421066],[1.8,1.0457405],[1.81,1.0493614],[1.82,1.0529694],[1.83,1.0565646],[1.84,1.0601472],[1.85,1.0637172],[1.86,1.0672747],[1.87,1.0708197],[1.88,1.0743524],[1.89,1.0778729],[1.9,1.0813812],[1.91,1.0848775],[1.92,1.0883617],[1.93,1.0918341],[1.94,1.0952946],[1.95,1.0987433],[1.96,1.1021804],[1.97,1.1056059],[1.98,1.1090199],[1.99,1.1124224],[2,1.1158136]],"c":"force","w":2.6},{"t":"line","p":[310,248.9,80,248.9],"c":"muted","w":1,"dash":true},{"t":"circle","p":[310,248.9,5],"c":"force"},{"t":"line","p":[310,270,310,136],"c":"muted","w":1,"dash":true},{"t":"text","p":[318,128],"s":"t = 4.47","c":"force2","size":11,"a":"start"},{"t":"text","p":[318,238.9],"s":"t = 0.70","c":"force","size":11,"a":"start"},{"t":"text","p":[534,45.6],"s":"uranium-238","c":"force2","size":12,"a":"end"},{"t":"text","p":[534,224.5],"s":"uranium-235","c":"force","size":12,"a":"end"}]}
---
Age of a sample as a function of the ratio of daughters to parents, for uranium-235 and for uranium-238. For the same ratio, the age is proportional to the half-life; the point at which the ratio is $1$ corresponds to one half-life.
:::

The method makes two assumptions, which must be checked case by case. The first is that the system has stayed closed: a heated mineral can lose argon, which is a gas, and grow younger; one crossed by fluids can lose uranium or gain lead. The second is that there were no daughters at the beginning, or that their amount is known. To deal with both geologists use several systems on the same sample and the **isochron method**, which compares several minerals of the same rock and obtains from their arrangement on a graph both the age and the initial amount of daughters.

The preferred mineral for the oldest ages is **zircon**, a zirconium silicate that is very resistant to alteration. When it crystallises it accepts uranium in its lattice and excludes lead almost completely, so that the lead measured today is almost all radiogenic. Uranium has two radioactive isotopes, $^{238}\mathrm U$ and $^{235}\mathrm U$, which decay into two different isotopes of lead, $^{206}\mathrm{Pb}$ and $^{207}\mathrm{Pb}$, with different half-lives: a single grain therefore supplies two independent clocks, and if the two ages coincide there is a strong guarantee that the system has stayed closed.

::: storia The age of the Earth
In 1956 Clair Patterson measured the isotopes of lead in some meteorites, fragments of asteroids formed with the Earth and chemically isolated since then, and obtained an age of $4.55$ billion years, with an uncertainty of seventy million. To obtain clean measurements he had to eliminate the lead that contaminated every surface of the laboratory, and he discovered in this way that leaded petrol had contaminated the whole planet; his battle contributed to the ban on that fuel. Today the oldest solids of the Solar System, inclusions of calcium- and aluminium-rich minerals present in some meteorites, are dated to $4.5673$ billion years, and the Earth completed its growth within about a hundred million years of that date.
:::

## The isochron method {#isocrona}

The age formula presupposes that there were no daughters at the beginning. For the rubidium-strontium system this assumption is always false: every rock contains from its formation a little strontium-87 inherited from the magma. The isochron method removes the problem with a simple geometrical idea. Several minerals of the same rock are measured, which separated from the same magma at the same moment. All received strontium with the same isotopic composition, because chemical processes hardly distinguish the isotopes of the same element. Each, however, received a different amount of rubidium, because rubidium and strontium are different elements and are shared out differently among the minerals.

To avoid having to know the absolute amounts, everything is divided by strontium-86, a stable isotope that is not produced by any decay. For every mineral we then have

$$\begin{aligned}\left(\frac{^{87}\mathrm{Sr}}{^{86}\mathrm{Sr}}\right)_{\!\text{today}}&=\left(\frac{^{87}\mathrm{Sr}}{^{86}\mathrm{Sr}}\right)_{\!0}\\&\quad+\frac{^{87}\mathrm{Rb}}{^{86}\mathrm{Sr}}\left(\mathrm e^{\lambda t}-1\right).\end{aligned}$$

This is the equation of a straight line. Plotting for every mineral the ratio $^{87}\mathrm{Sr}/^{86}\mathrm{Sr}$ against the ratio $^{87}\mathrm{Rb}/^{86}\mathrm{Sr}$, the points lie along a straight line, called an **isochron** because it joins samples of the same age (figure 3). The intercept is the initial composition of the strontium; the slope $m$ is $\mathrm e^{\lambda t}-1$, and the age is obtained as

$$t=\frac{t_{1/2}}{\ln2}\,\ln(1+m).$$

::: figura isocrona
{"w":740,"h":305,"items":[{"t":"axes","o":[90,270],"x":[640,"rubidium-87 / strontium-86"],"y":[250,"strontium-87 / strontium-86"],"sx":150,"sy":1100,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"]],"yt":[[0.02,"0.70"],[0.07,"0.75"],[0.12,"0.80"],[0.17,"0.85"]]},{"t":"plot","o":[90,270],"sx":150,"sy":1100,"pts":[[0,0.0205],[3.3,0.18583]],"c":"force2","w":2.4},{"t":"plot","o":[90,270],"sx":150,"sy":1100,"pts":[[0,0.0205],[3.3,0.0205]],"c":"muted","w":1.4,"dash":true},{"t":"circle","p":[105,247.5,4],"c":"muted"},{"t":"circle","p":[105,241.9,5],"c":"force2"},{"t":"circle","p":[240,247.5,4],"c":"muted"},{"t":"arrow","p":[240,241.5,240,200.3],"c":"force3","w":1.4,"head":6},{"t":"circle","p":[240,192.3,5],"c":"force2"},{"t":"circle","p":[540,247.5,4],"c":"muted"},{"t":"arrow","p":[540,241.5,540,90.1],"c":"force3","w":1.4,"head":6},{"t":"circle","p":[540,82.1,5],"c":"force2"},{"t":"text","p":[390,239.5],"s":"at the beginning","c":"muted","size":11},{"t":"text","p":[579,55.6],"s":"today","c":"force2","size":11,"a":"end"},{"t":"text","p":[378,123.2],"s":"slope = e^(λt) − 1","c":"force2","size":11,"a":"end"},{"t":"text","p":[100,264.5],"s":"intercept: initial composition","c":"force4","size":11,"a":"start"},{"t":"circle","p":[90,247.5,5],"c":"force4"}]}
---
Rubidium-strontium isochron of three minerals of the same rock. At the moment of crystallisation the three points were on a horizontal line; with time each rises in proportion to its rubidium, and the line rotates about the intercept. The slope measures the age.
:::

::: esempio An isochron of three minerals
Three minerals of a rock give the following pairs ($^{87}\mathrm{Rb}/^{86}\mathrm{Sr}$, $^{87}\mathrm{Sr}/^{86}\mathrm{Sr}$): $(0.10;\ 0.70551)$, $(1.00;\ 0.75060)$, $(3.00;\ 0.85080)$. The slope between the first and the last point is

$$m=\frac{0.85080-0.70551}{3.00-0.10}=0.05010,$$

and the central point falls on the same line, a sign that the system has stayed closed. With $t_{1/2}=49.6$ billion years we obtain, in billions of years,

$$t=\frac{49.6}{0.693}\,\ln(1.0501)\approx3.50.$$

The intercept is $0.7055-0.0501\cdot0.10\approx0.7005$: it is the composition of the strontium in the original magma.
:::

The isochron contains an internal check. If a mineral has lost or gained rubidium or strontium after its formation, its point leaves the line, and the scatter of the points around the line measures the quality of the dating. For zircons a similar check is used, the **concordia diagram**, which compares the two ages supplied by the two isotopes of uranium: grains that have stayed closed fall on a curve, those that have lost lead move away from it along a straight line that still allows their age to be reconstructed.

## The geological time scale {#scala}

The history of the Earth is divided into four **eons**, whose boundaries are fixed by the International Commission on Stratigraphy (figure 4).

- The **Hadean**, from the formation of the first solids of the Solar System, $4567$ million years ago, to $4031$ million years ago. Its upper limit coincides with the age of the oldest known intact rock. In this eon a giant impact between the forming Earth and a body the size of Mars produced the Moon, about $4.5$ billion years ago. Of the Hadean only isolated minerals remain.
- The **Archaean**, from $4031$ to $2500$ million years ago. It is the eon of the first sedimentary rocks, of the first traces of life and of an atmosphere without oxygen.
- The **Proterozoic**, from $2500$ to $538.8$ million years ago. It includes the great increase in atmospheric oxygen, the appearance of eukaryotic cells and, towards the end, the first complex multicellular organisms.
- The **Phanerozoic**, from $538.8$ million years ago to today, the eon of animals with hard parts and of almost all the fossils seen in museums.

The three oldest eons are often grouped under the informal name of **Precambrian**, which covers about $88\%$ of the history of the planet. The ages of the Phanerozoic boundaries are determined by the radiometric dating of volcanic layers interbedded with the sediments; the Precambrian boundaries were for a long time defined directly by a numerical age, because there are no fossils that allow a boundary to be recognised in the rocks.

::: figura scala
{"w":800,"h":235,"items":[{"t":"rect","p":[40,145,85.8,12],"c":"force4","r":0},{"t":"text","p":[82.9,182],"s":"Hadean","c":"force4","size":11},{"t":"rect","p":[125.8,145,245,12],"c":"force2","r":0},{"t":"text","p":[248.2,182],"s":"Archaean","c":"force2","size":11},{"t":"rect","p":[370.7,145,313.8,12],"c":"force3","r":0},{"t":"text","p":[527.6,182],"s":"Proterozoic","c":"force3","size":11},{"t":"rect","p":[684.5,145,86.2,12],"c":"force","r":0},{"t":"text","p":[727.6,182],"s":"Phanerozoic","c":"force","size":11},{"t":"line","p":[40,157,40,164],"c":"ax","w":1.2},{"t":"text","p":[40,200],"s":"4567","c":"muted","size":10},{"t":"line","p":[125.8,157,125.8,164],"c":"ax","w":1.2},{"t":"text","p":[125.8,200],"s":"4031","c":"muted","size":10},{"t":"line","p":[370.7,157,370.7,164],"c":"ax","w":1.2},{"t":"text","p":[370.7,200],"s":"2500","c":"muted","size":10},{"t":"line","p":[684.5,157,684.5,164],"c":"ax","w":1.2},{"t":"text","p":[684.5,200],"s":"539","c":"muted","size":10},{"t":"line","p":[770.7,157,770.7,164],"c":"ax","w":1.2},{"t":"text","p":[770.7,200],"s":"0","c":"muted","size":10},{"t":"text","p":[405.4,222],"s":"millions of years ago","c":"ax","size":11},{"t":"line","p":[66.1,38,66.1,143],"c":"muted","w":1,"dash":true},{"t":"circle","p":[66.1,151,3.5],"c":"body"},{"t":"text","p":[62.1,32],"s":"oldest zircons, 4.4 Ga","c":"ax","size":11,"a":"start"},{"t":"line","p":[178.7,64,178.7,143],"c":"muted","w":1,"dash":true},{"t":"circle","p":[178.7,151,3.5],"c":"body"},{"t":"text","p":[174.7,58],"s":"Isua, 3.7 Ga","c":"ax","size":11,"a":"start"},{"t":"line","p":[213.9,90,213.9,143],"c":"muted","w":1,"dash":true},{"t":"circle","p":[213.9,151,3.5],"c":"body"},{"t":"text","p":[209.9,84],"s":"Dresser stromatolites, 3.48 Ga","c":"ax","size":11,"a":"start"},{"t":"line","p":[386.7,38,386.7,143],"c":"muted","w":1,"dash":true},{"t":"circle","p":[386.7,151,3.5],"c":"body"},{"t":"text","p":[382.7,32],"s":"increase in oxygen, 2.4 Ga","c":"ax","size":11,"a":"start"},{"t":"line","p":[684.5,64,684.5,143],"c":"muted","w":1,"dash":true},{"t":"circle","p":[684.5,151,3.5],"c":"body"},{"t":"text","p":[680.5,58],"s":"animals with hard parts","c":"ax","size":11,"a":"end"}]}
---
The four eons of the history of the Earth on a linear scale, with some events discussed in this chapter and in the following ones. The whole history of animals occupies the most recent stretch, less than an eighth of the total length.
:::

Geological durations escape intuition, and a useful device is to compress them into a calendar year. If the $4567$ million years since the formation of the Solar System become $365$ days, every day corresponds to about $12.5$ million years. The first well-accepted stromatolites, $3.48$ billion years old, fall at the end of March; the great increase in oxygen, about $2.4$ billion years ago, towards the summer solstice; the beginning of the Phanerozoic on 18 November; the first anatomically modern human beings, about three hundred thousand years ago, half an hour before midnight on 31 December. Microbial life had more than seven months of this year all to itself.

::: metodo Converting an age into the geological calendar
The day of the year corresponding to an event of age $t$, measured in millions of years, is

$$g=365\cdot\frac{4567-t}{4567}.$$

For $t=538.8$ we obtain $g\approx322$, that is, the 322nd day, 18 November. For short intervals it is best to reason in minutes: a million years corresponds to $365\cdot1440/4567\approx115$ minutes.
:::

## The oldest minerals and rocks {#zirconi}

The Earth has erased almost the whole of its childhood. The oceanic crust is reabsorbed into the mantle, and almost all of what exists today is less than two hundred million years old; the continental crust is eroded, buried, heated, melted and recrystallised. The oldest surviving rocks are rare and almost all strongly transformed by **metamorphism**, the set of the transformations that a rock undergoes when it is carried to depth at high temperatures and pressures.

The oldest witnesses are single grains. In the Jack Hills, in Western Australia, a conglomerate about three billion years old contains zircons eroded from much older rocks that have disappeared. In 2001 Simon Wilde and co-workers found in it a grain $4404\pm8$ million years old, the oldest known material on Earth. In 2014 the group of John Valley confirmed an age of $4.37$ billion years for a grain of the same set, counting the lead atoms one by one with atom-probe tomography and checking that the lead had not moved inside the crystal.

These zircons contain more than a date. Their ratio of the isotopes $^{18}\mathrm O$ and $^{16}\mathrm O$ is slightly higher than that of zircons crystallised from mantle magmas. The most widespread interpretation is that the magma from which they crystallised contained material previously altered by liquid water at low temperature, and therefore that already between $4.4$ and $4.3$ billion years ago there were liquid water at the surface and a crust of continental type. If this is so, the Earth had the conditions for a chemistry in water a few hundred million years after its formation, long before the oldest evidence of life.

The oldest intact rock is the **Acasta gneiss**, in north-western Canada, dated by Samuel Bowring and Ian Williams in 1999 to $4031\pm3$ million years: it is precisely this age that defines the beginning of the Archaean. The rocks of the **Nuvvuagittuq** belt, in Quebec, have been proposed as even older, up to $4.28$ billion years, on the basis of an extinct isotopic system, samarium-146; other researchers think that that signal is inherited from older material and that the rocks are about $3.8$ billion years old. The **Isua** supracrustal belt, in south-western Greenland, with an age between $3.7$ and $3.8$ billion years, contains the oldest well-preserved sedimentary rocks: turbidites, banded iron formations and pillow lavas, evidence of a sea floor.

::: errore Isua and Akilia
Isua and Akilia are two localities of south-western Greenland that both appear in the debates on the first traces of life, and they are sometimes confused. **Isua** is a belt of supracrustal rocks on the mainland, at the edge of the ice cap, about thirty kilometres long. **Akilia** is a small island in the Nuuk region, more than a hundred kilometres away, where in 1996 an isotopic trace of life was proposed that is strongly contested today. The two localities have different geological histories and different levels of reliability.
:::

The scarcity of ancient rocks has an important consequence for astrobiology. The oldest known evidence of life does not necessarily indicate when life appeared; it indicates only since when there have been rocks able to preserve a trace of it. The absence of evidence in the Hadean may reflect the absence of the rocks of that eon.

## Carbon isotopes {#isotopi}

Carbon has two stable isotopes, carbon-12, about $98.9\%$ of the total, and carbon-13, about $1.1\%$. Organisms that fix inorganic carbon into organic molecules slightly prefer the light isotope. The reason is kinetic. The carbon dioxide molecule with carbon-12 is slightly lighter and reacts slightly faster in the active site of the enzyme RuBisCO, which catalyses the first step of carbon fixation in plants, algae and cyanobacteria, as we see in the chapter [Energy, enzymes and catalysis](unit:biology-08). The result is that the organic matter produced is depleted in carbon-13 by about twenty to thirty parts per thousand with respect to the inorganic source.

The differences are small, and to express them a notation is used relative to an international reference sample, called VPDB.

::: definizione The δ¹³C value
Denoting by $R=\,^{13}\mathrm C/^{12}\mathrm C$ the isotope ratio, the value $\delta^{13}\mathrm C$ of a sample is

$$\delta^{13}\mathrm C=\left(\frac{R_\text{sample}}{R_\text{VPDB}}-1\right)\cdot1000\ \text{‰}.$$

A negative value indicates a sample poorer in carbon-13 than the reference. For the reference the IUPAC Commission on Isotopic Abundances has recommended since 2025 the value $R_\text{VPDB}=0.011113$; many texts give the previous value, $0.011180$.
:::

::: esempio From the ratio to the δ value
A mass spectrometer measures in a fragment of kerogen, the insoluble organic matter of sedimentary rocks, the ratio $R=0.010835$. Then

$$\begin{aligned}\delta^{13}\mathrm C&=\left(\frac{0.010835}{0.011113}-1\right)\cdot1000\\&\approx-25.0\ \text{‰}.\end{aligned}$$

The sample contains $2.5\%$ less carbon-13 than the reference, a value typical of the organic matter produced by photosynthetic organisms.
:::

In sedimentary rocks carbon is found in two main forms: **carbonates**, such as limestone, which precipitate from the inorganic carbon dissolved in water and have values close to $0$‰, and **organic carbon**, the remains of organisms, with values around $-25$‰. The carbon that comes out of the mantle with volcanoes has a value of about $-5$‰ (figure 5). In 1988 Manfred Schidlowski collected the available measurements and showed that the difference of about twenty-five per thousand between carbonates and organic matter is maintained with little variation for at least the last three and a half billion years: a fingerprint of biological activity that crosses almost the whole history of the Earth.

::: figura delta
{"w":820,"h":300,"items":[{"t":"text","p":[186,44],"s":"marine carbonates","c":"force3","size":12,"a":"end"},{"t":"rect","p":[632,34,36,12],"c":"force3","r":2},{"t":"text","p":[186,76],"s":"mantle carbon","c":"force4","size":12,"a":"end"},{"t":"rect","p":[578,66,45,12],"c":"force4","r":2},{"t":"text","p":[186,108],"s":"organic matter","c":"force2","size":12,"a":"end"},{"t":"rect","p":[335,98,180,12],"c":"force2","r":2},{"t":"line","p":[20,128,695,128],"c":"muted","w":1,"dash":true},{"t":"text","p":[186,156],"s":"Isua graphite, 3.7 Ga","c":"ax","size":12,"a":"end"},{"t":"circle","p":[479,152,5],"c":"force"},{"t":"text","p":[186,184],"s":"Jack Hills zircon, 4.1 Ga","c":"ax","size":12,"a":"end"},{"t":"line","p":[389,180,479,180],"c":"force","w":1.6},{"t":"line","p":[389,175,389,185],"c":"force","w":1.6},{"t":"line","p":[479,175,479,185],"c":"force","w":1.6},{"t":"circle","p":[434,180,5],"c":"force"},{"t":"text","p":[186,212],"s":"Akilia apatite","c":"ax","size":12,"a":"end"},{"t":"circle","p":[317,208,5],"c":"force"},{"t":"text","p":[186,240],"s":"Strelley Pool microfossils","c":"ax","size":12,"a":"end"},{"t":"rect","p":[236,230,117,12],"c":"force","r":2},{"t":"line","p":[650,24,650,262],"c":"muted","w":1,"dash":true},{"t":"line","p":[200,264,695,264],"c":"ax","w":1.4},{"t":"line","p":[200,264,200,270],"c":"ax","w":1.2},{"t":"text","p":[200,286],"s":"−50","c":"muted","size":10},{"t":"line","p":[290,264,290,270],"c":"ax","w":1.2},{"t":"text","p":[290,286],"s":"−40","c":"muted","size":10},{"t":"line","p":[380,264,380,270],"c":"ax","w":1.2},{"t":"text","p":[380,286],"s":"−30","c":"muted","size":10},{"t":"line","p":[470,264,470,270],"c":"ax","w":1.2},{"t":"text","p":[470,286],"s":"−20","c":"muted","size":10},{"t":"line","p":[560,264,560,270],"c":"ax","w":1.2},{"t":"text","p":[560,286],"s":"−10","c":"muted","size":10},{"t":"line","p":[650,264,650,270],"c":"ax","w":1.2},{"t":"text","p":[650,286],"s":"0","c":"muted","size":10},{"t":"text","p":[705,268],"s":"δ¹³C, per thousand","c":"ax","size":11,"a":"start"}]}
---
Typical ranges of $\delta^{13}\mathrm C$ for the main reservoirs of carbon and some ancient samples discussed in the text. Organic matter of biological origin is shifted towards negative values with respect to carbonates and mantle carbon.
:::

The comparison also supplies a balance. The carbon that enters the ocean and the atmosphere from the mantle, with $\delta\approx-5$‰, ends up buried in the sediments partly as carbonate and partly as organic matter. If a fraction $f$ is buried as organic matter, the conservation of the isotopes requires

$$\delta_\text{mantle}=f\,\delta_\text{org}+(1-f)\,\delta_\text{carb},$$

and with $\delta_\text{org}=-25$‰ and $\delta_\text{carb}=0$‰ we obtain $f=0.2$. About a fifth of the buried carbon has been organic for much of the history of the Earth, an indication that the biological fixation of carbon has had a leading role in the carbon cycle since the Archaean.

## When isotopes deceive {#abiotico}

A negative value of $\delta^{13}\mathrm C$ is compatible with life, and on its own it remains far from a proof. Three reasons call for caution.

The first is **abiotic synthesis**. In hydrothermal systems carbon dioxide can react with hydrogen on the surface of catalytic minerals and form organic compounds, through reactions similar to the industrial synthesis of Fischer and Tropsch. In 2006 Thomas McCollom and Jeffrey Seewald reproduced these reactions in the laboratory, at the temperatures and pressures of a hydrothermal vent, and found organic products depleted in carbon-13 to an extent comparable to that usually attributed to organisms.

The second is **metamorphism**. When a rock is heated to hundreds of degrees, the organic matter turns into graphite and exchanges isotopes with nearby carbonates, so that the original signal is weakened. Moreover heat can produce graphite without any organic matter: in 2002 Mark van Zuilen and co-workers showed that at Isua much of the graphite is in secondary veins, formed by hot fluids that decomposed iron carbonates: a graphite without any biological meaning.

The third is **contamination**. Rocks are crossed for billions of years by waters that carry recent organic matter, and a small amount of modern carbon is enough to falsify the measurement of a sample poor in carbon.

The oldest isotopic evidence shows these difficulties well.

- In 1999 Minik Rosing measured at Isua tiny globules of graphite, of two to five micrometres, in marine sedimentary rocks over $3.7$ billion years old, with $\delta^{13}\mathrm C\approx-19$‰. Unlike the graphite of the veins, these globules are in sediments deposited in the open sea, and later studies have supported their biological origin.
- In 1996 Stephen Mojzsis and co-workers reported inclusions of graphite in apatite, a phosphate, in a rock of the island of Akilia, with an average value of $-37$‰ and an age greater than $3.85$ billion years. Later studies have cast doubt on the sedimentary origin of the rock, which may be an igneous rock transformed by fluids, and on its age; other groups have not found the inclusions again.
- In 2015 Elizabeth Bell and co-workers found two inclusions of graphite in a zircon from the Jack Hills $4.10$ billion years old, with $\delta^{13}\mathrm C=-24\pm5$‰. The intact, unfractured zircon rules out later contamination; the origin of the carbon, biological or abiotic, remains open.

::: nota A minimum age and an uncertain origin
Bell’s graphite is a good example of two questions to be kept separate. The age is reliable: the carbon is older than the zircon that encloses it, and the zircon is well dated. The origin is uncertain: a value of $-24$‰ is typical of life and compatible with abiotic synthesis. A solid dating says nothing about the origin of what is dated.
:::

## Stromatolites {#stromatoliti}

**Stromatolites** are laminated sedimentary structures, in the shape of a dome, a column or a cone, built by the activity of microbial communities. A microbial mat, a layer of bacteria and cyanobacteria a few millimetres thick, grows on the surface of the sediment; the sticky substances it produces trap the grains carried by the water, and its metabolism favours the precipitation of carbonates. When the mat is buried, the microorganisms migrate upwards and form a new layer, and the repetition of the process produces a stack of thin laminae (figure 6).

::: figura stromatolite
{"w":700,"h":320,"items":[{"t":"poly","pts":[[130,300],[138,297.6],[146,295.4],[154,293.2],[162,291.2],[170,289.2],[178,287.3],[186,285.6],[194,283.9],[202,282.3],[210,280.8],[218,279.4],[226,278.1],[234,276.9],[242,275.8],[250,274.8],[258,273.9],[266,273.1],[274,272.4],[282,271.7],[290,271.2],[298,270.8],[306,270.4],[314,270.2],[322,270],[330,270],[338,270],[346,270.2],[354,270.4],[362,270.8],[370,271.2],[378,271.7],[386,272.4],[394,273.1],[402,273.9],[410,274.8],[418,275.8],[426,276.9],[434,278.1],[442,279.4],[450,280.8],[458,282.3],[466,283.9],[474,285.6],[482,287.3],[490,289.2],[498,291.2],[506,293.2],[514,295.4],[522,297.6],[530,300]],"c":"force4","w":1.6},{"t":"poly","pts":[[130,292],[138,288.6],[146,285.2],[154,282.1],[162,279],[170,276.2],[178,273.4],[186,270.8],[194,268.3],[202,266],[210,263.8],[218,261.8],[226,259.9],[234,258.1],[242,256.5],[250,255],[258,253.7],[266,252.5],[274,251.4],[282,250.5],[290,249.8],[298,249.1],[306,248.6],[314,248.3],[322,248.1],[330,248],[338,248.1],[346,248.3],[354,248.6],[362,249.1],[370,249.8],[378,250.5],[386,251.4],[394,252.5],[402,253.7],[410,255],[418,256.5],[426,258.1],[434,259.9],[442,261.8],[450,263.8],[458,266],[466,268.3],[474,270.8],[482,273.4],[490,276.2],[498,279],[506,282.1],[514,285.2],[522,288.6],[530,292]],"c":"force4","w":1.6},{"t":"poly","pts":[[130,284],[138,279.5],[146,275.1],[154,270.9],[162,266.9],[170,263.1],[178,259.5],[186,256.1],[194,252.8],[202,249.8],[210,246.9],[218,244.2],[226,241.7],[234,239.4],[242,237.2],[250,235.3],[258,233.5],[266,231.9],[274,230.5],[282,229.3],[290,228.3],[298,227.5],[306,226.8],[314,226.4],[322,226.1],[330,226],[338,226.1],[346,226.4],[354,226.8],[362,227.5],[370,228.3],[378,229.3],[386,230.5],[394,231.9],[402,233.5],[410,235.3],[418,237.2],[426,239.4],[434,241.7],[442,244.2],[450,246.9],[458,249.8],[466,252.8],[474,256.1],[482,259.5],[490,263.1],[498,266.9],[506,270.9],[514,275.1],[522,279.5],[530,284]],"c":"force4","w":1.6},{"t":"poly","pts":[[130,276],[138,270.4],[146,264.9],[154,259.8],[162,254.8],[170,250.1],[178,245.6],[186,241.3],[194,237.3],[202,233.5],[210,229.9],[218,226.6],[226,223.5],[234,220.6],[242,217.9],[250,215.5],[258,213.3],[266,211.4],[274,209.6],[282,208.1],[290,206.9],[298,205.8],[306,205],[314,204.5],[322,204.1],[330,204],[338,204.1],[346,204.5],[354,205],[362,205.8],[370,206.9],[378,208.1],[386,209.6],[394,211.4],[402,213.3],[410,215.5],[418,217.9],[426,220.6],[434,223.5],[442,226.6],[450,229.9],[458,233.5],[466,237.3],[474,241.3],[482,245.6],[490,250.1],[498,254.8],[506,259.8],[514,264.9],[522,270.4],[530,276]],"c":"force4","w":1.6},{"t":"poly","pts":[[130,268],[138,261.3],[146,254.8],[154,248.6],[162,242.7],[170,237],[178,231.7],[186,226.6],[194,221.8],[202,217.2],[210,213],[218,209],[226,205.3],[234,201.8],[242,198.6],[250,195.8],[258,193.1],[266,190.8],[274,188.7],[282,187],[290,185.4],[298,184.2],[306,183.2],[314,182.6],[322,182.1],[330,182],[338,182.1],[346,182.6],[354,183.2],[362,184.2],[370,185.4],[378,187],[386,188.7],[394,190.8],[402,193.1],[410,195.8],[418,198.6],[426,201.8],[434,205.3],[442,209],[450,213],[458,217.2],[466,221.8],[474,226.6],[482,231.7],[490,237],[498,242.7],[506,248.6],[514,254.8],[522,261.3],[530,268]],"c":"force4","w":1.6},{"t":"poly","pts":[[130,260],[138,252.2],[146,244.6],[154,237.4],[162,230.6],[170,224],[178,217.8],[186,211.8],[194,206.2],[202,201],[210,196],[218,191.4],[226,187],[234,183],[242,179.4],[250,176],[258,173],[266,170.2],[274,167.8],[282,165.8],[290,164],[298,162.6],[306,161.4],[314,160.6],[322,160.2],[330,160],[338,160.2],[346,160.6],[354,161.4],[362,162.6],[370,164],[378,165.8],[386,167.8],[394,170.2],[402,173],[410,176],[418,179.4],[426,183],[434,187],[442,191.4],[450,196],[458,201],[466,206.2],[474,211.8],[482,217.8],[490,224],[498,230.6],[506,237.4],[514,244.6],[522,252.2],[530,260]],"c":"force4","w":1.6},{"t":"poly","pts":[[130,252],[138,243.1],[146,234.5],[154,226.3],[162,218.4],[170,211],[178,203.8],[186,197.1],[194,190.7],[202,184.7],[210,179],[218,173.8],[226,168.8],[234,164.3],[242,160.1],[250,156.2],[258,152.8],[266,149.7],[274,146.9],[282,144.6],[290,142.6],[298,140.9],[306,139.6],[314,138.7],[322,138.2],[330,138],[338,138.2],[346,138.7],[354,139.6],[362,140.9],[370,142.6],[378,144.6],[386,146.9],[394,149.7],[402,152.8],[410,156.2],[418,160.1],[426,164.3],[434,168.8],[442,173.8],[450,179],[458,184.7],[466,190.7],[474,197.1],[482,203.8],[490,211],[498,218.4],[506,226.3],[514,234.5],[522,243.1],[530,252]],"c":"force4","w":1.6},{"t":"poly","pts":[[130,244],[138,234],[146,224.3],[154,215.1],[162,206.3],[170,197.9],[178,189.9],[186,182.4],[194,175.2],[202,168.4],[210,162.1],[218,156.1],[226,150.6],[234,145.5],[242,140.8],[250,136.5],[258,132.6],[266,129.1],[274,126],[282,123.4],[290,121.1],[298,119.3],[306,117.8],[314,116.8],[322,116.2],[330,116],[338,116.2],[346,116.8],[354,117.8],[362,119.3],[370,121.1],[378,123.4],[386,126],[394,129.1],[402,132.6],[410,136.5],[418,140.8],[426,145.5],[434,150.6],[442,156.1],[450,162.1],[458,168.4],[466,175.2],[474,182.4],[482,189.9],[490,197.9],[498,206.3],[506,215.1],[514,224.3],[522,234],[530,244]],"c":"force3","w":4},{"t":"line","p":[100,300,560,300],"c":"muted","w":1.4},{"t":"circle","p":[235,267.4,2.2],"c":"muted"},{"t":"circle","p":[409.6,205.5,2.2],"c":"muted"},{"t":"circle","p":[205.8,273.3,2.2],"c":"muted"},{"t":"circle","p":[157.1,240.5,2.2],"c":"muted"},{"t":"circle","p":[480.5,279.9,2.2],"c":"muted"},{"t":"circle","p":[229.9,194.3,2.2],"c":"muted"},{"t":"circle","p":[279.7,240.2,2.2],"c":"muted"},{"t":"circle","p":[447.7,237.5,2.2],"c":"muted"},{"t":"circle","p":[227.2,268.8,2.2],"c":"muted"},{"t":"circle","p":[448.4,237.8,2.2],"c":"muted"},{"t":"circle","p":[438.2,251.9,2.2],"c":"muted"},{"t":"circle","p":[209.3,238.7,2.2],"c":"muted"},{"t":"circle","p":[375.7,154.6,2.2],"c":"muted"},{"t":"circle","p":[495.9,259.7,2.2],"c":"muted"},{"t":"circle","p":[181.2,222.5,2.2],"c":"muted"},{"t":"circle","p":[271.5,199.8,2.2],"c":"muted"},{"t":"circle","p":[332.1,237,2.2],"c":"muted"},{"t":"circle","p":[239,228.4,2.2],"c":"muted"},{"t":"circle","p":[182.2,221.8,2.2],"c":"muted"},{"t":"circle","p":[452.6,272.9,2.2],"c":"muted"},{"t":"circle","p":[477.2,221.4,2.2],"c":"muted"},{"t":"circle","p":[403.8,223.8,2.2],"c":"muted"},{"t":"circle","p":[220,148.7,2.6],"c":"muted"},{"t":"circle","p":[262,124.8,2.6],"c":"muted"},{"t":"circle","p":[300,112.9,2.6],"c":"muted"},{"t":"circle","p":[350,111.3,2.6],"c":"muted"},{"t":"circle","p":[392,122.3,2.6],"c":"muted"},{"t":"circle","p":[436,146,2.6],"c":"muted"},{"t":"arrow","p":[70,96,210,142.7],"c":"muted","w":1.4,"head":7},{"t":"text","p":[66,90],"s":"grains carried by the water","c":"muted","size":11,"a":"start"},{"t":"arrow","p":[560,112,420,137.9],"c":"force3","w":1.4,"head":7},{"t":"text","p":[564,108],"s":"microbial mat","c":"force3","size":11,"a":"start"},{"t":"arrow","p":[560,262,494,277.6],"c":"force4","w":1.4,"head":7},{"t":"text","p":[564,266],"s":"older laminae","c":"force4","size":11,"a":"start"},{"t":"line","p":[330,116,330,270],"c":"ax","w":1,"dash":true},{"t":"arrow","p":[556,186,336,196],"c":"ax","w":1.2,"head":6},{"t":"text","p":[564,182],"s":"thicker laminae","c":"ax","size":11,"a":"start"},{"t":"text","p":[564,198],"s":"at the top","c":"ax","size":11,"a":"start"}]}
---
Diagram of the growth of a stromatolite. The microbial mat at the surface traps the grains of sediment and induces the precipitation of carbonate; when buried, it moves upwards, and every cycle adds a lamina. The laminae follow the shape of the dome and thicken at the top, where growth is faster.
:::

Today stromatolites are rare. The most famous grow at Hamelin Pool, in Shark Bay in Western Australia, a very salty lagoon in which few animals survive to graze on the microbial mats. In the Proterozoic, before the appearance of animals, they were instead widespread in all shallow seas, and their decline in the Phanerozoic is attributed partly to the very animals that feed on them.

The oldest well-accepted stromatolites are in the Pilbara craton, in Western Australia.

- In the **Dresser** formation, $3.48$ billion years old, Tara Djokic and co-workers described in 2017 stromatolites and microbial textures in deposits of hot springs on land, recognisable from geyserite, a silica deposit that forms only around almost boiling springs exposed to the air. If the interpretation is correct, life already colonised land environments then, and the finding carries weight in the comparison between the hypotheses on the origin of life discussed in the chapter [Hydrothermal vents and early metabolism](unit:biology-09).
- In the **Strelley Pool Chert**, $3.43$ billion years old, Abigail Allwood and co-workers studied in 2006 an outcrop about ten kilometres long and recognised in it seven different types of stromatolites, distributed in an orderly way among the environments of a coastal carbonate platform, as happens in more recent microbial reefs.

The second case shows the strongest argument in favour of biological origin: an association between form and environment. Structures similar to stromatolites can form without life, by chemical precipitation on irregular surfaces; in 1996 John Grotzinger and Daniel Rothman showed with a mathematical model that a surface that grows by deposition and is smoothed by diffusion produces shapes very similar to those of stromatolites. A purely physical process, however, hardly produces seven different morphologies arranged according to the depth of the water and the type of sediment, as a community of organisms with different needs would.

::: storia The cones of Isua
In 2016 Allen Nutman and co-workers announced the discovery of cone-shaped stromatolites, one to four centimetres high, in rocks of Isua $3.7$ billion years old, newly exposed by the melting of the snow. The discovery would have brought forward the first known stromatolites by over two hundred million years. In 2018 a group led by Allwood herself and by Rosing examined the outcrop in three dimensions and concluded that the cones had been produced by the tectonic deformation of layered rocks: the structures lacked internal laminae and, seen from another angle, turned out to be elongated ridges. Nutman’s group has defended its interpretation, and the question remains open.
:::

## Microfossils and their imitators {#microfossili}

The most direct evidence of ancient life would be the cells themselves, preserved as **microfossils**. In cherts, rocks of microcrystalline silica that form when silica precipitates rapidly around organic remains, cells can be preserved as filaments and spheres of carbonaceous matter a few micrometres in size. Recognising them is very difficult, however, because the simple shapes of a bacterial cell, a sphere or a filament, can also be produced without life.

The story of the **Apex** chert, in Western Australia, about $3465$ million years old, is the exemplary case. In 1993 William Schopf described in it eleven species of filamentous microfossils, similar to present-day cyanobacteria, which for a decade were considered the oldest fossils on Earth. In 2002 Martin Brasier and co-workers re-examined the deposit and concluded that the rock was a hydrothermal vein, and that the supposed filaments were artefacts formed of amorphous carbon around the edges of crystals and fragments of volcanic glass. In 2003 Juan Manuel García-Ruiz and co-workers produced in the laboratory, without any organism, filaments of silica and carbonate with curved and helical shapes very similar to those of Apex, on which simple hydrocarbons were easily deposited. In 2018 Schopf and John Valley measured the $\delta^{13}\mathrm C$ of eleven specimens of five different types with an ion microprobe and found different values for the different types, correlated with their shape, as is expected of organisms with different metabolisms. The debate is not closed, and the two sides go on interpreting the same rocks in opposite ways.

Other cases have received wider agreement. In 2011 David Wacey and co-workers described in the basal sandstones of Strelley Pool, about $3.4$ billion years old, spheroidal and ellipsoidal cells and tubular sheaths associated with tiny crystals of pyrite, iron sulfide. The structures had internal cavities, carbonaceous walls enriched in nitrogen, signs of degradation, arrangements in chains and clusters and values of $\delta^{13}\mathrm C$ between $-33$ and $-46$‰. The associated pyrite suggests a sulfur-based metabolism, one of those described in the chapter [Respiration, fermentation and chemosynthesis](unit:biology-19).

At the opposite extreme are the tubes and filaments of haematite, an iron oxide, that Matthew Dodd and co-workers described in 2017 in deposits of submarine hydrothermal vents of the Nuvvuagittuq belt, at least $3.77$ billion years old and perhaps $4.28$. The authors interpret them as remains of bacteria that obtained energy from the oxidation of iron. In 2019, however, Sean McMahon showed that **chemical gardens**, tubular structures that grow spontaneously when metal salts react with alkaline solutions, produce filaments of iron oxide with very similar shapes and composition. The structures of Nuvvuagittuq remain candidates, far from general agreement.

::: approfondimento Cherts, ideal rocks for microscopic fossils
Chert is a rock formed almost only of quartz in crystals of a few micrometres. When the silica dissolved in hot or supersaturated water precipitates rapidly, it soaks into the cells before they decompose and encloses them in an impermeable matrix, which protects them from oxygen and from fluids. This is why almost all the best-preserved Precambrian microfossils are found in cherts, and for the same reason the silica deposits around the ancient hot springs of Mars are among the preferred targets in the search for traces of life.
:::

## Molecular biomarkers and contamination {#biomarcatori}

A third family of evidence is **biomarkers**, fossil organic molecules that preserve the carbon skeleton of specific biological molecules. The sterols of the membranes of eukaryotes turn in time into **steranes**, and some lipids of bacteria into **hopanes**; certain variants of these molecules are characteristic of precise groups. A biomarker is more specific evidence than an isotope ratio, because it indicates a biosynthetic pathway, and sometimes the group of organisms that has it.

In 1999 Jochen Brocks and co-workers reported steranes and methylhopanes in shales $2.7$ billion years old from the Pilbara craton. If they had been as old as the rock, they would have indicated the existence of eukaryotes and of oxygenic photosynthesis half a billion years or more before what the other data indicated. In the following fifteen years the doubts grew: the concentrations were tiny, and the rocks had been heated enough to destroy such delicate molecules.

To settle the question a group of laboratories, which included Brocks himself, drilled new cores in the same formations with unprecedented cleaning protocols, to avoid any contact with oils, lubricants and plastics. In 2015 Katherine French and co-workers published the result. Inside the new samples steranes and hopanes were at the limit of detection, while on the outer surface of the traditional cores their concentrations exceeded those of the laboratory blanks by over an order of magnitude: the molecules were recent contamination. The conclusion was that the available lipid biomarkers cannot support the presence of eukaryotes and of oxygenic photosynthesis $2.7$ billion years ago.

The affair is instructive for two reasons. It shows how easy it is to contaminate a sample poor in organic matter, and it shows science correcting itself: an author of the discovery took part in its refutation. The same precautions are today at the basis of the protocols for the samples of Mars and of asteroids, described in the chapter [Meteorites, comets and asteroid samples](unit:biology-05).

## How a trace of life is judged {#criteri}

The three families of evidence, isotopes, structures and molecules, each have their abiotic imitators and their risks of contamination. This is why palaeobiologists have developed a set of criteria that a trace must satisfy before being accepted as **biogenic**, that is, produced by organisms.

::: metodo The criteria of biogenicity
1. **Geological context.** The rock must be securely dated, and the trace must be **syngenetic**, that is, formed together with the rock, without later intrusions. The reconstructed environment must be compatible with life.
2. **Morphology.** The structures must have the sizes and shapes of cells, appear in populations with a reasonable variability, and show characters that are difficult to imitate, such as internal cavities, walls, cell divisions.
3. **Composition.** The organic matter, the isotopes and the associated elements must be consistent with a known metabolism.
4. **Association with the environment.** Different shapes and compositions must be distributed according to the environments, as organisms with different needs would be.
5. **Exclusion of abiotic processes.** Every explanation without life that is plausible for that context must have been considered and discarded.
:::

The last criterion is the most important and the most difficult. Brasier proposed treating abiotic origin as the **null hypothesis**, to be rejected only when the evidence requires it, as is done in statistics. No isolated piece of evidence is enough; what convinces is the convergence of several independent pieces of evidence in the same place, as in the stromatolites of Strelley Pool, where morphology, distribution in the environment, organic matter and microfossils tell the same story. The present picture can be summarised as follows.

| Age | Locality | Evidence | Status |
|---|---|---|---|
| $4.10$ Ga | Jack Hills | graphite in zircon | origin uncertain |
| $3.77$ Ga or more | Nuvvuagittuq | haematite filaments | strongly debated |
| $>3.7$ Ga | Isua | graphite, cones | graphite plausible, cones contested |
| $3.48$ Ga | Dresser | stromatolites in hot springs | widely accepted |
| $3.43$ Ga | Strelley Pool | stromatolites, microfossils | widely accepted |

The same criteria guide the search for life on Mars, discussed in the chapter [Searching for life on Mars](unit:biology-27), and the debate on the false positives of the chapter [Biosignatures and false positives](unit:biology-33). The oldest rocks of the Earth are the laboratory in which the scientific community has learned, with errors and corrections, how demanding it has to be.

## Life appeared early: what does it mean? {#presto}

Putting the data together, liquid water probably existed between $4.4$ and $4.3$ billion years ago, life is convincingly attested from $3.48$ billion years ago, and the estimates based on the molecular clock place LUCA, the last common ancestor of living things discussed in the chapter [The universal tree and LUCA](unit:biology-15), around $4.2$ billion years ago. Life therefore seems to have appeared within a few hundred million years of the moment when the Earth became habitable, and perhaps much earlier.

What does this imply for life elsewhere? The intuitive argument is simple: if life were an improbable event, we would expect it to take a long time to appear, and its speed suggests that, given conditions similar to those of the early Earth, life appears easily. In 2002 Charles Lineweaver and Tamara Davis translated the argument into a statistical model and concluded that the probability of the origin of life on a habitable planet similar to the Earth exceeds $13\%$ with a confidence of $95\%$.

In 2012, however, David Spiegel and Edwin Turner showed that with a single example the conclusion depends decisively on the initial assumptions of the Bayesian analysis. A **selection effect** also carries weight: beings able to ask themselves the question needed billions of years of evolution, and might exist only on planets where life appeared early, even if in general life appears rarely. In 2020 David Kipping, taking this effect into account with neutrally chosen initial assumptions, concluded that the data favour a rapid origin with odds of at least $2.8$ to one: an indication, far from a certainty.

::: nota A single example
Every estimate of the frequency of life in the universe rests today on a single case, the Earth. The discovery of a second independent origin, even a microbial one and even a fossil one, on Mars or on an icy moon, would radically change these estimates: this is one of the reasons why the search for traces of life in the Solar System has a value that goes beyond the single discovery.
:::

## An experiment: decay with dice {#esperienza}

Radioactive decay is a statistical process, and it can be simulated with objects that have a fixed probability of changing state.

::: metodo A clock made of dice
**Materials.** A hundred dice, or a hundred coins, a tray and a sheet of squared paper.

**Procedure.** Throw all the dice. Remove those that show a six, which represent the nuclei that have decayed, and note how many remain. Throw the remaining dice again and repeat for about ten throws. Plot the number of remaining dice against the number of throws. Repeat the experiment two or three times, or combine the data of several groups.

**Analysis.** Every die survives a throw with probability $5/6$, so after $k$ throws there remain on average $100\,(5/6)^k$. Calculate the half-life in throws, $n_{1/2}=\ln2/\ln(6/5)$, and compare it with the graph. Finally a classmate, without saying how many throws were made, hands over the remaining dice and the number of those removed: estimate the number of throws with the radiometric age formula.
:::

The half-life is about $3.8$ throws. The expected average values are about $83$ dice after one throw, $58$ after three, $40$ after five, $16$ after ten; the real data oscillate around these values, and the oscillations are relatively larger when few dice remain, as happens for samples with few atoms. If the classmate hands over $60$ dice and has removed $40$, the estimate is

$$k=\frac{\ln(1+40/60)}{\ln(6/5)}\approx2.8\ \text{throws},$$

compatible with three throws. With coins, removing the heads, the half-life is exactly one throw.

## Common mistakes {#errori}

::: errore Thinking that after two half-lives the parent has disappeared
After one half-life half of it remains, after two a quarter, after three an eighth: the amount always decreases by the same fraction and tends to zero without reaching it in a finite time.
:::

::: errore Dating a rock millions of years old with carbon-14
With a half-life of $5730$ years, after fifty thousand years less than $0.3\%$ of the initial carbon-14 remains, and beyond this limit the measurement is no longer reliable. Ancient rocks are dated with long-lived systems, such as uranium-lead.
:::

::: errore Considering a negative δ¹³C value proof of life
Hydrothermal abiotic synthesis and the decomposition of carbonates by heating also produce carbon depleted in carbon-13. A negative value is compatible with life, and becomes proof only together with the geological context and other independent evidence.
:::

::: errore Confusing the age of the oldest evidence with the age of life
The oldest rocks able to preserve traces of life are rare and transformed. The oldest evidence fixes a minimum limit: life may have appeared much earlier.
:::

::: errore Believing that every stromatolite is a fossil
Laminated dome-shaped structures can form by chemical precipitation or by deformation of the rocks. Biological origin is supported by the microstructure of the laminae, the organic matter and the distribution of the shapes in the environments.
:::

## Summary {#sintesi}

::: sintesi In short
- In a closed system parent nuclei decay according to an exponential law, and the age is obtained from the ratio of daughters to parents: $t=(t_{1/2}/\ln2)\ln(1+D/P)$.
- A system with a half-life suited to the age is chosen: carbon-14 for tens of thousands of years, uranium-lead for billions; the isochron method removes the unknown of the initial daughters and checks that the system has stayed closed.
- The Earth is about $4.54$ billion years old; the oldest zircons on Earth are $4.4$ billion years old and suggest very early liquid water; the oldest intact rock, the Acasta gneiss, is $4.03$ billion years old and marks the beginning of the Archaean.
- Organic matter is depleted in carbon-13 by about $25$‰ with respect to carbonates, through the effect of the enzymes that fix carbon; the signal has been maintained for over three and a half billion years, and it can nonetheless be imitated by abiotic processes and altered by metamorphism.
- The stromatolites of Dresser, $3.48$ billion years old, and of Strelley Pool, $3.43$, are the oldest widely accepted evidence of life; the older evidence of Isua, Akilia, Nuvvuagittuq and Jack Hills is debated.
- Microfossils and biomarkers have abiotic imitators and are exposed to contamination; a trace is accepted as biogenic only when several independent pieces of evidence converge and abiotic explanations are ruled out.
- Life seems to have appeared early in the history of the Earth, a weak indication, because of the single example and of selection, that it can appear easily on similar planets.
:::

## Glossary {#glossario}

- **Biogenic**: produced by living organisms.
- **Biomarker**: fossil organic molecule that preserves the structure of a specific biological molecule.
- **Decay constant**: fraction of the nuclei that decays per unit time, linked to the half-life by $\lambda=\ln2/t_{1/2}$.
- **δ¹³C**: deviation in parts per thousand of the ratio of carbon-13 to carbon-12 of a sample from that of the VPDB reference.
- **Eon**: the broadest subdivision of the geological time scale: Hadean, Archaean, Proterozoic, Phanerozoic.
- **Isochron**: straight line that joins in an isotopic graph minerals of the same age; its slope measures the age.
- **Metamorphism**: transformation of a rock through high temperatures and pressures.
- **Microfossil**: fossil remains of a microscopic organism.
- **Chert**: rock of microcrystalline silica, suited to the preservation of microfossils.
- **Syngenetic**: formed together with the rock that contains it.
- **Stromatolite**: laminated sedimentary structure built by microbial communities.
- **Half-life**: time in which the number of radioactive nuclei falls to half.
- **Zircon**: very resistant zirconium silicate, which accepts uranium and excludes lead; it is the main chronometer of ancient ages.

## Exercises {#esercizi}

::: esercizio Three half-lives [base]
What fraction of the parent nuclei remains after three half-lives? What is then the ratio of daughters to parents, if there were no daughters at the beginning?
>>> soluzione
There remains $(1/2)^3=1/8$ of the parents, and the daughters are the remaining $7/8$. The ratio $D/P$ is $7$.
:::

::: esercizio A ratio equal to one [base]
In a zircon the number of radiogenic lead-206 atoms is equal to that of uranium-238. How old is the zircon? What would the age be if the same ratio held for lead-207 and uranium-235?
>>> soluzione
With $D/P=1$ the age is one half-life: $4.47$ billion years for uranium-238. For uranium-235 it would be $0.704$ billion years; in the same zircon the two ratios are therefore very different.
:::

::: esercizio Choosing the clock [base]
Which radiometric system is best used to date: a bone twenty thousand years old; a lava flow a hundred million years old; a zircon four billion years old?
>>> soluzione
For the bone carbon-14, with a half-life of $5730$ years, suitable up to about fifty thousand years. For the lava potassium-argon, with a half-life of $1.25$ billion years, because potassium is abundant in volcanic rocks. For the zircon uranium-lead, with the two independent clocks of the two isotopes of uranium.
:::

::: esercizio A δ value [base]
A globule of graphite has a ratio $^{13}\mathrm C/^{12}\mathrm C=0.010891$. Calculate its $\delta^{13}\mathrm C$ with $R_\text{VPDB}=0.011113$.
>>> soluzione
$$\begin{aligned}\delta^{13}\mathrm C&=\left(\frac{0.010891}{0.011113}-1\right)\cdot1000\\&\approx-20.0\ \text{‰},\end{aligned}$$

a value close to that measured by Rosing in the sediments of Isua.
:::

::: esercizio The Archaean in the calendar [base]
In the calendar in which the history of the Solar System lasts a year, on what day does the Archaean begin, $4031$ million years ago?
>>> soluzione
$g=365\cdot(4567-4031)/4567\approx42.8$, that is, between the 42nd and the 43rd day: 11 or 12 February. The Hadean therefore occupies about six weeks of the calendar.
:::

::: esercizio What makes a stromatolite biological [base]
Among the following observations, which support the biological origin of a laminated structure and which do not: the dome shape; the presence of organic matter in the laminae; several types of shapes distributed according to the depth of the water; laminae that thicken and thin irregularly?
>>> soluzione
The dome shape on its own is weak, because it is also obtained by precipitation or deformation. The organic matter in the laminae and the distribution of the shapes according to the environment are strong arguments. The irregularities of the laminae are compatible with a microbial mat, which grows discontinuously, and are a supporting argument.
:::

::: esercizio An isochron of two points [medio]
Two minerals of a rock have ($^{87}\mathrm{Rb}/^{86}\mathrm{Sr}$, $^{87}\mathrm{Sr}/^{86}\mathrm{Sr}$) equal to $(0.50;\ 0.71020)$ and $(2.50;\ 0.75050)$. Calculate the age of the rock and the initial composition of the strontium, with $t_{1/2}=49.6$ billion years. Why are two points a weak check?
>>> soluzione
The slope is $m=0.0403/2.00=0.02015$, and the age $t=(49.6/0.693)\ln(1.02015)\approx1.43$ billion years. The intercept is $0.71020-0.02015\cdot0.50\approx0.70013$. A straight line always passes through two points: at least a third point is needed to check that the system has stayed closed.
:::

::: esercizio The potassium correction [medio]
In a mineral the ratio of radiogenic argon-40 to potassium-40 is $0.050$. Knowing that $10.7\%$ of the decays of potassium-40 produce argon and that the half-life is $1.248$ billion years, calculate the age. What age would be obtained by forgetting the correction?
>>> soluzione
The ratio of all the daughters to the parent is $0.050/0.107\approx0.467$, and the age $t=(1.248/0.693)\ln(1.467)\approx0.69$ billion years. Without the correction we would obtain $(1.248/0.693)\ln(1.050)\approx0.088$ billion years, an age almost eight times too young.
:::

::: esercizio More organic carbon buried [medio]
Carbon enters the surface system with $\delta=-5$‰ and the buried organic matter has $\delta=-25$‰. If the fraction of carbon buried as organic matter rose from $0.20$ to $0.25$, what value of $\delta^{13}\mathrm C$ should the carbonates have?
>>> soluzione
From the balance $-5=0.25\cdot(-25)+0.75\,\delta_\text{carb}$ we obtain $\delta_\text{carb}=(-5+6.25)/0.75\approx+1.7$‰. An increase in organic burial shifts the carbonates towards positive values: this is why the variations of $\delta^{13}\mathrm C$ of carbonates in time serve to reconstruct the history of the biosphere.
:::

::: esercizio The limit of radiocarbon [medio]
What fraction of the initial carbon-14 remains in a sample twenty thousand years old? And in one fifty thousand years old? Use $t_{1/2}=5730$ years.
>>> soluzione
After twenty thousand years there remains $(1/2)^{20000/5730}\approx0.089$, about $9\%$. After fifty thousand years there remains about $0.0024$, $0.24\%$: such small amounts are easily falsified by the slightest contamination with modern carbon.
:::

::: esercizio Dice and half-life [medio]
In the experiment with a hundred dice, the dice that show a six are removed at every throw. Calculate the half-life in throws and the average number of dice left after five throws. If twelve-sided dice were used, removing the twelves, would the half-life be longer or shorter?
>>> soluzione
$n_{1/2}=\ln2/\ln(6/5)\approx3.80$ throws; after five throws there remain on average $100\,(5/6)^5\approx40$ dice. With twelve sides the probability of decaying at every throw is $1/12$, half, and the half-life becomes $\ln2/\ln(12/11)\approx8.0$ throws, longer.
:::

::: esercizio Contaminating an isotope and a molecule [medio]
A sample of kerogen $3.5$ billion years old with $\delta^{13}\mathrm C=-30$‰ is contaminated by modern organic carbon with $\delta^{13}\mathrm C=-25$‰, equal to $10\%$ of the total carbon. What value is measured? Why would the same contamination be much more serious for the study of biomarkers?
>>> soluzione
The measured value is the weighted mean, $0.9\cdot(-30)+0.1\cdot(-25)=-29.5$‰, almost equal to the original. For biomarkers, instead, what counts is the presence or absence of specific molecules: if the original molecules have been destroyed by heat, even a tiny amount of contaminant can be the only source of the molecules measured.
:::

::: esercizio The sensitivity of the clock [avanzato]
From the formula $t=\tau\ln(1+x)$, with $\tau=t_{1/2}/\ln2$ and $x=D/P$, show that a relative error $\varepsilon$ in $x$ produces a relative error in the age equal to $\varepsilon\,x/[(1+x)\ln(1+x)]$. Calculate the factor for $x=0.01$, $x=1$ and $x=100$ and discuss which system is best used for a very young sample and for a very old one.
>>> soluzione
Differentiating, $\mathrm dt=\tau\,\mathrm dx/(1+x)$, and so $\mathrm dt/t=[x/((1+x)\ln(1+x))]\,\mathrm dx/x$. The factor is about $0.995$ for $x=0.01$, $0.72$ for $x=1$, $0.21$ for $x=100$. In relative terms the age seems to improve for large ratios, but with $x=100$ one parent in a hundred remains, difficult to measure precisely, and with $x=0.01$ the daughters are very few. It is best to use a system in which $x$ is of the order of one, that is, with a half-life comparable to the age.
:::

::: esercizio A zircon that loses lead [avanzato]
A zircon $4.00$ billion years old recently loses $20\%$ of its radiogenic lead. Calculate the apparent ages supplied by the systems $^{238}\mathrm U\to\,^{206}\mathrm{Pb}$ and $^{235}\mathrm U\to\,^{207}\mathrm{Pb}$, with half-lives of $4.468$ and $0.704$ billion years. Show that the ratio $^{207}\mathrm{Pb}/^{206}\mathrm{Pb}$ does not change and explain why it is useful.
>>> soluzione
The true ratios are $2^{4.00/4.468}-1\approx0.860$ and $2^{4.00/0.704}-1\approx50.3$. After the loss they become $0.688$ and $40.3$, which give apparent ages of about $3.37$ and $3.78$ billion years: discordant and both too young. The ratio of the two ratios, $40.3/0.688\approx50.3/0.860\approx58.5$, stays the same, because the loss affects the two isotopes of lead in the same way; since the ratio of uranium-235 to uranium-238 is known and equal for all zircons, the ratio $^{207}\mathrm{Pb}/^{206}\mathrm{Pb}$ also stays unchanged. The age calculated from this ratio, called the lead-lead age, stays correct even for a zircon that has recently lost lead.
:::

::: esercizio A probability per unit time [avanzato]
Model the origin of life as a random event with constant probability $\lambda$ per unit time, like a decay. Calculate the probability that life appears within $0.5$ billion years of the beginning of habitability for $\lambda=1$, $0.1$ and $0.01$ per billion years. Why is the observation that on Earth life appeared early not enough to establish that $\lambda$ is large?
>>> soluzione
The probability is $1-\mathrm e^{-\lambda\cdot0.5}$: about $0.39$, $0.049$ and $0.005$. An early appearance is more probable if $\lambda$ is large, and this pushes the estimate towards high values. We have a single example, however, the conclusion depends on the initial assumptions about the distribution of $\lambda$, and there is a selection effect: observers like us might exist only where life appeared early, leaving the time necessary for evolution.
:::

::: esercizio A point off the line [avanzato]
Four minerals of a rock give ($^{87}\mathrm{Rb}/^{86}\mathrm{Sr}$, $^{87}\mathrm{Sr}/^{86}\mathrm{Sr}$): $(0.20;\ 0.71002)$, $(1.00;\ 0.75010)$, $(1.60;\ 0.80020)$, $(4.00;\ 0.90040)$. Identify the mineral that has not stayed closed, calculate the age with the other three and propose an explanation for the anomaly.
>>> soluzione
The line through the first and the last point has slope $(0.90040-0.71002)/3.80\approx0.0501$ and intercept about $0.7000$; the second point falls on it, while the third should have $0.7000+0.0501\cdot1.60\approx0.7802$ and has instead $0.8002$. The age with the three aligned points is $(49.6/0.693)\ln(1.0501)\approx3.50$ billion years. The third mineral has too much strontium-87 for the rubidium it contains: it has probably lost rubidium after its formation, for example during an episode of alteration; with the original rubidium, $2.0$, it would be on the line.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §6.4 (geological time), §7.3 (the formation of the Earth) and §7.5 (the geological periods), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §23.3 (the fossil record and dating) and §26.6 (evolutionary history of prokaryotes). Some statements by Shaw have been corrected: lead-lead dating uses the isotopes lead-206 and lead-207, produced by the two isotopes of uranium; Isua is a belt of rocks on the Greenland mainland, distinct from the island of Akilia; the oldest zircons on Earth are about $4.4$ billion years old; the Moon formed after a giant impact, while the capture hypothesis has been abandoned; the conventional half-life of carbon-14 is $5730$ years, and the most recent measurement gives $5700\pm30$ years. Data and experiments come from the following primary sources.

1. W. Thomson, *Transactions of the Royal Society of Edinburgh* 23, 157 (1864): the cooling of the Earth; B. B. Boltwood, *American Journal of Science* 23, 77 (1907): the first uranium-lead ages.
2. C. Patterson, *Geochimica et Cosmochimica Acta* 10, 230 (1956): the age of the Earth; J. N. Connelly and co-workers, *Science* 338, 651 (2012): the age of the calcium- and aluminium-rich inclusions.
3. I. M. Villa and co-workers, *Pure and Applied Chemistry* 94, 1085 (2022): the half-lives of rubidium-87 and uranium-238; CIAAW, *Chemistry International* (2025): the isotope ratio of VPDB.
4. K. M. Cohen and co-workers, *Episodes* 48, 105 (2025): the international chronostratigraphic chart.
5. S. A. Wilde and co-workers, *Nature* 409, 175 (2001); J. W. Valley and co-workers, *Nature Geoscience* 7, 219 (2014): the zircons of the Jack Hills.
6. S. A. Bowring, I. S. Williams, *Contributions to Mineralogy and Petrology* 134, 3 (1999): the Acasta gneiss.
7. M. Schidlowski, *Nature* 333, 313 (1988): the isotopic record of carbon; T. M. McCollom, J. S. Seewald, *Earth and Planetary Science Letters* 243, 74 (2006): hydrothermal abiotic synthesis.
8. M. T. Rosing, *Science* 283, 674 (1999); M. A. van Zuilen, A. Lepland, G. Arrhenius, *Nature* 418, 627 (2002): the graphite of Isua.
9. S. J. Mojzsis and co-workers, *Nature* 384, 55 (1996); C. M. Fedo, M. J. Whitehouse, *Science* 296, 1448 (2002): the case of Akilia.
10. E. A. Bell and co-workers, *PNAS* 112, 14518 (2015): graphite in a zircon $4.1$ billion years old.
11. A. C. Allwood and co-workers, *Nature* 441, 714 (2006); T. Djokic and co-workers, *Nature Communications* 8, 15263 (2017): the stromatolites of Strelley Pool and Dresser.
12. J. P. Grotzinger, D. H. Rothman, *Nature* 383, 423 (1996): an abiotic model for the shape of stromatolites.
13. A. P. Nutman and co-workers, *Nature* 537, 535 (2016); A. C. Allwood and co-workers, *Nature* 563, 241 (2018): the cones of Isua.
14. J. W. Schopf, *Science* 260, 640 (1993); M. D. Brasier and co-workers, *Nature* 416, 76 (2002); J. M. García-Ruiz and co-workers, *Science* 302, 1194 (2003); J. W. Schopf and co-workers, *PNAS* 115, 53 (2018): the case of the Apex chert.
15. D. Wacey and co-workers, *Nature Geoscience* 4, 698 (2011): the microfossils of Strelley Pool.
16. M. S. Dodd and co-workers, *Nature* 543, 60 (2017); S. McMahon, *Proceedings of the Royal Society B* 286, 20192410 (2019): the structures of Nuvvuagittuq and chemical gardens.
17. J. J. Brocks and co-workers, *Science* 285, 1033 (1999); K. L. French and co-workers, *PNAS* 112, 5915 (2015): Archaean biomarkers and contamination.
18. C. H. Lineweaver, T. M. Davis, *Astrobiology* 2, 293 (2002); D. S. Spiegel, E. L. Turner, *PNAS* 109, 395 (2012); D. Kipping, *PNAS* 117, 11995 (2020): what the early appearance of life implies.
