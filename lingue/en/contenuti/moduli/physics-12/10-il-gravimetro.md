---
id: m10
titolo: The gravimeter
sottotitolo: The history of the instruments that measure the gravitational field, from the pendulum of the geodesists to the springs of the prospectors, from the fall of a mirror in a vacuum to the two satellites that weigh the ice of the Earth, told in the abandoned observatory where the colony keeps its instruments
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: gravitational field; variation of the field with altitude; field inside a planet; superposition of fields; mass and weight; tides
fonti: Book of the galaxy, chapter “Gravitation”, paragraphs “Gravitational field, mass and weight” and “Spherical bodies and gravity near the surface”; W. Lowrie, Fundamentals of Geophysics (Cambridge University Press, 2007), chapter on gravity; NASA Jet Propulsion Laboratory, GRACE-FO, “Ice Sheets and Glaciers”; DLR, “Determining the weight of Earth from space” (2022)
c-ka: 1e-5/g*1e6
c-tm: 2*6.6743e-11*7.35e22*6.371e6/(3.844e8)^3*1e5
---
## The instrument room {#stanza}

The observatory on the southern hill of {{colonia}} was abandoned when the colony built the eclipse observatory on the ridge, but one of its rooms, well insulated, has become the store for the measuring instruments that are not needed every day. Lucía Ferreyra keeps there three gravimeters of different generations, and one morning she takes Mateus Ribeiro there to tell him how people came to measure the gravitational field with a precision of one part in a billion.

## The pendulum {#pendolo}

The first instrument was the pendulum. Its period depends on the length and on the field, and a pendulum carried from one place to another reveals differences in gravity. As early as the seventeenth century it was noticed that a pendulum calibrated in Paris slowed down near the equator, and the explanation, the rotation and the flattening of the Earth, became one of the first proofs of the shape of the planet. For two centuries geodesists carried extremely accurate pendulums from one station to another, counting swings for hours. The limit of the method lay in the measurement of the length and in the disturbances of the support: a few parts per million could be reached, some milligals.

## The spring {#molla}

Lucía’s first gravimeter is a cylindrical box with a graduated knob on top: a spring gravimeter, the type that from the 1930s onwards has made it possible to search for oil and minerals by measuring dozens of points a day. Inside, a small mass hangs from a spring in a lever geometry designed so that the system is extremely sensitive: a tiny variation in the field shifts the equilibrium by a great deal. The instrument measures the differences in the field from one point to another, leaving aside the absolute value, with a sensitivity of one hundredth of a milligal. Springs age and stretch slowly, and for this reason the measurements are made in loops, returning every few hours to a reference point to correct the drift.

The spring gravimeter feels the tides too. Twice a day the moon, and to a lesser extent the star, modify the field at every point of the planet, and their attractions are superimposed on that of the planet. On Earth the tide of the Moon changes the field by up to about a tenth of a milligal, and that of the Sun adds about half of that value: Lucía corrects every measurement with a tide table that Bao Tran calculates at the eclipse observatory.

## The falling mirror {#caduta}

The second instrument is a cylinder a metre and a half tall, connected to a laser: an absolute gravimeter. Inside a vacuum chamber, a mirror with three perpendicular faces, like those that reflect light back towards its source, is allowed to fall for about twenty centimetres. The beam of a laser is reflected by the falling mirror and is superimposed on a reference beam: every time the mirror descends by half a wavelength, the interference fringes pass from light to dark and back. An atomic clock counts the fringes and the time, and a computer derives the acceleration of the fall. By repeating the fall thousands of times, the instrument measures the absolute field with an uncertainty of a few microgals, a few parts in a billion.

Mateus does a calculation to get an idea of the difficulty. To measure $g$ with an uncertainty of one part in a hundred million in a fall of two tenths of a second, the position of the mirror at the end of the fall has to be known to within a couple of nanometres, and the time with an uncertainty of about a billionth of a second. The vacuum serves to eliminate air resistance; the atomic clock, to measure time; the laser, to supply a metre made of wavelengths.

## Two satellites {#satelliti}

The third instrument is on the wall, in a poster, because it flies in space. In March 2002 NASA and the German space agency launched two identical satellites, GRACE, which flew on the same orbit at a height of about 500 km, one behind the other at a distance of about 220 km. When the first satellite passed over a region with more mass, such as a mountain range or a glacier, it was drawn forward a little before the second, and their distance changed by a few micrometres. A microwave link between the two measured those variations, and from them the map of the gravitational field of the whole Earth was reconstructed every month.

The successive maps show how mass moves: the water of the seasons, aquifers being emptied, ice melting. According to the measurements of GRACE and of its successor, GRACE-FO, launched in 2018, Greenland has lost on average about 280 billion tonnes of ice a year since 2002, and Antarctica about 120. Lucía points to the poster for Mateus: two satellites chasing each other have weighed the ice of a planet, using only the principle of superposition and Newton’s law.

## The colony’s instrument {#colonia}

The colony still has no gravity satellites, and Lucía hopes to convince the council to launch two, small ones, to map the field of the planet. With the measurements on the ground, meanwhile, she has drawn the map of the anomalies of the islands: a maximum above the mine, where the iron-rich rocks are denser; a minimum above the strait, where water replaces rock. Every measurement of the spring gravimeter is anchored to a reference station measured with the absolute gravimeter, so that the whole has a secure reference.

## What it really measures {#davvero}

Mateus asks Lucía whether all three instruments measure the same quantity. Lucía answers yes and no. All of them measure the acceleration of a test mass with respect to the instrument, and so the sum of the attraction of the planet, of the moon, of the star and of the nearby masses, minus the centripetal acceleration due to the rotation. But the pendulum and the falling mirror measure the absolute value, the spring only the differences, and the satellites the variations over time, month after month. The equivalence principle adds a subtlety: an instrument resting on the ground cannot distinguish gravity from an acceleration of the ground itself. A distant earthquake, which makes the ground swing by a few micrometres, appears to the gravimeter as a variation of the field, and Lucía has to recognise it and discard it.

## Check questions {#controllo}

::: esercizio A milligal [base]
What fraction of the field of the planet does a milligal represent?
>>> soluzione
A milligal is $10^{-5}$ m/s², about {{ka|2}} parts per million of the field of {{g|2}} m/s².
:::

::: esercizio The tide of the Moon [medio]
Estimate the variation of the field produced by the Moon at the surface of the Earth, with the tidal formula and with a lunar mass of $7.35 \times 10^{22}$ kg, at the distance of $3.84 \times 10^8$ m and with $L$ equal to the Earth’s radius.
>>> soluzione
$\Delta g \approx 2GML/r^3$, about {{tm|3}} milligals, that is a little more than a hundred microgals.
:::

::: esercizio The satellites that chase each other [medio]
Why did the two GRACE satellites have to fly on the same orbit, one behind the other, instead of alone?
>>> soluzione
Because a mass below the orbit accelerates first the leading satellite and then the trailing one: the variation in their distance measures the difference in attraction between two nearby points, much more sensitive to local masses than the trajectory of a single satellite, disturbed by many other effects.
:::
