---
id: m15
titolo: The grains of the Osrin barchans
sottotitolo: A bridge between the random walk and the geomorphology of dunes; the path of a grain as a sum of independent displacements, the mean displacement that grows with time and the spread that grows with its square root, the diffusion of Einstein and Perrin, and the regular motion of a dune made of irregular grains
tipo: ponte
livello: applica
minuti: 40
luogo: raro:barcane
concetti: aleatory walk; variance and independence; central limit theorem; law of large numbers; Chebyshev's inequality
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Una passeggiata costruita con monete”, “La curva normale emerge dopo un cambio di scala” and “Una disuguaglianza che controlla le frequenze”; K. Pearson, “The Problem of the Random Walk”, Nature 72 (1905); A. Einstein, “Über die von der molekularkinetischen Theorie der Wärme geforderte Bewegung von in ruhenden Flüssigkeiten suspendierten Teilchen”, Annalen der Physik 17 (1905); the displacements of the grains are invented
---
## Four crescents {#barcane}

The Osrin barchans are four crescent-shaped dunes, from 3.4 to 7.9 metres high, with their horns pointing east: the prevailing wind blows from the west. The side exposed to the wind is gentle, the opposite one steep, close to the angle of repose of the sand. Gioconda Ferraresi, of the Seli outpost, has followed their advance for some years, and accompanies Speranza Cavalcanti’s class, which has set out from the colony {{colonia}}, for an experiment with coloured sand.

Speranza wants to show a bridge between two scales. Every grain moves irregularly, pushed by gusts that change in strength and direction; the dune, made of billions of grains, advances instead in a regular and predictable way. The link between the two scales is the random walk, which the class met with the robot of the command node.

## The path of a grain {#granello}

Gioconda scatters on the back of the smallest dune a thousand grains dyed with a fluorescent colouring, all at the same point. Every day a surface grain is moved by the gusts, buried, brought back to the surface, moved again. From the measurements of past years Gioconda finds that the daily displacement along the direction of the wind has a mean of half a metre towards the east and a standard deviation of 2 metres: on many days the grain moves backwards, on days of strong wind it advances by several metres.

If the displacements of different days are independent, the position after $n$ days is a sum of $n$ independent terms, with mean $0.5\,n$ metres and variance $4n$ square metres. After a hundred days the mean is 50 metres and the standard deviation 20 metres; after a thousand days the mean is 500 metres and the standard deviation about 63. The mean displacement grows like the time, the spread like its square root.

## Two regimes {#regimi}

Zelinda Rocchetti compares the two terms. After one day the mean, half a metre, is much smaller than the standard deviation, 2 metres: a grain observed for a single day seems to move at random, without direction. The time at which the two terms are equal is obtained from $0.5\,n=2\sqrt n$, that is $n=16$ days. For longer times the mean displacement prevails, and the grain seems to be carried by the wind with small oscillations around the mean path. The same physical substance, according to the time of observation, appears dominated by chance or by transport.

After a hundred days the patch of coloured grains has stretched out towards the east. The central limit theorem predicts that the positions are distributed along a bell-shaped curve, with about two thirds of the grains between 30 and 70 metres from the starting point. Chebyshev’s inequality guarantees, without hypotheses about the shape, that at least three quarters of the grains are between 10 and 90 metres. Gioconda finds the grains with an ultraviolet lamp and counts 672 of them between 30 and 70 metres, out of almost a thousand found.

## Einstein, Perrin and the drunkard’s walk {#storia}

In 1905 the English mathematician Karl Pearson asked the readers of the journal “Nature” what distance is covered by a man who takes $n$ steps of equal length in random directions, and Lord Rayleigh answered that for large $n$ the typical distance grows like the square root of $n$. Pearson named the problem the random walk. In the same year Albert Einstein explained the disordered motion of microscopic particles suspended in a liquid, like those released by the grains of pollen that Robert Brown had observed in 1827, as an effect of the collisions of the molecules, and showed that the mean square displacement grows in proportion to time. Between 1908 and 1909 Jean Perrin confirmed the prediction with measurements under the microscope and obtained Avogadro’s number from it, a result that helped to convince physicists of the existence of atoms and earned him the Nobel prize in 1926.

Einstein’s relation is written $\langle x^2\rangle=2Dt$, where $D$ is the diffusion coefficient. For the grains of the dune, once the mean displacement has been taken away, the variance grows by 4 square metres a day, and the diffusion coefficient is 2 square metres a day. Zelinda notes that the same formula describes the particles in a drop of water and the sand of a dune on another planet: only the scale changes.

## A regular dune made of irregular grains {#duna}

Speranza returns to the whole dune. The sand that crosses the crest in a year is the sum of the contributions of an enormous number of grains, each irregular. By the law of large numbers, the total quantity varies very little from one year to another, if the wind stays similar, and the dune advances regularly. Gioconda has measured that a similar flow of sand passes over the crest every year for all four dunes: to advance by one metre a tall dune has to move more sand than a low one, so the speed is inversely proportional to the height. The dune of 3.4 metres runs about 2.3 times as fast as that of 7.9 metres.

With a flow of 34 cubic metres a year per metre of width, the lowest dune advances 10 metres a year and the highest about 4.3. Zelinda observes that the prediction concerns the whole dune. Nobody knows where a particular grain will be in a year’s time, while the position of the crest is predicted with an error of a few decimetres. It is the meaning of the expression collective phenomena, in the title of the path: chance in the parts produces regularity in the whole.

## Where the bridge calls for caution {#cautele}

Gioconda points out two simplifications. The first concerns independence: a grain buried deep stays still for many days, and its successive displacements are correlated; the real spread grows more slowly than predicted in the early stages and then catches up. The second concerns the seasons: in a year of the planet, 1296 Earth days, the wind changes, and the mean and the standard deviation of the daily displacement change with it. The model holds for periods in which the wind stays similar.

## What remains {#bilancio}

The random walk links the motion of a grain to the diffusion of a patch and to the advance of a dune. The mean of a sum grows with the number of terms, the standard deviation with its square root, and the comparison between the two shows when chance prevails and when transport does. Einstein and Perrin found the same law in particles suspended in a liquid; the law of large numbers explains why a set of irregular parts moves regularly.

## Check questions {#controllo}

::: esercizio Four hundred days [base]
With a mean displacement of half a metre and a standard deviation of 2 metres a day, what are the mean and the standard deviation of the position after 400 days?
>>> soluzione
Mean $0.5\cdot400=200$ metres, standard deviation $2\sqrt{400}=40$ metres.
:::

::: esercizio The crossover time [base]
If the wind weakens and the mean displacement falls to $0.25$ metres a day, with the same standard deviation, after how many days are the mean and the standard deviation equal?
>>> soluzione
$0.25\,n=2\sqrt n$ gives $\sqrt n=8$, that is $n=64$ days.
:::

::: esercizio A dune of five metres [medio]
With the same flow of 34 cubic metres a year per metre of width, how far does a dune 5 metres high advance in a year? How much faster is it than the dune of 7.9 metres?
>>> soluzione
$34/5=6.8$ metres a year; the ratio to the highest dune is $7.9/5\approx1.6$.
:::
