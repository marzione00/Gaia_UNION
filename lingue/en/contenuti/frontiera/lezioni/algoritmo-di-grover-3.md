---
unit: algoritmo-di-grover-3
titolo: Construction of the oracle
sottotitolo: From conditions written in words to the minus sign, and what to do when the number of solutions is unknown
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Logical formula as a search problem
Anna, Bruno and Carla decide who comes to the meeting. There must be at least one of Anna and Bruno. If Anna comes Carla must come too. Bruno and Carla quarrel when together, so at most one of the two. Who can come? And how is all this explained to a quantum gate?
:::

So far the box was given: it recognised the solutions and that was all. In a real case the box must be built, gate by gate, from the conditions. It is the longest piece of the circuit, and usually it decides how much the whole search costs. In books the box is called an **oracle**.

There remains then a question that the [formula for the number of steps](unit:algoritmo-di-grover-2) leaves open: usually nobody knows in advance how many solutions there are.

## The idea in words {#idea}

::: idea A table of inspectors
A document passes in front of three inspectors. Each looks at a single rule and, if it is respected, raises a small flag. At the end a notary puts a stamp only if all the flags are up. Then the inspectors go through again in reverse order, and each lowers the flag: on the table the document is left, stamped or unstamped, and nothing else.
:::

The flags are service qubits, one per condition. The stamp is a minus sign. The reverse pass is the [undoing](unit:porte-a-piu-qubit-3) that lets the cases interfere again.

The analogy has two limits.

- The inspectors see one document at a time. Here all the cases pass in front of them, as terms of a state.
- A stamp can be seen. The minus sign stays invisible until the flip turns it into amplitude.

## The guided experiment {#esperimento}

In the laboratory the formula has three letters and three conditions. At the top there is the circuit of the box: the upper wires are the letters, the lower ones the service qubits. At the bottom the probabilities of the eight cases.

::: previsione Iterations for two solutions out of eight
The three conditions have two solutions out of eight cases. How many search steps are needed, and with what probability of success?
( ) Two steps, almost with certainty.
(x) One step, with certainty.
( ) One step, half of the time, because the solutions are two.
( ) None: with a quarter of solutions it is better to draw lots.
>>> esito
Two out of eight is a quarter, the lucky case: we start from $30°$ and one step leads to $90°$. Each reading gives one of the two solutions, half of the time each.
:::

::: laboratorio ricerca
{"vista":"clausole","lettere":3,"clausole":["a b","¬a c","¬b ¬c"],"passi":1,"passo":0,"scelte":[{"nome":"the meeting","clausole":["a b","¬a c","¬b ¬c"],"passi":1},{"nome":"one more condition","clausole":["a b","¬a c","¬b ¬c","a ¬b"],"passi":1},{"nome":"one condition fewer","clausole":["a b","¬a c"],"passi":1}]}
---
Follow the three times of the box: computing, sign, undoing. Then add a condition: how many solutions are left, and why do the probabilities change even if the number of steps is the same? Finally remove one.
:::

The gates of the third part are those of the first, in reverse order. About half of the circuit is there to tidy up.

## The formalism {#formalismo}

A **clause** is a list of letters, each affirmed or negated, joined by “or”: $a\vee b$, $\neg a\vee c$. A formula is a list of clauses that must all be true. The three conditions of the meeting become

$$(a\vee b)\wedge(\neg a\vee c)\wedge(\neg b\vee\neg c).$$

**One clause.** It is false in one case only, when all its letters are false. The service qubit starts from $1$, and an $X$ with as many controls as there are letters switches it off in that case. A control fires when its wire is $1$: therefore the **affirmed** letters are flipped before and after with an $X$, the negated ones stay as they are.

