---
id: m03
titolo: Tides, crust and heat flow
sottotitolo: Where the heat that keeps an ocean under the ice liquid comes from
tipo: capitolo
livello: approfondisci
minuti: 90
luogo: base
concetti: tidal heating; orbital resonance; orbital eccentricity; conduction of heat; convection in ice; heat flow; ice crust
fonti: register of the ice of {{colonia}}, notes of modelling; P. M. Schenk, Thickness constraints on the icy shells of the galilean satellites, Nature, 2002; Book of the galaxy, chapter “Europa and the oceans under the ice”, sections The tides of Jupiter and The crust of ice
c-albp: 100*albedo
c-gr: g/9.81
---

The second room of the base houses the thermometers for holes and the models of conduction, and the thermal balance of a crust of ice is derived there.

## Why the tide heats {#perche}

| Element | Content |
|---|---|
| mass of Jupiter with respect to Europa | more than thirty thousand times |
| effect | deformation of the satellite in the direction of the planet |
| rotation of Europa | synchronous, always the same face towards Jupiter |
| consequence of a circular orbit | fixed deformation, no dissipation |
| effective eccentricity | about 0.009 |

The last row is what makes the heating possible, because a deformation that changes over time dissipates energy while a fixed one does not.

| Quantity | Value for Europa |
|---|---|
| variation of the distance from Jupiter in one orbit | about 12,000 kilometres |
| orbital period | 3.551 days |
| effect on the tidal bulge | it changes height and oscillates back and forth |
| consequence | repeated flexing of ice and rock, with dissipation |

The last row is the mechanism, and the chapter on the analogy compares it with a rubber ball squeezed many times.

