---
unit: logica-digitale-1
titolo: Logic gates
sottotitolo: With a few switches controlled by other switches any decision can be built
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Control of a light from two points
A staircase has a switch at the bottom and one at the top. Each of the two must turn the same lamp on and off, whatever the state of the other. Connecting them one after the other the lamp is lit only if both are closed. Connecting them side by side it goes off only if both are open. How is it done?
:::

Every electrician knows the solution. Behind it is a larger question: which decisions can be entrusted to a tangle of wires? The answer is "all those that can be written in a table", and on this answer every computer rests.

## The idea in words {#idea}

::: idea A wire is a statement, true or false
A live wire means "true", a wire at zero means "false". A switch lets through or stops. Two switches in a row let through if the first **and** the second are closed. Two side by side, if the first **or** the second is closed. The words of logic become ways of arranging wires.
:::

The step that turns an electrical installation into a computer is a single one: the switch is controlled by another wire, instead of a hand. So the output of one circuit can operate the switches of the next, and decisions are chained. Today's controlled switch is called a **transistor**, and a processor contains billions of them.

The analogy with statements has two limits.

- A statement is true at once. A wire takes a time, tiny, to change state, and when many gates are in a row the delay is felt.
- True and false are two and no more. The voltage can be halfway, and a good circuit is made so as to move quickly away from the middle positions.

## The guided experiment {#esperimento}

::: previsione Exclusive disjunction
Call $a$ and $b$ the positions of the two staircase switches, $0$ down and $1$ up. Moving either one the lamp must change. With both down it is off. When is it on?
( ) When at least one is up.
(x) When they are in different positions.
( ) When both are up.
( ) When they are in equal positions.
>>> esito
From $00$, off, moving one leads to $01$ or $10$: on. From there moving the other leads to $11$: off again. The lamp follows the statement "$a$ and $b$ are different", which designers call **exclusive or**. It differs from the ordinary "or" precisely in the case $11$.
:::

::: laboratorio porte
{"vista":"rete","scelte":[{"nome":"the light on the stairs","rete":"nand","valori":[0,0]},{"nome":"one of the two gets through","rete":"scelta","valori":[0,1,0]},{"nome":"one lamp out of four","rete":"decodificatore","valori":[1,0]}]}
---
Touch the inputs and follow the wires that are on. In the first circuit the four gates are all the same: find out what each does. In the second, what does $s$ decide? In the third, how many outputs are on each time, and which one?
:::

In the first circuit every gate does the same thing: it goes off only if its two inputs are both on. Four copies of that single piece make the light on the stairs. The second is a railway switch, the third translates a number into a choice: two pieces that we shall meet in every processor.

## The formalism {#formalismo}

::: definizione Logic gate
A **gate** is a circuit with one or more inputs and one output, all with value $0$ or $1$, in which the output depends only on the present inputs. A **combinational network** connects outputs of gates to inputs of other gates, without loops.
:::

| $a$ | $b$ | $a\land b$ | $a\lor b$ | $a\oplus b$ | $\overline{a\land b}$ | $\overline{a\lor b}$ |
|---|---|---|---|---|---|---|
| $0$ | $0$ | $0$ | $0$ | $0$ | $1$ | $1$ |
| $0$ | $1$ | $0$ | $1$ | $1$ | $1$ | $0$ |
| $1$ | $0$ | $0$ | $1$ | $1$ | $1$ | $0$ |
| $1$ | $1$ | $1$ | $1$ | $0$ | $0$ | $0$ |

In electronics the columns are called AND, OR, XOR, NAND and NOR. The bar over a formula is the negation: $\bar a=1-a$.

