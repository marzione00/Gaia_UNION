---
unit: biology-24
titolo: Habitability around red dwarfs
sottotitolo: The most common stars in the Galaxy and their planets: years of a few days, synchronous rotation, flares, atmospheres at risk and the first observations by JWST
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §4.1-4.3, §7.7-7.8
---

## Before you start {#apertura}

If we count the stars close to the Sun, about three in four are **red dwarfs**: small, cool, faint stars, none of which is visible to the naked eye. The closest of all, Proxima Centauri, at $4.2$ light years, has a planet of a mass similar to that of the Earth in its habitable zone. Around TRAPPIST-1, about forty light years away, orbit seven planets of the size of the Earth, three of them in the habitable zone. If life were frequent around red dwarfs, most of the inhabited worlds of the Galaxy would revolve around stars of this type.

The planets of red dwarfs are also the easiest to study. They orbit extremely close to the star, and therefore often transit in front of it and make it wobble measurably; the stars are small, and a planet like the Earth blocks a large fraction of them. The James Webb space telescope, in orbit since 2021, is observing precisely these planets to look for their atmospheres.

The same characteristics that make them accessible pose serious problems for habitability. A planet so close to its star probably rotates synchronously, with one face always lit and the other always dark. Red dwarfs are active stars, with frequent flares and intense emission of X-rays and ultraviolet, and when young they are much more luminous than as adults. This chapter examines these aspects one by one, with the data of Proxima Centauri and of TRAPPIST-1.

::: obiettivi
- describe the properties of red dwarfs and compare them with the Sun;
- use Kepler’s third law to calculate the period of the planets in the habitable zone;
- explain synchronous rotation and the climates of planets with one face always lit;
- assess the effect of flares and of high-energy radiation on atmospheres;
- discuss the loss of water in the youth of the star and the line that separates bodies with and without an atmosphere;
- interpret the first JWST measurements on the planets of TRAPPIST-1.
:::

The chapter uses the habitable zone of the chapter [The habitable zone](unit:biology-22), the atmospheres of the chapter [Atmospheres, greenhouse effect and climate](unit:biology-23) and the orbits of the chapter [Circular orbits](unit:physics-13).

## What red dwarfs are {#nane}

Red dwarfs are main-sequence stars of spectral type M, with masses between about $0.08$ and $0.6$ solar masses. Below $0.08$ solar masses the pressure and temperature in the core are not enough to ignite the fusion of hydrogen steadily, and the object is a brown dwarf. Red dwarfs have surface temperatures between about $2300$ and $3900$ K and luminosities from a ten-thousandth to a few hundredths of that of the Sun; their light is above all red and infrared, as we saw in the chapter [Photosynthesis and the light of other stars](unit:biology-20).

The two stars of this chapter are typical examples. **Proxima Centauri** has about $0.12$ solar masses, a surface temperature of about $3000$ K and a luminosity of about $0.0016$ times that of the Sun. **TRAPPIST-1** is even smaller: $0.090$ solar masses, a radius of $0.119$ solar radii, a little more than that of Jupiter, a temperature of $2566$ K and a luminosity of $0.00055$ times that of the Sun.

Red dwarfs smaller than about $0.35$ solar masses are **fully convective**: the gas inside them is continually mixed, from the core to the surface. In this way they can burn almost all their hydrogen, and with such a low luminosity they last an extremely long time: the models of stellar evolution give, for a star of a tenth of a solar mass, a life on the main sequence of thousands of billions of years, hundreds of times the present age of the universe. No red dwarf has yet evolved beyond the main sequence. For life this is an evident advantage: a red dwarf supplies steady energy for times enormously longer than the Sun, which will leave the main sequence in about five billion years.

Convection and rotation, however, produce intense magnetic fields, and with them a strong **activity**: spots, flares, emission of X-rays and of far ultraviolet, a stellar wind. In the smallest red dwarfs the activity lasts billions of years, much longer than in stars similar to the Sun.

## Years of a few days {#keplero}

The habitable zone of a red dwarf is extremely close to the star. For Proxima Centauri, with the effective fluxes of the chapter [The habitable zone](unit:biology-22), it goes from about $0.04$ to $0.07$ astronomical units; for TRAPPIST-1 from about $0.023$ to $0.040$. At these distances the orbital periods are a few days, as Kepler’s third law shows.

::: legge Kepler’s third law
For a planet of negligible mass on an orbit of semi-major axis $a$, in astronomical units, around a star of mass $M$, in solar masses, the period in years satisfies $P^2=a^3/M$. In days

$$P=365.25\sqrt{\frac{a^3}{M}}\ \text{days}.$$
:::

For Proxima b, $0.0485$ AU from a star of $0.122$ solar masses, we obtain $P\approx11.2$ days, in agreement with the measured period. For TRAPPIST-1e, $0.0293$ AU from a star of $0.090$ solar masses, $P\approx6.1$ days. The seven planets of TRAPPIST-1 have periods from $1.5$ to $18.8$ days, and the whole system would fit comfortably inside the orbit of Mercury (figure 1).

