---
unit: universalita-e-compilazione-2
titolo: Decomposition of controlled gates
sottotitolo: Two CNOTs for a controlled gate, six for the Toffoli, and how many gates one needs to have
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Controlled gates from a single type of CNOT
Your machine can make any turn on one qubit and, between two qubits, only the CNOT. One algorithm asks for a controlled $\sqrt X$, another for a controlled turn of $7°$, a third for a gate with two controls. Can you build them all? And if the control is at $0$, how do you guarantee that nothing at all happens?
:::

The turns on one qubit always act, whatever the control. The secret is to choose them so that, without the control, they cancel each other. The CNOT, when it acts, reverses some of them, and the cancellation becomes a sum.

## The idea in words {#idea}

::: idea Forward and back, with a mirror
Take thirty steps forward and thirty back: you are at the start again. Now someone, halfway, turns you round by half a turn before the steps back, and turns you again at the end. Your feet have made the same movements, and you are **sixty** steps ahead. The one who turns you is the control: if it stays still the two pieces cancel, if it intervenes they add.
:::

The half turn is an $X$, commanded by a CNOT. The steps are turns about $y$ or $z$, which an $X$ reverses.

The analogy has two limits.

- Along a road there is a single direction. An arbitrary gate is made of turns about two axes, and the pieces become three.
- The one who turns you knows it. The control can be in a superposition, and then the steps cancel and add together, in two terms of the same state.

## The guided experiment {#esperimento}

In the laboratory a controlled gate is taken apart into three pieces, C, B and A, separated by two CNOTs. One advances a step at a time. The filled dot follows the target, the circle marks where the whole gate would send it.

::: previsione Action with the control at zero
With the control at $0$ the CNOTs are silent. Where is the target at the end?
( ) In the circle, as with the control at $1$.
( ) Halfway.
(x) Exactly at the start.
( ) It depends on the starting state.
>>> esito
The three pieces are chosen so that their product is the identity. The target moves, and then goes back along the same path. It is true for every starting state, and for this reason it holds inside a superposition too.
:::

::: laboratorio officina
{"vista":"pezzi","porta":"RY","acceso":true}
---
Go through the five steps with the control at $1$, then at $0$. With the turn of $60°$ about $y$ the real pieces are two: which of the three does nothing? Then choose $H$, which has an oblique axis, and watch the three pieces work.
:::

The same row of five gates does two different things depending on a bit that none of them reads.

## The formalism {#formalismo}

::: legge Decomposition of a controlled gate
For every one-qubit gate $U$ there are three gates $A$, $B$, $C$ and a phase $\alpha$ with

$$ABC=I\qquad\text{and}\qquad e^{i\alpha}\,A\,X\,B\,X\,C=U.$$

The controlled gate $U$ is obtained with $C$, a CNOT, $B$, a CNOT, $A$ on the target, and $P(\alpha)$ on the control.
:::

