---
id: m14
titolo: Counting time with a first-order law
sottotitolo: A bridge between chemical kinetics and dating, built on the rim of a crater on {{pianeta}}: radioactive decay as a first-order reaction, the clock that derives from it, and the three checks that make a date reliable
tipo: ponte
livello: approfondisci
minuti: 50
luogo: raro:cratere
concetti: first-order reactions; half-life; rate constant; measuring velocity; orders of magnitude
fonti: E. Rutherford, F. Soddy, The cause and nature of radioactivity, Philosophical Magazine 4 (1902) 370-396 and 569-585; G. Faure, T. M. Mensing, Isotopes: Principles and Applications, 3rd edition, Wiley, 2005, chapters 4 and 10; W. F. Libby, Radiocarbon Dating, 2nd edition, University of Chicago Press, 1955, chapters 1 and 3; Book of the galaxy, chapter “Reaction rate”, section “First-order reactions”
---
## The crater {#cratere}

North of the colony, in the middle of the plain, there is a crater about fifty metres wide with its rim still sharp, and fragments of iron and nickel scattered around it. Anjali Raghunathan takes Rasmus Thorvald’s older students there and begins with the question that everybody asks on looking at it: how old is it?

“The answer comes from the same mathematics we used for the probe’s film,” she says. “Radioactive decay is a first-order reaction.”

## The bridge {#ponte}

A radioactive nucleus is transformed without anything provoking it: every nucleus has, at every instant, the same probability of decaying, independently of the others and of how much time has already passed. It is the condition that, in the module on the dice, produces the exponential.

From this follows the law, identical to that of a first-order chemical reaction:

$$N = N_0\,e^{-\lambda t} , \qquad t_{1/2} = \frac{\ln 2}{\lambda} ,$$

where $\lambda$, called the decay constant, has the role of the rate constant $k$.

The bridge between the two disciplines is this identity of form. The causes change, that is, the instability of the nucleus on one side and the collision between molecules on the other, and the same mathematics remains, because the condition of independence is the same. The students notice an important difference: the decay constant does not depend on the temperature, the pressure or the chemical form, while the rate constant of a reaction depends on them a great deal. It is precisely this independence that makes decay a reliable clock.

## The clock {#orologio}

To measure a time with a first-order law three things are needed: the constant, the present quantity and the initial quantity. The first is measured in the laboratory once and for all; the second is measured on the sample; the third is the problem.

Dating methods solve the problem in two ways. The first is to measure the product of the decay as well: if the daughter nucleus stays trapped in the mineral, the sum of parent and daughter gives the initial quantity. The second is to know the initial quantity by another road, as in the case of carbon, where the atmosphere keeps up an almost constant proportion as long as the organism is alive.

$$t = \frac{1}{\lambda}\ln\!\left(1 + \frac{N_{\text{daughter}}}{N_{\text{parent}}}\right)$$

The formula says that the ratio between daughter and parent grows with time, and that measuring it gives the age. Anjali gives an example with a clock whose half-life is 1.25 billion years: a daughter-to-parent ratio of 0.5 corresponds to $\ln(1.5)/\ln 2 \times 1.25 = 0.73$ billion years.

## The choice of the clock {#scelta}

Every parent–daughter pair has its own half-life, and one has to choose it to suit the age to be measured.

| Half-life | Useful range | What is dated |
|---|---|---|
| 5700 years | from 300 to 50,000 years | recent organic remains |
| 1.25 billion years | over 100,000 years | volcanic rocks |
| 4.5 billion years | over 10 million years | ancient rocks and meteorites |

The rule is the same as for kinetic measurements: the clock works well when the time to be measured is of the order of a few half-lives. Much earlier, there is too little daughter to be measured; much later, the parent has almost vanished and the ratio becomes insensitive. The students recognise the advice of the module on the probe, which said that measurements should be designed on the number of half-lives one will be able to follow.

## The three checks {#controlli}

A date is reliable when three conditions have been verified, and Anjali lists them because they are, translated, the same as those of a kinetic measurement.

The system must have been closed: nothing of the parent or the daughter must have come in or gone out after the formation. A mineral that has been heated may have lost its daughter, and the dating would give too young an age.

The initial quantity of the daughter must be known or zero. If part of the daughter was already there at the beginning, the age turns out too old; modern methods use several samples and a graph that makes it possible to obtain the age and the initial quantity together.

The constant must be known precisely. For the clocks most used it is known to within one per cent, and it is the smallest contribution to the overall uncertainty.

## The crater, at last {#finalmente}

The class applies the ideas to the crater. There is no parent–daughter clock to use, because the impact reset no counter; the age is estimated instead from what kinetics calls a rate of accumulation. On the surface of {{pianeta}}, without air and without water, the only process that erases craters is the arrival of other craters, and the rim of this one is still sharp, without smaller craters on top of it.

By counting how many smaller craters there are per square kilometre in the surrounding plain, and knowing how frequently they arrive, one estimates how long that surface has been exposed. It is the method of crater counting, which planetary geologists have used for decades, and its mathematics is that of a zero-order reaction: an accumulation at a constant pace.

Anjali closes with the observation that she keeps for last. Dating a rock, measuring a reaction and estimating the age of a crystal are three versions of the same problem: one knows a rate, measures a quantity, and obtains a time. The only thing that changes is who holds the stopwatch.

## The clock that chemistry lacks {#chimica}

Rasmus asks whether chemical clocks exist, that is, reactions that can be used for dating like radioactive decays. Anjali replies that they do exist, and that they are much more delicate.

The best known is the racemisation of amino acids: the molecules of life have one form only, and in time they slowly turn into the mirror image, until the two forms are equal in number. The reaction is first-order, and from the ratio between the two forms one obtains the time. The trouble is that the constant depends strongly on temperature, and so the dating requires knowing the thermal history of the sample, which one almost never knows.

The same holds for the hydration of obsidian, used in archaeology: a freshly exposed surface of volcanic glass absorbs water, and the hydrated thickness grows with the square root of time. Here too the rate depends on the temperature and the moisture of the ground.

Hence the difference that Anjali wants to fix. A radioactive clock has a constant that no condition of the surroundings changes, and for this reason it measures time; a chemical clock has a constant that depends on the surroundings, and for this reason it measures a combination of time and history. The second, used with care, says things that the first cannot say, because it records precisely that history.

The students notice the symmetry with their own modules: the wreck’s bulkhead, with its constant corrosion, is exactly a chemical clock, and reading it required knowing that the temperature had stayed the same for nine years.

## Questions {#esercizi}

::: esercizio The age from the ratio [avanzato]
A mineral contains daughter and parent in the ratio 3 to 1, with a half-life of 1.25 billion years. How old is it?
>>> soluzione
$t = \ln(1 + 3)/\ln 2 \times 1.25 = 2 \times 1.25 = 2.5$ billion years, that is, two half-lives.
:::

::: esercizio The wrong clock [avanzato]
Why is a clock with a half-life of 5700 years useless for dating a rock ten million years old?
>>> soluzione
Ten million years are about 1750 half-lives: an inconceivably small fraction of the parent would be left, and no instrument could measure it.
:::
