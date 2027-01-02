---
unit: universalita-e-compilazione-3
titolo: Circuit optimisation and routing
sottotitolo: The rules to shorten a circuit and to bring it onto a real machine
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Simplification of a gate sequence
A program produces this row on two qubits: $H_0$, $\mathrm{CNOT}_{10}$, $H_0$, $T_1$, $\mathrm{CZ}$, $T_1$, $H_1$, $H_1$. Every two-qubit gate errs once in two hundred. Before sending it to the machine, can you write it in a shorter way? How much shorter?
:::

A single gate, $S$ on qubit $1$. No two-qubit gate. Whoever writes programs thinks in blocks, and between one block and the next there remain gates that cancel. On an ordinary computer a few useless instructions cost time; here every extra gate is an occasion for error, and no memory corrects it.

## The idea in words {#idea}

::: idea Reordering to bring together
In a line of people there are pairs who, if they stood next to each other, would leave the line together. Between them there is someone. Some gladly let others pass, some do not. Shortening a circuit is the same game: one looks for gates that cancel or merge, and checks whether those in between can be **passed**.
:::

Two gates let each other pass when they act on different qubits, or when, on the qubit they share, they turn about the **same axis**.

The analogy has two limits.

- In a line people stay the same. A gate that crosses another sometimes changes: an $X$ on the control passes a CNOT and comes out with an extra $X$ on the target.
- A shorter line is always better. A circuit can have fewer gates and last longer, if the remaining gates have to wait for each other.

## The guided experiment {#esperimento}

In the laboratory the starting circuit is at the top, the current one at the bottom. At each step the gates involved in the next move light up.

::: previsione Merging of gates across a CZ
Between the two $T$ on qubit $1$ there is a CZ. What can be done?
( ) Nothing: the CZ keeps them apart.
(x) Bring them together through the CZ and merge them into an $S$.
( ) Cancel them with each other.
( ) Move them to qubit $0$.
>>> esito
$T$ and the CZ both turn about the $z$ axis, and so they let each other pass. Two adjacent $T$ make $S$. After this move the two final $H$ touch and disappear, the first three gates become a CZ, and two CZ cancel.
:::

::: laboratorio officina
{"vista":"riscrivi","scelte":[{"nome":"the eight gates of the problem","qubit":2,"porte":"H 0; CNOT 1 0; H 0; T 1; CZ 1 0; T 1; H 1; H 1"},{"nome":"the swap with the CZ","qubit":2,"porte":"H 0; CZ 1 0; H 0; H 1; CZ 1 0; H 1; H 0; CZ 1 0; H 0"},{"nome":"twelve gates","qubit":2,"porte":"H 1; CNOT 1 0; H 1; H 0; S 1; CNOT 0 1; CNOT 0 1; H 0; H 1; X 1; H 1; Sdg 1"}]}
---
Advance one move at a time and name the rule before reading it. Then choose “twelve gates”: how many are left? Can you imagine an even shorter circuit, which the rules of the laboratory do not find?
:::

The rules are few and local, and look at two or three gates at a time. Finding the shortest circuit of all is a much harder problem, and in practice one is content with a short one.

## The formalism {#formalismo}

Two circuits are **equal** if they give the same output for every input, up to a common phase. Every rule replaces a piece with an equal one.

| Rule | Examples |
|---|---|
| they cancel | $HH$, $XX$, $ZZ$, $TT^\dagger$, $\mathrm{CNOT}\,\mathrm{CNOT}$ |
| they merge | $TT=S$, $SS=Z$, $R_z(\alpha)R_z(\beta)=R_z(\alpha+\beta)$ |
| they change name | $HXH=Z$, $HZH=X$, $H$ around the target of a CNOT: CZ |
| they pass each other | gates about the same axis, gates on different qubits |

The CNOT has an axis for each wire: $z$ on the control and $x$ on the target.