::: figura keplero
{"w":760,"h":290,"items":[{"t":"axes","o":[80,255],"x":[660,"semi-major axis, AU"],"y":[230,"period, days"],"sx":210,"sy":75,"xt":[[0.1,"0.01"],[1.1,"0.1"],[2.1,"1"]],"yt":[[0,"1"],[1,"10"],[2,"100"],[3,"1000"]]},{"t":"plot","o":[80,255],"sx":210,"sy":75,"pts":[[0,-0.5874098],[0.02,-0.5574098],[0.04,-0.5274098],[0.06,-0.4974098],[0.08,-0.4674098],[0.1,-0.4374098],[0.12,-0.4074098],[0.14,-0.3774098],[0.16,-0.3474098],[0.18,-0.3174098],[0.2,-0.2874098],[0.22,-0.2574098],[0.24,-0.2274098],[0.26,-0.1974098],[0.28,-0.1674098],[0.3,-0.1374098],[0.32,-0.1074098],[0.34,-0.0774098],[0.36,-0.0474098],[0.38,-0.0174098],[0.4,0.0125902],[0.42,0.0425902],[0.44,0.0725902],[0.46,0.1025902],[0.48,0.1325902],[0.5,0.1625902],[0.52,0.1925902],[0.54,0.2225902],[0.56,0.2525902],[0.58,0.2825902],[0.6,0.3125902],[0.62,0.3425902],[0.64,0.3725902],[0.66,0.4025902],[0.68,0.4325902],[0.7,0.4625902],[0.72,0.4925902],[0.74,0.5225902],[0.76,0.5525902],[0.78,0.5825902],[0.8,0.6125902],[0.82,0.6425902],[0.84,0.6725902],[0.86,0.7025902],[0.88,0.7325902],[0.9,0.7625902],[0.92,0.7925902],[0.94,0.8225902],[0.96,0.8525902],[0.98,0.8825902],[1,0.9125902],[1.02,0.9425902],[1.04,0.9725902],[1.06,1.0025902],[1.08,1.0325902],[1.1,1.0625902],[1.12,1.0925902],[1.14,1.1225902],[1.16,1.1525902],[1.18,1.1825902],[1.2,1.2125902],[1.22,1.2425902],[1.24,1.2725902],[1.26,1.3025902],[1.28,1.3325902],[1.3,1.3625902],[1.32,1.3925902],[1.34,1.4225902],[1.36,1.4525902],[1.38,1.4825902],[1.4,1.5125902],[1.42,1.5425902],[1.44,1.5725902],[1.46,1.6025902],[1.48,1.6325902],[1.5,1.6625902],[1.52,1.6925902],[1.54,1.7225902],[1.56,1.7525902],[1.58,1.7825902],[1.6,1.8125902],[1.62,1.8425902],[1.64,1.8725902],[1.66,1.9025902],[1.68,1.9325902],[1.7,1.9625902],[1.72,1.9925902],[1.74,2.0225902],[1.76,2.0525902],[1.78,2.0825902],[1.8,2.1125902],[1.82,2.1425902],[1.84,2.1725902],[1.86,2.2025902],[1.88,2.2325902],[1.9,2.2625902],[1.92,2.2925902],[1.94,2.3225902],[1.96,2.3525902],[1.98,2.3825902],[2,2.4125902],[2.02,2.4425902],[2.04,2.4725902],[2.06,2.5025902],[2.08,2.5325902],[2.1,2.5625902],[2.12,2.5925902],[2.14,2.6225902],[2.16,2.6525902],[2.18,2.6825902],[2.2,2.7125902]],"c":"force2","w":1.6,"dash":true},{"t":"plot","o":[80,255],"sx":210,"sy":75,"pts":[[0,-0.1270004],[0.02,-0.0970004],[0.04,-0.0670004],[0.06,-0.0370004],[0.08,-0.0070004],[0.1,0.0229996],[0.12,0.0529996],[0.14,0.0829996],[0.16,0.1129996],[0.18,0.1429996],[0.2,0.1729996],[0.22,0.2029996],[0.24,0.2329996],[0.26,0.2629996],[0.28,0.2929996],[0.3,0.3229996],[0.32,0.3529996],[0.34,0.3829996],[0.36,0.4129996],[0.38,0.4429996],[0.4,0.4729996],[0.42,0.5029996],[0.44,0.5329996],[0.46,0.5629996],[0.48,0.5929996],[0.5,0.6229996],[0.52,0.6529996],[0.54,0.6829996],[0.56,0.7129996],[0.58,0.7429996],[0.6,0.7729996],[0.62,0.8029996],[0.64,0.8329996],[0.66,0.8629996],[0.68,0.8929996],[0.7,0.9229996],[0.72,0.9529996],[0.74,0.9829996],[0.76,1.0129996],[0.78,1.0429996],[0.8,1.0729996],[0.82,1.1029996],[0.84,1.1329996],[0.86,1.1629996],[0.88,1.1929996],[0.9,1.2229996],[0.92,1.2529996],[0.94,1.2829996],[0.96,1.3129996],[0.98,1.3429996],[1,1.3729996],[1.02,1.4029996],[1.04,1.4329996],[1.06,1.4629996],[1.08,1.4929996],[1.1,1.5229996],[1.12,1.5529996],[1.14,1.5829996],[1.16,1.6129996],[1.18,1.6429996],[1.2,1.6729996],[1.22,1.7029996],[1.24,1.7329996],[1.26,1.7629996],[1.28,1.7929996],[1.3,1.8229996],[1.32,1.8529996],[1.34,1.8829996],[1.36,1.9129996],[1.38,1.9429996],[1.4,1.9729996],[1.42,2.0029996],[1.44,2.0329996],[1.46,2.0629996],[1.48,2.0929996],[1.5,2.1229996],[1.52,2.1529996],[1.54,2.1829996],[1.56,2.2129996],[1.58,2.2429996],[1.6,2.2729996],[1.62,2.3029996],[1.64,2.3329996],[1.66,2.3629996],[1.68,2.3929996],[1.7,2.4229996],[1.72,2.4529996],[1.74,2.4829996],[1.76,2.5129996],[1.78,2.5429996],[1.8,2.5729996],[1.82,2.6029996],[1.84,2.6329996],[1.86,2.6629996],[1.88,2.6929996],[1.9,2.7229996],[1.92,2.7529996],[1.94,2.7829996],[1.96,2.8129996],[1.98,2.8429996],[2,2.8729996],[2.02,2.9029996],[2.04,2.9329996],[2.06,2.9629996],[2.08,2.9929996],[2.1,3.0229996]],"c":"force","w":1.6,"dash":true},{"t":"plot","o":[80,255],"sx":210,"sy":75,"pts":[[0,-0.064531],[0.02,-0.034531],[0.04,-0.004531],[0.06,0.025469],[0.08,0.055469],[0.1,0.085469],[0.12,0.115469],[0.14,0.145469],[0.16,0.175469],[0.18,0.205469],[0.2,0.235469],[0.22,0.265469],[0.24,0.295469],[0.26,0.325469],[0.28,0.355469],[0.3,0.385469],[0.32,0.415469],[0.34,0.445469],[0.36,0.475469],[0.38,0.505469],[0.4,0.535469],[0.42,0.565469],[0.44,0.595469],[0.46,0.625469],[0.48,0.655469],[0.5,0.685469],[0.52,0.715469],[0.54,0.745469],[0.56,0.775469],[0.58,0.805469],[0.6,0.835469],[0.62,0.865469],[0.64,0.895469],[0.66,0.925469],[0.68,0.955469],[0.7,0.985469],[0.72,1.015469],[0.74,1.045469],[0.76,1.075469],[0.78,1.105469],[0.8,1.135469],[0.82,1.165469],[0.84,1.195469],[0.86,1.225469],[0.88,1.255469],[0.9,1.285469],[0.92,1.315469],[0.94,1.345469],[0.96,1.375469],[0.98,1.405469],[1,1.435469],[1.02,1.465469],[1.04,1.495469],[1.06,1.525469],[1.08,1.555469],[1.1,1.585469],[1.12,1.615469],[1.14,1.645469],[1.16,1.675469],[1.18,1.705469],[1.2,1.735469],[1.22,1.765469],[1.24,1.795469],[1.26,1.825469],[1.28,1.855469],[1.3,1.885469],[1.32,1.915469],[1.34,1.945469],[1.36,1.975469],[1.38,2.005469],[1.4,2.035469],[1.42,2.065469],[1.44,2.095469],[1.46,2.125469],[1.48,2.155469],[1.5,2.185469],[1.52,2.215469],[1.54,2.245469],[1.56,2.275469],[1.58,2.305469],[1.6,2.335469],[1.62,2.365469],[1.64,2.395469],[1.66,2.425469],[1.68,2.455469],[1.7,2.485469],[1.72,2.515469],[1.74,2.545469],[1.76,2.575469],[1.78,2.605469],[1.8,2.635469],[1.82,2.665469],[1.84,2.695469],[1.86,2.725469],[1.88,2.755469],[1.9,2.785469],[1.92,2.815469],[1.94,2.845469],[1.96,2.875469],[1.98,2.905469],[2,2.935469],[2.02,2.965469],[2.04,2.995469],[2.06,3.025469]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[548,51.6],"s":"1 solar mass","c":"force2","size":10,"a":"start"},{"t":"text","p":[216.5,75],"s":"0.12 and 0.09 solar masses","c":"force","size":10,"a":"start"},{"t":"circle","p":[521,62.8,5],"c":"force2"},{"t":"text","p":[513,56.8],"s":"Earth","c":"force2","size":11,"a":"end"},{"t":"circle","p":[434.4,109.2,5],"c":"force2"},{"t":"text","p":[442.4,125.2],"s":"Mercury","c":"force2","size":11,"a":"start"},{"t":"circle","p":[245,176.3,5],"c":"force"},{"t":"text","p":[253,190.3],"s":"Proxima b","c":"force","size":11,"a":"start"},{"t":"circle","p":[114.1,241.6,4],"c":"force3"},{"t":"circle","p":[142.7,226.2,4],"c":"force3"},{"t":"circle","p":[174,209.4,4],"c":"force3"},{"t":"circle","p":[198.9,196.1,4],"c":"force3"},{"t":"circle","p":[223.9,182.7,4],"c":"force3"},{"t":"circle","p":[241.8,173.1,4],"c":"force3"},{"t":"circle","p":[267.2,159.5,4],"c":"force3"},{"t":"text","p":[194.6,221.8],"s":"TRAPPIST-1 b-h","c":"force3","size":11,"a":"start"}]}
---
Orbital period as a function of the semi-major axis, on a logarithmic scale, for stars of $1$, $0.12$ and $0.09$ solar masses, with the Earth and Mercury, Proxima b and the seven planets of TRAPPIST-1. Every line has slope $3/2$, as Kepler’s third law predicts.
:::

::: esempio Quadrupling the distance
If the semi-major axis is quadrupled for a fixed mass, the period grows $4^{3/2}=8$ times. A planet of Proxima Centauri at $0.194$ AU, four times the distance of Proxima b, would take about $89$ days to complete an orbit, and would receive a sixteenth of the flux, too little to have liquid water at its surface.
:::

Their closeness makes these planets easy to discover. A planet transits in front of its star, seen from the Earth, with a probability about equal to the ratio of the radius of the star to the distance of the planet: for the Earth seen from far away it is about $0.5\%$, for TRAPPIST-1e almost $2\%$. The fraction of light blocked during the transit is the ratio of the areas of the discs: a planet as large as the Earth in front of the Sun blocks $0.008\%$ of the light, in front of TRAPPIST-1 about $0.6\%$, seventy times more. The radial velocity method is favoured too, because a planet close to a light star makes it wobble faster and more widely. In 2015 Courtney Dressing and David Charbonneau estimated from the data of the Kepler telescope that a red dwarf hosts on average about $2.5$ planets with a radius between $1$ and $4$ Earth radii and a period shorter than $200$ days, and about $0.18$ planets of the size of the Earth in the conservative habitable zone.

## One face always towards the star {#marea}

The Moon always shows the same face to the Earth: it completes one rotation on itself for every revolution around the Earth. This **synchronous rotation** is the result of **tides**. The gravity of the Earth slightly deforms the Moon, elongating it in the direction of the Earth; if the Moon rotated faster, the bulge would be dragged forwards, the Earth would pull it back, and internal friction would dissipate energy of rotation. The process goes on until the bulge stays still with respect to the Earth, that is, until the rotation becomes synchronous.

The same happens to planets close to a star. The time necessary to reach synchronous rotation depends on many parameters of the planet, such as the rigidity of the interior and the initial rotation, and above all on the distance and on the mass of the star: according to the classical estimates, such as that of Brett Gladman and co-workers of 1996, it is proportional to $a^6/M^2$. The sixth power of the distance makes the difference between the Earth and the planets of red dwarfs enormous (figure 2).

::: figura marea
{"w":860,"h":300,"items":[{"t":"line","p":[250,40,250,250],"c":"ax","w":1.4},{"t":"text","p":[238,60],"s":"Earth, 1 AU from the Sun","c":"ax","size":11,"a":"end"},{"t":"text","p":[258,60],"s":"1","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,100],"s":"Mercury, 0.387 AU","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,87,123.7,16],"c":"force2","r":2},{"t":"text","p":[381.7,100],"s":"3·10⁻³","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,140],"s":"Proxima b","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,127,302.9,16],"c":"force2","r":2},{"t":"text","p":[560.9,140],"s":"9·10⁻⁷","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,180],"s":"TRAPPIST-1e","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,167,355.5,16],"c":"force2","r":2},{"t":"text","p":[613.5,180],"s":"8·10⁻⁸","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,220],"s":"TRAPPIST-1b","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,207,476.7,16],"c":"force2","r":2},{"t":"text","p":[734.7,220],"s":"3·10⁻¹⁰","c":"force2","size":11,"a":"start"},{"t":"line","p":[250,250,250,255],"c":"muted","w":1},{"t":"text","p":[250,270],"s":"1","c":"muted","size":10},{"t":"line","p":[350,250,350,255],"c":"muted","w":1},{"t":"text","p":[350,270],"s":"10⁻²","c":"muted","size":10},{"t":"line","p":[450,250,450,255],"c":"muted","w":1},{"t":"text","p":[450,270],"s":"10⁻⁴","c":"muted","size":10},{"t":"line","p":[550,250,550,255],"c":"muted","w":1},{"t":"text","p":[550,270],"s":"10⁻⁶","c":"muted","size":10},{"t":"line","p":[650,250,650,255],"c":"muted","w":1},{"t":"text","p":[650,270],"s":"10⁻⁸","c":"muted","size":10},{"t":"line","p":[750,250,750,255],"c":"muted","w":1},{"t":"text","p":[750,270],"s":"10⁻¹⁰","c":"muted","size":10},{"t":"text","p":[500,290],"s":"synchronisation time relative to the Earth","c":"muted","size":10}]}
---
Time necessary to reach synchronous rotation, relative to that of a planet identical to the Earth at $1$ AU from the Sun, calculated with the proportionality to $a^6/M^2$ for the same properties of the planet. For Proxima b and TRAPPIST-1e the time is from a million to ten million times shorter.
:::

