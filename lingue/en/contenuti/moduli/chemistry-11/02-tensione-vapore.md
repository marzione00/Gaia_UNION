---
id: m02
titolo: Vapour pressure and boiling
sottotitolo: Why a liquid in a closed container reaches a vapour pressure that depends only on the temperature, how the Clausius–Clapeyron equation calculates it, and why in the open on {{pianeta}} water boils at about nineteen degrees
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: evaporation and vapour pressure; Clausius-Clapeyron equation; boiling and external pressure; humidity and frost point; latent heat
fonti: W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; D. M. Murphy, T. Koop, Review of the vapour pressures of ice and supercooled water for atmospheric applications, Quarterly Journal of the Royal Meteorological Society 131 (2005) 1539-1565; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 12-2 and 12-3; Book of the galaxy, chapter “States of matter and transitions”, sections “Evaporation and vapour pressure”, “The Clausius–Clapeyron equation” and “Boiling”
c-pmb: pBar*1000
---
## The station’s pan {#pentola}

The weather station of {{pianeta}} is a small pressurised module a few hours’ walk from {{colonia}}. Anyone who spends the night there heats water for tea on an electric ring, in the cabin at one bar, and sees it boil at a hundred degrees. One evening a technician, out of curiosity, leaves a cup of lukewarm water in the airlock and lowers its pressure to the outside value, about {{pmb|0}} millibars. Through the porthole the water, at twenty degrees, is seen to start boiling without any heat, and then, within a few minutes, to become covered with a layer of ice. This module explains both phenomena.

## Why a liquid evaporates {#evaporazione}

The molecules of a liquid do not all move at the same speed. At every temperature a small part of them has a kinetic energy much higher than the average, enough to overcome the attractions of their neighbours. If one of these molecules is near the surface and moving outwards, it escapes into the gas above: the liquid evaporates. Since it is the fastest molecules that escape, those that remain have a lower energy on average, and the liquid cools. It is the same cooling that is felt on wet skin, and that explains the station’s frozen cup.

## Equilibrium in a closed container {#equilibrio}

In an open container the evaporated molecules move away, and the liquid ends up evaporating completely. In a closed container, on the other hand, the molecules of vapour build up above the liquid, strike its surface and partly go back into it: they condense. At first evaporation prevails; as the vapour grows, so does condensation, until the two rates are equal. From that moment the quantity of liquid and the pressure of the vapour stay constant, even though the molecules go on passing from one state to the other. It is a dynamic equilibrium.

The pressure of the vapour in equilibrium with its liquid is called the vapour pressure. It depends on the substance and on the temperature, and stays the same whatever the quantity of liquid or the volume of the container. If the container is enlarged, more liquid evaporates until the pressure is back at its previous value; if it is made smaller, part of the vapour condenses.

## The values of the vapour pressure {#valori}

The vapour pressure grows rapidly with temperature, because the fraction of molecules fast enough to escape grows rapidly.

| Temperature (°C) | Vapour pressure of water (kPa) |
|---|---|
| 0 | 0.611 |
| 20 | 2.34 |
| 40 | 7.38 |
| 60 | 19.9 |
| 80 | 47.4 |
| 100 | 101.3 |

Between zero and a hundred degrees the vapour pressure grows more than a hundred and sixty times. Substances with weaker attractions between their molecules have higher vapour pressures at the same temperature: at twenty degrees ethanol has about 5.9 kilopascals, diethyl ether about 58. They are said to be more volatile. A solid too has its vapour pressure: for ice, at {{Tc|0}} degrees, it is about five pascals.

