---
id: m04
titolo: The tracers of the Fenpe polygons
sottotitolo: An analogy between a Markov chain and a crowd of particles that circulate in the brine beneath a salt crust divided into polygons; probability as a fraction of a large population, convergence towards the stationary distribution and the balance of the flows
tipo: analogia
livello: base
minuti: 35
luogo: raro:poligoni
concetti: Markov chains and stationary distribution; law of large numbers; sampling models and simulation
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraph “Dipendere soltanto dallo stato presente”; J. Lasser and others, “Salt Polygons and Porous Media Convection”, Physical Review X 13, 011025 (2023); the chain of the particles and its probabilities are invented
---
## A crust divided into cells {#poligoni}

The Fenpe polygons cover a salt plain a few kilometres from the colony {{colonia}}. The crust is divided into figures about a metre and eighty centimetres wide, with their edges raised into ridges. Beneath the crust salt water circulates: at the surface it evaporates, becomes denser and sinks in thin sheets, then rises again elsewhere. The convection cells that form in this way deposit more salt along the edges, and the polygons are their imprint. On Earth the same explanation was proposed in 2023 in an article signed by Jana Lasser and seven other authors, who compared measurements in the salt flats of Death Valley with laboratory experiments and simulations.

Gioconda Ferraresi accompanies the class onto the plain. To study the circulation, the outpost’s researchers introduce small amounts of a fluorescent tracer into the brine and follow its diffusion with probes driven into the crust. Speranza Cavalcanti sees in the tracers a useful image for an idea that the class met in the greenhouses: the Markov chain.

## A thousand particles instead of one {#traccianti}

Speranza simplifies the cell into two zones, the centre, where the water rises, and the edge, where it sinks. A tracer particle moves irregularly, and Speranza describes its motion hour by hour with a probabilistic model: a particle that is at the centre stays there in the next hour with probability 0.9 and passes to the edge with probability 0.1; a particle at the edge passes to the centre with probability 0.3 and stays at the edge with probability 0.7. Where the particle will go depends only on where it is now, and the road travelled before does not count.

Zelinda Rocchetti asks what it means, for a single particle, to be at the centre with probability 0.3 after an hour. Speranza answers with the image of the tracers. Imagine introducing a thousand particles all at the edge, and letting each move on its own account. After an hour about 300 have passed to the centre and about 700 have stayed at the edge. After two hours the centre contains about $300\cdot0.9+700\cdot0.3=480$ particles, the edge the remaining 520. The probability that a single particle is in a zone coincides with the fraction that we expect to find there in a large population of independent particles, and the law of large numbers ensures that, with a thousand particles, the fraction observed will be close to the one predicted.

## The level that stops changing {#equilibrio}

Gioconda shows the data of the probes: after a few hours the concentration of the tracer at the centre stops growing. Speranza finds the phenomenon again in the model. If $c_n$ is the expected number of particles at the centre after $n$ hours, we have
$$c_{n+1}=0.9\,c_n+0.3\,(1000-c_n)=300+0.6\,c_n.$$
The value that no longer changes is $c=750$, and the deviation from this value is multiplied by 0.6 every hour: $c_n=750-750\cdot0.6^n$. After an hour we obtain 300, after two 480, after five about 692, after ten about 745. The fractions $(0.75;0.25)$ form the stationary distribution of the chain. The same value is reached starting with all the particles at the centre, or with any initial division.

Zelinda notes a fact that the image makes evident: when the concentration at the centre has settled, the particles go on moving. Every hour about $750\cdot0.1=75$ particles leave the centre and about $250\cdot0.3=75$ enter it from the edge. The equilibrium concerns the overall quantities, and arises from equal and opposite flows. For a single particle it means that, after many hours, the probability of finding it at the centre is 0.75 whatever its starting position, while the particle itself goes on passing from one zone to the other.

## Two connected tanks {#vasche}

Speranza proposes a second image, simpler to draw. Two water tanks are connected by two pipes: from the first a tenth of the water contained flows out every hour, from the second three tenths. If at the beginning all the water is in the second tank, the first fills quickly, then more and more slowly, and the level stops when the water that flows out of each tank equals the water that enters it. With a thousand litres in all, the first tank stops at 750 litres, and the two pipes each carry 75 litres an hour in opposite directions. The water behaves like the crowd of tracers, and the fraction of water in each tank follows the same recurrence as the probabilities.

## Where the image gives way {#limiti}

Gioconda warns that the image greatly simplifies the salt flat. The first limit concerns memory. A real particle, having just sunk with a sheet of dense water, tends to go on downwards for a certain time: its next position also depends on the direction in which it was moving, and a model with only two zones loses this information. To recover the Markov property the state has to be enriched, distinguishing for example the particles that sink from those that rise.

The second limit concerns independence. In the imagined crowd every particle moves on its own account; in the brine the particles are dragged by the same current, and when a sheet sinks it takes many of them with it. The fractions observed then oscillate more than the law of large numbers for independent particles would predict. The third limit concerns the crust itself. The salt deposited at the edges changes the shape of the cells over time, while the probabilities of the model stay fixed; and the crust keeps its own history in the height of the ridges, something that no chain with two states can represent.

## What remains {#bilancio}

The image of the tracers turns a probability concerning a single particle into a fraction of a crowd, and makes visible two facts that the calculation establishes: the distribution converges towards the stationary state with a deviation that is reduced every hour by the same factor, and the equilibrium is a balance of flows, with particles that go on moving. The limits show what the Markov chain requires: a state that contains everything that counts for the future, constant transition probabilities, and, if we want to read probability as a fraction, particles that move independently of one another.

## Check questions {#controllo}

::: esercizio Three hours later [base]
With a thousand particles all introduced at the edge, how many are expected at the centre after three hours?
>>> soluzione
$c_3=750-750\cdot0.6^3=750-162=588$.
:::

::: esercizio Starting from the centre [base]
If the thousand particles all start from the centre, how many are expected at the centre after one hour and after two hours?
>>> soluzione
The recurrence is the same with $c_0=1000$: $c_1=300+600=900$, $c_2=300+540=840$. The deviation from 750 is 250, then 150, then 90.
:::

::: esercizio A faster current [medio]
If a particle at the edge passes to the centre with probability 0.4 instead of 0.3, what stationary distribution is obtained and by what factor is the deviation reduced every hour?
>>> soluzione
The balance of the flows requires $0.1\,\pi_C=0.4\,\pi_B$, so $\pi_C=0.8$ and $\pi_B=0.2$. The deviation is multiplied by $1-0.1-0.4=0.5$ every hour.
:::
