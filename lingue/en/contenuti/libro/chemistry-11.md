---
unit: chemistry-11
titolo: States of matter and transitions
sottotitolo: Solids, liquids and gases, vapour pressure, latent heat and phase diagrams
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §12-2–12-5
---

## Before you start {#apertura}

A pan of water on the stove warms up to about $100\,^\circ\mathrm{C}$ and stops there, even if the flame keeps on giving it energy. An ice cube in a glass stays at $0\,^\circ\mathrm{C}$ until it has melted completely. Where does the heat go, if the temperature does not rise? And why does water boil at a lower temperature at the top of a mountain, and at a higher temperature in a pressure cooker?

The answer lies in the interactions between molecules, studied in the chapter [Intermolecular forces](unit:chemistry-09). In solids the particles occupy fixed positions and vibrate around them; in liquids they stay close together and slide over one another; in gases they are far apart and free. The passage from one state to another requires the attractions between the particles to be overcome, or allows them to be recovered, and the energy exchanged goes into this work instead of into a rise in temperature. This chapter describes the phase transitions, the equilibrium between a liquid and its vapour, and the diagrams that sum up, for each substance, the state in which it is found at every temperature and pressure.

::: obiettivi
- describe the three states of matter by the degree of order and the freedom of movement of the particles;
- classify solids as molecular, ionic, covalent and metallic, and link the class to the properties;
- explain vapour pressure as a dynamic equilibrium and its dependence on temperature;
- use the Clausius–Clapeyron equation to link vapour pressure, temperature and enthalpy of vaporisation;
- interpret boiling and calculate the boiling temperature at different pressures;
- calculate the heat exchanged along a heating curve, with heat capacities and latent heats;
- read a phase diagram and recognise the triple point, the critical point and the supercritical fluid.
:::

The equation of state of gases and the critical temperature were introduced in the chapter [Gases and the gaseous state](unit:chemistry-10). Heat capacity and latent heat are treated from the physical point of view in the chapter [Heat and heat capacity](unit:physics-19) of the physics volume.

## Three states, three degrees of order {#stati}

The macroscopic properties of the three states reflect the arrangement of the particles. A **solid** has a shape and volume of its own: the particles are close together and occupy fixed positions, around which they vibrate; in crystalline solids these positions repeat regularly in all directions. A **liquid** has a volume of its own but takes the shape of its container: the particles are almost as close together as in the solid, the density is similar, though they can slide over one another, and order is preserved only between immediate neighbours. A **gas** has neither a shape nor a volume of its own; the particles are far apart, move freely and occupy all the space available.

The difference between liquid and gas can be seen in the volumes. At $100\,^\circ\mathrm{C}$ and $1\un{atm}$ one gram of liquid water occupies about $1.04\un{cm^3}$; one gram of vapour occupies about $1700\un{cm^3}$, more than fifteen hundred times as much. The difference between solid and liquid is much smaller: for most substances the solid is a few per cent denser than the liquid, and for water the opposite is true, as we saw in the previous chapter.

The **phase transitions** have names of their own. The passage from solid to liquid is **melting**, or fusion, the opposite **freezing**, or solidification; from liquid to gas **vaporisation**, which is called **evaporation** when it takes place from the surface at temperatures below the boiling temperature; from gas to liquid **condensation**; from solid to gas **sublimation**, and the opposite **deposition**. The transitions that lead to a less ordered state, melting, vaporisation and sublimation, absorb energy; the inverse ones give it out.

## Solids {#solidi}

Solids are distinguished first of all by their order. In **crystalline solids** the particles form a regular lattice, and the crystal has flat faces, definite angles and a sharp melting temperature. In **amorphous solids**, such as glass, rubber and many plastics, the particles are arranged in a disordered way, as in a frozen liquid; when heated, they soften gradually, without a precise melting temperature.

Crystalline solids are then classified according to the type of forces that hold the particles together.

| type | particles and forces | examples |
|---|---|---|
| molecular | molecules, intermolecular forces | ice, iodine, sugar |
| ionic | ions, electrostatic attractions | $\mathrm{NaCl}$, $\mathrm{MgO}$ |
| covalent | atoms, covalent bonds throughout the crystal | diamond, quartz |
| metallic | positive ions in a sea of electrons | copper, iron, tungsten |

In **molecular solids** the molecules are held together by intermolecular forces alone: they are soft, melt at low or moderate temperatures and are poor conductors. In **ionic solids** the ions, studied in the chapter [Ionic bonding and electrostatic interactions](unit:chemistry-06), are bound by intense electrostatic attractions: they are hard and brittle, and melt at high temperature. In **covalent solids**, or network solids, each atom is bonded to its neighbours by covalent bonds, and the crystal is a single giant molecule: diamond, in which each carbon is bonded tetrahedrally to four others, is the hardest natural substance; quartz, $\mathrm{SiO_2}$, is a network of tetrahedra of silicon and oxygen. In **metallic solids** the valence electrons are shared by the whole crystal, and can move freely: metals conduct current and heat, and deform without breaking.

