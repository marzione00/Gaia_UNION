---
unit: piattaforme-fisiche-4
titolo: Performance metrics
sottotitolo: How many qubits, how precise, for how many gates: the numbers that decide and those that distract
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Comparison of two processors
The first announces a processor with a thousand qubits. The second has ninety-eight, and insists on a number with many nines: $99.921\%$. You must run a program with a hundred qubits and a thousand gates. Which machine do you choose, and what is missing from the two press releases in order to decide?
:::

The number of qubits says how **wide** a program can be. How **long** it can be is decided by the error of each gate. A machine with a thousand qubits and gates that fail once in fifty finishes no interesting program.

This lesson puts the numbers of the previous ones together in a single calculation, and explains how they are measured: even the measurement of a precision can be imprecise.

## The idea in words {#idea}

::: idea A thousand handovers
A message passes from hand to hand through a thousand people, and each alters it once in a thousand. How often does it arrive intact? About one time in three. If each failed once in a hundred, it would arrive intact four times in a hundred thousand. The skill of each is raised to the length of the chain.
:::

This is why a fidelity is read by looking at how much it **lacks** to reach a hundred. Between $99\%$ and $99.9\%$ the difference looks small, and is worth a program ten times longer.

The analogy has two limits.

- An altered message can still be understood. In a circuit an error spreads with the following gates, and sometimes ruins everything, sometimes nothing.
- In a chain each works alone. On a chip neighbouring gates disturb one another, and the count made one gate at a time is optimistic.

## The guided experiment {#esperimento}

In the laboratory a layered circuit: in each layer all the qubits make a gate alone and then one in a pair. The curve is the share of runs that finish without a single fault.

::: previsione Fraction of error-free runs
A hundred qubits, twenty layers, gates between two qubits that fail once in a thousand, everything else perfect. How many runs finish clean?
( ) $99.9\%$
( ) $90\%$
(x) $37\%$
( ) $0.1\%$
>>> esito
Fifty pairs times twenty layers make a thousand gates. $0.999^{1000}\approx e^{-1}\approx37\%$. The number of gates that can be made is roughly the inverse of the error.
:::

::: laboratorio macchine
{"vista":"bilancio","qubit":98,"strati":15,"uno":2.5e-5,"due":7.9e-4,"lettura":4.8e-4,"scelte":[{"nome":"98 ions, 2026","qubit":98,"strati":15,"uno":2.5e-5,"due":7.9e-4,"lettura":4.8e-4},{"nome":"105 circuits, 2024","qubit":105,"strati":15,"uno":3.5e-4,"due":3.3e-3,"lettura":7.7e-3},{"nome":"a corrected machine","qubit":200,"strati":60,"uno":1e-7,"due":1e-6,"lettura":1e-6}]}
---
For the first two machines look for how many layers hold above $50\%$. Reduce the qubits to forty: which gains more? Then, on the second machine, lower only the error of the two-qubit gates down to $10^{-6}$. What is left to limit it?
:::

The ions hold fifteen layers. The circuits, all used together, start already below one half: the readings alone are enough to fall to $44\%$. Improving a single item helps as long as it is the worst.

## The formalism {#formalismo}

::: legge Probability of a correct run
If the operations fail independently with probabilities $\varepsilon_1,\varepsilon_2,\dots$ all small, the share of runs without faults is

$$P=\prod_k(1-\varepsilon_k)\approx e^{-(\varepsilon_1+\varepsilon_2+\cdots)}.$$
:::

The number that counts is the sum: the errors expected in one run. With one expected error one finishes clean $37\%$ of the time, with three $5\%$, with ten once in twenty thousand.

**How the error of a gate is measured.** Trying it once is useless: an error of $10^{-3}$ is lost in that of the reading, which is often larger. The idea is to repeat it. Draw $m$ gates at random, add at the end **the one** that cancels the whole path, and see whether one returns to $\ket0$. Do it for many $m$ and draw the curve. The method is called *randomized benchmarking*.

