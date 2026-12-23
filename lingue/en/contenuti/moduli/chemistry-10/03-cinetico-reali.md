---
id: m03
titolo: Molecules in motion and real gases
sottotitolo: How the kinetic model explains pressure and temperature, how fast molecules run and how much space they have at sixteen bars, why helium escapes from seals and when a gas stops being ideal, at the compressor outpost of {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:avamposto
concetti: kinetic model and temperature; molecular speeds; effusion and Graham's law; diffusion and mean free path; real gases and compressibility factor; van der Waals equation; critical temperature and liquefaction
fonti: J. C. Maxwell, Illustrations of the dynamical theory of gases, Philosophical Magazine 19 (1860) 19-32; T. Graham, On the motion of gases, Philosophical Transactions of the Royal Society 136 (1846) 573-631; J. D. van der Waals, Over de continuïteit van den gas- en vloeistoftoestand, doctoral thesis, Leiden, 1873; J. H. Dymond, R. C. Wilhoit, The Virial Coefficients of Pure Gases and Mixtures, Springer, 2002; Book of the galaxy, chapter “Gases and the gaseous state”, sections from “The kinetic model” to “Real gases”
c-vn2: sqrt(3*8.314*T/0.028)
c-vhe: sqrt(3*8.314*T/0.004)
c-vco2: sqrt(3*8.314*T/0.044)
c-lam: 1.380649e-23*T/(sqrt(2)*pi*(3.7e-10)^2*pPa)*1e9
c-ek: 1.5*8.314*T/1000
---
## The compressor outpost {#avamposto}

At the northern outpost of {{colonia}}, Hamid Rostami runs the compressors that fill the teams’ cylinders and the tanks for the balloons. It is a place where gases behave in ways that escape the laws of the first chapter: helium is lost through the seals faster than air, air cylinders at two hundred bars contain a little less gas than the equation of state predicts, and carbon dioxide, when compressed, at a certain point becomes liquid. To understand these behaviours one has to look inside the gas, at its molecules.

## The kinetic model {#modello}

The kinetic theory of gases, developed in the nineteenth century by Rudolf Clausius, James Clerk Maxwell and Ludwig Boltzmann, describes a gas with four hypotheses: the molecules are extremely numerous and in disordered motion; their volume is negligible compared with that of the container; between one collision and the next they move in straight lines without attracting or repelling one another; the collisions are elastic. Pressure is the average effect of the impacts against the walls, and a calculation of the momentum transferred gives

$$PV = \tfrac13\, N m\, \overline{v^2} ,$$

where $N$ is the number of molecules, $m$ the mass of each and $\overline{v^2}$ the average of the squares of the speeds. Comparing with $PV = nRT$, the average translational kinetic energy of a mole of molecules comes out as

$$E_c = \tfrac32 RT .$$

The absolute temperature measures the average kinetic energy of the molecules, and this is the same for all gases at the same temperature: at the average temperature of {{pianeta}} it is about {{ek|2}} kilojoules per mole, for helium as for carbon dioxide.

## How fast they run {#velocita}

For the same energy, light molecules are faster. The root mean square speed is

$$v_{\mathrm{qm}} = \sqrt{\frac{3RT}{M}} ,$$

with the molar mass in kilograms per mole. At the average temperature of {{pianeta}} nitrogen molecules run on average at about {{vn2|0}} metres per second, those of carbon dioxide at {{vco2|0}}, helium atoms at {{vhe|0}}. Pressure leaves these speeds unchanged: at sixteen bars the molecules are more numerous, and run as they do on Earth at the same temperature.

## Not all at the same speed {#distribuzione}

The root mean square speed is an average: in the gas some molecules are almost still, others run three or four times faster. In 1860 Maxwell derived the distribution of the speeds, an asymmetrical bell-shaped curve with a long tail towards high speeds; its shape is discussed in the physics volume. The tail has important consequences for a planet. In the highest layers of the atmosphere, where molecules hardly strike anything any more, those of the tail that exceed the escape velocity, about {{vesc|1}} kilometres per second for {{pianeta}}, can escape into space. Light atoms, such as hydrogen and helium, have much longer tails, and over billions of years a planet loses mostly those. It is one of the reasons why the air of {{pianeta}}, like the Earth’s, is made of heavy molecules.

## How much space they have {#spazio}

A gas is mostly empty space, even under the dense air of {{pianeta}}. At sixteen bars and the average temperature, every molecule has on average a little cube about 1.4 nanometres on a side; a nitrogen molecule has a diameter of about 0.37 nanometres. The molecules therefore occupy about one hundredth of the volume of the gas, against less than a thousandth in the Earth’s air. Between one collision and the next, a nitrogen molecule travels on average a stretch called the mean free path,

$$\lambda = \frac{k_B T}{\sqrt2\, \pi d^2 P} ,$$

which on Earth is about 68 nanometres and on {{pianeta}}, sixteen times less, about {{lam|1}} nanometres. Every molecule undergoes more than a hundred billion collisions a second.

## Effusion and diffusion {#effusione}

Effusion is the passage of a gas through a tiny hole towards a region of lower pressure. The number of molecules that pass is proportional to their average speed, and hence inversely proportional to the square root of the molar mass. Thomas Graham discovered it experimentally in 1846:

$$\frac{v_\mathrm{A}}{v_\mathrm{B}} = \sqrt{\frac{M_\mathrm{B}}{M_\mathrm{A}}} .$$

Helium effuses about 2.65 times faster than nitrogen. This is why the seals of the outpost’s helium tanks have to be checked every week, while those of the air cylinders once a month; and this is why Hamid looks for leaks with helium, which is the first to come out of any defect. Diffusion, the spontaneous mixing of one gas with another, follows a similar law, but is much slower, because each molecule proceeds in zigzags among billions of collisions; in the dense air of {{pianeta}}, with a mean free path sixteen times shorter, it is also sixteen times slower than on Earth.

## Compression heats {#scalda}

The kinetic model also explains a phenomenon Hamid knows well. When a piston compresses a gas, the molecules that strike it bounce back faster, like a ball hit by a racket coming towards it: the gas warms up. If the compression is rapid and the heat has no time to get out, the temperature rises a great deal. Compressing the outside air from sixteen to two hundred bars in a single stroke would in theory raise the temperature above three hundred degrees. The outpost’s compressors therefore work in several stages, with a radiator between one stage and the next that brings the gas back close to room temperature, and the cylinders are filled slowly, being left to cool before their final pressure is read.

## Real gases {#reali}

The ideal gas equation holds when the molecules are far from one another. To measure how much a real gas departs from it one uses the compressibility factor, $Z = PV/(nRT)$, which is 1 for an ideal gas. Values below 1 indicate that the attractions between molecules prevail, holding them closer together; values above 1 that the molecules’ own volume prevails.

In 1873 Johannes van der Waals proposed correcting the equation with two parameters: the excluded volume $b$ of a mole of molecules and an attraction term proportional to the square of the concentration:

$$\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT .$$

For nitrogen, at sixteen bars and twenty degrees, the departure from ideality is a few thousandths, and the air of {{pianeta}} can be treated as an ideal gas with negligible error for almost all purposes. For pure carbon dioxide, at the same pressure, the attractions between its more polarisable molecules lower $Z$ by about eight per cent. For helium $Z$ is slightly above 1: the attractions between its atoms are extremely weak, and their own volume prevails. At two hundred bars, in the teams’ cylinders, air too departs by a few percentage points, and the register corrects the calculations with measured values of $Z$.

::: figura libro-z
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[200,""],"sx":1.2,"sy":260,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[0.15,"0.8"],[0.35,"1.0"],[0.55,"1.2"],[0.75,"1.4"]]},{"t":"text","p":[40,30],"s":"Z = PV/(nRT)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"pressure (bar)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[0,0.35],[420,0.35]],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[582,151],"s":"ideal gas","c":"muted","size":11,"a":"end"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3506695],[5,0.3533615],[10,0.3567572],[15,0.3601866],[20,0.3636496],[25,0.3671456],[30,0.3706743],[35,0.3742353],[40,0.3778282],[45,0.3814527],[50,0.3851083],[55,0.3887946],[60,0.3925113],[65,0.3962579],[70,0.400034],[75,0.4038393],[80,0.4076733],[85,0.4115357],[90,0.4154259],[95,0.4193436],[100,0.4232885],[105,0.42726],[110,0.4312579],[115,0.4352816],[120,0.4393308],[125,0.4434051],[130,0.4475041],[135,0.4516274],[140,0.4557746],[145,0.4599453],[150,0.4641392],[155,0.4683558],[160,0.4725947],[165,0.4768557],[170,0.4811383],[175,0.4854421],[180,0.4897668],[185,0.4941121],[190,0.4984775],[195,0.5028627],[200,0.5072674],[205,0.5116912],[210,0.5161337],[215,0.5205947],[220,0.5250739],[225,0.5295708],[230,0.5340851],[235,0.5386166],[240,0.5431649],[245,0.5477298],[250,0.5523108],[255,0.5569078],[260,0.5615203],[265,0.5661482],[270,0.5707912],[275,0.5754489],[280,0.580121],[285,0.5848074],[290,0.5895077],[295,0.5942218],[300,0.5989492],[305,0.6036898],[310,0.6084432],[315,0.6132094],[320,0.617988],[325,0.6227788],[330,0.6275815],[335,0.6323959],[340,0.6372219],[345,0.6420591],[350,0.6469074],[355,0.6517666],[360,0.6566364],[365,0.6615166],[370,0.6664071],[375,0.6713076],[380,0.6762179],[385,0.6811379],[390,0.6860674],[395,0.6910062],[400,0.695954],[405,0.7009108],[410,0.7058764],[415,0.7108505],[420,0.7158331]],"c":"force3","w":2.4},{"t":"text","p":[590,67.9],"s":"H₂","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3493515],[5,0.3467984],[10,0.3437019],[15,0.340717],[20,0.3378497],[25,0.3351068],[30,0.3324949],[35,0.3300206],[40,0.3276908],[45,0.3255123],[50,0.3234921],[55,0.3216368],[60,0.3199532],[65,0.3184478],[70,0.317127],[75,0.315997],[80,0.3150636],[85,0.3143322],[90,0.3138078],[95,0.3134952],[100,0.3133984],[105,0.313521],[110,0.313866],[115,0.3144358],[120,0.3152321],[125,0.3162561],[130,0.3175082],[135,0.3189884],[140,0.3206957],[145,0.3226288],[150,0.3247857],[155,0.3271638],[160,0.3297602],[165,0.3325711],[170,0.3355927],[175,0.3388205],[180,0.34225],[185,0.3458759],[190,0.3496933],[195,0.3536965],[200,0.35788],[205,0.3622381],[210,0.366765],[215,0.371455],[220,0.3763022],[225,0.3813009],[230,0.3864452],[235,0.3917297],[240,0.3971487],[245,0.4026967],[250,0.4083686],[255,0.414159],[260,0.4200631],[265,0.4260758],[270,0.4321925],[275,0.4384087],[280,0.4447199],[285,0.4511219],[290,0.4576107],[295,0.4641824],[300,0.4708331],[305,0.4775594],[310,0.4843577],[315,0.4912249],[320,0.4981577],[325,0.5051532],[330,0.5122085],[335,0.5193208],[340,0.5264875],[345,0.5337062],[350,0.5409744],[355,0.54829],[360,0.5556506],[365,0.5630543],[370,0.5704991],[375,0.5779832],[380,0.5855046],[385,0.5930618],[390,0.6006532],[395,0.6082771],[400,0.615932],[405,0.6236167],[410,0.6313297],[415,0.6390698],[420,0.6468357]],"c":"force2","w":2.4},{"t":"text","p":[590,85.8],"s":"N₂","c":"force2","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":1.2,"sy":260,"pts":[[1,0.3480218],[5,0.3400913],[10,0.330142],[15,0.3201594],[20,0.3101521],[25,0.3001308],[30,0.2901078],[35,0.2800979],[40,0.2701184],[45,0.2601896],[50,0.2503351],[55,0.2405821],[60,0.2309622],[65,0.2215111],[70,0.2122694],[75,0.2032821],[80,0.1945991],[85,0.1862743],[90,0.1783651],[95,0.1709312],[100,0.1640328],[105,0.157729],[110,0.1520751],[115,0.1471207],[120,0.1429071],[125,0.1394653],[130,0.1368152],[135,0.1349647],[140,0.1339097],[145,0.1336357],[150,0.1341184],[155,0.1353264],[160,0.1372222],[165,0.139765],[170,0.1429117],[175,0.1466186],[180,0.1508426],[185,0.1555418],[190,0.1606765],[195,0.1662092],[200,0.1721049],[205,0.1783315],[210,0.1848593],[215,0.1916611],[220,0.1987123],[225,0.2059902],[230,0.2134747],[235,0.2211471],[240,0.2289907],[245,0.2369904],[250,0.2451325],[255,0.2534046],[260,0.2617954],[265,0.2702946],[270,0.2788932],[275,0.2875826],[280,0.2963553],[285,0.3052043],[290,0.3141233],[295,0.3231066],[300,0.3321488],[305,0.3412453],[310,0.3503916],[315,0.3595836],[320,0.3688178],[325,0.3780907],[330,0.3873993],[335,0.3967407],[340,0.4061123],[345,0.4155116],[350,0.4249365],[355,0.4343849],[360,0.4438549],[365,0.4533448],[370,0.4628528],[375,0.4723777],[380,0.4819178],[385,0.491472],[390,0.501039],[395,0.5106178],[400,0.5202074],[405,0.5298066],[410,0.5394148],[415,0.5490309],[420,0.5586543]],"c":"force","w":2.4},{"t":"text","p":[590,108.7],"s":"CH₄","c":"force","size":12,"a":"start"}]}
---
Compressibility factor of hydrogen, nitrogen and methane at $300\un{K}$, calculated with the van der Waals equation, which reproduces the qualitative trend of the measurements. For methane, with more intense dispersion forces, the attractions prevail at moderate pressures; for hydrogen the molecular volume already prevails at low pressures.
:::

## What the attraction parameter measures {#parametro}

The parameter $a$ of the van der Waals equation measures the strength of the attractions between the molecules, and hence the same forces studied in the previous chapter of the book. It is about 0.035 litres squared bar per mole squared for helium, 1.37 for nitrogen, 3.64 for carbon dioxide, 5.54 for water: the same order as the boiling temperatures, from $-269$ degrees for helium to 100 for water. A gas with a large parameter $a$ departs more from the ideal law and is liquefied more easily. The parameter $b$, the excluded volume, goes from about 0.024 litres per mole for helium to about 0.04 for carbon dioxide: another, indirect measure of the size of the molecules.

::: figura libro-vdw-a
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":1.25,"sy":34,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"]]},{"t":"text","p":[40,26],"s":"a (bar L²/mol²)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"boiling temperature (K)","c":"ax","size":13,"a":"end"},{"t":"circle","p":[85.2,248.8,5],"c":"force"},{"t":"text","p":[93.2,242.8],"s":"He","c":"ax","size":12,"a":"start"},{"t":"circle","p":[176.8,203.4,5],"c":"force"},{"t":"text","p":[168.8,195.4],"s":"N₂","c":"ax","size":12,"a":"end"},{"t":"circle","p":[189.1,203.9,5],"c":"force"},{"t":"text","p":[197.1,215.9],"s":"Ar","c":"ax","size":12,"a":"start"},{"t":"circle","p":[219.6,171.7,5],"c":"force"},{"t":"text","p":[227.6,165.7],"s":"CH₄","c":"ax","size":12,"a":"start"},{"t":"circle","p":[286.4,107.5,5],"c":"force"},{"t":"text","p":[278.4,101.5],"s":"Xe","c":"ax","size":12,"a":"end"},{"t":"circle","p":[379.8,106.4,5],"c":"force"},{"t":"text","p":[387.8,118.4],"s":"NH₃","c":"ax","size":12,"a":"start"},{"t":"circle","p":[546.4,61.8,5],"c":"force"},{"t":"text","p":[538.4,53.8],"s":"H₂O","c":"ax","size":12,"a":"end"}]}
---
The parameter $a$ of the van der Waals equation as a function of the boiling temperature. Substances with more intense intermolecular forces have larger values of $a$ and boil at higher temperatures.
:::

## The critical temperature {#critica}

When a gas is compressed at constant temperature, the molecules come closer together, and if the thermal energy is not enough to overcome the attractions the gas condenses. Above a characteristic temperature, the critical temperature, no compression produces a liquid distinct from the gas. For carbon dioxide the critical temperature is 31.0 degrees: at the average temperature of {{pianeta}}, some twenty degrees, compressing pure carbon dioxide gives a liquid at around 57 bars. In this way the outpost keeps in cylinders, as a liquid, the carbon dioxide separated from the air for the greenhouses. For nitrogen the critical temperature is $-147$ degrees, and to liquefy it one first has to cool it a great deal.

## The model at work {#opera}

At the end of every shift Hamid notes in the register the three practical rules the model has taught him. The first: a light gas escapes faster, and the first sign of a faulty seal is always the pressure of the helium tanks. The second: in dense air diffusion is slow, and a leak of carbon dioxide in a closed room stays concentrated near the floor for hours unless a fan stirs it up; this is why the outpost’s sensors are low down. The third: at pressures up to a few tens of bars air is treated as an ideal gas, but carbon dioxide is not, and carbon dioxide tanks are filled by weighing them, never by reading the gauge alone.

## Questions {#esercizi}

::: esercizio Helium and carbon dioxide [avanzato]
How many times faster than carbon dioxide does helium effuse, at the same temperature and pressure?
>>> soluzione
$\sqrt{44.0/4.00} = \sqrt{11} \approx 3.3$ times.
:::

::: esercizio The real cylinder [avanzato]
According to the ideal gas equation, an air cylinder contains 100 moles. If the compressibility factor under its conditions is 1.04, how many moles does it really contain?
>>> soluzione
$n = PV/(ZRT)$: the true moles are $100/1.04 \approx 96$, 4 per cent fewer than the ideal equation predicts.
:::
