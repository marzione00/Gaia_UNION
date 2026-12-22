---
id: m09
titolo: From chords to sines
sottotitolo: [sottotitolo] At the camp of the first expedition, the history of trigonometry: Eratosthenes’ measurement, the tables of chords of Hipparchus and Ptolemy, the half-chords of the Indian astronomers, the word sinus born of a misunderstanding in translation, Regiomontanus’ treatise and Euler’s circle of radius one
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: radians and arc length; unit circle; sine and cosine; notable values; right-angled triangle
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Angoli orientati e radianti”, “La circonferenza goniometrica” and “Dai triangoli ai valori notevoli”; Claudius Ptolemy, Almagest, book I; Johannes Müller known as Regiomontanus, De triangulis omnimodis, written in 1464 and printed in Nuremberg in 1533; Leonhard Euler, Introductio in analysin infinitorum, Lausanne 1748
c-dth: 300/R*180/3.14159265
---
## [tit] The expedition’s camp {#campo}

The first expedition arrived twenty-seven years ago to prepare the foundation of {{colonia}}. Eight people lived for some months in this camp, of which the hulls of the modules remain, bent and covered with dust, and they measured the soil, the water and the radiation to choose the site of the colony. To find their bearings they used angles: the height of the star at noon, the directions of the hills, the distances obtained by triangulation. Ottavia Lanzoni takes the class here to tell where the tools used by the expedition come from.

## [tit] Eratosthenes and the shadow {#eratostene}

Around 240 BC, Eratosthenes of Cyrene, librarian in Alexandria, measured the circumference of the Earth with an angle. He knew that at Syene, in the south, on the day of the summer solstice the Sun at noon lit up the bottom of the wells, that is it stood at the zenith; at Alexandria, at the same instant, a vertical rod cast a shadow, and the rays formed with the vertical an angle of about a fiftieth of a full turn, $7.2°$. Since the Sun’s rays arrive parallel, that angle was also the angle at the centre of the Earth between the two cities, and the distance between Syene and Alexandria was therefore a fiftieth of the circumference.

Ottavia shows that the reasoning is the definition of the radian: the arc between two points is the radius times the angle at the centre. If on the planet two stations 300 kilometres apart on the same meridian measured the shadows of two rods at noon, they would find a difference of about {{dth|2}} degrees, and the radius would come to $300/(\text{angolo in radians})\approx{{R|0}}$ kilometres. Nicolò Fabbriani notes that an error of a hundredth of a degree in the angle, on a difference of a little more than two degrees, changes the radius by almost half a percentage point.

## [tit] The chords {#corde}

The Greek astronomers did not use the sine. They used the chord: given an angle at the centre of a circle, the length of the segment that joins the ends of the arc. Hipparchus of Nicaea, in the second century BC, compiled one of the first tables of chords, which allowed him to calculate the positions of the Sun and the Moon. In the second century AD Claudius Ptolemy, in Alexandria, inserted in the first book of the Almagest a table of chords for the angles from half a degree to 180 degrees, half a degree at a time, with a circle of radius 60 and the values written in the sexagesimal system.

The link with the sine is simple: the chord of an angle $\theta$ in a circle of radius $r$ is $2r\sin(\theta/2)$. A table of chords is, in essence, a table of the sines of the halved angles. To construct it Ptolemy used theorems of geometry equivalent to the addition and half-angle formulas.

## [tit] The half-chords and a wrong word {#sinus}

The Indian astronomers took the decisive step. In the Aryabhatiya, written in 499, Aryabhata uses the half-chord, the segment that goes from one end of the arc to the diameter, perpendicular to it: it is precisely the sine, multiplied by the radius. The Sanskrit word for the half-chord, jya, passed into Arabic as jiba, a word without any other meaning, written with its consonants alone. In the twelfth century the Latin translators read those consonants as jaib, which means fold or bay, and translated it with the Latin sinus, which has the same meaning. The name of the sine was born of a misunderstanding.