::: esempio Proxima b and the Earth
For Proxima b the ratio to the Earth is $0.0485^6/0.122^2\approx8.7\cdot10^{-7}$: for the same properties of the planet, the rotation becomes synchronous about a million times faster. The Earth, after $4.5$ billion years, still rotates rapidly; a planet like Proxima b reaches synchronisation in times that are short compared with the age of the star.
:::

Exact synchronous rotation is the most probable result for circular orbits, and there are nonetheless alternatives. Mercury, on an eccentric orbit, completes three rotations every two orbits, a $3:2$ **resonance**. In 2016 Ignasi Ribas and co-workers concluded that Proxima b probably rotates either synchronously or in the $3:2$ resonance, depending on the eccentricity of the orbit and on the shape of the planet.

On a planet in synchronous rotation the point where the star is at the zenith, the **substellar point**, stays still, and the star does not move in the sky. The lit hemisphere receives continuous light, the night one none. It was feared that the atmosphere, cooled on the night side, would condense there until it froze completely. In 1997 Manoj Joshi, Robert Haberle and Ray Reynolds showed with a model of atmospheric circulation that even a moderately dense atmosphere transports enough heat from the day side to the night side to avoid this collapse. More recent models show very different climates depending on the amount of water: a liquid ocean around the substellar point surrounded by ice, an appearance that Raymond Pierrehumbert has called an **eyeball**; or, with little water, a dry planet in which the ice accumulates on the night side (figure 3).

::: figura sincrona
{"w":640,"h":300,"items":[{"t":"circle","p":[400,150,95],"c":"body"},{"t":"poly","pts":[[400,55],[400,55],[409.9,55.5],[419.8,57.1],[429.4,59.6],[438.6,63.2],[447.5,67.7],[455.8,73.1],[463.6,79.4],[470.6,86.4],[476.9,94.2],[482.3,102.5],[486.8,111.4],[490.4,120.6],[492.9,130.2],[494.5,140.1],[495,150],[494.5,159.9],[492.9,169.8],[490.4,179.4],[486.8,188.6],[482.3,197.5],[476.9,205.8],[470.6,213.6],[463.6,220.6],[455.8,226.9],[447.5,232.3],[438.6,236.8],[429.4,240.4],[419.8,242.9],[409.9,244.5],[400,245]],"c":"muted","w":1,"close":true,"fill":true},{"t":"line","p":[400,55,400,245],"c":"ax","w":1.4,"dash":true},{"t":"poly","pts":[[377.8,150],[377.3,155.2],[375.9,160.3],[373.7,165],[370.7,169.3],[367,173],[362.8,176],[358,178.2],[353,179.5],[347.8,180],[342.5,179.5],[337.5,178.2],[332.8,176],[328.5,173],[324.8,169.3],[321.8,165],[319.6,160.3],[318.2,155.2],[317.8,150],[318.2,144.8],[319.6,139.7],[321.8,135],[324.8,130.7],[328.5,127],[332.8,124],[337.5,121.8],[342.5,120.5],[347.8,120],[353,120.5],[358,121.8],[362.8,124],[367,127],[370.7,130.7],[373.7,135],[375.9,139.7],[377.3,144.8]],"c":"force2","w":2,"close":true},{"t":"text","p":[347.8,154],"s":"ocean","c":"force2","size":11},{"t":"arrow","p":[80,90,318.3,90],"c":"force","w":2,"head":8},{"t":"arrow","p":[80,120,301.9,120],"c":"force","w":2,"head":8},{"t":"arrow","p":[80,150,297,150],"c":"force","w":2,"head":8},{"t":"arrow","p":[80,180,301.9,180],"c":"force","w":2,"head":8},{"t":"arrow","p":[80,210,318.3,210],"c":"force","w":2,"head":8},{"t":"circle","p":[42,150,24],"c":"force"},{"t":"text","p":[42,196],"s":"star","c":"force","size":11},{"t":"text","p":[352.5,269],"s":"perpetual day","c":"ax","size":11},{"t":"text","p":[447.5,154],"s":"perpetual night","c":"ax","size":11},{"t":"text","p":[400,43],"s":"terminator","c":"muted","size":10},{"t":"arrow","p":[365,77,435,77],"c":"force4","w":1.8,"head":7},{"t":"text","p":[511,81],"s":"winds towards the night","c":"force4","size":10,"a":"start"}]}
---
Diagram of a planet in synchronous rotation. The star always lights the same hemisphere; around the substellar point there may be a liquid ocean, with thick clouds above it, while the night side is cold. The winds transport heat from the day side to the night side.
:::

