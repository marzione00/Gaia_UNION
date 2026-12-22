---
id: m17
titolo: The words of functions
sottotitolo: [sottotitolo] A reasoned glossary of the terms met in the modules of the planet, from domain to extrapolation, with the definition of each term, a short example and the most frequent misunderstanding
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: function, domain and codomain; image; natural domain; graph of a function; zeros and sign; intersections of graphs; elementary functions; increase and decrease; even and odd functions; translations and reflections; dilations; maxima and minima; injectivity and surjectivity; inverse function; composition of functions; piecewise-defined functions; step functions; constrained optimisation; reconstructing the law from data
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs from “Dominio, codominio e immagine” to “Ripasso e collegamenti”; unit “Functions” of the guided path
---
Benedetta Marangoni has collected these thirty entries for the school of {{colonia}}, starting from the questions that Tobia Ranuzzi has written in the margin of his notes, from the tank of the central hall to the energy tariffs. Each entry gives a definition, a short example and, when it is useful, the misunderstanding that the class has met most often.

## How the entries are ordered {#ordine}

The order follows the path of the chapter. The first group concerns the function and its sets, the second the graph and the values read on it, the third behaviour and symmetries. The fourth group collects the transformations of the graph and the properties that decide whether a function can be inverted, the fifth the inverse, composition and functions used as models. Each group contains six entries.

## [tit] Functions and sets {#insiemi}

**Function.** A rule that associates with each element of a set, the domain, exactly one element of another set, the codomain. Different inputs may have the same output; one and the same input with two outputs puts the rule outside the definition.

**Domain.** The set of the allowed inputs. It is as much a part of the function as the formula: $x^2$ on $\mathbb R$ and $x^2$ on $[0;+\infty)$ are different functions, with different properties.

**Codomain.** The set in which the function takes its outputs, stated together with the domain. It may contain values never reached, such as the negative numbers for the square with codomain $\mathbb R$.

**Image.** The set of the outputs actually reached, contained in the codomain. To prove that a value $y$ belongs to the image one has to exhibit an input that produces it.

**Natural domain.** The largest set of real numbers on which a formula makes sense, obtained by intersecting the conditions of the operations: radicands greater than or equal to zero for roots of even index, denominators different from zero. In a concrete problem the domain may be smaller.

**Preimage.** The set of the inputs that produce a given output. For $x^2$ the preimage of 9 is $\{-3;3\}$, that of $-1$ is empty; on the graph it is read by intersecting with the corresponding horizontal line.

## [tit] Graph and values {#grafico}

**Graph.** The set of the points $(x;f(x))$ of the plane, as $x$ varies in the domain. A drawing on a limited window suggests properties, and proving them requires the formula.

**Vertical line test.** A curve is the graph of a function $y=f(x)$ if every vertical line meets it at most once. The complete circle fails the test; its upper half passes it.

**Zero of a function.** An input $x_0$ for which $f(x_0)=0$; on the graph, a point of intersection with the $x$ axis. It has to be looked for only in the domain: a zero of the formula excluded from the domain stays excluded.

**Sign of a function.** The indication of the intervals on which $f(x)$ is positive or negative, that is on which the graph lies above or below the $x$ axis. For a product of factors it is obtained from the sign of the single factors.

**Affine function.** A function of the type $f(x)=mx+q$, with a straight graph and constant variation: for each unit increase in the input the output changes by $m$. Two points with different abscissae determine it.

**Asymptote.** A line to which the graph comes closer and closer. For $1/x$ the axes are asymptotes; for $20I/(I+300)$ the line of height 20 is a horizontal asymptote, which the function comes close to without reaching.

## [tit] Behaviour and symmetries {#andamento}

**Increasing function.** A function for which, on an interval, $x_1<x_2$ implies $f(x_1)\le f(x_2)$; strictly increasing if the inequality between the outputs is strict. The interval must always be stated.

**Decreasing function.** A function for which, on an interval, $x_1<x_2$ implies $f(x_1)\ge f(x_2)$. The square decreases on $(-\infty;0]$ and increases on $[0;+\infty)$, and on $\mathbb R$ it is not monotonic.

