---
id: m14
titolo: The vibrations that warm a planet
sottotitolo: From the vibrational levels of carbon dioxide to the greenhouse effect of {{pianeta}}, a bridge between molecular spectroscopy and the physics of climate
tipo: ponte
livello: approfondisci
minuti: 45
luogo: raro:camini
concetti: vibrational levels and infrared spectroscopy; black-body radiation and Wien's law; energy of a mole of photons; absorption spectroscopy and Beer–Lambert law
fonti: R. T. Pierrehumbert, Infrared radiation and planetary temperature, Physics Today 64 (2011) 33-38; R. T. Pierrehumbert, Principles of Planetary Climate, Cambridge University Press, 2010, chapters 3 and 4; I. E. Gordon et al., The HITRAN2020 molecular spectroscopic database, Journal of Quantitative Spectroscopy and Radiative Transfer 277 (2022) 107949; Book of the galaxy, chapter “Atomic levels and spectra”, section “Quantised levels in molecules too”
c-wpl: 2898/T
c-erw: 8.314*T/1000
c-bz: 2*exp(-7975/(8.314*T))*100
---
## The fairy chimneys {#camini}

North of {{colonia}} a basin of soft rock is dotted with pinnacles taller than a settler, each protected by a cap of harder rock: the fairy chimneys. They were carved by rain and frost, working for very long times around the more resistant blocks. For Marisol Valdés those pinnacles tell a story about climate. Without an atmosphere, at the distance of {{pianeta}} from its star, the ground would be permanently frozen and there would be no rain. If liquid water has been able to carve the rock, something has kept the planet warmer, and that something is mainly the carbon dioxide in the air. The same molecular vibration that the airlock sensor uses to measure the gas determines the average temperature of the planet. This module links the energy levels of molecules, a subject of chemistry, to the energy budget of a planet, a subject of climate physics.

## Two temperatures {#temperature}

A planet receives energy from its star and returns the same quantity to space in the form of infrared radiation. If the planet had no atmosphere, the balance between energy absorbed and energy emitted would fix the temperature of the surface at a value called the equilibrium temperature, which depends on the distance from the star and on the fraction of light reflected. For {{pianeta}} this temperature is about {{Teq|0}} kelvins. The average temperature of the ground, however, is about {{T|0}} kelvins, higher by about {{greenhouse|0}} kelvins. On Earth the corresponding difference is about 33 kelvins, between 255 and 288. The extra warming is called the greenhouse effect, and on {{pianeta}} it is stronger than on Earth because the atmosphere is denser and richer in carbon dioxide.

## Two separate spectra {#spettri}

The key lies in Wien’s law. The star, at {{teff|0}} kelvins, emits with a maximum close to half a micrometre, in the visible. The ground, at about {{T|0}} kelvins, emits with a maximum close to {{wpl|1}} micrometres, in the thermal infrared. The two spectra hardly overlap. An atmosphere can therefore be transparent to the light that arrives and absorb the radiation that leaves, if it contains molecules with energy levels suited to infrared photons and unsuited to visible ones. Carbon dioxide is one of these molecules.

## The vibrations that absorb {#vibrazioni}

The carbon dioxide molecule is linear, with the carbon at the centre. In the bending mode the oxygen atoms move to one side and the carbon to the other, and the molecule bends like a bow. The jump from the lowest vibrational level to the first excited one corresponds to a wavenumber of about 667 per centimetre, that is, to photons of about 15 micrometres. Each photon carries about 0.083 electronvolts, or about 8.0 kilojoules per mole: twenty or thirty times less than a visible photon, too little to excite the electrons, just enough to make the molecule vibrate. Since the bending changes the distribution of the charges, the electric field of the radiation can give energy to the vibration, and the band is intense.

The band falls close to the maximum of the ground’s emission, and this coincidence is decisive. A vibration that absorbed at a hundred micrometres, or at one micrometre, would have a much smaller effect, because the ground emits little at those wavelengths.

## Molecules already vibrating {#popolazione}

At the temperature of the atmosphere of {{pianeta}} the thermal energy per mole, $RT$, is about {{erw|2}} kilojoules. It is about a third of the vibrational quantum of the bending, and a non-negligible fraction of molecules is already in the first excited level. The Boltzmann distribution, allowing for the fact that the bending mode can take place in two perpendicular planes, gives a population of the excited level equal to about {{bz|0}} per cent of that of the lowest one. The excited molecules return to the lowest level mainly through collisions with their neighbours, but in part by emitting photons of 15 micrometres. The atmosphere therefore absorbs and emits at the same wavelength: by Kirchhoff’s rule, what absorbs well emits well.

## Absorbing and re-emitting {#riemettere}

The greenhouse effect can be understood by following the photons of 15 micrometres. Those emitted by the ground are absorbed after a short distance, and the energy passes to the air through collisions. The air, in turn, emits photons of the same wavelength in all directions, at its own temperature. High up, where the air is rarefied enough to let the photons escape to space, the temperature is lower than at the ground, and a colder body emits less. The planet therefore loses less energy, in that band, than it would if the ground radiated directly into space. To return to balance with the energy received from the star, the surface and the lower atmosphere warm up until the overall emission makes up for the absorption again.

The common image of the blanket that holds in the heat, or of the glass of a greenhouse, is therefore imprecise. The atmosphere shifts the emission to space to greater and colder heights, and the warming of the ground is the consequence of this shift.

## The effect of pressure {#pressione}

On {{pianeta}} two phenomena linked to pressure strengthen the effect. The first is the broadening of the lines: the 15-micrometre band is made of hundreds of thin lines, one for each combination of vibrational and rotational levels, and frequent collisions between molecules broaden them, filling the gaps between one and the next. For the same quantity of carbon dioxide, a denser atmosphere therefore absorbs a larger fraction of the spectrum. The second is collision-induced absorption: two nitrogen molecules, normally transparent, form for an instant during a collision a pair with a varying dipole, and can absorb. The effect grows with the square of the pressure and is negligible on Earth, but becomes important in very dense atmospheres, such as that of Titan.

## The bridge {#ponte}

The module has crossed a border between disciplines without changing tools. The vibrational levels of carbon dioxide, which the chemist measures with an infrared spectrometer and the technician uses in a sensor, are the same ones the climate physicist puts into models. The Beer-Lambert law, Wien’s law, the Boltzmann distribution and Kirchhoff’s rule are enough to understand why a gas present in small quantity on Earth, and in larger quantity on {{pianeta}}, governs the temperature of a whole planet.

## Questions {#esercizi}

::: esercizio The band at 4.3 micrometres [medio]
Calculate the energy per mole of photons of 4.26 micrometres, those used by the airlock sensor. Why does this band matter little for the greenhouse effect of {{pianeta}}, even though it is very intense?
>>> soluzione
$1239.84/4260 \approx 0.291$ electronvolts, about 28 kilojoules per mole. At 4.3 micrometres the ground, with its maximum close to ten micrometres, emits very little: there is little radiation to absorb.
:::

::: esercizio Warmer, more vibrating [avanzato]
By how much does the fraction of molecules in the first level of the bending change if the air goes from 283 to 230 kelvins, the temperature of the high layers?
>>> soluzione
The ratio is $2e^{-7975/(8.314\,T)}$: about 0.067 at 283 kelvins and about 0.031 at 230 kelvins. In the high layers the excited molecules are fewer than half as many, and the emission is weaker.
:::
