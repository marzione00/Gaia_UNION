---
id: m08
titolo: The wrong way back
sottotitolo: Three vector mistakes in the log of a rover that ended up off the track, and the rules that the colony drew from them
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: polar coordinates and course angles; sum and difference of vectors; Cartesian components; magnitude, line of action and direction; dead reckoning
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraphs “Reference frames, axes and coordinates” and “Sum and difference: composing displacements, velocities and forces”; the story of the rover is invented
c-ex: 20*sin(30*pi/180)
c-ey: 20*cos(30*pi/180)
c-sep: sqrt((ey-ex)^2+(ey-ex)^2)
c-mx: (sin(350*pi/180)+sin(10*pi/180))/2
c-my: (cos(350*pi/180)+cos(10*pi/180))/2
c-mr: sqrt(mx^2+my^2)
---
## The wreck on the plain {#relitto}

Half-way between the colony and the eastern hills, an exploration rover lies tilted on one side, with its wheels sunk in the sand. It has been there since the colony’s second year. The crew, two technicians, were recovered after a night in the open, shut in the pressurised cabin; the rover was not. Every new caravan driver is taken to see it, and Selin Aydın has them read the pages of the logbook recovered from the computer’s memory. Three mistakes, each of them trivial, had added up until they brought the rover eleven kilometres from the point where the crew believed they were.

## First mistake: two conventions for the same angle {#convenzioni}

The mission was to reach an outcrop 20 km from the colony, on a course of 30 degrees, towards the north-north-east. The navigator entered it in the autopilot as “30”. The autopilot software, however, written by another team, interpreted angles according to the mathematical convention: measured from the east, anticlockwise. For the software, 30 degrees indicated a direction towards the east-north-east.

The two directions are symmetrical with respect to the bisector between north and east, and the displacement exchanges its components. The navigator expected an arrival point with components of about {{ex|1}} km towards the east and {{ey|1}} km towards the north; the rover went instead towards a point with {{ey|1}} km towards the east and {{ex|1}} km towards the north. The distance between the two points, calculated with Pythagoras’ theorem on the differences of the components, is about {{sep|1}} km. An angle of thirty degrees written without its convention had produced an error of position of over ten kilometres.

The mistake stayed invisible for hours, because the ground was similar everywhere and the rover proceeded in a straight line, without hesitation. It was revealed only by the comparison with a known point: the hills that should have appeared on the left appeared straight ahead.

## Second mistake: the mean of two angles {#media}

When the crew noticed that they were off course, they decided to estimate the direction of the colony with two solar compasses, instruments that obtain the direction from the position of the star. One indicated a course of 350 degrees, the other of 10 degrees. One of the technicians calculated the arithmetic mean, $(350 + 10)/2 = 180$, and the rover headed south.

The two compasses instead indicated almost the same direction, north, with a difference of only twenty degrees: one ten degrees to the west of north, the other ten degrees to the east. The arithmetic mean of two angles works only when the two angles are far from the point where the scale starts again from zero. Near 0 and 360 degrees, that is at north in the convention of courses, it gives absurd results. The correct way to average two directions is to average their unit vectors: we add the vectors of magnitude one that point in the two directions and look at the direction of the sum. With the two courses of the log, the mean of the unit vectors has components of about $({{mx|3}},\ {{my|3}})$: a direction exactly towards the north, as we expect. The magnitude of the mean, about {{mr|3}}, a little less than one, also says that the two directions were very close; if they had been opposite, the magnitude would have been zero, and no mean would have made sense.

## Third mistake: adding the lengths {#lunghezze}

After an hour towards the south the crew noticed the new mistake and turned back towards the north. In the log one of the two noted: “We did 8 km south and then 6 km east looking for the track. We are 14 km from the point of the second stop.” The sum of the lengths gives the distance travelled, a scalar quantity; the distance from the point of the stop is the magnitude of the displacement, and requires the vector sum. With two perpendicular legs the magnitude is $\sqrt{8^2 + 6^2} = 10$ km. On the basis of the wrong number the crew estimated that the battery would not be enough to return to the point of the stop, where there was a recharging depot, and chose to proceed towards the hills. The rover got stuck in the sand two kilometres further on.

## What they have in common {#comune}

The three mistakes arise from the same defect: treating a vector piece of information as if it were a number. The first forgets that an angle makes sense only with its convention; the second applies to a direction the mean that is used for numbers on a line; the third adds magnitudes where vectors were to be added. None of the three required difficult calculations, and all three would have been avoided by writing the components.

## The colony’s rules {#regole}

After the accident the colony’s council adopted four rules, still hanging in the rover shed.

1. Every angle is written with its convention: “course 30°, clockwise from north” or “angle 30°, anticlockwise from east”.
2. Every program that receives angles declares in its documentation the convention it uses, and the convention is checked with a test case before every mission.
3. Directions are averaged as unit vectors, never as numbers.
4. Displacements are added with components, and the logbook gives for every leg the components towards the east and towards the north beside the length and the course.

The third rule also has a meteorological application. The colony’s station calculates the mean direction of the wind by adding the unit vectors of the directions measured, and a later module shows what happens if the degrees are averaged directly.

## Check questions {#controllo}

::: esercizio Course or angle [base]
A navigator enters “course 120°” in a program that uses the mathematical convention. In which direction does the rover go, expressed as a course?
>>> soluzione
The program interprets 120° anticlockwise from the east. With the formula $\beta = 90^\circ - \theta$ the course is $90 - 120 = -30^\circ$, that is 330°: the rover goes towards the north-north-west instead of towards the east-south-east.
:::

::: esercizio The mean of three courses [medio]
Three readings of a compass give 340°, 355° and 15°. Work out the mean direction with unit vectors. What would the arithmetic mean give?
>>> soluzione
The eastward components of the unit vectors are $\sin 340^\circ \approx -0.342$, $\sin 355^\circ \approx -0.087$ and $\sin 15^\circ \approx 0.259$, with sum $-0.170$; the northward components are $0.940$, $0.996$ and $0.966$, with sum $2.902$. The mean course is $360^\circ - \arctan(0.170/2.902) \approx 356.6^\circ$. The arithmetic mean would give $236.7^\circ$, towards the south-west.
:::
