---
unit: biology-22
titolo: The habitable zone
sottotitolo: From the flux of a star to the temperature of a planet, from the limits of the habitable zone of the Sun to those of red dwarfs and of the Galaxy
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §7.1, §7.6-7.7
---

## Before you start {#apertura}

All the life we know needs liquid water. Water dissolves salts and organic molecules, brings reactants into contact, takes part in a great many reactions and gives shape to membranes and proteins, as we saw in the first chapters of this volume. This is why the first question that astrobiologists ask of a planet is simple: can its surface host liquid water?

The answer depends first of all on the distance from the star. Too close, water evaporates and is lost to space; too far, it freezes. Between the two extremes there is a band of orbits in which a planet similar to the Earth, with a suitable atmosphere, can keep oceans at its surface. This band is called the **habitable zone**. The concept was discussed as early as the 1950s and 1960s, among others by Hubertus Strughold and by Su-Shu Huang, and was defined in the form used today by James Kasting, Daniel Whitmire and Ray Reynolds in 1993.

The habitable zone is a powerful tool that is easy to misunderstand. It says where liquid water is *possible* at the surface of a rocky planet with an atmosphere of carbon dioxide, water and nitrogen; it leaves open whether water is there, and whether there is life. Venus and Mars are at the edges of the habitable zone of the Sun and are inhospitable today; Europa and Enceladus are extremely far from it and hide oceans under the ice. This chapter builds the habitable zone step by step: the flux of a star, the equilibrium temperature of a planet, the greenhouse effect, the inner and outer limits, the dependence on the type of star and on time, and finally the idea of a habitable zone on a galactic scale.

::: obiettivi
- calculate the flux of a star at a given distance with the inverse-square law;
- obtain the equilibrium temperature of a planet from the balance of the energy absorbed and emitted;
- explain the greenhouse effect with a one-layer model and estimate its size on the Earth;
- describe the inner and outer limits of the habitable zone and their uncertainties;
- calculate the position of the habitable zone for stars of different luminosity;
- discuss the evolution of the habitable zone in time, the galactic habitable zone and the limits of the concept.
:::

The chapter uses the energy of radiation of the chapter [Photons and quantised energy](unit:physics-25), the orbits of the chapter [Circular orbits](unit:physics-13) and the heat of the chapter [Heat and heat capacity](unit:physics-19).

## The flux of a star {#flusso}

A star emits energy in all directions. The total power emitted is called **luminosity** and is denoted by $L$; for the Sun it is $L_\odot\approx3.83\cdot10^{26}$ watts. At a distance $d$ this power crosses a sphere of area $4\pi d^2$, and the power that arrives on every square metre perpendicular to the rays, the **flux**, is

$$S=\frac{L}{4\pi d^2}.$$

Doubling the distance reduces the flux to a quarter: this is the **inverse-square law**. At the distance of the Earth, one astronomical unit, that is, $1.496\cdot10^{11}$ m, the flux of the Sun is about $1361$ watts per square metre, a value measured precisely by satellites and sometimes called the solar constant, even though it varies by about a thousandth with the sunspot cycle.

To compare planets and stars it is best to measure luminosity in solar luminosities, distance in astronomical units and flux in units of the Earth’s flux $S_\oplus$. In these units the law becomes extremely simple.

::: legge Flux in Earth units
A planet at a distance $d$, in astronomical units, from a star of luminosity $L$, in solar luminosities, receives the flux

$$\frac{S}{S_\oplus}=\frac{L}{d^2},$$

and the distance at which the flux is $S_\text{eff}$ times that of the Earth is $d=\sqrt{L/S_\text{eff}}$.
:::

Venus, at $0.723$ AU, receives about $1.91$ times the Earth’s flux, that is, about $2600$ watts per square metre; Mars, at $1.524$ AU, receives $43\%$ of it, about $586$ watts per square metre (figure 1). A star with a thousandth of the solar luminosity supplies the Earth’s flux at $\sqrt{0.001}\approx0.032$ AU, almost twelve times closer than Mercury.