**Even function.** A function with a domain symmetric about zero and $f(-x)=f(x)$; the graph is symmetric about the $y$ axis. The symmetry of the domain has to be checked before the formula.

**Odd function.** A function with a symmetric domain and $f(-x)=-f(x)$; the graph is symmetric about the origin. The cube and the reciprocal are odd, $x^2+x$ is neither even nor odd.

**Relative maximum.** A value $f(x_0)$ greater than or equal to all the values taken near $x_0$. It is best to distinguish the maximum point $x_0$, the point of the graph $(x_0;f(x_0))$ and the maximum value $f(x_0)$.

**Absolute maximum.** A value greater than or equal to all the values taken on the whole domain. For a parabola on an interval the absolute maximum lies at the vertex or at an end point, and it may be missing if the domain is open.

## [tit] Transformations and correspondences {#trasformazioni}

**Translation.** The rigid shift of a graph: $f(x)+k$ shifts it vertically by $k$, $f(x-h)$ horizontally by $h$, to the right if $h>0$. The minus sign in the argument is deceptive, and following a point avoids the mistake.

**Reflection.** The turning over of a graph: $-f(x)$ in the $x$ axis, $f(-x)$ in the $y$ axis. The function $|f(x)|$ turns upwards only the negative stretches.

**Stretch.** The change of scale of a graph: $a\,f(x)$ stretches it vertically by a factor $a$, $f(kx)$ compresses it horizontally by a factor $k$. Multiplying the output and multiplying the input produce different curves.

**Injective function.** A function in which different inputs always have different outputs; every horizontal line meets its graph at most once. Strictly monotonic functions are injective.

**Surjective function.** A function whose image coincides with the codomain. The property depends on the codomain stated, and changing the codomain may make it true or false.

**Bijective function.** An injective and surjective function, which puts each element of the domain in correspondence with a single element of the codomain and vice versa. Only bijective functions have an inverse defined on the whole codomain.

## [tit] Inverse, composition and models {#inversa}

**Inverse function.** The function $f^{-1}$ that associates with each output of a bijective function the input it comes from, with $f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$. The symbol $f^{-1}$ indicates the inverse and has nothing to do with the reciprocal $1/f$.

**Composition.** The application of a function to the output of another: $(g\circ f)(x)=g(f(x))$, where $f$ acts first. The domain includes the inputs of $f$ whose output is allowed by $g$, and swapping the order changes the result.

**Piecewise function.** A function described by different formulas on different intervals of the domain. Each input uses a single formula, and at the joining points we have to establish to which piece they belong.

**Step function.** A function constant on each interval of a subdivision, with jumps at the separating points, like a tariff for each hour begun. It is not injective, because all the inputs of one step have the same output.

**Constrained optimisation.** The search for the maximum or the minimum of a quantity when the variables must respect a condition, like the area of an enclosure with the length of the fence fixed. The constraint reduces the problem to a function of one variable, with a domain to be respected.

**Extrapolation.** The use of a law, reconstructed from the data, outside the interval covered by the measurements. The formula can be calculated, and the result loses the guarantee of the data: a line of erosion extended for centuries gives negative heights.

## To check the entries {#verifica}

::: esercizio [blocco] Domain, image, preimage [base]
For $f(x)=\sqrt{x-1}$ with codomain $\mathbb R$, find the natural domain, the image and the preimage of 3. Is the function surjective?
>>> soluzione
Domain $[1;+\infty)$, image $[0;+\infty)$; the preimage of 3 is found from $\sqrt{x-1}=3$, that is $x=10$. With codomain $\mathbb R$ the function is not surjective, because the negative values are left out of the image.
:::

::: esercizio [blocco] A transformation to be read [base]
Describe how the graph of $g(x)=2\,|x-1|-3$ is obtained from that of $|x|$, and find the lowest point.
>>> soluzione
$|x-1|$ shifts the point of the graph to the right by 1; the factor 2 stretches vertically; the $-3$ lowers it by 3. The point ends up at $(1;-3)$, which is the lowest point.
:::
