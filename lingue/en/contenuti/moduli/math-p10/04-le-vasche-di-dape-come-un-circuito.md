---
id: m04
titolo: The Dape pools as a circuit
sottotitolo: An analogy between a network of water tanks joined by thin pipes and a network of resistors, suggested by the travertine terraces; the water level as potential, the flow as current, continuity in every tank as the node law, the level as the mean of the neighbours and the points at which the analogy stops working
tipo: analogia
livello: base
minuti: 35
luogo: raro:travertino
concetti: Ohm's law and Kirchhoff's current law; potentials fixed at the boundary and effective resistance; harmonic functions and the maximum principle; Dirichlet energy and dissipated power
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Potenziali fissati al bordo” and “Il potenziale come minimo di una somma di quadrati”; the model with the containers is invented
---
## The terraces on the slope {#terrazze}

The Dape terraces are nine pools of travertine arranged in steps along a slope, each lower than the one before. The underground water, rich in carbon dioxide, dissolves limestone at depth; when it springs out at the surface it loses a part of the gas, and calcium carbonate precipitates. The deposit grows faster on the edges, where the water runs quickly and is stirred up, so the pools rise and stay full. Rosalinda Sanfelice has brought the class of the colony {{colonia}} here after the lessons on the cable network, because she wants to show a system in which the ideas of those lessons can be seen with the naked eye. The water comes down from one pool to another, and its descent resembles, within certain limits, the passage of current in a circuit.

## Containers and pipes {#contenitori}

To make the analogy precise, Valdemaro Ugolini has built a simplified model in the school laboratory: four plastic containers at the same height, joined by thin horizontal pipes laid on the bottom. In a thin pipe, with water flowing slowly, the flow is proportional to the difference between the levels of the water in the two containers. We can write
$$Q_{ij}=c_{ij}(h_i-h_j),$$
where $h_i$ is the height of the water in the container $i$, $Q_{ij}$ the flow in litres per minute from the container $i$ to the container $j$, and $c_{ij}$ a constant that depends on the length and the diameter of the pipe. It is the same form as Ohm’s law: the water level plays the part of the potential, the flow that of the current, and the constant of the pipe that of the conductance. A wider or shorter pipe has a greater conductance, like a thicker or shorter cable.

The first container receives water from a tap, and an overflow keeps its level constant at 40 centimetres; the last one drains into a sink, and another overflow keeps its level at 10 centimetres. They are the two ends of the network, where the levels are imposed from outside, like the potentials imposed by the generator. In the containers in between water can only come in and go out through the pipes.

## Continuity as the node law {#continuita}

When the system reaches a steady state, the level in every intermediate container stops changing. Then as much water comes in as goes out: the sum of the outgoing flows is zero. It is Kirchhoff’s node law, with water in place of charge. In both cases the law expresses a conservation, of the mass of water or of the electric charge, at a point where nothing accumulates.

Combining conservation with the law of the pipes, the level of an intermediate container satisfies $\sum_jc_{ij}(h_i-h_j)=0$, that is
$$h_i=\sum_j\frac{c_{ij}}{d_i}h_j,\qquad d_i=\sum_jc_{ij}.$$
Every intermediate level is the mean of the neighbouring levels, weighted with the conductances of the pipes. In the simplest case, a single intermediate container $B$ between the head container at 40 centimetres, joined by a pipe of conductance 3 litres per minute per centimetre, and the tail one at 10 centimetres, joined by a pipe of conductance 1, the steady level is
$$h_B=\frac{3\cdot40+1\cdot10}{4}=32.5\ \mathrm{cm}.$$
The water of $B$ stays close to the level of the head, because the conductance towards the head is three times as large. The flow is $3\cdot7.5=22.5$ litres per minute in the first pipe and $1\cdot22.5=22.5$ in the second, as continuity requires.

## The maximum lies on the boundary {#massimo}

