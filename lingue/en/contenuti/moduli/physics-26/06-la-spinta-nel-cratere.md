---
id: m06
titolo: The push in the crater
sottotitolo: Estimate made on the rim of the Tonvel crater, a basin three kilometres wide that at noon gathers billions of watts of light, to calculate with what force the light of the star pushes the floor of the crater, a person, a field of panels and the whole planet, compare it with the push of a breeze and with the gravity of the star, and understand why so much power produces so little force
tipo: stima
livello: applica
minuti: 30
luogo: raro:cratere
concetti: radiation pressure; momentum of light; intensity and Poynting vector; ratio of light pressure to gravity
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraph “Light pushes: radiation pressure”
c-ig: flux*1361*0.87
c-pg: ig/3e8*1e6
c-pw: ig*pi*1500^2/1e9
c-fc: ig/3e8*pi*1500^2
c-mc: fc/g
c-rho: pPa*0.044/(8.314*T)
c-wd: 0.5*rho*1^2
c-rw: wd/(pg*1e-6)/1000
c-fp: flux*1361/3e8*pi*(R*1000)^2/1e8
c-gp: M*5.93e-3*(a^3/(year/365.25)^2)/a^2/1e21
c-rt: fp*1e8/(gp*1e21)*1e13
c-hpa: pPa/100
---
## The Tonvel basin {#conca}

The Tonvel crater is an almost circular basin about three kilometres wide, opened by an ancient meteorite a few hours by rover from {{colonia}}. Its floor is covered with pale sand, and at noon, seen from the rim, it shines like a frosted mirror. Tomasz Wiśniewski and Benedetta Ruggeri stop there during a survey for the field of panels that the colony would like to install on the floor. Benedetta, who has just seen the sail in the Seto vacuum chamber, asks how hard the light that falls in the whole crater pushes.

## The pressure on the ground {#pressione}

At noon, with a clear sky, about 87% of the light at the edge of the atmosphere reaches the ground, that is about {{ig|0}} watts per square metre. On a surface that absorbs all of it, this light exerts a pressure

$$p = \frac{I}{c},$$

which with {{ig|0}} watts per square metre is about {{pg|2}} micropascals. The pale sand of the floor reflects part of the light, and the true pressure is a little greater, up to double for a perfectly reflecting surface; for an estimate the value for absorption is enough.

## The force on the floor of the crater {#fondo}

The floor of the crater, with a radius of one and a half kilometres, has an area of about seven square kilometres. A luminous power of about {{pw|1}} gigawatts falls on it, as much as six large nuclear power stations produce. The force that this light exerts on the floor, $F = pA$, is however only {{fc|0}} newtons, the weight, on the planet, of about {{mc|1}} kilograms. Benedetta is astonished: billions of watts produce the force of a bag of potatoes.

The reason lies in the ratio between the energy and the momentum of light. A power $P$ brings a momentum $P/c$ every second, and $c$ is an enormous number. To obtain one newton of push from an absorbed beam three hundred million watts are needed. A car that pushes on the road with a thousand newtons would use, if it had to push with light, the power of a whole power station multiplied by three hundred.

## The sand that sends light back {#sabbia}

The floor of the crater reflects part of the light, and reflection adds push. A mirror sends light back in the opposite direction and doubles the pressure; sand, by contrast, scatters it in all directions of the half-space above it, with an intensity that falls as the cosine of the angle from the vertical. For a surface of this kind the recoil of the scattered light is two thirds of what the same light would give if it were all sent back vertically, and the pressure becomes $(1 + \tfrac23A)I/c$, where $A$ is the fraction reflected. With the pale sand of the crater, which reflects about forty per cent, the push grows by a little more than a quarter. The conclusion stays the same: the floor of the crater receives from the light the force of a few kilograms resting on the ground.

## The force on a person {#persona}

A person standing on the floor, with the star high, offers the light a cross-section of about half a square metre, and receives a push of about a millionth of a newton, the weight, on the planet, of about two tenths of a milligram. No human sense can feel it. The heat that the same light brings, about four hundred watts on the same cross-section, is felt very well indeed.

## The comparison with the breeze {#brezza}

