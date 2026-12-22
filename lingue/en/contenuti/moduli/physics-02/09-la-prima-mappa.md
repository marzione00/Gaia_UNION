---
id: m09
titolo: The first map
sottotitolo: From the diary of the first crew, the twelve days in which a landing point became the origin of a reference frame
tipo: diario
livello: base
minuti: 30
luogo: sito:spedizione
concetti: reference frames; Cartesian components; polar coordinates and course angles; resolution along oblique directions; uncertainty of vector measurements; trigonometry and radians
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraphs “Reference frames, axes and coordinates” and “From the real world to the vector model”; the diary is invented, the methods are those of classical surveying
c-ap: 2000*sin(60*pi/180)/sin(70*pi/180)
c-px: ap*sin(40*pi/180)
c-py: ap*cos(40*pi/180)
---
## Day 1 {#g1}

Landed at 9.40 ship’s time, on a level stretch of hard gravel between the dunes and the first hills. Outside pressure less than a tenth of the Earth’s, ground temperature above fifty degrees at noon. The first task, after the checks on the ship, is to decide where we are. The orbital maps give the position with an uncertainty of a few kilometres, useless for building. We decide to fix a local reference ourselves: the origin is the centre of the landing pad, marked with a steel peg cemented into the rock. Every measurement of the coming years will start from here.

## Day 2 {#g2}

A direction is needed. The magnetic compasses move, because the planet has a magnetic field, but nobody knows how far magnetic north is from the geographic pole. We use the star. We plant a vertical rod two metres high, checked with the plumb line, and mark the tip of its shadow every twenty minutes, from morning to afternoon. The tips draw a curve. With a rope fixed to the foot of the rod we trace an arc of a circle: the curve of the shadows cuts it at two points, one in the morning and one in the afternoon, at which the shadow has the same length and therefore the star the same height. The straight line that joins the two points is the east-west direction, and its perpendicular is the north-south direction.

The method works well because the axis of the planet is almost perpendicular to the orbit: in one day the star hardly changes its declination, and the two equal heights fall symmetrically with respect to noon. The day here lasts a little more than fifteen and a half hours, and the star moves in the sky faster than on Earth.

## Day 3 {#g3}

We fix the axes. The $x$ axis points towards the east, the $y$ axis towards the north, the $z$ axis upwards, along the plumb line. We write it at the head of the register of measurements, with a sentence underlined twice: all courses are counted clockwise from the north, all mathematical angles anticlockwise from the $x$ axis, and every number carries its convention. The commander says that ten years from now someone will thank us.

## Day 4 {#g4}

We measure a base. Along the $x$ axis, starting from the origin, we stretch a fifty-metre steel tape forty times, with pegs at every stretch, and mark point B at 2000 metres from the origin A. The tape was calibrated on Earth at 20 degrees; here the ground is above fifty, and the tape lengthens. We calculate the correction with the expansion coefficient of steel and apply it to every stretch: over two thousand metres it amounts to several tens of centimetres, more than we expected.

## Day 5 {#g5}

Triangulation of the mesa to the north. From A, with the theodolite, the top of the mesa is seen on a bearing of 40 degrees; from B, on a bearing of 330 degrees. In the triangle formed by A, B and the top P, the angle at A is 50 degrees, that is the difference between the direction of B, at 90 degrees, and that of P; the angle at B is 60 degrees, between the direction of A, at 270, and that of P; the angle at P is therefore 70 degrees. The law of sines gives the distance

$$ AP = AB\,\frac{\sin 60^\circ}{\sin 70^\circ} \approx {{ap|0}}\ \mathrm{m} . $$

The components of the position of the top with respect to the origin are $AP\sin 40^\circ \approx {{px|0}}$ m towards the east and $AP\cos 40^\circ \approx {{py|0}}$ m towards the north. We repeat the measurement from a third point, C, and obtain a position that differs by about three metres. We keep the mean and write the uncertainty.

## Day 7 {#g7}

The theodolite reads angles to the hundredth of a degree, but the edge of the mesa is a jagged crest and the true top is hard to recognise: whoever looks into the telescope chooses a different point according to the light. Over a distance of almost two kilometres, an error of a tenth of a degree in the direction shifts the point by about three metres sideways. It is the deviation we found two days ago. The precision of the instrument far exceeds that with which the target is defined.

## Day 8 {#g8}

Comparison with the compasses. With the north obtained from the shadows, the magnetic compasses indicate a north shifted by about fourteen degrees towards the east. It is the magnetic declination of this place. We write it on the map, with the date, because on Earth declination changes in time; whether the same happens here, nobody knows yet. The auroras of the last few nights, intense and mobile, say that the planet’s magnetic field is alive and that the star often shakes it.

## Day 10 {#g10}

We have the positions of twelve points: the pad, the base, the mesa, the highest point of the hills, two isolated boulders, the mouth of a gully, five pegs along the perimeter of the future camp. We write them in a table with three columns: east, north, height. For the height we use the pad as zero.

## Day 12 {#g12}

We draw the first map, on a sheet of squared paper, on a scale of one centimetre to a hundred metres. In one corner, in a box, we write what is needed by whoever will use it: the origin, the orientation of the axes, the convention of the angles, the magnetic declination, the scale, the date and the uncertainty of the positions. Without that box the map would be a drawing. With the box it is a reference frame that anyone who arrives after us can extend, measurement after measurement, without having to begin again from the beginning.

## A note for those who read the diary {#nota}

The camp of the first expedition is a ruin today, and the pad is covered with sand. The steel peg is still in its place, and every map of the colony goes on counting distances from there. The diary shows the operations with which a reference frame is built on the ground: choosing a material origin, obtaining a direction from a repeatable phenomenon, fixing and writing down the conventions, measuring a base and carrying positions over with angles, estimating the uncertainty and declaring everything in a box that accompanies the numbers.

## Check questions {#controllo}

::: esercizio The tape in the heat [base]
A steel tape calibrated at 20 °C lengthens by about 11.5 millionths of its length for every degree of increase in temperature. By how much does a base of 2000 m measured at 50 °C lengthen? Does the distance measured turn out too long or too short?
>>> soluzione
$2000 \times 11.5 \times 10^{-6} \times 30 \approx 0.69$ m, about 1.7 cm for every 50 m stretch. The marks move apart, and the tape counts fewer metres than there really are: the distance measured turns out too short, and has to be corrected by adding about 69 cm.
:::

::: esercizio Another triangulation [medio]
From the same base, a boulder is seen from A on a bearing of 60° and from B on a bearing of 300°. Work out the angles of the triangle and the distance of the boulder from A.
>>> soluzione
Angle at A: $90^\circ - 60^\circ = 30^\circ$; angle at B: $300^\circ - 270^\circ = 30^\circ$; angle at the boulder: $120^\circ$. The triangle is isosceles, and $AP = 2000 \sin 30^\circ/\sin 120^\circ \approx 1155$ m.
:::