::: figura libro-marea
{"w":760,"h":370,"items":[{"t":"poly","pts":[[600,180],[599.5,190.5],[598.1,200.9],[595.6,211.2],[592.3,221.3],[587.9,231.3],[582.7,241],[576.6,250.4],[569.6,259.5],[561.8,268.2],[553.2,276.4],[543.9,284.2],[533.8,291.5],[523.1,298.2],[511.8,304.4],[500,309.9],[487.7,314.8],[474.9,319.1],[461.8,322.7],[448.4,325.5],[434.7,327.7],[420.9,329.2],[407,329.9],[393,329.9],[379.1,329.2],[365.3,327.7],[351.6,325.5],[338.2,322.7],[325.1,319.1],[312.3,314.8],[300,309.9],[288.2,304.4],[276.9,298.2],[266.2,291.5],[256.1,284.2],[246.8,276.4],[238.2,268.2],[230.4,259.5],[223.4,250.4],[217.3,241],[212.1,231.3],[207.7,221.3],[204.4,211.2],[201.9,200.9],[200.5,190.5],[200,180],[200.5,169.5],[201.9,159.1],[204.4,148.8],[207.7,138.7],[212.1,128.7],[217.3,119],[223.4,109.6],[230.4,100.5],[238.2,91.8],[246.8,83.6],[256.1,75.8],[266.2,68.5],[276.9,61.8],[288.2,55.6],[300,50.1],[312.3,45.2],[325.1,40.9],[338.2,37.3],[351.6,34.5],[365.3,32.3],[379.1,30.8],[393,30.1],[407,30.1],[420.9,30.8],[434.7,32.3],[448.4,34.5],[461.8,37.3],[474.9,40.9],[487.7,45.2],[500,50.1],[511.8,55.6],[523.1,61.8],[533.8,68.5],[543.9,75.8],[553.2,83.6],[561.8,91.8],[569.6,100.5],[576.6,109.6],[582.7,119],[587.9,128.7],[592.3,138.7],[595.6,148.8],[598.1,159.1],[599.5,169.5]],"c":"muted","w":1.4,"close":true},{"t":"circle","p":[267.7,180,26],"c":"force"},{"t":"text","p":[267.7,228],"s":"Jupiter","c":"force","size":11},{"t":"poly","pts":[[231.9,180],[231.5,183.4],[230.3,186.8],[228.4,190],[225.8,192.9],[222.6,195.6],[218.8,197.8],[214.5,199.6],[209.9,200.9],[205,201.7],[200,202],[195,201.7],[190.1,200.9],[185.5,199.6],[181.2,197.8],[177.4,195.6],[174.2,192.9],[171.6,190],[169.7,186.8],[168.5,183.4],[168.1,180],[168.5,176.6],[169.7,173.2],[171.6,170],[174.2,167.1],[177.4,164.4],[181.2,162.2],[185.5,160.4],[190.1,159.1],[195,158.3],[200,158],[205,158.3],[209.9,159.1],[214.5,160.4],[218.8,162.2],[222.6,164.4],[225.8,167.1],[228.4,170],[230.3,173.2],[231.5,176.6]],"c":"force2","w":1.4,"close":true,"fill":true},{"t":"line","p":[200,180,234,180],"c":"ax","w":1.4,"dash":true},{"t":"poly","pts":[[574.7,180],[575,176.6],[575.9,173.2],[577.5,170],[579.5,167.1],[582.1,164.4],[585.1,162.2],[588.5,160.4],[592.2,159.1],[596,158.3],[600,158],[604,158.3],[607.8,159.1],[611.5,160.4],[614.9,162.2],[617.9,164.4],[620.5,167.1],[622.5,170],[624.1,173.2],[625,176.6],[625.3,180],[625,183.4],[624.1,186.8],[622.5,190],[620.5,192.9],[617.9,195.6],[614.9,197.8],[611.5,199.6],[607.8,200.9],[604,201.7],[600,202],[596,201.7],[592.2,200.9],[588.5,199.6],[585.1,197.8],[582.1,195.6],[579.5,192.9],[577.5,190],[575.9,186.8],[575,183.4]],"c":"force2","w":1.4,"close":true,"fill":true},{"t":"line","p":[600,180,566,180],"c":"ax","w":1.4,"dash":true},{"t":"poly","pts":[[451.5,298.4],[454.4,296.7],[457.8,295.5],[461.3,294.9],[465.1,295],[468.9,295.7],[472.7,297],[476.4,299],[479.9,301.4],[483.1,304.4],[486,307.7],[488.4,311.4],[490.4,315.3],[491.8,319.4],[492.6,323.5],[492.8,327.5],[492.4,331.4],[491.5,335],[489.9,338.3],[487.9,341.1],[485.3,343.5],[482.4,345.3],[479.1,346.4],[475.5,347],[471.8,346.9],[467.9,346.2],[464.1,344.9],[460.4,342.9],[456.9,340.5],[453.7,337.5],[450.8,334.2],[448.4,330.5],[446.4,326.6],[445.1,322.5],[444.2,318.4],[444,314.4],[444.4,310.5],[445.3,306.9],[446.9,303.6],[448.9,300.8]],"c":"force2","w":1.4,"close":true,"fill":true},{"t":"line","p":[468.4,321,448,293.8],"c":"ax","w":1.4,"dash":true},{"t":"poly","pts":[[451.5,61.6],[448.9,59.2],[446.9,56.4],[445.3,53.1],[444.4,49.5],[444,45.6],[444.2,41.6],[445.1,37.5],[446.4,33.4],[448.4,29.5],[450.8,25.8],[453.7,22.5],[456.9,19.5],[460.4,17.1],[464.1,15.1],[467.9,13.8],[471.8,13.1],[475.5,13],[479.1,13.6],[482.4,14.7],[485.3,16.5],[487.9,18.9],[489.9,21.7],[491.5,25],[492.4,28.6],[492.8,32.5],[492.6,36.5],[491.8,40.6],[490.4,44.7],[488.4,48.6],[486,52.3],[483.1,55.6],[479.9,58.6],[476.4,61],[472.7,63],[468.9,64.3],[465.1,65],[461.3,65.1],[457.8,64.5],[454.4,63.3]],"c":"force2","w":1.4,"close":true,"fill":true},{"t":"line","p":[468.4,39,448,66.2],"c":"ax","w":1.4,"dash":true},{"t":"text","p":[160,178],"s":"close to Jupiter:","c":"ax","size":10,"a":"end"},{"t":"text","p":[160,192],"s":"higher tide","c":"ax","size":10,"a":"end"},{"t":"text","p":[640,178],"s":"far from Jupiter:","c":"ax","size":10,"a":"start"},{"t":"text","p":[640,192],"s":"lower tide","c":"ax","size":10,"a":"start"},{"t":"text","p":[528.4,329],"s":"the bulge oscillates","c":"muted","size":10,"a":"start"},{"t":"text","p":[528.4,343],"s":"about the direction of Jupiter","c":"muted","size":10,"a":"start"}]}
---
The tidal heating of Europa, with the eccentricity of the orbit greatly exaggerated. The tidal bulge is higher close to Jupiter and lower far from it, and oscillates about the direction of the planet because the rotation is uniform while the orbital velocity varies. With an ocean under the ice the vertical range of the surface is about $30$ m.
:::

## Resonance {#risonanza}

| Satellite | Period | Ratio |
|---|---|---|
| Io | 1.769 days | 1 |
| Europa | 3.551 | 2 |
| Ganymede | 7.155 | 4 |