::: figura flusso
{"w":760,"h":285,"items":[{"t":"poly","pts":[[152.5,50],[489.1,50],[489.1,250],[152.5,250]],"close":true,"c":"muted","w":1.2,"dash":true},{"t":"rect","p":[231.7,50,234.3,200],"c":"muted","r":0},{"t":"axes","o":[70,250],"x":[660,"distance from the Sun, AU"],"y":[215,"flux, in Earth units"],"sx":330,"sy":50,"xt":[[0,"0.5"],[0.5,"1.0"],[1,"1.5"],[1.5,"2.0"]],"yt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]]},{"t":"plot","o":[70,250],"sx":330,"sy":50,"pts":[[0,4],[0.01,3.8446751],[0.02,3.6982249],[0.03,3.5599858],[0.04,3.4293553],[0.05,3.3057851],[0.06,3.1887755],[0.07,3.0778701],[0.08,2.9726516],[0.09,2.8727377],[0.1,2.7777778],[0.11,2.6874496],[0.12,2.6014568],[0.13,2.5195263],[0.14,2.4414062],[0.15,2.3668639],[0.16,2.2956841],[0.17,2.2276676],[0.18,2.1626298],[0.19,2.1003991],[0.2,2.0408163],[0.21,1.9837334],[0.22,1.9290123],[0.23,1.8765247],[0.24,1.8261505],[0.25,1.7777778],[0.26,1.7313019],[0.27,1.6866251],[0.28,1.6436555],[0.29,1.6023073],[0.3,1.5625],[0.31,1.5241579],[0.32,1.48721],[0.33,1.4515895],[0.34,1.4172336],[0.35,1.384083],[0.36,1.3520822],[0.37,1.3211785],[0.38,1.2913223],[0.39,1.2624669],[0.4,1.2345679],[0.41,1.2075836],[0.42,1.1814745],[0.43,1.156203],[0.44,1.1317338],[0.45,1.1080332],[0.46,1.0850694],[0.47,1.0628122],[0.48,1.0412328],[0.49,1.0203041],[0.5,1],[0.51,0.980296],[0.52,0.9611688],[0.53,0.9425959],[0.54,0.9245562],[0.55,0.9070295],[0.56,0.8899964],[0.57,0.8734387],[0.58,0.8573388],[0.59,0.84168],[0.6,0.8264463],[0.61,0.8116224],[0.62,0.7971939],[0.63,0.7831467],[0.64,0.7694675],[0.65,0.7561437],[0.66,0.7431629],[0.67,0.7305136],[0.68,0.7181844],[0.69,0.7061648],[0.7,0.6944444],[0.71,0.6830135],[0.72,0.6718624],[0.73,0.6609822],[0.74,0.6503642],[0.75,0.64],[0.76,0.6298816],[0.77,0.6200012],[0.78,0.6103516],[0.79,0.6009254],[0.8,0.591716],[0.81,0.5827166],[0.82,0.573921],[0.83,0.5653231],[0.84,0.5569169],[0.85,0.5486968],[0.86,0.5406574],[0.87,0.5327934],[0.88,0.5250998],[0.89,0.5175716],[0.9,0.5102041],[0.91,0.5029928],[0.92,0.4959333],[0.93,0.4890215],[0.94,0.4822531],[0.95,0.4756243],[0.96,0.4691312],[0.97,0.4627701],[0.98,0.4565376],[0.99,0.4504302],[1,0.4444444],[1.01,0.4385773],[1.02,0.4328255],[1.03,0.4271861],[1.04,0.4216563],[1.05,0.4162331],[1.06,0.4109139],[1.07,0.405696],[1.08,0.4005768],[1.09,0.395554],[1.1,0.390625],[1.11,0.3857876],[1.12,0.3810395],[1.13,0.3763785],[1.14,0.3718025],[1.15,0.3673095],[1.16,0.3628974],[1.17,0.3585643],[1.18,0.3543084],[1.19,0.3501278],[1.2,0.3460208],[1.21,0.3419856],[1.22,0.3380206],[1.23,0.3341241],[1.24,0.3302946],[1.25,0.3265306],[1.26,0.3228306],[1.27,0.3191931],[1.28,0.3156167],[1.29,0.3121001],[1.3,0.308642],[1.31,0.305241],[1.32,0.3018959],[1.33,0.2986055],[1.34,0.2953686],[1.35,0.2921841],[1.36,0.2890508],[1.37,0.2859676],[1.38,0.2829335],[1.39,0.2799474],[1.4,0.2770083],[1.41,0.2741153],[1.42,0.2712674],[1.43,0.2684636],[1.44,0.2657031],[1.45,0.2629849],[1.46,0.2603082],[1.47,0.2576722],[1.48,0.255076],[1.49,0.2525189],[1.5,0.25]],"c":"force2","w":2.6},{"t":"circle","p":[143.6,154.3,5],"c":"force"},{"t":"text","p":[151.6,142.3],"s":"Venus","c":"force","size":11,"a":"start"},{"t":"circle","p":[235,200,5],"c":"force"},{"t":"text","p":[243,188],"s":"Earth","c":"force","size":11,"a":"start"},{"t":"circle","p":[407.9,228.5,5],"c":"force"},{"t":"text","p":[415.9,216.5],"s":"Mars","c":"force","size":11,"a":"start"},{"t":"text","p":[348.8,62.5],"s":"conservative zone","c":"ax","size":10},{"t":"text","p":[348.8,77.5],"s":"0.99-1.70 UA","c":"ax","size":10},{"t":"text","p":[499,100],"s":"optimistic zone","c":"muted","size":10,"a":"start"},{"t":"text","p":[499,115],"s":"0.75-1.77 UA","c":"muted","size":10,"a":"start"}]}
---
Flux received as a function of the distance from the Sun, in units of the Earth’s flux, with Venus, the Earth and Mars. The dark band indicates the conservative habitable zone calculated in 2013 by Ravi Kopparapu and co-workers, between $0.99$ and $1.70$ AU; the light one the optimistic zone, between $0.75$ and $1.77$ AU.
:::

::: esempio Quadrupling the luminosity
A star with a luminosity four times that of the Sun gives the Earth’s flux at $d=\sqrt{4/1}=2$ AU. The distance grows with the square root of the luminosity: quadrupling the luminosity doubles it, and the habitable zone moves away and widens in the same ratio.
:::

## The equilibrium temperature {#equilibrio}

A planet absorbs part of the light it receives and reflects the rest. The fraction reflected at all wavelengths is called the **Bond albedo** and is denoted by $A$: it is about $0.30$ for the Earth, with clouds, ice and deserts that reflect a great deal and oceans that reflect little, $0.77$ for Venus, covered by clouds of sulfuric acid, and $0.25$ for Mars.

The planet intercepts light with its cross-section, a disc of area $\pi R^2$, while it emits infrared radiation from its whole surface, of area $4\pi R^2$ (figure 2). If the planet is treated as a black body, which emits $\sigma T^4$ watts per square metre according to the law of Stefan and Boltzmann, at equilibrium the power absorbed equals the power emitted:

$$\pi R^2(1-A)\,S=4\pi R^2\,\sigma T_\text{eq}^4,$$

with $\sigma=5.67\cdot10^{-8}\ \mathrm{W\,m^{-2}\,K^{-4}}$.

::: figura bilancio
{"w":760,"h":290,"items":[{"t":"arrow","p":[60,90,377.9,90],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,120,350.8,120],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,150,344,150],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,180,350.8,180],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,210,377.9,210],"c":"force","w":2,"head":8},{"t":"text","p":[60,72],"s":"light of the star, flux S","c":"force","size":12,"a":"start"},{"t":"circle","p":[420,150,70],"c":"body"},{"t":"line","p":[420,80,420,220],"c":"ax","w":1.4,"dash":true},{"t":"text","p":[420,242],"s":"cross-section πR²","c":"ax","size":11},{"t":"arrow","p":[358,110,290,55],"c":"muted","w":1.8,"head":7},{"t":"text","p":[286,50],"s":"reflected: fraction A","c":"muted","size":11,"a":"end"},{"t":"arrow","p":[406.8,75.2,399.9,35.8],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[458,84.2,478,49.5],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[491.4,124,529,110.3],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[491.4,176,529,189.7],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[458,215.8,478,250.5],"c":"force4","w":1.8,"head":7},{"t":"text","p":[550,70],"s":"infrared emitted","c":"force4","size":12,"a":"start"},{"t":"text","p":[550,86],"s":"from the whole surface, 4πR²","c":"force4","size":11,"a":"start"}]}
---
Energy balance of a planet. The light of the star is intercepted by a disc of area $\pi R^2$, and a fraction $A$ is reflected; infrared radiation is emitted by the whole sphere, of area $4\pi R^2$. The factor of four between the two areas appears in the formula for the equilibrium temperature.
:::

::: legge Equilibrium temperature
A planet with albedo $A$ that receives the flux $S$ and radiates like a black body from its whole surface has an equilibrium temperature

$$T_\text{eq}=\left[\frac{(1-A)\,S}{4\sigma}\right]^{1/4}.$$
:::

For the Earth, with $A=0.30$ and $S=1361$ watts per square metre, we obtain $T_\text{eq}\approx255$ K, that is, about $-18$ °C. The average temperature of the surface of the Earth is instead about $288$ K, $15$ °C. The difference, more than thirty degrees, is due to the atmosphere: it is the natural **greenhouse effect**, without which the oceans would be largely frozen.

The equilibrium temperature depends on the fourth root of the flux, and therefore on the reciprocal of the square root of the distance: for the same albedo, a planet four times as far away is half as hot, in kelvins. It also depends on the albedo, in a way less intuitive than it seems. Venus receives almost twice the Earth’s flux, and yet it reflects so much light that it has an equilibrium temperature of only $227$ K, lower than that of the Earth; its surface, under a carbon dioxide atmosphere with a pressure ninety times greater than ours, is instead at about $737$ K. Mars, with an extremely thin atmosphere, has an equilibrium temperature of about $210$ K, almost equal to the average one of its surface (figure 3).

::: figura temperature
{"w":660,"h":285,"items":[{"t":"axes","o":[90,250],"x":[560,""],"y":[225,"temperature, K"],"sx":1,"sy":0.27,"xt":[],"yt":[[0,"0"],[200,"200"],[400,"400"],[600,"600"],[800,"800"]]},{"t":"rect","p":[120,188.8,40,61.2],"c":"force2","r":2},{"t":"text","p":[140,182.8],"s":"227","c":"force2","size":11},{"t":"rect","p":[166,51,40,199],"c":"force","r":2},{"t":"text","p":[186,45],"s":"737","c":"force","size":11},{"t":"text","p":[163,268],"s":"Venus","c":"ax","size":12},{"t":"rect","p":[270,181.4,40,68.6],"c":"force2","r":2},{"t":"text","p":[290,175.4],"s":"254","c":"force2","size":11},{"t":"rect","p":[316,172.2,40,77.8],"c":"force","r":2},{"t":"text","p":[336,166.2],"s":"288","c":"force","size":11},{"t":"text","p":[313,268],"s":"Earth","c":"ax","size":12},{"t":"rect","p":[420,193.4,40,56.6],"c":"force2","r":2},{"t":"text","p":[440,187.4],"s":"210","c":"force2","size":11},{"t":"rect","p":[466,193.3,40,56.7],"c":"force","r":2},{"t":"text","p":[486,187.3],"s":"210","c":"force","size":11},{"t":"text","p":[463,268],"s":"Mars","c":"ax","size":12},{"t":"rect","p":[470,40,14,10],"c":"force2","r":2},{"t":"text","p":[490,49],"s":"equilibrium","c":"ax","size":11,"a":"start"},{"t":"rect","p":[470,60,14,10],"c":"force","r":2},{"t":"text","p":[490,69],"s":"surface","c":"ax","size":11,"a":"start"}]}
---
Equilibrium temperature, calculated with the Bond albedo, and average temperature of the surface of Venus, of the Earth and of Mars, according to the NASA fact sheets. The difference measures the greenhouse effect: enormous on Venus, about $33$ K on the Earth, almost zero on Mars.
:::

