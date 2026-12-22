---
id: m11
titolo: A metre cut on the meridian
sottotitolo: Delambre, Méchain and the secret of Barcelona, from the French Revolution to the speed of light
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: physical quantities and units of measurement; International System and defining constants; random errors and systematic errors; traceability of measurements
fonti: K. Alder, The measure of all things. The seven-year odyssey and hidden error that transformed the world, Free Press (2002); J.-B. J. Delambre, Base du système métrique décimal, 3 volumes (Paris, 1806-1810); Bureau International des Poids et Mesures, history of the definitions of the metre (1889, 1960, 1983); Book of the galaxy, chapter “Measurements, units and uncertainty”
c-qp: 2*3.14159265*R/4
c-lm: qp*1000/1e7
---
## An idea in the camp of the first expedition {#campo}

When the first crew pitched their tents on {{pianeta}}, one of its members proposed as a joke to define a “metre of the planet”, as the French revolutionaries had done with the Earth: the ten-millionth part of the distance between the pole and the equator. With a radius of {{R|0}} kilometres, that distance is about {{qp|0}} kilometres, and the metre of the planet would have been about {{lm|3}} Earth metres long. The idea was dropped at once, but Nora Lindqvist still tells it to the students, because the story of the Earth’s metre shows how a unit is born and how much work it requires.

## A measure for all people {#rivoluzione}

At the end of the eighteenth century France had hundreds of different units of measurement, which changed from one town to another and often from one market to another. The revolution of 1789 wanted to replace them with a single system, rational and decimal, founded on nature instead of on the will of a sovereign. In 1791 a commission of the Academy of Sciences, with mathematicians like Lagrange, Laplace and Condorcet, proposed defining the unit of length as the ten-millionth part of the quarter of the Earth’s meridian, the distance from the north pole to the equator measured along the meridian of Paris. The name chosen was metre, from the Greek for “measure”.

Nobody could measure the meridian from the pole to the equator. It was decided to measure a stretch of it, between Dunkirk, on the English Channel, and Barcelona, on the Mediterranean, about a tenth of the whole quarter, and to obtain the rest from a knowledge of the shape of the Earth. The stretch had the advantage of crossing the parallel of 45 degrees, half-way between the pole and the equator, and of ending at sea level at both ends.

## Seven years of triangles {#triangoli}

The measurement was entrusted to two astronomers. Jean-Baptiste Delambre set out from Dunkirk southwards, Pierre Méchain from Barcelona northwards, with their meeting fixed at Rodez, in the south of France. The method was triangulation: clearly visible points were chosen, bell towers, towers, hilltops, and the angles of the triangles that they formed were measured with an instrument very precise for the time, Jean-Charles de Borda’s repeating circle. It was enough to measure with a rod the length of a single side, the base, to obtain all the distances by trigonometry. The latitudes of the ends were measured by observing the stars.

The work, begun in 1792, lasted until 1798. It passed through the Revolution, the Terror and the war with Spain, and the two astronomers, with their strange instruments on the towers, were stopped several times and treated as suspects. Meanwhile, in 1793, France adopted a provisional metre, calculated with measurements of the meridian made decades before. In 1799 the definitive value was engraved in a platinum bar, the metre of the Archives, deposited in Paris.

## The secret of Barcelona {#segreto}

The story has an implication that became fully known only two centuries later, thanks to the research of the historian Ken Alder. In 1793 Méchain, in Barcelona, had measured the latitude of the city from two different places, and the two values disagreed. The difference, of a few seconds of arc, was larger than his instruments should have allowed. Méchain could not find its cause and did not reveal it. Tormented by doubt, he tried for years to make amends with new measurements, and died in 1804 during an expedition to extend the meridian as far as the Balearic Islands.

Today we know that the error was not Méchain’s fault. It depended largely on atmospheric refraction and on small defects of the instrument, that is on systematic errors that no repetition could discover, and that the theory of errors of the time did not know how to treat. Indeed it was reflection on discrepancies of this type that led the mathematicians of the nineteenth century to develop the theory of measurement errors, including the method of least squares used in the chapter on the monolith.

## A metre a little too short {#corto}

The metre of the Archives turned out a little shorter than the definition required, by about two tenths of a millimetre. The main cause was the value of the flattening of the Earth used to extend the stretch measured to the whole quarter of the meridian, more than Méchain’s error: the Earth is not a sphere, and its shape was known with an uncertainty that we know today to be larger than expected. A quarter of a meridian in reality measures about 10,002 kilometres, two more than the value intended.

The difference has never had practical consequences. Once the bar was built, the metre was the bar, and the ten-millionth part of the meridian became a historical curiosity. It is a lesson that holds for every unit: the ideal definition serves to choose its value, the concrete realisation serves to use it, and when the two differ the realisation is usually chosen, so as not to change all the measurements already made.

## From the bar to light {#luce}

The story of the metre went on. In 1875 seventeen states signed the Metre Convention in Paris and founded the International Bureau of Weights and Measures. In 1889 the metre was redefined as the distance between two lines engraved on a new bar of platinum and iridium, the international prototype, of which every signatory state received a copy. In 1960 the bar was replaced by an atomic phenomenon, a certain number of wavelengths of the orange light emitted by krypton-86. In 1983, finally, the metre was defined as the distance travelled by light in vacuum in 1/299,792,458 of a second: the speed of light became an exact number, and the metre a consequence of the second.

Every step improved precision and universality. A bar is found in one place only and can be damaged; the light of krypton can be produced in every laboratory; the speed of light is the same everywhere, even on {{pianeta}}. The metre that the colony uses today is the same as the Earth’s, obtained with a laser and with the laboratory’s atomic clock, without the need for any copy of the bar of Paris.

## Check questions {#controllo}

::: esercizio The metre of the planet [base]
Work out the length that a “metre of the planet” defined as the ten-millionth part of the distance between the pole and the equator of {{pianeta}} would have, supposing the planet spherical with a radius of {{R|0}} km.
>>> soluzione
The quarter of the meridian is $2\pi R/4 \approx {{qp|0}}$ km. Its ten-millionth part is about {{lm|3}} Earth metres.
:::

::: esercizio Random or systematic error [medio]
Méchain’s discrepancy between two measurements of the latitude of Barcelona was not reduced by repeating the observations from the same place. What does this behaviour suggest about the nature of the error?
>>> soluzione
An error that does not decrease when the observations are repeated in the same conditions is systematic: it depends on the place, on the instrument or on the atmosphere, and always acts in the same direction. To discover it a different method is needed, for example another instrument or another star.
:::

::: esercizio Why the speed of light [medio]
Since 1983 the speed of light in vacuum has been by definition 299,792,458 m/s. What would happen if a very precise measurement found a different value?
>>> soluzione
The value of the speed of light would stay the same, because it is fixed by the definition. The realisation of the metre would change: the measurement would indicate an error in the instruments used to measure lengths or times, which would have to be calibrated again.
:::