Clouds help. As we saw in the chapter [The habitable zone](unit:biology-22), on a planet in synchronous rotation a thick layer of clouds forms above the substellar point, which reflects a great deal of light and allows the planet to stay temperate even with a stellar flux higher than that of the Earth. For life, a hemisphere in perpetual light and a permanent twilight band along the boundary between day and night, the **terminator**, would be environments without equivalents on the Earth.

## Flares and high-energy radiation {#attivita}

Red dwarfs are active stars. Their magnetic fields, twisted by convection, accumulate energy and release it suddenly in **flares**: in a few minutes the luminosity of the star grows, above all in the ultraviolet and in X-rays, and then slowly returns to its normal value (figure 4). The largest flares are accompanied by accelerated charged particles and by coronal mass ejections, clouds of plasma launched into space.

::: figura brillamento
{"w":760,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"time, minutes"],"y":[220,"luminosity, relative to quiescence"],"sx":5,"sy":2.2,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[1,"1"],[25,"25"],[50,"50"],[75,"75"],[100,"100"]]},{"t":"plot","o":[80,250],"sx":5,"sy":2.2,"pts":[[0,1],[0.5,1],[1,1],[1.5,1],[2,1],[2.5,1],[3,1],[3.5,1],[4,1],[4.5,1],[5,1],[5.5,1],[6,1],[6.5,1],[7,1],[7.5,1],[8,1],[8.5,1],[9,1],[9.5,1],[10,1],[10.5,1],[11,1],[11.5,1],[12,1],[12.5,1],[13,1],[13.5,1],[14,1],[14.5,1],[15,1],[15.5,1],[16,1],[16.5,1],[17,1],[17.5,1],[18,1],[18.5,1],[19,1],[19.5,1],[20,1],[20.5,12.25],[21,23.5],[21.5,34.75],[22,46],[22.5,57.25],[23,68.5],[23.5,79.75],[24,91],[24.5,86.6106482],[25,82.4353676],[25.5,78.4637179],[26,74.6857678],[26.5,71.0920705],[27,67.6736399],[27.5,64.4219281],[28,61.3288041],[28.5,58.3865336],[29,55.5877594],[29.5,52.9254829],[30,50.3930472],[30.5,47.9841199],[31,45.6926773],[31.5,43.5129897],[32,41.4396068],[32.5,39.4673439],[33,37.5912694],[33.5,35.8066921],[34,34.1091497],[34.5,32.4943974],[35,30.9583975],[35.5,29.4973092],[36,28.1074791],[36.5,26.7854317],[37,25.5278614],[37.5,24.3316235],[38,23.1937268],[38.5,22.1113259],[39,21.0817144],[39.5,20.1023176],[40,19.1706866],[40.5,18.2844918],[41,17.4415172],[41.5,16.6396549],[42,15.8768999],[42.5,15.151345],[43,14.4611757],[43.5,13.8046664],[44,13.1801755],[44.5,12.5861413],[45,12.0210785],[45.5,11.4835742],[46,10.9722843],[46.5,10.4859302],[47,10.0232959],[47.5,9.5832246],[48,9.1646158],[48.5,8.7664228],[49,8.3876499],[49.5,8.0273499],[50,7.684622],[50.5,7.3586092],[51,7.0484961],[51.5,6.7535075],[52,6.4729056],[52.5,6.2059889],[53,5.9520898],[53.5,5.7105735],[54,5.4808362],[54.5,5.2623032],[55,5.0544282],[55.5,4.8566914],[56,4.6685984],[56.5,4.4896787],[57,4.3194851],[57.5,4.1575919],[58,4.0035943],[58.5,3.8571073],[59,3.7177645],[59.5,3.5852176],[60,3.459135],[60.5,3.3392016],[61,3.2251174],[61.5,3.1165971],[62,3.0133695],[62.5,2.9151763],[63,2.821772],[63.5,2.7329232],[64,2.6484075],[64.5,2.5680137],[65,2.4915408],[65.5,2.4187975],[66,2.3496019],[66.5,2.2837811],[67,2.2211703],[67.5,2.1616131],[68,2.1049606],[68.5,2.051071],[69,1.9998097],[69.5,1.9510484],[70,1.9046652],[70.5,1.8605442],[71,1.8185749],[71.5,1.7786526],[72,1.7406772],[72.5,1.704554],[73,1.6701925],[73.5,1.6375068],[74,1.6064152],[74.5,1.57684],[75,1.5487072],[75.5,1.5219464],[76,1.4964908],[76.5,1.4722767],[77,1.4492435],[77.5,1.4273336],[78,1.4064923],[78.5,1.3866674],[79,1.3678094],[79.5,1.3498712],[80,1.3328077],[80.5,1.3165765],[81,1.3011369],[81.5,1.2864503],[82,1.2724799],[82.5,1.2591909],[83,1.24655],[83.5,1.2345256],[84,1.2230877],[84.5,1.2122076],[85,1.2018581],[85.5,1.1920134],[86,1.1826488],[86.5,1.1737409],[87,1.1652674],[87.5,1.1572072],[88,1.1495402],[88.5,1.142247],[89,1.1353095],[89.5,1.1287104],[90,1.1224331],[90.5,1.116462],[91,1.1107821],[91.5,1.1053792],[92,1.1002398],[92.5,1.095351],[93,1.0907007],[93.5,1.0862772],[94,1.0820694],[94.5,1.0780668],[95,1.0742594],[95.5,1.0706378],[96,1.0671927],[96.5,1.0639157],[97,1.0607985],[97.5,1.0578333],[98,1.0550127],[98.5,1.0523297],[99,1.0497776],[99.5,1.0473499],[100,1.0450406],[100.5,1.042844],[101,1.0407544],[101.5,1.0387668],[102,1.0368761],[102.5,1.0350777],[103,1.0333669],[103.5,1.0317396],[104,1.0301916],[104.5,1.0287192],[105,1.0273185],[105.5,1.0259862],[106,1.0247188],[106.5,1.0235133],[107,1.0223665],[107.5,1.0212757],[108,1.0202381],[108.5,1.019251],[109,1.0183122],[109.5,1.0174191],[110,1.0165695]],"c":"force4","w":2.4},{"t":"plot","o":[80,250],"sx":5,"sy":2.2,"pts":[[0,1],[0.5,1],[1,1],[1.5,1],[2,1],[2.5,1],[3,1],[3.5,1],[4,1],[4.5,1],[5,1],[5.5,1],[6,1],[6.5,1],[7,1],[7.5,1],[8,1],[8.5,1],[9,1],[9.5,1],[10,1],[10.5,1],[11,1],[11.5,1],[12,1],[12.5,1],[13,1],[13.5,1],[14,1],[14.5,1],[15,1],[15.5,1],[16,1],[16.5,1],[17,1],[17.5,1],[18,1],[18.5,1],[19,1],[19.5,1],[20,1],[20.5,2],[21,3],[21.5,4],[22,5],[22.5,6],[23,7],[23.5,8],[24,9],[24.5,8.7193276],[25,8.4485022],[25.5,8.1871786],[26,7.9350232],[26.5,7.6917145],[27,7.456942],[27.5,7.2304063],[28,7.0118183],[28.5,6.8008994],[29,6.5973803],[29.5,6.4010015],[30,6.2115125],[30.5,6.0286715],[31,5.8522453],[31.5,5.6820088],[32,5.517745],[32.5,5.3592442],[33,5.2063042],[33.5,5.05873],[34,4.9163333],[34.5,4.7789324],[35,4.6463521],[35.5,4.5184233],[36,4.3949828],[36.5,4.275873],[37,4.1609421],[37.5,4.0500434],[38,3.9430355],[38.5,3.8397819],[39,3.7401508],[39.5,3.6440152],[40,3.5512525],[40.5,3.4617442],[41,3.3753762],[41.5,3.2920384],[42,3.2116244],[42.5,3.1340316],[43,3.0591611],[43.5,2.9869174],[44,2.9172083],[44.5,2.8499448],[45,2.7850413],[45.5,2.7224148],[46,2.6619855],[46.5,2.6036763],[47,2.5474128],[47.5,2.4931233],[48,2.4407385],[48.5,2.3901915],[49,2.341418],[49.5,2.2943556],[50,2.2489444],[50.5,2.2051263],[51,2.1628456],[51.5,2.1220483],[52,2.0826823],[52.5,2.0446974],[53,2.0080452],[53.5,1.9726788],[54,1.9385533],[54.5,1.9056251],[55,1.8738521],[55.5,1.8431938],[56,1.8136111],[56.5,1.7850664],[57,1.757523],[57.5,1.7309461],[58,1.7053015],[58.5,1.6805567],[59,1.65668],[59.5,1.633641],[60,1.6114103],[60.5,1.5899595],[61,1.5692614],[61.5,1.5492894],[62,1.5300181],[62.5,1.5114229],[63,1.4934801],[63.5,1.4761668],[64,1.459461],[64.5,1.4433412],[65,1.427787],[65.5,1.4127785],[66,1.3982965],[66.5,1.3843227],[67,1.3708391],[67.5,1.3578286],[68,1.3452745],[68.5,1.3331608],[69,1.3214722],[69.5,1.3101937],[70,1.2993108],[70.5,1.2888098],[71,1.2786772],[71.5,1.2689],[72,1.2594659],[72.5,1.2503628],[73,1.2415791],[73.5,1.2331035],[74,1.2249253],[74.5,1.217034],[75,1.2094196],[75.5,1.2020723],[76,1.1949828],[76.5,1.188142],[77,1.1815412],[77.5,1.175172],[78,1.1690262],[78.5,1.1630961],[79,1.157374],[79.5,1.1518527],[80,1.1465251],[80.5,1.1413844],[81,1.1364241],[81.5,1.1316378],[82,1.1270194],[82.5,1.122563],[83,1.118263],[83.5,1.1141139],[84,1.1101103],[84.5,1.1062472],[85,1.1025196],[85.5,1.0989228],[86,1.0954522],[86.5,1.0921033],[87,1.088872],[87.5,1.085754],[88,1.0827454],[88.5,1.0798423],[89,1.0770411],[89.5,1.0743382],[90,1.0717301],[90.5,1.0692136],[91,1.0667853],[91.5,1.0644422],[92,1.0621813],[92.5,1.0599997],[93,1.0578947],[93.5,1.0558635],[94,1.0539036],[94.5,1.0520124],[95,1.0501876],[95.5,1.0484268],[96,1.0467278],[96.5,1.0450884],[97,1.0435065],[97.5,1.0419801],[98,1.0405073],[98.5,1.0390862],[99,1.0377149],[99.5,1.0363917],[100,1.0351149],[100.5,1.0338829],[101,1.0326942],[101.5,1.0315471],[102,1.0304403],[102.5,1.0293724],[103,1.0283419],[103.5,1.0273475],[104,1.026388],[104.5,1.0254622],[105,1.0245689],[105.5,1.0237069],[106,1.0228752],[106.5,1.0220727],[107,1.0212983],[107.5,1.020551],[108,1.01983],[108.5,1.0191343],[109,1.018463],[109.5,1.0178152],[110,1.0171902]],"c":"force","w":2.4},{"t":"text","p":[218,52],"s":"ultraviolet","c":"force4","size":11,"a":"start"},{"t":"text","p":[380,223.6],"s":"visible light","c":"force","size":11,"a":"start"}]}
---
Schematic course of a flare: the luminosity grows in a few minutes and decreases in tens of minutes or in hours. The increase is much stronger in the ultraviolet and in X-rays than in visible light.
:::

