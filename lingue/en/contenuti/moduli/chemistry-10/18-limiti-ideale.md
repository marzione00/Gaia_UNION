---
id: m18
titolo: How far the ideal gas holds
sottotitolo: Beneath an arch of rock near {{colonia}}, Mattias Lund and Darko Vuković put the equation of state and that of van der Waals to the test with the nitrogen, helium and carbon dioxide of the air of {{pianeta}}, and look for the borders of each model
tipo: limiti
livello: approfondisci
minuti: 50
luogo: raro:arco
concetti: ideal gas equation of state; real gases and compressibility factor; van der Waals equation; critical temperature and liquefaction; kinetic model and temperature; orders of magnitude
fonti: P. Atkins, J. de Paula, J. Keeler, Atkins’ Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 1C; J. H. Dymond, K. N. Marsh, R. C. Wilhoit, K. C. Wong, Virial Coefficients of Pure Gases, Landolt-Börnstein IV/21A, Springer, 2002; R. Span, W. Wagner, A new equation of state for carbon dioxide, Journal of Physical and Chemical Reference Data 25 (1996) 1509-1596; Book of the galaxy, chapter “Gases and the gaseous state”, section “Real gases”
---
## An arch and a model {#arco}

North of {{colonia}}, the wind has carved out of a ridge of sandstone an arch of rock as high as a house of several storeys. Mattias Lund takes the class there for an unusual lesson, together with Darko Vuković. An arch of stone stands as long as its shape follows the line of the thrusts, Mattias explains; if the load changes too much, the same shape is no longer enough. Something similar happens with models of gases: each stands within certain conditions, and the lesson consists in finding them.

## The hypotheses of the ideal gas {#ipotesi}

The equation $PV = nRT$ arises from two hypotheses of the kinetic model: the molecules are points without volume, and between one collision and the next they neither attract nor repel one another. Both are false, but they become good approximations when the molecules are far from one another compared with their size and move so fast that the attractions count for little. In the air of {{pianeta}}, at sixteen bars, a mole of gas occupies about 1.5 litres, and the average distance between two molecules is about 1.4 nanometres, less than four times their diameter. On Earth, at one bar, the same distance is about 3.4 nanometres. The molecules of the air of {{pianeta}} are therefore close enough for their attractions to be felt.

## The compressibility factor {#z}

To measure how much a gas departs from the ideal model one uses the compressibility factor, $Z = PV/nRT$. Darko brings the values measured in the laboratory for three gases at sixteen bars and 19 degrees:

| Gas | $Z$ measured | $Z$ from van der Waals |
|---|---|---|
| Helium | 1.008 | 1.015 |
| Nitrogen | 0.997 | 0.989 |
| Carbon dioxide | 0.92 | 0.925 |

For helium and nitrogen the ideal equation is wrong by less than one per cent: for most of the colony’s calculations, the airlocks, the sounding balloons, the air cylinders, it is more than sufficient. For carbon dioxide the deviation is about eight per cent, and becomes important when precise numbers are needed, for example in the gas balance of a greenhouse.

## What the van der Waals equation does {#vdw}

In 1873 van der Waals corrected the ideal equation with two constants:

$$\left(P + \frac{a n^2}{V^2}\right)(V - nb) = nRT .$$

The constant $b$ takes account of the molecules’ own volume, which reduces the space in which they move; the constant $a$ takes account of the attractions, which reduce the force of the impacts against the walls. Helium, with small atoms and almost no attractions, has a tiny $a$, and the volume prevails: $Z$ rises above 1. Carbon dioxide, with large, polarisable molecules, has a large $a$, and the attractions prevail: $Z$ falls below 1.

The table shows that the van der Waals equation gets the direction of the deviation right for all three gases, while it sometimes gets its size wrong. For nitrogen it predicts a deviation almost four times larger than the one measured. The reason is that the constants $a$ and $b$ are obtained from the critical point of the gas, at $-147$ degrees for nitrogen, and describe the gas well near those conditions; at room temperature, very far from the critical point, nitrogen behaves almost like an ideal gas, and the equation exaggerates the attractions.