::: lettura Who passes through a CNOT
{"w":462,"h":208,"items":[{"t":"line","p":[18,62,142,62],"c":"muted","w":1.8},{"t":"line","p":[18,122,142,122],"c":"muted","w":1.8},{"t":"line","p":[80,62,80,133],"c":"accent","w":2.2},{"t":"circle","p":[80,62,5],"c":"accent"},{"t":"poly","pts":[[91.0,122.0],[90.8,124.1],[90.2,126.2],[89.1,128.1],[87.8,129.8],[86.1,131.1],[84.2,132.2],[82.1,132.8],[80.0,133.0],[77.9,132.8],[75.8,132.2],[73.9,131.1],[72.2,129.8],[70.9,128.1],[69.8,126.2],[69.2,124.1],[69.0,122.0],[69.2,119.9],[69.8,117.8],[70.9,115.9],[72.2,114.2],[73.9,112.9],[75.8,111.8],[77.9,111.2],[80.0,111.0],[82.1,111.2],[84.2,111.8],[86.1,112.9],[87.8,114.2],[89.1,115.9],[90.2,117.8],[90.8,119.9],[91.0,122.0]],"c":"accent","w":2.2},{"t":"line","p":[69,122,91,122],"c":"accent","w":2.2},{"t":"rect","p":[25.0,46,34,32],"c":"body","r":5},{"t":"rect","p":[25.0,46,34,32],"c":"force","r":5,"vuoto":true,"parte":"z"},{"t":"text","p":[42,68],"s":"T","size":16,"c":"ax","i":true,"parte":"z"},{"t":"poly","pts":[[42.0,40.0],[46.8,36.5],[51.5,33.1],[56.2,30.0],[61.0,27.3],[65.8,25.0],[70.5,23.4],[75.2,22.3],[80.0,22.0],[84.8,22.3],[89.5,23.4],[94.2,25.0],[99.0,27.3],[103.8,30.0],[108.5,33.1],[113.2,36.5]],"c":"force","w":2.2,"parte":"z"},{"t":"arrow","p":[108.5,33.1,118,42],"c":"force","w":2.2,"parte":"z"},{"t":"rect","p":[101,46,34,32],"c":"body","r":5},{"t":"rect","p":[101,46,34,32],"c":"force","r":5,"vuoto":true,"dash":true,"parte":"z"},{"t":"text","p":[118,68],"s":"T","size":16,"c":"force","i":true,"parte":"z"},{"t":"text","p":[80,196],"s":"passes","size":14.5,"c":"force","parte":"z"},{"t":"line","p":[170,62,294,62],"c":"muted","w":1.8},{"t":"line","p":[170,122,294,122],"c":"muted","w":1.8},{"t":"line","p":[232,62,232,133],"c":"accent","w":2.2},{"t":"circle","p":[232,62,5],"c":"accent"},{"t":"poly","pts":[[243.0,122.0],[242.8,124.1],[242.2,126.2],[241.1,128.1],[239.8,129.8],[238.1,131.1],[236.2,132.2],[234.1,132.8],[232.0,133.0],[229.9,132.8],[227.8,132.2],[225.9,131.1],[224.2,129.8],[222.9,128.1],[221.8,126.2],[221.2,124.1],[221.0,122.0],[221.2,119.9],[221.8,117.8],[222.9,115.9],[224.2,114.2],[225.9,112.9],[227.8,111.8],[229.9,111.2],[232.0,111.0],[234.1,111.2],[236.2,111.8],[238.1,112.9],[239.8,114.2],[241.1,115.9],[242.2,117.8],[242.8,119.9],[243.0,122.0]],"c":"accent","w":2.2},{"t":"line","p":[221,122,243,122],"c":"accent","w":2.2},{"t":"rect","p":[177.0,106,34,32],"c":"body","r":5},{"t":"rect","p":[177.0,106,34,32],"c":"force2","r":5,"vuoto":true,"parte":"x"},{"t":"text","p":[194,128],"s":"X","size":16,"c":"ax","i":true,"parte":"x"},{"t":"poly","pts":[[194.0,144.0],[198.8,147.5],[203.5,150.9],[208.2,154.0],[213.0,156.7],[217.8,159.0],[222.5,160.6],[227.2,161.7],[232.0,162.0],[236.8,161.7],[241.5,160.6],[246.2,159.0],[251.0,156.7],[255.8,154.0],[260.5,150.9],[265.2,147.5]],"c":"force2","w":2.2,"parte":"x"},{"t":"arrow","p":[260.5,150.9,270,142],"c":"force2","w":2.2,"parte":"x"},{"t":"rect","p":[253,106,34,32],"c":"body","r":5},{"t":"rect","p":[253,106,34,32],"c":"force2","r":5,"vuoto":true,"dash":true,"parte":"x"},{"t":"text","p":[270,128],"s":"X","size":16,"c":"force2","i":true,"parte":"x"},{"t":"text","p":[232,196],"s":"passes","size":14.5,"c":"force2","parte":"x"},{"t":"line","p":[322,62,446,62],"c":"muted","w":1.8},{"t":"line","p":[322,122,446,122],"c":"muted","w":1.8},{"t":"line","p":[384,62,384,133],"c":"accent","w":2.2},{"t":"circle","p":[384,62,5],"c":"accent"},{"t":"poly","pts":[[395.0,122.0],[394.8,124.1],[394.2,126.2],[393.1,128.1],[391.8,129.8],[390.1,131.1],[388.2,132.2],[386.1,132.8],[384.0,133.0],[381.9,132.8],[379.8,132.2],[377.9,131.1],[376.2,129.8],[374.9,128.1],[373.8,126.2],[373.2,124.1],[373.0,122.0],[373.2,119.9],[373.8,117.8],[374.9,115.9],[376.2,114.2],[377.9,112.9],[379.8,111.8],[381.9,111.2],[384.0,111.0],[386.1,111.2],[388.2,111.8],[390.1,112.9],[391.8,114.2],[393.1,115.9],[394.2,117.8],[394.8,119.9],[395.0,122.0]],"c":"accent","w":2.2},{"t":"line","p":[373,122,395,122],"c":"accent","w":2.2},{"t":"rect","p":[329.0,46,34,32],"c":"body","r":5},{"t":"rect","p":[329.0,46,34,32],"c":"muted","r":5,"vuoto":true,"parte":"n"},{"t":"text","p":[346,68],"s":"H","size":16,"c":"ax","i":true,"parte":"n"},{"t":"arrow","p":[350,24,374,24],"c":"muted","w":2.2,"parte":"n"},{"t":"line","p":[384,15,384,33],"c":"muted","w":3,"parte":"n"},{"t":"text","p":[384,196],"s":"stays blocked","size":14.5,"c":"ax","parte":"n"}]}
---
$$\mathrm{CNOT}_{10}\;\parte{z}{T_1}=\parte{z}{T_1}\;\mathrm{CNOT}_{10}\qquad\mathrm{CNOT}_{10}\;\parte{x}{X_0}=\parte{x}{X_0}\;\mathrm{CNOT}_{10}$$

