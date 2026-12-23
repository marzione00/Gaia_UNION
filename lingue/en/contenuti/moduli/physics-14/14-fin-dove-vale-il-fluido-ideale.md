---
id: m14
titolo: How far the ideal fluid holds
sottotitolo: Among the ruins of the camp of the first expedition, the crew’s fault log becomes the occasion for listing the assumptions of the ideal fluid and estimating where they give way, from viscosity to the compressibility of air, from cavitation in pumps to surface tension in thin tubes, as far as the fluids that obey no fixed viscosity
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:spedizione
concetti: limits of the ideal fluid; Bernoulli's equation; viscosity; Reynolds number; laminar and turbulent flow; absolute and gauge pressure
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs “Fluids: pressure, floating and ideal motion” and “Fluids in motion: applications of Bernoulli’s equation”; the log of the expedition is invented
c-cs: sqrt(1.32*8.314*T/(co2*0.044+(1-co2)*0.028))
c-m3: 0.3*sqrt(1.32*8.314*T/(co2*0.044+(1-co2)*0.028))
c-ch: 2*0.072/(1000*g*0.0005)*100
c-ce: 2*0.072/(1000*9.81*0.0005)*100
c-vc: sqrt(2*(pPa-3000)/1000)
---
## The fault log {#registro}

The camp of the first expedition stands on a sand terrace above the mouth of the river, a few kilometres from {{colonia}}. The concrete platforms of the modules remain, a rusty drilling tower and a small roofless shed, where the crew had their workshop. In the shed, years ago, the fault log was found, a notebook in which the expedition’s engineer wrote down every machine that broke and the cause that could be identified. Lieke Vermeulen considers it the most instructive document in the colony, and reads it with Jonah Petrakis sitting on the base of the tower.

Four faults in the log concern fluids, and each of them corresponds to an assumption of the ideal fluid that, in that machine, had ceased to hold.

## First assumption: no friction {#attrito}

The first fault is the most ordinary. The pump that carried water from the river to the camp, chosen with Bernoulli’s equation to overcome the twenty metres of height of the terrace, proved inadequate: the water arrived at the top with a trickle of pressure. The engineer had forgotten the friction losses in the two hundred metres of pipe, which in a turbulent pipe, at the chosen velocity, consumed almost half of the pressure of the pump.

Viscosity is the assumption of the ideal fluid that fails most often, and its importance is measured with the Reynolds number. For large Reynolds numbers, as in a water pipeline or around a car, friction is concentrated in a thin layer near the walls, the boundary layer, and outside it the fluid behaves almost like an ideal fluid; for this reason Bernoulli’s equation works well far from the walls and badly in long pipes. For small Reynolds numbers, as in blood capillaries or in dripping honey, viscosity dominates everywhere, and Bernoulli’s equation becomes useless.

## Second assumption: no compression {#compressione}

The second fault concerns a reconnaissance drone, built to fly fast above the plain. The log notes that its velocity indicator, a Pitot tube, gave values that were higher and higher than the true ones as the velocity grew, and that beyond one hundred metres per second the error exceeded one per cent, enough to be wrong by some kilometres about the estimated position after an hour of flight.

The cause was the compressibility of air. In front of the Pitot tube the air that stops is compressed, and its density grows; the formula of the incompressible fluid, which uses a fixed density, is wrong. The error depends on the ratio between the velocity and that of sound, the Mach number, and grows with its square. For Mach numbers below 0.3 the density changes by less than five per cent, and a gas can be treated like a liquid; beyond this the corrections become necessary, and beyond the speed of sound shock waves appear.

In the planet’s air, heavy and rich in carbon dioxide, sound is slower than on Earth: it travels at about {{cs|0}} metres per second, against about 343 in the Earth’s air. The limit of a Mach number of 0.3 therefore corresponds to about {{m3|0}} metres per second, and the expedition’s drone, at one hundred metres per second, exceeded it.

## Third assumption: a fluid that stays liquid {#cavitazione}

The third fault is the most spectacular. After a few weeks of operation, the impeller of the drill’s pump, a bronze wheel with curved blades, appeared corroded as if it had been hammered by tiny punches, with its surface covered in craters. The pump, moreover, made a noise like gravel.

It was cavitation. In the areas where the water accelerates most, on the back of the blades, Bernoulli’s equation predicts that the pressure falls; if it drops below the vapour pressure of water, about three kilopascals at the temperature of the river, the water boils cold and vapour bubbles form. When the bubbles pass into an area of higher pressure, they implode in a few thousandths of a second, producing microjets and pressure waves that erode the metal. For water that starts from the planet’s atmospheric pressure, the pressure at the fastest point falls to the vapour pressure, in Bernoulli’s model, when the local velocity reaches about

$$v = \sqrt{\frac{2(p_\text{atm} - p_\text{vap})}{\rho}} \approx {{vc|1}}\ \text{m/s},$$

a velocity that the back of the blades of a pump easily reaches. Bernoulli’s equation, applied consistently, thus predicts its own failure: where it gives a pressure below the vapour pressure, the fluid ceases to be a homogeneous liquid.

## Fourth assumption: a fluid without surfaces {#superfici}

The fourth fault concerns the laboratory. To measure out the reagents, the crew used glass tubes of one millimetre, and the measured volumes were always different from those calculated with Stevin’s law: the water climbed in the thin tubes higher than the level of the container. It is capillarity, due to surface tension, the tendency of the surface of a liquid to behave like a stretched membrane. In a glass tube one millimetre in diameter water climbs, on the planet, by about {{ch|1}} centimetres, a little more than on Earth, where it would climb by about {{ce|1}} centimetres. Stevin’s law and Bernoulli’s equation ignore surfaces, and on millimetre scales surface tension becomes comparable to weight.

## Fluids that escape the definition {#strani}

The log contains one last note, without a fault: the drilling mud, a mixture of clay and water pumped into the drill, escaped any description with a fixed viscosity. At rest, it was almost solid, and held the debris of the drill without letting it sink; stirred, it flowed like a liquid. It is a non-Newtonian fluid, whose viscosity depends on how rapidly it is deformed. Many common fluids belong to this group: paints, ketchup, wet sand, in part blood as well. For them the viscosity in a handbook is only a starting point.

## The balance {#bilancio}

Lieke sums up the lesson in a sentence that Jonah copies into his notebook: the ideal fluid is a good model when the fluid is fast enough to make viscosity negligible far from the walls, slow enough to stay incompressible, at a pressure high enough to stay liquid, and in containers large enough to make surfaces negligible. Much of fluid engineering consists in recognising which of these conditions fails first.

## Check questions {#controllo}

::: esercizio Sound in heavy air [medio]
Why does sound travel more slowly in the planet’s air than in the Earth’s air, although the temperature is similar?
>>> soluzione
The speed of sound in a gas is $\sqrt{\gamma RT/M}$. The molar mass of the planet’s air, about 39 g/mol, is greater than the Earth’s, about 29, and the ratio $\gamma$ too is a little smaller for carbon dioxide: both effects reduce the speed.
:::

::: esercizio The pump at the top [avanzato]
Why does a pump drawing water from a deep well cavitate more easily than a submersible pump?
>>> soluzione
Because at the inlet of the suction pump the pressure is already low, reduced by the height of the column drawn up, and a small acceleration on the back of the blades is enough to bring it below the vapour pressure. In a submersible pump the inlet is at the pressure of the bottom of the well, higher than atmospheric pressure.
:::
