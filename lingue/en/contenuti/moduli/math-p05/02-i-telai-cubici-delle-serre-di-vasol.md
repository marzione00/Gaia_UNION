---
id: m02
titolo: The cubic frames of the Vasol greenhouses
sottotitolo: An applied chapter on the symmetries of roots, starting from the frames of the membrane greenhouses and from the grid of their nozzles; Viète’s relations between coefficients and roots, the automorphisms of a field, the minimal polynomial and algebraic conjugates, the Galois group and the limit of formulas by radicals, then the Gaussian integers with their four units and the division with a remainder chosen by closeness
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: Vieta's relations; automorphisms of a field; minimal polynomial and algebraic conjugates; Galois group and solvability by radicals; Gaussian integers and units; Euclidean division and Euclid's algorithm
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs “I coefficienti ricordano le radici senza ordinarle”, “La formula quadratica separa una coppia simmetrica”, “Un campo che ammette una riflessione algebrica”, “Quattro radici e soltanto quattro simmetrie”, “Una sola radice che contiene due radicali”, “Il gruppo di Galois e i limiti delle formule”, “Norma, divisibilità e quattro unità” and “Una divisione con resto scelta per vicinanza”, and problem AV-P05.02; the irrigation robot of the greenhouses is invented
---
## Three lengths in a frame {#telaio}

The Vasol greenhouses, where five growers produce the food of the colony {{colonia}}, are built with cubic frames with an edge of one metre, closed by transparent membranes. At this distance the star gives less than half of the light that the Earth receives from the Sun, and rows of red and blue lamps complete the lighting. Loredana Zanchetta, one of the growers, shows Ermelinda Saporiti’s class the cables that stiffen every frame: one runs along the diagonal of a face and measures $\sqrt2$ metres, another crosses the cube from one vertex to the opposite one and measures $\sqrt3$ metres.

Kesiro notes that the two lengths are roots of very similar equations, $x^2=2$ and $x^2=3$, and asks whether a number system containing both behaves like $\mathbb Q(\sqrt2)$, studied in the common room. Ermelinda answers that to understand this it is best to look at the roots of an equation all together, and to ask what the coefficients remember of them.

## The coefficients and the roots {#viete}

If a monic polynomial of degree three has roots $r_1$, $r_2$, $r_3$, it is written as the product of three factors, and expanding it we find
$$(x-r_1)(x-r_2)(x-r_3)=x^3-(r_1+r_2+r_3)\,x^2+(r_1r_2+r_1r_3+r_2r_3)\,x-r_1r_2r_3.$$
To obtain the coefficient of $x^2$ we choose $-r_j$ from one factor and $x$ from the other two; for the coefficient of $x$ we choose the roots from two factors, and the two negative signs compensate each other. They are Viète’s relations, which hold in every degree. Every coefficient is a symmetrical expression: if the names of the roots are rearranged its value stays the same.

Loredana proposes a check. The roots 1, 2 and 3 have sum 6, sum of the products in pairs 11 and product 6, and so they are the roots of $x^3-6x^2+11x-6$. The sum of their squares is obtained from the coefficients without solving the equation: $(1+2+3)^2-2\,(2+3+6)=36-22=14$, and indeed $1+4+9=14$. The same formula would work even if the roots were difficult to write. The coefficients keep everything that is common to the roots and forget the order: the six permutations of the three roots give the same polynomial.

For second degree what is forgotten is recovered with a single square root. If $x^2-sx+p$ has roots $r_1$ and $r_2$, we have $r_1+r_2=s$ and $r_1r_2=p$, and the square of the difference too, $(r_1-r_2)^2=s^2-4p$, is symmetrical, because the exchange changes the sign of the difference and leaves its square unchanged. Calling $\Delta=s^2-4p$ the discriminant, we obtain the formula
$$r_{1,2}=\frac{s\pm\sqrt\Delta}{2}.$$
The choice of sign distinguishes the two roots; the coefficients knew only the pair.

## Symmetries that respect the operations {#automorfismi}

The polynomial $x^2-2$ has roots $\sqrt2$ and $-\sqrt2$. The conjugation $\sigma(a+b\sqrt2)=a-b\sqrt2$ exchanges the two roots, leaves the rational numbers fixed and respects sums and products, as can be checked by expanding. Applied twice it gives back the initial number. A one-to-one correspondence of a field with itself that respects the operations is called an automorphism. For $\mathbb Q(\sqrt2)$ there are exactly two of them, the identity and conjugation, because the image of $\sqrt2$ must have square 2, and it can be only $\sqrt2$ or $-\sqrt2$.