For a planet in the habitable zone of a red dwarf the problem is closeness. The total flux is similar to that of the Earth, and yet the star emits a much larger fraction of its energy in X-rays and far ultraviolet, and the planet is tens of times closer. In 2016 Ribas and co-workers estimated that Proxima b receives about $30$ times more extreme ultraviolet than the Earth and about $250$ times more X-rays. In March 2016 the Evryscope telescope observed on Proxima Centauri a **superflare** that made the star, for a few minutes, about $68$ times more luminous in the visible, at the limit of visibility to the naked eye, with a total energy of about $3\cdot10^{26}$ joules. Ward Howard and co-workers estimated in 2018 that similar events take place at least five times a year, and that the charged particles of such frequent flares might reduce by $90\%$ in a few years the ozone layer of an atmosphere similar to that of the Earth.

::: approfondimento What high-energy radiation does to an atmosphere
X-rays and extreme ultraviolet are absorbed in the highest layers of the atmosphere, heat them to thousands of degrees and ionise them. The heated gas expands and, if it is light, escapes into space; the ions can be dragged away by the stellar wind. This **radiation-driven escape** can erode a primordial hydrogen atmosphere in a few hundred million years and, in the most extreme cases, secondary atmospheres of carbon dioxide and nitrogen as well. The ultraviolet that reaches the ground damages DNA, as we saw in the chapter [Extremophiles](unit:biology-18); an ozone layer, or an ocean a few metres deep, offers protection.
:::

Activity is not necessarily an insuperable obstacle. Organisms might live below the surface or in water; a dense atmosphere and a strong magnetic field of the planet reduce the losses; and ultraviolet, in moderate doses, may have favoured some prebiotic reactions, such as those discussed in the chapter [Miller-Urey and prebiotic synthesis](unit:biology-07). Observations will show which planets have kept an atmosphere.

## A youth that is too bright {#giovinezza}

A newly formed star contracts slowly before igniting the fusion of hydrogen steadily. For the Sun this **pre-main-sequence** phase lasted a few tens of millions of years; for a small red dwarf it lasts hundreds of millions of years, during which the star is much more luminous than later. A planet that is today in the habitable zone of a red dwarf was therefore, in its youth, much closer in than the inner edge: for tens or hundreds of millions of years it received a flux high enough to trigger the runaway greenhouse of the chapter [The habitable zone](unit:biology-22).

In that phase water vapour reaches the upper atmosphere, ultraviolet radiation splits it and the hydrogen escapes; a planet can lose a considerable part of its oceans. In 2015 Rodrigo Luger and Rory Barnes calculated that the planets of the habitable zone of red dwarfs can lose large amounts of water in this way, and that the oxygen left behind by the hydrogen can accumulate in the atmosphere up to high pressures. An oxygen-rich atmosphere produced without life would be a **false positive** for one of the most sought-after biosignatures, as is discussed in the chapter [Biosignatures and false positives](unit:biology-33).

The outcome depends on the initial amount of water, which the models of planet formation do not fix well. For Proxima b, Ribas and co-workers estimated in 2016 that the planet may have lost less than one Earth ocean of hydrogen before entering the habitable zone, between $100$ and $200$ million years after its formation: if it had more, it may have kept some. Planets formed further away and migrated inwards, or rich in water from the beginning, may have come through the youth of the star with deep oceans.

## With or without an atmosphere {#atmosfere}

In the Solar System some bodies have an atmosphere and others do not, and the division does not depend on size alone. Titan, a moon with less than half of the mass of Mercury, has a nitrogen atmosphere denser than that of the Earth; Mercury and the Moon have almost none; Mars has a thin one. In 2017 Kevin Zahnle and David Catling showed that, in a graph with the escape velocity of the body on one axis and the flux received from the star on the other, bodies with an atmosphere and those without are separated by a line, the **cosmic shoreline**: along this line the flux grows approximately as the fourth power of the escape velocity. Bodies with strong gravity and little energy received keep their atmosphere, those with weak gravity and a great deal of energy lose it (figure 5).