::: nota Equilibrium temperature and surface temperature
The equilibrium temperature is the temperature at which the planet radiates to space, seen from outside. It differs from the temperature of the surface, which depends on the atmosphere, on the circulation of heat between day and night and between equator and poles, and on the ability of the oceans to store heat. This is why a habitable zone defined by the equilibrium temperature alone, for example between $273$ and $373$ K, is wrong: the true limits are obtained with climate models.
:::

## The greenhouse effect {#serra}

The atmosphere of the Earth is almost transparent to the visible light of the Sun, which largely reaches the ground. The heated surface emits infrared radiation, and here the atmosphere behaves differently: water vapour, carbon dioxide, methane and clouds absorb much of the infrared and emit it again in all directions, downwards too. In this way the surface receives, besides sunlight, the infrared radiation of the atmosphere, and settles at a temperature higher than the equilibrium one.

The simplest model treats the atmosphere as a single layer, transparent to the light of the star, which absorbs a fraction $\varepsilon$ of the infrared emitted by the surface and radiates, at its own temperature, half upwards and half downwards. Writing the balance of the surface, of the layer and of the planet seen from space we obtain the temperature of the surface.

::: legge One-layer model
With an atmospheric layer that absorbs the fraction $\varepsilon$ of the infrared of the surface, the temperature of the surface is

$$T_s=T_\text{eq}\left(\frac{2}{2-\varepsilon}\right)^{1/4}.$$

For $\varepsilon=0$ it coincides with the equilibrium temperature; for $\varepsilon=1$ it is $2^{1/4}\approx1.19$ times higher.
:::

With $T_\text{eq}=255$ K, a layer that absorbed all the infrared would bring the surface to about $303$ K; to obtain the $288$ K observed we need $\varepsilon\approx0.77$ (figure 4). The model is rough, because the real atmosphere has a temperature that decreases with altitude and absorbs differently at different wavelengths, and yet it catches the essential point: the temperature of the surface depends on the ability of the atmosphere to retain infrared radiation, and can be much higher than the equilibrium temperature.

::: figura serra
{"w":740,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"fraction absorbed ε"],"y":[225,"surface temperature, K"],"sx":480,"sy":3.6,"xt":[[0,"0"],[0.2,"0.2"],[0.4,"0.4"],[0.6,"0.6"],[0.8,"0.8"],[1,"1"]],"yt":[[0,"250"],[10,"260"],[20,"270"],[30,"280"],[40,"290"],[50,"300"],[60,"310"]]},{"t":"line","p":[80,167.2,560,167.2],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[89.6,161.2],"s":"0 °C","c":"muted","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":480,"sy":3.6,"pts":[[0,4.5781448],[0.01,4.8973657],[0.02,5.218598],[0.03,5.5418648],[0.04,5.8671893],[0.05,6.1945952],[0.06,6.5241066],[0.07,6.855748],[0.08,7.1895444],[0.09,7.525521],[0.1,7.8637036],[0.11,8.2041185],[0.12,8.5467923],[0.13,8.8917521],[0.14,9.2390255],[0.15,9.5886406],[0.16,9.940626],[0.17,10.2950108],[0.18,10.6518245],[0.19,11.0110974],[0.2,11.37286],[0.21,11.7371436],[0.22,12.10398],[0.23,12.4734016],[0.24,12.8454414],[0.25,13.2201329],[0.26,13.5975104],[0.27,13.9776087],[0.28,14.3604634],[0.29,14.7461106],[0.3,15.1345873],[0.31,15.5259309],[0.32,15.9201798],[0.33,16.3173732],[0.34,16.7175507],[0.35,17.1207529],[0.36,17.5270214],[0.37,17.9363983],[0.38,18.3489267],[0.39,18.7646505],[0.4,19.1836146],[0.41,19.6058647],[0.42,20.0314475],[0.43,20.4604107],[0.44,20.8928028],[0.45,21.3286736],[0.46,21.7680737],[0.47,22.2110549],[0.48,22.6576701],[0.49,23.1079733],[0.5,23.5620197],[0.51,24.0198657],[0.52,24.4815689],[0.53,24.9471882],[0.54,25.4167837],[0.55,25.8904171],[0.56,26.3681512],[0.57,26.8500504],[0.58,27.3361805],[0.59,27.8266089],[0.6,28.3214045],[0.61,28.8206377],[0.62,29.3243808],[0.63,29.8327075],[0.64,30.3456935],[0.65,30.8634163],[0.66,31.3859552],[0.67,31.9133913],[0.68,32.445808],[0.69,32.9832906],[0.7,33.5259264],[0.71,34.0738052],[0.72,34.6270187],[0.73,35.1856613],[0.74,35.7498295],[0.75,36.3196226],[0.76,36.8951424],[0.77,37.4764932],[0.78,38.0637822],[0.79,38.6571196],[0.8,39.2566184],[0.81,39.8623948],[0.82,40.474568],[0.83,41.0932606],[0.84,41.7185989],[0.85,42.3507122],[0.86,42.989734],[0.87,43.6358012],[0.88,44.2890551],[0.89,44.9496408],[0.9,45.6177077],[0.91,46.2934097],[0.92,46.9769054],[0.93,47.668358],[0.94,48.3679359],[0.95,49.0758127],[0.96,49.792167],[0.97,50.5171836],[0.98,51.2510528],[0.99,51.993971],[1,52.7461411]],"c":"force2","w":2.6},{"t":"circle","p":[453.9,113.2,5],"c":"force"},{"t":"text","p":[443.9,105.2],"s":"present Earth","c":"force","size":11,"a":"end"}]}
---
Surface temperature in the one-layer model, as a function of the fraction $\varepsilon$ of infrared absorbed by the atmosphere, for an equilibrium temperature of $255$ K. The dashed line marks the freezing point of water; the point indicates the present Earth, with $\varepsilon\approx0.77$.
:::

In 2010 Gavin Schmidt and co-workers calculated with a climate model the contribution of the different absorbers to the greenhouse effect of the Earth: about half is due to water vapour, a quarter to clouds, a fifth to carbon dioxide and the rest to other gases. Water vapour, however, follows the temperature, because warm air contains more of it, and amplifies the variations produced by the other gases; carbon dioxide, which does not condense at the temperatures of the Earth, is the knob that regulates the system. Over times of millions of years its concentration is controlled by the **carbonate-silicate cycle**: rain dissolves silicate rocks faster when the climate is warm, removing carbon dioxide from the atmosphere, and more slowly when it is cold, letting the carbon dioxide emitted by volcanoes accumulate. This geological thermostat, proposed by James Walker, Paul Hays and James Kasting in 1981, is at the basis of the modern calculation of the habitable zone, and is discussed in the chapter [Atmospheres, greenhouse effect and climate](unit:biology-23).

## The limits of the habitable zone {#limiti}

A planet like the Earth, moved towards the Sun, warms up; the oceans evaporate more, and water vapour, a greenhouse gas, warms it further. Beyond a certain flux the vapour reaches the upper layers of the atmosphere, where ultraviolet radiation breaks it up; the hydrogen escapes into space and the oceans are lost over geological times. This is the **moist greenhouse**. At even larger fluxes the atmosphere, saturated with vapour, no longer manages to radiate all the energy it receives, and the surface heats up until the oceans evaporate completely: this is the **runaway greenhouse**, which probably deprived Venus of its water. These two processes fix the **inner edge** of the habitable zone.

