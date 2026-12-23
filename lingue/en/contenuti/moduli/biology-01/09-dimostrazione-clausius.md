---
id: m09
titolo: Where the Clausius-Clapeyron relation comes from
sottotitolo: From the condition of equilibrium to the vapour pressure curve
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:penitenti
concetti: vapour pressure; Clausius-Clapeyron relation; phase diagram; triple point; sublimation
fonti: B. P. E. Clapeyron, Mémoire sur la puissance motrice de la chaleur, Journal de l’École Polytechnique 14 (1834) 153-190; R. Clausius, Über die bewegende Kraft der Wärme, Annalen der Physik 155 (1850) 500-524; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 4 and 5; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016, section 6; Book of the galaxy, chapter “What life is”, section “The Clausius-Clapeyron relation”
c-Teb: 1730.63/(8.07131-log10(pBar*750.062))-233.426
---

## The starting point {#partenza}

Two phases of the same substance coexist when they have the same chemical potential. The condition holds along the whole curve that separates them in the phase diagram, so along the curve the differential of the two potentials is equal:

$$\mathrm{d}\mu_1 = \mathrm{d}\mu_2 .$$

For a pure substance the chemical potential coincides with the molar free energy, whose differential is

$$\mathrm{d}\mu = -S_m \,\mathrm{d}T + V_m \,\mathrm{d}p ,$$

with $S_m$ and $V_m$ the molar entropy and volume.

## The central step {#centrale}

Setting the two differentials equal along the curve one obtains

$$-S_{m,1}\,\mathrm{d}T + V_{m,1}\,\mathrm{d}p = -S_{m,2}\,\mathrm{d}T + V_{m,2}\,\mathrm{d}p ,$$

from which, collecting terms,

$$\frac{\mathrm{d}p}{\mathrm{d}T} = \frac{S_{m,2}-S_{m,1}}{V_{m,2}-V_{m,1}} = \frac{\Delta S_m}{\Delta V_m} .$$

The relation is called the Clapeyron equation and holds for any phase transition, melting included.

Since the transition happens at constant temperature, the change in entropy is the latent heat divided by the temperature, $\Delta S_m = \Delta H_m/T$, and one obtains

$$\frac{\mathrm{d}p}{\mathrm{d}T} = \frac{\Delta H_m}{T\,\Delta V_m} .$$

## The two approximations {#approssimazioni}

For the liquid-vapour curve two simplifications are introduced, which give the form used in calculations.

**The first.** The molar volume of the vapour is much greater than that of the liquid, about a thousand times, so $\Delta V_m \approx V_{m,\text{vap}}$.

**The second.** The vapour behaves like an ideal gas, so $V_{m,\text{vap}} = RT/p$.

Substituting:

$$\frac{\mathrm{d}p}{\mathrm{d}T} = \frac{p\,\Delta H_{\text{vap}}}{RT^2} ,$$

which on separating the variables becomes

$$\frac{\mathrm{d}\ln p}{\mathrm{d}T} = \frac{\Delta H_{\text{vap}}}{RT^2} .$$

This is the Clausius-Clapeyron relation in its differential form.

