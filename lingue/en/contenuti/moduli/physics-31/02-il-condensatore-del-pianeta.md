---
id: m02
titolo: The capacitor of the planet
sottotitolo: Field chapter at the Elva station, where a field mill on the roof records day and night the electric field of the air and a lightning counter follows the planet’s thunderstorms, to understand how the ground and the upper atmosphere form a spherical capacitor, why clear air is crossed by a current that would discharge it in a few minutes and how the thunderstorms of the whole planet keep it charged
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: global electric circuit; capacitance and capacitors; Gauss's law; energy in the electric field
fonti: Book of the galaxy, chapter “Gauss’s law: shells, planets and capacitors”, paragraphs “Potential and capacitance”, “Energy in the electric field” and “The global capacitor: Earth and ionosphere”
c-cp: 4*pi*8.854e-12*(R*1000)^2/6e4
c-up: 0.5*4*pi*8.854e-12*(R*1000)^2/6e4*(3e5)^2/1e9
c-ip: 1.5e-14*120*4*pi*(R*1000)^2
c-dh: dayH
---
## The Elva mill {#mulino}

The Elva station stands on a bare hump between {{colonia}} and the grassy plain, far from trees and tall buildings that would disturb the measurements. On the roof, Lucía Ibarra shows Viola Sartirana the instrument she is fondest of: a field mill, a metal disc divided into sectors, above which turns a second wheel of sectors connected to earth. When the wheel uncovers the disc, the lines of the electric field of the air reach it and induce a charge on it; when it covers the disc, the charge goes away. By Gauss’s law the induced charge per square metre is $\varepsilon_0 E$, and by measuring the small current that comes and goes at every turn the mill reads the field. On a clear day the log shows about 120 volts per metre, with the field pointing downwards, night and day.

## The ground and the sky {#suolo}

Lucía explains to Viola what that field means. The planet’s ground is negatively charged, with a density of a little more than a billionth of a coulomb per square metre. At an altitude of some tens of kilometres, instead, the air is ionised by the radiation of the star and by cosmic rays, and becomes a good conductor: it is the ionosphere, positively charged. Between the ground and the ionosphere there is a potential difference of about three hundred thousand volts on the planet, about 250,000 on Earth. Two conductors with opposite charges separated by an insulator form a capacitor, and the planet is one, spherical and gigantic.

## Capacitance {#capacita}

Two conductors with charges $+q$ and $-q$ have a potential difference $V$ proportional to the charge: doubling the charge doubles the field at every point, and with it the work needed to carry a test charge from one conductor to the other. The ratio

$$C = \frac{q}{V}$$

is called the capacitance, depends only on the geometry and on the material between the conductors, and is measured in farads, coulombs per volt. For a spherical capacitor, with plates of radii $a$ and $b$, Gauss’s law gives between the plates the field of a point charge, and calculating the potential gives

$$C = 4\pi\varepsilon_0\frac{ab}{b - a}.$$

When the distance between the plates, $h = b - a$, is much smaller than the radius, the formula reduces to that of a parallel-plate capacitor with an area equal to the surface of the sphere, $C \approx \varepsilon_0 \cdot 4\pi a^2/h$. With the radius of the planet and an ionosphere at about sixty kilometres, the capacitance is about {{cp|3}} farads. The farad is an enormous unit: a whole planet, with its plates sixty kilometres apart, reaches a few hundredths.

