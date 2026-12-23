---
id: m02
titolo: Weighing under water
sottotitolo: Archimedes’ principle, floating and the measurement of density by immersion in the spring of {{pianeta}}
tipo: capitolo
livello: applica
minuti: 50
luogo: raro:sorgente, sito:stazione
concetti: Archimedes' principle; floating and relative density; measuring the density of solids and liquids; density of gases; units of measurement and conversions
fonti: Archimedes, On Floating Bodies, book I, in the translation by T. L. Heath, The Works of Archimedes, Cambridge University Press, 1897; OIML R 111-1, Weights of classes E1, E2, F1, F2, M1, M1-2, M2, M2-3 and M3, 2004, for the correction of the buoyancy of air; Book of the galaxy, chapter “Matter, properties and density”, paragraph “Archimedes’ method”
c-vs: 0.4
c-ws: 2.65*vs*g
c-bw: 0.9972*vs*g
c-wa: ws-bw
c-rs: ws/(ws-wa)*0.9972
c-fi: 917/997.2*100
c-fb: 917/1025*100
c-co2p: 100*co2
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
c-corr: rair*(1/997.2-1/8000)*100
c-dm: corr*10
c-bt: 1.6*1.2*0.4
c-hd: 0.12
c-mh: 1000*0.9972*hd*0.08
c-dr: hd*0.08/50*0.9972
---
## A stone in the spring {#sasso}

Beside the hot spring closest to {{colonia}}, Agnese Corvino has hung a dynamometer from a tripod and hooked onto it a stone tied with a thin thread. The dynamometer shows a force; when the stone is immersed in the water of the pool, the reading decreases. The students notice that the stone seems to have become lighter, and this is precisely the question of the lesson: what has changed, and what can be learned about the stone from the difference between the two readings.

The answer lies in the principle that bears the name of Archimedes, the mathematician of Syracuse who lived in the third century BC. In the first book of the treatise *On Floating Bodies* Archimedes proves that a solid heavier than the fluid, when immersed in it, sinks to the bottom, and that in the fluid it becomes lighter by an amount equal to the weight of the fluid that occupies its own volume. The principle holds for liquids and for gases, on any planet.

## Where the buoyant force comes from {#spinta}

In a fluid at rest the pressure grows with depth, because every layer supports the weight of the layers above. For a liquid of density $\rho_f$ the increase in pressure between two levels separated by a height $h$ is

$$\Delta p = \rho_f\, g\, h .$$

An immersed body therefore receives a greater pressure on its lower face than on its upper one. For a cube of side $\ell$ the difference in force between the two faces is $\rho_f g \ell \cdot \ell^2 = \rho_f g V$, directed upwards; the forces on the side faces cancel in pairs. The reasoning extends to bodies of any shape with an argument that Simon Stevin made famous at the end of the sixteenth century: if in place of the body there were a portion of the same fluid, it would stay in equilibrium, so the pressure forces on its surface would exactly balance its weight. The pressure forces depend only on the shape of the surface, and stay the same when the fluid is replaced by the body. The buoyant force is therefore

$$S = \rho_f\, g\, V_{\mathrm{in}} ,$$

where $V_{\mathrm{in}}$ is the immersed volume. The buoyant force depends on the density of the fluid and on the immersed volume; the density and the shape of the body do not appear in it.

## The apparent weight and the density of the stone {#densita-sasso}

Agnese’s dynamometer measures in air the weight of the stone, $P = \rho_s g V$, and in water the apparent weight, that is the weight reduced by the buoyant force:

$$P_{\mathrm{app}} = (\rho_s - \rho_f)\, g\, V .$$

For a stone made of {{vs|1}} litres of granite, with a density of 2.65 grams per cubic centimetre, the dynamometer shows {{ws|2}} newtons in air. Immersed in the water of the spring, which at {{Tc|0}} degrees has a density of 0.9972 grams per cubic centimetre, the stone receives a buoyant force of {{bw|2}} newtons, and the dynamometer drops to {{wa|2}} newtons.

From the two readings the density is obtained without measuring the volume. The ratio between the weight in air and the loss of weight in water is

$$\frac{P}{P - P_{\mathrm{app}}} = \frac{\rho_s g V}{\rho_f g V} = \frac{\rho_s}{\rho_f} ,$$

because volume and gravity cancel. With the numbers of the stone the ratio gives a density of {{rs|2}} grams per cubic centimetre. The method has two advantages. It works with stones of irregular shape, whose volume would be hard to measure with a ruler. Moreover it does not depend on the planet’s gravity: a dynamometer calibrated on Earth, which on {{pianeta}} shows forces wrong by a few per cent, still gives the right ratio, because the calibration error multiplies both readings.

## Floating {#galleggiamento}

A body less dense than the fluid, released underwater, rises, because the buoyant force on the fully immersed body exceeds its weight. When it reaches the surface it partly emerges, and the immersed volume decreases until the buoyant force equals the weight. At equilibrium

$$\rho_f\, g\, V_{\mathrm{in}} = \rho_c\, g\, V \quad\Rightarrow\quad \frac{V_{\mathrm{in}}}{V} = \frac{\rho_c}{\rho_f} .$$

The immersed fraction is the ratio between the density of the body and that of the fluid, called relative density. Here too gravity disappears: a piece of ice floats with the same fraction submerged on Earth and on {{pianeta}}. Ice, with a density of 0.917 grams per cubic centimetre, floats in fresh water at {{Tc|0}} degrees with {{fi|1}}% of its volume below the surface; in salt water with a density of 1.025, like that of the Earth’s seas, the fraction drops to {{fb|1}}%.