::: figura libro-ebollizione
{"w":670,"h":320,"items":[{"t":"axes","o":[90,280],"x":[560,"pressure (kPa)"],"y":[262,"temperature (°C)"],"sx":88,"sy":0.6,"xt":[[0.5,"1"],[1.5,"10"],[2.5,"100"],[3.5,"1000"],[4.5,"10⁴"]],"yt":[[40,"0"],[140,"100"],[240,"200"],[340,"300"],[420,"380"]]},{"t":"plot","o":[90,280],"sx":88,"sy":0.6,"pts":[[0.28651,35.3947094],[0.33208,36.9495712],[0.37765,38.522543],[0.42322,40.1139431],[0.4688,41.7240972],[0.51437,43.3533388],[0.55994,45.0020093],[0.60551,46.6704584],[0.65108,48.3590441],[0.69665,50.0681332],[0.74223,51.7981014],[0.7878,53.5493337],[0.83337,55.3222244],[0.87894,57.117178],[0.92451,58.9346089],[0.97008,60.7749419],[1.01566,62.6386126],[1.06123,64.5260679],[1.1068,66.4377659],[1.15237,68.3741767],[1.19794,70.3357828],[1.24351,72.3230789],[1.28909,74.3365731],[1.33466,76.376787],[1.38023,78.4442559],[1.4258,80.5395295],[1.47137,82.6631728],[1.51695,84.8157657],[1.56252,86.9979042],[1.60809,89.2102009],[1.65366,91.4532854],[1.69923,93.7278047],[1.7448,96.0344245],[1.79038,98.373829],[1.83595,100.7467222],[1.88152,103.1538285],[1.92709,105.5958931],[1.97266,108.0736831],[2.01823,110.5879883],[2.06381,113.1396218],[2.10938,115.7294212],[2.15495,118.3582492],[2.20052,121.0269947],[2.24609,123.7365739],[2.29167,126.4879312],[2.33724,129.2820404],[2.38281,132.1199057],[2.42838,135.002563],[2.47395,137.9310812],[2.51952,140.9065636],[2.5651,143.9301491],[2.61067,147.0030135],[2.65624,150.1263716],[2.70181,153.3014782],[2.74738,156.5296302],[2.79295,159.812168],[2.83853,163.1504778],[2.8841,166.545993],[2.92967,170.0001969],[2.97524,173.5146242],[3.02081,177.0908638],[3.06639,180.7305609],[3.11196,184.4354196],[3.15753,188.2072056],[3.2031,192.047749],[3.24867,195.9589472],[3.29424,199.942768],[3.33982,204.0012531],[3.38539,208.1365213],[3.43096,212.3507725],[3.47653,216.6462913],[3.5221,221.0254514],[3.56767,225.4907197],[3.61325,230.0446612],[3.65882,234.6899438],[3.70439,239.4293434],[3.74996,244.2657496],[3.79553,249.2021716],[3.84111,254.2417441],[3.88668,259.3877345],[3.93225,264.6435495],[3.97782,270.0127428],[4.02339,275.499023],[4.06896,281.1062624],[4.11454,286.8385058],[4.16011,292.6999806],[4.20568,298.6951067],[4.25125,304.8285081],[4.29682,311.1050245],[4.34239,317.5297241],[4.38797,324.1079174],[4.43354,330.8451715],[4.47911,337.7473262],[4.52468,344.8205107],[4.57025,352.0711616],[4.61583,359.5060428],[4.6614,367.1322662],[4.70697,374.9573147],[4.75254,382.9890663],[4.79811,391.2358209],[4.84368,399.7063288]],"c":"force2","w":2.4},{"t":"circle","p":[115.2,256,4],"c":"force"},{"t":"circle","p":[141,250.2,4],"c":"force"},{"t":"circle","p":[178.1,241,4],"c":"force"},{"t":"circle","p":[222,228.5,4],"c":"force"},{"t":"circle","p":[268.4,212.9,4],"c":"force"},{"t":"circle","p":[310.5,196,4],"c":"force"},{"t":"circle","p":[336.5,183.9,4],"c":"force"},{"t":"circle","p":[398,148.1,4],"c":"force"},{"t":"circle","p":[451,105.8,4],"c":"force"},{"t":"circle","p":[505.2,46,4],"c":"force"},{"t":"circle","p":[516.2,31.6,4],"c":"force"},{"t":"text","p":[123.2,272],"s":"triple point","c":"force","size":11,"a":"start"},{"t":"text","p":[508.2,23.6],"s":"critical point","c":"force","size":11,"a":"end"},{"t":"text","p":[260.4,204.9],"s":"Everest","c":"muted","size":11,"a":"end"},{"t":"text","p":[130,48],"s":"curve: Clausius-Clapeyron, 40.7 kJ/mol","c":"force2","size":11,"a":"start"},{"t":"text","p":[130,66],"s":"points: steam tables","c":"force","size":11,"a":"start"}]}
---
Boiling temperature of water as a function of pressure, on a logarithmic scale. The solid curve is the Clausius-Clapeyron model with $\Delta H_\mathrm{vap}=40.7\un{kJ/mol}$; the points are the values of the steam tables. The agreement is excellent near $100\,^\circ\mathrm C$ and gets worse at the two ends.
:::

