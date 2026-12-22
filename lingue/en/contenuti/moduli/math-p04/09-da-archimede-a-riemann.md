---
id: m09
titolo: From Archimedes to Riemann
sottotitolo: How areas, tangents and limits entered mathematics; Archimedes’ triangles beneath a parabola, Cavalieri’s indivisibles, Newton’s fluxions and Leibniz’s differences, Bolzano’s proof for intermediate values and the nineteenth-century definitions that made the limit and the integral precise
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: Riemann sums and integral; convergence and tolerance; continuity and the intermediate value theorem; derivative as linear approximation; fundamental theorem of calculus
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”; Archimedes, Quadrature of the Parabola (third century BC); B. Cavalieri, Geometria indivisibilibus continuorum (1635); I. Newton, tract on fluxions of October 1666 and Method of Fluxions (written in 1671, published in 1736); G. W. Leibniz, “Nova methodus pro maximis et minimis”, Acta Eruditorum (October 1684); B. Bolzano, Rein analytischer Beweis (1817); A.-L. Cauchy, Cours d’analyse (1821); B. Riemann, habilitation thesis of 1854, published in 1868
---
## The shells of the first camp {#campo}

Twenty-nine years ago eight people lived for some months in a camp of prefabricated modules, a few kilometres from the place where the colony {{colonia}} stands. They measured the soil, the water and the radiation, and chose the site of the city. Of the camp the shells of the modules remain, twisted and half buried by the dust. Gilberta Mazzocchi takes the class to the Castrum primae expeditionis to tell of another long preparation: that of the ideas used today to calculate speeds and areas. Ninfa Bellagamba takes notes, and beside every idea she marks the question that gave birth to it.

## Triangles beneath a parabola {#archimede}

In the third century BC Archimedes of Syracuse wrote a letter to his friend Dositheus, known as the Quadrature of the Parabola, in which he calculated the area of a segment of a parabola, the region between the curve and a chord. Archimedes inscribed a triangle in the segment, then two smaller triangles in the spaces left, then four, and so on. Every new generation of triangles had in all a quarter of the area of the one before. The area sought was therefore the sum
$$T\Bigl(1+\frac14+\frac1{16}+\frac1{64}+\cdots\Bigr)=\frac43\,T,$$
where $T$ is the area of the first triangle. Archimedes avoided infinite sums. He proved instead that the area was incompatible both with a value larger and with one smaller than $\tfrac43T$, because every difference, however small, would have been exceeded after a sufficient number of steps. It is the method of exhaustion, and Ninfa recognises the structure of the definition of limit, with the tolerance chosen first.

## Indivisibles and tangents {#seicento}

Almost nineteen centuries later, in 1635, Bonaventura Cavalieri, professor at Bologna, published the Geometria indivisibilibus continuorum, in which he compared areas and volumes through their sections. Two solids with sections of equal area at every height have the same volume: the principle that bears his name and that the class used for the crater of the Lacus ignis Terpe. The method was powerful, but its foundations looked fragile: what did it mean to add infinitely many sections without thickness?

In the second half of the century two mathematicians found, independently, the general procedures for calculating tangents and areas and the link between the two operations. Isaac Newton wrote in October 1666 a tract on fluxions, the speeds with which quantities flow, and in 1671 a larger treatise, published only in 1736. Gottfried Wilhelm Leibniz began to work on his calculus in 1674 and published the first article in October 1684, in the journal Acta Eruditorum, with the title “Nova methodus pro maximis et minimis”. The notations $dx$ and $\int$, which are still used, are his. A long dispute over priority soon arose between the supporters of the two, and it broke out in 1711.

Ninfa notes that both recognised that differentiating and integrating are inverse operations, the content of the fundamental theorem. Gilberta adds that for more than a century calculus worked very well in its applications, to mechanics and to astronomy, while its foundations remained under discussion: infinitely small quantities were treated now as different from zero, now as zero.