::: lettura The curve that falls
{"w":468,"h":218,"items":[{"t":"line","p":[56.0,182,378.4,182],"c":"muted","w":1.4},{"t":"line","p":[56.0,182,56.0,23.0],"c":"muted","w":1.4},{"t":"text","p":[40,112.0],"s":"½","size":14,"c":"muted"},{"t":"text","p":[40,37],"s":"1","size":14,"c":"muted"},{"t":"line","p":[56.0,107.0,378.4,107.0],"c":"muted","w":1.2,"dash":"4 4"},{"t":"poly","pts":[[56.0,44.0],[61.4,44.9],[66.7,45.7],[72.1,46.6],[77.5,47.4],[82.9,48.2],[88.2,49.0],[93.6,49.8],[99.0,50.6],[104.4,51.4],[109.7,52.2],[115.1,52.9],[120.5,53.7],[125.9,54.4],[131.2,55.1],[136.6,55.8],[142.0,56.5],[147.3,57.2],[152.7,57.9],[158.1,58.6],[163.5,59.3],[168.8,59.9],[174.2,60.6],[179.6,61.2],[185.0,61.8],[190.3,62.5],[195.7,63.1],[201.1,63.7],[206.5,64.3],[211.8,64.9],[217.2,65.5],[222.6,66.0],[227.9,66.6],[233.3,67.1],[238.7,67.7],[244.1,68.2],[249.4,68.8],[254.8,69.3],[260.2,69.8],[265.6,70.3],[270.9,70.8],[276.3,71.3],[281.7,71.8],[287.1,72.3],[292.4,72.8],[297.8,73.3],[303.2,73.7],[308.5,74.2],[313.9,74.6],[319.3,75.1],[324.7,75.5],[330.0,76.0],[335.4,76.4],[340.8,76.8],[346.2,77.2],[351.5,77.6],[356.9,78.0],[362.3,78.4],[367.7,78.8],[373.0,79.2],[378.4,79.6]],"c":"force","w":3,"parte":"a"},{"t":"circle","p":[56.0,43.9,4],"c":"force","parte":"a"},{"t":"circle","p":[96.3,51.2,4],"c":"force","parte":"a"},{"t":"circle","p":[136.6,54.2,4],"c":"force","parte":"a"},{"t":"circle","p":[176.9,62.7,4],"c":"force","parte":"a"},{"t":"circle","p":[217.2,64.0,4],"c":"force","parte":"a"},{"t":"circle","p":[257.5,70.2,4],"c":"force","parte":"a"},{"t":"circle","p":[297.8,73.5,4],"c":"force","parte":"a"},{"t":"circle","p":[338.1,75.4,4],"c":"force","parte":"a"},{"t":"circle","p":[378.4,81.3,4],"c":"force","parte":"a"},{"t":"text","p":[385.4,84.6],"s":"r = 0.0008","size":14.5,"c":"force","a":"start","parte":"a"},{"t":"poly","pts":[[56.0,44.0],[61.4,49.3],[66.7,54.1],[72.1,58.5],[77.5,62.5],[82.9,66.2],[88.2,69.6],[93.6,72.8],[99.0,75.6],[104.4,78.2],[109.7,80.6],[115.1,82.8],[120.5,84.8],[125.9,86.7],[131.2,88.4],[136.6,89.9],[142.0,91.4],[147.3,92.7],[152.7,93.9],[158.1,95.0],[163.5,96.0],[168.8,96.9],[174.2,97.7],[179.6,98.5],[185.0,99.2],[190.3,99.9],[195.7,100.5],[201.1,101.0],[206.5,101.5],[211.8,102.0],[217.2,102.4],[222.6,102.8],[227.9,103.1],[233.3,103.4],[238.7,103.7],[244.1,104.0],[249.4,104.3],[254.8,104.5],[260.2,104.7],[265.6,104.9],[270.9,105.1],[276.3,105.2],[281.7,105.4],[287.1,105.5],[292.4,105.6],[297.8,105.7],[303.2,105.9],[308.5,105.9],[313.9,106.0],[319.3,106.1],[324.7,106.2],[330.0,106.3],[335.4,106.3],[340.8,106.4],[346.2,106.4],[351.5,106.5],[356.9,106.5],[362.3,106.6],[367.7,106.6],[373.0,106.6],[378.4,106.7]],"c":"accent","w":3,"parte":"b"},{"t":"circle","p":[56.0,43.6,4],"c":"accent","parte":"b"},{"t":"circle","p":[96.3,75.4,4],"c":"accent","parte":"b"},{"t":"circle","p":[136.6,88.2,4],"c":"accent","parte":"b"},{"t":"circle","p":[176.9,99.9,4],"c":"accent","parte":"b"},{"t":"circle","p":[217.2,101.1,4],"c":"accent","parte":"b"},{"t":"circle","p":[257.5,105.0,4],"c":"accent","parte":"b"},{"t":"circle","p":[297.8,106.3,4],"c":"accent","parte":"b"},{"t":"circle","p":[338.1,105.0,4],"c":"accent","parte":"b"},{"t":"circle","p":[378.4,108.4,4],"c":"accent","parte":"b"},{"t":"text","p":[385.4,111.7],"s":"r = 0.005","size":14.5,"c":"accent","a":"start","parte":"b"},{"t":"line","p":[56.0,32,93.2,32],"c":"force2","w":1.6,"dash":"4 3","parte":"l"},{"t":"arrow","p":[61.6,32,61.6,43.2],"c":"force2","w":2.4,"parte":"l"},{"t":"text","p":[98.2,37],"s":"reading error","size":14,"c":"force2","a":"start","parte":"l"},{"t":"text","p":[217.2,206],"s":"gates in a row","size":14,"c":"muted"}]}
---
$$P(m)=\tfrac12+\parte{l}{A}\,(1-2r)^m,\qquad\parte{a}{r=0.0008},\quad\parte{b}{r=0.005}$$