::: lettura The three times of the box
{"w":436,"h":166,"items":[{"t":"line","p":[96,40,420,40],"c":"muted","w":1.8},{"t":"line","p":[96,45,420,45],"c":"muted","w":1.8},{"t":"text","p":[86,47],"s":"variables","size":14,"c":"muted","a":"end"},{"t":"line","p":[96,96,420,96],"c":"muted","w":1.8},{"t":"line","p":[96,101,420,101],"c":"muted","w":1.8},{"t":"text","p":[86,103],"s":"service","size":14,"c":"muted","a":"end"},{"t":"rect","p":[140,18,62,104],"c":"body","r":6},{"t":"rect","p":[140,18,62,104],"c":"force","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[171.0,77.0],"s":"V","size":20,"c":"ax","i":true,"parte":"v"},{"t":"rect","p":[322,18,62,104],"c":"body","r":6},{"t":"rect","p":[322,18,62,104],"c":"force2","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[353.0,77.0],"s":"V†","size":20,"c":"ax","i":true,"parte":"w"},{"t":"rect","p":[236,76,52,46],"c":"body","r":6},{"t":"rect","p":[236,76,52,46],"c":"accent","r":6,"vuoto":true,"parte":"z"},{"t":"text","p":[262.0,106.0],"s":"Z","size":20,"c":"ax","i":true,"parte":"z"},{"t":"text","p":[171,152],"s":"compute","size":14.5,"c":"force","parte":"v"},{"t":"text","p":[262,152],"s":"mark","size":14.5,"c":"accent","parte":"z"},{"t":"text","p":[353,152],"s":"undo","size":14.5,"c":"force2","parte":"w"}]}
---
$$\ket x\ket{0\cdots0}\;\parte{v}{\xrightarrow{\;V\;}}\;\ket x\ket{c(x)}\;\parte{z}{\xrightarrow{\;Z\;}}\;(-1)^{f(x)}\ket x\ket{c(x)}\;\parte{w}{\xrightarrow{\;V^\dagger\;}}\;(-1)^{f(x)}\ket x\ket{0\cdots0}$$

[v] $V$ : computes on each service qubit whether its clause is true
[z] $Z$ : a $Z$ controlled by all the service qubits: minus sign if they are all at $1$
[w] $V^\dagger$ : the gates of $V$ in reverse: the service qubits go back to $0$
:::

::: legge Cost of the oracle
A formula with $m$ clauses of $k$ letters is marked with $m$ service qubits, $2m$ gates $X$ with $k$ controls and one $Z$ with $m-1$ controls. The cost grows in proportion to the length of the formula, whatever the number $2^n$ of cases.
:::

The same scheme holds for every program that checks a solution: it is rewritten with reversible gates, run, the sign is put, and it is run in reverse. This is why the search applies to all the problems of [NP](unit:p-np-e-np-completezza-1), that is to those in which a solution is checked quickly.

**If the number of solutions is unknown.** Without $M$ the right number of steps cannot be computed. The remedy is to draw lots for that too. We set a ceiling, choose at random a number of steps below the ceiling, search and **check** the reading with an ordinary question. If it is wrong, we raise the ceiling by $20\%$ and try again.

::: legge Search with an unknown number of solutions
With the ceiling growing by a fifth each time, up to $\sqrt N$, a solution is found on average with fewer than $\tfrac9{2\sin2\theta}$ steps, if $M$ is nonzero and at most $\tfrac34N$. For small $M$ they are about $\tfrac94\sqrt{\tfrac NM}$.
:::

It is a cautious limit: in practice the cost is about double what one would pay knowing $M$. If there are no solutions the method would go on forever: after a fixed number of failed attempts we conclude that probably there are none.

::: approfondimento Reuse of the ancilla qubits
With many clauses the service qubits become the most expensive item. One can use a single register that **counts** the true clauses, instead of one qubit for each: a counter of $\lceil\log_2(m+1)\rceil$ qubits, which every clause moves forward by one. The sign is put if the counter equals $m$, and then we count backwards. With $200$ clauses we go from $200$ qubits to $8$, plus one for the clause under examination, and in exchange each clause costs more. The trade between space and time is the same as in ordinary programs.
:::

## The proofs {#dimostrazione}

**The box is right.** $V$ takes $\ket x\ket{0\cdots0}$ to $\ket x\ket{c(x)}$, where the bit $c_j(x)$ says whether clause $j$ is true. The controlled $Z$ multiplies by $-1$ exactly when all the $c_j$ are $1$, that is when $f(x)=1$. It is a number in front of the term, and $V^\dagger$ lets it through: it takes $\ket x\ket{c(x)}$ back to $\ket x\ket{0\cdots0}$. This holds for every $x$, hence for every superposition. $\square$

**A random number of steps.** If $k$ is uniform between $0$ and $K-1$, the average probability of success is

$$\frac1K\sum_{k=0}^{K-1}\sin^2\bigl((2k+1)\theta\bigr)=\frac12-\frac{\sin(4K\theta)}{4K\sin2\theta}.$$

It is obtained by writing $\sin^2\beta=\tfrac12(1-\cos2\beta)$ and adding the cosines of equally spaced angles. If $K\ge\tfrac1{\sin2\theta}$, the second term is at most $\tfrac14$, and the probability is at least $\tfrac14$. For small $M$ $\tfrac1{\sin2\theta}\approx\tfrac12\sqrt{\tfrac NM}$: as soon as the ceiling exceeds this value, each attempt succeeds at least once in four. $\square$

## Worked examples {#esempi}

::: esempio Solutions and gate of a clause
Find by hand who can come, and write the gate of the clause $a\vee b$.