If the planet is moved away from the Sun, the carbonate-silicate cycle lets carbon dioxide accumulate, and the greenhouse effect grows. The compensation has a limit, however. A very dense atmosphere of carbon dioxide scatters a growing part of the starlight back to space, as the sky scatters blue, and at very low temperatures carbon dioxide condenses into clouds and ice. Beyond a certain point adding gas cools instead of warming: this is the **maximum greenhouse**, which fixes the **outer edge**.

In 1993 Kasting, Whitmire and Reynolds calculated with a one-dimensional climate model, without clouds, the inner edge of the habitable zone of the present Sun at $0.95$ AU and the outer edge, depending on the criterion, between $1.37$ AU, where carbon dioxide clouds begin to form, and $1.67$ AU, at the maximum greenhouse. In 2013 Ravi Kopparapu and co-workers, with more recent spectroscopic data for water vapour and carbon dioxide, moved it to between $0.99$ and $1.70$ AU: the Earth would be very close to the inner edge. There are also **optimistic** limits, obtained from the history of the neighbouring planets. Venus has had no liquid water for at least a billion years, when it received from the Sun, which was fainter, a flux equal to about $1.78$ times the present flux of the Earth, that is, the flux received today at $0.75$ AU. Mars had liquid water about $3.8$ billion years ago, with a flux equal to about $0.32$ times that of the Earth, which is received today at $1.77$ AU.

::: esempio The habitable zone of a more luminous star
For a star of two solar luminosities, with the effective fluxes $1.1$ and $0.36$ for the two edges, the habitable zone goes from $\sqrt{2/1.1}\approx1.35$ AU to $\sqrt{2/0.36}\approx2.36$ AU. It is about $1.01$ AU wide, against $0.71$ AU for the Sun with the same fluxes: the ratio of the widths is $\sqrt2\approx1.41$.
:::

The limits depend on the assumptions of the models, and the greatest uncertainties come from the clouds, which reflect the light of the star and retain infrared radiation. In 2013 Jun Yang, Nicolas Cowan and Dorian Abbot showed with three-dimensional models that a planet in synchronous rotation, with one face always turned towards the star, forms a thick layer of clouds above the point where the star is at the zenith; the clouds reflect a great deal of light and move the inner edge a long way inwards. The mass of the planet counts too: a larger planet retains its atmosphere better and has a gravity that changes the transport of vapour.

::: nota The effective flux
The limits of the habitable zone are expressed by the **effective flux** $S_\text{eff}$, the stellar flux in units of that of the Earth at which the climate model reaches the limiting condition. For the Sun the values of Kopparapu and co-workers are about $1.01$ for the moist greenhouse and $0.34$ for the maximum greenhouse; the distances are obtained from $d=\sqrt{L/S_\text{eff}}$. For cooler stars the values change, because their light, which is redder, is absorbed better by water vapour and scattered less by the atmosphere.
:::

## Different stars, different zones {#stelle}

The stars of the main sequence burn hydrogen in their core, and their luminosity grows rapidly with their mass: for stars similar to the Sun, approximately as the fourth power. A star of two solar masses is more than ten times more luminous than the Sun, a red dwarf of a tenth of a solar mass about a thousand times less. The habitable zone follows the square root of the luminosity: around an A-type star such as Sirius, twenty-five times more luminous than the Sun, it is around $5$ AU; around the smallest red dwarfs at a few hundredths of an astronomical unit, much closer than the distance of Mercury from the Sun (figure 5).

::: figura stelle
{"w":840,"h":285,"items":[{"t":"poly","pts":[[90,250.2],[94.7,248.5],[99.5,246.7],[104.2,245],[109,243.2],[113.8,241.5],[118.5,239.7],[123.2,238],[128,236.2],[132.8,234.5],[137.5,232.7],[142.2,231],[147,229.2],[151.8,227.5],[156.5,225.7],[161.2,224],[166,222.2],[170.8,220.5],[175.5,218.7],[180.2,217],[185,215.2],[189.8,213.5],[194.5,211.7],[199.3,210],[204,208.2],[208.8,206.5],[213.5,204.7],[218.2,203],[223,201.2],[227.8,199.5],[232.5,197.7],[237.2,196],[242,194.2],[246.8,192.5],[251.5,190.7],[256.2,189],[261,187.2],[265.8,185.5],[270.5,183.7],[275.2,182],[280,180.2],[284.8,178.5],[289.5,176.7],[294.2,175],[299,173.2],[303.8,171.5],[308.5,169.7],[313.2,168],[318,166.2],[322.8,164.5],[327.5,162.7],[332.2,161],[337,159.2],[341.8,157.5],[346.5,155.7],[351.2,154],[356,152.2],[360.8,150.5],[365.5,148.7],[370.2,147],[375,145.2],[379.8,143.5],[384.5,141.7],[389.3,140],[394,138.2],[398.8,136.5],[403.5,134.7],[408.2,133],[413,131.2],[417.8,129.5],[422.5,127.7],[427.2,126],[432,124.2],[436.8,122.5],[441.5,120.7],[446.2,119],[451,117.2],[455.8,115.5],[460.5,113.7],[465.2,112],[470,110.2],[474.8,108.5],[479.5,106.7],[484.3,105],[489,103.2],[493.8,101.5],[498.5,99.7],[503.3,98],[508,96.2],[512.8,94.5],[517.5,92.7],[522.2,91],[527,89.2],[531.8,87.5],[536.5,85.7],[541.2,84],[546,82.2],[550.8,80.5],[555.5,78.7],[560.2,77],[565,75.2],[569.8,73.5],[574.5,71.7],[579.2,70],[584,68.2],[588.8,66.5],[593.5,64.7],[598.2,63],[603,61.2],[607.8,59.5],[612.5,57.7],[612.5,41.3],[607.8,43],[603,44.8],[598.2,46.5],[593.5,48.3],[588.8,50],[584,51.8],[579.2,53.5],[574.5,55.3],[569.8,57],[565,58.8],[560.2,60.5],[555.5,62.3],[550.8,64],[546,65.8],[541.2,67.5],[536.5,69.3],[531.8,71],[527,72.8],[522.2,74.5],[517.5,76.3],[512.8,78],[508,79.8],[503.3,81.5],[498.5,83.3],[493.8,85],[489,86.8],[484.3,88.5],[479.5,90.3],[474.8,92],[470,93.8],[465.2,95.5],[460.5,97.3],[455.8,99],[451,100.8],[446.2,102.5],[441.5,104.3],[436.8,106],[432,107.8],[427.2,109.5],[422.5,111.3],[417.8,113],[413,114.8],[408.2,116.5],[403.5,118.3],[398.8,120],[394,121.8],[389.3,123.5],[384.5,125.3],[379.8,127],[375,128.8],[370.2,130.5],[365.5,132.3],[360.8,134],[356,135.8],[351.2,137.5],[346.5,139.3],[341.8,141],[337,142.8],[332.2,144.5],[327.5,146.3],[322.8,148],[318,149.8],[313.2,151.5],[308.5,153.3],[303.8,155],[299,156.8],[294.2,158.5],[289.5,160.3],[284.8,162],[280,163.8],[275.2,165.5],[270.5,167.3],[265.8,169],[261,170.8],[256.2,172.5],[251.5,174.3],[246.8,176],[242,177.8],[237.2,179.5],[232.5,181.3],[227.8,183],[223,184.8],[218.2,186.5],[213.5,188.3],[208.8,190],[204,191.8],[199.3,193.5],[194.5,195.3],[189.8,197],[185,198.8],[180.2,200.5],[175.5,202.3],[170.8,204],[166,205.8],[161.2,207.5],[156.5,209.3],[151.8,211],[147,212.8],[142.2,214.5],[137.5,216.3],[132.8,218],[128,219.8],[123.2,221.5],[118.5,223.3],[113.8,225],[109,226.8],[104.2,228.5],[99.5,230.3],[94.7,232],[90,233.8]],"c":"muted","w":1,"close":true,"fill":true},{"t":"axes","o":[90,250],"x":[720,"luminosity, in solar luminosities"],"y":[215,"distance, AU"],"sx":95,"sy":70,"xt":[[0,"0.0001"],[1,"0.001"],[2,"0.01"],[3,"0.1"],[4,"1"],[5,"10"]],"yt":[[0,"0.01"],[1,"0.1"],[2,"1"],[3,"10"]]},{"t":"line","p":[90,138.9,612.5,138.9],"c":"muted","w":1,"dash":true},{"t":"text","p":[612.5,132.9],"s":"orbit of Mercury","c":"muted","size":10,"a":"end"},{"t":"circle","p":[470,110,5],"c":"force"},{"t":"text","p":[478,102],"s":"Earth","c":"force","size":11,"a":"start"},{"t":"circle","p":[203.1,202,5],"c":"force"},{"t":"text","p":[211.1,194],"s":"Proxima b","c":"force","size":11,"a":"start"},{"t":"circle","p":[160.6,217.4,5],"c":"force"},{"t":"text","p":[168.6,231.4],"s":"TRAPPIST-1e","c":"force","size":11,"a":"start"},{"t":"text","p":[356,127.4],"s":"habitable zone","c":"ax","size":11,"a":"end"}]}
---
Distance of the habitable zone as a function of the luminosity of the star, on a logarithmic scale, calculated with the effective fluxes of the Sun, $1.01$ and $0.34$. The Earth, Proxima Centauri b and TRAPPIST-1e are indicated. For cool stars the real limits are slightly different, because the effective fluxes depend on the colour of the light.
:::

