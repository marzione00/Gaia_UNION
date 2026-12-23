---
id: m02
titolo: The gas equation
sottotitolo: Field chapter at the weather station, where a closed bag taken out of the airlock swells until it bursts and a sounding balloon rises in the thin air, on the laws of Boyle, of Charles and of Gay-Lussac, on the mole and Avogadro’s number, on the ideal gas equation and on the partial pressures of a mixture
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: gas laws; ideal gas equation; mole and Avogadro's number; partial pressures; barometric distribution; temperature scales
fonti: Book of the galaxy, chapter “Ideal gases”, paragraphs “Temperature and the zeroth law” and “Kinetic theory of gases”; A. Avogadro, “Essai d’une manière de déterminer les masses relatives des molécules élémentaires des corps”, Journal de physique 73 (1811); J. Dalton, on mixtures of gases, Memoirs of the Literary and Philosophical Society of Manchester 5 (1802)
c-fx: 100000/pPa*T/293
c-ni: 100000/(8.314*293)
c-no: pPa/(8.314*T)
c-mo: pPa/(8.314*T)*(co2*0.044+(1-co2)*0.028)*1000
c-mm: (co2*0.044+(1-co2)*0.028)*1000
c-nl: 100000*0.001/(1.381e-23*293)/1e22
c-pc: co2*pPa/1000
c-H: 8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000
c-p10: pPa/100*exp(-10/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000))
c-rn: 100000/(8.314*293)/(pPa/(8.314*T))
c-rd: 100000*0.029/(8.314*293)/(pPa/(8.314*T)*(co2*0.044+(1-co2)*0.028))
c-pr: round(co2*pPa/(420e-6*101325)/10)*10
c-vb: 2*pPa/(pPa*exp(-10/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000)))
---
## The bag that burst {#sacchetto}

The weather station of {{colonia}} is a sealed module on a ridge of rock above the pack ice, with an aerial, an anemometer and a small ramp from which Mateo Iturriaga launches his sounding balloons. Oluwaseun Adeyemi arrives there one morning with an experiment in mind. He takes a plastic bag, inflates it to a quarter of its capacity in the air of the module, closes it with a tight knot and takes it with him into the airlock. As the airlock is emptied, the bag swells, grows taut, and before the outer door opens it bursts with a sharp crack.

Mateo laughs and explains to him that every newcomer does the same experiment, once. The explanation requires the gas laws.

## Three laws {#leggi}

The state of a certain quantity of gas is described by three quantities: the pressure $p$, the volume $V$ and the temperature $T$. Between the seventeenth and the nineteenth centuries, by measuring them two at a time while the third stayed constant, physicists found three simple relations for rarefied gases.

The first is Boyle’s law, of 1662: at constant temperature, the product of the pressure and the volume stays constant, $pV = \text{constant}$. If the pressure is halved, the volume doubles. It is the law of Oluwaseun’s bag.

The second is Charles’s law, studied by the French physicist Jacques Charles around 1787 and published by Joseph Louis Gay-Lussac in 1802: at constant pressure, the volume of a gas is proportional to the absolute temperature, $V \propto T$. A balloon inflated in the warm deflates a little in the cold.

The third is Gay-Lussac’s law, or Amontons’s: at constant volume, the pressure is proportional to the absolute temperature, $p \propto T$. It is the law of the gas thermometer.

The three laws can be summed up in one: for a fixed quantity of gas, the ratio $pV/T$ stays constant.

## The bag, done again with numbers {#conto}

Oluwaseun does the calculation again. In the module the air is at about 100 kPa and 293 K; outside, at {{pBar|3}} bar and {{T|0}} K. If the bag, being closed, always contains the same air, the ratio $pV/T$ stays the same, and the final volume is

$$V_2 = V_1\,\frac{p_1}{p_2}\,\frac{T_2}{T_1} \approx {{fx|0}}\,V_1.$$

A bag a quarter full ought to become more than five times larger than its full volume: the plastic gives way long before that. The cold outside reduces the expansion a little, but the difference in pressure dominates. It is the reason why in the colony every container that passes through the airlock is either rigid or open, and why the settlers’ suits are pressure vessels, built to withstand the difference between the gas that they contain and the thin air outside.

## The mole and Avogadro’s number {#mole}

The three laws concern a fixed quantity of gas. To compare different quantities one last idea is needed, which the Piedmontese physicist Amedeo Avogadro proposed in 1811: equal volumes of different gases, at the same temperature and pressure, contain the same number of molecules. A litre of carbon dioxide and a litre of nitrogen, in the same conditions, have the same number of molecules, even though the first weighs more than the second.

