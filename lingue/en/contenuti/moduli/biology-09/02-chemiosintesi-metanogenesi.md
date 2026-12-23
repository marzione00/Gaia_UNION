---
id: m02
titolo: Chemical energy in the dark
sottotitolo: Donors, acceptors and the calculation of methanogenesis away from the standard
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: chemosynthesis; chemoautotrophs; electron donor; electron acceptor; methanogenesis; acetogenesis; Gibbs energy under non-standard conditions; Henry's law; minimum energy threshold; syntrophy
fonti: A. M. Shaw, Astrochemistry, §8.8; B. Schink, Microbiology and Molecular Biology Reviews 61, 262 (1997); Book of the galaxy, chapter “Hydrothermal vents and early metabolism”, sections “Chemical energy in the dark”, “Methanogenesis away from standard conditions” and “Temperature and thermodynamic favour”
c-gr: g/9.81
---

The station base of {{pianeta}} houses the geochemistry laboratory, where Gunnar Eliasson keeps a single curve on the wall: the energy of methanogenesis as a function of the hydrogen pressure.

The module explains how that curve is built and why it decides which organisms live where.

## Donors and acceptors {#donatori}

Every reaction that supplies energy to a chemoautotroph is an oxidation-reduction.

One substance, the **electron donor**, is oxidised by giving up electrons; another, the **acceptor**, is reduced by accepting them.

The difference between the reduction potentials establishes how much energy the reaction can supply:

$$\Delta G = -nF(E_{\text{acceptor}} - E_{\text{donor}}) ,$$

with the Faraday constant equal to 96,485 coulombs per mole.

| Metabolism | Donor | Acceptor | Requires oxygen |
|---|---|---|---|
| hydrogen oxidation | H₂ | O₂ | yes |
| sulfide oxidation | H₂S | O₂ or nitrate | yes or almost |
| iron oxidation | Fe²⁺ | O₂ | yes |
| sulfate reduction | H₂ | sulfate | no |
| methanogenesis | H₂ | CO₂ | no |
| acetogenesis | H₂ | CO₂ | no |

The last three rows are the only ones possible on a planet without free oxygen, and among these methanogenesis and acetogenesis use the two gases that geology supplies in abundance.

The quantitative comparison clarifies why methanogens live only where oxygen is missing.

At pH 7 the standard potentials are about minus 0.41 volts for the hydrogen couple, minus 0.24 for the one between carbon dioxide and methane, plus 0.82 for the oxygen one.

Methanogenesis transfers eight electrons per molecule of methane:

$$\Delta G = -8 \times 96{,}485 \times 0.17 = -131 \ \text{kJ/mol} .$$

The same four molecules of hydrogen oxidised by oxygen transfer eight electrons with a difference of 1.23 volts, that is, about minus 950 kilojoules per mole, more than seven times as much.

## Methanogenesis away from standard conditions {#fuori}

The reaction of the hydrogenotrophic methanogens is written

$$\mathrm{CO_2} + 4\,\mathrm{H_2} \longrightarrow \mathrm{CH_4} + 2\,\mathrm{H_2O} ,$$

and with the standard Gibbs energies of formation it gives minus 130.6 kilojoules per mole at twenty-five degrees.

The standard value refers to gases at one bar, a condition very far from any natural environment, where hydrogen is scarce.

The reaction quotient is written with the partial pressures, and the activity of liquid water is one:

$$Q = \frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}} \, p_{\mathrm{H_2}}^4} .$$

For a dissolved gas the pressure to use is the one with which the solution would be in equilibrium, linked to the concentration by Henry’s law: at twenty-five degrees a litre of water in equilibrium with hydrogen at one bar contains about 0.78 millimoles of it.

::: legge Gibbs energy of methanogenesis
$$\Delta G = \Delta G^\circ + RT\ln 10 \, \log_{10}\frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}}} - 4RT\ln 10 \, \log_{10} p_{\mathrm{H_2}}$$
At twenty-five degrees the factor $RT\ln 10$ is 5.71 kilojoules per mole, so every reduction of hydrogen by a factor of ten makes the energy less negative by 22.8 kilojoules per mole.
:::

The dependence on hydrogen is strong because four molecules of it are needed, so it appears to the fourth power.

