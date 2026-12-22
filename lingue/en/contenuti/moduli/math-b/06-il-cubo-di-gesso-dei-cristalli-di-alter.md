---
id: m06
titolo: The gypsum cube of the Alter crystals
sottotitolo: To cut from a crystal a cube of gypsum of fifty kilograms a cube root is needed; an initial interval estimated with powers of ten, a few steps of bisection made in the head, the propagation of the error of the density, which the cube root reduces to a third, and the count of the time necessary to get to the millimetre
tipo: stima
livello: applica
minuti: 35
luogo: raro:cristalli
concetti: approximations of irrational roots; bisection method; interval containing the root; number of steps needed; maximum error of the midpoint; existence of a root
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraph “Bisection: an interval that certifies the answer”, and worked exercise B.05, “Guaranteed error”; for the density of gypsum, between 2.31 and 2.33 g/cm³, the tables of mineralogy
---
## A sample to be cut {#campione}

At the Crystalli Alter erosion has uncovered a cavity, and prisms of gypsum that reach ten metres have come to light. They formed over a very long time, immersed in water rich in calcium sulfate. Baldassarre Spadoni wants to study how gypsum is altered when exposed to the thin air and the cold of the planet, and he needs a sample: a cube of 50 kg, to be cut from the broken tip of a crystal and taken to the colony {{colonia}}. How long must the edge be?

Nerina Orlandini asks the class to estimate it without a calculator, with an error of less than a centimetre, and to say how much the answer can be trusted.

## From mass to volume {#volume}

The density of gypsum is about 2.31 g/cm³, that is, 2310 kg/m³. The volume of the cube is therefore $V=50/2310$ m³. Iacopo Testoni calculates it in cubic centimetres, which are more convenient: 50 kg are 50,000 g, and $50{,}000/2.31\approx21{,}650$ cm³. The edge $s$, in centimetres, is the cube root of this number, that is, the positive solution of
$$s^3-21{,}650=0.$$
The function $s^3-21{,}650$ is continuous and strictly increasing for $s>0$: the solution exists, and is unique.

## The initial interval {#iniziale}

Before halving we need an interval that contains the root, and it is convenient to choose it narrow. Iacopo reasons with powers of ten: $10^3=1000$ and $100^3=1{,}000{,}000$, so the edge lies between 10 and 100 cm. Then with the cubes of round numbers: $20^3=8000$, $30^3=27{,}000$. The root lies between 20 and 30. One more step: $28^3=21{,}952$, just above, and $27^3=19{,}683$, below. The initial interval is $[27;28]$, one centimetre long.

Nerina stresses the gain: four mental calculations have done the work of six or seven steps of bisection starting from $[10;100]$. Bisection is slow at the beginning, when the interval is large, and a reasoned estimate of the initial interval saves it many steps.

## A few steps in the head {#passi}

Nerina asks for the millimetre. From the interval 1 cm long, an error of the midpoint not greater than 0.05 cm requires $\tfrac1{2^{n+1}}\le0.05$, that is, $2^{n+1}\ge20$: four steps. Iacopo makes them with paper and pencil, calculating the cubes of the midpoints: $27.5^3\approx20{,}797$, below the value sought, and the root lies in $[27.5;28]$; $27.75^3\approx21{,}369$, still below, interval $[27.75;28]$; $27.875^3\approx21{,}660$, just above, interval $[27.75;27.875]$; $27.8125^3\approx21{,}514$, below, interval $[27.8125;27.875]$. The midpoint of the last interval, 27.84 cm, is at most 0.031 cm away from the edge. The true edge, calculated later with other steps, is about 27.87 cm, close to the right end: the guarantee is valid for any position of the root in the interval, and here the actual error is 0.027 cm.

Iacopo notices that at the third step the cube calculated, 21,660, exceeded the value sought by a mere 10 out of more than twenty thousand. A rounding error in the calculation by hand could have changed that sign, and from there on the interval would have excluded the root. Out of caution he did the calculation again twice.

## How much the uncertainty of the density weighs {#densita}