Corradino Scarpellini asks whether an intermediate container could fill beyond 40 centimetres. The answer, for anyone who looks at the water, is obvious: water goes down from a higher level to a lower one, and no intermediate container can exceed the highest of the levels imposed. But the same answer follows from the mean. A weighted mean of numbers does not exceed the largest of them, and equals it only when they are all equal; if an intermediate container had the highest level, all its neighbours would have to have an equal one, and so on as far as the ends. It is the maximum principle, which in the cable network guaranteed potentials between those of the generator. In the analogy it becomes an everyday fact, and this is the first advantage of a good comparison: it makes a theorem intuitive.

The second advantage concerns effective resistance. In Valdemaro’s model the difference in level between head and tail is 30 centimetres, and the tap has to supply a certain flow to maintain it. The ratio between the difference in level and the flow is the hydraulic resistance of the whole network, the counterpart of the effective resistance. Adding a pipe between two intermediate containers offers the water one more road, and the flow needed to maintain the same difference grows: the resistance of the network falls, as happened when the cable between the rings was added.

## The power that the water loses {#potenza}

The sum of the squares too has its counterpart. Water that goes down by a height $\Delta h$ in a pipe loses energy through friction, and the power lost is the product of the flow, the specific weight of water and the difference in level. In a pipe of conductance $c$ the power is therefore proportional to $c\,\Delta h^2$. Adding over all the pipes we obtain the same expression that in the electrical network measured the power dissipated in the cables, and here too the steady levels are those that make it smallest among all the distributions with the same levels at the ends.

## Where the analogy stops {#limiti}

An analogy is useful when we know where it stops holding, and the real pools of Dape offer several examples. The first is the law of the flow. Between one terrace and the next the water passes over an edge, as on a weir, and the flow grows with the three-halves power of the height of the water above the edge, instead of in proportion to the difference in level. Doubling that height multiplies the flow by about 2.8. The network of the terraces is therefore non-linear. The sum of two solutions is no longer a solution, and the method of potentials with a linear system requires profound changes.

The second limit concerns time. In a circuit in a steady state charge does not accumulate at the nodes; in the pools, by contrast, the level may rise or fall, and every pool stores water as a capacitor stores charge. The analogy with resistors describes only the final state, when the levels have stopped. The third limit is that the terraces are an open system: the water evaporates, loses carbon dioxide and deposits carbonate, and the edges themselves grow, changing over the years the conductances of the network. None of these phenomena has a counterpart in the colony’s cable network.

Rosalinda concludes with an observation about method. The comparison between water and current works because the two laws have the same mathematical form: a local law proportional to the difference and a conservation at the nodes. When one of the two changes form, the analogy has to be revised, even if the images remain suggestive.

## To check the analogy {#verifica}

::: esercizio A level as a mean [base]
An intermediate container is joined to one with a fixed level of 50 cm, by a pipe of conductance 2, and to one with a fixed level of 20 cm, by a pipe of conductance 1. Find the steady level and the flow.
>>> soluzione
The level is the weighted mean $(2\cdot50+1\cdot20)/3=40$ cm. The flow in the first pipe is $2\cdot(50-40)=20$, in the second $1\cdot(40-20)=20$, in the units of the conductance: continuity is respected.
:::

::: esercizio The table of the analogy [base]
Say, for the model with the containers, what corresponds to the generator, to the effective resistance and to the node law.
>>> soluzione
To the generator correspond the tap with the overflows, to the effective resistance the ratio between the difference in level imposed and the flow of the tap, to the node law the conservation of water in the intermediate containers at a steady level.
:::

::: esercizio The weir [medio]
On a weir the flow is proportional to the three-halves power of the height of the water above the edge. By how much does the flow grow if the height goes from 2 to 4 cm? Explain why the superposition of two solutions does not work.
>>> soluzione
The ratio is $2^{3/2}\approx2.83$, against 2 for a linear law. Since $1^{3/2}+1^{3/2}=2$ while $2^{3/2}\approx2.83$, adding two heights does not add the flows, and superposition fails.
:::