[a] a good gate : the curve falls slowly, and the slope counts more than the height
[b] a mediocre gate : after two hundred gates one is close to a coin
[l] $A$ : preparation and reading shift the start, and leave the rhythm of the descent intact
:::

::: legge Randomised benchmarking
Whatever [shape](unit:matrici-densita-e-canali-3) the noise has, the average over gates drawn at random makes it equal in all directions. The return to $\ket0$ falls as $(1-2r)^m$, where $r$ is the average error per gate, one minus the average fidelity.
:::

**Five machines compared.** The values are those stated by the groups that built them.

| Machine | Qubits | Error, two-qubit gate | Connections |
|---|---|---|---|
| barium ions, 2026 | $98$ | $0.079\%$ | all with all |
| superconducting circuits, 2024 | $105$ | $0.33\%$ | four neighbours |
| neutral atoms, 2026 | hundreds | $0.15\%$ | by moving the atoms |
| spins in silicon, 2025 | $2$ | below $1\%$ | the neighbour |
| photons, 2025 | few | $0.8\%$, losses excluded | optical fibres |

The table will age quickly. The way of reading it stays: width, error, connections, and the times, which are missing here.

::: metodo Criteria for reading an announcement
1. Is the error an **average** or the value of the best pair?
2. Is it measured with one gate at a time or with all together?
3. How much do preparation and reading err?
4. Who can make a gate with whom? Each missing connection costs [swaps](unit:universalita-e-compilazione-3), that is three CNOTs each.
5. How long does a layer last, and how many runs per second are made?
6. How many qubits were used **in the same circuit**?
:::