::: figura libro-tensione
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[205,""],"sx":5,"sy":1.6,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[25,"25"],[50,"50"],[75,"75"],[100,"100"],[125,"125"]]},{"t":"text","p":[40,30],"s":"vapour pressure (kPa)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"temperature (°C)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5,"sy":1.6,"pts":[[0,101.325],[104,101.325]],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[86,79.9],"s":"1 atm","c":"muted","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":5,"sy":1.6,"pts":[[0,26.6671526],[0.50625,27.2601451],[1.0125,27.8640606],[1.51875,28.4790546],[2.025,29.1052843],[2.53125,29.7429082],[3.0375,30.3920861],[3.54375,31.0529797],[4.05,31.7257518],[4.55625,32.4105668],[5.0625,33.1075906],[5.56875,33.8169906],[6.075,34.5389357],[6.58125,35.2735962],[7.0875,36.0211439],[7.59375,36.7817524],[8.1,37.5555963],[8.60625,38.342852],[9.1125,39.1436975],[9.61875,39.9583121],[10.125,40.7868767],[10.63125,41.6295737],[11.1375,42.486587],[11.64375,43.3581021],[12.15,44.244306],[12.65625,45.145387],[13.1625,46.0615353],[13.66875,46.9929424],[14.175,47.9398014],[14.68125,48.9023068],[15.1875,49.8806549],[15.69375,50.8750433],[16.2,51.8856711],[16.70625,52.9127393],[17.2125,53.95645],[17.71875,55.017007],[18.225,56.0946159],[18.73125,57.1894834],[19.2375,58.301818],[19.74375,59.4318298],[20.25,60.5797303],[20.75625,61.7457326],[21.2625,62.9300513],[21.76875,64.1329027],[22.275,65.3545044],[22.78125,66.5950758],[23.2875,67.8548377],[23.79375,69.1340125],[24.3,70.4328241],[24.80625,71.751498],[25.3125,73.0902612],[25.81875,74.4493423],[26.325,75.8289714],[26.83125,77.2293803],[27.3375,78.6508021],[27.84375,80.0934716],[28.35,81.557625],[28.85625,83.0435004],[29.3625,84.551337],[29.86875,86.0813758],[30.375,87.6338593],[30.88125,89.2090315],[31.3875,90.8071381],[31.89375,92.428426],[32.4,94.0731439],[32.90625,95.7415421],[33.4125,97.4338722],[33.91875,99.1503875],[34.425,100.8913427],[34.93125,102.6569942],[35.4375,104.4475998],[35.94375,106.2634188],[36.45,108.1047121],[36.95625,109.9717422],[37.4625,111.864773],[37.96875,113.7840698],[38.475,115.7298996],[38.98125,117.702531],[39.4875,119.7022338],[39.99375,121.7292795],[40.5,123.7839412]],"c":"force4","w":2.4},{"t":"text","p":[288.5,55.9],"s":"diethyl ether","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5,"sy":1.6,"pts":[[0,1.649112],[1.075,1.7731066],[2.15,1.9053452],[3.225,2.0463008],[4.3,2.1964691],[5.375,2.356369],[6.45,2.5265438],[7.525,2.7075618],[8.6,2.9000175],[9.675,3.1045321],[10.75,3.3217547],[11.825,3.5523633],[12.9,3.7970655],[13.975,4.0565998],[15.05,4.3317366],[16.125,4.6232788],[17.2,4.9320636],[18.275,5.2589628],[19.35,5.6048844],[20.425,5.9707736],[21.5,6.3576139],[22.575,6.7664283],[23.65,7.1982804],[24.725,7.6542757],[25.8,8.1355626],[26.875,8.6433341],[27.95,9.1788287],[29.025,9.7433315],[30.1,10.338176],[31.175,10.9647452],[32.25,11.6244727],[33.325,12.3188444],[34.4,13.0493997],[35.475,13.8177329],[36.55,14.6254948],[37.625,15.4743937],[38.7,16.3661974],[39.775,17.3027342],[40.85,18.2858947],[41.925,19.317633],[43,20.3999685],[44.075,21.5349874],[45.15,22.724844],[46.225,23.9717626],[47.3,25.2780387],[48.375,26.6460411],[49.45,28.0782129],[50.525,29.5770738],[51.6,31.1452211],[52.675,32.7853318],[53.75,34.5001641],[54.825,36.292559],[55.9,38.1654422],[56.975,40.1218257],[58.05,42.1648092],[59.125,44.2975826],[60.2,46.523427],[61.275,48.8457168],[62.35,51.2679212],[63.425,53.7936064],[64.5,56.426437],[65.575,59.170178],[66.65,62.0286964],[67.725,65.0059631],[68.8,68.1060548],[69.875,71.3331557],[70.95,74.6915595],[72.025,78.1856708],[73.1,81.8200074],[74.175,85.599202],[75.25,89.5280039],[76.325,93.6112809],[77.4,97.8540214],[78.475,102.2613359],[79.55,106.8384591],[80.625,111.5907514],[81.7,116.5237015],[82.775,121.6429273],[83.85,126.9541784]],"c":"force","w":2.4},{"t":"text","p":[505.2,50.9],"s":"ethanol","c":"force","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5,"sy":1.6,"pts":[[0,0.6112128],[1.3,0.6714204],[2.6,0.7368255],[3.9,0.8078098],[5.2,0.8847778],[6.5,0.9681572],[7.8,1.0584009],[9.1,1.155987],[10.4,1.2614205],[11.7,1.3752343],[13,1.4979898],[14.3,1.6302788],[15.6,1.7727238],[16.9,1.9259798],[18.2,2.0907349],[19.5,2.2677119],[20.8,2.4576694],[22.1,2.6614027],[23.4,2.8797455],[24.7,3.1135706],[26,3.3637915],[27.3,3.6313637],[28.6,3.9172856],[29.9,4.2226],[31.2,4.5483956],[32.5,4.8958078],[33.8,5.2660203],[35.1,5.6602662],[36.4,6.0798296],[37.7,6.5260467],[39,7.000307],[40.3,7.5040548],[41.6,8.0387906],[42.9,8.6060719],[44.2,9.2075152],[45.5,9.8447966],[46.8,10.5196537],[48.1,11.2338865],[49.4,11.9893588],[50.7,12.7879995],[52,13.6318039],[53.3,14.5228348],[54.6,15.463224],[55.9,16.4551731],[57.2,17.5009555],[58.5,18.6029166],[59.8,19.763476],[61.1,20.9851278],[62.4,22.2704426],[63.7,23.6220678],[65,25.0427295],[66.3,26.5352333],[67.6,28.1024652],[68.9,29.7473929],[70.2,31.4730671],[71.5,33.282622],[72.8,35.1792768],[74.1,37.1663363],[75.4,39.2471923],[76.7,41.4253243],[78,43.7043004],[79.3,46.0877783],[80.6,48.5795063],[81.9,51.1833239],[83.2,53.903163],[84.5,56.7430481],[85.8,59.7070978],[87.1,62.7995252],[88.4,66.0246387],[89.7,69.3868426],[91,72.8906379],[92.3,76.5406231],[93.6,80.3414944],[94.9,84.2980469],[96.2,88.4151748],[97.5,92.6978719],[98.8,97.1512323],[100.1,101.780451],[101.4,106.5908241],[102.7,111.5877495],[104,116.7767273]],"c":"force2","w":2.4},{"t":"text","p":[592,67.2],"s":"water","c":"force2","size":12,"a":"end"},{"t":"circle","p":[253,87.9,4],"c":"force4"},{"t":"circle","p":[471.5,87.9,4],"c":"force"},{"t":"circle","p":[580,87.9,4],"c":"force2"}]}
---
Vapour pressures of diethyl ether, ethanol and water. The curve for water is calculated with the IAPWS reference formulation; those for ether and ethanol are estimated with the Clausius–Clapeyron equation. The normal boiling temperature falls where each curve meets the $1\un{atm}$ line.
:::