**If Anna comes.** Carla comes too, and so Bruno stays at home: $abc=101$.

**If Anna stays at home.** Bruno must come, and so Carla does not: $abc=010$.

**The clause.** $X$ on the service qubit, which goes to $1$. $X$ on $a$ and on $b$, Toffoli with controls $a$ and $b$, $X$ on $a$ and on $b$. The service qubit switches off only if $a$ and $b$ were both $0$.
:::

::: esempio Two-colouring of a cycle
Four colleagues sit in a circle, and neighbours must be on different shifts. One bit per person says the shift. What is the box like? How many steps are needed?

**The conditions.** Four, one for each pair of neighbours: $x_i\neq x_j$. Two CNOT towards a service qubit write $x_i\oplus x_j$, which is $1$ if they differ: no Toffoli.

**The box.** Eight CNOT, one $Z$ with three controls, eight CNOT.

**The steps.** The solutions are $0101$ and $1010$, two out of sixteen: the same share as one out of eight. Two steps, with probability $\tfrac{121}{128}\approx94.5\%$.
:::

::: esempio Cost of a formula with $200$ clauses
A formula has $50$ letters and $200$ clauses of three letters, with one solution. Estimate the Toffoli gates of the whole search, counting three Toffoli for each $X$ with three controls and $400$ for the final $Z$.

**The box.** $2\cdot200\cdot3+400=1600$ Toffoli.

**The steps.** $\tfrac\pi4\cdot2^{25}\approx2.64\cdot10^7$.

**The reading.** In all $4.2\cdot10^{10}$ Toffoli: at a hundred thousand per second, almost five days. The ordinary programs for these formulas exploit their structure and solve much larger ones in a few seconds. Grover's search beats brute force; beating a good program is another matter.
:::

```qsharp The meeting, found with one step
import Std.Measurement.*;

/// The service qubit is 1 if the clause is true. “positive” says which letters are affirmed.
operation Clause(letters : Qubit[], positive : Bool[], service : Qubit) : Unit is Adj {
    X(service);
    within {
        for i in 0..Length(letters) - 1 { if positive[i] { X(letters[i]); } }
    } apply { Controlled X(letters, service); }
}

operation Box(v : Qubit[]) : Unit {
    use s = Qubit[3];
    within {                                         // computes, and at the end undoes by itself
        Clause([v[0], v[1]], [true, true], s[0]);
        Clause([v[0], v[2]], [false, true], s[1]);
        Clause([v[1], v[2]], [false, false], s[2]);
    } apply { Controlled Z(s[1...], s[0]); }         // the sign
}

operation Flip(v : Qubit[]) : Unit {
    within {
        for q in v { H(q); X(q); }
    } apply { Controlled Z(v[1...], v[0]); }
}

operation Main() : Unit {
    mutable good = 0;
    for _ in 1..200 {
        use v = Qubit[3];
        for q in v { H(q); }
        Box(v);
        Flip(v);
        let r = MResetEachZ(v);
        let (a, b, c) = (r[0] == One, r[1] == One, r[2] == One);
        if (a or b) and (not a or c) and (not b or not c) { set good += 1; }
    }
    Message($"readings that satisfy the three conditions: {good} out of 200");
}
>>> uscita
readings that satisfy the three conditions: 200 out of 200
```

In Q# the pair `within` and `apply` writes the undoing part by itself. The last line checks every reading with the ordinary conditions.

## Common mistakes {#errori}

::: errore Ancilla qubits left dirty
Without the third part each case carries its own service qubits, and cases with different service qubits stop interfering. The flip works on separate groups, and the solution grows much less.
:::

::: errore Omitted verification of the reading
The reading is wrong now and then even with the right number of steps, and almost always if there are no solutions. The ordinary check costs a single question and must always be done.
:::

::: errore Queries counted without the gates
A question contains the whole formula, written twice. With long clauses or arithmetic the box can cost millions of gates, and the gain from the square root must pay for them.
:::

## Exercises {#esercizi}

::: esercizio Circuit of a clause with negations [base]
Write the circuit of the clause $\neg a\vee b\vee\neg c$. In which case does the service qubit switch off?
>>> soluzione
**The false case.** $a=1$, $b=0$, $c=1$.
---
**The circuit.** $X$ on the service qubit, $X$ on $b$, an $X$ with controls $a,b,c$ on the service qubit, $X$ on $b$. Only the affirmed letter is flipped.
:::