The three periods stand almost exactly in the ratio one to two to four, and this means that the satellites always meet at the same points of their orbits.

| Effect of the resonance | Content |
|---|---|
| repeated gravitational pushes | they always act in the same phase |
| eccentricities maintained | instead of decaying to zero |
| origin of the energy | rotation of Jupiter, through the tides on the planet |
| analogy | pushes given at the right moment to a swing |

The second row is the central point, because an isolated elliptical orbit would become circular over short geological times precisely through the effect of the tidal dissipation.

## The power dissipated {#potenza}

For a satellite in synchronous rotation on a slightly eccentric orbit the power dissipated is worth

$$\dot E=\frac{21}{2}\,\frac{k_2}{Q}\,\frac{G M^2R^5\,n\,e^2}{a^6}$$

where $M$ is the mass of the planet, $R$ the radius of the satellite, $a$ the radius of the orbit, $n=2\pi/P$ the mean motion and $e$ the eccentricity.

| Dependence | Exponent |
|---|---|
| mass of the planet | second power |
| radius of the satellite | fifth power |
| orbital distance | sixth power, in the denominator |
| eccentricity | second power |

The third row explains why the tides count so much near the giant planets, and the register of the ice notes that the most uncertain factor is the ratio $k_2/Q$, which depends on the internal structure.

| Quantity | Plausible interval for Europa |
|---|---|
| ratio $k_2/Q$ | from 0.001 to 0.01 |
| total power dissipated | from $5\times10^{11}$ to $5\times10^{12}$ watts |
| corresponding mean flow | from 15 to 150 milliwatts per square metre |
| contribution of the radioactive decay | smaller, from the rocky mantle |

The third row is the quantity that enters the balance of the crust, and the fourth is an additional contribution that does not depend on the tides.

| Comparison | Flow of heat |
|---|---|
| Io | about 2.5 watts per square metre |
| Europa | from 0.015 to 0.15 |
| Earth, mean | about 0.086 |
| {{pianeta}}, measured under the ice caps | 0.061 |

The first row is almost thirty times the terrestrial mean, and the register of the ice cites it as the extreme example of tidal heating.

## The thickness of the crust {#spessore}

| Estimate | Year | Value |
|---|---|---|
| models of the chaotic terrains | the nineteen-nineties | a few kilometres |
| shape of the craters, Schenk | 2002 | at least 19 kilometres |
| microwave radiometer of Juno, Levin and collaborators | December 2025 | conductive layer of about 29 kilometres |

The third row is the most recent measurement and concerns the cold and rigid layer that transports the heat by conduction; underneath there could be warmer ice that moves by convection.

| Element of the measurement of Schenk | Content |
|---|---|
| craters of a few tens of kilometres | profile of a crater excavated in the solid ice |
| larger impacts, such as Tyre and Callanish | concentric rings of fractures |
| interpretation | they almost reached a mobile layer |
| conclusion | crust of at least 19 kilometres |

The second row is the datum that fixes the lower limit, because an impact that reaches a mobile layer produces a structure different from a crater.

::: figura libro-spessore
{"w":760,"h":280,"items":[{"t":"text","p":[266,44],"s":"thin-crust models, 1990s","c":"ax","size":11,"a":"end"},{"t":"rect","p":[282.1,33,8.4,14],"c":"force3","r":3},{"t":"text","p":[298.5,44],"s":"1-5 km","c":"force3","size":10,"a":"start"},{"t":"text","p":[266,82],"s":"crater shape, Schenk 2002","c":"ax","size":11,"a":"end"},{"t":"line","p":[319.9,70,319.9,86],"c":"force","w":2.4},{"t":"arrow","p":[319.9,78,359.9,78],"c":"force","w":2,"head":7},{"t":"text","p":[367.9,82],"s":"at least 19 km","c":"force","size":10,"a":"start"},{"t":"text","p":[266,120],"s":"Juno, conductive layer, 2025","c":"ax","size":11,"a":"end"},{"t":"circle","p":[340.9,116,6],"c":"force2"},{"t":"text","p":[351.9,120],"s":"about 29 km","c":"force2","size":10,"a":"start"},{"t":"text","p":[266,158],"s":"total water layer, gravity","c":"ax","size":11,"a":"end"},{"t":"rect","p":[448,147,189,14],"c":"muted","r":3},{"t":"text","p":[645,158],"s":"80-170 km","c":"muted","size":10,"a":"start"},{"t":"text","p":[266,196],"s":"ice according to Shaw","c":"ax","size":11,"a":"end"},{"t":"circle","p":[490,192,6],"c":"force4"},{"t":"text","p":[501,196],"s":"about 100 km","c":"force4","size":10,"a":"start"},{"t":"line","p":[280,230,700,230],"c":"ax","w":1.2},{"t":"line","p":[280,226,280,234],"c":"ax","w":1.2},{"t":"text","p":[280,248],"s":"0","c":"muted","size":10},{"t":"line","p":[385,226,385,234],"c":"ax","w":1.2},{"t":"text","p":[385,248],"s":"50","c":"muted","size":10},{"t":"line","p":[490,226,490,234],"c":"ax","w":1.2},{"t":"text","p":[490,248],"s":"100","c":"muted","size":10},{"t":"line","p":[595,226,595,234],"c":"ax","w":1.2},{"t":"text","p":[595,248],"s":"150","c":"muted","size":10},{"t":"line","p":[700,226,700,234],"c":"ax","w":1.2},{"t":"text","p":[700,248],"s":"200","c":"muted","size":10},{"t":"text","p":[490,268],"s":"thickness, km","c":"muted","size":11}]}
---
Estimates of the thickness of the crust of ice of Europa: the thin-crust models of the 1990s, the lower limit obtained from the shape of the craters, the conductive layer measured by the radiometer of Juno. For comparison, the total thickness of the layer of water obtained from gravity and the value of a hundred kilometres given by Shaw for the ice.
:::

