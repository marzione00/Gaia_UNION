---
id: m02
titolo: The rotated stars of the Observatorium Mopa
sottotitolo: An applied chapter on complex numbers, starting from the images of an old astronomical archive; numbers with two coordinates, modulus and conjugate, division, the product that rotates and stretches, the polar form, the complex exponential, the roots of a number and the vertices of regular polygons
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:osservatorio
concetti: complex numbers and complex plane; modulus, conjugate and division; polar form and product as rotation; complex exponential and Euler's formula; nth roots and roots of unity
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Un numero con due coordinate”, “Il prodotto cambia scala e direzione”, “Costruire l’esponenziale complesso” and “Potenze, radici e poligoni regolari”; the archive of the observatory and its coordinates are invented
---
## An archive to be compared {#archivio}

The Observatorium Mopa was built by the first expedition and abandoned when the colony {{colonia}} built its own. The dome has collapsed, and the telescope has been taken to the colony, but the observatory’s computer still keeps thousands of images of the sky. From those measurements the length of the planet’s year, {{year|0}} Earth days, and its distance from the star were obtained. Ottavina Bartolozzi, the colony’s astronomer, wants to compare the old images with those of the new telescope, to look for the stars that have moved in so many years. She takes Smeralda Ricciotti’s class among the ruins, in front of the base of the old mounting.

The problem is that the two cameras see the same field of stars in a different way. With respect to the centre of the image, the positions recorded by the new camera are rotated and enlarged compared with those of the archive. Ottavina has identified one star in both images: in the archive it was at the point $(2;-1)$, in the new camera it is at $(3;1)$, with distances measured in millimetres on the sensor. Which transformation takes the old positions to the new ones? Smeralda proposes answering with a new type of number.

## Numbers with two coordinates {#coordinate}

The equation $x^2+1=0$ has no real solutions, because every real square is positive or zero. A larger set can however be built, in which an element indicated by $i$ satisfies $i^2=-1$. Its elements have the form $a+ib$, with $a$ and $b$ real, and are called complex numbers; $a$ is the real part, $b$ the imaginary part. Two complex numbers are equal when both coordinates coincide. The sum is made coordinate by coordinate, and the product follows the distributive property together with $i^2=-1$:
$$(a+ib)+(c+id)=(a+c)+i(b+d),\qquad (a+ib)(c+id)=(ac-bd)+i(ad+bc).$$
For example $(2+i)(1-3i)=2-6i+i-3i^2=5-5i$: the term $-3i^2$ becomes $+3$, and has to be checked before collecting the parts.

With the number $z=a+ib$ we associate the point $(a;b)$ of the plane, or the arrow that goes from the origin to that point. The star of the archive becomes the number $2-i$, that of the new camera $3+i$. The sum is the diagonal of the parallelogram built on the two arrows, and adding the same number to all the points translates the whole image. The modulus $|z|=\sqrt{a^2+b^2}$ measures the distance from the origin, and the conjugate $\bar z=a-ib$ is the point reflected in the real axis. Their product gives
$$z\,\bar z=a^2+b^2=|z|^2,$$
and makes division possible: $1/z=\bar z/|z|^2$ for every $z$ different from zero. So $1/(2+i)=(2-i)/5$, and Dalila Giacomazzi checks with the product: $(2+i)(2-i)=4+1=5$. Every non-zero complex number has an inverse, and the set of the complex numbers, indicated by $\mathbb C$, is a field. The distance between two points $z$ and $w$ is the modulus of the difference, $|z-w|$, and Ottavina will use it to measure how far a star has moved between two images taken by the same camera many years apart.

## The transformation of the two cameras {#trasformazione}

Now Smeralda returns to the star. If there is a number $w$ which, multiplied by the old position, gives the new one, then
$$w=\frac{3+i}{2-i}=\frac{(3+i)(2+i)}{(2-i)(2+i)}=\frac{6+3i+2i+i^2}{5}=\frac{5+5i}{5}=1+i.$$
Dalila wants to check with a second star. In the archive a fainter star was at $(1;2)$; if the transformation is multiplication by $1+i$, in the new camera it should be at $(1+2i)(1+i)=1+i+2i+2i^2=-1+3i$, that is at the point $(-1;3)$. Ottavina looks in the new image and finds it precisely there, within a tenth of a millimetre. Two stars confirm the same rule.

