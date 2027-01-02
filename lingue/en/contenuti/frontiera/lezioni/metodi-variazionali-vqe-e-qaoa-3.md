---
unit: metodi-variazionali-vqe-e-qaoa-3
titolo: QAOA and maximum cut
sottotitolo: Dividing a network into two groups with the largest number of broken links, using alternating phases and mixings
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Maximum cut of a graph
Eight antennas disturb each other in pairs when they transmit on the same frequency, and there are two frequencies. How are they assigned so that the disturbed pairs are as few as possible? The antennas are the nodes of a [graph](unit:grafi-e-alberi-1), the disturbances the edges. Every assignment divides the nodes into two groups and **cuts** the edges between one group and the other: one wants to cut as many as possible.
:::

The divisions of $n$ nodes are $2^n$, and finding the best is an [NP-complete](unit:p-np-e-np-completezza-3) problem in its threshold version. In $2014$ Edward Farhi, Jeffrey Goldstone and Sam Gutmann proposed a circuit that prepares all the divisions together and then favours those with many cuts: **QAOA**, the quantum approximate optimisation algorithm.

## The idea in words {#idea}

::: idea Clocks and exchanges between neighbours
Every division owns a clock with a single hand, and at the start they all show the same time. In every turn two things happen. First each clock moves forward by an amount **proportional to the cuts** of its division. Then every division blends its own hand with those of its neighbours, that is of the divisions that differ by a single node. Where the hands arrive in agreement they add up, where they arrive opposite they cancel. If the durations of the two moments are well chosen, the agreement forms on the best divisions.
:::

The hands are the amplitudes, the advance is a phase, the mixing is a turn of every qubit.

The analogy has two limits.

- The clocks could all be looked at. A measurement shows a single division, and the hands are deduced from many repetitions.
- Perfect agreement on the best is not guaranteed. With few turns a preference is obtained, and how strong it is depends on the graph.

## The guided experiment {#esperimento}

The laboratory draws a graph and, beside it, the probability of every number of cut edges. The grey columns describe the random choice, the coloured ones the circuit.

::: previsione A single layer on a ring
Six nodes in a circle, six edges. Alternating the groups all are cut. At random three are cut on average. How many does the circuit with a single layer and the best angles cut on average?
( ) Three: a single layer is not enough to learn anything.
(x) Four and a half.
( ) Five.
( ) Six: the problem is easy.
>>> esito
Four and a half, three quarters. Every edge is judged by looking only at the nodes next to it, and from so close nobody knows whether the circle closes regularly. With two layers the mean rises to five, with three it reaches six: the view widens by one node per layer, until it embraces the whole ring.
:::

::: laboratorio variazioni
{"vista":"taglio","grafo":"anello","strati":1,"gamma":0.3,"beta":0.2,"scelte":[{"nome":"ring of six","grafo":"anello"},{"nome":"ring of five","grafo":"dispari"},{"nome":"square with roof","grafo":"casa"},{"nome":"cube","grafo":"cubo"}]}
---
Look for the best angles by hand, then ask the laboratory for them. Add layers one at a time. Repeat with the odd ring and with the cube: on which graph does a single layer give less?
:::

On the ring the best cut angle is $\gamma=45°$, that of the mixing $\beta=22.5°$, with six nodes as with six million. It is a useful fact: the angles can be sought on a small graph and reused on a large one of the same kind.

## The formalism {#formalismo}

A node is a qubit, and its value says in which group it is. An edge between $a$ and $b$ is cut when $x_a\neq x_b$, that is when $Z_aZ_b$ is worth $-1$.

::: definizione Cost operator and mixing operator
The number of cut edges is the quantity $C=\sum_{(a,b)}\tfrac{1-Z_aZ_b}2$, the **cost operator**. The **mixing operator** is $B=\sum_qX_q$: it moves every division towards those that differ by one node.
:::