::: figura libro-z
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[200,""],"sx":1.2,"sy":260,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[0.15,"0.8"],[0.35,"1.0"],[0.55,"1.2"],[0.75,"1.4"]]},{"t":"text","p":[40,30],"s":"Z = PV/(nRT)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"pressure (bar)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[0,0.35],[420,0.35]],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[582,151],"s":"ideal gas","c":"muted","size":11,"a":"end"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3506695],[5,0.3533615],[10,0.3567572],[15,0.3601866],[20,0.3636496],[25,0.3671456],[30,0.3706743],[35,0.3742353],[40,0.3778282],[45,0.3814527],[50,0.3851083],[55,0.3887946],[60,0.3925113],[65,0.3962579],[70,0.400034],[75,0.4038393],[80,0.4076733],[85,0.4115357],[90,0.4154259],[95,0.4193436],[100,0.4232885],[105,0.42726],[110,0.4312579],[115,0.4352816],[120,0.4393308],[125,0.4434051],[130,0.4475041],[135,0.4516274],[140,0.4557746],[145,0.4599453],[150,0.4641392],[155,0.4683558],[160,0.4725947],[165,0.4768557],[170,0.4811383],[175,0.4854421],[180,0.4897668],[185,0.4941121],[190,0.4984775],[195,0.5028627],[200,0.5072674],[205,0.5116912],[210,0.5161337],[215,0.5205947],[220,0.5250739],[225,0.5295708],[230,0.5340851],[235,0.5386166],[240,0.5431649],[245,0.5477298],[250,0.5523108],[255,0.5569078],[260,0.5615203],[265,0.5661482],[270,0.5707912],[275,0.5754489],[280,0.580121],[285,0.5848074],[290,0.5895077],[295,0.5942218],[300,0.5989492],[305,0.6036898],[310,0.6084432],[315,0.6132094],[320,0.617988],[325,0.6227788],[330,0.6275815],[335,0.6323959],[340,0.6372219],[345,0.6420591],[350,0.6469074],[355,0.6517666],[360,0.6566364],[365,0.6615166],[370,0.6664071],[375,0.6713076],[380,0.6762179],[385,0.6811379],[390,0.6860674],[395,0.6910062],[400,0.695954],[405,0.7009108],[410,0.7058764],[415,0.7108505],[420,0.7158331]],"c":"force3","w":2.4},{"t":"text","p":[590,67.9],"s":"H₂","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3493515],[5,0.3467984],[10,0.3437019],[15,0.340717],[20,0.3378497],[25,0.3351068],[30,0.3324949],[35,0.3300206],[40,0.3276908],[45,0.3255123],[50,0.3234921],[55,0.3216368],[60,0.3199532],[65,0.3184478],[70,0.317127],[75,0.315997],[80,0.3150636],[85,0.3143322],[90,0.3138078],[95,0.3134952],[100,0.3133984],[105,0.313521],[110,0.313866],[115,0.3144358],[120,0.3152321],[125,0.3162561],[130,0.3175082],[135,0.3189884],[140,0.3206957],[145,0.3226288],[150,0.3247857],[155,0.3271638],[160,0.3297602],[165,0.3325711],[170,0.3355927],[175,0.3388205],[180,0.34225],[185,0.3458759],[190,0.3496933],[195,0.3536965],[200,0.35788],[205,0.3622381],[210,0.366765],[215,0.371455],[220,0.3763022],[225,0.3813009],[230,0.3864452],[235,0.3917297],[240,0.3971487],[245,0.4026967],[250,0.4083686],[255,0.414159],[260,0.4200631],[265,0.4260758],[270,0.4321925],[275,0.4384087],[280,0.4447199],[285,0.4511219],[290,0.4576107],[295,0.4641824],[300,0.4708331],[305,0.4775594],[310,0.4843577],[315,0.4912249],[320,0.4981577],[325,0.5051532],[330,0.5122085],[335,0.5193208],[340,0.5264875],[345,0.5337062],[350,0.5409744],[355,0.54829],[360,0.5556506],[365,0.5630543],[370,0.5704991],[375,0.5779832],[380,0.5855046],[385,0.5930618],[390,0.6006532],[395,0.6082771],[400,0.615932],[405,0.6236167],[410,0.6313297],[415,0.6390698],[420,0.6468357]],"c":"force2","w":2.4},{"t":"text","p":[590,85.8],"s":"N₂","c":"force2","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3480218],[5,0.3400913],[10,0.330142],[15,0.3201594],[20,0.3101521],[25,0.3001308],[30,0.2901078],[35,0.2800979],[40,0.2701184],[45,0.2601896],[50,0.2503351],[55,0.2405821],[60,0.2309622],[65,0.2215111],[70,0.2122694],[75,0.2032821],[80,0.1945991],[85,0.1862743],[90,0.1783651],[95,0.1709312],[100,0.1640328],[105,0.157729],[110,0.1520751],[115,0.1471207],[120,0.1429071],[125,0.1394653],[130,0.1368152],[135,0.1349647],[140,0.1339097],[145,0.1336357],[150,0.1341184],[155,0.1353264],[160,0.1372222],[165,0.139765],[170,0.1429117],[175,0.1466186],[180,0.1508426],[185,0.1555418],[190,0.1606765],[195,0.1662092],[200,0.1721049],[205,0.1783315],[210,0.1848593],[215,0.1916611],[220,0.1987123],[225,0.2059902],[230,0.2134747],[235,0.2211471],[240,0.2289907],[245,0.2369904],[250,0.2451325],[255,0.2534046],[260,0.2617954],[265,0.2702946],[270,0.2788932],[275,0.2875826],[280,0.2963553],[285,0.3052043],[290,0.3141233],[295,0.3231066],[300,0.3321488],[305,0.3412453],[310,0.3503916],[315,0.3595836],[320,0.3688178],[325,0.3780907],[330,0.3873993],[335,0.3967407],[340,0.4061123],[345,0.4155116],[350,0.4249365],[355,0.4343849],[360,0.4438549],[365,0.4533448],[370,0.4628528],[375,0.4723777],[380,0.4819178],[385,0.491472],[390,0.501039],[395,0.5106178],[400,0.5202074],[405,0.5298066],[410,0.5394148],[415,0.5490309],[420,0.5586543]],"c":"force","w":2.4},{"t":"text","p":[590,108.7],"s":"CH₄","c":"force","size":12,"a":"start"}]}
---
Compressibility factor of hydrogen, nitrogen and methane at $300\un{K}$, calculated with the van der Waals equation, which reproduces the qualitative trend of the measurements. For methane, with more intense dispersion forces, the attractions prevail at moderate pressures; for hydrogen the molecular volume already prevails at low pressures.
:::