[z] $T_1$ : on the control the gates about $z$ pass: $Z$, $S$, $T$, $R_z$, $P$
[x] $X_0$ : on the target the gates about $x$ pass: $X$, $\sqrt X$, $R_x$
[n] $H$ : a gate about another axis stays blocked
:::

**Two measures.** The number of two-qubit gates says how much is at risk. The **depth**, that is the number of columns when independent gates are run together, says how long one waits. If every two-qubit gate succeeds with probability $1-e$, a circuit with $g$ two-qubit gates succeeds with probability about $(1-e)^g$. With $e=0.5\%$ and $100$ gates this is $61\%$, with $300$ it is $22\%$.

**The map.** In many machines a qubit talks only to its neighbours. For a CNOT between two distant qubits one inserts **swaps**, which cost three CNOTs each. The work is divided into stages, as in an ordinary [compiler](unit:compilatori-3).

1. **Translate** the gates of the program into those of the machine.
2. **Place** the qubits of the program on the sites of the machine.
3. **Route**, adding the missing swaps.
4. **Shorten**, with the rules of this lesson, and start again if it pays.

::: laboratorio officina
{"vista":"mappa","mappa":"linea","scelte":[{"nome":"three distant pairs","porte":"H 3; CNOT 3 0; CNOT 2 0; CNOT 3 1"},{"nome":"one to all","porte":"H 0; CNOT 0 1; CNOT 0 2; CNOT 0 3"},{"nome":"a chain","porte":"H 3; CNOT 3 2; CNOT 2 1; CNOT 1 0"}]}
---
The numbers in the circles say which qubit of the program is in each site. For each of the three circuits look for the most suitable machine. “One to all” and “a chain” prepare the same state: which would you write for a machine in a line?
:::

::: approfondimento Equivalence checking of circuits
With few qubits one compares the outputs on all configurations, phases included. With fifty qubits the configurations are a million billion. So one runs the old circuit and then the **inverse** of the new one: if they are equal every state returns to the start. A few states chosen at random are enough to discover a difference almost always, and serious tools add a proof, rule by rule.
:::