::: figura libro-condensatore
{"w":760,"h":295,"items":[{"t":"rect","p":[150,50,20,200],"c":"force4","r":2},{"t":"rect","p":[590,50,20,200],"c":"force2","r":2},{"t":"text","p":[160,66],"s":"+","c":"ax","size":12},{"t":"text","p":[600,66],"s":"−","c":"ax","size":12},{"t":"text","p":[160,88],"s":"+","c":"ax","size":12},{"t":"text","p":[600,88],"s":"−","c":"ax","size":12},{"t":"text","p":[160,110],"s":"+","c":"ax","size":12},{"t":"text","p":[600,110],"s":"−","c":"ax","size":12},{"t":"text","p":[160,132],"s":"+","c":"ax","size":12},{"t":"text","p":[600,132],"s":"−","c":"ax","size":12},{"t":"text","p":[160,154],"s":"+","c":"ax","size":12},{"t":"text","p":[600,154],"s":"−","c":"ax","size":12},{"t":"text","p":[160,176],"s":"+","c":"ax","size":12},{"t":"text","p":[600,176],"s":"−","c":"ax","size":12},{"t":"text","p":[160,198],"s":"+","c":"ax","size":12},{"t":"text","p":[600,198],"s":"−","c":"ax","size":12},{"t":"text","p":[160,220],"s":"+","c":"ax","size":12},{"t":"text","p":[600,220],"s":"−","c":"ax","size":12},{"t":"text","p":[160,242],"s":"+","c":"ax","size":12},{"t":"text","p":[600,242],"s":"−","c":"ax","size":12},{"t":"arrow","p":[178,75,582,75],"c":"force","w":1.6,"head":8},{"t":"arrow","p":[178,108,582,108],"c":"force","w":1.6,"head":8},{"t":"arrow","p":[178,141,582,141],"c":"force","w":1.6,"head":8},{"t":"arrow","p":[178,174,582,174],"c":"force","w":1.6,"head":8},{"t":"arrow","p":[178,207,582,207],"c":"force","w":1.6,"head":8},{"t":"poly","pts":[[140,128],[230,128],[230,172],[140,172]],"close":true,"c":"accent","w":1.8,"dash":true},{"t":"text","p":[238,158],"s":"Gaussian surface","c":"accent","size":10,"a":"start"},{"t":"text","p":[380,40],"s":"E = σ/ε₀","c":"force","size":13},{"t":"text","p":[160,272],"s":"+σ","c":"force4","size":12},{"t":"text","p":[600,272],"s":"−σ","c":"force2","size":12},{"t":"line","p":[170,262,590,262],"c":"ax","w":1.2},{"t":"text","p":[380,280],"s":"d","c":"ax","size":12}]}
---
Parallel-plate capacitor. The charges arrange themselves on the inner faces of the plates and the field between them is uniform. The dashed Gaussian surface, a small cylinder with one base inside the plate and one in the space between the plates, encloses the charge $\sigma A$ and has flux $EA$: the field is $\sigma/\varepsilon_0$.
:::

## Energy in the field {#energia}

Charging a capacitor costs work. When the plate already carries a charge $q'$, adding a charge $dq'$ across the potential difference $q'/C$ costs $(q'/C)\,dq'$, and adding up from zero to $q$ we obtain the energy stored:

$$U = \frac{q^2}{2C} = \frac12 CV^2.$$

For the capacitor of the planet, at three hundred thousand volts, that is about {{up|1}} billion joules: the energy that a one-gigawatt power station produces in a couple of seconds. Dividing the energy of a parallel-plate capacitor by the volume between the plates we find an energy density that depends only on the field, $u = \tfrac12\varepsilon_0 E^2$. The result is general: the energy of an electric field can be thought of as distributed over the space that the field occupies. The fair-weather field near the ground contains only about $6 \times 10^{-8}$ joules per cubic metre.

## The air that leaks {#perde}

Viola asks why the capacitor does not discharge. Lucía shows her a second instrument of the station, which measures the conductivity of the air: air is not a perfect insulator, because cosmic rays and the radioactivity of the rocks produce ions in it, and ions move in the field. Near the ground the conductivity on the planet is about $1.5 \times 10^{-14}$ siemens per metre, and it grows with altitude. With a field of 120 volts per metre, Ohm’s law in its local form, $J = \sigma E$, gives a current of about two picoamperes for every square metre, directed downwards. Added up over the whole surface of the planet, that is about {{ip|0}} amperes.