Luminous stars live for a short time. The fuel of a star is proportional to its mass and its consumption to its luminosity, and the time spent on the main sequence is approximately ten billion years multiplied by $(M/M_\odot)/(L/L_\odot)$. A star of two solar masses and twenty-five solar luminosities lives less than a billion years, perhaps too little for life, if it forms, to change the atmosphere of its planet recognisably. Red dwarfs, instead, live from hundreds to thousands of billions of years, and are the most common stars in the Galaxy.

Two neighbouring planets show how different the habitable zone of a red dwarf is. Proxima Centauri, the star closest to the Sun, has a luminosity of about $0.0016$ times that of the Sun; the planet Proxima b, discovered in 2016 by Guillem Anglada-Escudé and co-workers, orbits at $0.0485$ AU in little more than eleven days and receives about $65\%$ of the Earth’s flux. TRAPPIST-1, an ultracool dwarf with a luminosity of about $0.00055$ times that of the Sun, has seven planets of the size of the Earth, all closer to the star than Mercury is to the Sun; the fourth, TRAPPIST-1e, at $0.0293$ AU, also receives about $65\%$ of the Earth’s flux. Planets so close to their star probably rotate synchronously, with one hemisphere always lit, and receive the flares of an active star, as is discussed in the chapter [Habitability around red dwarfs](unit:biology-24).

## A zone that moves in time {#tempo}

Stars change luminosity during their life. In the core of the Sun hydrogen turns into helium, the number of particles decreases, the core contracts and heats up, and the nuclear reactions speed up: the Sun slowly becomes more luminous. An approximate formula, obtained in 1981 by Douglas Gough from models of the solar interior, gives the luminosity at the age $t$:

$$L(t)=\frac{L_\odot}{1+\frac25\left(1-t/t_\odot\right)},$$

where $t_\odot\approx4.57$ billion years is the present age. At its birth the Sun had about $71\%$ of its present luminosity; four billion years ago about $74\%$; in a billion years it will have about $110\%$ of it.

The habitable zone therefore moves outwards (figure 6). A planet stays habitable for a long time only if it is in the **continuously habitable zone**, the band that stays habitable for a given interval. For $4.6$ billion years, Kasting and co-workers estimated it in 1993 between $0.95$ and $1.15$ AU: a narrow band, which contains the Earth. With an effective flux of $1.1$ for the inner edge, corresponding to the $0.95$ AU obtained in 2013 by Jérémy Leconte and co-workers with a three-dimensional model, the Sun will take the Earth out of the habitable zone in about a billion years; Ken Caldeira and Kasting estimated in 1992 a remaining life of the biosphere between $0.9$ and $1.5$ billion years.

::: figura tempo
{"w":800,"h":285,"items":[{"t":"poly","pts":[[70,216.5],[74,216.3],[78,216.1],[82,215.9],[86,215.8],[90,215.6],[94,215.4],[98,215.2],[102,215],[106,214.8],[110,214.6],[114,214.4],[118,214.2],[122,214],[126,213.8],[130,213.6],[134,213.4],[138,213.2],[142,213],[146,212.8],[150,212.6],[154,212.4],[158,212.2],[162,212],[166,211.8],[170,211.6],[174,211.4],[178,211.2],[182,211],[186,210.8],[190,210.6],[194,210.4],[198,210.1],[202,209.9],[206,209.7],[210,209.5],[214,209.3],[218,209.1],[222,208.8],[226,208.6],[230,208.4],[234,208.2],[238,207.9],[242,207.7],[246,207.5],[250,207.2],[254,207],[258,206.8],[262,206.5],[266,206.3],[270,206.1],[274,205.8],[278,205.6],[282,205.4],[286,205.1],[290,204.9],[294,204.6],[298,204.4],[302,204.1],[306,203.9],[310,203.6],[314,203.4],[318,203.1],[322,202.9],[326,202.6],[330,202.4],[334,202.1],[338,201.8],[342,201.6],[346,201.3],[350,201.1],[354,200.8],[358,200.5],[362,200.3],[366,200],[370,199.7],[374,199.4],[378,199.2],[382,198.9],[386,198.6],[390,198.3],[394,198],[398,197.7],[402,197.5],[406,197.2],[410,196.9],[414,196.6],[418,196.3],[422,196],[426,195.7],[430,195.4],[434,195.1],[438,194.8],[442,194.5],[446,194.2],[450,193.9],[454,193.5],[458,193.2],[462,192.9],[466,192.6],[470,192.3],[474,192],[478,191.6],[482,191.3],[486,191],[490,190.6],[494,190.3],[498,190],[502,189.6],[506,189.3],[510,188.9],[514,188.6],[518,188.2],[522,187.9],[526,187.5],[530,187.2],[534,186.8],[538,186.5],[542,186.1],[546,185.7],[550,185.4],[550,78.8],[546,79.4],[542,80.1],[538,80.7],[534,81.3],[530,81.9],[526,82.5],[522,83.2],[518,83.8],[514,84.4],[510,85],[506,85.5],[502,86.1],[498,86.7],[494,87.3],[490,87.9],[486,88.4],[482,89],[478,89.6],[474,90.1],[470,90.7],[466,91.2],[462,91.8],[458,92.3],[454,92.9],[450,93.4],[446,93.9],[442,94.5],[438,95],[434,95.5],[430,96],[426,96.5],[422,97.1],[418,97.6],[414,98.1],[410,98.6],[406,99.1],[402,99.6],[398,100.1],[394,100.6],[390,101],[386,101.5],[382,102],[378,102.5],[374,103],[370,103.4],[366,103.9],[362,104.4],[358,104.8],[354,105.3],[350,105.8],[346,106.2],[342,106.7],[338,107.1],[334,107.6],[330,108],[326,108.4],[322,108.9],[318,109.3],[314,109.8],[310,110.2],[306,110.6],[302,111],[298,111.5],[294,111.9],[290,112.3],[286,112.7],[282,113.1],[278,113.6],[274,114],[270,114.4],[266,114.8],[262,115.2],[258,115.6],[254,116],[250,116.4],[246,116.8],[242,117.2],[238,117.6],[234,117.9],[230,118.3],[226,118.7],[222,119.1],[218,119.5],[214,119.9],[210,120.2],[206,120.6],[202,121],[198,121.3],[194,121.7],[190,122.1],[186,122.4],[182,122.8],[178,123.2],[174,123.5],[170,123.9],[166,124.2],[162,124.6],[158,124.9],[154,125.3],[150,125.6],[146,126],[142,126.3],[138,126.7],[134,127],[130,127.4],[126,127.7],[122,128],[118,128.4],[114,128.7],[110,129],[106,129.4],[102,129.7],[98,130],[94,130.3],[90,130.7],[86,131],[82,131.3],[78,131.6],[74,131.9],[70,132.3]],"c":"muted","w":1,"close":true,"fill":true},{"t":"axes","o":[70,250],"x":[700,"age of the Sun, billions of years"],"y":[215,"distance, AU"],"sx":80,"sy":140,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]],"yt":[[0,"0.6"],[0.4,"1.0"],[0.8,"1.4"],[1.2,"1.8"]]},{"t":"line","p":[70,232.8,550,232.8],"c":"force","w":1.6},{"t":"text","p":[558,236.8],"s":"Venus","c":"force","size":11,"a":"start"},{"t":"line","p":[70,194,550,194],"c":"force","w":1.6},{"t":"text","p":[558,198],"s":"Earth","c":"force","size":11,"a":"start"},{"t":"line","p":[70,120.6,550,120.6],"c":"force","w":1.6},{"t":"text","p":[558,124.6],"s":"Mars","c":"force","size":11,"a":"start"},{"t":"line","p":[435.6,250,435.6,54],"c":"ax","w":1,"dash":true},{"t":"text","p":[435.6,50],"s":"today","c":"ax","size":10},{"t":"text","p":[150,166],"s":"habitable zone","c":"ax","size":11}]}
---
Edges of the habitable zone of the Sun in time, calculated with Gough’s luminosity and with the conservative effective fluxes $1.01$ and $0.34$, and orbits of Venus, of the Earth and of Mars. The habitable zone moves away from the Sun; the Earth is close to the inner edge and, with these conservative limits, will cross it in about a hundred and fifty million years.
:::

