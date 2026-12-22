---
id: m06
titolo: The body that dug the Miqua crater
sottotitolo: An estimate of the mass and energy of the body that dug a recent crater in the ice, and of the law that links the energy to the diameter, obtained with dimensional analysis; the equivalent in explosive, the constant calibrated on the crater itself, the comparison with the Earth, the formation time and the limits of a law with a single dimensionless group
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: dimensionless groups and Buckingham's theorem; dimensions and homogeneity of laws; similarity and Reynolds number; orbital energy, vis-viva and the law of periods
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “Le dimensioni di una legge”, “Gli esponenti formano un sistema lineare” and “Energia ed eccentricità”; the densities of the body and of the ice are typical values assumed for the estimate
---
## An edge that is still sharp {#cratere}

The Miqua crater opens in the ice a few kilometres from the colony {{colonia}}: it is 69 metres wide and 7 deep, and its edge is still sharp, a sign that the impact is recent. Around the edge the class collects small metallic fragments of iron and nickel. Gregorio Cavazzuti takes Tecla Pedrazzini’s class there with two questions. How large was the body that dug the crater, and how much energy did it carry? And if another body fell tomorrow, how wide would its crater be? To answer, few data and many estimates are needed, and dimensional analysis does the main part of the work.

## The minimum speed {#velocita}

A body that arrives from far away and falls onto the planet reaches the ground at least at the escape velocity, 9.4 kilometres per second: it is the speed that it would have acquired by falling from infinite distance starting from rest, by the conservation of energy. Its kinetic energy per kilogram is therefore at least $\frac12v^2\approx44$ megajoules, about ten times the energy released by a kilogram of TNT. The planet’s air, with a pressure of {{pBar|2}} bar, is too thin to slow appreciably a body of a few metres, which reaches the ground with almost all its speed. Bodies that come from orbits around the star usually arrive faster, because to the planet’s escape velocity is added the relative one between the two orbits; the estimate with the minimum value therefore gives a lower limit for the energy.

## The mass and the energy {#energia}

Geologists use an empirical rule: an impact digs a cavity about twenty times as wide as the body that produces it. For the Miqua crater the body therefore measured around 3.5 metres. If it was of iron and nickel, as the fragments suggest, its density was close to 7800 kilograms per cubic metre, and a sphere 3.5 metres in diameter has a volume of about $\frac\pi6\cdot3.5^3\approx22.4$ cubic metres. The mass is therefore about 175 tonnes, and the kinetic energy at the impact at least
$$E\approx\tfrac12\cdot1.75\cdot10^5\ \mathrm{kg}\cdot(9.36\cdot10^3\ \mathrm{m/s})^2\approx7.7\cdot10^{12}\ \mathrm J.$$
A tonne of TNT conventionally releases $4.184\cdot10^9$ joules, and the impact is therefore equivalent to about 1.8 kilotons of explosive. Arcangelo Iacobelli notes that an error of 20 per cent on the diameter of the body becomes an error of 70 per cent on the mass, because the volume grows with the cube; for an estimate it will do, but the number should be given with only one safe significant digit.

## A law with a single group {#legge}

For the second question Gregorio proposes a simple model: let the diameter $D$ of the crater depend only on the energy $E$ of the impact, on the density $\rho$ of the ice struck and on gravity $g$, which determines how much work is needed to lift the material dug out. The dimensions are $[E]=ML^2T^{-2}$, $[\rho]=ML^{-3}$, $[g]=LT^{-2}$ and $[D]=L$. The quantities are four and the matrix of the dimensions has rank three, so there is a single dimensionless group. Looking for $D^aE^b\rho^cg^d$ without dimensions, the mass gives $b+c=0$, the time $-2b-2d=0$, the length $a+2b-3c+d=0$. With $a=1$ we obtain $b=-1/4$, $c=1/4$, $d=1/4$, and the law must have the form
$$D=K\left(\frac E{\rho g}\right)^{1/4},$$
with $K$ a pure number. It is a remarkable result: the diameter grows only with the fourth root of the energy. An impact sixteen times as energetic produces a crater twice as wide.

