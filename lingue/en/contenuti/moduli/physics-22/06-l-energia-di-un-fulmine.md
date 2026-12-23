---
id: m06
titolo: The energy of a lightning bolt
sottotitolo: Estimate at the foot of the ruined lighthouse, where a lightning bolt of the storm melted the copper braid of the old lightning rod, of the electrical energy that a thundercloud accumulates and releases in a discharge, with the capacitor model, with the energy density of the field and with the comparison between the two results
tipo: stima
livello: applica
minuti: 35
luogo: sito:faro
concetti: energy of the capacitor; energy density of the electric field; capacity; potential of point charges; dielectric strength and discharge in gases
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraph “Energy stored in a capacitor”; for the values on Earth of the charges and fields in thunderclouds, the public information pages of the Canadian natural resources service and of the Encyclopaedia Britannica
c-cp: 4*pi*8.854e-12*R*1000*1e3
---
## The melted braid {#treccia}

The Dupa lighthouse is a basalt tower abandoned for years on the shore of a salt lake, two hours by rover from the colony. After the last storm Rodrigo Albornoz has gone back there with Elisa Lombardi: the old copper braid that ran down from the tip of the lightning rod to the ground is broken halfway up, with blackened ends and drops of solidified metal on the stones. The recorder of the weather station marked, at the same hour, a discharge with a peak current of about ninety thousand amperes.

Elisa wants to know how much energy there was in that lightning bolt. A direct measurement is impossible, but an estimate of the order of magnitude can be made with what is known of electrostatics, and it is best to make it in two independent ways.

## The cloud as a capacitor {#condensatore}

On Earth a typical thundercloud separates charges over kilometres of height: classic measurements in South Africa found a region of about $-40$ coulombs at an altitude of five kilometres and one of about $+40$ coulombs at ten, with a small positive charge at the base. Discharges towards the ground usually start from the negative region.

A rough model treats the negative region as a conducting sphere two kilometres in radius, far from everything. Its capacitance is

$$C = 4\pi\varepsilon_0 r \approx 4\pi \cdot 8.85 \times 10^{-12} \cdot 2000\ \text{F} \approx 2.2 \times 10^{-7}\ \text{F},$$

about a fifth of a microfarad. With 40 coulombs, the potential of the sphere is

$$V = \frac{Q}{C} \approx \frac{40}{2.2 \times 10^{-7}}\ \text{V} \approx 1.8 \times 10^8\ \text{V},$$

and the stored energy

$$U = \frac{Q^2}{2C} \approx 3.6 \times 10^9\ \text{J}.$$

A hundred or so million volts is just the order of magnitude that estimates on Earth assign to the potential difference between a cloud and the ground. A lightning bolt, however, discharges only part of the charge. The channel that first comes down towards the ground deposits about five coulombs along its path, which then flow to earth in a few hundred microseconds. With five coulombs coming down from a potential of a hundred million volts to zero, the work of the field is of the order of

$$\tfrac12 QV \approx \tfrac12 \cdot 5 \cdot 10^8\ \text{J} \approx 2.5 \times 10^8\ \text{J}$$

for a single stroke. A flash usually contains three to five of them, along the same channel, and the energy of a flash thus reaches the order of a billion joules.

## The sum with the field {#campo}

The second estimate starts from the energy density of the field, $u = \frac12\varepsilon_0E^2$. In the clouds of Earth the field grows until it reaches a few hundred thousand volts per metre in the region of the negative charges, and there the air begins to break down. With $E = 3.5 \times 10^5$ V/m the energy density is

$$u \approx \tfrac12 \cdot 8.85 \times 10^{-12} \cdot (3.5 \times 10^5)^2 \approx 0.54\ \text{J/m}^3.$$

It is very little, but the volume is enormous. A cube with sides of four kilometres contains $6.4 \times 10^{10}$ cubic metres, and therefore about $3 \times 10^{10}$ joules. The field is not uniform and that volume is not all charged in the same way, and a lightning bolt releases a fraction of it: the result is compatible with the billion joules of the first estimate.

Two independent estimates that give the same order of magnitude are good news. Published estimates for lightning on Earth are of the order of one or a few billion joules per flash, depending on the length of the channel and on the number of strokes.

## Where the energy goes {#dove}