What does multiplication by $1+i$ do to the plane? The point $2-i$ is $\sqrt5$ from the origin, the point $3+i$ is $\sqrt{10}$: the distance has grown by a factor of $\sqrt2$, which is precisely the modulus of $1+i$. And the direction has rotated by 45°, the angle that the arrow of $1+i$ forms with the real axis. The new camera sees the sky rotated by an eighth of a turn and enlarged by about 41%.

## The product rotates and stretches {#prodotto}

Every complex number different from zero has a distance $r=|z|$ from the origin and a direction, described by an angle $\theta$ measured from the real axis, and it can be written
$$z=r\,(\cos\theta+i\sin\theta).$$
It is the polar form. The angle is fixed apart from multiples of a whole turn, because all those values describe the same point; for $z=0$ the direction is undetermined. If also $w=s\,(\cos\varphi+i\sin\varphi)$, expanding the product and using the addition formulas for the cosine and the sine we obtain
$$zw=rs\,\bigl(\cos(\theta+\varphi)+i\sin(\theta+\varphi)\bigr).$$
The moduli are multiplied and the angles are added. A multiplier of modulus 1 rotates every point by the same angle without changing its distance from the origin; a multiplier of modulus different from 1 adds to the rotation a stretch or a contraction.

The simplest case is $i$ itself, with modulus 1 and angle 90°. Multiplying by $i$ sends $a+ib$ to $-b+ia$, that is the point $(a;b)$ to the point $(-b;a)$: a quarter turn anticlockwise. Two multiplications by $i$ make half a turn and send every point to its opposite, and this is the geometrical reading of $i^2=-1$.

Smeralda writes multiplication by $w=c+id$ as a transformation of the coordinates:
$$\begin{pmatrix}c&-d\\d&c\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}ca-db\\da+cb\end{pmatrix}.$$
The determinant of the matrix is $c^2+d^2=|w|^2$. For $w=1+i$ it is 2: lengths grow by $\sqrt2$, areas double. Ottavina confirms that the smudges of the distant galaxies, in the new camera, occupy twice the area. Dalila asks whether a product can also give the mirror that reverses the image. Smeralda answers that reflection, like the conjugate, inverts the orientation of the plane, and no multiplication by a complex number produces it.

## Transformations in a row {#composizione}

Ottavina tells that the images of the new camera are then copied into a third format, used by the catalogue program, which rotates everything by a quarter turn and doubles the distances: it multiplies by $2i$. Passing from the archive to the catalogue requires two multiplications in a row, first by $1+i$ and then by $2i$, and Dalila combines them into one: $(1+i)\cdot2i=2i+2i^2=-2+2i$. In polar form the calculation can be read at once. The angles are added, $45^\circ+90^\circ=135^\circ$, and the moduli are multiplied, $\sqrt2\cdot2=2\sqrt2$; indeed $|-2+2i|=\sqrt8=2\sqrt2$, and the arrow of $-2+2i$ points at 135° from the real axis.

Smeralda asks what would happen if the multiplication by $1+i$ were applied eight times. In polar form the answer is immediate: eight rotations of 45° make a whole turn, and eight stretches of $\sqrt2$ multiply distances by $(\sqrt2)^8=16$. The result is multiplication by the real number 16. Dalila checks it by the other road: $(1+i)^2=2i$, $(2i)^2=-4$, $(-4)^2=16$. In the form $a+ib$ the same calculation would have required eight products with many terms.

## The exponential with an angle {#esponenziale}

Smeralda gives the direction a name: $E(\theta)=\cos\theta+i\sin\theta$. From the product just calculated it follows that
$$E(\theta+\varphi)=E(\theta)\,E(\varphi),\qquad E(0)=1.$$
It is the same law as that of the real exponential, in which adding the exponents means multiplying the results. This is why we write $e^{i\theta}=\cos\theta+i\sin\theta$, and for every complex number $x+iy$ we set $e^{x+iy}=e^x\,(\cos y+i\sin y)$. The definition coincides with the real exponential when $y=0$ and respects the rule $e^{z+w}=e^z\,e^w$. The formula $e^{i\theta}=\cos\theta+i\sin\theta$ is called Euler’s formula. With $\theta=\pi$ it gives $e^{i\pi}=-1$: half a turn takes the point 1 to the point $-1$, and $\pi$ appears because the angles are measured in radians.

