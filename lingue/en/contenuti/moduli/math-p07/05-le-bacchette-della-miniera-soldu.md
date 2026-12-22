---
id: m05
titolo: The rods of the Soldu mine
sottotitolo: A laboratory with rods thrown onto a circular lid and with needles dropped on a grid, to decide which of Bertrand’s procedures describes a real throw and to estimate pi; the frequencies observed compared with the distribution functions, the uncertainty estimated with Chebyshev and with the normal curve, then a computer simulation
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:miniera
concetti: Bertrand paradox; distribution function and density; Chebyshev's inequality; Monte Carlo method
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Estremi, distanze e punti medi definiscono esperimenti diversi”, “La legge della distanza rende visibile la differenza” and “Calcolare un’area mediante punti casuali”, and problem AV-P07.03 as a starting point for the last question; the rods, the needles and the measurements are invented
---
## A round lid in the store {#vaglio}

In the Soldu mine three people extract silicates for the glass and the semiconductors of the colony {{colonia}}, and a rover takes the load to the base, a kilometre and a half away. Vitaliano Scognamiglio, who directs the mine, has made the store available to the class, where the lid of a broken screen lies: a sheet-metal disc with a diameter of one metre, with its edge still straight. Speranza Cavalcanti wants to use it for a question left open in the greenhouses: when someone throws a rod onto a disc without aiming, which of Bertrand’s three procedures describes the chords obtained?

## The materials and the method {#metodo}

The class uses ten aluminium rods a metre and a half long, more than the diameter of the disc, so that every rod that touches the disc crosses its whole width. Zelinda Rocchetti and two classmates throw the rods from two metres away, with their backs to the disc, and record only the throws in which the rod crosses it. For every throw they measure with a rigid rule the distance between the centre of the disc and the rod, taken perpendicularly to the rod, and divide it by the radius, half a metre, obtaining a number $t$ between 0 and 1. A chord exceeds the side of the inscribed equilateral triangle when $t<1/2$.

Before throwing, the class writes the predictions of the three models for four classes of distance of equal width, using the distribution functions obtained in the greenhouses: $\frac2\pi\arcsin t$ for uniform end points, $t$ for the uniform distance, $t^2$ for the uniform midpoint. The probabilities of the four classes are 0.161, 0.172, 0.207 and 0.460 in the first model; 0.25 for each in the second; 0.0625, 0.1875, 0.3125 and 0.4375 in the third.

## The measurements {#misure}

After an hour of throws the class has recorded 120 chords. The distances fall in the four classes in this way:

| distance $t$ | observed | uniform end points | uniform distance | uniform midpoint |
|---|---|---|---|---|
| da 0 a 0.25 | 32 | 19.3 | 30 | 7.5 |
| da 0.25 a 0.5 | 26 | 20.7 | 30 | 22.5 |
| da 0.5 a 0.75 | 31 | 24.8 | 30 | 37.5 |
| da 0.75 a 1 | 31 | 55.2 | 30 | 52.5 |

The columns of the models give the counts expected for 120 chords. The observations closely follow the second model. The first and the third predict many chords near the edge, more than 50 in the last class, while the throws produced 31 of them; the third also predicts only 7 or 8 chords in the class nearest the centre, against the 32 observed. The chords longer than the side are $32+26=58$, a fraction of $0.483$.

## The weight of uncertainty {#incertezza}

Zelinda asks whether 120 throws are enough to exclude the other models. The fraction of long chords in $N$ independent throws has standard deviation $\sqrt{p(1-p)/N}$. If the first model were true, with $p=1/3$, the standard deviation would be about $0.043$, and the observation $0.483$ would be about $3.5$ standard deviations from the prediction. With the third model, $p=1/4$, the distance would be almost 6 standard deviations. With the second, $p=1/2$, the difference is $0.017$, less than half a standard deviation.

Speranza also wants an estimate that holds without the normal curve. Chebyshev’s inequality gives, in the first model,
$$P\big(|F-\tfrac13|\ge0.15\big)\le\frac{(1/3)(2/3)}{120\cdot0.15^2}\approx0.082.$$
The guarantee is weak: a result like the one observed would occur in at most 8 per cent of cases. The normal approximation, justified with 120 throws, takes the probability below one thousandth. The class concludes that the real throws behave like the second procedure, the one with uniform distance. Speranza recalls the geometrical reason: a rod thrown from far away with any direction has a lateral displacement distributed almost uniformly with respect to the disc, and the distance from the centre inherits that uniformity.

Vitaliano observes that the throwers might have aimed without meaning to. As a check, the class repeats thirty throws with a different thrower: 14 long chords, a fraction of $0.47$, compatible with the first series.

## A computer simulation {#simulazione}

On their return Zelinda writes a program that generates ten thousand chords for each procedure, with two uniform random numbers per chord. The fractions of long chords turn out to be $0.3347$, $0.4982$ and $0.2511$. With ten thousand chords the predicted standard deviations are about $0.005$, and all the deviations from the theoretical values, between one and two thousandths, are smaller than one standard deviation. The program reproduces the three models, and the real throw chooses one of them. Speranza stresses the difference between the two activities: the simulation checks the consequences of a model already chosen, the experiment with the rods decides which model corresponds to a phenomenon.

## The needle on the grid {#buffon}

The floor of the store is covered by gratings with parallel slits 10 centimetres apart. Speranza proposes a second experiment, known as Buffon’s needle: a needle of length $\ell=5$ centimetres, less than the distance $d=10$ between the slits, is dropped at random, and we count how many times it crosses a slit. The probability of crossing is $2\ell/(\pi d)$, which here is $1/\pi\approx0.318$. In 500 drops the needle crosses a slit 162 times, and the estimate is $\pi\approx500/162\approx3.09$.

The standard deviation of the frequency is $\sqrt{0.318\cdot0.682/500}\approx0.021$, that is about 6.5 per cent of the estimated probability, and the same relative error passes to the estimate of $\pi$: the result is about $3.09\pm0.2$. To gain one decimal place a hundred times as many drops would be needed. Zelinda notes that the experiment works because the probability is known as a function of $\pi$; the Monte Carlo method turns the argument round and uses the frequency to estimate the unknown quantity.

## What remains {#bilancio}

The laboratory resolves Bertrand’s paradox in the way it is resolved in physics: by describing precisely the procedure with which the chords are produced and comparing its consequences with measurements. The distribution functions turn every model into a prediction that can be checked, the standard deviation and Chebyshev’s inequality say how far the data may depart by chance, and the simulation verifies that the calculations are consistent with the hypotheses.

## Check questions {#controllo}

::: esercizio The expected count [base]
In the third model, how many chords out of 120 are expected with $t$ between 0.5 and 0.75?
>>> soluzione
The probability is $0.75^2-0.5^2=0.5625-0.25=0.3125$, so $120\cdot0.3125=37.5$.
:::

::: esercizio A longer needle [base]
With a needle 8 centimetres long and slits 10 apart, what is the probability of crossing? How many crossings are expected in 500 drops?
>>> soluzione
$2\cdot8/(10\pi)=1.6/\pi\approx0.509$, and in 500 drops about 255 crossings.
:::

::: esercizio How many throws to tell the models apart [medio]
How many throws are needed for Chebyshev, in the second model, to guarantee a probability of at most 0.01 of a fraction of long chords that departs from $1/2$ by at least $1/12$, that is of arriving halfway towards the first model?
>>> soluzione
We need $\frac{1/4}{N(1/12)^2}\le0.01$, that is $N\ge\frac{0.25\cdot144}{0.01}=3600$.
:::