**One number for everything.** The **quantum volume** tries square circuits, $n$ qubits by $n$ layers of random gates, and looks for the largest that succeeds. If it succeeds up to $n$, the volume is $2^n$. It is an honest test because it tries everything together, and has the limit of being square: it is silent on programs that are narrow and long, or wide and short.

::: approfondimento Error mitigation
If the clean runs are few, the result is still buried in the average. One can try to extract it: the circuit is repeated increasing the noise on purpose, for example replacing one gate with three, and the curve is extended backwards to zero noise. It is called error **mitigation**. It works on short circuits, and has a price: if the clean share is $P$, the repetitions grow as $\tfrac1{P^2}$. With $P=15\%$ they are about fifty times as many, with $P=0.7\%$ twenty thousand. Error correction, which works **during** the computation, serves to get out of this spiral.
:::

## The proofs {#dimostrazione}

**The product.** $\ln\prod(1-\varepsilon_k)=\sum\ln(1-\varepsilon_k)$, and $\ln(1-\varepsilon)=-\varepsilon-\tfrac{\varepsilon^2}2-\cdots$ With $\varepsilon\sim10^{-3}$ the second term is two thousand times smaller than the first. $\square$

**The average over the gates.** A noise shortens the three axes by $k_x,k_y,k_z$. Before the noise a random gate has turned the state, and the last gate undoes all the turns: seen from the starting frame, the noise acts each time along axes chosen at random. On average every direction shrinks in the same way, $\bar k=\tfrac{k_x+k_y+k_z}3$. After $m$ gates the arrow of $\ket0$ has length $\bar k^m$. $\square$

**From the factor to the error.** The average fidelity is $\tfrac12+\tfrac{k_x+k_y+k_z}6=\tfrac{1+\bar k}2$, so $r=\tfrac{1-\bar k}2$ and $\bar k=1-2r$. A reading that errs with probability $e$ multiplies the distance from $\tfrac12$ by $1-2e$, only once: it enters $A$ and leaves the rhythm alone. $\square$

## Worked examples {#esempi}

::: esempio Choice of the machine for a circuit
Compare the first two machines of the table on a circuit with $40$ qubits and $20$ layers, with the errors of the laboratory.

**The operations.** $800$ single gates, $400$ in pairs, $40$ readings.

**The ions.** $800\cdot2.5\cdot10^{-5}+400\cdot7.9\cdot10^{-4}+40\cdot4.8\cdot10^{-4}\approx0.355$ expected errors: $P\approx70\%$.

**The circuits.** $0.28+1.32+0.31\approx1.91$ errors: $P\approx15\%$, and less still if the circuit requires swaps.

**And the time.** The circuits make a layer in a tenth of a microsecond, the ions in times thousands of times longer. Even repeating five times as much, the former finish much earlier.
:::

::: esempio Mean error from two lengths
In a test with random gates one returns to $\ket0$ in $93\%$ of cases after $50$ gates and in $78\%$ after $200$. How much does a gate err? And the reading?

**The rhythm.** Subtract $\tfrac12$: $0.43$ and $0.28$. Over $150$ gates the factor is $0.651$, that is $0.99714$ per gate.

**The error.** $r=\tfrac{1-0.99714}2\approx1.4\cdot10^{-3}$.

**The start.** $A=\tfrac{0.43}{0.99714^{50}}\approx0.496$: preparation and reading, together, err by about $0.4\%$.
:::

::: esempio Quantum volume
The quantum volume test is passed when the clean share is at least $48\%$. Each layer has $\tfrac n2$ generic gates, each worth three native gates. What $n$ is reached with an error of $7.9\cdot10^{-4}$? And of $3.3\cdot10^{-3}$?

**The equation.** $\tfrac32n^2\varepsilon=\ln\tfrac1{0.48}\approx0.73$.

**The values.** $n\approx24.8$ and $n\approx12.2$: volumes around $2^{25}$ and $2^{12}$.

