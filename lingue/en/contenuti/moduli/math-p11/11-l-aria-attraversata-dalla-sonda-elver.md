---
id: m11
titolo: The air crossed by the Elver probe
sottotitolo: A dialogue in front of the data of a probe that came down on its retrorockets alone, on the pressure that decreases with altitude; the canonical distribution applied to the molecules of the air, the scale height obtained with dimensions and with hydrostatic equilibrium, the mass of the atmosphere, the gases that do not separate and the limits of an atmosphere imagined in equilibrium
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: canonical distribution and partition function; microstates, multiplicity and entropy; dimensions and homogeneity of laws; first-order kinetics and half-life
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “Le dimensioni di una legge”, “Dal conteggio degli stati all’equilibrio” and “La distribuzione esponenziale delle energie”; the composition of the air beyond the carbon dioxide is a hypothesis of the estimate
---
## The scene {#scena}

The Elver probe had been launched from the colony {{colonia}} to study the atmosphere, and twenty-two years ago it lost contact with the base. The planet’s air is too thin for a parachute, and the probe came down slowed only by its retrorockets; its recorder went on working, noting pressure and temperature from an altitude of thirty kilometres down to the ground, where it measured {{pBar|2}} bar and {{Tc|0}} degrees. Gregorio Cavazzuti has recovered the data and shows them to Arcangelo Iacobelli and to Bonifacio Brugnoli, sitting beside the wreck of the probe.

## The dialogue {#dialogo}

**Arcangelo.** The pressure falls quickly going up. At ten kilometres the recorder marks about nine thousandths of a bar, a little less than a fifth of the value at the ground; at twenty kilometres less than two thousandths. It seems that every ten kilometres the pressure is divided by the same number.

**Gregorio.** It is, at least in the lower part. A quantity that is divided by the same factor at equal intervals is an exponential, like the dye in the greenhouses that lost the same fraction every hour. Here the variable is altitude instead of time.

**Arcangelo.** But why an exponential in particular?

**Gregorio.** Think of a single molecule of air. Its state includes its position, and so the altitude $z$, to which there corresponds a potential energy $mgz$. If the air is in equilibrium at temperature $T$, the canonical distribution says that the probability of finding the molecule in a state of energy $E$ is proportional to $e^{-E/(k_BT)}$. For the altitude it means that the density of the molecules decreases as $e^{-mgz/(k_BT)}$.

**Bonifacio.** And the pressure follows the density, if the temperature is the same at all altitudes.

**Gregorio.** Exactly. The pressure is written $p(z)=p_0e^{-z/H}$, with $H=k_BT/(mg)$. Multiplying numerator and denominator by Avogadro’s number, $H=RT/(Mg)$, where $M$ is the molar mass of the air.

**Arcangelo.** We could have arrived at $H$ with dimensions too, like the pendulum of the command node. The quantities are the thermal energy $k_BT$, the mass of the molecule and gravity, and the only length that can be built with these three is $k_BT/(mg)$.

**Gregorio.** Right, up to a numerical factor, which the canonical distribution fixes equal to one. Let’s do the sum. The air is three quarters carbon dioxide; if the rest is mainly nitrogen, the mean molar mass is about 0.040 kilograms per mole. With 232 kelvin and a gravity of 8.21 metres per second squared, $H\approx5.9$ kilometres.

**Bonifacio.** What is it on Earth?

**Gregorio.** With the Earth’s air and a temperature of 15 degrees, about 8.4 kilometres. Here the scale height is smaller: the air is heavier and colder, and gravity not very different.

**Arcangelo.** Is there another way of obtaining the same formula? I don’t trust a result found only once.

**Bonifacio.** There is the engineers’ way. Take a thin layer of air, of thickness $dz$. The pressure below must bear the weight of the layer plus the pressure above: $dp=-\rho g\,dz$. For an ideal gas the density is $\rho=pM/(RT)$. Substituting you have $dp/dz=-p\,Mg/(RT)$, which is precisely the equation of exponential decay, with altitude in place of time.

**Gregorio.** Two independent roads, one that counts the states of the molecules and one that balances the forces on a layer, arrive at the same scale height. It is a good sign that the model is consistent.

