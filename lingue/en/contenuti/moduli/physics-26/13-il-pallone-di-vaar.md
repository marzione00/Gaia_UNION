---
id: m13
titolo: The Vaar balloon
sottotitolo: Case of the Vaar outpost, left isolated and then abandoned when the balloon satellite that reflected its communications to the city re-entered the atmosphere years earlier than expected, reconstructed with the pressure of light on a large, light object, with its effect on the shape of the orbit, which builds up revolution after revolution, and with the precedent on Earth of the satellite Echo 1
tipo: caso
livello: applica
minuti: 35
luogo: sito:abbandonato
concetti: radiation pressure; ratio of light pressure to gravity; momentum of light; solar constant and flux of the planets
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraphs “Light pushes: radiation pressure” and “Solar sails”; for the satellite Echo 1, the reports of the Goddard Space Flight Center on the perturbations of its orbit; the names, dates and measurements of the case are invented
c-am: pi*10^2/40
c-ar: flux*1361/3e8*am*1e6
c-gr: g*(R/(R+800))^2
c-nm: sqrt(g*(R*1000)^2/((R+800)*1000)^3)
c-tp: 2*pi/nm/3600
c-pd: 1.5*ar*1e-6*86400/(nm*1000)
---
## The Vaar valley {#valle}

The Vaar outpost was built in a valley closed in by mountains, more than a thousand kilometres from {{colonia}}, to watch over a deposit of metals. The mountains blocked radio waves travelling directly to the city, and the colony, which at that time had no active satellites, chose a simple, cheap solution: a passive satellite, a balloon of aluminised plastic twenty metres in diameter, inflated in orbit, which reflected the outpost’s radio signals to the city and vice versa. The balloon had a mass of forty kilograms and travelled in a circular orbit at an altitude of eight hundred kilometres, above the last traces of the atmosphere. The designers had calculated that the drag of the residual air would bring it down after about ten years.

The balloon came down after eight months. The outpost was left connected only by a short-wave radio, which worked badly in the hours of light, and after a winter of intermittent communications it was evacuated. Years later Tomasz Wiśniewski, preparing the colony’s solar sail, worked out what had happened.

## A very small force {#forza}

The designers had considered the pressure of light and had dismissed it. At first sight they were right. A balloon twenty metres in diameter presents to the light of the star a cross-section of about 314 square metres, and with a mass of forty kilograms has an area-to-mass ratio of about {{am|1}} square metres per kilogram, extremely high for a satellite. For a sphere the pressure of light produces a force equal to the intensity times the cross-section divided by $c$, whatever its ability to reflect, and the acceleration is

$$a = \frac{I}{c}\,\frac{A}{m},$$

about {{ar|0}} micrometres per second squared. The gravity of the planet, at an altitude of eight hundred kilometres, is about {{gr|2}} metres per second squared, hundreds of thousands of times more.

## A force that builds up {#accumulo}

The designers’ error was to compare the forces, instead of their effects. Gravity keeps the balloon in orbit, but its effects are repeated identically at every revolution. The push of light always has the same direction, the one that goes from the star to the planet, while the balloon goes round. In half of the orbit it slows the balloon down, in the other half it speeds it up. If these two halves were perfectly symmetrical, the effects would cancel out. The asymmetry arises from the fact that the balloon passes through them at different points of the orbit, and the push, added up revolution after revolution, stretches the orbit in a direction fixed by the position of the star. The circular orbit becomes elliptical, and its lowest point, the perigee, goes down.

Tomasz estimates the effect with an approximate formula from celestial mechanics: a small constant acceleration $f$ in a fixed direction changes the eccentricity of a circular orbit at a rate of about $\tfrac32 f/(n r)$, where $n$ is the orbital angular velocity and $r$ the radius of the orbit. For the balloon, with a period of about {{tp|1}} hours, the perigee went down by about {{pd|1}} kilometres a day.

## The fall {#caduta}

Three and a half kilometres a day may not seem much, but in a hundred days they make three hundred and fifty kilometres. In a few months the perigee of the balloon went down from the initial eight hundred kilometres towards two or three hundred, where the air of the planet, though extremely thin, noticeably slows an object so large and light. At each passage through the perigee, drag took energy from it, the apogee sank in its turn, and the fall speeded up. The colony’s radar log, which Tomasz has found, shows the orbital period of the balloon shortening by a few seconds a day in the last weeks, until re-entry.

