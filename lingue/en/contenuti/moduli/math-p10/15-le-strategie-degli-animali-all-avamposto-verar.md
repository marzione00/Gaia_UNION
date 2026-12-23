---
id: m15
titolo: The strategies of the animals at the Verar outpost
sottotitolo: A bridge between zero-sum games and evolution, starting from a question of the researchers of an outpost about the different forms of a single species; the hawk and the dove with their equilibrium frequency, the lizards that play rock, paper, scissors, the bacteria that eliminate one another, the dynamics of the frequencies and a quantity that is conserved along the cycles
tipo: ponte
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: mixed strategy and guarantee; indifference on the support and dominance; minimax theorem and value of the game; conserved quantities and left null space
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Dalla scelta fissa alla strategia mista” and “Simmetria e limiti dell’interpretazione”; J. Maynard Smith, G. R. Price, The Logic of Animal Conflict, Nature 246 (1973) 15-18; B. Sinervo, C. M. Lively, The Rock-Paper-Scissors Game and the Evolution of Alternative Male Strategies, Nature 380 (1996) 240-243; B. Kerr and others, Local Dispersal Promotes Biodiversity in a Real-Life Game of Rock-Paper-Scissors, Nature 418 (2002) 171-174
---
## A question from the outpost {#domanda}

At the Verar outpost, 1.7 kilometres from the colony {{colonia}}, twelve researchers study the age of the layers of the mesas and a species that lives only on this planet, *Hexacarissa tabularis*. One researcher has noticed that the species appears in different forms, which have lived side by side for years without one prevailing over the others, and has asked the school whether the mathematics of games can help to understand why. Rosalinda Sanfelice has welcomed the question as an occasion for a bridge between two fields: the zero-sum games studied in the path and the games of evolution, born on Earth in the 1970s. The two theories use matrices and mixtures, but with very different meanings.

## From choice to frequency {#frequenze}

In the penalty kicks at the Algi monolith the mixed strategy was an individual choice: the kicker drew the side at random. In biology animals do not draw their behaviours at random, and often an individual has a fixed strategy, inherited or linked to its development. The mixture then becomes a frequency in the population: the fraction of individuals that adopts each strategy. The gain becomes a contribution to reproduction, called fitness, and those that obtain more leave more descendants. Nobody chooses anything: the frequencies change because the strategies that are rewarded most spread.

In 1973 John Maynard Smith and George Price published an article on conflicts between animals of the same species, in which they introduced the idea of an evolutionarily stable strategy: a strategy, or a mixture of strategies in the population, that cannot be invaded by a small group of individuals with a different strategy. Their work is considered the beginning of the evolutionary theory of games.

## The hawk and the dove {#falco}

A simplified model, obtained later from that work, describes two animals that compete for a resource of value $V$. A hawk always fights, a dove makes a threat and retreats if the other attacks. Two hawks fight, and each wins half of the time, but the loser suffers a wound that costs $C$; the mean gain is $(V-C)/2$. A hawk against a dove takes the whole resource, $V$, and the dove obtains zero. Two doves divide the resource, $V/2$ each. The matrix of the gains of whoever plays the row, against whoever plays the column, is
$$\begin{pmatrix}\dfrac{V-C}2&V\\[2mm]0&\dfrac V2\end{pmatrix}.$$
The game has a variable sum, because two hawks may both lose and two doves both gain. Corradino Scarpellini notices it at once, and asks what remains of the theory of penalty kicks. Rosalinda answers him that the condition of indifference remains. If the fraction of hawks is $p$, the mean fitness of a hawk is $p\frac{V-C}2+(1-p)V$, that of a dove $(1-p)\frac V2$. When one of the two is larger, that strategy spreads; the population settles when they are equal. Equating them we obtain
$$p=\frac VC,$$
valid when the wound costs more than the resource, $C>V$. With $V=4$ and $C=10$, at equilibrium four animals in ten are hawks. If the fraction of hawks exceeds $V/C$, fights between hawks become too frequent and the doves do better; if it falls below, the hawks find many doves to rob. The equilibrium frequency maintains itself.

## The lizards and the rock {#lucertole}