::: lettura Two stories in the same circuit
{"w":412,"h":232,"items":[{"t":"line","p":[44,44,380,44],"c":"muted","w":1.8},{"t":"text","p":[30,49],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[44,104,380,104],"c":"muted","w":1.8},{"t":"text","p":[30,109],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[75.0,88,34,32],"c":"body","r":5},{"t":"rect","p":[75.0,88,34,32],"c":"force","r":5,"vuoto":true},{"t":"text","p":[92,110],"s":"C","size":16,"c":"ax","i":true},{"t":"rect","p":[183.0,88,34,32],"c":"body","r":5},{"t":"rect","p":[183.0,88,34,32],"c":"force","r":5,"vuoto":true},{"t":"text","p":[200,110],"s":"B","size":16,"c":"ax","i":true},{"t":"rect","p":[291.0,88,34,32],"c":"body","r":5},{"t":"rect","p":[291.0,88,34,32],"c":"force","r":5,"vuoto":true},{"t":"text","p":[308,110],"s":"A","size":16,"c":"ax","i":true},{"t":"line","p":[146,44,146,115],"c":"accent","w":2.2,"parte":"u"},{"t":"circle","p":[146,44,5],"c":"accent","parte":"u"},{"t":"poly","pts":[[157.0,104.0],[156.8,106.1],[156.2,108.2],[155.1,110.1],[153.8,111.8],[152.1,113.1],[150.2,114.2],[148.1,114.8],[146.0,115.0],[143.9,114.8],[141.8,114.2],[139.9,113.1],[138.2,111.8],[136.9,110.1],[135.8,108.2],[135.2,106.1],[135.0,104.0],[135.2,101.9],[135.8,99.8],[136.9,97.9],[138.2,96.2],[139.9,94.9],[141.8,93.8],[143.9,93.2],[146.0,93.0],[148.1,93.2],[150.2,93.8],[152.1,94.9],[153.8,96.2],[155.1,97.9],[156.2,99.8],[156.8,101.9],[157.0,104.0]],"c":"accent","w":2.2,"parte":"u"},{"t":"line","p":[135,104,157,104],"c":"accent","w":2.2,"parte":"u"},{"t":"line","p":[254,44,254,115],"c":"accent","w":2.2,"parte":"u"},{"t":"circle","p":[254,44,5],"c":"accent","parte":"u"},{"t":"poly","pts":[[265.0,104.0],[264.8,106.1],[264.2,108.2],[263.1,110.1],[261.8,111.8],[260.1,113.1],[258.2,114.2],[256.1,114.8],[254.0,115.0],[251.9,114.8],[249.8,114.2],[247.9,113.1],[246.2,111.8],[244.9,110.1],[243.8,108.2],[243.2,106.1],[243.0,104.0],[243.2,101.9],[243.8,99.8],[244.9,97.9],[246.2,96.2],[247.9,94.9],[249.8,93.8],[251.9,93.2],[254.0,93.0],[256.1,93.2],[258.2,93.8],[260.1,94.9],[261.8,96.2],[263.1,97.9],[264.2,99.8],[264.8,101.9],[265.0,104.0]],"c":"accent","w":2.2,"parte":"u"},{"t":"line","p":[243,104,265,104],"c":"accent","w":2.2,"parte":"u"},{"t":"rect","p":[329.0,28,34,32],"c":"body","r":5},{"t":"rect","p":[329.0,28,34,32],"c":"force2","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[346,50],"s":"P","size":16,"c":"ax","i":true,"parte":"p"},{"t":"text","p":[372,32],"s":"α","size":16,"c":"force2","i":true,"parte":"p"},{"t":"text","p":[20,171],"s":"control at 0","size":14.5,"c":"force","a":"start","parte":"z"},{"t":"rect","p":[133.0,151,34,30],"c":"force","r":6,"vuoto":true,"parte":"z"},{"t":"text","p":[150,172],"s":"C","size":16,"c":"ax","i":true,"parte":"z"},{"t":"rect","p":[197.0,151,34,30],"c":"force","r":6,"vuoto":true,"parte":"z"},{"t":"text","p":[214,172],"s":"B","size":16,"c":"ax","i":true,"parte":"z"},{"t":"rect","p":[261.0,151,34,30],"c":"force","r":6,"vuoto":true,"parte":"z"},{"t":"text","p":[278,172],"s":"A","size":16,"c":"ax","i":true,"parte":"z"},{"t":"arrow","p":[306,166,334,166],"c":"force","w":2.2,"parte":"z"},{"t":"text","p":[344,172],"s":"nothing","size":16,"c":"force","a":"start","parte":"z"},{"t":"text","p":[20,211],"s":"control at 1","size":14.5,"c":"accent","a":"start","parte":"u"},{"t":"rect","p":[133.0,191,34,30],"c":"force","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[150,212],"s":"C","size":16,"c":"ax","i":true,"parte":"u"},{"t":"rect","p":[185.0,191,58,30],"c":"accent","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[214,212],"s":"XBX","size":16,"c":"ax","i":true,"parte":"u"},{"t":"rect","p":[261.0,191,34,30],"c":"force","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[278,212],"s":"A","size":16,"c":"ax","i":true,"parte":"u"},{"t":"arrow","p":[306,206,334,206],"c":"accent","w":2.2,"parte":"u"},{"t":"text","p":[344,212],"s":"U","size":16,"c":"accent","a":"start","parte":"u"}]}
---
$$\parte{z}{A\,B\,C=I}\qquad\qquad\parte{u}{A\,X\,B\,X\,C}=e^{-i\alpha}U$$

[z] control at $0$ : the CNOTs are silent and the three pieces cancel
[u] control at $1$ : every CNOT becomes an $X$, which reverses the turns of $B$
[p] $P(\alpha)$ : the common phase of $U$, which shows under a control, goes on the control wire
:::

The three pieces are read from the [three angles](unit:porte-a-un-qubit-3) of $U=e^{i\alpha}R_z(\varphi)R_y(\theta)R_z(\lambda)$:

$$A=R_z(\varphi)R_y(\tfrac\theta2),\qquad B=R_y(-\tfrac\theta2)R_z(-\tfrac{\varphi+\lambda}2),\qquad C=R_z(\tfrac{\lambda-\varphi}2).$$