::: lettura Alternating layers of phase and mixing
{"w":436,"h":192,"items":[{"t":"line","p":[22,40,424,40],"c":"muted","w":1.8},{"t":"rect","p":[34.0,24,32,32],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[50,46],"s":"H","size":17,"c":"ax","i":true},{"t":"line","p":[22,88,424,88],"c":"muted","w":1.8},{"t":"rect","p":[34.0,72,32,32],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[50,94],"s":"H","size":17,"c":"ax","i":true},{"t":"line","p":[22,136,424,136],"c":"muted","w":1.8},{"t":"rect","p":[34.0,120,32,32],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[50,142],"s":"H","size":17,"c":"ax","i":true},{"t":"rect","p":[92,22,76,132],"c":"force","r":6,"vuoto":true,"parte":"t"},{"t":"text","p":[130,94],"s":"γ₁","size":21,"c":"force","i":true,"parte":"t"},{"t":"rect","p":[181.0,24,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[200,46],"s":"β₁","size":17,"c":"ax","i":true,"parte":"g"},{"t":"rect","p":[181.0,72,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[200,94],"s":"β₁","size":17,"c":"ax","i":true,"parte":"g"},{"t":"rect","p":[181.0,120,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[200,142],"s":"β₁","size":17,"c":"ax","i":true,"parte":"g"},{"t":"rect","p":[252,22,76,132],"c":"force","r":6,"vuoto":true,"parte":"t"},{"t":"text","p":[290,94],"s":"γ₂","size":21,"c":"force","i":true,"parte":"t"},{"t":"rect","p":[341.0,24,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[360,46],"s":"β₂","size":17,"c":"ax","i":true,"parte":"g"},{"t":"rect","p":[341.0,72,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[360,94],"s":"β₂","size":17,"c":"ax","i":true,"parte":"g"},{"t":"rect","p":[341.0,120,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[360,142],"s":"β₂","size":17,"c":"ax","i":true,"parte":"g"},{"t":"text","p":[130,180],"s":"phase by the cut","size":14.5,"c":"force","parte":"t"},{"t":"text","p":[330,180],"s":"turn of every qubit","size":14.5,"c":"accent","parte":"g"}]}
---
$$\ket{\gamma,\beta}=\parte{g}{e^{-i\beta_pB}}\,\parte{t}{e^{-i\gamma_pC}}\cdots\parte{g}{e^{-i\beta_1B}}\,\parte{t}{e^{-i\gamma_1C}}\,\ket{+\cdots+}$$

[t] $e^{-i\gamma C}$ : every division receives the phase $e^{-i\gamma\cdot\text{cuts}}$: the probabilities stay still
[g] $e^{-i\beta B}$ : a turn $R_x(2\beta)$ on every qubit: the phases become differences in probability
:::

For every edge the phase is a two-qubit gate, $R_{zz}(-\gamma)$, that is two CNOTs with a turn in the middle, as in the [lesson on circuits](unit:simulazione-quantistica-3). A graph with $m$ edges and $p$ layers costs $2mp$ CNOTs and has only $2p$ parameters.

::: metodo QAOA, quantum approximate optimisation
1. Translate the problem into a cost $C$ made of $Z$s and products of $Z$s.
2. Choose the number of layers $p$ and look for the angles that make $\bra{\gamma,\beta}C\ket{\gamma,\beta}$ largest.
3. With those angles run the circuit many times and count the cuts of every reading.
4. Keep the best reading: counting the cuts of a division is immediate.
:::

::: legge Mean cut with a single layer
In a graph without triangles, where every node has $d$ neighbours, an edge is cut with probability

$$\frac12+\frac12\,\sin4\beta\,\sin\gamma\,\cos^{d-1}\gamma.$$

The maximum is $\tfrac34$ for $d=2$ and $\tfrac12+\tfrac1{3\sqrt3}\approx0.692$ for $d=3$.
:::

**More layers.** With $p$ layers the fate of an edge depends only on the nodes at distance at most $p$. On rings the cut fraction reaches $\tfrac{2p+1}{2p+2}$, as long as the ring has at least $2p+2$ nodes. For infinite $p$ the method always reaches the maximum, and how large $p$ must be in practice remains to be discovered case by case.

**The comparison with ordinary methods.** Choosing at random cuts half of the edges. The algorithm of Michel Goemans and David Williamson, from $1995$, guarantees in polynomial time at least $0.878$ of the maximum, on any graph. On graphs with three neighbours per node a single layer of QAOA guarantees $0.692$. The advantage, if there is one, must be sought with more layers and on chosen problems, and is measured with experiments: a general proof is missing.

::: approfondimento Low-autocorrelation sequences
The most studied case so far is a row of $n$ signs $\pm1$ that resembles itself as little as possible when it is slid along: radars need it, and it is extremely hard to find. In $2024$ a group led by Ruslan Shaydulin measured, with simulations up to $40$ qubits, that QAOA with fixed angles finds the solution in a time that grows as $1.46^n$. Combined with [Grover search](unit:algoritmo-di-grover-3) it falls to $1.21^n$, against $1.34^n$ of the best ordinary method known. They are growth rates derived from small cases and extended: they indicate a promise, and require machines with error correction.
:::

## The proofs {#dimostrazione}

**The mixing seen from an edge.** One needs $\langle Z_aZ_b\rangle$ at the end. From $e^{i\beta X}Ze^{-i\beta X}=\cos2\beta\,Z+\sin2\beta\,Y$, with $c=\cos2\beta$ and $s=\sin2\beta$,

$$Z_aZ_b\;\to\;c^2Z_aZ_b+cs\,(Z_aY_b+Y_aZ_b)+s^2Y_aY_b.$$

**The phase seen from an edge.** The phases are $e^{i\gamma Z_uZ_v/2}$, one per edge, up to a common factor. Those that do not touch qubit $b$ commute with $Z_aY_b$ and disappear. Every edge $(b,v)$ changes $Y_b$ into $Y_b(\cos\gamma+i\sin\gamma\,Z_bZ_v)$ instead. On the state $\ket{+\cdots+}$ only the strings of $X$ matter. In $Z_aY_b\prod_v(\cos\gamma+i\sin\gamma\,Z_bZ_v)$ a single one arises: the sine is taken from the edge $(b,a)$, which cancels $Z_a$, and the cosine from the other $d-1$. Since $iY_bZ_b=-X_b$, the result is $-\sin\gamma\cos^{d-1}\gamma$. The same holds for $Y_aZ_b$.

**The other two terms.** $Z_aZ_b$ commutes with the phases and on $\ket{+\cdots+}$ is worth zero. $Y_aY_b$ would give a string of $X$ only with a neighbour shared by $a$ and $b$, that is with a triangle. What remains is $\langle Z_aZ_b\rangle=-2cs\,\sin\gamma\cos^{d-1}\gamma=-\sin4\beta\,\sin\gamma\cos^{d-1}\gamma$, and the probability of the cut is $\tfrac{1-\langle Z_aZ_b\rangle}2$. $\square$

## Worked examples {#esempi}

::: esempio Maximum cut of a graph with a triangle
Five nodes and six edges: $01$, $12$, $23$, $30$ form a square, $24$ and $34$ a roof. How many edges does the division $x_4x_3x_2x_1x_0=00101$ cut? Is it the best?

**The count.** Nodes $0$ and $2$ are in group $1$. The edges cut are $01$, $12$, $23$, $30$ and $24$: five. Edge $34$ stays whole.

**The maximum.** Nodes $2$, $3$, $4$ form a triangle: with two groups, two of them stay together. At least one edge stays whole, and five is the maximum.
:::

::: esempio Best angles for three neighbours
Derive the maximum of $\tfrac12+\tfrac12\sin4\beta\sin\gamma\cos^2\gamma$.

**The mixing.** $\sin4\beta=1$ with $\beta=22.5°$.

**The phase.** The derivative of $\sin\gamma\cos^2\gamma$ is $\cos\gamma\,(\cos^2\gamma-2\sin^2\gamma)$: it vanishes for $\tan\gamma=\tfrac1{\sqrt2}$, that is $\gamma\approx35.3°$. There $\sin\gamma=\tfrac1{\sqrt3}$, $\cos^2\gamma=\tfrac23$, and the value is $\tfrac12+\tfrac1{3\sqrt3}\approx0.692$.

**On the cube.** Twelve edges: on average it cuts $8.31$, while the chessboard division cuts them all.
:::

::: esempio From the mean to the best reading
On the ring of six nodes one layer gives the maximum cut in $28.5\%$ of the readings. How many readings are needed to see it at least once with probability $99\%$? And choosing at random?

**With the circuit.** $0.715^k\le0.01$ gives $k\ge13.7$: fourteen.

**At random.** The optimal divisions are two out of $64$: $\left(\tfrac{62}{64}\right)^k\le0.01$ gives $146$. The mean says little: what counts is how often the best reading appears.
:::

```qiskit One-layer QAOA on two graphs
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

ring = [(k, (k + 1) % 6) for k in range(6)]
cube = [(a, a ^ (1 << b)) for a in range(8) for b in range(3) if a < a ^ (1 << b)]

def cuts(n, edges):
    x = np.arange(2**n)
    return sum(((x >> a) ^ (x >> b)) & 1 for a, b in edges)

def qaoa(n, edges, gamma, beta):
    qc = QuantumCircuit(n)
    qc.h(range(n))
    for g, b in zip(gamma, beta):
        for u, v in edges:
            qc.rzz(-g, u, v)          # a phase e^(-iγ) if the edge is cut
        qc.rx(2 * b, range(n))
    return Statevector(qc).probabilities()

grid = np.radians(np.arange(2.5, 90, 2.5))
for name, n, edges in (("ring", 6, ring), ("cube", 8, cube)):
    T = cuts(n, edges)
    mean, g, b = max((qaoa(n, edges, [g], [b]) @ T, g, b) for g in grid for b in grid[:17])
    p = qaoa(n, edges, [g], [b])
    print(f"{name}: at random {T.mean():.1f}, QAOA {mean:.3f} of {T.max()}, "
          f"γ = {np.degrees(g):.1f}°, β = {np.degrees(b):.1f}°, maximum in {100 * p[T == T.max()].sum():.1f}%")
>>> uscita
ring: at random 3.0, QAOA 4.500 of 6, γ = 45.0°, β = 22.5°, maximum in 28.5%
cube: at random 6.0, QAOA 8.309 of 12, γ = 35.0°, β = 22.5°, maximum in 18.6%
```

The search on the grid finds the angles of the formula again. On the cube the maximum comes out at random in two readings out of $256$, with one layer in almost one out of five.

## Common mistakes {#errori}

::: errore Phase mistaken for selection
$e^{-i\gamma C}$ alone multiplies every amplitude by a number of modulus $1$, and leaves all the probabilities still. The preference arises only after the mixing.
:::

::: errore Mean confused with the result
The result of QAOA is the **best** division read. A mean of $8.31$ out of twelve is compatible with readings that cut twelve edges one time out of five.
:::

::: errore Comparison with chance alone
Beating the random choice is easy. An honest comparison uses the Goemans-Williamson algorithm, or a good local search, with the same time available.
:::

## Exercises {#esercizi}

::: esercizio Gates for the cube [base]
The cube has eight nodes and twelve edges. How many CNOTs, how many $R_z$ turns and how many $R_x$ turns does QAOA with three layers use? How many parameters are tuned?
>>> soluzione
**The gates.** Per layer $24$ CNOTs, $12$ $R_z$ turns, $8$ $R_x$ turns. In three layers $72$, $36$ and $24$.
---
**The parameters.** Six: three $\gamma$ and three $\beta$. Adding nodes they stay six.
:::

::: esercizio Cost of a pair of nodes [base]
A graph has two nodes and one edge. With $d=1$ the formula gives $\tfrac12+\tfrac12\sin4\beta\sin\gamma$. For which angles is the cut certain? Which state is obtained?
>>> soluzione
**The angles.** $\gamma=90°$ and $\beta=22.5°$: the probability is $1$.
---
**The state.** The possible readings are $01$ and $10$. Swapping the two values the problem stays the same, and so does the state: it is $\tfrac{\ket{01}+\ket{10}}{\sqrt2}$, up to a global phase.
:::

::: esercizio Layers and faults [medio]
On the cube the maximum cut comes out in $18.6\%$ of cases with one layer and in $87.2\%$ with three. Every CNOT errs once in two hundred, and a faulty run is worth as much as a random one. Which number of layers gives more?
>>> soluzione
**Intact runs.** $0.995^{24}\approx0.887$ and $0.995^{72}\approx0.697$.
---
**The yield.** At random one wins $\tfrac2{256}=0.8\%$. One layer: $0.887\cdot0.186+0.113\cdot0.008\approx16.6\%$. Three layers: $0.697\cdot0.872+0.303\cdot0.008\approx61\%$.
---
**The conclusion.** Here it pays to go deeper. With an error ten times worse the three layers end intact in $2.5\%$ of cases, and the single layer wins.
:::

::: esercizio A problem with weights [medio]
The edges have weights $w_{ab}$ and one wants to cut the largest weight. How do $C$ and the circuit change? With weights $1$ and $\sqrt2$, is the probability still periodic in $\gamma$?
>>> soluzione
**Cost and circuit.** $C=\sum w_{ab}\tfrac{1-Z_aZ_b}2$, and every edge receives $R_{zz}(-w_{ab}\gamma)$. The number of gates is the same.
---
**Periodicity.** With integer weights the phases come back after a turn. With $1$ and $\sqrt2$ the two periods are incommensurable and the probability stops repeating. The search for $\gamma$ must be made on a wider interval.
:::

::: esercizio Bound due to distance [avanzato]
With $p$ layers the probability of cutting an edge depends only on the nodes at distance at most $p$. Show that on a ring with an **even** and large number of nodes the cut fraction does not exceed $\tfrac{2p+2}{2p+3}$.
>>> soluzione
**The same surroundings.** Around an edge $2p+2$ nodes in a row are seen. In every ring with at least $2p+2$ nodes that row is the same, so the probability $q$ of the cut is the same for every edge and every ring of that kind.
---
**An odd ring.** With $2p+3$ nodes, an odd number, at least one edge stays whole: the mean cut $q(2p+3)$ is at most $2p+2$. So $q\le\tfrac{2p+2}{2p+3}$, on even rings too. For $p=1$ it gives $0.8$, and the value reached is $0.75$. $\square$
:::

## Did you get it? {#domande}

::: domanda Effect of the phase alone
$\ket{+\cdots+}$ is prepared, $e^{-i\gamma C}$ is applied and the measurement is made at once. What is observed?
( ) The best division always comes out, if $\gamma$ is well chosen. | No $\gamma$ changes the moduli of the amplitudes.
(x) All the divisions come out with the same probability. | A phase changes the direction of the amplitudes and leaves the moduli.
( ) The divisions with many cuts come out more often. | The mixing is needed first, which turns phases into probabilities.
:::

::: domanda Known guarantees
An article reports that QAOA with a single layer, on graphs with three neighbours per node, guarantees $0.692$ of the maximum. How does it compare with ordinary methods?
( ) It is the best result proved so far. | Goemans and Williamson guarantee more, since 1995.
(x) An ordinary algorithm guarantees $0.878$ in polynomial time. | An advantage must be sought with more layers and on particular problems.
( ) The comparison is impossible: one is quantum and the others are not. | They all produce a division, and the cuts can be counted.
:::

::: domanda Transfer of the angles
The best angles for a ring of $10$ nodes, with two layers, are used on a ring of $1000$ nodes. What happens?
( ) They must be divided by a hundred. | The angle concerns every single edge, and their number is irrelevant.
( ) They give a hundred times less. | The fraction per edge stays the same: the number of edges grows.
(x) They give the same fraction of cut edges. | Every edge sees only the nearby nodes, and those are the same.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The cost is a sum of $\tfrac{1-Z_aZ_b}2$: a cut edge is worth one.
- A layer gives a phase according to the cuts and then mixes neighbouring divisions.
- With one layer and without triangles: $\tfrac12+\tfrac12\sin4\beta\sin\gamma\cos^{d-1}\gamma$.
- With $p$ layers an edge sees up to distance $p$; the comparison must be made with the best ordinary methods.
:::

**Before this lesson**: [Ansatz and parameter-shift rule](unit:metodi-variazionali-vqe-e-qaoa-2); [Circuits for time evolution](unit:simulazione-quantistica-3); [Graphs and Eulerian paths](unit:grafi-e-alberi-1).

**After this lesson**: [Error mitigation and limits](unit:metodi-variazionali-vqe-e-qaoa-4).

**Further reading**: E. Farhi, J. Goldstone, S. Gutmann, “A quantum approximate optimization algorithm”, arXiv:1411.4028, 2014; M. X. Goemans, D. P. Williamson, “Improved approximation algorithms for maximum cut and satisfiability problems using semidefinite programming”, *Journal of the ACM*, 1995; R. Shaydulin and others, “Evidence of scaling advantage for the quantum approximate optimization algorithm on a classically intractable problem”, *Science Advances*, 2024.