::: lettura Two ways of arranging two switches
{"w":420,"h":212,"items":[{"t":"text","p":[20,24],"s":"in a row: \"and\"","c":"force","size":15,"a":"start","parte":"e"},{"t":"line","p":[24,62,80,62],"c":"force","w":2,"parte":"e"},{"t":"circle","p":[88,62,3.5],"c":"force","parte":"e"},{"t":"circle","p":[116,62,3.5],"c":"force","parte":"e"},{"t":"line","p":[88,62,116,62],"c":"force","w":3,"parte":"e"},{"t":"line","p":[80,62,88,62],"c":"force","w":2,"parte":"e"},{"t":"line","p":[116,62,124,62],"c":"force","w":2,"parte":"e"},{"t":"text","p":[102,40],"s":"a","c":"force","size":16,"parte":"e"},{"t":"line","p":[124,62,180,62],"c":"force","w":2,"parte":"e"},{"t":"circle","p":[188,62,3.5],"c":"force","parte":"e"},{"t":"circle","p":[216,62,3.5],"c":"force","parte":"e"},{"t":"line","p":[188,62,213,46],"c":"force","w":3,"parte":"e"},{"t":"line","p":[180,62,188,62],"c":"force","w":2,"parte":"e"},{"t":"line","p":[216,62,224,62],"c":"force","w":2,"parte":"e"},{"t":"text","p":[202,40],"s":"b","c":"force","size":16,"parte":"e"},{"t":"line","p":[224,62,317,62],"c":"force","w":2,"parte":"e"},{"t":"circle","p":[330,62,13],"c":"body","parte":"e"},{"t":"poly","pts":[[343.0,62.0],[343.0,60.9],[342.8,59.7],[342.6,58.6],[342.2,57.6],[341.8,56.5],[341.3,55.5],[340.6,54.5],[340.0,53.6],[339.2,52.8],[338.4,52.0],[337.5,51.4],[336.5,50.7],[335.5,50.2],[334.4,49.8],[333.4,49.4],[332.3,49.2],[331.1,49.0],[330.0,49.0],[328.9,49.0],[327.7,49.2],[326.6,49.4],[325.6,49.8],[324.5,50.2],[323.5,50.7],[322.5,51.4],[321.6,52.0],[320.8,52.8],[320.0,53.6],[319.4,54.5],[318.7,55.5],[318.2,56.5],[317.8,57.6],[317.4,58.6],[317.2,59.7],[317.0,60.9],[317.0,62.0],[317.0,63.1],[317.2,64.3],[317.4,65.4],[317.8,66.4],[318.2,67.5],[318.7,68.5],[319.4,69.5],[320.0,70.4],[320.8,71.2],[321.6,72.0],[322.5,72.6],[323.5,73.3],[324.5,73.8],[325.6,74.2],[326.6,74.6],[327.7,74.8],[328.9,75.0],[330.0,75.0],[331.1,75.0],[332.3,74.8],[333.4,74.6],[334.4,74.2],[335.5,73.8],[336.5,73.3],[337.5,72.6],[338.4,72.0],[339.2,71.2],[340.0,70.4],[340.6,69.5],[341.3,68.5],[341.8,67.5],[342.2,66.4],[342.6,65.4],[342.8,64.3],[343.0,63.1],[343.0,62.0]],"close":true,"c":"force","w":2,"parte":"e"},{"t":"line","p":[320.9,52.9,339.1,71.1],"c":"force","w":1.8,"parte":"e"},{"t":"line","p":[320.9,71.1,339.1,52.9],"c":"force","w":1.8,"parte":"e"},{"t":"text","p":[382,68],"s":"a ∧ b","c":"force","size":17,"parte":"e"},{"t":"text","p":[20,116],"s":"side by side: \"or\"","c":"force2","size":15,"a":"start","parte":"o"},{"t":"line","p":[24,170,90,170],"c":"force2","w":2,"parte":"o"},{"t":"poly","pts":[[90,170],[90,144],[130,144]],"c":"force2","w":2,"parte":"o"},{"t":"circle","p":[138,144,3.5],"c":"force2","parte":"o"},{"t":"circle","p":[166,144,3.5],"c":"force2","parte":"o"},{"t":"line","p":[138,144,166,144],"c":"force2","w":3,"parte":"o"},{"t":"line","p":[130,144,138,144],"c":"force2","w":2,"parte":"o"},{"t":"line","p":[166,144,174,144],"c":"force2","w":2,"parte":"o"},{"t":"text","p":[152,122],"s":"a","c":"force2","size":16,"parte":"o"},{"t":"poly","pts":[[174,144],[230,144],[230,170]],"c":"force2","w":2,"parte":"o"},{"t":"poly","pts":[[90,170],[90,196],[130,196]],"c":"force2","w":2,"parte":"o"},{"t":"circle","p":[138,196,3.5],"c":"force2","parte":"o"},{"t":"circle","p":[166,196,3.5],"c":"force2","parte":"o"},{"t":"line","p":[138,196,163,180],"c":"force2","w":3,"parte":"o"},{"t":"line","p":[130,196,138,196],"c":"force2","w":2,"parte":"o"},{"t":"line","p":[166,196,174,196],"c":"force2","w":2,"parte":"o"},{"t":"text","p":[152,174],"s":"b","c":"force2","size":16,"parte":"o"},{"t":"poly","pts":[[174,196],[230,196],[230,170]],"c":"force2","w":2,"parte":"o"},{"t":"line","p":[230,170,317,170],"c":"force2","w":2,"parte":"o"},{"t":"circle","p":[330,170,13],"c":"force2","parte":"o"},{"t":"poly","pts":[[343.0,170.0],[343.0,168.9],[342.8,167.7],[342.6,166.6],[342.2,165.6],[341.8,164.5],[341.3,163.5],[340.6,162.5],[340.0,161.6],[339.2,160.8],[338.4,160.0],[337.5,159.4],[336.5,158.7],[335.5,158.2],[334.4,157.8],[333.4,157.4],[332.3,157.2],[331.1,157.0],[330.0,157.0],[328.9,157.0],[327.7,157.2],[326.6,157.4],[325.6,157.8],[324.5,158.2],[323.5,158.7],[322.5,159.4],[321.6,160.0],[320.8,160.8],[320.0,161.6],[319.4,162.5],[318.7,163.5],[318.2,164.5],[317.8,165.6],[317.4,166.6],[317.2,167.7],[317.0,168.9],[317.0,170.0],[317.0,171.1],[317.2,172.3],[317.4,173.4],[317.8,174.4],[318.2,175.5],[318.7,176.5],[319.4,177.5],[320.0,178.4],[320.8,179.2],[321.6,180.0],[322.5,180.6],[323.5,181.3],[324.5,181.8],[325.6,182.2],[326.6,182.6],[327.7,182.8],[328.9,183.0],[330.0,183.0],[331.1,183.0],[332.3,182.8],[333.4,182.6],[334.4,182.2],[335.5,181.8],[336.5,181.3],[337.5,180.6],[338.4,180.0],[339.2,179.2],[340.0,178.4],[340.6,177.5],[341.3,176.5],[341.8,175.5],[342.2,174.4],[342.6,173.4],[342.8,172.3],[343.0,171.1],[343.0,170.0]],"close":true,"c":"force2","w":2,"parte":"o"},{"t":"line","p":[320.9,160.9,339.1,179.1],"c":"body","w":1.8,"parte":"o"},{"t":"line","p":[320.9,179.1,339.1,160.9],"c":"body","w":1.8,"parte":"o"},{"t":"text","p":[382,176],"s":"a ∨ b","c":"force2","size":17,"parte":"o"}]}
---
$$\parte{e}{a\land b}\qquad\qquad\parte{o}{a\lor b}\qquad\qquad a=1,\;b=0$$