| pH₂ (bar) | ΔG (kJ/mol), with methane and carbon dioxide at the same pressure |
|---|---|
| 1 | −130.6 |
| 10⁻² | −85.0 |
| 10⁻³ | −62.1 |
| 10⁻⁴ | −39.3 |
| 10⁻⁵ | −16.5 |
| 10⁻⁶ | +6.4 |

The last but one row is already below the useful threshold, and the last shows the reversal: below about two millionths of a bar the reaction proceeds backwards, and methane tends to react with water producing hydrogen and carbon dioxide.

::: figura libro-metanogenesi
{"w":760,"h":330,"items":[{"t":"axes","o":[90,300],"x":[620,"log₁₀ p(H₂/bar)"],"y":[275,"ΔG (kJ/mol)"],"sx":60,"sy":1,"xt":[[0,"-8"],[1,"-7"],[2,"-6"],[3,"-5"],[4,"-4"],[5,"-3"],[6,"-2"],[7,"-1"],[8,"0"]],"yt":[[0,"−180"],[40,"−140"],[80,"−100"],[120,"−60"],[160,"−20"],[200,"20"],[240,"60"]]},{"t":"line","p":[90,120,570,120],"c":"muted","w":1.2},{"t":"text","p":[576,124],"s":"0","c":"muted","size":11,"a":"start"},{"t":"line","p":[90,140,570,140],"c":"force","w":1.2,"dash":true},{"t":"text","p":[414,134],"s":"minimum for a cell","c":"force","size":11,"a":"start"},{"t":"plot","o":[90,300],"sx":60,"sy":1,"pts":[[0.2,238.8859155],[0.3,236.6027117],[0.4,234.3195079],[0.5,232.0363041],[0.6,229.7531003],[0.7,227.4698965],[0.8,225.1866927],[0.9,222.9034889],[1,220.6202851],[1.1,218.3370813],[1.2,216.0538775],[1.3,213.7706737],[1.4,211.4874699],[1.5,209.2042661],[1.6,206.9210623],[1.7,204.6378585],[1.8,202.3546547],[1.9,200.0714509],[2,197.7882471],[2.1,195.5050433],[2.2,193.2218395],[2.3,190.9386357],[2.4,188.6554319],[2.5,186.3722281],[2.6,184.0890243],[2.7,181.8058205],[2.8,179.5226167],[2.9,177.2394129],[3,174.9562091],[3.1,172.6730053],[3.2,170.3898015],[3.3,168.1065977],[3.4,165.8233938],[3.5,163.54019],[3.6,161.2569862],[3.7,158.9737824],[3.8,156.6905786],[3.9,154.4073748],[4,152.124171],[4.1,149.8409672],[4.2,147.5577634],[4.3,145.2745596],[4.4,142.9913558],[4.5,140.708152],[4.6,138.4249482],[4.7,136.1417444],[4.8,133.8585406],[4.9,131.5753368],[5,129.292133],[5.1,127.0089292],[5.2,124.7257254],[5.3,122.4425216],[5.4,120.1593178],[5.5,117.876114],[5.6,115.5929102],[5.7,113.3097064],[5.8,111.0265026],[5.9,108.7432988],[6,106.460095],[6.1,104.1768912],[6.2,101.8936874],[6.3,99.6104836],[6.4,97.3272798],[6.5,95.044076],[6.6,92.7608722],[6.7,90.4776684],[6.8,88.1944646],[6.9,85.9112608],[7,83.628057],[7.1,81.3448532],[7.2,79.0616494],[7.3,76.7784456],[7.4,74.4952418],[7.5,72.212038],[7.6,69.9288342],[7.7,67.6456304],[7.8,65.3624266],[7.9,63.0792228],[8,60.796019]],"c":"force3","w":2.4},{"t":"text","p":[576,243.2],"s":"CH₄/CO₂ = 100","c":"force3","size":11,"a":"start"},{"t":"plot","o":[90,300],"sx":60,"sy":1,"pts":[[0,232.0363041],[0.1,229.7531003],[0.2,227.4698965],[0.3,225.1866927],[0.4,222.9034889],[0.5,220.6202851],[0.6,218.3370813],[0.7,216.0538775],[0.8,213.7706737],[0.9,211.4874699],[1,209.2042661],[1.1,206.9210623],[1.2,204.6378585],[1.3,202.3546547],[1.4,200.0714509],[1.5,197.7882471],[1.6,195.5050433],[1.7,193.2218395],[1.8,190.9386357],[1.9,188.6554319],[2,186.3722281],[2.1,184.0890243],[2.2,181.8058205],[2.3,179.5226167],[2.4,177.2394129],[2.5,174.9562091],[2.6,172.6730053],[2.7,170.3898015],[2.8,168.1065977],[2.9,165.8233938],[3,163.54019],[3.1,161.2569862],[3.2,158.9737824],[3.3,156.6905786],[3.4,154.4073748],[3.5,152.124171],[3.6,149.8409672],[3.7,147.5577634],[3.8,145.2745596],[3.9,142.9913558],[4,140.708152],[4.1,138.4249482],[4.2,136.1417444],[4.3,133.8585406],[4.4,131.5753368],[4.5,129.292133],[4.6,127.0089292],[4.7,124.7257254],[4.8,122.4425216],[4.9,120.1593178],[5,117.876114],[5.1,115.5929102],[5.2,113.3097064],[5.3,111.0265026],[5.4,108.7432988],[5.5,106.460095],[5.6,104.1768912],[5.7,101.8936874],[5.8,99.6104836],[5.9,97.3272798],[6,95.044076],[6.1,92.7608722],[6.2,90.4776684],[6.3,88.1944646],[6.4,85.9112608],[6.5,83.628057],[6.6,81.3448532],[6.7,79.0616494],[6.8,76.7784456],[6.9,74.4952418],[7,72.212038],[7.1,69.9288342],[7.2,67.6456304],[7.3,65.3624266],[7.4,63.0792228],[7.5,60.796019],[7.6,58.5128152],[7.7,56.2296114],[7.8,53.9464076],[7.9,51.6632038],[8,49.38]],"c":"force2","w":2.4},{"t":"text","p":[576,254.6],"s":"CH₄/CO₂ = 1","c":"force2","size":11,"a":"start"},{"t":"plot","o":[90,300],"sx":60,"sy":1,"pts":[[0,220.6202851],[0.1,218.3370813],[0.2,216.0538775],[0.3,213.7706737],[0.4,211.4874699],[0.5,209.2042661],[0.6,206.9210623],[0.7,204.6378585],[0.8,202.3546547],[0.9,200.0714509],[1,197.7882471],[1.1,195.5050433],[1.2,193.2218395],[1.3,190.9386357],[1.4,188.6554319],[1.5,186.3722281],[1.6,184.0890243],[1.7,181.8058205],[1.8,179.5226167],[1.9,177.2394129],[2,174.9562091],[2.1,172.6730053],[2.2,170.3898015],[2.3,168.1065977],[2.4,165.8233938],[2.5,163.54019],[2.6,161.2569862],[2.7,158.9737824],[2.8,156.6905786],[2.9,154.4073748],[3,152.124171],[3.1,149.8409672],[3.2,147.5577634],[3.3,145.2745596],[3.4,142.9913558],[3.5,140.708152],[3.6,138.4249482],[3.7,136.1417444],[3.8,133.8585406],[3.9,131.5753368],[4,129.292133],[4.1,127.0089292],[4.2,124.7257254],[4.3,122.4425216],[4.4,120.1593178],[4.5,117.876114],[4.6,115.5929102],[4.7,113.3097064],[4.8,111.0265026],[4.9,108.7432988],[5,106.460095],[5.1,104.1768912],[5.2,101.8936874],[5.3,99.6104836],[5.4,97.3272798],[5.5,95.044076],[5.6,92.7608722],[5.7,90.4776684],[5.8,88.1944646],[5.9,85.9112608],[6,83.628057],[6.1,81.3448532],[6.2,79.0616494],[6.3,76.7784456],[6.4,74.4952418],[6.5,72.212038],[6.6,69.9288342],[6.7,67.6456304],[6.8,65.3624266],[6.9,63.0792228],[7,60.796019],[7.1,58.5128152],[7.2,56.2296114],[7.3,53.9464076],[7.4,51.6632038],[7.5,49.38],[7.6,47.0967962],[7.7,44.8135924],[7.8,42.5303886],[7.9,40.2471848],[8,37.963981]],"c":"force4","w":2.4},{"t":"text","p":[576,266],"s":"CH₄/CO₂ = 0.01","c":"force4","size":11,"a":"start"},{"t":"circle","p":[330,159.3,5],"c":"force2"}]}
---
Gibbs energy of methanogenesis at $25\,^\circ\mathrm C$ as a function of the hydrogen pressure, for three ratios of the pressures of methane and carbon dioxide. Every tenfold decrease in hydrogen raises the line by about $22.8\un{kJ/mol}$. The dashed line shows the minimum energy that, according to the classic estimates, a cell manages to use; the point corresponds to $10^{-4}\un{bar}$ of hydrogen, where $\Delta G\simeq-39\un{kJ/mol}$.
:::