::: figura solidi
{"w":660,"h":262,"items":[{"t":"text","p":[380,22],"s":"melting temperature (°C)","c":"ax","size":12},{"t":"line","p":[230,34,230,250],"c":"muted","w":1.2},{"t":"text","p":[150,55],"s":"mercury","c":"ax","size":12,"a":"end"},{"t":"text","p":[158,55],"s":"metallic","c":"muted","size":10,"a":"start"},{"t":"rect","p":[225.9,42,4.1,22],"c":"force3","r":1},{"t":"text","p":[236,58],"s":"−38.8","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,90],"s":"iodine","c":"ax","size":12,"a":"end"},{"t":"text","p":[158,90],"s":"molecular","c":"muted","size":10,"a":"start"},{"t":"rect","p":[230,77,11.9,22],"c":"force2","r":1},{"t":"text","p":[247.9,93],"s":"113.7","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,125],"s":"sodium chloride","c":"ax","size":12,"a":"end"},{"t":"text","p":[158,125],"s":"ionic","c":"muted","size":10,"a":"start"},{"t":"rect","p":[230,112,84.1,22],"c":"force4","r":1},{"t":"text","p":[320.1,128],"s":"801","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,160],"s":"copper","c":"ax","size":12,"a":"end"},{"t":"text","p":[158,160],"s":"metallic","c":"muted","size":10,"a":"start"},{"t":"rect","p":[230,147,113.9,22],"c":"force3","r":1},{"t":"text","p":[349.9,163],"s":"1084.6","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,195],"s":"quartz, SiO₂","c":"ax","size":12,"a":"end"},{"t":"text","p":[158,195],"s":"covalent","c":"muted","size":10,"a":"start"},{"t":"rect","p":[230,182,179.9,22],"c":"force","r":1},{"t":"text","p":[415.9,198],"s":"1713","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,230],"s":"tungsten","c":"ax","size":12,"a":"end"},{"t":"text","p":[158,230],"s":"metallic","c":"muted","size":10,"a":"start"},{"t":"rect","p":[230,217,359.3,22],"c":"force3","r":1},{"t":"text","p":[595.3,233],"s":"3422","c":"ax","size":11,"a":"start"}]}
---
Melting temperatures of solids of different types. Metals cover an enormous range, from mercury, liquid at room temperature, to tungsten; molecular solids melt at low temperatures, ionic and covalent ones at high temperatures.
:::

## Evaporation and vapour pressure {#tensione-vapore}

In a liquid the molecules have kinetic energies distributed around an average value. Those close to the surface and with a large enough energy can overcome the attractions of their neighbours and pass into the vapour. This is why a liquid evaporates even at temperatures far from its boiling temperature, and cools as it evaporates, because it loses its most energetic molecules: this is the principle by which sweat cools the body.

In a closed container the molecules of vapour, striking the surface of the liquid, can be recaptured by it. At first evaporation prevails; as the vapour accumulates, the rate of condensation grows, until the two rates become equal. A **dynamic equilibrium** is reached: molecules continue to pass from one phase to the other, while the amount of vapour stays constant. The pressure of the vapour in equilibrium with its liquid is called the **vapour pressure**.

Vapour pressure depends only on the substance and on the temperature; the amount of liquid and the volume of the container have no effect on it. It grows rapidly with temperature, because the fraction of molecules with enough energy to escape from the liquid grows. For water it is $0.61\un{kPa}$ at $0\,^\circ\mathrm{C}$, $3.17\un{kPa}$ at $25\,^\circ\mathrm{C}$, $12.3\un{kPa}$ at $50\,^\circ\mathrm{C}$ and $101.4\un{kPa}$ at $100\,^\circ\mathrm{C}$. At the same temperature it is higher for liquids with weak intermolecular forces, which are said to be **volatile**.

::: figura tensione
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[205,""],"sx":5,"sy":1.6,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[25,"25"],[50,"50"],[75,"75"],[100,"100"],[125,"125"]]},{"t":"text","p":[40,30],"s":"vapour pressure (kPa)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"temperature (°C)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5,"sy":1.6,"pts":[[0,101.325],[104,101.325]],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[86,79.9],"s":"1 atm","c":"muted","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":5,"sy":1.6,"pts":[[0,26.6671526],[0.50625,27.2601451],[1.0125,27.8640606],[1.51875,28.4790546],[2.025,29.1052843],[2.53125,29.7429082],[3.0375,30.3920861],[3.54375,31.0529797],[4.05,31.7257518],[4.55625,32.4105668],[5.0625,33.1075906],[5.56875,33.8169906],[6.075,34.5389357],[6.58125,35.2735962],[7.0875,36.0211439],[7.59375,36.7817524],[8.1,37.5555963],[8.60625,38.342852],[9.1125,39.1436975],[9.61875,39.9583121],[10.125,40.7868767],[10.63125,41.6295737],[11.1375,42.486587],[11.64375,43.3581021],[12.15,44.244306],[12.65625,45.145387],[13.1625,46.0615353],[13.66875,46.9929424],[14.175,47.9398014],[14.68125,48.9023068],[15.1875,49.8806549],[15.69375,50.8750433],[16.2,51.8856711],[16.70625,52.9127393],[17.2125,53.95645],[17.71875,55.017007],[18.225,56.0946159],[18.73125,57.1894834],[19.2375,58.301818],[19.74375,59.4318298],[20.25,60.5797303],[20.75625,61.7457326],[21.2625,62.9300513],[21.76875,64.1329027],[22.275,65.3545044],[22.78125,66.5950758],[23.2875,67.8548377],[23.79375,69.1340125],[24.3,70.4328241],[24.80625,71.751498],[25.3125,73.0902612],[25.81875,74.4493423],[26.325,75.8289714],[26.83125,77.2293803],[27.3375,78.6508021],[27.84375,80.0934716],[28.35,81.557625],[28.85625,83.0435004],[29.3625,84.551337],[29.86875,86.0813758],[30.375,87.6338593],[30.88125,89.2090315],[31.3875,90.8071381],[31.89375,92.428426],[32.4,94.0731439],[32.90625,95.7415421],[33.4125,97.4338722],[33.91875,99.1503875],[34.425,100.8913427],[34.93125,102.6569942],[35.4375,104.4475998],[35.94375,106.2634188],[36.45,108.1047121],[36.95625,109.9717422],[37.4625,111.864773],[37.96875,113.7840698],[38.475,115.7298996],[38.98125,117.702531],[39.4875,119.7022338],[39.99375,121.7292795],[40.5,123.7839412]],"c":"force4","w":2.4},{"t":"text","p":[288.5,55.9],"s":"diethyl ether","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5,"sy":1.6,"pts":[[0,1.649112],[1.075,1.7731066],[2.15,1.9053452],[3.225,2.0463008],[4.3,2.1964691],[5.375,2.356369],[6.45,2.5265438],[7.525,2.7075618],[8.6,2.9000175],[9.675,3.1045321],[10.75,3.3217547],[11.825,3.5523633],[12.9,3.7970655],[13.975,4.0565998],[15.05,4.3317366],[16.125,4.6232788],[17.2,4.9320636],[18.275,5.2589628],[19.35,5.6048844],[20.425,5.9707736],[21.5,6.3576139],[22.575,6.7664283],[23.65,7.1982804],[24.725,7.6542757],[25.8,8.1355626],[26.875,8.6433341],[27.95,9.1788287],[29.025,9.7433315],[30.1,10.338176],[31.175,10.9647452],[32.25,11.6244727],[33.325,12.3188444],[34.4,13.0493997],[35.475,13.8177329],[36.55,14.6254948],[37.625,15.4743937],[38.7,16.3661974],[39.775,17.3027342],[40.85,18.2858947],[41.925,19.317633],[43,20.3999685],[44.075,21.5349874],[45.15,22.724844],[46.225,23.9717626],[47.3,25.2780387],[48.375,26.6460411],[49.45,28.0782129],[50.525,29.5770738],[51.6,31.1452211],[52.675,32.7853318],[53.75,34.5001641],[54.825,36.292559],[55.9,38.1654422],[56.975,40.1218257],[58.05,42.1648092],[59.125,44.2975826],[60.2,46.523427],[61.275,48.8457168],[62.35,51.2679212],[63.425,53.7936064],[64.5,56.426437],[65.575,59.170178],[66.65,62.0286964],[67.725,65.0059631],[68.8,68.1060548],[69.875,71.3331557],[70.95,74.6915595],[72.025,78.1856708],[73.1,81.8200074],[74.175,85.599202],[75.25,89.5280039],[76.325,93.6112809],[77.4,97.8540214],[78.475,102.2613359],[79.55,106.8384591],[80.625,111.5907514],[81.7,116.5237015],[82.775,121.6429273],[83.85,126.9541784]],"c":"force","w":2.4},{"t":"text","p":[505.2,50.9],"s":"ethanol","c":"force","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5,"sy":1.6,"pts":[[0,0.6112128],[1.3,0.6714204],[2.6,0.7368255],[3.9,0.8078098],[5.2,0.8847778],[6.5,0.9681572],[7.8,1.0584009],[9.1,1.155987],[10.4,1.2614205],[11.7,1.3752343],[13,1.4979898],[14.3,1.6302788],[15.6,1.7727238],[16.9,1.9259798],[18.2,2.0907349],[19.5,2.2677119],[20.8,2.4576694],[22.1,2.6614027],[23.4,2.8797455],[24.7,3.1135706],[26,3.3637915],[27.3,3.6313637],[28.6,3.9172856],[29.9,4.2226],[31.2,4.5483956],[32.5,4.8958078],[33.8,5.2660203],[35.1,5.6602662],[36.4,6.0798296],[37.7,6.5260467],[39,7.000307],[40.3,7.5040548],[41.6,8.0387906],[42.9,8.6060719],[44.2,9.2075152],[45.5,9.8447966],[46.8,10.5196537],[48.1,11.2338865],[49.4,11.9893588],[50.7,12.7879995],[52,13.6318039],[53.3,14.5228348],[54.6,15.463224],[55.9,16.4551731],[57.2,17.5009555],[58.5,18.6029166],[59.8,19.763476],[61.1,20.9851278],[62.4,22.2704426],[63.7,23.6220678],[65,25.0427295],[66.3,26.5352333],[67.6,28.1024652],[68.9,29.7473929],[70.2,31.4730671],[71.5,33.282622],[72.8,35.1792768],[74.1,37.1663363],[75.4,39.2471923],[76.7,41.4253243],[78,43.7043004],[79.3,46.0877783],[80.6,48.5795063],[81.9,51.1833239],[83.2,53.903163],[84.5,56.7430481],[85.8,59.7070978],[87.1,62.7995252],[88.4,66.0246387],[89.7,69.3868426],[91,72.8906379],[92.3,76.5406231],[93.6,80.3414944],[94.9,84.2980469],[96.2,88.4151748],[97.5,92.6978719],[98.8,97.1512323],[100.1,101.780451],[101.4,106.5908241],[102.7,111.5877495],[104,116.7767273]],"c":"force2","w":2.4},{"t":"text","p":[592,67.2],"s":"water","c":"force2","size":12,"a":"end"},{"t":"circle","p":[253,87.9,4],"c":"force4"},{"t":"circle","p":[471.5,87.9,4],"c":"force"},{"t":"circle","p":[580,87.9,4],"c":"force2"}]}
---
Vapour pressures of diethyl ether, ethanol and water. The curve for water is calculated with the IAPWS reference formulation; those for ether and ethanol are estimated with the Clausius–Clapeyron equation. The normal boiling temperature falls where each curve meets the $1\un{atm}$ line.
:::