For a hollow body, such as a boat or a closed drum, what counts is the average density, that is the total mass divided by the external volume. An empty steel drum floats, even if steel is almost eight times denser than water, because its volume includes the air inside. A raft measuring 1.6 by 1.2 metres, with a maximum draught of 40 centimetres, displaces at most {{bt|3}} cubic metres of water: the total mass of the raft and its load cannot exceed about {{bt|3}} tonnes, whatever the gravity of the planet.

## A stone as a standard for liquids {#liquidi}

The same dynamometer also measures the density of a liquid, by turning the reasoning round. As a standard one uses a heavy, inert body, for example a weighted glass cylinder, and weighs it three times: in air, immersed in water and immersed in the liquid under study. The two losses of weight are the buoyant forces of the two liquids on the same volume, and their ratio is the ratio between the densities:

$$\frac{\rho_{\mathrm{liq}}}{\rho_{\mathrm{water}}} = \frac{P - P_{\mathrm{liq}}}{P - P_{\mathrm{water}}} .$$

If the cylinder loses 0.98 newtons in water and 1.15 newtons in a nutrient solution, the solution has a relative density of $1.15/0.98 \approx 1.17$. Once again gravity and the volume of the standard cancel, and the measurement requires just a well-made dynamometer and a reference liquid. The standard must be dense enough to sink in all the liquids to be compared, and chemically inert, because a body that dissolves or soaks up liquid changes volume during the measurement. This is why glass and noble metals are preferred to porous stones.

## The hydrometer {#areometro}

Floating also offers a quick way of measuring the density of a liquid. The hydrometer is a glass cylinder weighted at the bottom and ending at the top in a thin graduated stem. Immersed in the liquid, it sinks until the immersed volume displaces a mass of liquid equal to its own mass. In a denser liquid it sinks less, and the surface of the liquid meets the stem lower down; the scale on the stem, calibrated with liquids of known density, is read directly in grams per millilitre.

The sensitivity depends on the cross-section of the stem. If the stem has a cross-section of 0.08 square centimetres, a stretch of {{hd|2}} centimetres, a little more than a millimetre, corresponds to a volume of about one hundredth of a millilitre and to about {{mh|1}} milligrams of liquid displaced. For a hydrometer with an immersed volume of 50 millilitres, that millimetre of stem separates two densities that differ by about {{dr|5}} grams per millilitre. A thinner stem lengthens the scale and makes the reading more precise, at the price of a narrower measuring range. Wanjiru Kamau, in the colony’s greenhouses, uses two hydrometers: one for the dilute nutrient solutions, one for the concentrates.

## The buoyancy of air on balances {#aria}

Air too is a fluid, and pushes upwards every object placed on a balance. Usually the effect is negligible, but in the most accurate measurements of mass it has to be corrected, and on {{pianeta}} it has a different value from the Earth’s. The colony’s air, with {{co2p|0}}% of carbon dioxide and a pressure of {{pBar|2}} bar, has a density of about {{rair|3}} kilograms per cubic metre.

When a litre of water is weighed on a balance calibrated with steel masses, with a density of about 8000 kilograms per cubic metre, the water receives a much greater buoyant force from the air than the standard masses do, because it occupies a volume eight times larger. The true mass of the water exceeds the one read by a fraction equal to

$$\rho_{\mathrm{air}}\left(\frac{1}{\rho_{\mathrm{water}}} - \frac{1}{\rho_{\mathrm{steel}}}\right) \approx {{corr|3}}\% ,$$

that is by about {{dm|1}} grams per litre. A correction of this order matters for the calibration of volumetric vessels and for measurements of density with four or five significant figures; for the daily work of the laboratory it stays below the uncertainty of the other measurements. International standards on standard masses, such as recommendation R 111 of the International Organization of Legal Metrology, prescribe how to carry out this correction.

## Check questions {#controllo}

::: esercizio The lighter stone [base]
A dynamometer shows 12.0 newtons for a stone in air and 7.5 newtons with the stone immersed in the water of the spring, with a density of 0.997 grams per cubic centimetre. What is the density of the stone? Does one need to know the gravity of {{pianeta}}?
>>> soluzione
The loss of weight, 4.5 newtons, is the buoyant force, that is the weight of the water displaced. The ratio $12.0/4.5 \approx 2.67$ is the relative density of the stone with respect to water, so the density is about $2.67 \times 0.997 \approx 2.66$ grams per cubic centimetre. Gravity is not needed, because it appears in both readings and cancels in the ratio. Anyone who divides the readings by $g$ before taking the ratio obtains the same result with a useless step.
:::

::: esercizio Ice in the brine [base]
An ice cube floats in a brine of the greenhouses and has 80% of its volume submerged. What is the density of the brine?
>>> soluzione
The immersed fraction is the ratio between the densities: $0.917/\rho_f = 0.80$, from which $\rho_f \approx 1.15$ grams per cubic centimetre. An immersed fraction smaller than that in fresh water always points to a denser liquid.
:::

::: esercizio The golden crown [medio]
A crown of 1000 grams, weighed in water, loses the weight of 60 grams of water. Gold has a density of 19.3 grams per cubic centimetre and silver of 10.5. Is the crown pure gold?
>>> soluzione
The crown displaces 60 grams of water, hence about 60 cubic centimetres, and has a density of about $1000/60 \approx 16.7$ grams per cubic centimetre. A pure gold crown of 1000 grams would occupy a mere 51.8 cubic centimetres; the greater volume points to the presence of a less dense metal, such as silver. The immersion method reveals the difference without melting the crown.
:::
