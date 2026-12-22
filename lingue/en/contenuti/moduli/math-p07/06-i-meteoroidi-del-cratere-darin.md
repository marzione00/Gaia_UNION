---
id: m06
titolo: The meteoroids of the Darin crater
sottotitolo: An estimate of the probability that a meteoroid strikes the colony’s modules, starting from a recent crater, from a count of fresh craters and from a hypothesis about the number of small bodies; the expected value as a sum of contributions, the probability of at least one impact, the uncertainty of the counts and the weight of the least certain hypothesis
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: expected value and linearity; variance and independence; sampling models and simulation
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Valore atteso e varianza come medie del modello” and “Una disuguaglianza che controlla le frequenze”; the count of the craters, the lifetime of the rims and the law of small bodies are invented
---
## A rim that is still sharp {#cratere}

The Darin crater opens in the plain a few kilometres from the colony {{colonia}}: it measures 54 metres from one rim to the other and 5 metres in depth, and the sand-laden wind has not yet blunted its edge. On the rim there are splinters of iron and nickel, remains of the body that dug it. Vitaliano Scognamiglio, who directs the Soldu mine, takes the class to the edge with a practical question. The atmosphere, with a pressure of {{pBar|3}} bar, slows incoming bodies very little, and one outpost of the colony has already been abandoned after a swarm of meteoroids had pierced two of its modules. How probable is it that a meteoroid strikes the colony’s exposed modules in the next few years?

Speranza Cavalcanti proposes proceeding by estimates, writing every hypothesis explicitly and checking at the end which weighs most on the result.

## The body that dug the crater {#corpo}

An impact crater is about twenty times as wide as the body that produces it, so Darin’s measured around 2.7 metres. Zelinda Rocchetti works out the volume of a sphere of that diameter, about 10 cubic metres, and with the density of an iron meteorite, about 7800 kilograms per cubic metre, she obtains a mass of about 80 tonnes. A body that arrives from far away strikes the planet at least at the escape velocity, 12 kilometres per second, and every kilogram then carries a kinetic energy of $\frac12v^2=72$ megajoules. The energy of the impact is therefore at least about $5.8\cdot10^{12}$ joules, equal to about 1.4 kilotons of TNT. Vitaliano observes that a similar event near the colony would be a catastrophe, and asks how often it happens.

## Counting the fresh craters {#conteggio}

Gioconda Ferraresi makes available the images taken by the Seli outpost’s drones over an area of 2000 square kilometres around the colony. In them 6 craters of at least 50 metres with their rim still sharp are counted. The colony’s geologists estimate that the wind blunts a rim of that size in about twenty thousand years. If impacts happen at a constant rate, the expected number of fresh craters is the rate per unit of area and of time, multiplied by the area and by the lifetime of the rims. The estimate follows
$$\lambda\approx\frac{6}{2000\ \text{km}^2\cdot20{,}000\ \text{years}}=1.5\cdot10^{-7}\ \text{impacts per km}^2\ \text{and per year}.$$

Zelinda asks how reliable a number obtained from only 6 craters is. Speranza explains that, if impacts are independent and rare, the number of craters in a large area has a variance about equal to its mean. With a mean close to 6, the standard deviation is about $\sqrt6\approx2.4$, that is 40 per cent of the count: another area of the same extent could have shown 4 or 8 craters without anything strange about it. The lifetime of the rims, estimated by the geologists, is at least as uncertain as the count.

The colony occupies about 3 square kilometres. In the next 26 years, as many as have passed since the arrival of the first expedition, the expected number of impacts of that size on its territory is $3\cdot26\cdot1.5\cdot10^{-7}\approx1.2\cdot10^{-5}$. For a number $N$ of impacts, integer and non-negative, $P(N\ge1)\le E[N]$ holds, because every outcome with at least one impact contributes at least one to the mean. The probability of an impact like Darin’s is therefore at most little more than one hundred-thousandth.

## The small bodies {#piccoli}

To pierce a module a body of one centimetre is enough, and small bodies are much more numerous. Gioconda proposes a working hypothesis: the number of bodies larger than a diameter $D$ grows like $D^{-2.5}$ as $D$ decreases. Passing from 2.7 metres to one centimetre the diameter is reduced 270 times, and the number of bodies increases $270^{2.5}\approx1.2\cdot10^6$ times. The rate of bodies of at least one centimetre becomes
$$1.5\cdot10^{-7}\cdot1.2\cdot10^6\approx0.18\ \text{for km}^2\ \text{and per year}.$$

Vitaliano counts the exposed surfaces: domes, towers of modules, greenhouses and radiators occupy in all about a hundredth of a square kilometre, while the modules under the regolith are protected. The expected number of perforations in 26 years is $0.18\cdot0.01\cdot26\approx0.047$. Zelinda observes that the calculation adds the contributions of many different surfaces and of many years, and Speranza confirms that it is the linearity of the expected value: the mean of a sum is the sum of the means, whatever the dependence between the terms. If impacts are independent, the probability of at least one perforation is $1-e^{-0.047}\approx0.046$, just below the expected number, as it must be.

## Which hypothesis weighs most {#incertezza}

Speranza asks the class to vary each hypothesis within reasonable limits. The count of the craters may change the result by 40 per cent, the lifetime of the rims perhaps by a factor of two. The exponent of the law of small bodies weighs much more: with 2.2 the number of bodies of one centimetre is reduced about five times, with 2.8 it increases about five times. The probability of at least one perforation in 26 years then goes from less than one hundredth to about a fifth. The class concludes that the estimate depends mainly on the exponent, and that it is best to spend the work on measuring it, for example by counting the smallest craters on abandoned metal surfaces, instead of refining the count of the large craters.

Vitaliano recalls the swarm that struck the abandoned outpost. Speranza explains that swarms arrive in groups: the expected number of perforations stays the same, because linearity does not require independence, while the variance grows a great deal. Many years go by without impacts, then a single swarm produces several holes on the same day. The probability of at least one perforation decreases with respect to the independent case, while the damage of a single event increases.

## What remains {#bilancio}

The estimate starts from an observed fact, the crater, and from a count, and arrives at the colony through declared hypotheses. The expected value is built by adding contributions, and the inequality $P(N\ge1)\le E[N]$ turns a small mean into a limit for the probability. The variance of a count indicates how far the data may oscillate by chance, and the comparison between the hypotheses shows where the uncertainty is concentrated.

## Check questions {#controllo}

::: esercizio The energy of the body [base]
What kinetic energy is carried by a meteoroid of 2 kilograms that strikes the ground at 12 kilometres per second?
>>> soluzione
$\frac12\cdot2\cdot(12{,}000)^2=1.44\cdot10^8$ joules, that is 144 megajoules.
:::

::: esercizio A larger area [base]
With the rate $\lambda=1.5\cdot10^{-7}$ per square kilometre and per year, how many fresh craters of at least 50 metres are expected in an area of 5000 square kilometres, if the rims stay sharp for twenty thousand years?
>>> soluzione
$1.5\cdot10^{-7}\cdot5000\cdot20{,}000=15$ craters.
:::

::: esercizio Bodies of five millimetres [medio]
With the exponent 2.5, by how much does the rate of perforations increase if bodies of 5 millimetres are enough instead of one centimetre?
>>> soluzione
The diameter is halved, and the number of bodies increases $2^{2.5}\approx5.7$ times: the expected number in 26 years becomes about $0.047\cdot5.7\approx0.27$.
:::