## The proofs {#dimostrazione}

**What passes through a CNOT.** In the lesson on [phase kickback](unit:porte-a-piu-qubit-2) the CNOT is written as $\tfrac12\bigl(I+Z_1+X_0-Z_1X_0\bigr)$. It contains only $Z_1$ and $X_0$. A gate $R_z$ on qubit $1$ is a combination of $I$ and $Z_1$, which commutes with every term; an $R_x$ on qubit $0$ is a combination of $I$ and $X_0$, and commutes too. $\square$

**What happens to an X on the control.** $X_1$ commutes with $X_0$ and changes the sign of $Z_1$: $\mathrm{CNOT}\,X_1=X_1\cdot\tfrac12\bigl(I-Z_1+X_0+Z_1X_0\bigr)$. The bracket equals $X_0\cdot\tfrac12\bigl(I+Z_1+X_0-Z_1X_0\bigr)$, because $X_0^2=I$. So $\mathrm{CNOT}\,X_1=X_1X_0\,\mathrm{CNOT}$: the gate passes, and carries a second one with it. $\square$

**The count of swaps.** In a line, a CNOT between qubits $d$ sites apart requires $d-1$ swaps to bring them together. A swap followed by a CNOT between the same two sites can be shortened: $\mathrm{CNOT}\,\mathrm{CNOT}=I$ removes two of the four gates, and two are left. $\square$

## Worked examples {#esempi}

::: esempio Step-by-step simplification
Reduce $H_0,\ \mathrm{CNOT}_{10},\ H_0,\ T_1,\ \mathrm{CZ},\ T_1,\ H_1,\ H_1$.

**The T.** The second passes the CZ and merges with the first: $S_1$. Seven gates are left.

**The H at the end.** They cancel: five.

**The first three.** $H_0\,\mathrm{CNOT}_{10}\,H_0=\mathrm{CZ}$: three gates, that is $\mathrm{CZ}$, $S_1$, $\mathrm{CZ}$.

**The CZ.** $S_1$ lets them pass, and the two CZ cancel: $S_1$ is left.

**The reading.** The two two-qubit gates were scattered among the others, and neither looked useless. The result shows only after two moves which, by themselves, gain little.
:::

::: esempio Depth of two equivalent preparations
To prepare $\tfrac1{\sqrt2}(\ket{00000000}+\ket{11111111})$ on eight qubits one can use a chain of CNOTs, or double at each step the qubits reached. Compare gates and depth.

**The chain.** $7$ CNOTs, each waits for the previous one: depth $7$, plus the $H$.

**The doubling.** One CNOT leads to two qubits, two CNOTs together to four, four together to eight: again $7$ CNOTs, depth $3$.

**The reading.** The gates are the same, the time is less than half. The second circuit, however, uses distant qubits: on a machine in a line the swaps eat up the gain.
:::

::: esempio Gain in reliability
A circuit with $60$ two-qubit gates, each with an error of $0.5\%$, is reduced to $40$. By how much does the probability of success grow? And how many runs are saved to get $1000$ good results?

**The probabilities.** $0.995^{60}\approx74\%$ and $0.995^{40}\approx82\%$.

**The runs.** $\tfrac{1000}{0.740}\approx1351$ against $\tfrac{1000}{0.818}\approx1222$.

**The reading.** With few errors the gain is modest. With $300$ gates reduced to $200$ the probability goes from $22\%$ to $37\%$, and the runs are almost halved.
:::