::: figura costa
{"w":700,"h":285,"items":[{"t":"axes","o":[80,250],"x":[560,"escape velocity, km/s"],"y":[225,"flux, in Earth units"],"sx":300,"sy":55,"xt":[[0.10103,"2"],[0.49897,"5"],[0.8,"10"],[1.10103,"20"]],"yt":[[0.2,"0.01"],[1.2,"0.1"],[2.2,"1"],[3.2,"10"]]},{"t":"circle","p":[324.6,113.5,5],"c":"force2"},{"t":"text","p":[316.6,105.5],"s":"Venus","c":"ax","size":10,"a":"end"},{"t":"circle","p":[334.6,129,5],"c":"force2"},{"t":"text","p":[342.6,143],"s":"Earth","c":"ax","size":10,"a":"start"},{"t":"circle","p":[230.5,149.2,5],"c":"force2"},{"t":"text","p":[238.5,141.2],"s":"Mars","c":"ax","size":10,"a":"start"},{"t":"circle","p":[146.5,236.7,5],"c":"force2"},{"t":"text","p":[156.5,240.7],"s":"Titan","c":"ax","size":10,"a":"start"},{"t":"poly","pts":[[213.5,83.6],[212.6,86.6],[210.1,88.4],[207,88.4],[204.5,86.6],[203.5,83.6],[204.5,80.7],[207,78.9],[210.1,78.9],[212.6,80.7]],"c":"force2","w":1.6,"close":true},{"t":"text","p":[216.5,75.6],"s":"Mercury","c":"ax","size":10,"a":"start"},{"t":"poly","pts":[[138,129],[137,131.9],[134.5,133.8],[131.4,133.8],[128.9,131.9],[128,129],[128.9,126.1],[131.4,124.2],[134.5,124.2],[137,126.1]],"c":"force2","w":1.6,"close":true},{"t":"text","p":[141,121],"s":"Moon","c":"ax","size":10,"a":"start"},{"t":"poly","pts":[[156.3,207.7],[155.4,210.7],[152.9,212.5],[149.8,212.5],[147.3,210.7],[146.3,207.7],[147.3,204.8],[149.8,203],[152.9,203],[155.4,204.8]],"c":"force2","w":1.6,"close":true},{"t":"text","p":[159.3,199.7],"s":"Ganymede","c":"ax","size":10,"a":"start"},{"t":"poly","pts":[[141.2,207.7],[140.3,210.7],[137.8,212.5],[134.7,212.5],[132.2,210.7],[131.2,207.7],[132.2,204.8],[134.7,203],[137.8,203],[140.3,204.8]],"c":"force2","w":1.6,"close":true},{"t":"text","p":[128.2,199.7],"s":"Callisto","c":"ax","size":10,"a":"end"},{"t":"rect","p":[344.2,91,8,8],"c":"force3","r":1},{"t":"rect","p":[342.1,106,8,8],"c":"force3","r":1},{"t":"rect","p":[284.5,122.4,8,8],"c":"force3","r":1},{"t":"rect","p":[312.1,135.4,8,8],"c":"force3","r":1},{"t":"rect","p":[330.3,148.5,8,8],"c":"force3","r":1},{"t":"rect","p":[340.9,157.9,8,8],"c":"force3","r":1},{"t":"rect","p":[275.9,171.2,8,8],"c":"force3","r":1},{"t":"text","p":[356,89],"s":"TRAPPIST-1b","c":"force3","size":10,"a":"start"},{"t":"text","p":[271.9,179.3],"s":"TRAPPIST-1h","c":"force3","size":10,"a":"end"}]}
---
Escape velocity and flux received, in units of the Earth’s flux, for some bodies of the Solar System and for the planets of TRAPPIST-1, on a logarithmic scale. The full circles indicate bodies with an atmosphere, the empty ones bodies without an atmosphere; the squares the planets of TRAPPIST-1, for which the answer is being sought.
:::

For the planets of red dwarfs the flux to be considered is the high-energy one, which for a given total flux is much larger than around the Sun; the line therefore moves to the disadvantage of the planets of red dwarfs. The decisive question is an observational one: do these planets have an atmosphere?

The James Webb telescope has begun to answer by measuring the infrared radiation emitted by the day side of the planets, during the secondary eclipse, when the planet passes behind the star. A dark planet without an atmosphere radiates from its lit hemisphere all the energy it absorbs, and its day side is extremely hot. An atmosphere transports heat towards the night side and, if it contains carbon dioxide, absorbs at $15$ micrometres: in both cases the day side looks colder.

In 2023 Thomas Greene and co-workers measured for TRAPPIST-1b, the innermost planet, a brightness temperature of the day side of $503\pm27$ K at $15$ micrometres, practically equal to the approximately $508$ K expected for a dark bare rock. In the same year Sebastian Zieba and co-workers measured for TRAPPIST-1c $380\pm31$ K, a value that excludes a dense carbon dioxide atmosphere like that of Venus (figure 6). As early as 2019 Laura Kreidberg and co-workers had found with the Spitzer telescope that the hot rocky planet LHS 3844b, around another red dwarf, is in all probability without an atmosphere. For TRAPPIST-1e, in the habitable zone, the first JWST observations, published in 2025 by Néstor Espinoza, Ana Glidden and co-workers, have excluded a primordial atmosphere dominated by hydrogen, leaving open the possibility of a secondary atmosphere; the analysis is complicated by the flares and spots of the star, which alter the spectrum.

::: figura jwst
{"w":640,"h":285,"items":[{"t":"axes","o":[90,250],"x":[520,""],"y":[225,"temperature of the day side, K"],"sx":1,"sy":0.4,"xt":[],"yt":[[100,"300"],[200,"400"],[300,"500"],[400,"600"]]},{"t":"line","p":[150,126.8,300,126.8],"c":"force4","w":2,"dash":true},{"t":"line","p":[150,170.8,300,170.8],"c":"force2","w":2,"dash":true},{"t":"line","p":[225,139.6,225,118],"c":"force","w":2},{"t":"circle","p":[225,128.8,6],"c":"force"},{"t":"text","p":[225,268],"s":"TRAPPIST-1b","c":"ax","size":12},{"t":"line","p":[370,156.4,520,156.4],"c":"force4","w":2,"dash":true},{"t":"line","p":[370,194,520,194],"c":"force2","w":2,"dash":true},{"t":"line","p":[445,190.4,445,165.6],"c":"force","w":2},{"t":"circle","p":[445,178,6],"c":"force"},{"t":"text","p":[445,268],"s":"TRAPPIST-1c","c":"ax","size":12},{"t":"line","p":[470,40,494,40],"c":"force4","w":2,"dash":true},{"t":"text","p":[500,44],"s":"dark bare rock","c":"ax","size":10,"a":"start"},{"t":"line","p":[470,58,494,58],"c":"force2","w":2,"dash":true},{"t":"text","p":[500,62],"s":"heat redistributed","c":"ax","size":10,"a":"start"},{"t":"circle","p":[482,76,5],"c":"force"},{"t":"text","p":[500,80],"s":"JWST measurement","c":"ax","size":10,"a":"start"}]}
---
Temperature of the day side of TRAPPIST-1b and TRAPPIST-1c measured by JWST at $15$ micrometres, with the error bars, compared with two calculated limiting cases: a dark bare rock that radiates only from the lit hemisphere, and a planet that redistributes the heat over its whole surface.
:::

## Advantages and disadvantages {#bilancio}

The verdict on habitability around red dwarfs is still open. Among the advantages are number, because they are the most common stars; duration, because they live thousands of billions of years; the frequency of small planets, on average more than two per star; and ease of observation. Among the disadvantages are synchronous rotation, intense and prolonged activity, a youth that is too bright and light poor in photons useful for oxygenic photosynthesis, discussed in the chapter [Photosynthesis and the light of other stars](unit:biology-20).

Red dwarfs do not form a uniform class. Those of intermediate mass, around half of the solar mass, are less active, with more distant habitable zones and less exposed planets; the smallest, such as TRAPPIST-1, are the most active and the longest-lived. The answer may be different for the former and for the latter, and may depend on the history of each planet. The observations of the next few years, with JWST and with the great ground-based telescopes under construction, such as the European ELT of $39$ metres in Chile, will tell whether at least some planets of red dwarfs have atmospheres and, perhaps, whether in those atmospheres there are traces of life.

## An experiment: the chair and the Moon {#esperienza}

Synchronous rotation is easier to understand with the body than with formulas. A chair, a room with a recognisable object on one wall and a classmate to observe are enough.

::: metodo Walking around a chair
**Materials.** A chair in the centre of the room, a sheet of paper with an arrow drawn on it, some adhesive tape.

**Procedure.** Stick the sheet on your chest, with the arrow pointing forwards. First trial: walk in a circle around the chair keeping your face always turned towards it, like the Moon with the Earth or a synchronous planet with its star, and count how many times, during a complete circuit, the arrow points towards the wall with the recognisable object. Second trial: walk in a circle keeping your face always turned towards the same wall, as a planet that did not rotate at all with respect to the distant stars would do. The classmate, sitting on the chair, notes which parts of the body are visible during each circuit.

**Analysis.** In the first trial the arrow pointed towards the wall once: the walker completed one full rotation with respect to the room, while the chair always saw the same side. In the second trial the rotation with respect to the room is zero, and the chair saw all the sides. What would an inhabitant of each of the two planets see, looking at the star in the sky? How many times would the star rise in one orbit?
:::

The experiment clarifies a point that is often confusing: a synchronous planet rotates on itself, once per orbit. It is its star that stays still in its sky, because rotation and revolution compensate exactly.