## The minimum energy threshold {#soglia}

An exergonic reaction is useful to a cell only if it releases enough energy to be coupled to the synthesis of ATP.

In cells that synthesis requires between fifty and seventy kilojoules per mole, and ATP synthase uses the passage of three or four protons.

The minimum usable energy therefore corresponds to one proton, that is, about a third of the energy needed for one ATP: Bernhard Schink, in 1997, estimated it at about twenty kilojoules per mole, and in some sediments organisms active at around ten have been observed.

With methane and carbon dioxide at the same pressure, the limit of twenty kilojoules per mole is reached for

$$\log_{10} p_{\mathrm{H_2}} = \frac{-130.6 + 20}{22.83} = -4.84 ,$$

that is, a pressure of $1.4\times10^{-5}$ bar, corresponding to a dissolved concentration of about eleven nanomoles per litre.

In terrestrial sediments where methanogenesis prevails the dissolved hydrogen stays precisely around some ten nanomoles per litre.

Where there is sulfate, the bacteria that reduce it obtain more energy from each molecule of hydrogen and lower it to one or two nanomoles per litre, below the threshold of the methanogens.

The competition for hydrogen is therefore a thermodynamic competition, and it is won by the organisms that manage to work at the lowest concentration.

## The syntrophies {#sintrofie}