**Arcangelo.** Then I can check the data. At ten kilometres the model gives $0.050\cdot e^{-10/5.9}\approx0.0092$ bar, close to the value recorded. At thirty kilometres it gives about three ten-thousandths of a bar, but the recorder marks a lower value.

**Gregorio.** Because the temperature is not the same at all altitudes. The probe measured air that was colder and colder going up: at twenty kilometres more than seventy degrees below zero. Where the air is colder the scale height is smaller, and the pressure falls faster. The exponential with a single $H$ is an approximation for an atmosphere of uniform temperature; for the real data the thin layer is integrated altitude by altitude, with the temperature measured.

**Bonifacio.** One thing strikes me. The pressure at the ground is the weight of the column of air above one square metre. With 5000 pascals and our gravity that is about 610 kilograms of air per square metre.

**Gregorio.** On Earth it is more than ten thousand. It is one of the reasons why the probe came down on its retrorockets. There is little air to push against, and a parachute would have braked too little.

**Arcangelo.** If every molecule follows the canonical distribution with its own mass, the heavier molecules should stay lower down. Carbon dioxide and nitrogen should have different scale heights.

**Gregorio.** In the model, yes: about 5.3 kilometres for carbon dioxide and 8.4 for nitrogen. Going up, the air should become richer and richer in nitrogen. But the probe measured the same composition from thirty kilometres down to the ground.

**Arcangelo.** Then the model is wrong?

**Gregorio.** The model describes still air in equilibrium. Real air is stirred by winds and turbulent motions, much faster than the slow separation by gravity. The separation of the gases appears only very high up, where the air is so rarefied that the stirring can no longer counter it. The canonical distribution holds for a system in equilibrium, and as regards composition the lower atmosphere is far from it.

**Bonifacio.** I still have a question about the counting. Why do the molecules distribute themselves with that exponential factor in particular?

**Gregorio.** Because the air exchanges energy with the whole planet, which acts as an environment at a fixed temperature. Among all the possible distributions of the molecules over the altitudes, the canonical one makes the free energy smallest: it balances the tendency to stay low, where the energy is smaller, with the enormous number of ways in which the molecules can be distributed high up. A column of air all squashed to the ground would have the lowest energy and very few ways of being realised.

## What remains {#resta}

The dialogue connects three tools of the path. The canonical distribution explains the exponential form of the pressure; dimensional analysis indicates which length can govern it; the balance of forces on a thin layer confirms the result with an independent argument. The probe’s data also show where the model gives way: the temperature changes with altitude, and the composition stays uniform because the stirring is faster than the equilibrium. The scale height remains in any case the number from which to start for any calculation about the planet’s atmosphere.

## To take up the dialogue again {#esercizi}

::: esercizio The pressure at fifteen kilometres [base]
With the isothermal model and $H=5.9$ kilometres, work out the pressure at 15 kilometres and the altitude at which the pressure is a tenth of that at the ground.
>>> soluzione
$p=0.050\,e^{-15/5.9}\approx0.0039$ bar. The pressure is a tenth of the value at the ground when $e^{-z/H}=0.1$, that is $z=H\ln10\approx13.6$ kilometres.
:::

::: esercizio The mean altitude of a molecule [medio]
In the isothermal model the altitude of a molecule follows an exponential distribution with density proportional to $e^{-z/H}$. Show that the mean altitude is $H$.
>>> soluzione
The normalised density is $\frac1He^{-z/H}$ for $z\ge0$. The mean is $\int_0^\infty\frac zHe^{-z/H}dz=H\int_0^\infty ue^{-u}du=H$, with the substitution $u=z/H$ and the integral $\int_0^\infty ue^{-u}du=1$.
:::

::: esercizio A warmer planet [medio]
If the mean temperature of the atmosphere rose from 232 to 260 kelvin, with the same composition and the same pressure at the ground, how would the scale height and the pressure at ten kilometres change?
>>> soluzione
The scale height is proportional to the temperature: $5.9\cdot260/232\approx6.6$ kilometres. The pressure at ten kilometres would become $0.050\,e^{-10/6.6}\approx0.011$ bar, against 0.0092: warmer air extends higher up.
:::