The astronomers of the Islamic world developed the subject. Al-Battani, around 900, systematically used sines and shadows, that is tangents, in astronomical calculations; in the thirteenth century Nasir al-Din al-Tusi wrote a treatise that made trigonometry an autonomous discipline, distinct from astronomy.

## [tit] Regiomontanus and Euler {#euler}

In Europe plane and spherical trigonometry was gathered into an organic treatise by Johannes Müller, known as Regiomontanus, who wrote the De triangulis omnimodis in 1464; the book was printed only in 1533. In it we find, among other things, the sine rule for plane triangles. In the following decades more and more precise tables were calculated, with many decimal digits, for astronomy and for navigation.

Until the eighteenth century sine and cosine were lengths of segments in a circle whose radius was chosen at will, often very large to avoid decimals. In 1748, in the Introductio in analysin infinitorum, Euler took the circle of radius 1 and treated sine and cosine as functions of the arc, that is of the angle in radians. It is the unit circle of the modules of this planet, and the reason why the formulas of trigonometry use radians.

## [tit] From tables to computers {#calcolatori}

For centuries the values of the sine were read from tables, calculated by hand with the addition and half-angle formulas. At the beginning of the seventeenth century the logarithms of Napier and Briggs made it possible to turn products into sums, and the tables of the logarithms of sines and tangents became the everyday tool of astronomers and navigators, until well into the twentieth century.

Another road opened in India. In the fourteenth century Madhava of Sangamagrama found that the sine of an angle in radians can be calculated with a sum of infinitely many smaller and smaller terms, $\sin x=x-\tfrac{x^3}6+\tfrac{x^5}{120}-\dots$, the series that in Europe was found again in the seventeenth century. For a small angle the first term is enough, and it is the small-angle approximation. Pocket calculators often use another method, called CORDIC, proposed in 1959 by Jack Volder: it rotates a vector with a sequence of small rotations of known size, and reads sine and cosine on its coordinates, as on the unit circle.

## What remains {#bilancio}

Eratosthenes measured the Earth with an angle and a distance, applying the idea that the arc is the radius times the angle. Hipparchus and Ptolemy used chords, equivalent to the sines of the halved angles; the Indian astronomers moved to half-chords, that is to sines, and the Latin name sinus was born of a wrong translation. The Islamic astronomers and then Regiomontanus made trigonometry an autonomous discipline, and Euler founded it on the circle of radius one. From tables calculated by hand people moved on to logarithms, to infinite series and to the rotations of computers. Before leaving the camp, Nicolò finds on the hull of a module a table of sines written in marker pen by the expedition, and photographs it for the colony’s archive.

## Check questions {#controllo}

::: esercizio [blocco] Eratosthenes’ calculation [base]
If the distance between Syene and Alexandria was 5000 stadia and the angle $7.2°$, what circumference did Eratosthenes obtain?
>>> soluzione
$7.2°$ is a fiftieth of $360°$, so the circumference is $50\cdot5000=250{,}000$ stadia.
:::

::: esercizio [blocco] A chord as a sine [base]
Work out the chord of an angle of $60°$ in a circle of radius 60, as in Ptolemy’s table.
>>> soluzione
$2\cdot60\cdot\sin30°=60$: the chord of $60°$ is equal to the radius, because the triangle formed by the centre and by the ends of the chord is equilateral.
:::

::: esercizio [blocco] The half-chord [base]
In a circle of radius 1, the sine of $30°$ is the half-chord of which arc? How long is it?
>>> soluzione
It is half of the chord of the arc of $60°$, twice the angle. The chord of $60°$ in a circle of radius 1 measures 1, so the half-chord, that is $\sin30°$, equals $\tfrac12$.
:::

::: esercizio [blocco] Madhava’s series [base]
Work out $\sin0.5$ with the first two terms of the series, $x-x^3/6$, and compare with the calculator’s value, about $0.4794$.
>>> soluzione
$0.5-0.125/6\approx0.5-0.0208=0.4792$, which differs from the true value by less than three ten-thousandths.
:::