## The integrated form {#integrata}

Treating the enthalpy of vaporisation as constant over the interval considered, integration between two states gives

$$\ln\frac{p_2}{p_1} = -\frac{\Delta H_{\text{vap}}}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right) .$$

The form is convenient because it allows one to obtain the vapour pressure at one temperature from that at another, or to obtain the enthalpy of vaporisation from two measurements.

## The sum on the planet {#conto}

Let the relation be applied to the case of the chapter, with the tabulated data for water.

Enthalpy of vaporisation at a hundred degrees: 40.7 kilojoules per mole. Known point: 101,325 pascals at 373.15 kelvins.

We look for the temperature at which the vapour pressure equals that of {{pianeta}}, that is, {{pPa|0}} pascals.

$$\ln\frac{26{,}946}{101{,}325} = -\frac{40{,}700}{8.314}\left(\frac{1}{T}-\frac{1}{373.15}\right) .$$

The left-hand side is −1.325. The coefficient is 4,895.4 kelvins. Therefore

$$\frac{1}{T} = \frac{1}{373.15} + \frac{1.325}{4895.4} = 2.6799\times10^{-3} + 2.7067\times10^{-4} = 2.9506\times10^{-3} ,$$

from which $T = 338.9$ kelvins, that is, 65.8 degrees.

The value obtained with the Antoine equation, which uses three parameters instead of one, is {{Teb|1}} degrees. The difference of less than one degree measures the quality of the two approximations over an interval of thirty-five degrees.

## The sublimation curve {#sublimazione}

The same derivation holds for the solid-vapour transition, with the enthalpy of sublimation in place of that of vaporisation.

For water the enthalpy of sublimation is 51.0 kilojoules per mole, that is, the sum of that of fusion, 6.0, and that of vaporisation at zero degrees, 45.0.

The sublimation curve is therefore steeper than the vaporisation curve, and the two meet at the triple point. From there downwards, towards lower temperatures, there is sublimation alone.

The calculation for the fields of penitentes, at {{Tc|1}} degrees, starts from the triple point, 611.7 pascals at 273.16 kelvins:

$$\ln\frac{p}{611.7} = -\frac{51{,}000}{8.314}\left(\frac{1}{233.36}-\frac{1}{273.16}\right) = -6134.2 \times 6.243\times10^{-4} = -3.830 ,$$

from which $p = 611.7 \times e^{-3.830} = 13.3$ pascals.

The vapour pressure of the ice at the mean temperature of the planet is therefore 13.3 pascals, against the 0.38 pascals of vapour actually present in the air. The imbalance is by a factor of thirty-five, and the ice sublimes.

## Why penitentes have that shape {#forma}

Fields of penitentes are blades of ice tilted towards the star, here up to a metre and a half tall, separated by furrows.

The shape arises from a feedback. A small depression in the surface of the ice reflects the light towards its own walls, concentrating the energy there; the bottom of the depression therefore receives more energy than the edges and deepens. The process amplifies itself until the furrows become deep and the crests thin.

The condition for this to happen is that the ice sublimes instead of melting, because liquid water would run into the furrow and fill it. Penitentes are therefore a visible indicator of the conditions of this planet: where they grow, liquid water does not form.

## When the approximation falls {#cade}

The derivation has used three hypotheses, and each falls in conditions that are worth recognising.

**The negligible volume of the liquid.** It holds as long as the vapour is much less dense than the liquid, that is, far from the critical point. On approaching the critical point, which for water lies at 374 degrees and 221 bars, the two volumes converge and the relation loses its validity.

**The ideal gas.** It holds at low pressures. At pressures of the order of tens of bars the vapour departs from it, and the compressibility factor falls below 0.9.

**The constant enthalpy.** The enthalpy of vaporisation of water is 45.0 kilojoules per mole at zero degrees and 40.7 at a hundred, that is, it falls by ten per cent. The hypothesis therefore introduces an error that grows with the width of the interval.