**The Toffoli.** For two controls another idea is needed, which uses the [square root of NOT](unit:porte-a-un-qubit-1). Let $V=\sqrt X$. The circuit is: $V$ controlled by $b$; CNOT from $a$ to $b$; $V^\dagger$ controlled by $b$; CNOT from $a$ to $b$; $V$ controlled by $a$. The target receives $V$ if $b=1$, $V^\dagger$ if $a\oplus b=1$, $V$ if $a=1$.

| $a$ | $b$ | Gates on the target | Result |
|---|---|---|---|
| $0$ | $0$ | none | $I$ |
| $0$ | $1$ | $V$, $V^\dagger$ | $I$ |
| $1$ | $0$ | $V^\dagger$, $V$ | $I$ |
| $1$ | $1$ | $V$, $V$ | $X$ |

These are five two-qubit gates. Taking the controlled $V$ apart in turn and cancelling what annihilates, one arrives at **six CNOTs and seven $T$**, and it has been proved that with fewer than six CNOTs it is impossible.

**How many gates are needed in general.** A gate on $n$ qubits has $4^n-1$ parameters. Each CNOT allows at most four more to be added. By counting one finds that, for almost all gates, the CNOTs required are at least $\tfrac14(4^n-3n-1)$.

| $n$ | Parameters | CNOTs, at least |
|---|---|---|
| $2$ | $15$ | $3$ |
| $3$ | $63$ | $14$ |
| $5$ | $1023$ | $252$ |
| $10$ | $1\,048\,575$ | $262\,137$ |
| $20$ | about $1.1\cdot10^{12}$ | about $2.7\cdot10^{11}$ |

With twenty qubits a gate chosen at random is already out of reach. The useful algorithms are the exceptions, with short circuits for reasons that must be discovered one by one.

::: approfondimento Additivity of errors
Replacing many gates with approximate versions raises the fear of an avalanche. The [distance](unit:universalita-e-compilazione-1) gives a guarantee: if every gate $V_k$ is at distance $\varepsilon_k$ from the wanted one $U_k$, the whole circuit is at distance at most $\varepsilon_1+\varepsilon_2+\cdots$. No later gate can enlarge an error, because gates preserve lengths.
:::

## The proofs {#dimostrazione}

**The three pieces work.** $ABC=R_z(\varphi)R_y(\tfrac\theta2)R_y(-\tfrac\theta2)R_z(-\tfrac{\varphi+\lambda}2)R_z(\tfrac{\lambda-\varphi}2)$. The two turns about $y$ cancel, and the angles about $z$ make $\varphi-\tfrac{\varphi+\lambda}2+\tfrac{\lambda-\varphi}2=0$.

$X$ is half a turn about $x$ and reverses both $y$ and $z$: $X\,R_y(\beta)\,X=R_y(-\beta)$ and $X\,R_z(\beta)\,X=R_z(-\beta)$. So $XBX=R_y(\tfrac\theta2)R_z(\tfrac{\varphi+\lambda}2)$, and

$$A\,(XBX)\,C=R_z(\varphi)\,R_y(\theta)\,R_z\bigl(\tfrac{\varphi+\lambda}2+\tfrac{\lambda-\varphi}2\bigr)=R_z(\varphi)R_y(\theta)R_z(\lambda).\quad\square$$

**Errors add up.** With two gates, $U_2U_1-V_2V_1=U_2(U_1-V_1)+(U_2-V_2)V_1$. $U_2$ and $V_1$ preserve lengths, so the length of the result on any state is at most $\varepsilon_1+\varepsilon_2$. For more gates the argument is repeated. $\square$

**The count of CNOTs.** At the beginning every qubit can receive an arbitrary turn: $3n$ parameters. After every CNOT a turn can be added on each of the two wires, that is six parameters. Two of these are wasted: a turn about $z$ on the control and one about $x$ on the target pass through the CNOT, and merge with the previous turns. With $k$ CNOTs the parameters are at most $3n+4k$, and they must be at least $4^n-1$. $\square$

## Worked examples {#esempi}

::: esempio Controlled rotation about $y$
Write controlled $R_y(60°)$ with CNOTs and one-qubit turns.

**The angles.** $\varphi=\lambda=0$, $\theta=60°$, no phase.

**The pieces.** $A=R_y(30°)$, $B=R_y(-30°)$, $C=I$.

**The circuit.** CNOT, $R_y(-30°)$, CNOT, $R_y(30°)$: four gates.

