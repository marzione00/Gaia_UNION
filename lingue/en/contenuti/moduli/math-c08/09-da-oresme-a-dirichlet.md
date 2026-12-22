---
id: m09
titolo: From Oresme to Dirichlet
sottotitolo: [sottotitolo] Between the walls of the first expedition’s observatory, the history of the idea of function: the ancient tables, Oresme’s figures, Galileo’s law of fall, Leibniz’s word, the analytic expression of Bernoulli and Euler and Dirichlet’s arbitrary correspondence
tipo: scoperta
livello: base
minuti: 30
luogo: sito:osservatorio
concetti: function, domain and codomain; graph of a function; elementary functions; reconstructing the law from data
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Dominio, codominio e immagine” and “Dati assegnati e ricostruzione della legge”; Nicole Oresme, Tractatus de configurationibus qualitatum et motuum, mid-fourteenth century; Galileo Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze, Leiden 1638; Leonhard Euler, Introductio in analysin infinitorum, Lausanne 1748; Peter Gustav Lejeune Dirichlet, Über die Darstellung ganz willkürlicher Functionen durch Sinus- und Cosinusreihen, 1837
c-yr: year/365.25
c-Ms: pow(a,3)/pow(year/365.25,2)
c-a2: cbrt(4*pow(a,3)/pow(year/365.25,2))
---
## [tit] An observatory and a law {#osservatorio}

The first expedition arrived twenty-two years ago to prepare the foundation of {{colonia}}, and built the Observatorium Mardu on a rise. After the birth of the colony, which had an observatory of its own, the telescope was moved, and the dome later collapsed. From here the astronomers of the expedition measured the length of the year, about {{year|0}} Earth days, and the distance from the star, about {{a|2}} astronomical units, two numbers that Kepler’s third law links together.

Benedetta Marangoni takes the class between the walls of the observatory. Kepler’s law, she explains, is a function: to each distance from the star there corresponds a single orbital period. And yet, when Kepler published it in 1619, the word “function” did not yet exist in mathematics. Tobia Ranuzzi asks when it was born, and Benedetta tells a story almost two thousand years long.

## [tit] The tables {#tavole}

The Babylonian astronomers compiled tables of reciprocals and of squares, and tables of the positions of the planets day by day. In the second century Ptolemy collected in the Almagest a table of chords, the length of the chord of a circle for each angle at the centre. These tables associate an output with each input, and in this sense they describe functions. What was missing, however, was the idea of a general dependence between two variable quantities, to be studied in itself: the table was a list of values to be consulted, like the register of a weather station.

## [tit] Oresme’s figures {#oresme}

Around the middle of the fourteenth century Nicole Oresme, in Paris, proposed representing the intensity of a quality, such as the heat of a body or the speed of a motion, with vertical segments arranged along a horizontal line that represented time or the extension of the body. The set of the segments formed a figure. A constant speed gave a rectangle; a speed that grew uniformly starting from zero gave a triangle.

Oresme used the figures to prove a result already stated by the masters of Merton College, Oxford. A body that accelerates uniformly covers the same distance as a body that always moves at the average speed: the triangle, and the rectangle with the same base and half the height, have the same area. Oresme’s figures are the ancestors of graphs: the abscissa for one quantity, the ordinate for another that depends on it.

## [tit] The law of fall {#galileo}

In 1638 Galileo published the Discourses on two new sciences, where he showed that a body falling from rest covers distances proportional to the squares of the times. In modern language, $s(t)=\tfrac12gt^2$: a quadratic function of time. Galileo stated it with the proportions of classical geometry, without formulas, but the idea was clear: a physical quantity determined by another according to a precise law, which can be checked by measurements. A year earlier Descartes had published La Géométrie, where curves were described with equations between two quantities, and the two roads began to meet.

## [tit] The word {#parola}

The Latin word functio appears in a manuscript by Leibniz of 1673, and then in his printed writings of the 1690s. For Leibniz a function was a quantity tied to a curve, such as the tangent or the ordinate at a point. Johann Bernoulli, in correspondence with him, widened its meaning, and in 1718 he defined as a function of a variable quantity a quantity composed in any way whatever of that variable and of constants.

