---
id: m14
titolo: Where the laws end
sottotitolo: Limits of idealisations, discussed in the abandoned mine in front of a compressor that has stood still for years, on the efficiency at maximum power of Curzon and Ahlborn, on the fluctuations that in tiny systems make entropy drop for an instant, on Maxwell’s demon and on Landauer’s minimum cost for erasing a bit, and on the third law that puts absolute zero out of reach
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: Carnot cycle; second law; Boltzmann's statistical entropy; entropy production and quality of energy; heat engines and efficiency
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraphs “Second law and statistical entropy” and “Entropy production and the quality of energy”; F. L. Curzon and B. Ahlborn, “Efficiency of a Carnot engine at maximum power output”, American Journal of Physics 43 (1975); R. Landauer, “Irreversibility and heat generation in the computing process”, IBM Journal of Research and Development 5 (1961)
c-ec: (1-340/993)*100
c-eca: (1-sqrt(340/993))*100
c-kl: 1.381e-23*T*ln(2)*1e21
c-kb: 1.381e-23*T*ln(2)*1e15*1e6
---
## The motionless compressor {#compressore}

The Fodina Mora was the first mine of {{colonia}}, closed when the vein of salt ran out. In its main tunnel, without pressure for years, there remains an old piston compressor, covered with fine dust. Fatou Ndiaye goes in wearing a suit with Paloma Reyes, who has to recover its valves, and in front of the motionless machine asks her a question that has intrigued her since she studied Carnot: if the Carnot cycle is the best possible, why does nobody build it?

Paloma answers that the laws of thermodynamics are exact, but some of the idealisations that go with them have precise boundaries. She lists a few of them, from the most practical to the deepest.

## The price of slowness {#lentezza}

The Carnot cycle reaches the greatest efficiency because it exchanges heat without differences in temperature: the gas, during the isothermal expansion, is at the same temperature as the hot reservoir. But heat passes only if there is a difference in temperature, and the smaller that difference is the more slowly it passes. A perfect Carnot cycle would take an infinite time, and would produce zero power.

A real engine has to produce power, and so it exchanges heat through finite differences: the gas, in the hot phase, is colder than the reservoir, and in the cold phase hotter. In 1975 Frank Curzon and Boris Ahlborn, at the University of British Columbia, studied a Carnot engine with finite exchanges of heat, and found that the efficiency at which the power is greatest is, in a simple model,

$$\eta_\text{CA} = 1 - \sqrt{\frac{T_c}{T_h}}.$$

For the engines of the power station, between 993 and 340 K, the Carnot efficiency is {{ec|0}} per cent, that of Curzon and Ahlborn {{eca|0}} per cent: a value much closer to the 38 per cent that the engines really reach. The result gave rise to a whole field of studies, finite-time thermodynamics. It holds for a particular model, without the generality of a law; but it explains well why real power stations are well below the Carnot limit even when they are well designed.

## Fluctuations {#fluttuazioni}

The second law says that in an isolated system entropy does not decrease. In Boltzmann’s interpretation, however, this is a statistical law: entropy grows because the macrostates with more microstates are enormously more probable. In a system with very few particles, the probability of a decrease is no longer negligible.

In the 1990s the physicists Denis Evans, Debra Searles and others derived the fluctuation theorems, which give the probability of observing, in a small system and for a short time, a negative production of entropy. In 2002 a group at the Australian National University verified them by following a tiny plastic bead dragged through water by a laser beam: for short intervals, the bead sometimes received energy from the motion of the water molecules instead of giving it up. Over longer times, or with larger systems, those exceptions disappeared, and the second law held again without practical exemptions.

## Maxwell’s demon {#diavoletto}

In 1867 James Clerk Maxwell imagined a tiny being, later called a demon, that watches over a little door between two compartments of gas at the same temperature. The demon opens the door only when a fast molecule goes from left to right, or a slow one from right to left. Without doing work, it seems, it would separate the fast molecules from the slow ones, and would create a difference in temperature out of nothing, against the second law.