The density of gypsum is known with fewer figures than those used here. The tables of mineralogy give values between 2.31 and 2.33 g/cm³, depending on the impurities and on the trapped water. With 2.31 the volume is about 21,650 cm³ and the edge about 27.87 cm; with 2.33 the volume is about 21,460 cm³ and the edge about 27.79 cm. An uncertainty of almost one per cent on the density produces on the edge an uncertainty of 0.08 cm, about three thousandths of its length.

Iacopo looks for the reason. If a volume changes by 1%, the edge, which is its cube root, changes by about a third of 1%: extracting the cube root divides the relative error by three. It is the opposite of what happens going from the edge to the volume, where a relative error is tripled. Iacopo’s final result is therefore “between 27.8 and 27.9 cm, with an uncertainty due above all to the density”. Calculating the edge to a hundredth of a millimetre would have been a waste of time: the error of the bisection was already smaller than that of the data.

## The time of the calculation {#tempo}

Nerina asks how much time would have been needed without the initial estimate. Every step by hand, with the cube of a four-digit number, takes Iacopo about two minutes. Starting from $[10;100]$, to get to an error of 0.05 cm we need $\tfrac{90}{2^{n+1}}\le0.05$, that is, $2^{n+1}\ge1800$: ten steps, some twenty minutes. With the initial interval $[27;28]$, the steps were four, eight minutes, plus the few seconds of the cubes of round numbers. Tabulating the cubes in steps of a millimetre between 27 and 28 cm would have required up to ten calculations, and bisection, here too, does better than the table when the interval to be explored is long.

## A slab instead of a cube {#lastra}

Baldassarre also considers another shape: a square slab 5 cm thick, easier to cut along the cleavage planes of gypsum. With the same volume of 21,650 cm³, the face must have an area of 4330 cm², and the side is the square root of 4330. Iacopo finds the initial interval with the squares of whole numbers: $65^2=4225$ and $66^2=4356$, so the side lies between 65 and 66 cm. After a few steps he arrives at 65.80 cm, and indeed $65.8^2=4329.64$.

Here too the uncertainty of the density counts. With 2.33 g/cm³ the side goes down to about 65.51 cm. The square root divides the relative error by two, the cube root by three: on the side of the slab the relative error is half that of the density, on the edge of the cube a third. Iacopo obtains from it a general rule, useful for estimates: extracting an $n$-th root divides the relative error by $n$, and raising to the $n$-th power multiplies it by $n$.

## What remains {#bilancio}

A cube root is the solution of an equation that has only one positive root, and is approximated with bisection. An estimate of the initial interval, with powers of ten and the cubes of round numbers, saves many steps. After $n$ steps from an interval of length $L$, the error is at most $L/2^{n+1}$, and the signs near the root must be calculated with care. The relative error of a volume is reduced to about a third in the edge, and the uncertainty of the data, such as the density, decides which precision makes sense. Baldassarre cuts a cube with an edge of 27.9 cm, and the colony’s balance reads 50.2 kg.

## Check questions {#controllo}

::: esercizio A cube of iron [medio]
A cube of iron, with a density of 7.87 g/cm³, must have a mass of 10 kg. Find an interval one centimetre long that contains the edge.
>>> soluzione
Volume $10{,}000/7.87\approx1271$ cm³. $10^3=1000$ and $11^3=1331$: the edge lies between 10 and 11 cm.
:::

::: esercizio The sphere of gypsum [medio]
What radius must a sphere of gypsum of 50 kg have? Set up the equation and find between which whole centimetres the radius lies.
>>> soluzione
$\tfrac43\pi r^3=21{,}650$ cm³, that is, $r^3\approx5169$. $17^3=4913$ and $18^3=5832$: the radius lies between 17 and 18 cm.
:::

::: esercizio The relative error that is divided [medio]
If the volume of a cube is known with a relative error of 3%, what relative error do we expect on the edge? And if the edge is known with an error of 1%, what error does the volume have?
>>> soluzione
About 1% on the edge, a third of 3%. With the edge at 1%, the volume has an error of about 3%.
:::