The point $e^{i\theta}$ goes round the circle of radius 1 as $\theta$ grows, and after one turn it is back at the starting point: $e^{z+2\pi i}=e^z$. The complex exponential, unlike the real one, takes the same value at infinitely many points. This is why the equation $e^z=w$, with $w=r\,e^{i\theta}$ different from zero, has infinitely many solutions, $z=\ln r+i(\theta+2k\pi)$ with $k$ an integer, and a complex logarithm with a single value requires an interval for the angle to be chosen in advance.

## Three anchorages on a circle {#radici}

On the base of the old mounting three anchorage holes are left, 2 m from the centre and arranged at equal distances from one another. Ottavina wants to reuse them for a small portable telescope, and asks for the coordinates of the three holes, knowing that one of them lies on the axis that points towards the north of the site, chosen as the real axis.

Smeralda observes that the three points are the solutions of the equation $z^3=8$. From the rule for the product it follows, for every integer $n$, that $(\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta)$, de Moivre’s formula. To solve $z^n=w$ with $w=\rho\,e^{i\varphi}$ we require the modulus of $z$ to be $\rho^{1/n}$ and $n$ times its angle to differ from $\varphi$ by a multiple of a turn:
$$z_k=\rho^{1/n}\,e^{i(\varphi+2k\pi)/n},\qquad k=0,1,\dots,n-1.$$
With $n=3$, $\rho=8$ and $\varphi=0$, the modulus is 2 and the angles are 0°, 120° and 240°. The three holes are at $2$, at $2(\cos120^\circ+i\sin120^\circ)=-1+i\sqrt3$ and at $-1-i\sqrt3$. Dalila checks the second by another road: $(-1+i\sqrt3)^2=1-2i\sqrt3-3=-2-2i\sqrt3$, and multiplying once more by $-1+i\sqrt3$ we obtain $2-2i\sqrt3+2i\sqrt3+6=8$. Only one of the three roots is real, but on the circle the three positions are entirely equivalent.

For $n\ge3$ the $n$ roots always form the vertices of a regular polygon centred at the origin. The solutions of $z^n=1$ are called $n$-th roots of unity and are the powers of $\zeta=e^{2\pi i/n}$; multiplying by $\zeta$ takes each vertex to the next and the last to the first. The product $\zeta^a\zeta^b=\zeta^{a+b}$ depends only on the remainder of $a+b$ divided by $n$, and the roots of unity thus become a clock of remainders made with the rotations of the plane. The sum of all the $n$-th roots, for $n\ge2$, is zero: the arrows of the polygon balance one another. Ottavina notes that this is why the centroid of the three anchorages falls exactly at the centre of the base, under the axis of the telescope.

Before returning to the colony Dalila asks whether one can say which of two stars of the image is “larger” by comparing their complex numbers. Smeralda answers that in $\mathbb C$ there is no order compatible with the operations: in an ordered field every square is positive or zero, and $i^2=-1$ would prevent it. We compare real numbers associated with the complex ones, such as the modulus, which measures the distance from the centre, or the real part.

