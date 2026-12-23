---
id: m10
titolo: Biography of the theodolite
sottotitolo: Four centuries of an instrument that measures two angles, from Digges’s book to the total station set up on the monolith
tipo: strumento
livello: applica
minuti: 35
luogo: raro:inselberg
concetti: polar coordinates and course angles; Cartesian components; uncertainty of vector measurements; reference frames; trigonometry and radians
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraph “Vector measurements, resolution and uncertainty”; L. Digges, A Geometrical Practise named Pantometria (1571); W. Roy, reports on the triangulation between Greenwich and Paris, Philosophical Transactions of the Royal Society (1785, 1787, 1790); Science Museum, London, record of Ramsden’s great theodolite; the station on the monolith is invented
c-dd: 1250
c-hz: dd*cos(-4.5*pi/180)
c-tx: hz*sin(215*pi/180)
c-ty: hz*cos(215*pi/180)
c-tz: dd*sin(-4.5*pi/180)
c-tq: -tz
c-as: 32000*pi/(180*3600)*100
c-rk: 2000*pi/(180*3600)*1000
---
## An instrument for two angles {#due-angoli}

On the top of the monolith to the south of the colony, an isolated rock that overlooks the plain from almost a hundred metres, there is a concrete pillar with a steel plate in the centre. It is the most important station point of the surveying network of {{colonia}}, and once a month Selin Aydın’s team mounts the total station on it, the modern heir of the theodolite. The instrument does one thing only, with great precision: it measures two angles. One is the horizontal angle, the azimuth, that is the direction of a target on the horizontal plane with respect to a reference direction; the other is the vertical angle, the elevation of the target above the horizon or its depression below. The total station adds a third number, the distance, measured with a pulse of light.

Two angles and a distance are the spherical coordinates of a point with respect to the instrument. To turn them into Cartesian components, with the $x$ axis towards the east, the $y$ axis towards the north and the $z$ axis upwards, the distance is first projected on the horizontal plane and then resolved with the azimuth:

$$ x = d\cos\epsilon\,\sin\alpha, \qquad y = d\cos\epsilon\,\cos\alpha, \qquad z = d\sin\epsilon, $$

where $\alpha$ is the azimuth counted clockwise from the north and $\epsilon$ is the elevation. A peg at the foot of the monolith, measured at {{dd}} m with an azimuth of 215 degrees and an elevation of $-4.5$ degrees, has components of about {{tx|0}} m towards the east, {{ty|0}} m towards the north and {{tz|0}} m vertically with respect to the instrument. The three negative components say that the peg lies to the south-west of the instrument and about {{tq|0}} metres lower.

## The name and the origins {#origini}

The idea of measuring angles between distant points to build a map is older than the name of the instrument. In 1533 the Frisian mathematician Gemma Frisius described in a booklet the method of triangulation: from two points of a known base the angles towards a third point are measured, and the geometry of triangles gives its position. The diary of the first crew of this planet tells of an application of it.

The name “theodolite” appears for the first time in 1571, in the Pantometria of the Englishman Leonard Digges, published after his death by his son Thomas. Digges’s instrument was a graduated circle with an alidade, that is a rotating rod with two sights, for sighting the targets. The origin of the word is uncertain. The instruments of the following centuries added a vertical circle, to measure elevations, a spirit level, to make the main circle horizontal, and a telescope in place of the sights.

## The great theodolite {#ramsden}

In 1783 a French proposal reached the Royal Society of London: to connect the observatories of Paris and Greenwich with a chain of triangles, so as to compare their positions precisely. The Royal Society accepted, and General William Roy, charged with the work on the English side, asked the London maker Jesse Ramsden for a new instrument. Ramsden took three years, from 1784 to 1787, and the delays caused a public controversy with Roy. The result was the great theodolite, with a horizontal circle about 91 centimetres in diameter.