## Common mistakes {#errori}

::: errore Saying that a planet in synchronous rotation does not rotate
The planet rotates on itself once per orbit, like the Moon. This is why it always shows the same face to its star, and the star stays still in its sky.
:::

::: errore Believing that red dwarfs are old or dying stars
The red colour depends on the low surface temperature, fixed by the small mass. Red dwarfs are main-sequence stars that burn hydrogen like the Sun, and live much longer; none has yet finished its hydrogen.
:::

::: errore Thinking that in the habitable zone of a red dwarf conditions are as on the Earth
The total flux may be similar, while the light is redder, the high-energy radiation much more intense, the flares frequent, and the rotation probably synchronous. A planet in that position is a world very different from ours.
:::

::: errore Considering habitable every planet of Earth mass in the habitable zone
Without an atmosphere there is no liquid water at the surface. The JWST measurements on TRAPPIST-1b and TRAPPIST-1c indicate that these planets, closer to the star than the habitable zone, are bare rocks or have at most thin atmospheres.
:::

::: errore Believing that the discovery of many planets around red dwarfs proves that they are more common there than elsewhere
Part of the effect depends on ease of discovery: deeper and more frequent transits and wider wobbles. Estimates of frequency correct for these selection effects with simulations of the sensitivity of the instruments.
:::

## Summary {#sintesi}

::: sintesi In short
- Red dwarfs are main-sequence stars between about $0.08$ and $0.6$ solar masses, cool, faint and very long-lived; they are about three stars in four close to the Sun.
- Their habitable zone is a few hundredths of an astronomical unit away, and the planets that orbit in it have periods of a few days: $P=365.25\sqrt{a^3/M}$ days.
- Planets close to their star transit more often and block a larger fraction of the light, and produce wider wobbles: they are easier to discover and to study.
- The time to reach synchronous rotation grows as $a^6/M^2$; the planets in the habitable zone of red dwarfs are probably synchronous or in resonance.
- A moderately dense atmosphere transports heat towards the night side; the clouds above the substellar point reflect light and widen the habitable zone.
- Flares, X-rays and extreme ultraviolet are much more intense than around the Sun and can erode atmospheres and destroy the ozone layer.
- The bright youth of red dwarfs may have made planets lose water and accumulate oxygen without life.
- JWST has measured hot day sides on TRAPPIST-1b and TRAPPIST-1c, compatible with bare rocks or thin atmospheres, and has excluded a hydrogen atmosphere on TRAPPIST-1e.
:::

## Glossary {#glossario}

- **Flare**: sudden release of magnetic energy in the atmosphere of a star, with a strong increase in ultraviolet and X-rays.
- **Cosmic shoreline**: line that separates, in a graph of escape velocity and flux received, bodies with an atmosphere from those without.
- **Secondary eclipse**: passage of the planet behind the star, which makes it possible to measure its emission by difference.
- **Red dwarf**: main-sequence star of spectral type M, with a mass between about $0.08$ and $0.6$ solar masses.
- **Pre-main sequence**: phase in which a young star contracts before igniting the fusion of hydrogen steadily.
- **Substellar point**: point of the surface of a planet where the star is at the zenith.
- **Spin-orbit resonance**: simple ratio between the rotation period and the orbital one, such as the $3:2$ of Mercury.
- **Synchronous rotation**: rotation with a period equal to the orbital one, which keeps the same face turned towards the star.
- **Superflare**: flare of exceptionally large energy.
- **Brightness temperature**: temperature of a black body that would emit the same radiation observed at a given wavelength.
- **Terminator**: line that separates the lit hemisphere from the dark one.
- **Transit**: passage of the planet in front of the star, which blocks a small fraction of its light.

## Exercises {#esercizi}

::: esercizio The period of Proxima b [base]
Calculate with Kepler’s third law the period of Proxima b, $0.0485$ AU from a star of $0.122$ solar masses.
>>> soluzione
$P=365.25\sqrt{0.0485^3/0.122}$ days, about $11.2$ days, in agreement with the measured period.
:::

::: esercizio Quadrupling the semi-major axis [base]
If the semi-major axis of an orbit is quadrupled for a fixed mass of the star, how does the period change? And the flux received?
>>> soluzione
The period grows $4^{3/2}=8$ times; the flux decreases $4^2=16$ times.
:::

::: esercizio The habitable zone of Proxima Centauri [base]
Proxima Centauri has a luminosity $0.00155$ times that of the Sun. Calculate the edges of the habitable zone with the effective fluxes $1.01$ and $0.344$ of the Sun, and check that Proxima b, at $0.0485$ AU, is in it.
>>> soluzione
$\sqrt{0.00155/1.01}\approx0.039$ AU and $\sqrt{0.00155/0.344}\approx0.067$ AU. Proxima b is between the two edges.
:::

::: esercizio The probability of transit [base]
The probability that a planet transits is about the ratio of the radius of the star to the semi-major axis. Calculate it for the Earth, with the solar radius of $0.00465$ AU, and for TRAPPIST-1e, with a stellar radius of $0.119$ solar radii and a semi-major axis of $0.0293$ AU.
>>> soluzione
For the Earth $0.00465/1$, that is, $0.465\%$; for TRAPPIST-1e $0.119\cdot0.00465/0.0293\approx1.9\%$, four times more.
:::

::: esercizio The depth of the transit [base]
The fraction of light blocked in a transit is $(R_p/R_\star)^2$. Calculate it for a planet as large as the Earth, $6371$ km in radius, in front of the Sun, $695{,}700$ km, and in front of TRAPPIST-1, $0.119$ solar radii.
>>> soluzione
In front of the Sun $(6371/695{,}700)^2\approx8.4\cdot10^{-5}$, that is, $0.008\%$; in front of TRAPPIST-1 about $(6371/82{,}800)^2\approx0.6\%$, seventy times more. A planet of $0.92$ Earth radii, such as TRAPPIST-1e, blocks about $0.5\%$.
:::

::: esercizio The energy of a superflare [base]
The superflare of Proxima Centauri of 2016 released about $3\cdot10^{26}$ J. The luminosity of the star is $0.00155$ times that of the Sun, $3.83\cdot10^{26}$ W. For how long would the star have to shine normally to emit the same energy?
>>> soluzione
The luminosity is about $5.9\cdot10^{23}$ W, and $3\cdot10^{26}/5.9\cdot10^{23}\approx510$ s, about eight and a half minutes. In a few minutes the flare released the energy of more than eight minutes of light of the whole star, concentrated in the ultraviolet and in X-rays.
:::

::: esercizio The periods of TRAPPIST-1 [medio]
TRAPPIST-1 has $0.0898$ solar masses. Calculate the periods of TRAPPIST-1e, at $0.02925$ AU, and of TRAPPIST-1h, at $0.06189$ AU, and their ratio.
>>> soluzione
$P_e\approx6.10$ days and $P_h\approx18.8$ days; the ratio is $(0.06189/0.02925)^{3/2}\approx3.08$. The measured periods are $6.10$ and $18.77$ days.
:::

::: esercizio Synchronisation times [medio]
With the synchronisation time proportional to $a^6/M^2$, calculate the ratio of the times of Proxima b and of TRAPPIST-1e to that of a planet identical to the Earth at $1$ AU from the Sun.
>>> soluzione
For Proxima b $0.0485^6/0.122^2\approx8.7\cdot10^{-7}$; for TRAPPIST-1e $0.02925^6/0.0898^2\approx7.8\cdot10^{-8}$. The times are one and ten million times shorter.
:::

::: esercizio Radial velocity [medio]
The semi-amplitude of the radial velocity produced by a planet on a circular orbit is about $0.0894$ m/s multiplied by $(M_p/M_\oplus)(M/M_\odot)^{-2/3}(P/\text{1 year})^{-1/3}$. Calculate it for the Earth around the Sun and for a planet of Earth mass with the period of Proxima b around Proxima Centauri.
>>> soluzione
For the Earth $0.089$ m/s. For the planet of Proxima

$$\begin{aligned}K&\approx0.0894\cdot0.122^{-2/3}\\&\quad\cdot\left(\frac{11.2}{365.25}\right)^{-1/3}\ \mathrm{m/s}\\&\approx0.0894\cdot4.07\cdot3.19\ \mathrm{m/s}\\&\approx1.16\ \mathrm{m/s},\end{aligned}$$