**The check.** At $0$: $-30°+30°=0°$. At $1$ the first turn is reversed: $30°+30°=60°$.
:::

::: esempio Controlled phase gate
Controlled $P(\alpha)$ multiplies by $e^{i\alpha}$ only the configuration $\ket{11}$. Write it with two CNOTs and three gates $P$.

**The idea.** For two bits $x+y-(x\oplus y)=2xy$ holds. So a phase proportional to $xy$ is obtained from phases on $x$, on $y$ and on their difference.

**The circuit.** $P(\tfrac\alpha2)$ on both; CNOT; $P(-\tfrac\alpha2)$ on the target, which is now $x\oplus y$; CNOT.

**The reading.** With $\alpha=90°$ the three gates are $T$, $T$ and $T^\dagger$: a controlled $S$ costs three $T$.
:::

::: esempio Cost of an adder
An adder uses $60$ Toffolis and $100$ CNOTs. How many CNOTs and how many $T$ do they become?

**The CNOTs.** $60\cdot6+100=460$.

**The T.** $60\cdot7=420$.

**The reading.** Almost all the cost comes from the Toffolis. Whoever designs arithmetic circuits counts those, and then checks the rest.
:::

```python The Toffoli with six CNOTs and seven T
from cmath import exp, pi

circuit = """h 0; cx 1 0; tdg 0; cx 2 0; t 0; cx 1 0; tdg 0; cx 2 0;
t 1; t 0; h 0; cx 2 1; t 2; tdg 1; cx 2 1"""
phases = {"t": exp(1j * pi / 4), "tdg": exp(-1j * pi / 4)}

def run(x):
    state = [0j] * 8
    state[x] = 1
    for gate in circuit.split(";"):
        name, *q = gate.split()
        q = [int(v) for v in q]
        if name == "cx":
            state = [state[i ^ (((i >> q[0]) & 1) << q[1])] for i in range(8)]
        elif name == "h":
            b = 1 << q[0]
            state = [(state[i & ~b] + (-1 if i & b else 1) * state[i | b]) / 2 ** 0.5 for i in range(8)]
        else:
            state = [v * (phases[name] if (i >> q[0]) & 1 else 1) for i, v in enumerate(state)]
    return state

names = [p.split()[0] for p in circuit.split(";")]
print("CNOT:", names.count("cx"), " T:", names.count("t") + names.count("tdg"))
for x in range(8):
    state = run(x)
    y = max(range(8), key=lambda i: abs(state[i]))
    print(f"{x:03b} -> {y:03b}   amplitude {state[y].real:.3f}")
>>> uscita
CNOT: 6  T: 7
000 -> 000   amplitude 1.000
001 -> 001   amplitude 1.000
010 -> 010   amplitude 1.000
011 -> 011   amplitude 1.000
100 -> 100   amplitude 1.000
101 -> 101   amplitude 1.000
110 -> 111   amplitude 1.000
111 -> 110   amplitude 1.000
```

The amplitude is $1$ in every line, so the circuit is really the Toffoli, with no hidden signs. Checking the phases is important: there is a circuit with only three CNOTs that gives the same table of bits, with a minus sign on one row.

## Common mistakes {#errori}

::: errore Control applied to the local gates
$A$, $B$ and $C$ always act, and have no need of the control. Whoever controls all three ends up with three controlled gates in place of one.
:::

::: errore Phase omitted on the control
Without $P(\alpha)$ on the control the circuit realises controlled $e^{-i\alpha}U$. The table of bits is the same, the interferences are not. For controlled $H$, which has $\alpha=90°$, an $S$ is missing.
:::

::: errore Short circuits expected for every gate
“Universal” promises a circuit and is silent about its length. For almost all gates on $20$ qubits hundreds of billions of CNOTs would be needed.
:::

## Exercises {#esercizi}

::: esercizio Controlled rotation about $z$ [base]
Write controlled $R_z(80°)$ with two CNOTs and two turns. Check the two values of the control.
>>> soluzione
**The circuit.** $R_z(40°)$, CNOT, $R_z(-40°)$, CNOT.
---
**The check.** With the control at $0$: $40°-40°=0°$. At $1$ the $X$ reverses the second turn: $40°+40°=80°$.
:::

::: esercizio CNOT with negated control [base]
You want a CNOT that acts when the control is at $0$. How do you build it? And a Toffoli that acts when the controls are $a=1$ and $b=0$?
>>> soluzione
**The CNOT.** $X$ on the control, CNOT, $X$ on the control.
---
**The Toffoli.** $X$ on $b$ only, before and after.
:::