The reaction quotient works in the cell’s favour.

The methane produced moves away and carbon dioxide is often abundant: both things make the quotient small and help the reaction.

The same principle allows methanogens to help other organisms.

A bacterium that ferments fatty acids and releases hydrogen obtains energy only if the hydrogen stays very scarce; a nearby methanogen, which consumes it, makes the bacterium’s reaction possible and draws its own nourishment from it.

These collaborations are called **syntrophies**, and the register of the chimneys reports two of them measured in the local biofilms.

| Syntrophic pair | Reaction of the donor | Hydrogen threshold |
|---|---|---|
| propionate fermenter with methanogen | propionate to acetate, carbon dioxide and hydrogen | below 10 Pa |
| acetate oxidiser with methanogen | acetate to carbon dioxide and hydrogen | below 1 Pa |

The second row is remarkable because it reverses the usual direction: acetate, normally a product, is oxidised here, and the reaction is possible only because the methanogen keeps the hydrogen below one pascal.

## The effect of temperature {#temperatura}

Methanogenesis turns five molecules of gas into one of gas and two of liquid, so it lowers the entropy a great deal.

With the standard enthalpies and entropies one finds minus 253.0 kilojoules per mole and minus 410.4 joules per mole per kelvin.

The entropy term is positive and grows with temperature, so heating makes the reaction less favourable.

At a hundred degrees, neglecting the variation of the two parameters with temperature:

$$\Delta G^\circ = -253.0 + 373.15 \times 0.4104 = -99.9 \ \text{kJ/mol} ,$$

and the value vanishes around

$$T = \frac{\Delta H^\circ}{\Delta S^\circ} = \frac{253{,}000}{410.4} = 616 \ \text{K} ,$$

that is, 343 degrees.

When the hydrogen pressure is low, the two effects add up, because the logarithmic term too grows with temperature.

| pH₂ (bar) | Temperature above which the reaction stops paying |
|---|---|
| 1 | 343 °C |
| 10⁻² | 176 °C |
| 10⁻⁴ | 80 °C |

A hyperthermophilic methanogen that lives at a hundred degrees needs much more hydrogen than one from cold sediments, and finds it only near gas-rich fluids.

The register of the chimneys notes the local consequence: in the mixing zone of the Pagus Urtalha field, where the fluid is diluted a hundred times, methanogenesis still yields about a hundred and fifteen kilojoules per mole, that is, almost six times the threshold.