[e] $a\land b$ : in a row: one open switch is enough to stop the current
[o] $a\lor b$ : side by side: one closed switch is enough for the current to pass
:::

::: legge Universality of the NAND gate
With the NAND gate alone all the others are obtained:

$$\bar a=\overline{a\land a}\qquad a\land b=\overline{\overline{a\land b}}\qquad a\lor b=\overline{\bar a\land\bar b}$$
:::

The third equality is De Morgan's law, already met in [Connectives and quantifiers](unit:logica-2). Said with wires: negating the inputs turns two switches in a row into two side by side.

**Inside the gate.** Modern circuits use two types of transistor: one conducts when its control is on, the other when it is off. A NAND has four. Two of the first type, **in a row**, take the output to zero when $a$ and $b$ are on. Two of the second type, **side by side**, take it to the supply voltage when at least one is off. In every situation only one half conducts, so at rest the current is almost zero: energy is spent mainly when something changes.

Three small networks come back everywhere.

- The **selector**, or multiplexer: $y=(\bar s\land a)\lor(s\land b)$. Signal $s$ decides which of the two inputs gets through.
- The **decoder**: $n$ inputs, $2^n$ outputs, and only one lights up, the one with the number spelled by the inputs.
- The equality **comparator**: a negated $\oplus$ for every pair of bits, and an "and" that gathers them.

::: approfondimento Claude Shannon and relay circuits
In 1937 telephone exchanges were rooms full of relays, switches moved by a magnet, and were designed by intuition. Claude Shannon was twenty-one and worked at the Massachusetts Institute of Technology. In his thesis he showed that every relay circuit corresponds to a formula of the algebra that George Boole had published in the previous century to study reasoning. Simplifying the formula means saving relays, and two circuits do the same thing if their formulas are equivalent. Towards the end of the thesis is the drawing of a circuit that adds two numbers in base two. Eleven years later the same Shannon was to found information theory.
:::

