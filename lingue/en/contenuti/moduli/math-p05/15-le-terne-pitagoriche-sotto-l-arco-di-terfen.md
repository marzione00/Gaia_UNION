---
id: m15
titolo: Pythagorean triples under the Terfen arch
sottotitolo: A bridge between the arithmetic of the Gaussian integers and the topographical survey of a rock arch; right angles traced with a knotted rope, Pythagorean triples obtained as squares of Gaussian integers, the unique factorisation that produces them all, the rational points of the circle and the choice of the triangle that is least wrong
tipo: ponte
livello: applica
minuti: 40
luogo: raro:arco
concetti: Gaussian integers and units; sums of two squares; unique factorisation and Wilson's theorem
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs “Norma, divisibilità e quattro unità”, “Dalla divisione alla fattorizzazione” and “Quali interi sono somme di due quadrati”; the survey of the arch is invented
---
## An arch to be watched {#arco}

The Terfen arch is 38 metres wide and 27 high. Water and wind have dug it in a layer of soft rock, beneath a more resistant layer that today forms the vault. The weight of the vault compresses the rock along the curve, as happens to the wedge-shaped blocks of a stone arch, and the arch holds as long as its shape follows the line along which the thrusts are transmitted. On this planet gravity is 1.20 times that of the Earth, and for the same rock and shape an arch stands only if it is smaller, in the same proportion, than one on Earth. The arches of Terfen are therefore observed carefully: a small displacement of the bases may announce a collapse.

Wanda Ricchiuti has to install a network of benchmarks around the arch, to measure their position every year. The theodolite of the colony {{colonia}} is being repaired, and the first benchmarks have to be set out with tapes and ropes. The practical problem is to trace right angles on the ground with the greatest possible precision. Kesiro, who accompanies the team, proposes the oldest method.

## Right angles with a rope {#corda}

A closed rope with twelve equally spaced knots, stretched to form a triangle with sides of three, four and five intervals, has a right angle between the two shorter sides. It is the converse of Pythagoras’ theorem: a triangle with sides $a$, $b$, $c$ and $a^2+b^2=c^2$ is right-angled. The rope works because $3^2+4^2=5^2$ is an equality between integers, and integers can be counted without measuring instruments.

Wanda observes that the triple 3, 4, 5 is the smallest, and that larger triangles give more precise angles. So other triples of integers with $a^2+b^2=c^2$ are needed, Pythagorean triples. Kesiro knows 6, 8, 10, which is the same triple doubled, and asks how to find new ones. Ermelinda Saporiti answers that the Gaussian integers produce them all.

## Squares of Gaussian integers {#quadrati}

The norm is multiplicative, so the square of a Gaussian integer $a+bi$ has norm $(a^2+b^2)^2$, a perfect square. In coordinates,
$$(a+bi)^2=(a^2-b^2)+2ab\,i,\qquad (a^2-b^2)^2+(2ab)^2=(a^2+b^2)^2.$$
Every Gaussian integer therefore gives a triple. The class fills in a table: $(2+i)^2=3+4i$ gives the triple 3, 4, 5; $(3+2i)^2=5+12i$ gives 5, 12, 13; $(4+i)^2=15+8i$ gives 8, 15, 17; $(5+2i)^2=21+20i$ gives 20, 21, 29; $(6+i)^2=35+12i$ gives 12, 35, 37; $(5+4i)^2=9+40i$ gives 9, 40, 41.

The hypotenuses are 5, 13, 17, 29, 37 and 41: all primes of the form $4k+1$, that is sums of two squares. Kesiro notes that this is inevitable, because the hypotenuse is precisely $a^2+b^2$. To obtain primitive triples, with the three numbers without common divisors, it is enough to choose $a$ and $b$ coprime and of different parity.

## All the primitive triples {#primitive}

Ermelinda shows that the table leaves out no primitive triple. Let $x^2+y^2=z^2$ with $x$, $y$, $z$ without common divisors, $x$ odd and $y$ even, as must be the case because two odd numbers would give a sum congruent to 2 modulo 4, which is not a square. In $\mathbb Z[i]$ we have
$$(x+yi)(x-yi)=z^2.$$
The two factors are coprime. An irreducible $\pi$ that divided both would divide their sum $2x$ and their difference $2yi$. If $\pi$ divided 2, it would be an associate of $1+i$, and its norm 2 would divide $z^2$, while $z$ is odd, because $x$ is odd and $y$ is even. Otherwise $\pi$ would divide both $x$ and $y$, and a prime that divides the norm of $\pi$ would divide $x^2$ and $y^2$, against the hypothesis that the triple is primitive. By unique factorisation, if the product of two coprime numbers is a square, each is a square apart from a unit. So $x+yi=u\,(a+bi)^2$ with $u$ among $1$, $-1$, $i$ and $-i$, and comparing the coordinates we find the triple of the table again, possibly with the two shorter sides exchanged.