The most surprising sum is the one about time. A surface charge $\sigma_s = \varepsilon_0 E$ carried away by a current $J = \sigma E$ runs out in a time of the order of $\varepsilon_0/\sigma$, about six hundred seconds. In some ten minutes the capacitor of the planet would discharge completely. And yet the Elva mill has shown the same field for years. Something keeps recharging it.

## Measured conductivity {#conducibilita}

Lucía shows Viola how the station measures the conductivity. The instrument is a metal cylinder open at both ends, with an insulated electrode along its axis, through which a small fan draws the air. Between the electrode and the cylinder there is a voltage of a few volts, and the ions in the air drawn in are collected by the electrode and produce a minute current, of picoamperes. From the current, from the flow of air and from the geometry the number of ions and their mobility are obtained, and from these the conductivity. With two voltages of opposite sign the instrument measures positive and negative ions separately. Lucía notes down that the conductivity changes a great deal with the weather: it falls on hazy days, when droplets capture the ions, and grows after rain, when the air is clean.

## Thunderstorms as a battery {#temporali}

In 1920 the Scottish physicist Charles Thomson Rees Wilson proposed the answer for Earth: the generator is the thunderstorms. In thunderclouds currents of air and collisions between hailstones and ice crystals separate the charges, carrying positive charges upwards and negative ones downwards. Above the cloud the positive current rises towards the ionosphere; below the cloud lightning and discharges from points bring negative charges to the ground. While at one point of the planet it rains and thunders, over the rest of the planet, where the weather is clear, the current slowly comes down and closes the circuit.

The proof came from the oceans. The ship Carnegie, built without magnetic parts in order to measure Earth’s magnetic field, also measured the electric field of the air during its cruises, which ended in 1929. The measurements showed that the fair-weather field oscillates at the same instant at every point of Earth, with a maximum at around nineteen hours universal time and a minimum at around three. The maximum falls when the afternoon thunderstorms of the Americas and of Africa are most active: the clear-sky field above the oceans follows the clock of the thunderstorms of the whole world. Today satellites count on Earth about forty-four flashes of lightning per second.

::: figura libro-circuito
{"w":760,"h":280,"items":[{"t":"rect","p":[40,230,680,30],"c":"body","r":2},{"t":"text","p":[380,250],"s":"Earth’s surface, negative charge","c":"ax","size":11},{"t":"rect","p":[40,40,680,22],"c":"muted","r":2},{"t":"text","p":[380,56],"s":"ionosphere, about +250 kV","c":"ax","size":11},{"t":"poly","pts":[[100,170],[110,140],[140,125],[170,118],[205,124],[235,140],[245,170]],"c":"ax","w":1.8,"close":true},{"t":"text","p":[170,160],"s":"thunderstorm","c":"ax","size":11},{"t":"arrow","p":[170,116,170,66],"c":"force4","w":2.4,"head":9},{"t":"text","p":[178,95],"s":"upward current","c":"force4","size":10,"a":"start"},{"t":"poly","pts":[[155,172],[165,195],[155,198],[170,226]],"c":"force","w":2},{"t":"arrow","p":[480,66,480,226],"c":"force2","w":1.6,"head":8},{"t":"arrow","p":[570,66,570,226],"c":"force2","w":1.6,"head":8},{"t":"arrow","p":[660,66,660,226],"c":"force2","w":1.6,"head":8},{"t":"text","p":[290,140],"s":"fair weather","c":"force2","size":11,"a":"start"},{"t":"text","p":[290,158],"s":"2 pA/m², in all about 1 kA","c":"force2","size":10,"a":"start"},{"t":"text","p":[290,205],"s":"E ≈ 130 V/m downwards","c":"force2","size":10,"a":"start"}]}
---
The global electric circuit. Thunderstorms carry positive charge towards the ionosphere, which is kept at about $250$ kV with respect to the ground; in fair-weather regions a current of about $2$ pA/m² flows down through the weakly conducting air, for a total of about $1$ kA over the whole planet, and the field near the ground is about $130$ V/m.
:::