## The balance of the conduction {#conduzione}

In a layer of a thickness $d$, with a temperature $T_s$ at the surface and $T_b$ at the base, the flow of heat by conduction is worth

$$q=k\,\frac{T_b-T_s}{d}$$

with $k$ the thermal conductivity of the ice, about 3 watts per metre and per kelvin.

| Quantity | Value for Europa |
|---|---|
| surface temperature | 100 kelvins |
| temperature at the base | 270 kelvins, close to the point of fusion of salt water |
| thickness of the conductive layer | 29 kilometres |
| resulting flow | about 18 milliwatts per square metre |
| power over the whole surface | about $5\times10^{11}$ watts |

The last row agrees with the lower extreme of the estimate of the tidal heating, and this coherence is what makes the overall picture credible.

| Relation | Consequence |
|---|---|
| more heat arrives from below | the thinner the ice at equilibrium |
| thickness and flow are inversely proportional | at equal temperatures |
| the thickness is not a fixed property | it depends on the balance |

The last row is the note with which Bergflaug opened the register of the ice, and the chapter on the estimate applies it to the local lakes.

## The convection in the ice {#convezione}

| Regime | Content | Where it occurs |
|---|---|---|
| conduction | the heat passes without the ice moving | cold and rigid layer at the top |
| convection | the warm ice rises slowly | deep and warmer layer |
| fusion | the ice becomes water | at the base, where the temperature reaches the point of fusion |

The second row is the regime that complicates the estimates of thickness, because ice in convection transports more heat than ice in conduction at an equal thickness.

| Quantity | Conductive layer | Convective layer |
|---|---|---|
| temperature | from 100 to about 250 kelvins | from about 250 to 270 |
| mechanical behaviour | rigid, it fractures | ductile, it flows |
| transport of the heat | by conduction | by movement of the matter |
| thickness on Europa | about 29 kilometres | unknown |

The last row is the gap that makes the estimate of the total thickness uncertain, and the register of the ice notes that the crust could be far thicker than the twenty-nine kilometres measured.

## The balance applied to the local lakes {#laghi}

| Quantity | Value on {{pianeta}} |
|---|---|
| mean surface temperature | {{Tc|2}} degrees |
| temperature at the base of the ice | about minus 2 degrees, with the salt water |
| flow of heat from the interior | 0.061 watts per square metre |
| equilibrium thickness calculated | 1,880 metres |
| maximum thickness measured | 6,105 metres |

The last two rows differ by more than three times, and the explanation is that the thicker ice caps stay out of thermal equilibrium, having accumulated from above more rapidly than the base can melt.

| Case | Thickness measured | Equilibrium thickness | State |
|---|---|---|---|
| western ice cap | 6,105 metres | 1,880 | out of equilibrium, melting at the base |
| northern ice cap | 5,400 | 1,880 | the same |
| thin margins | 1,900 | 1,880 | at equilibrium |

The last row is the case in which measurement and calculation coincide, and the register of the ice uses it in order to validate the model of conduction.

## What decides the thickness at equilibrium {#decide}