The Antoine equation, which the module on the experiment has used, avoids the third approximation with three parameters fitted to the experimental data, and for this reason it gives better results over wide intervals.

| Method | Parameters | Typical error over 50 °C | Typical error over 200 °C |
|---|---|---|---|
| integrated Clausius-Clapeyron | 1 | 1% | 10% |
| Antoine | 3 | 0.2% | 1% |
| complete equations of state | over 20 | below 0.05% | below 0.1% |

## The complete diagram of water {#diagramma}

The derivation gives one curve at a time, and the phase diagram puts them together.

Three curves start from the triple point: the melting curve, almost vertical, which separates solid and liquid; the vaporisation curve, which separates liquid and vapour and ends at the critical point; the sublimation curve, which separates solid and vapour and goes down towards absolute zero.

The melting curve of water has a peculiarity, linked to the density of ice. The Clapeyron equation gives

$$\frac{\mathrm{d}p}{\mathrm{d}T} = \frac{\Delta H_{\text{fus}}}{T\,\Delta V_{\text{fus}}} ,$$

and for water the molar volume decreases on melting, because the liquid is denser than the solid. The denominator is therefore negative, and so is the slope of the melting curve: as the pressure increases, the melting temperature falls.

The sum gives the value. With $\Delta H_{\text{fus}} = 6010$ joules per mole, $T = 273.15$ kelvins and $\Delta V_{\text{fus}} = -1.63\times10^{-6}$ cubic metres per mole:

$$\frac{\mathrm{d}p}{\mathrm{d}T} = \frac{6010}{273.15 \times (-1.63\times10^{-6})} = -1.35\times10^{7} \text{ Pa/K} ,$$

that is, 135 bars are needed to lower the melting temperature by one degree.

The value refutes a widespread explanation of ice skating: the weight of a skater produces pressures of the order of ten or twenty bars, which lower the melting point by about a tenth of a degree. The gliding depends on friction and on a liquid layer that is already there beforehand.

## The melting curve on this planet {#qui}

The negative slope has an interesting consequence for deep water.

At 2,840 metres the lithostatic pressure is 586 bars, so the melting temperature falls by $586/135 = 4.3$ degrees, that is, to minus 4.3 degrees instead of zero.

The depth at which water becomes liquid is therefore less than the one calculated in the module on the data, which used zero degrees: with the correction, the liquid layer begins at around 2,560 metres instead of at 2,840.

The correction is of ten per cent, and increases the volume of water estimated by about a third, because the almost three hundred additional metres are those with the greater porosity.

## Questions {#esercizi}

::: esercizio The two approximations [medio]
Which two approximations lead from the Clapeyron equation to that of Clausius-Clapeyron?
>>> soluzione
That the molar volume of the liquid is negligible compared with that of the vapour, and that the vapour behaves like an ideal gas.
:::

::: esercizio The enthalpy from two measurements [avanzato]
The vapour pressure of water is 2.34 kPa at 20 °C and 7.38 kPa at 40 °C. Obtain the enthalpy of vaporisation.
>>> soluzione
$\ln(7.38/2.34) = 1.149$. $(1/293.15 - 1/313.15) = 2.179\times10^{-4}$. Therefore $\Delta H = 8.314 \times 1.149/2.179\times10^{-4} = 4.38\times10^{4}$ joules per mole, that is, 43.8 kilojoules per mole.
:::

::: esercizio The steeper curve [medio]
Why is the sublimation curve steeper than the vaporisation curve?
>>> soluzione
Because the slope is proportional to the enthalpy of the transition, and the enthalpy of sublimation, 51.0 kilojoules per mole, adds up that of fusion and that of vaporisation, so it exceeds the 45.0 of vaporisation.
:::

::: esercizio Penitentes as an indicator [avanzato]
Why does the presence of penitentes indicate that liquid water does not form?
>>> soluzione
Because their formation requires the ice to sublime: liquid water would run into the furrows, filling them and interrupting the feedback that deepens them.
:::