::: esercizio Counting the solutions of a formula [base]
How many solutions does $(a\vee b)\wedge(\neg a\vee c)$ have? What probability of success does one step give?
>>> soluzione
**The solutions.** With $a=1$ we need $c=1$, and $b$ is free: $101$, $111$. With $a=0$ we need $b=1$, and $c$ is free: $010$, $011$. Four in all.
---
**One step.** Half of the cases: the angle is $45°$ and the probability stays $\tfrac12$. Drawing lots and checking does just as well.
:::

::: esercizio Effect of an uncleared residue [medio]
Two bits, solution $11$. The box writes on a service qubit whether $x=11$, puts the sign and does **not** undo. After the flip on the two bits, with what probability do we read $11$? What would it be with the undoing?
>>> soluzione
**The state.** $\tfrac12\bigl(\ket{00}+\ket{01}+\ket{10}\bigr)\ket0-\tfrac12\ket{11}\ket1$: two groups that do not mix.
---
**The group with service 0.** Amplitudes $\tfrac12,\tfrac12,\tfrac12,0$, average $\tfrac38$. On $11$ we reach $\tfrac34$.
---
**The group with service 1.** Amplitudes $0,0,0,-\tfrac12$, average $-\tfrac18$. On $11$ we reach $-\tfrac14+\tfrac12=\tfrac14$.
---
**The total.** $\tfrac9{16}+\tfrac1{16}=\tfrac58$. With the undoing, one step on four cases gives certainty.
:::

::: esercizio Mean number of attempts [medio]
The ceiling is already high enough and each attempt succeeds with probability at least $\tfrac14$. After how many failures in a row can one say “there are no solutions” with a risk below one in a thousand?
>>> soluzione
**The calculation.** If a solution existed, $k$ failures would have probability at most $0.75^k$.
---
**The number.** $k>\tfrac{\ln1000}{\ln(4/3)}\approx24.01$: $25$ attempts are needed.
---
**The meaning.** “Yes” is proved with the solution in hand. “No” remains a probable conclusion, made as safe as we like by repeating.
:::

::: esercizio Sum of cosines in progression [avanzato]
Prove that $\sum_{k=0}^{K-1}\cos\bigl((4k+2)\theta\bigr)=\dfrac{\sin(4K\theta)}{2\sin2\theta}$, and derive the formula of the proof.
>>> soluzione
**A product.** $2\sin2\theta\cos\bigl((4k+2)\theta\bigr)=\sin\bigl((4k+4)\theta\bigr)-\sin(4k\theta)$.
---
**The sum.** The terms cancel in a chain: $\sin(4K\theta)-\sin0$ is left. Dividing by $2\sin2\theta$ we have the first formula.
---
**The average.** $\tfrac1K\sum\tfrac12\bigl(1-\cos((4k+2)\theta)\bigr)=\tfrac12-\tfrac1{2K}\cdot\tfrac{\sin(4K\theta)}{2\sin2\theta}$, which is the formula sought. $\square$
:::

## Did you get it? {#domande}

::: domanda Temporary use of the ancilla qubits
At the end of the box the service qubits are all at $0$. Why have we used them?
( ) To remember which cases are solutions. | If they remembered, the cases would stop interfering.
(x) To keep the intermediate results until the sign is put. | After the sign they are erased, and only that is left.
( ) To make the measurement more precise. | Nobody measures them.
:::

::: domanda Repetition after a wrong reading
You have searched with a random number of steps and the reading does not satisfy the conditions. What do you do?
(x) You raise the ceiling and start over. | When the ceiling is high enough, at least one attempt in four succeeds.
( ) You add more steps to the same state. | The reading has destroyed it.
( ) You conclude that there are no solutions. | A failure often happens even if solutions exist.
:::

::: domanda Cost as a function of the number of clauses
You double the number of clauses and leave the letters and the solutions the same. What happens to the cost of the search?
( ) It grows by $\sqrt2$, like everything in quantum search. | The root concerns the cases, and the formula is computed in full.
(x) The gates of each step double, and the number of steps stays the same. | The steps depend on the share of solutions.
( ) The number of steps doubles. | It depends on $\sqrt{N/M}$, which is the same.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A clause is false in one case only: an $X$ with many controls finds it.
- The box has three times: computing, marking, undoing.
- Its cost grows with the length of the formula, whatever the number of cases.
- If $M$ is unknown we draw lots for the number of steps below a growing ceiling, and check every reading.
:::

**Before this lesson**: [Geometric interpretation](unit:algoritmo-di-grover-2); [Reversible computation and service qubits](unit:porte-a-piu-qubit-3).

**After this lesson**: [Optimality and break-even point](unit:algoritmo-di-grover-4).

**Further reading**: M. Boyer, G. Brassard, P. Høyer, A. Tapp, “Tight bounds on quantum searching”, 1998; M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sections 6.1 and 6.4.