## The Clausius–Clapeyron equation {#clausius}

The link between vapour pressure and temperature has a simple form. If the logarithm of the vapour pressure is plotted against the inverse of the absolute temperature, the points lie almost on a straight line, with a slope proportional to the enthalpy of vaporisation. Written for two temperatures, the relation becomes

$$\ln\frac{P_2}{P_1} = -\frac{\Delta H_{\mathrm{vap}}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) ,$$

and is known as the Clausius–Clapeyron equation. It makes it possible to calculate the vapour pressure at one temperature knowing it at another, or to obtain the enthalpy of vaporisation from two measurements.

For example, with a vapour pressure of 2.34 kilopascals at twenty degrees and an enthalpy of vaporisation of 44.0 kilojoules per mole, at thirty degrees one finds

$$\ln\frac{P_2}{2.34} = \frac{44{,}000}{8.314}\left(\frac{1}{293.15} - \frac{1}{303.15}\right) \approx 0.596 ,$$

that is, $P_2 \approx 2.34 \times 1.81 \approx 4.24$ kilopascals. The measured value is 4.25. The equation assumes a constant enthalpy of vaporisation and an ideal vapour, and works well over ranges of a few tens of degrees.

::: figura libro-clapeyron
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[205,""],"sx":420,"sy":34,"xt":[[0.1,"2.7"],[0.4,"3.0"],[0.7,"3.3"],[1,"3.6"]],"yt":[[1,"0"],[2,"1"],[3,"2"],[4,"3"],[5,"4"]]},{"t":"text","p":[40,30],"s":"ln(P/kPa)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"1000/T (1/K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":420,"sy":34,"pts":[[0.02,5.9312644],[1.1,0.3044588]],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[525.6,232.7,5],"c":"force2"},{"t":"text","p":[533.6,226.7],"s":"0 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[420.7,187.1,5],"c":"force2"},{"t":"text","p":[428.7,181.1],"s":"20 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[329.2,148,5],"c":"force2"},{"t":"text","p":[337.2,142],"s":"40 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[248.7,114.2,5],"c":"force2"},{"t":"text","p":[256.7,108.2],"s":"60 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[177.3,84.8,5],"c":"force2"},{"t":"text","p":[185.3,78.8],"s":"80 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[113.6,58.9,5],"c":"force2"},{"t":"text","p":[121.6,52.9],"s":"100 °C","c":"ax","size":11,"a":"start"},{"t":"text","p":[430,80],"s":"slope: −ΔH of vaporisation / R","c":"force3","size":12}]}
---
Natural logarithm of the vapour pressure of water as a function of $1000/T$, between $0$ and $100\,^\circ\mathrm{C}$. The points lie almost on a straight line, whose slope is linked to the enthalpy of vaporisation.
:::

## Boiling {#ebollizione}