The solution of the riddle took almost a century. The demon has to measure the velocity of the molecules and remember the result; its memory, being finite, has to be erased sooner or later. In 1961 Rolf Landauer, at IBM, showed that erasing one bit of information produces at least an entropy $k_B\ln 2$, and so dissipates at least a heat $k_BT\ln 2$. At the temperature of the planet, {{T|0}} K, this is about {{kl|1}} × 10⁻²¹ joules per bit. The entropy balance of the demon, memory included, respects the second law. In 2012 an experiment with a bead trapped by a laser measured the heat dissipated on erasing a bit, and found that it approaches Landauer’s limit without ever going below it.

The limit has a practical meaning. A computer that erased a million billion bits per second, at this temperature, would dissipate for this reason at least about {{kb|1}} millionths of a watt: nothing, compared with what real circuits dissipate today. Computers are very far from the limit, but the limit exists.

## Local equilibrium {#locale}

There is a subtler limit, which concerns the very word “temperature”. Thermodynamics was born to describe states of equilibrium, in which temperature and pressure are the same throughout the system. An engine at work, a river of hot air above the lake, the gas coming out of a breach are far from equilibrium: their quantities change from one point to another and from one instant to another.

We go on using thermodynamics thanks to the hypothesis of local equilibrium: every small portion of the system, large enough to contain a great many molecules and small enough to have almost uniform quantities, is close to equilibrium, and a temperature and an entropy can be attributed to it. The hypothesis works as long as the quantities change little on the scale of the mean free path of the molecules. In shock waves, in the extremely rarefied gases of the upper atmosphere and in the smallest devices it fails, and more detailed descriptions are needed, which follow the distributions of the velocities of the molecules instead of the temperature alone.

## The third law {#terzo}

Paloma closes with the lowest boundary of thermodynamics. At the beginning of the twentieth century Walther Nernst studied chemical reactions at lower and lower temperatures, and formulated what today is called the third law: as absolute zero is approached, the entropy of a perfect crystal tends to zero, and the variations of entropy of any transformation vanish. One consequence is that absolute zero remains out of reach with a finite number of steps: every cooling cycle takes away a fraction of the remaining entropy, and the temperature approaches zero without touching it. Today’s laboratories reach billionths of a kelvin, never zero.

## Summary {#riassunto}

The laws of thermodynamics are exact, and some idealisations that go with them have precise boundaries. A perfect Carnot cycle would require an infinite time; with finite exchanges of heat, the efficiency at maximum power is, in a simple model, $1 - \sqrt{T_c/T_h}$, close to that of real engines. The second law is a statistical law: in tiny systems and for short times entropy can decrease, with probabilities given by the fluctuation theorems. Maxwell’s demon is defeated by the cost of erasing information, at least $k_BT\ln 2$ per bit according to Landauer. The third law says that entropy tends to zero at absolute zero, and that absolute zero is never reached.

## Check questions {#controllo}

::: esercizio Curzon and Ahlborn [base]
Work out the Carnot efficiency and that of Curzon and Ahlborn for an engine between 600 K and 300 K.
>>> soluzione
Carnot: $1 - 300/600 = 0.50$. Curzon and Ahlborn: $1 - \sqrt{0.5} \approx 0.29$.
:::

::: esercizio The bit at room temperature [medio]
How much heat does erasing one bit at 300 K dissipate at least?
>>> soluzione
$k_BT\ln 2 = 1.381 \times 10^{-23} \times 300 \times 0.693 \approx 2.9 \times 10^{-21}$ J.
:::

::: esercizio The bead and the glass [avanzato]
Why in the experiment with the bead are brief decreases of entropy observed, while in a glass of water heat is never seen to pass from cold to hot?
>>> soluzione
The probability of a negative production of entropy falls exponentially with its size. For a bead, over short times, the entropy at stake is a few times $k_B$, and the exceptions are frequent; in a glass they involve billions of billions of molecules, and the probability becomes so small that it is never observed.
:::