The same calculation, carried out backwards, poses a problem. Four billion years ago the Earth, with its present albedo and atmosphere, would have had an equilibrium temperature of about $236$ K and frozen oceans; sedimentary rocks and zircons show instead liquid water already then. This is the **faint young Sun paradox**, formulated in 1972 by Carl Sagan and George Mullen. The most accepted solution is a stronger greenhouse effect, with much more carbon dioxide and perhaps methane produced by the first microorganisms, as is discussed in the chapter [Atmospheres, greenhouse effect and climate](unit:biology-23). Mars, which had lakes and rivers more than three and a half billion years ago while receiving less than a third of the present flux of the Earth, poses the same problem in a sharper form: it is the subject of the chapter [Mars: water and past habitability](unit:biology-26).

Red dwarfs change too. Before settling on the main sequence they contract for hundreds of millions of years and are much more luminous; a planet that is in their habitable zone today may have gone through a phase of runaway greenhouse in its youth and lost much of its water.

## Beyond the habitable zone {#oltre}

The classical habitable zone concerns liquid water at the **surface**, warmed by the light of the star. The Solar System shows that liquid water can exist elsewhere too. Europa, a moon of Jupiter, and Enceladus, a moon of Saturn, are well beyond the outer edge, with surfaces more than a hundred degrees below zero, and yet they hide oceans under their crust of ice. The heat that keeps them liquid comes from **tides**: the slightly eccentric orbits make the attraction of the planet vary, and the moons are deformed and heated by internal friction. These oceans, in contact with the rocky sea floor, are among the most promising places in which to look for life, as the chapters [Europa and the oceans under the ice](unit:biology-28) and [Enceladus and its plumes](unit:biology-29) show.

Other mechanisms widen the zone. In 2011 Raymond Pierrehumbert and Eric Gaidos calculated that a planet with a dense atmosphere of hydrogen, a gas that produces a strong greenhouse effect when its molecules collide, could keep liquid water at its surface up to about ten astronomical units from a star like the Sun. As early as 1999 David Stevenson had observed that a planet expelled from its system, with a thick hydrogen atmosphere, might keep liquid water thanks to its internal heat alone.

Conversely, being in the habitable zone is not enough. A planet that is too small loses its atmosphere, like Mars, and with it the ability to retain heat; a planet without initial water will have none; a planet without a geological cycle that recycles carbon dioxide can slip into a total glaciation or into an excessive greenhouse. The habitable zone selects the candidates to be observed: it is a favourable and insufficient condition, and checking is the task of the observations of atmospheres, discussed in the chapter [Atmospheres of exoplanets and JWST](unit:biology-32).

## The galactic habitable zone {#galattica}

In 2001 Guillermo Gonzalez, Donald Brownlee and Peter Ward extended the idea of habitable zone to the Galaxy. To form rocky planets elements heavier than helium are needed, which successive generations of stars have produced and dispersed into the interstellar gas; their abundance, called **metallicity**, is higher towards the centre of the Galaxy and lower in the outer regions. In the central regions, however, the stars are crowded and supernova explosions frequent, and the radiation of a nearby supernova might destroy the ozone layer of a planet.

In 2004 Charles Lineweaver, Yeshe Fenner and Brad Gibson built a model of the chemical evolution of the Milky Way and identified a ring-shaped **galactic habitable zone**, between $7$ and $9$ kiloparsecs from the centre, which widens in time and is made up of stars formed between $8$ and $4$ billion years ago; according to their model three quarters of the stars of this ring are older than the Sun. The Sun is about $8.2$ kiloparsecs from the centre, inside the ring.

The concept is much more uncertain than the habitable zone of a star. The relation between metallicity and the formation of rocky planets is weak: giant planets are much more frequent around metal-rich stars, while small planets are found around stars of very different metallicity. The effect of supernovae is debated too, because the microbial life of the oceans and of the subsurface would withstand the temporary loss of the ozone layer. In 2008 Nikos Prantzos concluded that, in the present state of knowledge, almost the whole disc of the Galaxy might be suitable for life.

::: approfondimento What is measured and what is estimated
In the habitable zone of a star quantities of different quality are combined. The luminosity of a nearby star and the distance of a planet are measured with an accuracy of a few per cent. The effective fluxes of the edges come from climate models, with uncertainties of tens of per cent due above all to clouds. The presence of water, of a suitable atmosphere and of a geological cycle are, for exoplanets, still hypotheses. A good rule is always to declare which limits are being used: conservative, optimistic or derived from three-dimensional models.
:::

## An experiment: albedo and distance {#esperienza}

Two quantities decide the equilibrium temperature of a planet: the flux it receives, which depends on the distance from the star, and the fraction it absorbs, which depends on the albedo. A lamp and two cans allow us to see both effects.

::: metodo Two cans under the lamp
**Materials.** Two identical metal cans, for example two empty drinks cans, black paper and white paper, adhesive tape, two kitchen or aquarium thermometers, a desk lamp with an incandescent or halogen bulb, a tape measure, a clock.

**Procedure.** Wrap one can in the black paper and the other in the white paper, fill them with the same amount of water at room temperature and insert a thermometer into each. Place the two cans side by side $30$ cm from the lamp, at the same height, and read the temperature every two minutes for half an hour. Repeat the experiment with fresh water and the cans at $60$ cm. The lamp gets hot: handle it only when it is switched off and cold, and watch over it as long as it stays on.

**Analysis.** Draw the temperature as a function of time for the four cases. Which can heats up more, and by how much? By how much is the rise in temperature reduced when the distance is doubled, and how does it compare with the factor of four predicted by the inverse-square law? Why does the temperature stop rising after a while? Connect the answer with the balance of the energy absorbed and emitted.
:::

The final temperature differs from a true radiative equilibrium temperature, because the cans also lose heat to the air by conduction and convection. The trends are nonetheless the same as for planets: the dark can, with a low albedo, heats up more, and the effect of the distance is strong, even though the measured rise in temperature does not follow the factor of four exactly, because the lamp is not a point source and the losses grow with temperature.

## Common mistakes {#errori}