The field of the cables of the frame is written $K=\mathbb Q(\sqrt2,\sqrt3)$, and its elements have the form
$$a+b\sqrt2+c\sqrt3+d\sqrt6,\qquad a,b,c,d\in\mathbb Q.$$
The way of writing them is unique. The delicate point is that $\sqrt3$ lies outside $\mathbb Q(\sqrt2)$: if it were $\sqrt3=a+b\sqrt2$, squaring we would have $3=a^2+2b^2+2ab\sqrt2$, so $ab=0$, and there would remain $a^2=3$ or $b^2=3/2$, both impossible with rational numbers. The second extension doubles the dimension, from two to four, as the tower law predicts.

An automorphism of $K$ that fixes the rational numbers sends $\sqrt2$ to a root of $x^2-2$ and $\sqrt3$ to a root of $x^2-3$. It can choose the two signs independently, and four transformations are obtained; the sign of the image of $\sqrt6=\sqrt2\,\sqrt3$ is already fixed by the product. Kesiro counts the permutations of the four roots $\pm\sqrt2$, $\pm\sqrt3$: there are $4!=24$. Ermelinda asks him to try the exchange of $\sqrt2$ with $\sqrt3$. Its image would have to turn the equality $(\sqrt2)^2=2$ into $(\sqrt3)^2=2$, which is false. Of the twenty-four permutations, only four respect all the relations with rational coefficients. The four transformations form a group, and each, composed with itself, gives the identity.

## A single root for two radicals {#coniugati}

Loredana observes that the sum of the two cables, $\alpha=\sqrt2+\sqrt3$, seems to mix the two roots irreversibly. Ermelinda shows that nothing is lost. Since $(\sqrt3+\sqrt2)(\sqrt3-\sqrt2)=1$, we have $1/\alpha=\sqrt3-\sqrt2$, and so
$$\sqrt3=\frac{\alpha+\alpha^{-1}}{2},\qquad \sqrt2=\frac{\alpha-\alpha^{-1}}{2}.$$
The field generated by $\alpha$ contains both roots and coincides with $K$.

To find a rational equation for $\alpha$ we square, $\alpha^2=5+2\sqrt6$, isolate the radical and square again: $(\alpha^2-5)^2=24$, that is
$$\alpha^4-10\alpha^2+1=0.$$
The four automorphisms send $\alpha$ to $\sqrt2+\sqrt3$, $-\sqrt2+\sqrt3$, $\sqrt2-\sqrt3$ and $-\sqrt2-\sqrt3$, all distinct and all roots of the same polynomial. No rational polynomial of lower degree can vanish at $\alpha$, because then $\mathbb Q(\alpha)$ would be described with fewer than four independent powers, while it has dimension four. The polynomial found is therefore the minimal polynomial of $\alpha$, and its four roots are the algebraic conjugates of $\alpha$. The name extends quadratic conjugation: here a number has three companions, and counting the number itself the conjugates are four, as many as the degree of the field.

## The group and the formulas {#galois}

Ermelinda gathers the examples into a definition. The splitting field of a polynomial with rational coefficients is the smallest field that contains the rational numbers and all the complex roots of the polynomial. The Galois group is the set of the automorphisms of that field that fix the rational numbers, with composition as its operation. Every automorphism permutes the roots: applying it to the equality $P(r)=0$, the coefficients stay the same, and we obtain $P(\sigma(r))=0$.

In second degree the group has two elements, and one square root separates the pair. For $(x^2-2)(x^2-3)$ the group has four elements, and two independent square roots are enough. Galois theory makes precise the relation between a group and the possibility of solving the equation by extracting roots. A group is called solvable if it breaks up into a finite chain of subgroups, each normal in the previous one, with commutative quotients. It can be proved, with tools that go beyond these examples, that a polynomial is solved by radicals exactly when its Galois group is solvable. The theorem of Abel and Ruffini is a consequence: there is no formula that, with a finite number of arithmetical operations and of extractions of roots, gives the solutions of every equation of fifth degree starting from the coefficients.

Kesiro asks whether equations of fifth degree are then unsolvable. Ermelinda distinguishes three statements. Some quintics are solved by radicals: for $x^5-2=0$ the real root is $\sqrt[5]2$, and the others are obtained by multiplying it by the fifth roots of unity. Many others have groups that prevent a formula of this kind. And for all of them numerical methods find the roots with the precision required. The theorem forbids one type of formula, and leaves approximate calculation and the particular cases intact.

## A lattice of nozzles {#gaussiani}