The two notations tell of two ways of thinking. Newton indicated the fluxion with a dot above the letter, and thought of quantities that flow in time, like the position of a moving body. Leibniz wrote $dy/dx$, a ratio between very small differences of the two quantities, and $\int y\,dx$, a sum of infinitely many rectangles of base $dx$. Ninfa notes that Leibniz’s notation suggests many rules by itself: the chain rule looks like a cancellation of fractions, $\frac{dz}{dx}=\frac{dz}{dy}\cdot\frac{dy}{dx}$. Gilberta warns that the resemblance is useful and deceptive at once: $dy$ and $dx$ are not numbers, and the rule has to be proved with limits, as was done in class.

## A proof without geometry {#bolzano}

At the beginning of the nineteenth century some mathematicians tried to give calculus solid foundations. In 1817 Bernard Bolzano of Prague published a “purely analytic proof” of the intermediate value theorem. Earlier proofs leaned on a fact that seemed evident in geometry: a continuous line that passes from one side of another to the other must meet it. Bolzano observed that precisely that fact had to be proved, and to do so he introduced a definition of continuity and a principle on the existence of the least upper bound, close to what is today called the completeness of the real numbers.

In 1821 Augustin-Louis Cauchy published the Cours d’analyse for the students of the École polytechnique in Paris, with definitions of limit and of continuity that made the new rigour systematic. The formulations with $\varepsilon$ and $\delta$ used today were consolidated later, in the lectures that Karl Weierstrass gave in Berlin in the second half of the century.

## Riemann’s sums {#riemann}

The integral remained. In his habilitation thesis of 1854, published in 1868, Bernhard Riemann defined the integral of a function as the limit of the sums of rectangles, with finer and finer partitions and points chosen freely in every interval: the definition that the class has studied. Riemann wanted to know which functions, even very irregular ones, could be integrated, and his definition made it possible to answer precisely. Ninfa observes that Riemann’s rectangles resemble Archimedes’ triangles: in both cases the area is obtained by squeezing it between better and better approximations.

## What remains {#bilancio}

The ideas of calculus were born of concrete questions: the area under a curve, the tangent to a curve, the speed of a body. Archimedes calculated the area of a segment of a parabola with the method of exhaustion; Cavalieri compared volumes through sections; Newton and Leibniz found general procedures and the link between derivative and integral. Rigour arrived only in the nineteenth century, with Bolzano, Cauchy, Weierstrass and Riemann, when geometrical intuitions were replaced by definitions based on tolerances and limits. Ninfa concludes that calculus was used successfully for more than a century before being proved.

## Check questions {#controllo}

::: esercizio Archimedes’ sum [base]
Check that $1+\tfrac14+\tfrac1{16}+\cdots+\tfrac1{4^n}$ tends to $\tfrac43$, working out how much is missing from $\tfrac43$ after $n$ steps.
>>> soluzione
The sum is $\frac{1-(1/4)^{n+1}}{1-1/4}=\frac43\bigl(1-4^{-(n+1)}\bigr)$, and what is missing from $\tfrac43$ is $\tfrac13\cdot4^{-n}$, which tends to zero.
:::

::: esercizio How many steps for Archimedes [base]
After how many generations of triangles does the inscribed area exceed 99.9% of the area of the segment?
>>> soluzione
The missing fraction is $4^{-(n+1)}$, if we count $n+1$ generations starting from the first triangle. We need $4^{-(n+1)}<0.001$, that is $4^{n+1}>1000$: five generations, because $4^5=1024$.
:::

::: esercizio Equal sections [medio]
Do a cylinder of radius 1 and height 1 and a stack of coins of radius 1 and total height 1, shifted sideways with respect to one another, have the same volume? Which principle guarantees it?
>>> soluzione
Yes: at every height the sections are circles of radius 1, with the same area. Cavalieri’s principle guarantees that the volumes coincide, both equal to $\pi$.
:::

::: esercizio Leibniz’s notation [medio]
With $z=y^3$ and $y=1+x^2$, work out $dz/dx$ with the chain rule written in Leibniz’s way and check by substituting first.
>>> soluzione
$\frac{dz}{dy}=3y^2$ and $\frac{dy}{dx}=2x$, so $\frac{dz}{dx}=6x(1+x^2)^2$. Substituting, $z=(1+x^2)^3$, whose derivative is $3(1+x^2)^2\cdot2x$, the same result.
:::