| Quantity | Effect of an increase |
|---|---|
| flow of heat from below | it reduces the thickness |
| difference of temperature between base and surface | it increases the thickness |
| thermal conductivity of the ice | it increases the thickness |
| accumulation of snow at the surface | it increases the thickness, out of equilibrium |

The last row is the only term that does not appear in the balance of conduction, and on {{pianeta}} it is the one that explains the thicker ice caps.

| Quantity | Europa | {{pianeta}} |
|---|---|---|
| difference of temperature | 170 kelvins | 38 |
| flow of heat | from 15 to 150 milliwatts per square metre | 61 |
| equilibrium thickness | from 3.4 to 34 kilometres | 1.9 |
| thickness observed | at least 19 kilometres, perhaps more | down to 6.1 |

The third row shows that on Europa the interval is wide precisely because the tidal flow is uncertain by a factor of ten, and the register of the ice notes that reducing that uncertainty is the objective of the coming missions.

| Scenario for Europa | Flow | Equilibrium thickness |
|---|---|---|
| minimum tidal heating | 15 milliwatts per square metre | 34 kilometres |
| intermediate value | 50 | 10.2 |
| maximum heating | 150 | 3.4 |

The second row is the one closest to the observations of Juno on the conductive layer, and the register notes that the coherence holds as an order of magnitude instead of a numerical agreement.

## The time of circularisation {#circolarizzazione}

| Quantity | Content |
|---|---|
| energy dissipated | it comes from the orbit |
| effect on the orbit | it reduces the eccentricity |
| characteristic time with no resonance | millions of years, for Europa |
| comparison with the age of the system | four and a half billion years |

The ratio between the last two rows is about a thousand, and this shows that with no source of eccentricity the orbit would have been circular for a long time.

| Satellite | Present eccentricity | Eccentricity expected with no resonance |
|---|---|---|
| Io | 0.0041 | close to zero |
| Europa | 0.009 | close to zero |
| Ganymede | 0.0013 | close to zero |

The three rows show that all three eccentricities are maintained by the same chain of resonances, and the register of the ice notes that the system is to be considered as a whole instead of satellite by satellite.

## The radioactive heat {#radioattivo}

| Source | Contribution on a rocky body |
|---|---|
| uranium, thorium, potassium | the principal contribution today |
| decay of isotopes with a short life | exhausted in the first millions of years |
| residual heat of formation | in slow release |

The first row is what feeds the subglacial lakes of {{pianeta}}, where the flow measured is worth 61 milliwatts per square metre.

| Quantity | {{pianeta}} | Earth | Europa |
|---|---|---|---|
| flow of heat | 61 milliwatts per square metre | about 86 | from 15 to 150 |
| prevailing origin | radioactivity | radioactivity and residual heat | tides |
| course over time | in slow decrease | in slow decrease | it depends on the resonance |

The last row is the difference that counts for the duration of a habitable environment, and the chapter on the summary takes it up again.

## Questions {#esercizi}

::: esercizio The flow by conduction [base]
Calculate the flow of heat through a layer of ice 29 kilometres thick with temperatures of 100 and 270 kelvins.
>>> soluzione
$q=3\cdot(270-100)/29000=0.0176$ watts per square metre, that is, about 18 milliwatts.
:::

::: esercizio The dependence on the distance [medio]
By how much would the tidal power of Europa change if its distance from Jupiter doubled?
>>> soluzione
The power goes as the inverse sixth power of the distance, so it would be reduced by $2^6=64$ times; the mean motion would also diminish, further reducing the power by a factor of $2^{3/2}=2.83$, for a total of about 181 times.
:::

::: esercizio Why the resonance is needed [avanzato]
Why would the ocean of Europa probably be frozen with no orbital resonance?
>>> soluzione
Because the tidal dissipation consumes the eccentricity of the orbit: the energy dissipated in the satellite comes from the orbit, which therefore tends to circularise over geologically short times. With a null eccentricity the tidal deformation would stay fixed, because the rotation is synchronous, and a fixed deformation dissipates no energy. The heating would cease and the crust would grow until it froze the whole layer of water. The one to two to four resonance with Io and Ganymede maintains the eccentricity at 0.009 because the three satellites always meet in the same positions and the small gravitational pushes always act in the same phase: the energy comes in the last analysis from the rotation of Jupiter.
:::

## Sources {#fonti}

Register of the ice of {{colonia}}, notes of modelling of the fifth season. P. M. Schenk, Thickness constraints on the icy shells of the galilean satellites from a comparison of crater shapes, Nature, 2002. Book of the galaxy, chapter “Europa and the oceans under the ice”, sections The tides of Jupiter and The crust of ice.