The precision of the instrument came from another invention of Ramsden’s, the dividing engine, with which he engraved the marks of the circles much more regularly than previous makers. The marks of the great circle were a quarter of a degree apart, about two millimetres, and two microscopes with micrometers allowed fractions to be read down to about one second of arc. A second of arc is a tiny angle: at 32 kilometres, the typical distance between two stations of the triangulation, it corresponds to a sideways shift of about {{as|1}} centimetres. From Roy’s triangulation came the great surveying network of Great Britain, and the Ordnance Survey, the British mapping agency, was founded in 1791.

## A mountain higher than all the others {#everest}

In the nineteenth century the largest theodolites travelled as far as India, for the great triangulation of the subcontinent begun in 1802. The heaviest instruments required whole teams of porters, and the stations were built on towers to see over the forest. From the plains of the north, more than a hundred kilometres away, the observers measured the angles of elevation of the peaks of the Himalaya. With the distances obtained from the triangulation and the elevations, in 1852 the mathematician Radhanath Sikdar calculated that the peak marked as Peak XV was the highest of the chain. In 1856 its height was announced as 29,002 feet, about 8840 metres, a few metres less than the value measured today with satellites. The calculation required the elevations to be corrected for the curvature of the Earth and for the refraction of the atmosphere, which bends the rays of light and makes targets appear higher than they are.

## From glass to light {#moderno}

In the twentieth century metal circles gave way to glass circles, engraved with extremely thin marks and read through an internal optical system. In the 1920s the Swiss Heinrich Wild designed theodolites of this type, compact and light, which spread all over the world. In the middle of the century electronic distance meters appeared, which measured distance from the time taken by a beam of light or of microwaves to go and return. Later the two instruments were merged in the total station, which reads the circles with electronic sensors, measures the distance with a laser and records the coordinates directly. Today the receivers of navigation satellites have replaced the theodolite in many jobs; the total station remains irreplaceable on building sites, in tunnels and wherever satellites are hard to see.

## The station on the monolith {#monolite}

On {{pianeta}} there are no navigation satellites, and the total station is the main surveying instrument. Selin’s team uses it with a procedure that Roy would have recognised. Before every session they check that the horizontal circle is level with the electronic levels and orient the instrument by sighting a known point, the peg of the first expedition. Every angle is measured twice, with the telescope upright and then inverted, turned by 180 degrees: the mean of the two readings eliminates some errors of construction of the instrument, like a small defect of perpendicularity between the telescope and its axis of rotation. It is an example of how a measurement is designed so that a systematic error cancels by itself.

The uncertainty of the colony’s station is about one second of arc on the angles. On a target at two kilometres, a second of arc corresponds to about {{rk|0}} millimetres of sideways shift, less than the width of a reflecting prism. With distances of a few kilometres, the colony’s network has positions known to within a centimetre.

## Check questions {#controllo}

::: esercizio A target high up [medio]
The station on the monolith measures a lighthouse at 3200 m, with azimuth 40° and elevation $+2.0^\circ$. Work out the components of the lighthouse with respect to the instrument.
>>> soluzione
The horizontal projection is $3200\cos 2^\circ \approx 3198$ m. So $x \approx 3198\sin 40^\circ \approx 2056$ m, $y \approx 3198\cos 40^\circ \approx 2450$ m and $z = 3200\sin 2^\circ \approx 112$ m.
:::

::: esercizio One minute of arc [base]
An old theodolite reads angles to the minute of arc, that is to a sixtieth of a degree. What sideways shift corresponds to one minute of arc on a target at 5 km?
>>> soluzione
One minute of arc is $\pi/(180 \times 60) \approx 2.91 \times 10^{-4}$ rad. The sideways shift is $5000 \times 2.91 \times 10^{-4} \approx 1.5$ m.
:::

::: esercizio Telescope upright and inverted [medio]
A target is read at 47.2531° with the telescope upright and at 47.2547° with the telescope inverted. What value is adopted, and how large is the instrument error that the double reading eliminates?
>>> soluzione
The mean is adopted, 47.2539°. The two readings differ by 0.0016°; an error that changes sign when the telescope is inverted is half of the difference, about 0.0008°, that is about 2.9 seconds of arc.
:::