In 1996 Barry Sinervo and Curtis Lively described, in a Californian population of lizards of the species *Uta stansburiana*, three types of male recognisable by the colour of the throat. The orange males are aggressive and defend large territories with many females; the blue ones defend small territories and keep close watch over their own mates; the yellow ones have no territory and mate secretly in the territories of the others. The orange ones prevail over the blue, taking territory away from them; the blue ones prevail over the yellow, which cannot deceive a close watch; the yellow ones prevail over the orange, whose territories are too large to be watched. It is the structure of rock, paper and scissors, and the authors gave it that name. In the following years Sinervo observed that the most frequent type in the population changed every four or five years, following the cycle.

In 2002 Benjamin Kerr and his colleagues found a similar structure in three strains of the bacterium *Escherichia coli*: one produces a toxin that kills the second, the second grows faster than the third, which is resistant to the toxin, and the third grows faster than the first, which pays the cost of the production. On plates where the bacteria interacted only with their neighbours, the three strains lived side by side; when the interactions happened on a wider scale, the diversity was lost. The geometry of the interactions, besides the matrix of the gains, decides whether the cycle is maintained.

## A quantity that is conserved {#conservata}

To describe how the frequencies change the replicator dynamics is often used: the frequency $x_i$ of the strategy $i$ grows in proportion to how much its fitness $(Ax)_i$ exceeds the mean $x^TAx$,
$$\dot x_i=x_i\bigl((Ax)_i-x^TAx\bigr).$$
For the classic game of rock, paper, scissors the matrix $A$ is antisymmetric, so $x^TAx=0$, and each of its columns has sum zero. Rosalinda asks the class to work out the derivative of the logarithm of the product of the three frequencies:
$$\frac{d}{dt}\ln(x_1x_2x_3)=\sum_i\frac{\dot x_i}{x_i}=\sum_i(Ax)_i=\mathbf 1^TAx=0.$$
The product $x_1x_2x_3$ stays constant. Instead of converging to the uniform mixture, the frequencies turn around it along closed curves, on which the product has a fixed value. Corradino recognises the structure of the conserved quantities of chemical reactions, a number that no evolution of the system can change, and observes that here the vector $\mathbf 1$ has the same role as the left null space. The cycles of the lizards are more irregular than these curves, because the real population feels the effects of chance, of the years and of geography; the model explains why a cycle is possible.

## What crosses the bridge {#ponte}

Rosalinda sums up what passes from one field to the other. What passes is the matrix of the gains, the condition of indifference on the strategies present and the idea that a mixture can be stable because no alternative obtains more. What changes is the meaning of the mixture, which from an individual draw becomes a frequency, the absence of any rational choice, and the structure of the gains, which is rarely zero-sum. The minimax theorem does not apply to the hawk and the dove; the condition of indifference does. To the researcher at Verar the class suggests measuring, for each form of the species, the reproductive success as its frequency varies: if every form does better when it is rare, their living together has an explanation of the same type.

## To cross the bridge {#esercizi}

::: esercizio Hawks and doves [base]
With $V=4$ and $C=10$, check that with 40 per cent of hawks the two strategies have the same mean fitness.
>>> soluzione
A hawk obtains $0.4\cdot\frac{4-10}2+0.6\cdot4=-1.2+2.4=1.2$. A dove obtains $0.6\cdot\frac42=1.2$. The fitnesses coincide.
:::

::: esercizio A more precious resource [medio]
What happens to the equilibrium frequency of the hawks if the value of the resource rises from 4 to 8, with the same cost $C=10$? And if $V$ exceeds $C$?
>>> soluzione
The frequency becomes $8/10=0.8$: the hawks increase. If $V>C$, the formula would give a frequency greater than one: in that case the hawk obtains more than the dove whatever the composition of the population, because even between hawks the mean gain $(V-C)/2$ is positive, and the population becomes made up entirely of hawks.
:::

::: esercizio The rewarded rock [medio]
For the matrix with rows $(0,-1,2)$, $(1,0,-1)$, $(-2,1,0)$, check that the mixture $(1/4,1/2,1/4)$ is a rest point of the replicator dynamics.
>>> soluzione
We have $Ax=(0-\frac12+\frac24,\ \frac14+0-\frac14,\ -\frac24+\frac12+0)=(0,0,0)$, and so $x^TAx=0$ as well. Every derivative $\dot x_i=x_i(0-0)$ is zero: the frequencies stay still.
:::