::: esercizio Controlled $S$ gate [medio]
Write the circuit of controlled $S$ with two CNOTs and three gates among $T$ and $T^\dagger$, and follow the phase for the four configurations.
>>> soluzione
**The circuit.** $T$ on both; CNOT; $T^\dagger$ on the target; CNOT.
---
**The phases, in units of 45°.** Add $x$, $y$ and $-(x\oplus y)$. For $00$: $0$. For $01$: $0+1-1=0$. For $10$: $1+0-1=0$. For $11$: $1+1-0=2$.
---
**The result.** Only $\ket{11}$ receives $90°$, that is the factor $i$: it is controlled $S$.
:::

::: esercizio Allocation of the error among the gates [medio]
A circuit has $2000$ approximate gates, all with the same distance $\varepsilon$ from the ideal ones. We want no final probability to change by more than $0.01$. Which $\varepsilon$ is sufficient?
>>> soluzione
**The whole circuit.** The total distance is at most $2000\,\varepsilon$, and the probability changes by at most twice that: $4000\,\varepsilon$.
---
**The threshold.** $4000\,\varepsilon\le0.01$ gives $\varepsilon\le2.5\cdot10^{-6}$.
---
**The remark.** This is the worst case, in which all the errors push the same way. Usually things go much better.
:::

::: esercizio $X$ gate with three controls [avanzato]
Build a gate $X$ with three controls $a$, $b$, $c$ in two ways: with one service qubit at $\ket0$ and three Toffolis; and without service qubits, imitating the circuit of the Toffoli. Which gate do you need in the second case?
>>> soluzione
**With the service qubit.** Toffoli from $a,b$ to $s$; Toffoli from $s,c$ to the target; Toffoli from $a,b$ to $s$, which cleans it.
---
**Without.** Take the circuit of the Toffoli again, and let its first control become the pair $a,b$. In a row: $V$ controlled by $c$; Toffoli from $a,b$ to $c$; $V^\dagger$ controlled by $c$; Toffoli from $a,b$ to $c$; $V$ controlled by $a$ **and** $b$, with $V=\sqrt X$.
---
**The new gate.** The last one is a $\sqrt X$ with two controls, and to build it with the same scheme the fourth root of $X$ is needed. With every extra control an angle is halved: with a service qubit the circuit is shorter.
:::

## Did you get it? {#domande}

::: domanda Removal of a CNOT from the decomposition
In the circuit with $A$, $B$ and $C$, what happens if the second CNOT is removed?
( ) Nothing: the first has already reversed $B$. | $B$ is reversed only if the $X$ appears on both sides.
(x) With the control at $1$ an extra $X$ is left, and the gate is wrong. | $XBX$ reverses the turns of $B$; $BX$ alone adds half a turn.
( ) With the control at $0$ the pieces stop cancelling. | At $0$ the CNOTs do not act, and $ABC=I$ stays true.
:::

::: domanda Equivalence on basis states only
A circuit takes every configuration where the Toffoli takes it. Can it be used in its place inside an algorithm?
( ) Yes, always. | The table of bits ignores signs and phases.
(x) Only after checking the phases too. | A sign on one row changes the interferences.
( ) No, never. | If the phases are equal too it is the same gate.
:::

::: domanda Cost of an arbitrary gate on many qubits
Someone proposes to realise a gate chosen at random on $20$ qubits. What is the main obstacle?
( ) With CNOTs and one-qubit turns some gates are unreachable. | The set is universal: the circuit exists.
(x) An immense number of CNOTs would be needed. | At least $2.7\cdot10^{11}$, by counting the parameters.
( ) The errors would multiply each other. | The distances add up; the problem is how many there are.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A controlled gate is built with two CNOTs and three pieces that cancel without the control.
- The common phase of the gate goes on the control wire.
- The Toffoli costs six CNOTs and seven $T$, and fewer than six CNOTs is impossible.
- An arbitrary gate on $n$ qubits asks for about $4^{n-1}$ CNOTs.
- The distances between real and ideal gates at most add up.
:::

**Before this lesson**: [Universal gate sets](unit:universalita-e-compilazione-1); [Decomposition into Euler angles](unit:porte-a-un-qubit-3); [Reversible computation and service qubits](unit:porte-a-piu-qubit-3).

**After this lesson**: [Circuit optimisation and routing](unit:universalita-e-compilazione-3).

**Further reading**: A. Barenco and others, “Elementary gates for quantum computation”, 1995; N. D. Mermin, *Quantum Computer Science*, section 2.6; V. Shende and I. Markov, “On the CNOT-cost of TOFFOLI gates”, 2009.