```python A small optimiser, with proof that nothing changes
from cmath import exp, pi

# a gate: name, wires (for cx: control and target), number of T for phases
start = [("cx", (1, 0), 0), ("p", (1,), 1), ("x", (0,), 0), ("cx", (1, 0), 0), ("h", (0,), 0),
            ("p", (1,), 1), ("h", (0,), 0), ("x", (0,), 0), ("p", (1,), 2)]

def axis(g, q):
    return {"p": "z", "x": "x", "h": "h"}.get(g[0]) or ("z" if g[1][0] == q else "x")

def passes(a, b):
    return all(axis(a, q) == axis(b, q) != "h" for q in a[1] if q in b[1])

def shorten(l):
    for i, a in enumerate(l):
        for j in range(i + 1, len(l)):
            b = l[j]
            if a[:2] == b[:2]:                               # same gate, same wires
                k = (a[2] + b[2]) % 8
                new = [("p", a[1], k)] if a[0] == "p" and k else []
                return l[:i] + new + l[i + 1:j] + l[j + 1:]
            if not passes(a, b):
                break
    return None

def run(l, x):
    s = [0j] * 4
    s[x] = 1
    for name, q, k in l:
        if name == "cx":
            s = [s[i ^ (((i >> q[0]) & 1) << q[1])] for i in range(4)]
        elif name == "p":
            s = [v * (exp(1j * pi * k / 4) if (i >> q[0]) & 1 else 1) for i, v in enumerate(s)]
        else:
            b = 1 << q[0]
            flipped = [s[i ^ b] for i in range(4)]
            summed = [(s[i & ~b] + (-1 if i & b else 1) * s[i | b]) / 2 ** 0.5 for i in range(4)]
            s = flipped if name == "x" else summed
    return s

circuit = start
while shorter := shorten(circuit):
    circuit = shorter
    print(len(circuit), " ".join(n + (str(k) if n == "p" else "") + "".join(map(str, q)) for n, q, k in circuit))
gap = max(abs(a - b) for x in range(4) for a, b in zip(run(start, x), run(circuit, x)))
print("largest difference between the outputs:", round(gap, 12))
>>> uscita
7 p11 x0 h0 p11 h0 x0 p21
6 p21 x0 h0 h0 x0 p21
5 p41 x0 h0 h0 x0
3 p41 x0 x0
1 p41
largest difference between the outputs: 0.0
```

Each line is the circuit after a move, preceded by the number of gates. “p” is a phase with the number of $T$ it contains, followed by the qubit. Nine gates become a single one, which contains four $T$ and so is $Z$ on qubit $1$. The last line checks that the outputs have stayed the same, phases included.

## Common mistakes {#errori}

::: errore Commutation inferred from the wires alone
$T$ passes on the control of a CNOT and is blocked on the target. What counts is the axis on which the other gate acts, wire by wire.
:::

::: errore Gates counted with the same weight
Ten turns about $z$ can cost nothing, a CNOT costs a lot. A circuit with more gates in total and fewer two-qubit gates is almost always better.
:::

::: errore Final permutation of the qubits neglected
After the swaps qubit $3$ may be in site $1$. Whoever reads site $3$ reads another qubit. Tools keep an updated list, and whoever compiles by hand must do the same.
:::

## Exercises {#esercizi}

::: esercizio Reduction of six gates [base]
Shorten $S_1,\ \mathrm{CNOT}_{10},\ X_0,\ S_1,\ X_0,\ \mathrm{CNOT}_{10}$.
>>> soluzione
**The X.** Between them there is a gate on the other qubit: they cancel.
---
**The CNOTs.** Between them $S_1$ is left, which is on the control and lets them pass: they cancel.
---
**The rest.** $S_1S_1=Z_1$: one gate.
:::

::: esercizio Commutation with a CNOT [base]
Which of these gates let $\mathrm{CNOT}_{10}$ pass? $Z_1$, $Z_0$, $\sqrt X_0$, $H_1$, $\mathrm{CNOT}_{12}$, $\mathrm{CNOT}_{21}$.
>>> soluzione
**Yes.** $Z_1$, on the control about $z$; $\sqrt X_0$, on the target about $x$; $\mathrm{CNOT}_{12}$, which has the same control.
---
**No.** $Z_0$, on the target about $z$; $H_1$; $\mathrm{CNOT}_{21}$, whose target is the control of the other.
:::

::: esercizio Swap absorbed by a CNOT [medio]
The circuit contains $\mathrm{SWAP}$ between qubits $1$ and $0$ and right after it $\mathrm{CNOT}_{10}$. How many CNOTs are really needed? Write the result and check it on $\ket{01}$.
>>> soluzione
**The swap.** It can be written $\mathrm{CNOT}_{10}$, $\mathrm{CNOT}_{01}$, $\mathrm{CNOT}_{10}$, in order of execution. The last one cancels with the one that follows.
---
**The result.** $\mathrm{CNOT}_{10}$ and then $\mathrm{CNOT}_{01}$: two.
---
**The test.** With the swap: $01\to10\to11$. With the two CNOTs: $01\to01\to11$.
:::