Leonhard Euler introduced the notation $f(x)$ in an article of 1734, and in 1748, in the first volume of the Introductio in analysin infinitorum, he placed the function at the centre of analysis, defining it as an analytic expression composed of the variable and of constants. For Euler, and for the mathematicians of his time, a function was therefore a formula.

## [tit] The arbitrary correspondence {#dirichlet}

The definition by formulas ran into difficulty in the eighteenth century, with a long discussion on the vibrating string: can the initial shape of a plucked string, made of two segments, be described with a single formula? In 1755 Euler himself proposed a wider definition, based only on the dependence between the quantities. In 1822 Fourier showed that very irregular functions can be written as sums of infinitely many trigonometric functions.

In 1837 Dirichlet wrote the definition still used today: $y$ is a function of $x$ on an interval if to each value of $x$ there corresponds a definite value of $y$, in whatever way the correspondence is established. Some years earlier he had proposed an example that no simple formula describes: the function that equals 1 on the rational numbers and 0 on the irrational ones. Its graph cannot be drawn, because in every interval, however small, the function jumps infinitely many times between the two values. In the twentieth century, with set theory, the function became a set of ordered pairs in which each first element appears only once: the definition of the module on the colony’s tank.

## [tit] Kepler’s law as a function {#keplero}

Before leaving, Benedetta has the class write Kepler’s law in the language of Dirichlet. With the period $T$ in Earth years, the average distance $a$ in astronomical units and the mass $M$ of the star in solar masses, the law is $T^2=a^3/M$. With the two numbers measured by the expedition, the year of {{yr|3}} Earth years and the distance of {{a|2}} astronomical units, the mass of the star comes to about {{Ms|2}} solar masses, a typical value for an orange dwarf.

For a fixed star, the period is a function of the distance, $T(a)=\sqrt{a^3/M}$, with the positive distances as its domain. The function is strictly increasing, because a more distant planet takes longer to complete its orbit, and so it is invertible: $a(T)=\sqrt[3]{M\,T^2}$. Tobia uses it at once for a hypothetical planet with a year of two Earth years, and finds a distance of about {{a2|2}} astronomical units. The astronomers of the expedition, Benedetta concludes, were using a function and its inverse, even though neither of the two names appeared in their notes.

## What remains {#bilancio}

The ancient tables associated values without a general concept of dependence. Oresme represented a variable quantity with a figure, the ancestor of the graph, and Galileo found physical laws expressed by functions of time. The word was born with Leibniz, and with Bernoulli and Euler the function became an analytic expression, with the notation $f(x)$. Dirichlet freed it from formulas: a function is a correspondence that assigns an output to each input, however it is established. Kepler’s law, written as a function of the distance, has an inverse that gives the distance starting from the year. Before leaving the observatory, Tobia writes Kepler’s law as a function, with its domain: the positive distances from the star.

## Check questions {#controllo}

::: esercizio [blocco] Oresme’s triangle [base]
A body starts from rest and accelerates uniformly up to 10 m/s in 4 seconds. With Oresme’s figure, what distance does it cover? What constant speed would give the same distance?
>>> soluzione
The figure is a triangle of base 4 and height 10: the area, that is the distance, is $\tfrac12\cdot4\cdot10=20$ metres. A motion at the average speed, 5 m/s, for 4 seconds gives a rectangle with the same area, 20.
:::

::: esercizio [blocco] A function without a formula [base]
Dirichlet’s function equals 1 on the rationals and 0 on the irrationals. What does it equal at $\tfrac34$, at $\sqrt2$ and at 0? What is its image?
>>> soluzione
$\tfrac34$ and 0 are rational: the function equals 1. $\sqrt2$ is irrational: it equals 0. The image is the set $\{0;1\}$.
:::

::: esercizio [blocco] A table as a function [base]
A table associates with each day of the year the time of sunset. Is it a function? And the table read in reverse, from the time to the day?
>>> soluzione
The table is a function: each day has a single sunset. Read in reverse it is not one in general, because the same time of sunset is repeated on two different days, one before and one after the solstice.
:::