## The Clausius–Clapeyron equation {#clausius}

The dependence of vapour pressure on temperature has a simple form. Plotting the logarithm of the vapour pressure as a function of the inverse of the absolute temperature we obtain, to a good approximation, a straight line.

::: figura clapeyron
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[205,""],"sx":420,"sy":34,"xt":[[0.1,"2.7"],[0.4,"3.0"],[0.7,"3.3"],[1,"3.6"]],"yt":[[1,"0"],[2,"1"],[3,"2"],[4,"3"],[5,"4"]]},{"t":"text","p":[40,30],"s":"ln(P/kPa)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"1000/T (1/K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":420,"sy":34,"pts":[[0.02,5.9312644],[1.1,0.3044588]],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[525.6,232.7,5],"c":"force2"},{"t":"text","p":[533.6,226.7],"s":"0 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[420.7,187.1,5],"c":"force2"},{"t":"text","p":[428.7,181.1],"s":"20 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[329.2,148,5],"c":"force2"},{"t":"text","p":[337.2,142],"s":"40 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[248.7,114.2,5],"c":"force2"},{"t":"text","p":[256.7,108.2],"s":"60 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[177.3,84.8,5],"c":"force2"},{"t":"text","p":[185.3,78.8],"s":"80 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[113.6,58.9,5],"c":"force2"},{"t":"text","p":[121.6,52.9],"s":"100 °C","c":"ax","size":11,"a":"start"},{"t":"text","p":[430,80],"s":"slope: −ΔH of vaporisation / R","c":"force3","size":12}]}
---
Natural logarithm of the vapour pressure of water as a function of $1000/T$, between $0$ and $100\,^\circ\mathrm{C}$. The points lie almost on a straight line, whose slope is linked to the enthalpy of vaporisation.
:::

The relation was derived from thermodynamics by Émile Clapeyron in 1834 and by Rudolf Clausius in 1850. In the form used in chemistry, valid when the vapour behaves as an ideal gas and the enthalpy of vaporisation can be considered constant, the **Clausius–Clapeyron equation** is

$$\ln\frac{P_2}{P_1}=-\frac{\Delta_\mathrm{vap}H}{R}\left(\frac1{T_2}-\frac1{T_1}\right).$$

Given the vapour pressure at one temperature and the enthalpy of vaporisation, the equation gives the vapour pressure at any other temperature; conversely, two measurements of vapour pressure give the enthalpy of vaporisation. From the vapour pressures of water at $20$ and $80\,^\circ\mathrm{C}$, $2.34$ and $47.4\un{kPa}$, we derive an average enthalpy of vaporisation of $43.2\un{kJ/mol}$, between the values at $25\,^\circ\mathrm{C}$, $44.0\un{kJ/mol}$, and at $100\,^\circ\mathrm{C}$, $40.7\un{kJ/mol}$: the enthalpy of vaporisation decreases a little as the temperature grows, and the straight line of the figure is in fact slightly curved.

::: esempio The pressure cooker
In a pressure cooker the valve maintains an absolute pressure of about $2.0\un{bar}$. Estimate the boiling temperature of water with the Clausius–Clapeyron equation, knowing that water boils at $373.15\un{K}$ at a pressure of $1.013\un{bar}$ and that $\Delta_\mathrm{vap}H=40.7\un{kJ/mol}$.

We solve the equation for $1/T_2$:
$$\frac1{T_2}=\frac1{T_1}-\frac{R}{\Delta_\mathrm{vap}H}\ln\frac{P_2}{P_1}.$$
With $\ln(2.0/1.013)\simeq0.680$ the second term is $1.39\times10^{-4}\un{K^{-1}}$, and $1/T_2\simeq2.541\times10^{-3}\un{K^{-1}}$, that is, $T_2\simeq394\un{K}$, about $120\,^\circ\mathrm{C}$. Cooking times become much shorter, because the rate of the chemical reactions of cooking grows rapidly with temperature.
:::

## Boiling {#ebollizione}

When a liquid is heated in an open container, its vapour pressure grows until it equals the external pressure. At that point vapour can also form inside the liquid, in bubbles that rise to the surface: the liquid **boils**. The boiling temperature is therefore the temperature at which the vapour pressure is equal to the external pressure, and it changes with it. The **normal boiling temperature** is that at a pressure of $1\un{atm}$: for water it is $99.97\,^\circ\mathrm{C}$, a value that is almost always rounded to $100\,^\circ\mathrm{C}$.