::: esercizio Initial assignment of the qubits [medio]
A circuit contains CNOTs between the pairs $a$–$b$, $b$–$c$, $b$–$d$, once each. The machine has four sites in a line. How do you arrange the qubits to use the fewest swaps? And if the machine were a star?
>>> soluzione
**In a line.** $b$ has three partners and in a line at most two neighbours. With the order $a\,b\,c\,d$ the first two pairs are adjacent, and for $b$–$d$ one swap is enough.
---
**In a star.** $b$ at the centre: no swap. The initial placement can be worth more than all the rules together.
:::

::: esercizio Propagation of $X$ through a CNOT [avanzato]
Use $\mathrm{CNOT}\,X_1=X_1X_0\,\mathrm{CNOT}$ and the similar rule for $Z_0$ to move to the end all the $X$ and $Z$ gates of the circuit $X_1,\ \mathrm{CNOT}_{10},\ Z_0,\ H_0,\ \mathrm{CNOT}_{10}$. Why is it convenient to have all the $X$ and $Z$ at the end, if a measurement follows at once?
>>> soluzione
**The first CNOT.** $X_1$ crosses it and becomes $X_1X_0$. The circuit is $\mathrm{CNOT}_{10}$, then $X_1$, $X_0$, $Z_0$, $H_0$, $\mathrm{CNOT}_{10}$.
---
**The H.** $X_0Z_0$ crosses $H_0$ swapping names: $Z_0X_0$, up to a sign.
---
**The second CNOT.** $X_1$ becomes $X_1X_0$, $Z_0$ becomes $Z_1Z_0$, $X_0$ stays. In all $X_1\,X_0X_0\,Z_1Z_0=X_1Z_1Z_0$, up to a sign.
---
**Before a measurement.** The $Z$ do not change the probabilities and are removed. The $X_1$ flips the outcome of qubit $1$, and it can be flipped on paper. The circuit to run is just $\mathrm{CNOT}_{10}$, $H_0$, $\mathrm{CNOT}_{10}$.
:::

## Did you get it? {#domande}

::: domanda Trade-off between gates and depth
A circuit goes from $10$ to $8$ gates, and its depth grows from $4$ to $7$. When can the old one be preferable?
( ) Never: fewer gates are always better. | Qubits that wait lose their state.
( ) When the gates err a lot. | In that case it is better to have fewer.
(x) When the qubits lose their state quickly, and the gates err little. | The waiting then weighs more than the gates.
:::

::: domanda $T$ gate between two CNOTs
Between two equal CNOTs there is a $T$ on the **target**. Do the two CNOTs cancel?
(x) No: $T$ acts along $z$ and the CNOT, on the target, along $x$. | The row CNOT, $T$, CNOT is a real gate, which puts a phase on the parity of the two bits.
( ) Yes, but the $T$ becomes $T^\dagger$. | That rule holds for an $X$ surrounding a turn, and here the $X$ depends on the control.
( ) Yes, as with the $T$ on the control. | On the control the axes coincide, on the target they do not.
:::

::: domanda Priorities in optimisation
A program for a machine in a line has ten CNOTs between distant qubits. Where is it best to begin?
(x) From the initial placement of the qubits. | Every swap avoided is worth three CNOTs.
( ) From the $H$ that cancel. | They remove gates that are almost free.
( ) From the order of the measurements. | The final measurements do not change the number of swaps.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Two circuits are equal if they coincide on every input, up to a common phase.
- One shortens by cancelling, merging, renaming and passing along the same axis.
- Through a CNOT pass the gates about $z$ on the control and those about $x$ on the target.
- One counts the two-qubit gates and the depth; a swap costs three CNOTs.
- The initial arrangement of the qubits is often the most important choice.
:::

**Before this lesson**: [Decomposition of controlled gates](unit:universalita-e-compilazione-2); [Phase kickback](unit:porte-a-piu-qubit-2); for ordinary compilers, [Code optimisation](unit:compilatori-3).

**After this lesson**: [The Gottesman-Knill theorem and the cost of T](unit:universalita-e-compilazione-4); [Number of shots and uncertainty](unit:programmazione-in-qiskit-e-q-3), where a program does this work by itself.

**Further reading**: D. Maslov, G. Dueck, D. M. Miller, C. Negrevergne, “Quantum circuit simplification and level compaction”, 2008; G. Li, Y. Ding, Y. Xie, “Tackling the qubit mapping problem for NISQ-era quantum devices”, 2019.
