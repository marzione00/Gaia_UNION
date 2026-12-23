---
id: m09
titolo: The cannons and Laplace
sottotitolo: The history of the speed of sound, from Newton’s formula that gave too low a value to the cannon shots fired at night by the academicians of Paris, as far as Laplace’s correction, repeated by a student and a seismologist with flashes and bangs between the ruins of an observatory and a distant hill
tipo: scoperta
livello: base
minuti: 35
luogo: sito:osservatorio
concetti: speed of sound; mechanical wave; transverse and longitudinal waves; wavelength, frequency and speed
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraph “Sound: speed, intensity, resonance and Doppler”; I. Newton, Philosophiae naturalis principia mathematica (London, 1687), book two, section eight; P.-S. Laplace, “Sur la vitesse du son dans l’air et dans l’eau”, Annales de chimie et de physique 3 (1816)
c-cn: sqrt(pPa/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-t1: 1500/(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))+5)
c-t2: 1500/(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))-5)
c-gm: (sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028)))^2/(pPa/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
---
## The ruins on the hill {#rovine}

The observatory that the first expedition built on the hill to the west of {{colonia}} has been in ruins for years: of the dome there remain the supporting arches, bent by the wind, and of the telescope the concrete base. But the hill still offers something precious for an experiment: a clear view of a second hill, a kilometre and a half away, beyond a frozen plain. Kwabena Ofori takes Davi Brandão there to repeat one of the oldest experiments in the physics of waves: measuring the speed of sound with a flash and a bang.

Before beginning, Kwabena tells him the story of that measurement, which for more than a century put Newton’s theory in difficulty.

## Newton’s formula {#newton}

In the second book of the Principia, in 1687, Isaac Newton tried to calculate the speed of sound starting from the properties of air. He imagined sound as a succession of compressions and rarefactions, and reasoned that compressed air pushes on the neighbouring portions with a force that depends on how much the pressure grows when the volume decreases, while the inertia of the air, measured by its density, slows the motion down. Supposing that the temperature stays constant during the compressions, according to Boyle’s law, he obtained a speed equal to the square root of the ratio between the pressure and the density of the air, $c = \sqrt{p/\rho}$.

With the values of English air, the formula gave a little less than 300 metres per second. The measurements of the time, made by timing the delay between the flash and the roar of a distant cannon, gave a higher value, by about fifteen per cent. Newton, aware of the discrepancy, attributed it to unconvincing hypotheses about the thickness of the particles of air and about the vapours that it contains, and in later editions of the Principia he retouched the calculation to bring it closer to the measurement.

## The cannons of Paris {#cannoni}

Measurements improved in the course of the eighteenth century. In 1738 a group of astronomers of the Academy of Sciences in Paris organised a campaign with cannons between a few hills around the city, several kilometres apart. The measurements were made at night, when flashes can be seen from far away, and the cannons fired alternately from the two stations: if the wind blows from one station to the other, sound travels faster in one direction and more slowly in the other, and the mean of the two times removes the effect. The academicians found a value of about 337 metres per second, and the doubt about Newton’s formula became a certainty. A new campaign, in 1822, led by a group of physicists of the Bureau des longitudes, referred the result to a temperature of zero degrees, about 331 metres per second.

## Laplace’s correction {#laplace}

The solution came in 1816 from Pierre-Simon Laplace. The compressions of the air as sound passes, he observed, are so rapid that the heat produced by the compression has too little time to disperse: the compressed air warms up, and the rarefied air cools down. The transformation is adiabatic, unlike the isothermal one supposed by Newton, and air that warms up when it is compressed resists compression more than air that stays cold. The correct formula contains one more factor, the ratio $\gamma$ between the specific heat at constant pressure and that at constant volume:

$$c = \sqrt{\frac{\gamma\, p}{\rho}} = \sqrt{\frac{\gamma R T}{M}}.$$

For the Earth’s air $\gamma$ is about 1.4, and its square root, about 1.18, was enough to close the gap between the formula and the measurements. The speed of sound indeed became a way of measuring $\gamma$, a quantity difficult to obtain with the measurements of heat of the time.

## Flashes and bangs on the planet {#pianeta}

Kwabena and Davi repeat the measurement in the open, in the planet’s air. On the distant hill, a technician sets off a small charge and at the same instant switches on a stroboscopic lamp; from the observatory, Davi records the flash with a photocell and the bang with a microphone, connected to the same electronic timer. The light arrives practically at the same instant as the explosion; the sound, after a few seconds. Then the two teams swap roles, like the academicians of Paris.

A light wind is blowing, about 5 metres per second, from the distant hill towards the observatory. The sound takes about {{t1|2}} seconds in the direction of the wind and about {{t2|2}} in the opposite direction. Dividing the distance by each time and taking the mean of the two speeds, the wind cancels, and Davi obtains about {{cs|0}} metres per second.

Kwabena asks him to compare the result with Newton’s formula, using the pressure and the density of the planet’s air: $\sqrt{p/\rho}$ gives about {{cn|0}} m/s, too little. The ratio between the square of the measured speed and that of Newton’s gives $\gamma$, about {{gm|2}}: a value lower than that of the Earth’s air, as is expected of a gas made largely of carbon dioxide, a molecule with more ways of vibrating, which absorbs more heat for the same rise in temperature.

The thin air made the experiment harder than the one in Paris in a single respect: the bang reaches the observatory greatly attenuated, and Davi had to use a sensitive microphone, shielded from the wind. But the physics is the same, and so is the satisfaction of seeing confirmed, with a timer and two hills, the correction that Laplace wrote more than two centuries ago.

## Sound in ice and in water {#altri}

Before leaving the ruins, Kwabena shows Davi a recording from his geophones, planted in the pack ice: the same bang from the hill, which arrived through the ice of the sea well ahead of the sound in the air. In ice the compression wave travels at almost four kilometres per second, fifteen times faster than in the planet’s air. Laplace’s formula holds for gases; for liquids and solids the speed depends on their stiffness and on their density, and a very stiff medium, even if dense, transmits waves much more quickly than a gas.

The first precise measurement of the speed of sound in a liquid was an experiment of 1826 on Lake Geneva: the Swiss physicist Daniel Colladon and the French mathematician Charles Sturm had a bell rung under water, setting light at the same instant to a charge of powder on the boat, and on another boat, more than thirteen kilometres away, Colladon listened with an ear trumpet dipped in the water and measured the delay. They found a speed of about 1435 metres per second, more than four times that in air, in good agreement with the compressibility of water measured in the laboratory.

## Check questions {#controllo}

::: esercizio The wind that cancels [base]
Why does taking the mean of the speeds measured in the two directions remove the effect of the wind?
>>> soluzione
Because the wind adds its velocity to the sound in one direction and subtracts it in the other: the mean of the two speeds is the speed of sound relative to the air.
:::

::: esercizio Newton on Earth [medio]
With a pressure of 101,325 Pa and a density of 1.29 kg/m³, what speed did Newton’s formula give for air at zero degrees? By how much did the factor $\sqrt{\gamma}$ correct it?
>>> soluzione
$\sqrt{101{,}325/1.29} \approx 280$ m/s; multiplied by $\sqrt{1.4} \approx 1.18$, it gives about 331 m/s, the value measured in 1822.
:::

::: esercizio The flash and the bell [medio]
On Lake Geneva the distance between the two boats was about 13.5 km. With a speed of sound of 1435 m/s, how long was the delay between the flash and the sound of the bell?
>>> soluzione
$13{,}500/1435 \approx 9.4$ s.
:::