A billion joules is the energy contained in about thirty litres of petrol, or the electricity consumption of a family on Earth for about a month. Almost all of it is dissipated along the channel, which for a few tens of microseconds reaches tens of thousands of degrees: the light of the flash, the shock wave of the thunder, the heat of the air. The current reaches the ground, but only a small part of the energy does. This is why the idea of capturing the energy of lightning runs into a serious problem: the energy is spread over kilometres of air, and arrives in a very short time and at an unpredictable place.

The copper braid of the lighthouse still received enough heat to melt at one point. Rodrigo finds the explanation in corrosion: where the wires of the braid were oxidised the resistance was higher, and a current of ninety thousand amperes, even for a few microseconds, developed concentrated heat there. A corroded connection is the most fragile part of a lightning rod.

## The strike on the lighthouse {#colpo}

The current recorded by the station also allows an estimate of the charge. If the current rises in a few microseconds to ninety thousand amperes and then falls with a characteristic time of about fifty microseconds, the charge carried is roughly the product of the peak and that time:

$$Q \approx 9 \times 10^4\ \text{A} \cdot 5 \times 10^{-5}\ \text{s} \approx 4.5\ \text{C},$$

the same order of magnitude as lightning on Earth. An important difference might lie elsewhere. The dense air of the planet withstands much stronger fields before breaking down, and if the clouds reach higher fields before the discharge, the potential between cloud and ground and the energy per unit volume grow accordingly. With a maximum field seven times as great the energy density would increase by a factor of almost fifty. The colony still knows too little about the clouds of the planet to say whether its lightning really is more energetic; it is one of the open problems of the Paca station.

## Why the lightning chose the lighthouse {#scelta}

Elisa wonders why, in a plain of kilometres, the lightning struck the lighthouse itself. The answer lies in the way lightning approaches the ground. The channel coming down from the cloud advances in jumps of a few tens of metres, and when its tip arrives a hundred or so metres from the ground the field at the ground becomes extremely strong. Tall, pointed objects, by the power of points, concentrate that field more than flat ground, and from their tops a weaker discharge starts upwards and goes to meet the descending channel. The lightning strikes the object from which the discharge that reaches it first has started.

A basalt tower thirty metres tall, isolated on a flat shore, is the ideal candidate. For the same reason the lightning rod on the aerial of the Paca station stands higher than every other metal part, and rovers caught by a storm on the plain stop far from isolated rocks.

::: esercizio The field at the point [medio]
If the field at the ground under a cloud is 20 kV/m and the top of a tower concentrates it a hundredfold, what field is there at the point, and does it exceed the dielectric strength of the air of Earth?
>>> soluzione
$2 \times 10^6$ V/m: two thirds of the 3 MV/m of the air of Earth. As the descending channel approaches the field grows further, and the threshold is exceeded.
:::

## The planet as a conductor {#pianeta}

The same model of the spherical capacitor can be applied to the whole planet, a conductor of radius {{R|0}} km. Its capacitance, $4\pi\varepsilon_0 R$, is about {{cp|2}} millifarads, a little more than that of Earth. A millifarad is a modest capacitance, much smaller than that of a single cylinder at the Solten outpost: for an isolated body the capacitance grows only in proportion to the radius.

## Summary {#riassunto}

A thundercloud can be treated as a capacitor. With a sphere of two kilometres and forty coulombs we obtain a potential of about $10^8$ V and an energy of a few billion joules; a discharge releases a fraction of that energy, of the order of $10^9$ J. An independent estimate with the energy density of the field confirms the order of magnitude. Almost all the energy stays in the channel and in the air. A charge of a few coulombs is also obtained from the peak current multiplied by the duration of the stroke.

## Check questions {#controllo}

::: esercizio The larger sphere [base]
If the charged region were a sphere 3 km in radius with the same charge of 40 C, how would the potential and the energy change?
>>> soluzione
The capacitance grows in proportion to the radius, by a factor of 1.5; the potential and the energy $Q^2/2C$ both become two thirds of the previous values.
:::

::: esercizio Twice the field [base]
By how much would the energy density of a cloud grow if the maximum field doubled?
>>> soluzione
By a factor of four, because $u$ is proportional to the square of the field.
:::

::: esercizio The lamp [medio]
How long would a 10 W lamp stay lit with the energy of a lightning flash of $10^9$ J?
>>> soluzione
$t = 10^9/10 = 10^8$ s, about three years.
:::