To count molecules chemists use the [mole](unit:physics-18#s-6-6), a quantity that contains a fixed number of particles, Avogadro’s number, $N_A = 6.022 \times 10^{23}$. Since 2019, in the International System, this number has been fixed exactly by definition. One mole of a substance has a mass in grams equal to its molecular mass: 44 grams for carbon dioxide, 28 for nitrogen, 32 for oxygen. The planet’s air, almost all carbon dioxide, has a molar mass of about {{mm|1}} grams per mole; that of the modules, similar to the Earth’s air, about 29.

## The ideal gas equation {#equazione}

The gas laws and Avogadro’s hypothesis come together in a single equation, the [ideal gas equation](unit:physics-18#s-6-6):

$$pV = nRT,$$

where $n$ is the number of moles and $R = 8.314$ J/(mol·K) is the gas constant, the same for all gases. The equation can also be written by counting the molecules, $pV = Nk_BT$, with Boltzmann’s constant $k_B = R/N_A = 1.381 \times 10^{-23}$ J/K.

The equation makes it possible to calculate how much gas there is in a volume. In the air of the modules, at 100 kPa and 293 K, a cubic metre contains about {{ni|1}} moles; a litre, about {{nl|2}} × 10²² molecules. Outside, in the planet’s air, a cubic metre contains just {{no|2}} moles, about {{mo|0}} grams of gas: the low pressure outweighs the cold. The air outside contains about {{rn|0}} times fewer molecules per cubic metre than that of the modules; in mass the difference drops to about {{rd|0}} times, because every molecule of carbon dioxide weighs more than an average molecule of the Earth’s air.

The gas described by the equation is called ideal: it is made of point-like molecules that do not attract one another and collide only elastically. Real gases behave in this way when they are rarefied and far from condensation. The planet’s air, rarefied and far from the temperature at which carbon dioxide turns to frost, does so excellently.

## Partial pressures {#parziali}

In a mixture of ideal gases, each gas behaves as if it occupied the whole volume by itself. The pressure that it would exert by itself is called its partial pressure, and the total pressure is the sum of the partial pressures: it is the law that the English chemist John Dalton stated at the beginning of the nineteenth century. The partial pressure of a gas is equal to the total pressure multiplied by the fraction of its molecules out of the total.

In the colony’s modules oxygen is about a fifth of the molecules, and its partial pressure is about 21 kPa, as at sea level on Earth. How much oxygen enters the settlers’ blood depends on this partial pressure; the percentage, by itself, says little. Outside, carbon dioxide has a partial pressure of about {{pc|2}} kPa, almost the whole pressure of the planet’s air: about {{pr|0}} times more than it has in the Earth’s air, where it is a small fraction of a much higher pressure.

## The sounding balloon {#pallone}

Every day Mateo launches a sounding balloon, a latex envelope inflated with helium that carries a small package of instruments up into the air. The balloon rises because it is lighter than the air that it displaces, and as it rises it meets more and more rarefied air. For an atmosphere at constant temperature the pressure falls exponentially with altitude, with a scale height $H = RT/(Mg)$ that on the planet is about {{H|1}} km. At an altitude of ten kilometres the pressure has dropped to about {{p10|1}} hectopascals.

The balloon expands as it rises: the helium inside, at a pressure almost equal to that outside, increases in volume as the outside pressure falls, according to Boyle’s law corrected for the temperature. A balloon launched with two cubic metres of helium occupies about {{vb|0}} of them at ten kilometres, if the temperature stays the same. The latex stretches as far as it can, then gives way, and the package of instruments comes back down with a small parachute. The altitude at which the balloon bursts depends on how far the latex can stretch, and it is one of the data that Mateo writes down at every launch.

## Gay-Lussac in a balloon {#gaylussac}

Among the first to take scientific instruments up in a balloon was Gay-Lussac himself. In August 1804, together with the physicist Jean-Baptiste Biot, he went up in a hydrogen balloon to measure the Earth’s magnetic field at altitude; the following month he repeated the flight alone and went above seven thousand metres. He carried thermometers, barometers and empty flasks, which he opened at altitude and closed again to bring samples of air back to the ground. The analyses showed that the composition of the air, at seven thousand metres, was the same as at ground level, while the pressure and the temperature were much lower.

The result confirms an idea that the chapter uses all the time: the composition of a well-mixed atmosphere is the same at all altitudes, and on the way up only the quantity of gas per cubic metre falls. The partial pressures all fall in the same proportion. It is the reason why in high mountains, on Earth, it is hard to breathe: the fraction of oxygen is still a fifth, but its partial pressure drops with the total pressure.

Mateo’s balloons are the heirs of that flight. In place of the flasks they carry electronic sensors and a radio, and in place of the pilot a package of a few hundred grams; the physics that makes them rise and burst is the same.

## Summary {#riassunto}

The state of a gas is described by pressure, volume and temperature. For a rarefied gas, at constant temperature the product of pressure and volume is constant (Boyle), at constant pressure the volume is proportional to the absolute temperature (Charles) and at constant volume so is the pressure (Gay-Lussac). Equal volumes of gas in the same conditions contain the same number of molecules (Avogadro), and one mole contains $6.022 \times 10^{23}$ particles. The ideal gas equation, $pV = nRT$, brings all these laws together. In a mixture the total pressure is the sum of the partial pressures (Dalton). In the thin air of the planet enclosed gases expand a great deal, and sounding balloons grow as they rise until they burst.

## Check questions {#controllo}

::: esercizio The bottle in the airlock [base]
A rigid plastic bottle, closed in the module at 100 kPa, is taken outside. Why does it stay whole, while the bag bursts?
>>> soluzione
The rigid bottle keeps almost the same volume: the pressure inside stays almost 100 kPa, and the walls withstand the difference in pressure. The bag, being flexible, expands until the plastic tears.
:::

::: esercizio How many moles in the module [base]
A living module has a volume of 300 m³, with the air at 100 kPa and 20 °C. How many moles of air does it contain?
>>> soluzione
$n = pV/(RT) = 100{,}000 \times 300/(8.314 \times 293) \approx 12{,}300$ moles.
:::

::: esercizio Charles’s law [medio]
A balloon inflated in the module at 20 °C is taken into an unheated store at −30 °C, at the same pressure. By how much does its volume shrink?
>>> soluzione
The volume is proportional to the absolute temperature: $V_2/V_1 = 243/293 \approx 0.83$, a reduction of 17 per cent.
:::

::: esercizio The partial pressure of oxygen [medio]
A settler breathes pure oxygen at 30 kPa in a suit. Is the partial pressure of the oxygen greater or smaller than the one breathed in the modules?
>>> soluzione
Greater: 30 kPa against about 21 kPa in the modules. This is why suits can work at a much lower pressure than that of the modules, provided that the gas is oxygen.
:::