## The proofs {#dimostrazione}

**The light on the stairs with four NANDs.** Let $m=\overline{a\land b}$, then $p=\overline{a\land m}$, $q=\overline{m\land b}$ and $y=\overline{p\land q}$. By De Morgan $y=\bar p\lor\bar q=(a\land m)\lor(m\land b)=m\land(a\lor b)$. It is true when at least one input is on, $a\lor b$, and it is false that both are, $m$. It is precisely $a\oplus b$. $\square$

**Everything with a single gate.** Every table can be written with $\land$, $\lor$ and negation: an "and" for every row that is on, and an "or" that joins them. The three equalities of the law replace each of these with NANDs. Hence every combinational network can be built with copies of a single piece. $\square$

**Why "and" and "or" are not enough.** Turning on one more input, the output of a network made only of $\land$ and $\lor$ may turn on and never off: it holds for each gate, and hence for their composition. Negation turns off when the input turns on, and remains out of reach. $\square$

## Worked examples {#esempi}

::: esempio Formula of an alarm
A siren must sound if the emergency button $p$ is pressed, or if the system is armed, $i$, and the door $d$ or the window $f$ opens. Write the formula and count the two-input gates.

**The formula.** $y=p\lor\big(i\land(d\lor f)\big)$.

**The gates.** Two "or" and one "and": three. Distributing we would get $p\lor(i\land d)\lor(i\land f)$, equivalent, with four gates. Gathering a common factor saves material.

**A test.** $p=0$, $i=1$, $d=0$, $f=1$: it sounds. With $i=0$ it is silent, unless $p$ is pressed.
:::

::: esempio Realisation of OR and XOR with NAND
How many NANDs are needed for $a\lor b$? And for $a\oplus b$ applying the replacements mechanically?

**The "or".** $\bar a$ and $\bar b$ need one each, and a third joins them: three.

**The exclusive or.** From $(a\land\bar b)\lor(\bar a\land b)$ we count two negations, two "and" of two NANDs and one "or" of three: nine. Two negations in a row cancel, and we go down to five. The solution with four needs one more idea, the wire $m$ used twice.
:::

The program searches, for every possible decision on two inputs, for the minimum number of NANDs: it tries all the circuits with one gate, then with two, and so on.

```python How many NANDs for every function
names = {0b1100: "not a", 0b0001: "a and b", 0b0111: "a or b", 0b0110: "a different from b",
        0b1001: "a equal to b", 0b1000: "neither a nor b", 0b1110: "nand"}
a, b = 0b0011, 0b0101
cost = {a: 0, b: 0}
circuits = {frozenset([a, b])}
gates = 0
while len(cost) < 16:
    gates += 1
    new = set()
    for wires in circuits:
        for x in wires:
            for y in wires:
                z = 0b1111 & ~(x & y)
                new.add(wires | {z})
                cost.setdefault(z, gates)
    circuits = new
for f, name in names.items():
    print(format(f, "04b"), cost[f], name)
print("functions:", len(cost), "maximum:", max(cost.values()))
>>> uscita
1100 1 not a
0001 2 a and b
0111 3 a or b
0110 4 a different from b
1001 5 a equal to b
1000 4 neither a nor b
1110 1 nand
functions: 16 maximum: 5
```

Every function is a column of four digits, one per row of the table. The possible decisions on two inputs are sixteen, and the most expensive is "equal", with five gates. The search confirms that for the light on the stairs four is the minimum.

## Common mistakes {#errori}

::: errore Inclusive and exclusive disjunction
In everyday language "coffee or tea" usually excludes both. The OR gate is on also with both inputs on. When the text wants the exclusion $\oplus$ is needed, and it pays to ask whoever writes the request.
:::

::: errore Negation distributed over a conjunction
$\overline{a\land b}$ and $\bar a\land\bar b$ are different: with $a=1$, $b=0$ the first is $1$ and the second $0$. When the bar is divided, the sign beneath it changes: $\overline{a\land b}=\bar a\lor\bar b$.
:::

::: errore Unconnected input
A disconnected input is undecided: it takes any voltage whatever, and the circuit works one day and fails the next. Two outputs connected to the same wire are the opposite trouble, because when they say different things they create a short circuit. Every wire has exactly one gate that drives it.
:::

## Exercises {#esercizi}