::: errore Believing that there is life in the habitable zone
The habitable zone indicates where liquid water is possible at the surface of a rocky planet with a suitable atmosphere. The presence of water, of an atmosphere and of life has to be checked by observations; Venus and Mars, at the edges of the habitable zone of the Sun, are inhospitable today.
:::

::: errore Confusing equilibrium temperature and surface temperature
The equilibrium temperature of the Earth is about $255$ K, that of the surface $288$ K. The atmosphere can raise the temperature of the surface by tens or, as on Venus, by hundreds of degrees.
:::

::: errore Defining the habitable zone as an equilibrium temperature between 273 and 373 K
With this criterion the Earth, which has an equilibrium temperature of $255$ K, would be outside the habitable zone. The true edges are obtained from climate models that include the greenhouse effect and its variation with the flux.
:::

::: errore Thinking that the habitable zone is fixed
The luminosity of stars grows during the main sequence, and the habitable zone moves outwards. The Sun was about $30\%$ less luminous at its birth, and the Earth stayed habitable thanks to a stronger greenhouse effect.
:::

::: errore Believing that outside the habitable zone there is no liquid water
Tidal heat and internal heat maintain oceans under the ice of Europa and Enceladus, far beyond the outer edge. The classical habitable zone concerns only water at the surface.
:::

## Summary {#sintesi}

::: sintesi In short
- The flux of a star decreases with the inverse square of the distance; in Earth units $S/S_\oplus=L/d^2$, with $L$ in solar luminosities and $d$ in astronomical units.
- The equilibrium temperature of a planet is $T_\text{eq}=[(1-A)S/(4\sigma)]^{1/4}$; for the Earth about $255$ K, against $288$ K at the surface.
- The greenhouse effect, due above all to water vapour, clouds and carbon dioxide, raises the temperature of the surface; the carbonate-silicate cycle regulates carbon dioxide over geological times.
- The inner edge of the habitable zone is fixed by the moist greenhouse and by the runaway greenhouse, the outer one by the maximum greenhouse; for the Sun the conservative limits are about $0.99$ and $1.70$ AU, the optimistic ones $0.75$ and $1.77$ AU.
- The distance of the habitable zone grows with the square root of the luminosity: for red dwarfs it is a few hundredths of an astronomical unit.
- Stars become more luminous with age, and the habitable zone moves outwards; the faint young Sun paradox is resolved by a stronger greenhouse effect.
- Liquid water can also exist outside the habitable zone, under the ice of moons heated by tides.
- The galactic habitable zone, a ring between $7$ and $9$ kiloparsecs from the centre according to a 2004 model, is a much more uncertain concept.
:::

## Glossary {#glossario}

- **Bond albedo**: fraction of the incident radiation, at all wavelengths, reflected by a planet.
- **Carbonate-silicate cycle**: set of geological processes that regulate the carbon dioxide of the atmosphere, with faster weathering of the rocks in warm climates.
- **Greenhouse effect**: warming of the surface due to the gases and clouds that absorb infrared radiation and emit it again.
- **Flux**: power of the radiation that crosses a square metre perpendicular to the direction of propagation.
- **Effective flux**: stellar flux, in units of that of the Earth, that corresponds to an edge of the habitable zone.
- **Luminosity**: total power emitted by a star.
- **Metallicity**: abundance of the elements heavier than helium in a star or in the interstellar gas.
- **Runaway greenhouse**: condition in which the atmosphere saturated with vapour does not manage to radiate the energy received, and the oceans evaporate completely.
- **Moist greenhouse**: condition in which vapour reaches the upper atmosphere, where it is split, and the hydrogen escapes into space.
- **Equilibrium temperature**: temperature at which a planet would radiate as a black body all the energy it absorbs.
- **Habitable zone**: band of distances from a star in which a rocky planet with a suitable atmosphere can keep liquid water at its surface.
- **Continuously habitable zone**: band that stays in the habitable zone for a given interval of time.

## Exercises {#esercizi}

::: esercizio The flux on Mars [base]
Mars orbits $1.524$ AU from the Sun. What flux does it receive, in Earth units and in watts per square metre, with $S_\oplus=1361$ W/m$^2$?
>>> soluzione
$S/S_\oplus=1/1.524^2\approx0.43$, that is, about $1361\cdot0.43\approx586$ W/m$^2$.
:::

::: esercizio A red dwarf [base]
At what distance does a star with a luminosity $0.0017$ times that of the Sun supply a planet with the same flux that the Earth receives from the Sun?
>>> soluzione
$d=\sqrt{0.0017}\approx0.041$ AU, about ten times closer than the distance of Mercury from the Sun.
:::

::: esercizio The equilibrium temperature of the Earth [base]
Calculate the equilibrium temperature of the Earth with $A=0.30$, $S=1361$ W/m$^2$ and $\sigma=5.67\cdot10^{-8}$ W m$^{-2}$ K$^{-4}$, and compare it with the average temperature of the surface, $288$ K.
>>> soluzione
We calculate

$$\begin{aligned}\frac{(1-A)S}{4\sigma}&=\frac{0.70\cdot1361}{2.27\cdot10^{-7}}\ \mathrm{K^4}\\&\approx4.2\cdot10^9\ \mathrm{K^4},\end{aligned}$$

and the fourth root is about $255$ K, that is, $-18$ °C. The greenhouse effect raises the temperature of the surface by about $33$ K.
:::

::: esercizio Multiplying by four and by nine [base]
At what distance does a star of $4$ solar luminosities, and one of $9$, supply the Earth’s flux?
>>> soluzione
$d=\sqrt4=2$ AU and $d=\sqrt9=3$ AU. The distance grows with the square root of the luminosity.
:::

::: esercizio The paradox of Venus [base]
Venus receives about $2601$ W/m$^2$ and has an albedo of $0.77$. Calculate its equilibrium temperature, and the one it would have with the Earth’s albedo of $0.30$.
>>> soluzione
With $A=0.77$ we obtain about $227$ K, less than the Earth; with $A=0.30$ about $299$ K. The clouds of Venus reflect so much light that they compensate for its closeness to the Sun. The surface, at $737$ K, is instead scorching because of the enormous greenhouse effect.
:::

::: esercizio Proxima b [base]
Proxima Centauri has a luminosity $0.00155$ times that of the Sun, and the planet Proxima b orbits at $0.0485$ AU. What flux does it receive, in Earth units?
>>> soluzione
$S/S_\oplus=0.00155/0.0485^2\approx0.66$: about two thirds of the Earth’s flux, inside the habitable zone of the star.
:::

::: esercizio A more luminous star [medio]
Calculate the edges of the habitable zone of a star of two solar luminosities with the effective fluxes $1.1$ and $0.36$, and compare its width with that of the Sun calculated with the same fluxes.
>>> soluzione
The edges are $\sqrt{2/1.1}\approx1.35$ AU and $\sqrt{2/0.36}\approx2.36$ AU, for a width of about $1.01$ AU. For the Sun $\sqrt{1/1.1}\approx0.95$ and $\sqrt{1/0.36}\approx1.67$ AU, width $0.71$ AU. The ratio is $\sqrt2\approx1.41$, because all distances grow with the square root of the luminosity.
:::

::: esercizio The one-layer model [medio]
With $T_\text{eq}=255$ K, what fraction $\varepsilon$ of infrared must the atmospheric layer absorb for the surface to be at $288$ K? What would the temperature be with $\varepsilon=1$?
>>> soluzione
From $(T_s/T_\text{eq})^4=2/(2-\varepsilon)$ we have $(288/255)^4\approx1.63$, and $\varepsilon=2-2/1.63\approx0.77$. With $\varepsilon=1$ the temperature is $255\cdot2^{1/4}\approx303$ K.
:::

::: esercizio TRAPPIST-1e [medio]
TRAPPIST-1 has a luminosity $0.000553$ times that of the Sun and TRAPPIST-1e orbits at $0.02925$ AU. Calculate the flux received and the equilibrium temperature with albedo $0.30$.
>>> soluzione
$S/S_\oplus=0.000553/0.02925^2\approx0.65$. The equilibrium temperature is that of the Earth multiplied by $0.65^{1/4}\approx0.90$, that is, about $228$ K, similar to that of Mars.
:::