On the floor of the greenhouses the irrigation nozzles are arranged on a square grid with a step of one metre. Loredana describes the position of every nozzle with respect to the central one with a complex number $a+bi$ with integer coordinates. These numbers form the set $\mathbb Z[i]$ of the Gaussian integers, closed under sum and product. The norm $N(a+bi)=a^2+b^2$, the square of the distance from the central nozzle, is multiplicative: $N(zw)=N(z)N(w)$. Unlike the norm of $\mathbb Q(\sqrt2)$, it vanishes only at zero and is never negative.

A Gaussian integer has an inverse in the lattice only if its norm is 1, and so the units are $1$, $-1$, $i$ and $-i$. Multiplying by $i$ rotates the whole grid by a quarter turn about the central nozzle. Two elements that differ by a unit are called associates. The word “prime” too changes its meaning in the lattice: $5=(2+i)(2-i)$ and $2=(1+i)(1-i)$, with factors that are not units. And divisibility of the norms is insufficient: $2+i$ and $2-i$ both have norm 5, and yet
$$\frac{2+i}{2-i}=\frac{3+4i}{5}$$
has fractional coordinates.

The robot that cleans the nozzles moves with long steps equal to a vector $\beta$ or to its rotation $i\beta$, and completes the journey with short steps. To arrive at the nozzle $\alpha$ it chooses the nearest combination $q\beta$, with $q$ a Gaussian integer, and covers the remainder $r=\alpha-q\beta$ with short steps. To choose $q$ it works out the complex quotient $w=\alpha/\beta$ and rounds the two coordinates separately to the nearest integer. Each rounding error is at most $1/2$, so $|w-q|^2\le1/4+1/4=1/2$, and
$$N(r)=N(\beta)\,|w-q|^2\le\tfrac12\,N(\beta)<N(\beta).$$
With $\alpha=7+5i$ and $\beta=3+i$ the quotient is $w=2.6+0.8i$, rounding gives $q=3+i$ and the remainder is $-1-i$, with norm 2, while the divisor has norm 10. The lattice therefore has a division with remainder, and with it Euclid’s algorithm: we divide the divisor by the remainder, then the remainder by the new remainder, and the norms go down among non-negative integers until the remainder becomes zero. Here $3+i=(-2+i)(-1-i)$, and the last non-zero remainder, $-1-i$, is a greatest common divisor of $7+5i$ and $3+i$, determined apart from a unit. As with the integers, going back up the divisions we write the greatest common divisor as a combination of the two starting numbers. Choosing the associate $1+i$, the first division gives $1+i=-(7+5i)+(3+i)(3+i)$, where the first factor $3+i$ is the coefficient of the combination and the second is the divisor: they coincide by chance, and have different roles. Loredana programs the robot with this rule, and observes that the norm of the stretch left to the short steps always stays within half of the norm of a long step.

## Check questions {#controllo}

::: esercizio A sum of squares from the coefficients [base]
Read from the coefficients of $x^3-7x^2+14x-8$ the sum of the roots and the sum of their products in pairs. Work out the sum of the squares of the roots without finding them, and compare it with the direct value, knowing that the roots are 1, 2 and 4.
>>> soluzione
The sum is 7 and the sum of the products in pairs is 14, so the sum of the squares is $7^2-2\cdot14=21$. Indeed $1+4+16=21$.
:::

::: esercizio An automorphism and its fixed points [medio]
In $\mathbb Q(\sqrt2,\sqrt3)$ consider the automorphism that changes the sign of $\sqrt2$ and leaves $\sqrt3$. Where does it send $a+b\sqrt2+c\sqrt3+d\sqrt6$? Which elements stay fixed?
>>> soluzione
It sends the element to $a-b\sqrt2+c\sqrt3-d\sqrt6$, because $\sqrt6=\sqrt2\sqrt3$ changes sign. By the uniqueness of the expression the elements with $b=d=0$ stay fixed, that is the field $\mathbb Q(\sqrt3)$.
:::

::: esercizio The minimal polynomial of a difference [medio]
Find a rational polynomial of fourth degree that has $\beta=\sqrt3-\sqrt2$ as a root.
>>> soluzione
$\beta^2=5-2\sqrt6$, so $(\beta^2-5)^2=24$, that is $\beta^4-10\beta^2+1=0$. It is the same polynomial as for $\sqrt2+\sqrt3$: the two expressions are conjugate.
:::

::: esercizio A remainder in the lattice [medio]
Divide $8+i$ by $2+3i$ rounding the complex quotient, and check that the norm of the remainder is less than that of the divisor.
>>> soluzione
$(8+i)/(2+3i)=(8+i)(2-3i)/13=(19-22i)/13\approx1.46-1.69i$, which is rounded to $q=1-2i$. We have $(2+3i)(1-2i)=8-i$, and the remainder is $8+i-(8-i)=2i$, with norm 4, less than 13.
:::