::: esercizio Analysis of a gate network [base]
Calculate $y=\overline{(a\lor b)}\lor(a\land b)$ for the four cases. How is it described in words?
>>> soluzione
**The cases.** $00$: $1\lor0=1$. $\;01$: $0\lor0=0$. $\;10$: $0$. $\;11$: $0\lor1=1$.
---
**In words.** It is on when $a$ and $b$ are equal: the negation of $a\oplus b$.
:::

::: esercizio Operating interlock of an oven [base]
A microwave oven heats if the timer is running, $t$, and the door is closed, $c$. The inner lamp is on when it heats or when the door is open. Write the two formulas and simplify the second.
>>> soluzione
**The formulas.** $r=t\land c$ and $\ell=(t\land c)\lor\bar c$.
---
**The simplification.** If $c=0$ it is $1$, if $c=1$ it is $t$: hence $\ell=t\lor\bar c$. One gate less, same table.
:::

::: esercizio Four-input multiplexer [medio]
With two-input selectors, $y=(\bar s\land a)\lor(s\land b)$, build a selector among four inputs $x_0,x_1,x_2,x_3$ controlled by two bits $s_1s_0$. How many are needed? And among $2^n$ inputs?
>>> soluzione
**The tournament.** Two selectors controlled by $s_0$: one between $x_0$ and $x_1$, one between $x_2$ and $x_3$. A third, controlled by $s_1$, chooses between the two outputs.
---
**How many.** Every selector eliminates one competitor: $3$ are needed, and in general $2^n-1$, arranged on $n$ levels.
:::

::: esercizio Control of a light from three points [medio]
A house has three floors and one switch per floor; each must change the state of the lamp. Find the formula. When is the lamp on with $n$ switches?
>>> soluzione
**The formula.** $y=a\oplus b\oplus c$. Changing one input of an $\oplus$ always changes its output, and the change is passed on to the end.
---
**With $n$.** Starting from all down and lamp off, every switch raised makes it change: it is on when those up are **odd** in number. The same circuit checks whether a byte arrived with an error: it is the parity bit.
:::

::: esercizio Universality of the NOR gate [avanzato]
Prove that the NOR gate, $\overline{a\lor b}$, is enough on its own to build every network. Then prove that $\oplus$ alone, even with the constants $0$ and $1$ available, is insufficient.
>>> soluzione
**NOR.** $\bar a=\overline{a\lor a}$, $\;a\lor b=\overline{\overline{a\lor b}}$, $\;a\land b=\overline{\bar a\lor\bar b}$. With negation, "and", "or" every table can be written.
---
**Exclusive or.** Composing $\oplus$ and constants we always get an $\oplus$ of some inputs, plus possibly $1$: adding another keeps the form.
---
**What is missing.** On two inputs these functions are on in $0$, $2$ or $4$ rows out of four. "And" is on in one row only, hence it is out of reach. $\square$
:::

## Did you get it? {#domande}

::: domanda Two-hand control
A press moves only if the worker presses two buttons far apart, one per hand. Which gate joins them?
(x) AND | Both the first and the second must be pressed.
( ) OR | With one button only the press would start, and the other hand would be in danger.
( ) XOR | It would start precisely when only one is pressed.
:::

::: domanda XOR with a constant input
In an XOR gate one input is always connected to $1$. What does the gate do to the other?
( ) The output stays on. | It would be the behaviour of an OR.
( ) It leaves it as it is. | It happens with the fixed input at $0$.
(x) It negates it. | $a\oplus1$ is $1$ when $a=0$ and $0$ when $a=1$.
:::

::: domanda Meaning of universal gate
What does it mean that NAND is universal?
(x) That with enough copies every truth table is obtained. | Negation, "and" and "or" are born from it.
( ) That a single NAND realises every function. | A single one realises one; the others need more copies.
( ) That every circuit made of NANDs is the smallest possible. | With other gates fewer are often needed.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In a row is "and", side by side is "or"; a transistor is a switch controlled by a wire.
- The output of a combinational network depends only on the present inputs.
- NAND is enough to build everything; $\land$ and $\lor$ without negation are not.
- Selector and decoder are the two pieces with which a processor routes data.
:::

**Before this lesson**: [Connectives and quantifiers](unit:logica-2), [Binary notation](unit:rappresentazione-dellinformazione-1).

**After this lesson**: [Truth tables and circuit synthesis](unit:logica-digitale-2).

**Further reading**: N. Nisan and S. Schocken, *The Elements of Computing Systems*, chapter 1; C. Shannon, *A Symbolic Analysis of Relay and Switching Circuits*, 1938.