## Carbon dioxide near the critical point {#critico}

Carbon dioxide, at 19 degrees, is a little below its critical temperature, 31 degrees. When it is compressed at constant temperature, at about 56 bars it begins to liquefy. There the ideal model fails completely: it predicts a gas that goes on being compressed, while in reality the volume suddenly collapses, at constant pressure, down to the volume of the liquid. The van der Waals equation, by contrast, predicts liquefaction, and with the constants of carbon dioxide gives a critical temperature of 31 degrees and a critical pressure of 74 bars, close to the measured values. But it goes wrong elsewhere: at the critical point it predicts a compressibility factor of 0.375, while the measured value is 0.274, and it gives liquid densities that are wrong by tens of per cent. For precise calculations, such as those for the laboratory’s cylinders, Darko uses equations of state with dozens of parameters, obtained from thousands of measurements.

## The limits of the kinetic model {#cinetico}

The kinetic model too has its borders. It treats molecules as rigid little balls, while real molecules rotate and vibrate, and absorb part of the energy: this is why heating a mole of nitrogen at constant volume takes about 5/3 of the energy needed for a mole of helium. It treats collisions as instantaneous, and at sixteen bars the molecules spend a not negligible fraction of their time near other molecules. And it predicts that at very low temperatures the molecules come to a stop, while quantum mechanics assigns them a residual motion that the classical laws ignore. For the air of {{pianeta}} at 19 degrees, none of these effects changes the results of the gas laws by more than a few per cent.

## The rule Darko teaches {#regola}

Darko sums up the borders in a practical rule. The ideal equation is good, to within one per cent, for gases far from liquefaction, such as nitrogen, helium, argon and oxygen at room temperature, up to a few tens of bars. A correction is needed for gases close to their critical temperature, such as carbon dioxide at room temperature, at just a few bars. And an accurate equation of state is needed, instead of the van der Waals one, when working near the critical point or with liquids. The shape of the arch, Mattias concludes, looking at the rock, stands because its line follows the thrusts; a model stands if one knows where its borders run.

## Questions {#esercizi}

::: esercizio The error on the moles [medio]
A 10-litre cylinder contains carbon dioxide at 16 bars and 19 degrees. By what percentage is the ideal equation wrong about the number of moles, if the compressibility factor is 0.92?
>>> soluzione
The true number is $n = PV/(ZRT)$: the ideal one is smaller by a factor of 0.92, that is, by about 8 per cent.
:::

::: esercizio The Boyle temperature [avanzato]
In the van der Waals model, the compressibility factor stays close to 1 at low pressure when $T = a/(Rb)$. Calculate this temperature for nitrogen, with $a = 1.370$ litres squared bar per mole squared, $b = 0.0387$ litres per mole and $R = 0.08314$ litre bars per mole per kelvin, and compare it with the measured value, about 327 kelvins.
>>> soluzione
$T = 1.370/(0.08314 \times 0.0387) \approx 426$ kelvins, about a hundred kelvins more than the measured value: the model exaggerates the attractions of nitrogen.
:::
