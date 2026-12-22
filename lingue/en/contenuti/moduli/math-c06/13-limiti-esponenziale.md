---
id: m13
titolo: No growth is exponential for ever
sottotitolo: [sottotitolo] Where the exponential model works, where it stops working and how to notice
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:poligoni, raro:fossili
concetti: limits of exponential growth and logistic model; semi-logarithmic graphs; radioactive decay and dating; exponential atmosphere and scale height; Beer–Lambert law; additive growth and multiplicative growth
fonti: [fonti] Matematica di base, course book; P.-F. Verhulst, Notice sur la loi que la population suit dans son accroissement (1838); G. E. Moore, Cramming more components onto integrated circuits, Electronics 38 (1965); Book of the galaxy, chapter “Planetary atmospheres”
c-Mm: 0.387*0.044+0.613*0.028
c-H: 8.314*T/(Mm*g)
c-N: 100
c-sd: sqrt(N)
c-rel: 100*sd/N
c-N2: 10000
c-rel2: 100/sqrt(N2)
---
## [tit] The polygons of the desert {#poligoni}

A field of polygons stretches across the area: the ground is divided into cells a few metres wide, separated by cracks, like the tiles of an irregular floor. They form when the ground contracts and expands repeatedly, through the freezing and thawing of underground water or through drying out. The cracks widen year after year up to a limit: at a certain point the ground finds a new equilibrium and the cells stop changing. The colony’s geologist, Pavel Okonkwo, uses the polygons as an image of a general fact: every process that grows sooner or later meets a limit.

This module examines the exponential model in the same spirit in which the other modules of this planet have used it, but from the opposite side: instead of applying it, it looks for its boundaries. For each example it asks three things. Why does the exponential model work, when it works? What makes it stop working? How do we notice, from the data, that it has stopped?

## [tit] Populations and resources {#popolazioni}

A population grows exponentially when every individual reproduces at the same rate, regardless of how many others there are. This condition is realistic as long as resources are plentiful and individuals do not get in each other’s way. It stops being so when resources become scarce: the rate of reproduction decreases, and the growth slows down. Verhulst’s logistic model, presented in the register of the abandoned greenhouse, describes the simplest case, in which the growth rate decreases in proportion to the population.

In the data the change can be recognised in two ways. On a semi-logarithmic graph the points, at first lined up on a straight line, begin to bend downwards. Working out the ratios between successive measurements at equal intervals, we see that the ratios, at first constant, decrease. A good warning sign is precisely the decrease in the ratios: it is observed when the population is still far from the limit, while the absolute differences go on growing and may give the impression that the growth is accelerating.

## [tit] Decay and small numbers {#piccoli}

Radioactive decay follows the exponential law with great precision when the nuclei are very many, as in any sample of rock, which contains billions of billions of them. The law, however, describes average behaviour. Every single nucleus decays at a random instant, and with few nuclei the fluctuations of chance become important: with 100 nuclei expected, the typical deviation is about {{sd|0}}, that is {{rel|0}}%; with {{N2}} nuclei expected, {{rel2|0}}%. The dice experiment shows it: in the last stages, with few dice left, the number of dice decayed at each throw jumps about irregularly.

In this case the model remains valid in the physical sense, because the probability of decay stays constant. What changes is the reliability of the prediction for a single sample. The dating of rocks works because the nuclei are numerous enough to make the fluctuations negligible; to date very small samples the laboratories have to count the nuclei one by one, with very sensitive instruments, and state larger uncertainties.

## [tit] The atmosphere that is not isothermal {#atmosfera}

The formula $p = p_0 e^{-h/H}$, used in the third field chapter for the air above the monolith, assumes that the temperature is the same at all heights. In real atmospheres the temperature changes with height. On Earth, in the first kilometres, it decreases by about six and a half degrees per kilometre; higher up it rises again, through the absorption of ultraviolet light by ozone. Since the scale height $H = RT/(Mg)$ is proportional to the temperature, in an atmosphere that cools with height the pressure decreases a little more quickly than in an isothermal atmosphere.

For climbs of a few hundred metres, like that of the monolith, the difference is negligible: the temperature changes by a few degrees out of about {{T|0}} kelvin, that is by one per cent or a little more, and the scale height of about {{H|0}} metres changes in the same proportion. For a weather balloon rising tens of kilometres, the isothermal formula would give errors of tens of per cent, and it would be necessary to divide the atmosphere into layers, each with its own temperature.

## [tit] Light in dense solutions {#beer}

The Beer–Lambert law, $I = I_0 e^{-\tau}$, describes well the attenuation of light in dust and in dilute solutions, where each particle or molecule absorbs the light independently of the others. In very concentrated solutions the molecules interact with one another, form aggregates, change their absorption properties; the light that is scattered, instead of absorbed, may return into the beam. In these cases the relation between optical depth and concentration stops being linear, and the law, used to measure concentrations, gives wrong results. Chemists know this and use the law only within a range of concentrations checked with reference solutions.

## [tit] Technological trends {#moore}

In 1965 the engineer Gordon Moore observed that the number of components that could be integrated in a circuit was doubling at regular intervals, and predicted that the trend would continue for at least a decade. “Moore’s law”, with a doubling time later set at around two years, described the development of microprocessors for decades. It is, however, a technological and economic trend, without the necessity of a law of nature, and its limits are physical ones and those of cost. When the components approach the size of a few tens of atoms, quantum effects and heat make it harder and harder to shrink them; in recent years the pace of the doubling has slowed. It is an example of a frequent mistake: taking an observed exponential trend for a law destined to last.

## [tit] Exponential or power? {#potenza}

One last trap concerns recognising exponential growth. Many quantities grow quickly without being exponential: the area of a circle grows like the square of the radius, the volume of a sphere like the cube, the distance covered by a body in free fall like the square of the time. These are power laws, of the form $y = c\,x^k$. How are they told apart from an exponential?

A graph helps. On a semi-logarithmic graph, with the logarithm on the vertical axis only, an exponential becomes a straight line and a power law a curve. On a graph that is logarithmic on both axes, called log-log, the opposite happens: a power law becomes a straight line with slope equal to the exponent $k$, while an exponential becomes a steeper and steeper curve. Trying both graphs is the quickest way to decide which model describes a set of data.

## [tit] A rule of caution {#prudenza}

The examples suggest a rule. An exponential model can be used with confidence when there is a reason why the variation is proportional to the quantity, and as long as that reason remains valid. Before extrapolating, that is predicting values very far from those measured, it is worth asking what could break the proportionality: resources, small numbers, temperature, interactions, costs. There is almost always something.

## Check questions {#controllo}

::: esercizio [blocco] The right graph [medio]
A set of data, represented on a log-log graph, forms a straight line with slope 3. On a semi-logarithmic graph it forms a curve. What type of law does it follow?
>>> soluzione
A power law with exponent 3, that is $y = c\,x^3$, like the volume of a sphere as a function of the radius. An exponential would be a straight line on the semi-logarithmic graph.
:::

::: esercizio [blocco] The warning sign [avanzato]
Why, in order to notice that exponential growth is slowing down, is it best to look at the ratios between successive measurements instead of the differences?
>>> soluzione
In the initial stage of the slowdown, as in the logistic model, the absolute differences go on growing for a certain time, because the population is large; the ratios, on the other hand, begin to decrease at once. Looking at the ratios makes it possible to see the change before the absolute growth reaches its maximum.
:::