::: figura calcolo-math-p03
{"w":460,"h":400,"items":[{"t":"arrow","p":[26,200,444,200],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[230,378,230,12],"c":"ax","w":1.4,"head":9},{"t":"text","p":[444,234],"s":"real part","c":"ax","size":13,"a":"end"},{"t":"text","p":[239,20],"s":"imaginary part","c":"ax","size":13,"a":"start"},{"t":"line","p":[296.67,200,296.67,205],"c":"ax"},{"t":"text","p":[296.67,219],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"poly","pts":[[363.33,200],[362.92,189.5],[361.69,179.06],[359.65,168.75],[356.81,158.64],[353.18,148.78],[348.8,139.24],[343.69,130.07],[337.87,121.33],[331.39,113.07],[324.28,105.36],[316.59,98.22],[308.37,91.72],[299.67,85.88],[290.53,80.74],[281.02,76.34],[271.2,72.7],[261.13,69.85],[250.86,67.8],[240.46,66.57],[230,66.15],[219.54,66.57],[209.14,67.8],[198.87,69.85],[188.8,72.7],[178.98,76.34],[169.47,80.74],[160.33,85.88],[151.63,91.72],[143.41,98.22],[135.72,105.36],[128.61,113.07],[122.13,121.33],[116.31,130.07],[111.2,139.24],[106.82,148.78],[103.19,158.64],[100.35,168.75],[98.31,179.06],[97.08,189.5],[96.67,200],[97.08,210.5],[98.31,220.94],[100.35,231.25],[103.19,241.36],[106.82,251.22],[111.2,260.76],[116.31,269.93],[122.13,278.67],[128.61,286.93],[135.72,294.64],[143.41,301.78],[151.63,308.28],[160.33,314.12],[169.47,319.26],[178.98,323.66],[188.8,327.3],[198.87,330.15],[209.14,332.2],[219.54,333.43],[230,333.85],[240.46,333.43],[250.86,332.2],[261.13,330.15],[271.2,327.3],[281.02,323.66],[290.53,319.26],[299.67,314.12],[308.37,308.28],[316.59,301.78],[324.28,294.64],[331.39,286.93],[337.87,278.67],[343.69,269.93],[348.8,260.76],[353.18,251.22],[356.81,241.36],[359.65,231.25],[361.69,220.94],[362.92,210.5],[363.33,200]],"c":"muted","w":1.6},{"t":"poly","pts":[[363.33,200],[163.33,84.09],[163.33,315.91],[363.33,200]],"c":"force2","w":1.6,"dash":1},{"t":"poly","pts":[[230,200],[363.33,200]],"c":"force","w":2.2},{"t":"circle","p":[363.33,200,5.5],"c":"force"},{"t":"poly","pts":[[230,200],[163.33,84.09]],"c":"force","w":2.2},{"t":"circle","p":[163.33,84.09,5.5],"c":"force"},{"t":"poly","pts":[[230,200],[163.33,315.91]],"c":"force","w":2.2},{"t":"circle","p":[163.33,315.91,5.5],"c":"force"},{"t":"arc","p":[230,200],"r":30,"a":[0,120],"c":"force3"},{"t":"text","p":[260,170],"s":"120°","c":"force3","size":13,"a":"start"},{"t":"text","p":[373.33,190],"s":"2","c":"ax","size":15,"a":"start"},{"t":"text","p":[153.33,78.09],"s":"−1 + i√3","c":"ax","size":13,"a":"end"},{"t":"text","p":[153.33,333.91],"s":"−1 − i√3","c":"ax","size":13,"a":"end"}]}
---
The three solutions of $z^3=8$ lie on the circle of radius 2, 120° from one another: $2$, $-1+i\sqrt3$ and $-1-i\sqrt3$. They form an equilateral triangle, and only one is real.
:::

## Check questions {#controllo}

::: esercizio A product and a check [base]
Work out $(3+2i)(1-i)$ and check that the modulus of the result is the product of the moduli.
>>> soluzione
$(3+2i)(1-i)=3-3i+2i-2i^2=5-i$. The modulus is $\sqrt{26}$; the moduli of the factors are $\sqrt{13}$ and $\sqrt2$, whose product is $\sqrt{26}$.
:::

::: esercizio A camera rotated by a quarter turn [medio]
A third camera records the stars multiplying their positions by $2i$. Where does the star of the archive at $(2;-1)$ end up? By how much do areas change?
>>> soluzione
$(2-i)\cdot2i=4i-2i^2=2+4i$, that is the point $(2;4)$. The modulus of $2i$ is 2, so areas grow by a factor of $2^2=4$.
:::

::: esercizio Four anchorages [medio]
Find the solutions of $z^4=16$ and draw them.
>>> soluzione
Modulus $16^{1/4}=2$, angles 0°, 90°, 180°, 270°: $2$, $2i$, $-2$, $-2i$, vertices of a square centred at the origin.
:::