::: esercizio The young Sun [medio]
Four billion years ago the Sun had about $74\%$ of its present luminosity. Calculate the equilibrium temperature of the Earth with $A=0.30$ and the value of $\varepsilon$ necessary, in the one-layer model, to bring the surface to $273$ K. What happens if we ask for $288$ K?
>>> soluzione
With the present equilibrium temperature, $254.6$ K before rounding, we have $T_\text{eq}=254.6\cdot0.74^{1/4}\approx236$ K. For $273$ K we need $(273/236)^4\approx1.79=2/(2-\varepsilon)$, that is, $\varepsilon\approx0.88$. For $288$ K we would need $(288/236)^4\approx2.21$, that is, $\varepsilon\approx1.10$, which is impossible: a layer cannot absorb more than all the infrared. The one-layer model is not enough, and a thick atmosphere is needed in which infrared is absorbed and emitted again many times, with more carbon dioxide and methane than today.
:::

::: esercizio A ring in the Galaxy [medio]
Considering the disc of the Galaxy as a circle of $15$ kiloparsecs in radius, what fraction of its area does the ring between $7$ and $9$ kiloparsecs occupy? Why is the fraction of the stars different?
>>> soluzione
The area of the ring is $\pi(9^2-7^2)\approx100$ kpc$^2$, that of the disc $\pi\cdot15^2\approx707$ kpc$^2$: about $14\%$. The density of stars grows towards the centre, so the fraction of the stars in the ring is different from that of the area.
:::

::: esercizio How long a star lives [medio]
The time spent on the main sequence is about $10$ billion years times $M/L$, with mass and luminosity in solar units. Estimate it for a star of $2$ solar masses and $25$ solar luminosities, and for a red dwarf of $0.1$ solar masses and $0.001$ solar luminosities.
>>> soluzione
For the first $10\cdot2/25=0.8$ billion years; for the red dwarf $10\cdot0.1/0.001=1000$ billion years, much more than the present age of the universe. Luminous stars offer little time to the evolution of life; red dwarfs, on the contrary, offer a great deal.
:::

::: esercizio Temperature and distance [avanzato]
Show that, for the same albedo, the equilibrium temperature is proportional to $d^{-1/2}$. Use the result to estimate the equilibrium temperature of Mars from that of the Earth, $255$ K, with the same albedo, and compare it with the NASA value, $210$ K, obtained with the Martian albedo of $0.25$.
>>> soluzione
Since $S\propto d^{-2}$ and $T_\text{eq}\propto S^{1/4}$, we have $T_\text{eq}\propto d^{-1/2}$. For Mars $255/\sqrt{1.524}\approx206$ K. With the albedo of Mars, lower than that of the Earth, the temperature rises slightly, to about $210$ K.
:::

::: esercizio A naive habitable zone [avanzato]
Suppose we define the habitable zone as the band in which the equilibrium temperature, with $A=0.31$, is between $273$ and $373$ K. Calculate the two edges for the Sun knowing that at $1$ AU the equilibrium temperature is $254$ K, and discuss the result.
>>> soluzione
From $T_\text{eq}\propto d^{-1/2}$ we have $d=(254/T)^2$ AU: $(254/273)^2\approx0.87$ AU and $(254/373)^2\approx0.46$ AU. With this definition the Earth, at $1$ AU, would be too cold to have liquid water, against the evidence. The equilibrium temperature ignores the greenhouse effect, and the correct edges are obtained with climate models.
:::

::: esercizio When the Earth will leave [avanzato]
With Gough’s formula, $L(t)=L_\odot/[1+0.4\,(1-t/t_\odot)]$ and $t_\odot=4.57$ billion years, calculate when the flux on the Earth will reach $1.1$ times its present value.
>>> soluzione
We require $1+0.4\,(1-t/t_\odot)=1/1.1\approx0.909$, from which $1-t/t_\odot\approx-0.227$ and $t\approx1.227\cdot4.57\approx5.61$ billion years. About $1.04$ billion years are left, in agreement with the estimates of the remaining life of the biosphere.
:::

::: esercizio A planet at ten astronomical units [avanzato]
A planet with albedo $0.30$ orbits $10$ AU from a star like the Sun. Calculate the equilibrium temperature and the value of $(273/T_\text{eq})^4$. What does the result say about the atmosphere necessary to have liquid water?
>>> soluzione
The flux is a hundredth of that of the Earth, and $T_\text{eq}=255/\sqrt{10}\approx81$ K. We have $(273/81)^4\approx130$, while the one-layer model reaches at most $2$. A very thick atmosphere, very opaque to infrared, would be needed, like those of dense hydrogen studied by Pierrehumbert and Gaidos, able to warm the surface by almost two hundred degrees.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §7.1 (structure of a star-planet system) and §7.6-7.7 (radiative heating and the habitable zone). Shaw defines the habitable zone by an equilibrium temperature between $273$ and $373$ K and, in example 7.2, omits a factor of four in the energy balance, obtaining $1.72$ and $0.92$ AU instead of about $0.87$ and $0.46$ AU; he also states that the luminosity of the Sun is decreasing, while it is increasing. The limits used in this chapter come from the climate models cited below, and the planetary quantities from the NASA fact sheets.

1. H. Strughold, *The Green and Red Planet*, University of New Mexico Press (1953); S.-S. Huang, *American Scientist* 47, 397 (1959): the first ideas of habitable zone.
2. J. F. Kasting, D. P. Whitmire, R. T. Reynolds, *Icarus* 101, 108 (1993): the habitable zone and the continuously habitable zone.
3. R. K. Kopparapu and co-workers, *The Astrophysical Journal* 765, 131 (2013): the updated limits of the habitable zone.
4. G. Kopp, J. L. Lean, *Geophysical Research Letters* 38, L01706 (2011): the total solar flux.
5. D. R. Williams, *Planetary Fact Sheets*, NASA Space Science Data Coordinated Archive: albedo, equilibrium temperatures and average temperatures of Venus, of the Earth and of Mars.
6. G. A. Schmidt and co-workers, *Journal of Geophysical Research* 115, D20106 (2010): the contributions to the greenhouse effect of the Earth.
7. J. C. G. Walker, P. B. Hays, J. F. Kasting, *Journal of Geophysical Research* 86, 9776 (1981): the carbonate-silicate thermostat.
8. J. Yang, N. B. Cowan, D. S. Abbot, *The Astrophysical Journal Letters* 771, L45 (2013); J. Leconte and co-workers, *Nature* 504, 268 (2013): clouds and the inner edge in three-dimensional models.
9. G. Anglada-Escudé and co-workers, *Nature* 536, 437 (2016): Proxima b; E. Agol and co-workers, *The Planetary Science Journal* 2, 1 (2021): the TRAPPIST-1 system.
10. D. O. Gough, *Solar Physics* 74, 21 (1981): the evolution of the solar luminosity; C. Sagan, G. Mullen, *Science* 177, 52 (1972): the faint young Sun; K. Caldeira, J. F. Kasting, *Nature* 360, 721 (1992): the remaining life of the biosphere.
11. R. T. Pierrehumbert, E. Gaidos, *The Astrophysical Journal Letters* 734, L13 (2011); D. J. Stevenson, *Nature* 400, 32 (1999): planets with hydrogen atmospheres.
12. G. Gonzalez, D. Brownlee, P. Ward, *Icarus* 152, 185 (2001); C. H. Lineweaver, Y. Fenner, B. K. Gibson, *Science* 303, 59 (2004); N. Prantzos, *Space Science Reviews* 135, 313 (2008): the galactic habitable zone.
13. D. A. Fischer, J. Valenti, *The Astrophysical Journal* 622, 1102 (2005); L. A. Buchhave and co-workers, *Nature* 486, 375 (2012): metallicity and planets.