::: figura libro-temperatura
{"w":800,"h":300,"items":[{"t":"axes","o":[90,270],"x":[660,"temperature (°C)"],"y":[250,"ΔG (kJ/mol)"],"sx":1.5,"sy":1.2,"xt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"],[300,"300"],[350,"350"]],"yt":[[0,"−160"],[40,"−120"],[80,"−80"],[120,"−40"],[160,"0"],[200,"40"]]},{"t":"line","p":[90,78,615,78],"c":"muted","w":1.2},{"t":"plot","o":[90,270],"sx":1.5,"sy":1.2,"pts":[[0,19.1380285],[5,21.1899785],[10,23.2419285],[15,25.2938785],[20,27.3458285],[25,29.3977785],[30,31.4497285],[35,33.5016785],[40,35.5536285],[45,37.6055785],[50,39.6575285],[55,41.7094785],[60,43.7614285],[65,45.8133785],[70,47.8653285],[75,49.9172785],[80,51.9692285],[85,54.0211785],[90,56.0731285],[95,58.1250785],[100,60.1770285],[105,62.2289785],[110,64.2809285],[115,66.3328785],[120,68.3848285],[125,70.4367785],[130,72.4887285],[135,74.5406785],[140,76.5926285],[145,78.6445785],[150,80.6965285],[155,82.7484785],[160,84.8004285],[165,86.8523785],[170,88.9043285],[175,90.9562785],[180,93.0082285],[185,95.0601785],[190,97.1121285],[195,99.1640785],[200,101.2160285],[205,103.2679785],[210,105.3199285],[215,107.3718785],[220,109.4238285],[225,111.4757785],[230,113.5277285],[235,115.5796785],[240,117.6316285],[245,119.6835785],[250,121.7355285],[255,123.7874785],[260,125.8394285],[265,127.8913785],[270,129.9433285],[275,131.9952785],[280,134.0472285],[285,136.0991785],[290,138.1511285],[295,140.2030785],[300,142.2550285],[305,144.3069785],[310,146.3589285],[315,148.4108785],[320,150.4628285],[325,152.5147785],[330,154.5667285],[335,156.6186785],[340,158.6706285],[345,160.7225785],[350,162.7745285]],"c":"force3","w":2.4},{"t":"circle","p":[604.9,78,4],"c":"force3"},{"t":"text","p":[621,78.7],"s":"p(H₂) = 1 bar","c":"force3","size":11,"a":"start"},{"t":"plot","o":[90,270],"sx":1.5,"sy":1.2,"pts":[[0,60.973153],[5,63.7908933],[10,66.6086336],[15,69.4263739],[20,72.2441142],[25,75.0618545],[30,77.8795948],[35,80.6973351],[40,83.5150754],[45,86.3328157],[50,89.1505561],[55,91.9682964],[60,94.7860367],[65,97.603777],[70,100.4215173],[75,103.2392576],[80,106.0569979],[85,108.8747382],[90,111.6924785],[95,114.5102188],[100,117.3279591],[105,120.1456994],[110,122.9634397],[115,125.78118],[120,128.5989204],[125,131.4166607],[130,134.234401],[135,137.0521413],[140,139.8698816],[145,142.6876219],[150,145.5053622],[155,148.3231025],[160,151.1408428],[165,153.9585831],[170,156.7763234],[175,159.5940637],[180,162.411804],[185,165.2295444],[190,168.0472847],[195,170.865025],[200,173.6827653],[205,176.5005056],[210,179.3182459],[215,182.1359862],[220,184.9537265],[225,187.7714668],[230,190.5892071],[235,193.4069474],[240,196.2246877],[245,199.042428]],"c":"force2","w":2.4},{"t":"circle","p":[353.6,78,4],"c":"force2"},{"t":"text","p":[463.5,35.1],"s":"p(H₂) = 10⁻² bar","c":"force2","size":11,"a":"start"},{"t":"plot","o":[90,270],"sx":1.5,"sy":1.2,"pts":[[0,102.8082775],[5,106.3918081],[10,109.9753387],[15,113.5588693],[20,117.1423999],[25,120.7259305],[30,124.3094612],[35,127.8929918],[40,131.4765224],[45,135.060053],[50,138.6435836],[55,142.2271142],[60,145.8106448],[65,149.3941755],[70,152.9777061],[75,156.5612367],[80,160.1447673],[85,163.7282979],[90,167.3118285],[95,170.8953591],[100,174.4788898],[105,178.0624204],[110,181.645951],[115,185.2294816],[120,188.8130122],[125,192.3965428],[130,195.9800734],[135,199.5636041]],"c":"force","w":2.4},{"t":"circle","p":[209.7,78,4],"c":"force"},{"t":"text","p":[298.5,34.5],"s":"p(H₂) = 10⁻⁴ bar","c":"force","size":11,"a":"start"}]}
---
Gibbs energy of methanogenesis as a function of temperature, with methane and carbon dioxide at the same pressure and three hydrogen pressures, in the approximation of constant enthalpy and entropy. The points show the temperatures beyond which the reaction stops supplying energy: about $343$, $176$ and $80\,^\circ\mathrm C$.
:::