about thirteen times more. Proxima b, with a minimum mass of a little more than one Earth mass, produces a signal of a little more than one metre per second, measurable with modern spectrographs.
:::

::: esercizio Hot bare rocks [medio]
The temperature of the day side of a dark bare rock that radiates only from its lit hemisphere is $T_\star\sqrt{R_\star/a}\,(2/3)^{1/4}$. Calculate it for TRAPPIST-1b, with $T_\star=2566$ K, $R_\star=0.119$ solar radii, that is, $8.29\cdot10^7$ m, and $a=0.01154$ AU, that is, $1.73\cdot10^9$ m, and compare it with the JWST measurement, $503\pm27$ K.
>>> soluzione
$\sqrt{R_\star/a}\approx0.219$, so $2566\cdot0.219\cdot0.904\approx508$ K, in excellent agreement with the measurement. An atmosphere that transports heat to the night side would reduce the temperature of the day side, down to about $398$ K if the heat were redistributed uniformly.
:::

::: esercizio The high-energy fraction [medio]
Proxima b receives in all about $0.66$ times the Earth’s flux, that is, about $900$ W/m$^2$, and about $0.29$ W/m$^2$ in X-rays and extreme ultraviolet, almost sixty times the Earth. For the two planets calculate the fraction of the total flux that arrives as high-energy radiation.
>>> soluzione
For Proxima b $0.29/900\approx3\cdot10^{-4}$. The Earth receives about $0.29/60\approx0.005$ W/m$^2$ out of $1361$, that is, about $4\cdot10^{-6}$. The fraction is almost a hundred times larger around Proxima Centauri.
:::

::: esercizio A star that does not die [medio]
With the estimate $t\approx10\ \text{billion years}\cdot(M/L)$, in solar units, calculate the life of Proxima Centauri on the main sequence. Why is the real estimate even longer?
>>> soluzione
$10\cdot0.122/0.00155\approx790$ billion years, almost sixty times the age of the universe. The real estimate is longer because a fully convective red dwarf burns almost all its hydrogen, while the Sun consumes only the part in its core.
:::

::: esercizio Redistributing heat [avanzato]
The day side of a planet without an atmosphere has a temperature proportional to $(2/3)^{1/4}$, a planet that redistributes heat uniformly to $(1/4)^{1/4}$. Calculate the ratio of the two temperatures and check it with the values of TRAPPIST-1b, $508$ and $398$ K, and of TRAPPIST-1c, $434$ and $340$ K. What does the measurement of TRAPPIST-1c, $380\pm31$ K, indicate?
>>> soluzione
The ratio is $(8/3)^{1/4}\approx1.28$, and in fact $508/398\approx434/340\approx1.28$. The measurement of TRAPPIST-1c falls between the two cases: it excludes a dense atmosphere that would take the temperature to the lowest values, while it is compatible with a bare rock or with a thin atmosphere.
:::

::: esercizio The cosmic shoreline [avanzato]
Calculate the escape velocity of TRAPPIST-1b, with $1.374$ Earth masses and $1.116$ Earth radii, and of TRAPPIST-1e, with $0.692$ masses and $0.920$ radii, using $v=11.2\sqrt{M/R}$ km/s in Earth units. If along the cosmic shoreline the tolerable flux grows as the fourth power of the escape velocity, by how many times can a body with a double escape velocity receive more flux while staying on the side of the bodies with an atmosphere?
>>> soluzione
We obtain about $12.4$ km/s for TRAPPIST-1b and $9.7$ km/s for TRAPPIST-1e. With a flux proportional to $v^4$, a double escape velocity tolerates a flux $2^4=16$ times larger. For red dwarfs the flux to be used is the high-energy one, much higher in proportion, and the position of the line is uncertain.
:::

::: esercizio How much water Proxima b loses [avanzato]
In energy-limited escape the mass loss is about $\dot M=\varepsilon\pi F_\text{XUV}R^3/(GM)$, where $\varepsilon$ is the efficiency. Calculate it for a planet of Earth mass and radius with $F_\text{XUV}=0.29$ W/m$^2$ and $\varepsilon=0.1$, and estimate the mass lost in a billion years, comparing it with the mass of the oceans of the Earth, $1.4\cdot10^{21}$ kg.
>>> soluzione
With the given values

$$\begin{aligned}\dot M&\approx\frac{0.1\cdot\pi\cdot0.29\cdot(6.37\cdot10^6)^3}{6.67\cdot10^{-11}\cdot5.97\cdot10^{24}}\ \mathrm{kg/s}\\&\approx6\cdot10^4\ \mathrm{kg/s}.\end{aligned}$$

In a billion years, $3.16\cdot10^{16}$ s, the mass lost is about $1.9\cdot10^{21}$ kg, more than one Earth ocean. In the youth of the star the radiation was more intense, and the loss greater; the estimate depends a great deal on the efficiency and on the composition of the atmosphere.
:::

::: esercizio The day on a planet in resonance [avanzato]
A planet in $3:2$ resonance rotates with a period $2P/3$, where $P$ is the orbital period. Show that the solar day, the interval between two noons, lasts $2P$, and calculate it for a planet with the period of Proxima b. How long is the solar day of a synchronous planet?
>>> soluzione
The solar day is $T=P_\text{rot}P/(P-P_\text{rot})$; with $P_\text{rot}=2P/3$ we obtain $T=(2P^2/3)/(P/3)=2P$. For $P=11.2$ days, the solar day lasts about $22.4$ days, with eleven days of light and eleven of darkness. For a synchronous planet $P_\text{rot}=P$ and the denominator becomes zero: the solar day is infinite, and the star never sets.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §4.1-4.3 (classes of stars, Hertzsprung-Russell diagram, stellar evolution) and §7.7-7.8 (habitable zone and exoplanets); the book precedes the discovery of the terrestrial planets around red dwarfs, and the observational data come from the following primary sources. Shaw describes class M stars as older stars and the sequence of the spectral classes as an evolutionary sequence, while the spectral class depends on the temperature fixed by the mass; he also places in the nineteenth century the Hertzsprung-Russell diagram, built between 1911 and 1913.

1. G. Laughlin, P. Bodenheimer, F. C. Adams, *The Astrophysical Journal* 482, 420 (1997): the life of red dwarfs on the main sequence.
2. G. Anglada-Escudé and co-workers, *Nature* 536, 437 (2016): the discovery of Proxima b.
3. M. Gillon and co-workers, *Nature* 542, 456 (2017); E. Agol and co-workers, *The Planetary Science Journal* 2, 1 (2021): the TRAPPIST-1 system.
4. C. D. Dressing, D. Charbonneau, *The Astrophysical Journal* 807, 45 (2015): the frequency of planets around red dwarfs.
5. B. Gladman and co-workers, *Icarus* 122, 166 (1996): tidal synchronisation times.
6. M. M. Joshi, R. M. Haberle, R. T. Reynolds, *Icarus* 129, 450 (1997): the atmospheres of planets in synchronous rotation; R. T. Pierrehumbert, *The Astrophysical Journal Letters* 726, L8 (2011): eyeball climates.
7. I. Ribas and co-workers, *Astronomy & Astrophysics* 596, A111 (2016): irradiation, rotation and water of Proxima b; I. Ribas and co-workers, *Astronomy & Astrophysics* 603, A58 (2017): the complete spectrum of Proxima Centauri.
8. W. S. Howard and co-workers, *The Astrophysical Journal Letters* 860, L30 (2018): the superflare of Proxima Centauri.
9. R. Luger, R. Barnes, *Astrobiology* 15, 119 (2015): loss of water and abiotic oxygen in the pre-main sequence.
10. K. J. Zahnle, D. C. Catling, *The Astrophysical Journal* 843, 122 (2017): the cosmic shoreline.
11. L. Kreidberg and co-workers, *Nature* 573, 87 (2019): LHS 3844b without an atmosphere.
12. T. P. Greene and co-workers, *Nature* 618, 39 (2023): the thermal emission of TRAPPIST-1b; S. Zieba and co-workers, *Nature* 620, 746 (2023): TRAPPIST-1c without a dense carbon dioxide atmosphere.
13. N. Espinoza and co-workers, A. Glidden and co-workers, *The Astrophysical Journal Letters* (2025): the transmission spectrum of TRAPPIST-1e.