## The planet’s thunderstorms {#pianeta}

The Elva lightning counter, connected to a network of aerials scattered over the planet, counts on average about a hundred flashes per second, more than double Earth’s figure: the dense, warm air of the equatorial regions produces thunderstorms almost every afternoon. Lucía shows Viola that on the planet too the fair-weather field has a synchronous daily cycle, with its maximum when the widest equatorial plains are passing through the afternoon. The planet rotates in {{dh|1}} hours, and the cycle of the field follows that length.

## The upper plate {#aurore}

The upper plate of the capacitor can sometimes be seen at night. The auroras that Lucía photographs from the station arise at an altitude of about a hundred kilometres, where the charged particles of the stellar wind, guided by the magnetic field of the planet, come down towards the regions near the poles and strike the molecules of the air, ionising and exciting them. The excited molecules emit light, and in carbon dioxide air the auroras have different colours from those of Earth, which are dominated by the green and red of oxygen. The same particles keep the upper atmosphere ionised, and on nights of intense aurora the Elva mill records small variations in the fair-weather field.

## The field that falls with height {#quota}

One last detail surprises Viola. If the field stayed at 120 volts per metre all the way to the ionosphere, sixty kilometres up, the potential difference would be more than seven million volts, much more than the three hundred thousand measured. The field must fall with altitude. The reason lies in the current: in steady conditions the same current crosses every layer of the air, and where the conductivity is greater a smaller field is enough to make it pass. The conductivity grows many times over with height, and the field, at an altitude of ten kilometres, has already gone down to a few volts per metre. The capacitor of the planet is full of a leaky dielectric, and one that leaks more and more with height.

## Summary {#riassunto}

A field mill measures the electric field of the air from the charge that the field induces on a disc, $\varepsilon_0 E$ per square metre. The negatively charged ground and the positively charged ionosphere form a spherical capacitor, with capacitance $4\pi\varepsilon_0 ab/(b - a)$, about 0.06 F for the planet, and with about 300 kV between the plates it stores about 3 billion joules, with a density $\tfrac12\varepsilon_0E^2$. Air conducts weakly: with $1.5 \times 10^{-14}$ S/m and 120 V/m about 2 pA/m² come down, several hundred amperes over the planet, which would discharge the capacitor in some ten minutes. Thunderstorms, as Wilson proposed in 1920, recharge it, and the fair-weather field follows the same daily cycle everywhere, as the Carnegie measurements showed. The field falls with altitude because the conductivity grows.

## Check questions {#controllo}

::: esercizio The capacitance of the Earth [base]
With a radius of 6371 km and an ionosphere at 60 km, what is the capacitance of Earth’s capacitor?
>>> soluzione
$C \approx 4\pi\varepsilon_0 a^2/h = 1.113 \times 10^{-10} \times (6.371 \times 10^{6})^2/6.0 \times 10^{4} \approx 0.075$ F.
:::

::: esercizio The charge of the capacitor [medio]
With the capacitance of the planet, about 0.061 F, and 300 kV between the plates, how much charge does the ground carry?
>>> soluzione
$q = CV \approx 0.061 \times 3.0 \times 10^{5} \approx 1.8 \times 10^{4}$ C. This is less than the charge obtained from the field at the ground, because the field is far from uniform, intense near the ground and weak higher up, and the uniform-field model underestimates the charge.
:::

::: esercizio The discharge time [avanzato]
With an air conductivity of $1.5 \times 10^{-14}$ S/m, how long is the time $\varepsilon_0/\sigma$? How many thunderstorms must be active at the same time to recharge the capacitor, if each supplies the circuit with about one ampere?
>>> soluzione
$\varepsilon_0/\sigma = 8.854 \times 10^{-12}/1.5 \times 10^{-14} \approx 590$ s, about ten minutes. To balance about 740 A some 740 active thunderstorms are needed at every moment; on Earth a thousand or two are counted.
:::