When a liquid is heated, its vapour pressure grows. As long as it stays lower than the external pressure, vapour forms only at the surface. When it reaches it, bubbles of vapour can form inside the liquid too, because the vapour inside a bubble manages to push back the surrounding liquid: the liquid boils. The boiling temperature is therefore the temperature at which the vapour pressure equals the external pressure. The one at one atmosphere is called the normal boiling temperature: for water a hundred degrees.

During boiling the temperature stays constant, because all the heat supplied serves to vaporise the liquid. A stronger flame makes the water boil faster, without heating it further.

## Pressure changes everything {#pressione}

Since it depends on the external pressure, the boiling temperature changes with altitude and with the container. On the summit of Everest, at about a third of an atmosphere, water boils at a little over 70 degrees, and pasta cooks badly. In a pressure cooker, at about two bars, it boils at about 120 degrees, and food cooks faster. In the open on {{pianeta}}, at about {{pmb|0}} millibars, water boils at about 19 degrees: it is the temperature at which its vapour pressure is 2.24 kilopascals. The water in the cup, at twenty degrees, was just above that temperature, and began to boil as soon as the pressure had fallen.

## Why the cup froze {#gelo}

The boiling carried away molecules of water at great speed, and every mole vaporised took about 44 kilojoules from the liquid that was left. Without a ring to supply heat, the water cooled. As it cooled, its vapour pressure fell below the pressure of the airlock and the boiling stopped, but evaporation from the surface went on, because there was little vapour in the airlock. At zero degrees the surface began to freeze. Every kilogram of water that freezes releases 334 kilojoules, and cooling a kilogram from twenty to zero degrees means removing about 84: vaporising about a seventh of it is enough to bring almost all the rest to zero degrees and freeze it.

## The humidity of the air and the frost point {#umidita}

In open air water vapour seldom reaches the vapour pressure. The ratio between the partial pressure of the vapour and the vapour pressure at the same temperature is called relative humidity, and is expressed as a percentage. If the air is cooled without changing its composition, the relative humidity grows, until the vapour reaches the vapour pressure and begins to condense into droplets, dew, or to be deposited as crystals of ice, frost. The temperature at which this happens is called the dew point, or the frost point below zero.

The station’s instruments measure the frost point of the air of {{pianeta}}: on a typical night it is about $-70$ degrees, which corresponds to a partial pressure of water vapour of about a quarter of a pascal. The air is therefore extremely dry. At {{Tc|0}} degrees, where the vapour pressure of ice is about five pascals, the relative humidity with respect to ice is about five per cent. It is this dryness that makes ice left in the open sublime.

## Bubbles need a beginning {#nuclei}

For a bubble of vapour to grow inside a liquid it must first form, and a very small bubble is at a disadvantage: surface tension compresses it with a pressure that is greater the smaller it is. Bubbles are therefore born more easily on a speck of dust, on a scratch in the container or on a tiny trapped pocket of air, which act as nuclei. In a smooth, clean container, with water free of dissolved gases, the liquid can exceed the boiling temperature by several degrees without boiling: it is said to be superheated. When a bubble finally forms, it grows suddenly and can make the water spurt out of the container. This is why small fragments of porous ceramic are added in laboratories: they offer nuclei and make the boiling regular. In the station’s cup nuclei were plentiful, because the water contained dissolved air, which at the low pressure of the airlock came out first, in small bubbles on which the vapour found somewhere to grow.

## What to remember {#ricordare}

Vapour pressure measures the tendency of molecules to escape from a liquid or a solid, and depends only on the substance and the temperature. A liquid boils when its vapour pressure equals the external pressure, and this is why on {{pianeta}}, in the open, water boils at a temperature that on Earth would be that of a room. The Clausius–Clapeyron equation links vapour pressure, temperature and enthalpy of vaporisation, and the following modules will use it to calculate boiling temperatures, frost points and latent heats.

## Questions {#esercizi}

::: esercizio The pressure cooker [medio]
In a pressure cooker the inner pressure is 2.0 bars. Using the Clausius–Clapeyron equation with an enthalpy of vaporisation of 40.7 kilojoules per mole and the normal boiling temperature of water, 373.15 kelvins at 1.013 bars, estimate the boiling temperature.
>>> soluzione
$1/T_2 = 1/373.15 - (8.314/40{,}700)\ln(2.0/1.013) \approx 0.0026799 - 0.0001389 = 0.0025410$, that is, $T_2 \approx 393.5$ kelvins, about 120 degrees.
:::

::: esercizio The humidity of the station [medio]
Inside the station’s cabin, at twenty degrees, the partial pressure of the water vapour is 1.0 kilopascal. What is the relative humidity, with a vapour pressure of 2.34 kilopascals?
>>> soluzione
$1.0/2.34 \approx 0.43$: about 43 per cent.
:::