## From concentration to pressure {#henry}

The step that the classes most often get wrong concerns the use of Henry’s law.

The field measurements give dissolved concentrations, in millimoles per kilogram of fluid; the reaction quotient requires partial pressures in bars.

::: legge Henry’s law
$$c = k_H \, p$$
where $k_H$ is the Henry constant of the gas in the solvent, dependent on the temperature.
:::

| Gas | kH at 25 °C (mmol/(L·bar)) | kH at 60 °C | kH at 90 °C |
|---|---|---|---|
| hydrogen | 0.78 | 0.71 | 0.70 |
| methane | 1.4 | 0.88 | 0.74 |
| carbon dioxide | 34 | 15 | 9.4 |

The row of carbon dioxide shows the strongest dependence: its solubility falls by a factor of three and a half between twenty-five and ninety degrees, while that of hydrogen stays almost constant.

For the fluids of the Pagus Urtalha field, at 54 degrees, the calculation gives:

| Species | Measured concentration (mmol/kg) | Partial pressure (bar) |
|---|---|---|
| hydrogen | 6.1 | 8.4 |
| methane | 1.3 | 1.4 |
| carbon dioxide | 0.42 | 0.025 |

The partial pressure of hydrogen exceeds eight bars, an enormous value compared with the pressures of sediments, and this explains the available energy calculated in the previous section.

The reaction quotient is

$$Q = \frac{1.4}{0.025 \times 8.4^4} = 1.1\times10^{-2} ,$$

and the logarithmic term, at 327 kelvins,

$$RT\ln Q = 8.314\times10^{-3} \times 327 \times \ln(1.1\times10^{-2}) = -12.2 \ \text{kJ/mol} .$$

Added to the standard value at the same temperature, minus 118.8 kilojoules per mole, it gives minus 131 kilojoules per mole.

The value is greater than the one reported in the previous section, a hundred and fifteen kilojoules per mole, because that number refers to the mixing zone, where the fluid is diluted with sea water and the hydrogen pressure falls by two orders of magnitude.

The register of the chimneys notes the lesson: the available energy depends on where it is measured, and a value referred to the mouth of the chimney overestimates what an organism finds in the pore where it lives.

## Questions {#esercizi}

::: esercizio The effect of a factor of ten [base]
By how much does the energy of methanogenesis change if the hydrogen pressure falls by a factor of a hundred, at 25 degrees?
>>> soluzione
Two factors of ten, so $2 \times 22.8 = 45.6$ kilojoules per mole less in its favour.
:::

::: esercizio The threshold of the sulfate reducers [medio]
Why do sulfate reducers exclude methanogens where sulfate is abundant?
>>> soluzione
Because they obtain more energy from each molecule of hydrogen, so they stay active at lower concentrations and lower the dissolved hydrogen to one or two nanomoles per litre, below the threshold that methanogens require.
:::

::: esercizio Temperature and hydrogen together [avanzato]
A methanogen lives at 90 degrees with hydrogen at 10⁻³ bar. Does the reaction yield enough for it?
>>> soluzione
The enthalpy and entropy term at 363 kelvins gives $-253.0 + 363 \times 0.4104 = -104.0$ kilojoules per mole. The logarithmic term is $-4RT\ln 10 \log_{10}(10^{-3}) = 12 \times 8.314\times10^{-3} \times 363 \times 2.303 = 83.4$ kilojoules per mole, so the overall energy is minus 20.6 kilojoules per mole.
:::