During boiling the temperature stays constant, because all the energy supplied serves to transform the liquid into vapour. A stronger flame makes the water boil more vigorously, without heating it any further: pasta cooks in the same time over a high or a low flame, provided that the water keeps boiling.

In the mountains the atmospheric pressure is lower, and water boils at lower temperatures: at an altitude of $3000\un{m}$, where the pressure is about $70\un{kPa}$, it boils at about $90\,^\circ\mathrm{C}$; at the summit of Everest, at $33.7\un{kPa}$, at about $72\,^\circ\mathrm{C}$, a temperature at which an egg does not harden in a reasonable time. In a pressure cooker the opposite happens. In the laboratory the same principle is used to distil at reduced pressure substances that would decompose at their normal boiling temperature.

::: nota Humidity and the dew point
The amount of water vapour in the air is often expressed by the **relative humidity**, the percentage ratio between the partial pressure of the vapour and the vapour pressure of water at the same temperature. Air at $25\,^\circ\mathrm{C}$ with a relative humidity of $60\%$ contains vapour at a partial pressure of $0.60\times3.17\simeq1.90\un{kPa}$. If the air cools without changing composition, the vapour pressure decreases, and at about $16.7\,^\circ\mathrm{C}$ it becomes equal to the partial pressure of the vapour present: this is the **dew point**, below which the vapour starts to condense on cold surfaces, such as window panes on autumn mornings or the surface of a bottle just taken from the refrigerator.
:::

## Latent heat and heating curves {#riscaldamento}

The energy needed to melt or vaporise a substance at constant temperature is called **latent heat**, because it does not show itself as a rise in temperature. In chemistry it is expressed per mole, as the **enthalpy of fusion**, $\Delta_\mathrm{fus}H$, and the **enthalpy of vaporisation**, $\Delta_\mathrm{vap}H$. For water they are $6.01\un{kJ/mol}$ at $0\,^\circ\mathrm{C}$ and $40.7\un{kJ/mol}$ at $100\,^\circ\mathrm{C}$, that is, $334$ and $2257\un{J}$ per gram. Vaporising water costs almost seven times more than melting it: in melting the structure of ice is broken only in part, and the molecules remain close together; in vaporisation they must be separated completely.

If heat is supplied at a constant rate to a sample of ice, initially below zero, the temperature follows a **heating curve** made of rising stretches and horizontal stretches. In the rising stretches the heat raises the temperature of the phase present, in an amount $q=mc\,\Delta T$, where $c$ is the specific heat capacity of the phase; in the horizontal stretches the heat serves for the phase transition.