## The constant calibrated on the crater {#costante}

The value of $K$ stays outside dimensional analysis, and can be estimated with the crater itself. With $E\approx7.7\cdot10^{12}$ joules, a density of the ice of about 920 kilograms per cubic metre and $g=8.21$ metres per second squared, the quantity $(E/\rho g)^{1/4}$ is about 180 metres. The diameter observed, 69 metres, gives $K\approx0.39$. With this constant the class can predict the crater of another impact in the same ice: an iron body of 7 metres, with eight times the mass and the same speed, would produce a crater $69\cdot8^{1/4}\approx116$ metres wide.

The law also allows a comparison between planets. The same body, at the same speed, on equal ice but with the Earth’s gravity, would dig a crater smaller by a factor $(8.21/9.81)^{1/4}\approx0.96$: about 66 metres. The planet’s reduced gravity widens the craters, but only a little, because it enters with the fourth root. Arcangelo observes that the impact speed on Earth would be greater, however, at least 11.2 kilometres per second, and the energy would grow by about 43 per cent; the correct comparison requires all the quantities that change to be changed.

## The formation time {#tempo}

Dimensional analysis also gives an estimate of the time that the crater takes to form. The material dug out is thrown upwards and falls back under the action of gravity, and with the diameter and gravity a single time can be built: $\sqrt{D/g}=\sqrt{69/8.21}\approx2.9$ seconds. The crater therefore forms in a few seconds, the time of a ballistic flight of the fragments. Here too an unknown numerical factor separates the estimate from the true value, but the order of magnitude is reliable: a crater of seventy metres takes much longer than a thousandth of a second to form, and much less than a minute.

## What the estimate neglects {#limiti}

Gregorio lists the hypotheses hidden in the law. Does the diameter really depend only on the energy? Two bodies with the same energy, one small and extremely fast and one large and slow, transfer different amounts of momentum to the ice, and the depth at which they deposit the energy changes. Planetary scientists use laws with more dimensionless groups and with exponents a little different from a quarter, calibrated on laboratory experiments and on explosions. For small craters the strength of the material counts too, which the model ignores; for very large craters the walls collapse and the final crater is wider and shallower than the one dug initially. For a crater of seventy metres in ice the gravity law remains a reasonable first approximation, and the constant calibrated on a real crater partly absorbs its defects; using it for very different craters would require new calibrations.

## To check the estimate {#esercizi}

::: esercizio The TNT equivalent [base]
A body of 50 tonnes strikes the planet at 9.4 kilometres per second. To how many tonnes of TNT is the impact equivalent?
>>> soluzione
The energy is $\frac12\cdot5\cdot10^4\cdot(9.4\cdot10^3)^2\approx2.2\cdot10^{12}$ joules, that is about $2.2\cdot10^{12}/4.184\cdot10^9\approx530$ tonnes of TNT.
:::

::: esercizio The crater of a smaller body [medio]
With the law $D=K(E/\rho g)^{1/4}$ and the constant calibrated on the Miqua crater, how wide would the crater produced by an iron body of 1.75 metres be, that is of half the diameter, at the same speed?
>>> soluzione
The mass, and so the energy, becomes an eighth. The diameter is multiplied by $(1/8)^{1/4}\approx0.59$: about 41 metres.
:::

::: esercizio The group with the speed [medio]
Suppose that the diameter depends on the mass $m$ and on the speed $v$ of the body separately, as well as on $\rho$ and $g$. How many dimensionless groups are there? Write two.
>>> soluzione
The quantities are five, $D$, $m$, $v$, $\rho$, $g$, with rank three: the groups are two. One choice is $\Pi_1=D(\rho/m)^{1/3}$, the ratio between the diameter of the crater and a size of the body, and $\Pi_2=gm^{1/3}/(\rho^{1/3}v^2)$, which compares gravity with the inertia of the impact. The law has the form $\Pi_1=F(\Pi_2)$, and the function $F$ has to be found with experiments.
:::