On its own, the pressure of light would only have made the perigee oscillate: as the position of the star changed over the year, the eccentricity would have started to fall again, and the perigee to rise. But the planet takes more than five Earth years to go round the star, and the geometry was changing too slowly: the perigee had time to go down into the air before the light could bring it back up.

## The precedent on Earth {#echo}

The fate of the Vaar balloon was predictable. On 12 August 1960 the United States launched Echo 1, the first passive communications satellite, a balloon of aluminised Mylar thirty and a half metres in diameter and a little more than a hundredth of a millimetre thick, into an orbit at an altitude of about 1600 kilometres. In the first twelve days the pressure of sunlight lowered its perigee by some forty kilometres, and in the first year it took it down from about 1500 to about 930 kilometres before bringing it back almost to 1500. Echo 1 was high enough to survive these oscillations, and re-entered in 1968. The perturbations of its orbit were studied for a long time and also served to measure the density of the air at high altitude.

## After the balloons {#dopo}

On Earth passive satellites had a short life for a reason that once again concerns the inverse square. A balloon reflects the signal in all directions, and the power that returns to the ground falls twice with the square of the distance: once on the way out and once on the way back. The links by Echo needed extremely powerful transmitters and enormous aerials, and the signal received was extremely weak. In July 1962 the satellite Telstar 1 transmitted television pictures across the Atlantic for the first time by receiving the signal, amplifying it with the power of its solar panels and transmitting it again: since then almost all communications satellites have been active. The space programme of {{colonia}} will follow the same path: the next relay for the distant valleys will be a compact satellite with a transmitter of its own, and the solar sail will use light only to move.

## The conclusions {#conclusioni}

The committee that Tomasz called together for the solar sail drew three lessons from the Vaar case. Every orbit must be calculated with all the forces, even the smallest, if they always act in the same direction. A satellite with a large area-to-mass ratio is a sail, even if nobody designed it as such. And a passive satellite in low orbit must be high enough to stand the oscillations of the perigee, or else have a small engine to correct them.

## Summary {#riassunto}

The balloon satellite of the Vaar outpost, twenty metres in diameter and forty kilograms in mass, had an area-to-mass ratio of about {{am|1}} m²/kg, and the light of the star gave it an acceleration of about {{ar|0}} µm/s², hundreds of thousands of times less than gravity. But the push, always in the same direction, changed the eccentricity of the orbit revolution after revolution and lowered the perigee by about {{pd|1}} km a day. In a few months the balloon entered the residual air and came down. Echo 1, in 1960, had shown the same effect in orbit round Earth.

## Check questions {#controllo}

::: esercizio The ratio of a compact satellite [base]
A compact satellite has a mass of 400 kg and a cross-section of 4 m². How much smaller is its area-to-mass ratio than that of the balloon?
>>> soluzione
$4/400 = 0.01$ m²/kg, about eight hundred times less than the balloon: the pressure of light disturbs it eight hundred times less.
:::

::: esercizio The acceleration of Echo 1 [medio]
Echo 1 had a cross-section of about 730 m² and a mass of about 70 kg. What acceleration did the light of the Sun, 1361 W/m², give it?
>>> soluzione
$a = (1361/3.00 \times 10^{8}) \times 730/70 \approx 4.7 \times 10^{-5}$ m/s².
:::

::: esercizio The perigee in a month [medio]
With the perigee going down by 3.4 km a day, how far does it go down in 30 days?
>>> soluzione
About 100 km.
:::

::: esercizio The heavier balloon [avanzato]
If the balloon had had the same cross-section and a mass of 160 kg, how far would the perigee have gone down in a hundred days?
>>> soluzione
The acceleration, and so the daily lowering, is reduced by a factor of four: about 0.85 km a day, that is about 85 km in a hundred days, leaving the perigee well above the residual air.
:::

::: esercizio There and back [medio]
For a passive reflector, by how much does the power received fall if the distance of the reflector doubles, both on the way out and on the way back?
>>> soluzione
Each leg brings in a factor $1/r^2$: when both distances double, the power falls by a factor of $4 \times 4 = 16$.
:::