The air of the planet, at about {{hpa|0}} hectopascals and made of carbon dioxide, has a density of about {{rho|2}} kilograms per cubic metre. A breeze of one metre per second that stops against a wall exerts a pressure of the order of $\tfrac12\rho v^2$, about {{wd|2}} pascals: about {{rw|0}} thousand times the pressure of the light at noon. Even the lightest wind pushes much harder than the star. On the colony’s solar sail the pressure of light matters because in space there is no air, and no other force, apart from gravity, disturbs it.

## Light and the planet {#pianeta}

The whole planet, with a radius of {{R|0}} kilometres, intercepts the light of the star with a circular cross-section. The force of light on the whole planet is about {{fp|1}} × $10^{8}$ newtons, the weight on Earth of some twenty thousand tonnes. It seems a lot, but the gravity of the star on the planet is about {{gp|1}} × $10^{21}$ newtons. The ratio between the two forces is of the order of {{rt|1}} × $10^{-13}$: the pressure of light shifts the orbit of the planet by an amount that no instrument would measure. For a grain of dust, which is much smaller, the ratio becomes comparable to one, because the exposed surface counts much more than the mass.

## A sail pushed by a laser {#laser}

Tomasz ends with a calculation that he likes to do with students. In 2016 a research project proposed pushing sails of a few grams towards the nearby stars with an array of lasers on the ground with a total power of about a hundred gigawatts. On a perfectly reflecting sail a beam of that power exerts a force

$$F = \frac{2P}{c} = \frac{2 \times 10^{11}\ \text{W}}{3.00 \times 10^{8}\ \text{m/s}} \approx 670\ \text{N},$$

the weight on Earth of about seventy kilograms. Applied to a sail of one gram, this force produces an acceleration of hundreds of thousands of metres per second squared, tens of thousands of times that of gravity. Light pushes little for each watt, but with enough watts on a small enough mass it becomes a formidable engine.

## Summary {#riassunto}

Absorbed light exerts a pressure $I/c$, about {{pg|1}} µPa at noon on the ground of the planet. On the floor of the Tonvel crater, which receives about {{pw|0}} GW, the force is about {{fc|0}} N, the weight of a few kilograms, because every newton of push requires $3 \times 10^{8}$ W. A person receives a millionth of a newton, a breeze of one metre per second pushes tens of thousands of times harder than light, and on the whole planet light exerts a force about $10^{-13}$ times the gravity of the star. On a sail of one gram, a hundred gigawatts of lasers would give an enormous acceleration.

## Check questions {#controllo}

::: esercizio The torch [base]
What force does a torch that emits 2 W of light in a beam exert on whoever holds it?
>>> soluzione
The light carries away a momentum $P/c$ per second, so the torch receives a recoil of $2/(3.00 \times 10^{8}) \approx 6.7 \times 10^{-9}$ N.
:::

::: esercizio The field of panels [medio]
A field of black panels of one hectare receives 850 W/m². What force does light exert on it?
>>> soluzione
$F = 850 \times 10^{4}/(3.00 \times 10^{8}) \approx 0.028$ N, the weight on the planet of about four grams.
:::

::: esercizio The power for one newton [medio]
What power must a beam perfectly reflected by a mirror have in order to push it with 1 N?
>>> soluzione
$P = Fc/2 = 1.5 \times 10^{8}$ W, one hundred and fifty megawatts.
:::

::: esercizio The one-gram sail [avanzato]
With the force of 670 N on a sail of 1 g, how long would it take to reach a fifth of the speed of light, if the acceleration stayed constant?
>>> soluzione
$a = 670/10^{-3} = 6.7 \times 10^{5}$ m/s², and $t = 0.2c/a = 6.0 \times 10^{7}/6.7 \times 10^{5} \approx 90$ s: a minute and a half, neglecting relativistic effects and the fact that the beam widens with distance.
:::

::: esercizio The pale sand [medio]
By what factor does the pressure of light grow on a sand that scatters 40% of the light, compared with a black surface?
>>> soluzione
$1 + \tfrac23 \times 0.40 \approx 1.27$: about 27% more.
:::