**The reading.** $n$ grows as $\tfrac1{\sqrt\varepsilon}$. With a hundred qubits available twenty-five are used well: the others are waiting for better gates.
:::

```python Measuring an error with random gates
from itertools import permutations, product
from random import Random

def times(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]

def det(M):
    (a, b, c), (d, e, f), (g, h, i) = M
    return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g)

# the 24 rotations that take axes to axes
gates = []
for p in permutations(range(3)):
    for s in product((1, -1), repeat=3):
        M = [[s[i] if p[i] == j else 0 for j in range(3)] for i in range(3)]
        if det(M) == 1:
            gates.append(M)
print("gates:", len(gates))

p, reading = 0.006, 0.02                      # sign reversed, reading error
K = [1 - 2 * p, 1 - 2 * p, 1]
rng = Random(5)

def return_to_zero(m, trials=300):
    total = 0
    for _ in range(trials):
        done, v = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [0, 0, 1]
        for _ in range(m):
            G = rng.choice(gates)
            v = [K[i] * sum(G[i][j] * v[j] for j in range(3)) for i in range(3)]
            done = times(G, done)
        z = sum(done[i][2] * v[i] for i in range(3))     # the last gate undoes the path
        total += (1 + (1 - 2 * reading) * z) / 2
    return total / trials

data = {m: return_to_zero(m) for m in (1, 50, 100, 200)}
for m, share in data.items():
    print(f"m = {m:3}: {share:.3f}")
factor = ((data[200] - 0.5) / (data[1] - 0.5)) ** (1 / 199)
print(f"measured error {(1 - factor) / 2:.5f}, true error {2 * p / 3:.5f}")
>>> uscita
gates: 24
m =   1: 0.976
m =  50: 0.820
m = 100: 0.716
m = 200: 0.596
measured error 0.00401, true error 0.00400
```

The noise in the program has a direction, the reading error is five times larger than the one sought, and the method still finds the right value: $\tfrac{2p}3$, one minus the average fidelity.

## Common mistakes {#errori}

::: errore Number of qubits as the only measure
“A thousand qubits beat a hundred.” It depends on how many can be used in the same circuit before an error is almost certain. With gates at one per cent, a hundred qubits hold a single layer.
:::

::: errore Non-comparable fidelities
A fidelity for one-qubit gates, one for two-qubit gates, one for the whole circuit, a **logical** one, that is after correction: they are four different things, and a headline calls them all “fidelity”.
:::

::: errore Errors measured on isolated gates
A pair that works alone errs less than together with all the others. The useful data are those measured with all the gates on at the same time.
:::

## Exercises {#esercizi}

::: esercizio Expected errors in five hundred gates [base]
A circuit has $500$ gates with error $0.2\%$. How many errors do you expect? How many runs finish clean?
>>> soluzione
**The expected errors.** $500\cdot0.002=1$.
---
**The share.** $e^{-1}\approx37\%$.
:::

::: esercizio Simultaneous reading of a hundred qubits [base]
A hundred qubits are read with an error of $1\%$ each. How often are the hundred answers all right? And with an error of $0.05\%$?
>>> soluzione
**One per cent.** $0.99^{100}\approx37\%$.
---
**For $0.05\%$.** $0.9995^{100}\approx95\%$.
:::

::: esercizio Cost of limited connectivity [medio]
A circuit requires $200$ gates between arbitrary pairs. Machine A makes them directly with error $0.2\%$. Machine B has error $0.1\%$, and each gate requires on average two swaps, three gates each. Which is better?
>>> soluzione
**The first.** $200\cdot0.002=0.4$ errors: $P\approx67\%$.
---
**The second.** $200\cdot7\cdot0.001=1.4$ errors: $P\approx25\%$.
---
**The reading.** Connections are worth as much as an error seven times smaller.
:::