The argument uses two tools of the lattice: unique factorisation and the fact that there are only four units. In rings where factorisation is not unique, like that of the numbers $a+b\sqrt{-5}$, the same argument does not work.

## Rational points of the circle {#cerchio}

Dividing a triple by the hypotenuse we obtain a point $(x/z,\,y/z)$ of the circle of radius 1 with rational coordinates. For 3, 4, 5 it is the point $(3/5,\,4/5)$. Ermelinda shows a geometrical way of finding them all. We draw the line that passes through the point $(-1,0)$ with rational slope $t$; it meets the circle at a second point, which is calculated by solving an equation of second degree of which the root $-1$ is already known:
$$\left(\frac{1-t^2}{1+t^2},\ \frac{2t}{1+t^2}\right).$$
With $t=1/2$ we obtain $(3/5,\,4/5)$; with $t=2/3$ we obtain $(5/13,\,12/13)$. Writing $t=b/a$, the coordinates become $\big((a^2-b^2)/(a^2+b^2),\,2ab/(a^2+b^2)\big)$: it is once again the square of $a+bi$, divided by its norm. Geometry and arithmetic describe the same set, and since rational slopes are dense, the rational points are dense on the circle: every direction is approximated as closely as we like by a right-angled triangle that can be traced with a knotted rope.

## The triangle that is least wrong {#rilievo}

Wanda has to choose the triangle to be traced at the base of the arch. With tapes 30 metres long the triple 20, 21, 29 is the most suitable: the two shorter sides, almost equal, spread the error in a balanced way, and the hypotenuse fits in a single tape. Ermelinda estimates the precision. In a right-angled triangle with shorter sides $a$ and $b$ and hypotenuse $c$, an error $\Delta c$ in the hypotenuse shifts the right angle by about $c\,\Delta c/(ab)$ radians. With an error of one centimetre, for the rope of three, four and five metres we obtain $5\cdot0.01/12\approx0.004$ radians, about a quarter of a degree; for the triangle of 20, 21 and 29 metres we obtain $29\cdot0.01/420\approx0.0007$ radians, about four hundredths of a degree. Enlarging the triangle about six times reduces the angular error in the same proportion.

Kesiro proposes the triple 9, 40, 41 to cross the whole span of the arch with a side of 40 metres. Ermelinda works out $41\cdot0.01/360\approx0.0011$ radians: the triangle is larger, but more elongated, and the angular error is greater than that of the triple 20, 21, 29. The team traces two triangles of 20, 21 and 29 metres, one for each base of the arch.

## What remains {#bilancio}

Pythagorean triples are the squares of the Gaussian integers, and unique factorisation guarantees that there are no others, apart from multiples and exchanges. The primitive hypotenuses are sums of two squares, and therefore products of primes of the form $4k+1$. Divided by the hypotenuse, the triples become the rational points of the circle, all of which are described by a line through a fixed point. In surveying, a large triple with similar shorter sides traces the most precise right angle.

## Check questions {#controllo}

::: esercizio A triple from a square [base]
Work out $(7+2i)^2$ and obtain the corresponding Pythagorean triple. Is it primitive?
>>> soluzione
$(7+2i)^2=49-4+28i=45+28i$. The triple is 28, 45, 53, because $49+4=53$, and $28^2+45^2=784+2025=2809=53^2$. It is primitive, because 7 and 2 are coprime and of different parity.
:::

::: esercizio An impossible hypotenuse [medio]
Is there a primitive Pythagorean triple with hypotenuse 21?
>>> soluzione
No. The hypotenuse of a primitive triple is $a^2+b^2$ with $a$ and $b$ coprime, and its prime factors are of the form $4k+1$. Instead $21=3\cdot7$, with two primes of the form $4k+3$.
:::

::: esercizio The point of slope one third [medio]
Find the rational point of the unit circle that corresponds to the slope $t=1/3$, and the associated Pythagorean triple.
>>> soluzione
With $t=1/3$ we have $1+t^2=10/9$, and the point is $\big((8/9)/(10/9),\,(2/3)/(10/9)\big)=(4/5,\,3/5)$. The triple is 3, 4, 5 with the shorter sides exchanged: with $a=3$ and $b=1$, the square $(3+i)^2=8+6i$ gives 6, 8, 10, the same triple doubled.
:::