::: figura riscaldamento
{"w":660,"h":296,"items":[{"t":"axes","o":[80,240],"x":[540,""],"y":[205,""],"sx":1.62,"sy":1.3,"xt":[[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"],[300,"300"]],"yt":[[30,"0"],[80,"50"],[130,"100"]]},{"t":"text","p":[40,30],"s":"temperature (°C)","c":"ax","size":12,"a":"start"},{"t":"text","p":[620,282],"s":"heat supplied (kJ)","c":"ax","size":13,"a":"end"},{"t":"text","p":[71,231],"s":"−20","c":"muted","size":11,"a":"end"},{"t":"plot","o":[80,240],"sx":1.62,"sy":1.3,"pts":[[0,10],[4.18,30],[37.54,30],[79.34,130],[305.04,130],[309.04,150]],"c":"force2","w":2.6},{"t":"text","p":[123.9,191],"s":"melting 33 kJ","c":"force4","size":11},{"t":"text","p":[323,61],"s":"boiling 226 kJ","c":"force4","size":11},{"t":"text","p":[188.6,140],"s":"liquid water","c":"muted","size":11,"a":"start"},{"t":"text","p":[97.7,231],"s":"ice","c":"muted","size":11,"a":"start"},{"t":"text","p":[576.6,35],"s":"vapour","c":"muted","size":11,"a":"end"}]}
---
Heating curve of $100\un{g}$ of ice, from $-20$ to $120\,^\circ\mathrm{C}$, at a pressure of $1\un{atm}$. The horizontal stretch of boiling is almost seven times longer than that of melting, and requires more heat than all the other stretches put together.
:::

::: esempio From ice to vapour
Calculate the heat needed to transform $100\un{g}$ of ice at $-20\,^\circ\mathrm{C}$ into vapour at $120\,^\circ\mathrm{C}$, with specific heat capacities of $2.09$, $4.18$ and $2.0\un{J/(g\,K)}$ for ice, water and vapour, and with the latent heats of water.

The five stretches require: heating the ice, $100\times2.09\times20\simeq4.2\un{kJ}$; melting, $100\times334\un{J}\simeq33.4\un{kJ}$; heating the water, $100\times4.18\times100\simeq41.8\un{kJ}$; vaporisation, $100\times2257\un{J}\simeq225.7\un{kJ}$; heating the vapour, $100\times2.0\times20=4.0\un{kJ}$. The total is about $309\un{kJ}$, three quarters of which serve for the vaporisation alone.
:::

Latent heat explains why a burn from steam is more serious than one from boiling water at the same temperature: the steam that condenses on the skin gives out all its heat of vaporisation, even before it starts to cool. It also explains the climate of coastal regions: the water of seas and lakes absorbs large amounts of heat in summer, by evaporating, and gives it back when the vapour condenses.

## Melting and supercooling {#fusione}

The melting temperature of a crystalline solid is the temperature at which solid and liquid are in equilibrium. It coincides with the freezing temperature of the liquid, and depends very little on pressure. During melting, as during boiling, the temperature stays constant.

A liquid cooled carefully, without jolts and without impurities, can however go below its freezing temperature without solidifying: it is said to be **supercooled**. To form a crystal, a first ordered nucleus of molecules is needed, and its spontaneous formation is a rare event, which requires a certain degree of supercooling. Very pure droplets of water can remain liquid down to almost $-40\,^\circ\mathrm{C}$, and high-altitude clouds often contain supercooled droplets, which freeze instantly on the wings of aeroplanes. A speck of dust, an already formed crystal or a knock is enough to start crystallisation, which then proceeds rapidly; the heat released warms the system up to the freezing temperature.

::: quotidiano The hand warmer that starts with a click
Some pocket hand warmers contain a highly concentrated solution of sodium acetate and a small metal disc. The salt, sodium acetate trihydrate, melts at $58\,^\circ\mathrm{C}$, and once melted it stays liquid even at room temperature, supercooled by almost forty degrees. Bending the disc releases tiny crystals that act as nuclei: crystallisation spreads through the whole pouch in a few seconds, and the heat of solidification brings the temperature towards $58\,^\circ\mathrm{C}$. To use the hand warmer again it is enough to immerse it in boiling water until the salt melts once more, and to let it cool without disturbing it.
:::

## Sublimation {#sublimazione}

Some solids pass directly to the vapour state without melting. Dry ice, solid carbon dioxide, sublimes at $-78.5\,^\circ\mathrm{C}$ at atmospheric pressure; iodine, heated gently, produces violet vapours that settle as crystals on cold surfaces; mothballs slowly disappear from wardrobes. Ice sublimes too: snow grows thinner on cold, dry days, without ever melting.

The enthalpy of sublimation is derived from Hess’s law, because sublimation is equivalent to melting followed by vaporisation at the same temperature:
$$\Delta_\mathrm{sub}H=\Delta_\mathrm{fus}H+\Delta_\mathrm{vap}H.$$
For ice at $0\,^\circ\mathrm{C}$, with an enthalpy of vaporisation at that temperature of $45.05\un{kJ/mol}$, we obtain $51.06\un{kJ/mol}$, the value used in the previous chapter to estimate the energy of hydrogen bonds.

The sublimation of water is the basis of **freeze-drying**. A food or a medicine is frozen and placed under vacuum; the ice sublimes without passing through the liquid, and the product dries while keeping its structure. Instant coffee, many antibiotics and astronauts’ meals are prepared in this way.

## The phase diagram of water {#diagramma}

The state of a pure substance depends on temperature and pressure. The **phase diagram** sums up this dependence on a plane that has the temperature on the horizontal axis and the pressure on the vertical axis. It is divided into regions, in each of which a single state is stable, separated by curves along which two states coexist in equilibrium.

::: figura diagramma-acqua
{"w":660,"h":312,"items":[{"t":"arrow","p":[80,280,80,20],"c":"ax","w":1.6,"head":9},{"t":"arrow","p":[80,280,620,280],"c":"ax","w":1.6,"head":9},{"t":"text","p":[88,28],"s":"atmospheric","c":"ax","size":12,"a":"start"},{"t":"text","p":[616,300],"s":"temperature","c":"ax","size":13,"a":"end"},{"t":"poly","pts":[[100,278],[105,277.9],[110,277.7],[115,277.3],[120,276.7],[125,275.8],[130,274.7],[135,273.4],[140,271.9],[145,270.1],[150,268],[155,265.7],[160,263],[165,260.2],[170,257],[175,253.6],[180,249.8],[185,245.8],[190,241.5],[195,236.9],[200,232]],"c":"force2","w":2.4},{"t":"poly","pts":[[200,232],[216,228.7],[232,223.9],[248,218.2],[264,212],[280,205.3],[296,198.1],[312,190.6],[328,182.8],[344,174.6],[360,166.2],[376,157.5],[392,148.6],[408,139.5],[424,130.1],[440,120.5],[456,110.8],[472,100.9],[488,90.7],[504,80.5],[520,70]],"c":"force2","w":2.4},{"t":"poly","pts":[[200,232],[187.9,30]],"c":"force2","w":2.4},{"t":"circle","p":[200,232,5],"c":"force"},{"t":"circle","p":[520,70,5],"c":"force4"},{"t":"line","p":[80,150,600,150],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[606,146],"s":"1 atm","c":"muted","size":11,"a":"end"},{"t":"circle","p":[195.1,150,4],"c":"ax"},{"t":"text","p":[187.1,142],"s":"0 °C","c":"ax","size":11,"a":"end"},{"t":"circle","p":[389.5,150,4],"c":"ax"},{"t":"text","p":[399.5,168],"s":"100 °C","c":"ax","size":11,"a":"start"},{"t":"text","p":[130,110],"s":"solid","c":"ax","size":12},{"t":"text","p":[330,110],"s":"liquid","c":"ax","size":12},{"t":"text","p":[420,250],"s":"vapour","c":"ax","size":12},{"t":"text","p":[214,250],"s":"triple point","c":"force","size":12,"a":"start"},{"t":"text","p":[214,266],"s":"0.01 °C · 0.61 kPa","c":"muted","size":12,"a":"start"},{"t":"text","p":[528,66],"s":"critical point","c":"force4","size":12,"a":"start"},{"t":"text","p":[528,82],"s":"374 °C · 221 bar","c":"muted","size":12,"a":"start"}]}
---
Phase diagram of water, not to scale. The three curves separate solid, liquid and vapour and meet at the triple point; the vaporisation curve ends at the critical point. The melting curve slopes backwards, because ice is less dense than water.
:::

The curve between liquid and vapour is the vapour pressure curve: along it liquid and vapour coexist, and its intersection with the $1\un{atm}$ line gives the normal boiling temperature. The curve between solid and vapour is the sublimation curve, that between solid and liquid the melting curve. The three curves meet at the **triple point**, the only combination of temperature and pressure at which the three phases coexist in equilibrium: for water, $0.01\,^\circ\mathrm{C}$ and $611.657\un{Pa}$. Until 2019 the temperature of the triple point of water, $273.16\un{K}$ exactly, defined the kelvin.

The vaporisation curve ends at the **critical point**, which for water is at $374\,^\circ\mathrm{C}$ and $221\un{bar}$. Approaching the critical point along the curve, the density of the vapour grows and that of the liquid decreases, until they become equal and the surface separating the two phases disappears. Beyond the critical point there is no longer any distinction between liquid and gas.

The melting curve of water has a peculiarity. For almost all substances the solid is denser than the liquid, and an increase in pressure favours the solid: the melting curve slopes to the right, and the melting temperature rises with pressure. Ice, instead, is less dense than water, and an increase in pressure favours the liquid: the curve slopes to the left, and the melting temperature falls, although by very little.

::: approfondimento By how much the melting temperature of ice falls
The Clapeyron equation, in its general form, gives the slope of an equilibrium curve between two phases:
$$\frac{\mathrm dT}{\mathrm dP}=\frac{T\,\Delta V}{\Delta H},$$
where $\Delta V$ and $\Delta H$ are the changes in volume and enthalpy of the transition. For the melting of ice at $273.15\un{K}$, the molar volume goes from $19.65$ to $18.02\un{cm^3/mol}$, with $\Delta V=-1.63\times10^{-6}\un{m^3/mol}$, and $\Delta H=6010\un{J/mol}$. The slope is about $-7.4\times10^{-8}\un{K/Pa}$, that is, $-0.0074\un{K/bar}$: to lower the melting temperature by one degree we need about $135\un{bar}$. This makes it clear why the melting curve in the diagram is almost vertical.
:::

## Carbon dioxide and supercritical fluids {#supercritico}

The phase diagram of carbon dioxide has the most common form, with the melting curve sloping to the right. Its triple point, however, is at $5.18\un{bar}$, five times atmospheric pressure. At a pressure of $1\un{atm}$ the horizontal line of the diagram passes below the triple point, and meets only the sublimation curve: solid carbon dioxide, warmed in air, passes directly to vapour at $-78.5\,^\circ\mathrm{C}$. Liquid carbon dioxide exists only above $5.18\un{bar}$; in cylinders at room temperature it is in equilibrium with its vapour at a pressure of about $64\un{bar}$.

::: figura diagramma-co2
{"w":660,"h":312,"items":[{"t":"arrow","p":[80,280,80,20],"c":"ax","w":1.6,"head":9},{"t":"arrow","p":[80,280,620,280],"c":"ax","w":1.6,"head":9},{"t":"text","p":[88,28],"s":"atmospheric","c":"ax","size":12,"a":"start"},{"t":"text","p":[616,300],"s":"temperature","c":"ax","size":13,"a":"end"},{"t":"poly","pts":[[100,278],[107.5,277.8],[115,277],[122.5,275.5],[130,273.4],[137.5,270.4],[145,266.7],[152.5,262.1],[160,256.7],[167.5,250.4],[175,243.2],[182.5,235.1],[190,226],[197.5,216],[205,205],[212.5,193],[220,180.1],[227.5,166.1],[235,151.1],[242.5,135.1],[250,118]],"c":"force2","w":2.4},{"t":"poly","pts":[[250,118],[257.5,116.9],[265,115.2],[272.5,113.2],[280,111.1],[287.5,108.8],[295,106.3],[302.5,103.7],[310,101],[317.5,98.2],[325,95.3],[332.5,92.3],[340,89.2],[347.5,86],[355,82.8],[362.5,79.5],[370,76.1],[377.5,72.7],[385,69.2],[392.5,65.6],[400,62]],"c":"force2","w":2.4},{"t":"poly","pts":[[250,118],[260.6,30]],"c":"force2","w":2.4},{"t":"circle","p":[250,118,5],"c":"force"},{"t":"circle","p":[400,62,5],"c":"force4"},{"t":"line","p":[80,214,600,214],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[606,210],"s":"1 atm","c":"muted","size":11,"a":"end"},{"t":"circle","p":[198.9,214,4],"c":"ax"},{"t":"text","p":[206.9,234],"s":"−78.5 °C: sublimation","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,90],"s":"solid","c":"ax","size":12},{"t":"text","p":[335,60],"s":"liquid","c":"ax","size":12},{"t":"text","p":[440,200],"s":"vapour","c":"ax","size":12},{"t":"text","p":[234,98],"s":"triple point","c":"force","size":12,"a":"end"},{"t":"text","p":[234,114],"s":"−56.6 °C · 5.18 bar","c":"muted","size":12,"a":"end"},{"t":"text","p":[408,40],"s":"critical point","c":"force4","size":12,"a":"start"},{"t":"text","p":[408,56],"s":"31.0 °C · 73.8 bar","c":"muted","size":12,"a":"start"},{"t":"text","p":[540,110],"s":"supercritical fluid","c":"force3","size":12}]}
---
Phase diagram of carbon dioxide, not to scale. The triple point is above atmospheric pressure, and at a pressure of $1\un{atm}$ the solid sublimes. Beyond the critical point the substance is a supercritical fluid.
:::

The critical point of carbon dioxide, at $31.0\,^\circ\mathrm{C}$ and $73.8\un{bar}$, is easy to reach. Beyond it the substance is a **supercritical fluid**, with a density close to that of a liquid and a viscosity and ability to diffuse close to those of a gas. Supercritical carbon dioxide is an excellent solvent for many non-polar substances, is removed simply by bringing the pressure back to atmospheric and leaves no toxic residues. It is used to decaffeinate coffee, a process developed in the 1970s in Germany, to extract aromas and essential oils and, in dry cleaning, in place of chlorinated solvents.

::: storia Andrews and the continuity between liquid and gas
In 1869 Thomas Andrews, a professor in Belfast, presented to the Royal Society his measurements on carbon dioxide compressed in a thin glass tube, at different temperatures. Below $31\,^\circ\mathrm{C}$, on compressing the gas, he saw a meniscus appear at a certain pressure, the surface of a liquid, which grew until all the gas had condensed. Above $31\,^\circ\mathrm{C}$ the meniscus stayed absent at every pressure, and the substance was compressed continuously, from rarefied gas to dense fluid, without ever separating into two phases. Andrews called this temperature the **critical point**, and showed that liquid and gas are two forms of a single fluid state. Four years later van der Waals gave the first theoretical explanation of it, with his equation of state; his thesis was entitled, precisely, *On the Continuity of the Gaseous and Liquid States*.
:::

## Common mistakes {#errori}

::: errore Water always boils at 100 degrees
The boiling temperature depends on the external pressure. At $1\un{atm}$ water boils at $99.97\,^\circ\mathrm{C}$; in the mountains at lower temperatures, in a pressure cooker at higher ones.
:::

::: errore The bubbles contain air
The bubbles that form in boiling water are made of water vapour. The small bubbles that appear at the bottom of the pan long before boiling contain instead the dissolved air, which becomes less soluble as the temperature grows.
:::

::: errore Vapour pressure depends on the amount of liquid
A glass and a swimming pool of water at the same temperature have the same vapour pressure. The surface determines the rate at which equilibrium is reached, and the vapour pressure remains a property of the substance and of the temperature.
:::

::: errore Skaters glide on water melted by pressure
A pressure of a few tens of bars, that of a skater on the blades, lowers the melting temperature of ice by a few tenths of a degree; people skate perfectly well at $-10\,^\circ\mathrm{C}$. The liquid layer that lubricates the blades is due to friction and to a thin layer of poorly ordered molecules, present on the surface of ice even below zero.
:::

::: errore Latent heat disappears
During a phase transition the heat supplied stays in the system, in the form of potential energy of the molecules, which move apart by overcoming the attractions. The same heat is given back when the transition is reversed.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- Solids, liquids and gases differ in the order and freedom of movement of the particles; liquids and solids have similar densities, gases have densities thousands of times smaller.
- Crystalline solids are classified as molecular, ionic, covalent and metallic; amorphous solids do not have a sharp melting temperature.
- Vapour pressure is the pressure of the vapour in dynamic equilibrium with its liquid; it depends only on the substance and on the temperature.
- The Clausius–Clapeyron equation links the logarithm of the vapour pressure to the inverse of the temperature, with slope $-\Delta_\mathrm{vap}H/R$.
- A liquid boils when its vapour pressure equals the external pressure; the boiling temperature changes with pressure.
- During melting and boiling the temperature stays constant; the heat exchanged is the latent heat. For water $\Delta_\mathrm{fus}H=6.01\un{kJ/mol}$ and $\Delta_\mathrm{vap}H=40.7\un{kJ/mol}$.
- A liquid can be supercooled below its freezing temperature, until a nucleus starts crystallisation.
- The enthalpy of sublimation is the sum of the enthalpies of fusion and of vaporisation at the same temperature.
- The phase diagram shows the regions of stability of the phases; the triple point is the only one at which the three phases coexist, the critical point closes the vaporisation curve.
- The melting curve of water slopes backwards because ice is less dense than the liquid; the triple point of carbon dioxide is above $1\un{atm}$, and dry ice sublimes.
:::

## Glossary {#glossario}

- **Phase transition**: passage of a substance from one state of aggregation to another.
- **Crystalline solid**: solid with the particles arranged in a regular lattice.
- **Amorphous solid**: solid with the particles arranged in a disordered way.
- **Covalent solid**: solid in which all the atoms are bound by covalent bonds in a single network.
- **Evaporation**: passage to the vapour state of the molecules at the surface of a liquid.
- **Vapour pressure**: pressure of the vapour in equilibrium with its liquid, or with its solid, at a given temperature.
- **Volatile liquid**: liquid with a high vapour pressure at room temperature.
- **Clausius–Clapeyron equation**: relation between vapour pressure, temperature and enthalpy of vaporisation.
- **Normal boiling temperature**: temperature at which the vapour pressure is equal to $1\un{atm}$.
- **Latent heat**: heat exchanged in a phase transition at constant temperature.
- **Heating curve**: graph of the temperature as a function of the heat supplied.
- **Supercooling**: persistence of a liquid in the liquid state below its freezing temperature.
- **Sublimation**: direct passage from solid to vapour; the inverse process is deposition.
- **Dew point**: temperature at which the vapour present in the air starts to condense.
- **Phase diagram**: graph that shows the stable phase of a substance as a function of temperature and pressure.
- **Triple point**: temperature and pressure at which solid, liquid and vapour coexist in equilibrium.
- **Critical point**: end of the vaporisation curve, beyond which liquid and gas are indistinguishable.
- **Supercritical fluid**: state of a substance beyond its critical point.

## Exercises {#esercizi}

Useful data: $R=8.314\un{J/(mol\,K)}$. Water: $\Delta_\mathrm{fus}H=6.01\un{kJ/mol}$, that is, $334\un{J/g}$; $\Delta_\mathrm{vap}H=40.7\un{kJ/mol}$ at $100\,^\circ\mathrm{C}$, that is, $2257\un{J/g}$; specific heat capacities $2.09$, $4.18$ and $2.0\un{J/(g\,K)}$ for ice, water and vapour. Vapour pressures of water: $2.34\un{kPa}$ at $20\,^\circ\mathrm{C}$, $3.17\un{kPa}$ at $25\,^\circ\mathrm{C}$, $47.4\un{kPa}$ at $80\,^\circ\mathrm{C}$.

::: esercizio Classifying solids [base]
Classify as molecular, ionic, covalent or metallic the solids $\mathrm{KBr}$, solid $\mathrm{CO_2}$, diamond, aluminium, sucrose and quartz, and state which of the six conducts current in the solid state.
>>> soluzione
$\mathrm{KBr}$ is ionic; solid carbon dioxide and sucrose are molecular; diamond and quartz are covalent; aluminium is metallic, and is the only one that conducts current in the solid state.
:::

::: esercizio Melting ice [base]
Calculate the heat needed to melt $50.0\un{g}$ of ice at $0\,^\circ\mathrm{C}$ and then to bring the water obtained to $20\,^\circ\mathrm{C}$.
>>> soluzione
Melting requires $50.0\times334\simeq16.7\un{kJ}$; heating $50.0\times4.18\times20\simeq4.2\un{kJ}$. In all about $20.9\un{kJ}$, four fifths of which for the melting.
:::

::: esercizio Reading the diagram [base]
With the phase diagram of water, state the stable phase at $1\un{atm}$ and $-10\,^\circ\mathrm{C}$, at $1\un{atm}$ and $50\,^\circ\mathrm{C}$, at $0.3\un{kPa}$ and $-5\,^\circ\mathrm{C}$, at $300\un{bar}$ and $400\,^\circ\mathrm{C}$.
>>> soluzione
At $1\un{atm}$: solid at $-10\,^\circ\mathrm{C}$, liquid at $50\,^\circ\mathrm{C}$. At $0.3\un{kPa}$, below the pressure of the triple point, ice at $-5\,^\circ\mathrm{C}$ is stable only if the pressure exceeds its vapour pressure, about $0.4\un{kPa}$; at $0.3\un{kPa}$ the stable phase is the vapour, and the ice sublimes. At $300\un{bar}$ and $400\,^\circ\mathrm{C}$, beyond the critical point, water is a supercritical fluid.
:::

::: esercizio Cooking in the mountains [base]
Explain why pasta cooks more slowly high in the mountains, even with the flame at its maximum.
>>> soluzione
At altitude the atmospheric pressure is lower, and water boils when its vapour pressure reaches that lower value, that is, at a lower temperature. Turning up the flame makes the water boil more vigorously without raising its temperature; the reactions of cooking, slower at a lower temperature, take more time.
:::

::: esercizio Three liquids compared [base]
At $20\,^\circ\mathrm{C}$ the vapour pressures of water, ethanol and diethyl ether are about $2.3$, $5.9$ and $59\un{kPa}$. Put the three liquids in order of volatility and of intensity of the intermolecular forces, and predict the order of the boiling temperatures.
>>> soluzione
Ether is the most volatile, water the least. The intermolecular forces follow the opposite order: water forms an extended network of hydrogen bonds, ethanol forms fewer of them, ether, with no hydrogens bonded to oxygen, none between its own molecules. The boiling temperatures grow from ether, $34.6\,^\circ\mathrm{C}$, to ethanol, $78.3\,^\circ\mathrm{C}$, to water.
:::

::: esercizio Ice becomes vapour [medio]
Calculate the heat needed to transform $25.0\un{g}$ of ice at $-10\,^\circ\mathrm{C}$ into vapour at $100\,^\circ\mathrm{C}$. What fraction serves for the vaporisation alone?
>>> soluzione
Heating the ice: $25.0\times2.09\times10\simeq0.52\un{kJ}$; melting: $25.0\times334\simeq8.35\un{kJ}$; heating the water: $25.0\times4.18\times100\simeq10.45\un{kJ}$; vaporisation: $25.0\times2257\simeq56.4\un{kJ}$. The total is about $75.7\un{kJ}$, $75\%$ of which for the vaporisation.
:::

::: esercizio The vapour pressure of ethanol [medio]
Ethanol boils at $78.3\,^\circ\mathrm{C}$ at $1\un{atm}$, and its enthalpy of vaporisation is about $42.3\un{kJ/mol}$ at $25\,^\circ\mathrm{C}$. Estimate the vapour pressure at $25\,^\circ\mathrm{C}$ and compare it with the measured value, $7.87\un{kPa}$.
>>> soluzione
The ratio $\Delta_\mathrm{vap}H/R$ is $5088\un{K}$ and the difference $1/298.15-1/351.45$ is $5.09\times10^{-4}\un{K^{-1}}$, so that $\ln(P/101.3\un{kPa})\simeq-2.59$ and $P\simeq101.3\times0.075\simeq7.6\un{kPa}$, $3\%$ less than the measured value. The error comes from having taken as constant the enthalpy of vaporisation, which at $78\,^\circ\mathrm{C}$ is smaller.
:::

::: esercizio The dew point [medio]
In a room at $25\,^\circ\mathrm{C}$ the relative humidity is $50\%$. Calculate the partial pressure of the water vapour. Knowing that the vapour pressure of water is $1.60\un{kPa}$ at $14\,^\circ\mathrm{C}$ and $1.71\un{kPa}$ at $15\,^\circ\mathrm{C}$, estimate the dew point.
>>> soluzione
The partial pressure is $0.50\times3.17\simeq1.59\un{kPa}$. It is just below the vapour pressure at $14\,^\circ\mathrm{C}$, and the dew point is about $13.9\,^\circ\mathrm{C}$: a surface colder than this mists over.
:::

::: esercizio Steam and boiling water on the skin [medio]
Compare the heat given to the skin, at $37\,^\circ\mathrm{C}$, by $10.0\un{g}$ of steam at $100\,^\circ\mathrm{C}$ that condense and cool to $37\,^\circ\mathrm{C}$, and by $10.0\un{g}$ of water at $100\,^\circ\mathrm{C}$ that cool to $37\,^\circ\mathrm{C}$.
>>> soluzione
The water gives out $10.0\times4.18\times63\simeq2.6\un{kJ}$. The steam gives out in addition the heat of condensation, $10.0\times2257\simeq22.6\un{kJ}$, for a total of about $25.2\un{kJ}$, almost ten times as much.
:::

::: esercizio Dry ice [medio]
Explain, with the data of the triple point, why dry ice sublimes in air while water ice melts. What should one do to obtain liquid carbon dioxide?
>>> soluzione
The triple point of carbon dioxide is at $5.18\un{bar}$: at lower pressures, including atmospheric pressure, the liquid is not stable at any temperature, and the solid passes directly to vapour. The triple point of water is at $0.006\un{bar}$, far below atmospheric pressure, and at $1\un{atm}$ ice melts. To have liquid carbon dioxide it must be brought above $5.18\un{bar}$ and between $-56.6$ and $31.0\,^\circ\mathrm{C}$; at $25\,^\circ\mathrm{C}$ it condenses at about $64\un{bar}$.
:::

::: esercizio The enthalpy of vaporisation from two measurements [avanzato]
With the vapour pressures of water at $20$ and at $80\,^\circ\mathrm{C}$ calculate the average enthalpy of vaporisation in the interval, and explain why the result lies between the values at $25$ and at $100\,^\circ\mathrm{C}$, $44.0$ and $40.7\un{kJ/mol}$.
>>> soluzione
$\Delta_\mathrm{vap}H=R\ln(P_2/P_1)/(1/T_1-1/T_2)$, with $\ln(47.4/2.34)\simeq3.009$ and $1/293.15-1/353.15\simeq5.796\times10^{-4}\un{K^{-1}}$. We obtain about $43.2\un{kJ/mol}$. The enthalpy of vaporisation decreases as the temperature grows, and a measurement over an interval gives an average value that refers to its central region.
:::

::: esercizio The skater’s pressure [avanzato]
A $70\un{kg}$ skater rests their weight on a blade with a contact area of $2.0\un{cm^2}$. Calculate the pressure exerted and the lowering of the melting temperature of ice, with a slope of $-0.0074\un{K/bar}$. What can be concluded?
>>> soluzione
The pressure is $70\times9.81/2.0\times10^{-4}\simeq3.4\times10^6\un{Pa}$, that is, $34\un{bar}$. The melting temperature falls by about $34\times0.0074\simeq0.25\un{K}$. At $-10\,^\circ\mathrm{C}$ the ice would remain far from melting: the pressure of the blades explains a negligible part of the ease with which people skate.
:::

::: esercizio Supercooled water that freezes [avanzato]
An insulated container holds $100\un{g}$ of water supercooled to $-10\,^\circ\mathrm{C}$. A jolt starts crystallisation. What fraction of the water freezes before the system reaches $0\,^\circ\mathrm{C}$? Use for the supercooled water a specific heat capacity of $4.2\un{J/(g\,K)}$.
>>> soluzione
The heat released by the freezing of a mass $m$, $334\,m$, warms the whole system from $-10$ to $0\,^\circ\mathrm{C}$: about $100\times4.2\times10=4.2\un{kJ}$. So $m\simeq4200/334\simeq12.6\un{g}$: about one eighth of the water freezes, and the rest remains liquid at $0\,^\circ\mathrm{C}$, in equilibrium with the ice formed.
:::

::: esercizio Sublimation with Hess’s law [avanzato]
The enthalpy of vaporisation of water is $45.05\un{kJ/mol}$ at $0\,^\circ\mathrm{C}$. Calculate the enthalpy of sublimation of ice and the heat needed to freeze-dry a food that contains $200\un{g}$ of ice.
>>> soluzione
$\Delta_\mathrm{sub}H=6.01+45.05=51.06\un{kJ/mol}$. Two hundred grams of ice are $200/18.015\simeq11.1\un{mol}$, and sublimation requires about $567\un{kJ}$, more than would be needed to melt the ice and heat the water to boiling.
:::

::: esercizio Boiling on Everest [avanzato]
At the summit of Everest the pressure is about $33.7\un{kPa}$. Estimate the boiling temperature of water with the Clausius–Clapeyron equation, with $\Delta_\mathrm{vap}H=40.7\un{kJ/mol}$ and the normal boiling point $373.15\un{K}$ at $101.3\un{kPa}$. The exact value is about $72\,^\circ\mathrm{C}$: why is the estimate a little lower?
>>> soluzione
With $\ln(33.7/101.3)\simeq-1.100$ and $R/\Delta_\mathrm{vap}H\simeq2.04\times10^{-4}\un{K^{-1}}$ the correction term is $+2.25\times10^{-4}\un{K^{-1}}$; so $1/T_2\simeq2.905\times10^{-3}\un{K^{-1}}$ and $T_2\simeq344.3\un{K}$, about $71\,^\circ\mathrm{C}$. Between $72$ and $100\,^\circ\mathrm{C}$ the enthalpy of vaporisation is greater than the value used, that at $100\,^\circ\mathrm{C}$; with an average value of about $41.9\un{kJ/mol}$ the same equation gives $71.9\,^\circ\mathrm{C}$, in agreement with the exact value.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 12-2–12-5. The numerical data come from the following sources.

1. Vapour pressure of water: W. Wagner and A. Pruss, J. Phys. Chem. Ref. Data 22 (1993) 783, reference equation adopted by IAPWS; triple point and critical point of water: IAPWS. Enthalpies of fusion, vaporisation and sublimation of water: IAPWS and current tables.
2. Triple point, critical point and vapour pressure of carbon dioxide: R. Span and W. Wagner, J. Phys. Chem. Ref. Data 25 (1996) 1509, in the version of the NIST Chemistry WebBook.
3. Melting and boiling temperatures, vapour pressures and enthalpies of vaporisation of ethanol and diethyl ether, heat capacities: CRC Handbook of Chemistry and Physics.
4. Pressure at the summit of Everest: J. B. West and others, J. Appl. Physiol. 55 (1983) 678. Melting temperature of sodium acetate trihydrate and supercooling of water: current tables and literature on homogeneous nucleation.
5. For the history: É. Clapeyron (1834); R. Clausius (1850); T. Andrews, Phil. Trans. R. Soc. 159 (1869) 575; J. D. van der Waals (1873).