::: esercizio Estimate of the decay from three points [medio]
A test gives returns $0.97$ for $m=1$, $0.83$ for $m=100$. Estimate $r$. What return do you predict for $m=300$?
>>> soluzione
**The rhythm.** $\tfrac{0.33}{0.47}\approx0.702$ in $99$ gates: $0.99643$ per gate, $r\approx1.8\cdot10^{-3}$.
---
**The prediction.** $0.5+0.33\cdot0.99643^{200}\approx0.5+0.33\cdot0.489\approx0.66$.
:::

::: esercizio Statistical cost of mitigation [avanzato]
A true mean $\mu$, between $-1$ and $1$, arrives reduced to $P\mu$, because the faulty runs give zero on average. The result is divided by $P$. Prove that for the same precision $\tfrac1{P^2}$ times more repetitions are needed, and find how they grow with the number of gates.
>>> soluzione
**The error of the mean.** With $N$ runs worth $\pm1$ the mean has a deviation of at most $\tfrac1{\sqrt N}$, [as for every count](unit:programmazione-in-qiskit-e-q-3).
---
**Dividing by $P$.** The deviation is divided too: $\tfrac1{P\sqrt N}$. To bring it back to the earlier value $N$ must be multiplied by $\tfrac1{P^2}$.
---
**The growth.** With $g$ gates $P\approx e^{-g\varepsilon}$: the cost is $e^{2g\varepsilon}$, exponential. Doubling the gates squares the cost, and for long circuits mitigation alone is hopeless. $\square$
:::

## Did you get it? {#domande}

::: domanda Effect of a higher fidelity
A machine goes from a fidelity of $99.5\%$ to one of $99.95\%$. How much longer can programs be?
(x) Ten times. | The error falls from $0.5\%$ to $0.05\%$, and the possible gates are about its inverse.
( ) About twice. | They would double with a halved error.
( ) By $0.45\%$, the difference between the two numbers. | What counts is what is missing to a hundred, which has fallen tenfold.
:::

::: domanda Rationale of random sequences
Why is the error measured with long series of gates drawn at random, instead of with a single gate?
(x) To bring out the error of the gate from that of the reading, and average over all directions. | The first accumulates with $m$, the second appears once.
( ) To warm the chip up to the working temperature. | The temperature is regulated elsewhere.
( ) To test the machine with useful programs. | The paths return to the starting point: they compute nothing.
:::

::: domanda Dominant contribution to the error
On a circuit the expected errors are $0.3$ for single gates, $1.3$ for pairs, $0.3$ for readings. You have funds to halve one of them. Which?
( ) The readings, because they come at the end. | The order is indifferent: what counts is the sum.
(x) The two-qubit gates. | One goes from $1.9$ to $1.25$ errors, and the clean share almost doubles.
( ) Any one: the product is the same. | Halving $1.3$ removes more than halving $0.3$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With $s$ expected errors the clean runs are $e^{-s}$: the possible gates are about the inverse of the error.
- The error of a gate is measured from the slope of long random series, sheltered from reading errors.
- Width, error, connections and times must be read together.
- Repeating and cleaning up afterwards costs exponentially: for long programs errors must be corrected during the computation.
:::

**Before this lesson**: [Trapped ions and neutral atoms](unit:piattaforme-fisiche-3); [A Bell experiment with faults and uncertainties](unit:programmazione-in-qiskit-e-q-4).

**After this lesson**: [The repetition code](unit:correzione-degli-errori-1); [Analogue and digital simulators](unit:simulazione-quantistica-4); [Error mitigation and limits](unit:metodi-variazionali-vqe-e-qaoa-4).

**Further reading**: E. Magesan, J. M. Gambetta, J. Emerson, “Scalable and robust randomized benchmarking of quantum processes”, 2011; A. W. Cross and others, “Validating quantum computers using randomized model circuits”, 2019; Google Quantum AI, *Willow Spec Sheet*, 2024; A. Ransford and others, “A 98-qubit trapped-ion quantum computer with all-to-all connectivity”, 2026.
