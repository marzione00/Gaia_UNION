---
unit: porte-a-piu-qubit-1
titolo: The CNOT gate
sottotitolo: Configurations that swap places, circuits that can be undone
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Exchange of two bits without extra memory
Two boxes contain one bit each. You want to swap the contents, and you have no third box where one of them could be put down. The only move allowed is this: if one box contains $1$, change the bit in the other. Can you do it? In how many moves?
:::

The move has a name, **CNOT**, and on a quantum computer it is the gate that makes two qubits talk. Without it every qubit would remain alone, and a machine with a thousand qubits would be worth a thousand machines with one. Knowing well the few things that the CNOT can do to bits is the quickest way to understand those, stranger, that it does to states.

## The idea in words {#idea}

::: idea The light on the stairs
A lamp on the stairs has two switches, one at the bottom and one at the top. Pressing either of them changes the light: if it was on it goes off, if it was off it goes on. The lamp says whether the two switches are **in different positions**. The CNOT makes the same calculation. The **target** changes when the **control** is at $1$, and in the end it contains the difference between the two starting bits.
:::

The control stays as it was. This is why the move can be undone: whoever knows the control and the difference finds the target again. And it is undone by repeating it, like pressing the same switch twice.

The analogy has two limits.

- A relay, to decide, reads the control. The CNOT acts without anyone learning what the control was, and this is what allows it to work on a superposition.
- The control “stays as it was” only if it was $0$ or $1$. With other states the roles become more complicated, and sometimes reversed: this is told in the [next lesson](unit:porte-a-piu-qubit-2).

## The guided experiment {#esperimento}

In the laboratory each row is a configuration of the two bits, written with qubit $1$ on the left and qubit $0$ on the right. Every gate moves some configurations. “CNOT 1 0” means: control $1$, target $0$.

::: previsione Number of CNOTs in a swap
The swap must take $01$ to $10$ and vice versa, and leave $00$ and $11$ where they are. With CNOTs only, how many are needed at least?
( ) One, with the right control.
( ) Two, one in each direction.
(x) Three.
( ) It is impossible without a third bit.
>>> esito
Three, with alternating controls. The first writes the difference in the right-hand box. The second uses the difference to turn the left-hand box into what was on the right. The third removes the difference and leaves the value that was on the left.
:::

::: laboratorio registro
{"vista":"tabellone","qubit":2,"porte":"","meta":"SWAP 1 0","scelta":1,"scelte":[{"nome":"the swap","qubit":2,"meta":"SWAP 1 0","mosse":["X 1","X 0","CNOT 1 0","CNOT 0 1"],"scelta":1},{"nome":"one more, going round","qubit":2,"meta":"CNOT 0 1; X 0","mosse":["X 1","X 0","CNOT 1 0","CNOT 0 1"],"scelta":0},{"nome":"the sum of three bits in qubit 0","qubit":3,"meta":"CNOT 2 0; CNOT 1 0","mosse":["X 2","X 1","X 0","CNOT 2 1","CNOT 2 0","CNOT 1 0"],"scelta":5}]}
---
Build the swap. Then choose “one more, going round”: every number must go to the next, and $11$ must return to $00$. How many gates do you need? Touch a row to follow its thread.
:::

No thread is lost and none splits. A circuit made of these gates shuffles the configurations like a deck of cards, and every shuffle can be done in reverse.

## The formalism {#formalismo}

::: definizione CNOT gate
The gate $\mathrm{CNOT}_{ij}$, with control $i$ and target $j$, acts on configurations like this: bit $i$ stays $x$, bit $j$ goes from $y$ to $y\oplus x$, where $\oplus$ is addition without carry ($1\oplus1=0$). On the other states it acts by linearity.
:::

Qubits are counted from the right, starting from zero: in $\ket{10}$ qubit $1$ is $1$ and qubit $0$ is $0$. With the configurations in the order $00,01,10,11$ the gate $\mathrm{CNOT}_{10}$ swaps the last two.

$$\mathrm{CNOT}_{10}=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}$$

::: lettura Three differences in a row
{"w":430,"h":204,"items":[{"t":"line","p":[44,58,412,58],"c":"muted","w":1.8},{"t":"text","p":[30,63],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[44,128,412,128],"c":"muted","w":1.8},{"t":"text","p":[30,133],"s":"0","size":14.5,"c":"muted"},{"t":"line","p":[110,58,110,139],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[110,58,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[121.0,128.0],[120.8,130.1],[120.2,132.2],[119.1,134.1],[117.8,135.8],[116.1,137.1],[114.2,138.2],[112.1,138.8],[110.0,139.0],[107.9,138.8],[105.8,138.2],[103.9,137.1],[102.2,135.8],[100.9,134.1],[99.8,132.2],[99.2,130.1],[99.0,128.0],[99.2,125.9],[99.8,123.8],[100.9,121.9],[102.2,120.2],[103.9,118.9],[105.8,117.8],[107.9,117.2],[110.0,117.0],[112.1,117.2],[114.2,117.8],[116.1,118.9],[117.8,120.2],[119.1,121.9],[120.2,123.8],[120.8,125.9],[121.0,128.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[99,128,121,128],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[220,128,220,47],"c":"accent","w":2.2,"parte":"b"},{"t":"circle","p":[220,128,5],"c":"accent","parte":"b"},{"t":"poly","pts":[[231.0,58.0],[230.8,60.1],[230.2,62.2],[229.1,64.1],[227.8,65.8],[226.1,67.1],[224.2,68.2],[222.1,68.8],[220.0,69.0],[217.9,68.8],[215.8,68.2],[213.9,67.1],[212.2,65.8],[210.9,64.1],[209.8,62.2],[209.2,60.1],[209.0,58.0],[209.2,55.9],[209.8,53.8],[210.9,51.9],[212.2,50.2],[213.9,48.9],[215.8,47.8],[217.9,47.2],[220.0,47.0],[222.1,47.2],[224.2,47.8],[226.1,48.9],[227.8,50.2],[229.1,51.9],[230.2,53.8],[230.8,55.9],[231.0,58.0]],"c":"accent","w":2.2,"parte":"b"},{"t":"line","p":[209,58,231,58],"c":"accent","w":2.2,"parte":"b"},{"t":"line","p":[330,58,330,139],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[330,58,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[341.0,128.0],[340.8,130.1],[340.2,132.2],[339.1,134.1],[337.8,135.8],[336.1,137.1],[334.2,138.2],[332.1,138.8],[330.0,139.0],[327.9,138.8],[325.8,138.2],[323.9,137.1],[322.2,135.8],[320.9,134.1],[319.8,132.2],[319.2,130.1],[319.0,128.0],[319.2,125.9],[319.8,123.8],[320.9,121.9],[322.2,120.2],[323.9,118.9],[325.8,117.8],[327.9,117.2],[330.0,117.0],[332.1,117.2],[334.2,117.8],[336.1,118.9],[337.8,120.2],[339.1,121.9],[340.2,123.8],[340.8,125.9],[341.0,128.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[319,128,341,128],"c":"accent","w":2.2,"parte":"c"},{"t":"text","p":[68,46],"s":"x","size":18,"c":"force","i":true,"parte":"a"},{"t":"text","p":[68,154],"s":"y","size":18,"c":"accent","i":true,"parte":"a"},{"t":"text","p":[165,46],"s":"x","size":18,"c":"force","i":true,"parte":"a"},{"t":"text","p":[165,154],"s":"x⊕y","size":18,"c":"force2","i":true,"parte":"d"},{"t":"text","p":[275,46],"s":"y","size":18,"c":"accent","i":true,"parte":"b"},{"t":"text","p":[275,154],"s":"x⊕y","size":18,"c":"force2","i":true,"parte":"d"},{"t":"text","p":[385,46],"s":"y","size":18,"c":"accent","i":true,"parte":"b"},{"t":"text","p":[385,154],"s":"x","size":18,"c":"force","i":true,"parte":"c"},{"t":"text","p":[68,190],"s":"before","size":14,"c":"muted"},{"t":"text","p":[385,190],"s":"swapped","size":14,"c":"muted"}]}
---
$$\parte{a}{\ket{x}\ket{y}}\to\ket x\,\parte{d}{\ket{x\oplus y}}\to\parte{b}{\ket y}\,\ket{x\oplus y}\to\parte{c}{\ket y\ket x}$$

[a] $\ket x\ket y$ : the start, with $x$ in qubit $1$ and $y$ in qubit $0$
[d] $x\oplus y$ : the first CNOT writes the difference below
[b] $y$ : what is left above is $x\oplus(x\oplus y)=y$
[c] $\ket y\ket x$ : what is left below is $(x\oplus y)\oplus y=x$, and the swap is done
:::

**How many tables there are.** A reversible circuit on $n$ bits is a reordering of the $2^n$ configurations. The reorderings are $(2^n)!$. With $X$ and CNOT a part of them is reached.

| Bits | All reorderings | With X and CNOT |
|---|---|---|
| $1$ | $2$ | $2$ |
| $2$ | $24$ | $24$ |
| $3$ | $40\,320$ | $1344$ |

With two bits everything is reached. With three bits something is missing: for example the gate that changes the target only if **both** controls are at $1$. It is called **Toffoli**, and it is met [two lessons](unit:porte-a-piu-qubit-3) from now.

**On a superposition.** The control is in $\alpha\ket0+\beta\ket1$, the target in $\ket0$. The gate acts on each term:

$$\mathrm{CNOT}_{10}\,(\alpha\ket0+\beta\ket1)\ket0=\alpha\ket{00}+\beta\ket{11}.$$

The target changed in one term and stayed still in the other. The result, if $\alpha$ and $\beta$ are both nonzero, is an [entangled](unit:sistemi-composti-ed-entanglement-2) state. The gate has “decided” in two ways together, and the decision has remained written in the bond between the two qubits.

::: approfondimento Difference between a CNOT and a branching wire
In an electrical circuit a wire splits into two, and the bit is copied for free. In a quantum circuit wires do not split, because splitting would mean copying. A CNOT with the target at $0$ takes its place: it copies $\ket0$ and $\ket1$, and entangles everything else, as explained in the lesson on [copies and banknotes](unit:misura-e-regola-di-born-4).
:::

## The proofs {#dimostrazione}

**Two CNOTs do not make the swap.** Two CNOTs with the same control cancel. What remains is two CNOTs with alternating controls, for example $\mathrm{CNOT}_{10}$ and then $\mathrm{CNOT}_{01}$: they take $(x,y)$ to $(x,x\oplus y)$ and then to $(y,x\oplus y)$. With $x=1$, $y=0$ we find $(0,1)$, which is right. With $x=1$, $y=1$ we find $(1,0)$, and the swap should leave $(1,1)$. The other order errs in the same way, and a single CNOT always leaves the control still. $\square$

**What stays out with X and CNOT.** Every CNOT replaces a bit by the sum of two bits. Every $X$ adds $1$. After any row of these gates, each output bit is the sum without carry of some input bits, plus possibly $1$. A sum that really depends on the inputs is $1$ in half the cases. The product of two bits is $1$ in one case out of four, so it has another form. The Toffoli writes a product, and stays out. $\square$

## Worked examples {#esempi}

::: esempio Modulo-four counter
Find a circuit that takes $00\to01\to10\to11\to00$, that is, one that adds $1$ to a two-bit number.

**The left bit.** It must change when the right one is at $1$, because then there is a carry: $\mathrm{CNOT}_{01}$.

**The right bit.** It always changes: $X$ on qubit $0$.

**The order.** First the CNOT, because the carry depends on the starting value. With the reverse order one would get the countdown.
:::

::: esempio Parity of three bits
Write in qubit $0$ the sum without carry of the three bits $x_2$, $x_1$, $x_0$, without changing the other two.

**The circuit.** $\mathrm{CNOT}_{20}$ and $\mathrm{CNOT}_{10}$, in either order: qubit $0$ becomes $x_0\oplus x_2\oplus x_1$.

**The test.** For $101$ the first CNOT leads to $100$, the second leaves it as it is. The sum $1\oplus0\oplus1$ is $0$, and qubit $0$ is $0$.

**The reading.** This sum is called **parity**: it says whether the $1$s are odd in number. A single bit sums up a property of all of them, without revealing any: it is the basic tool to [detect errors](unit:gruppi-anelli-e-campi-finiti-4).
:::

::: esempio Preparation of a GHZ state
Three qubits start from $\ket{000}$. We apply $H$ to qubit $2$, then $\mathrm{CNOT}_{21}$ and $\mathrm{CNOT}_{10}$. Which state do we get?

**After H.** $\tfrac1{\sqrt2}(\ket{000}+\ket{100})$.

**After the two CNOTs.** $\ket{000}$ stays still. $\ket{100}$ becomes $\ket{110}$ and then $\ket{111}$. In all $\tfrac1{\sqrt2}(\ket{000}+\ket{111})$.

**The reading.** A single gate created the superposition, and two CNOTs extended it. With $n$ more qubits, $n$ more CNOTs are enough.
:::

```python How many tables are reached
from math import factorial

def moves(n):
    out = [[x ^ (1 << q) for x in range(2 ** n)] for q in range(n)]                # X
    for c in range(n):
        for b in range(n):
            if b != c:                                                       # CNOT
                out.append([x ^ (((x >> c) & 1) << b) for x in range(2 ** n)])
    return out

for n in (1, 2, 3):
    start = tuple(range(2 ** n))
    seen, new = {start}, [start]
    while new:
        others = []
        for table in new:
            for m in moves(n):
                t = tuple(m[x] for x in table)
                if t not in seen:
                    seen.add(t)
                    others.append(t)
        new = others
    print(n, len(seen), factorial(2 ** n))
>>> uscita
1 2 2
2 24 24
3 1344 40320
```

Each line gives the number of bits, the tables reached and all the possible ones. The program starts from the table that changes nothing and tries every gate on every new table, until no others appear.

## Common mistakes {#errori}

::: errore CNOT understood as reading the control
If it read it, the control would go from $\alpha\ket0+\beta\ket1$ to one of the two values, and the result would be $\ket{00}$ or $\ket{11}$. The gate keeps both terms, with their amplitudes.
:::

::: errore Swap of control and target
In $\mathrm{CNOT}_{10}$ the first index is the control. In drawings the control is the filled dot, the target the circle with the cross. With the opposite order the configurations that get swapped are $01$ and $11$, instead of $10$ and $11$.
:::

::: errore Inversion of a circuit in the same order
Every CNOT is its own inverse. A circuit of several CNOTs is undone from the last to the first, as shoes come off before socks.
:::

## Exercises {#esercizi}

::: esercizio Evolution of a configuration [base]
A register of three qubits is in $\ket{110}$. We apply $\mathrm{CNOT}_{21}$ and then $\mathrm{CNOT}_{10}$. Where does it end up? And if the order of the gates were the opposite?
>>> soluzione
**In the given order.** Qubit $2$ is $1$: qubit $1$ goes from $1$ to $0$, giving $\ket{100}$. Now qubit $1$ is $0$: the second CNOT is silent. Result $\ket{100}$.
---
**In the opposite order.** First qubit $1$, which is $1$, changes qubit $0$: $\ket{111}$. Then qubit $2$ changes qubit $1$: $\ket{101}$.
:::

::: esercizio Reading the control after a CNOT [base]
The control is in $\tfrac35\ket0+\tfrac45\ket1$ and the target in $\ket0$. After a CNOT the target is measured. With what probability does $1$ come out? In which state is the control left?
>>> soluzione
**The state.** $\tfrac35\ket{00}+\tfrac45\ket{11}$.
---
**The reading.** $1$ comes out with probability $\tfrac{16}{25}=64\%$, and then the control is in $\ket1$. In the remaining $36\%$ it is in $\ket0$. Reading the target amounts to reading the control.
:::

::: esercizio Inverse circuit [medio]
A circuit runs $\mathrm{CNOT}_{10}$, then $X$ on qubit $1$, then $\mathrm{CNOT}_{01}$. Write the circuit that undoes it, and check it on the configuration $00$.
>>> soluzione
**The inverse.** The three gates are their own inverses; the order is reversed: $\mathrm{CNOT}_{01}$, $X$ on qubit $1$, $\mathrm{CNOT}_{10}$.
---
**The way out.** $00\to00\to10\to10$, because at the end qubit $0$ is $0$.
---
**The way back.** $10\to10\to00\to00$.
:::

::: esercizio Commutativity between CNOTs [medio]
Two CNOTs are applied one after the other. In which of these cases does the order not matter? (a) Same control, different targets. (b) Same target, different controls. (c) The target of the first is the control of the second.
>>> soluzione
**(a) and (b).** In the first case the control never changes, so the two decisions are independent. In the second two bits are added to the target, and the order of a sum does not matter.
---
**(c).** The order matters: the first exercise shows it, where $\ket{110}$ ends in $\ket{100}$ or in $\ket{101}$.
:::

::: esercizio Number of affine circuits on three bits [avanzato]
With CNOTs only on three bits every output is a sum of inputs. The circuit is described by three rows of three bits, which say which inputs enter each output. How many choices are possible, if the circuit must be undoable? And adding $X$?
>>> soluzione
**The first row.** Any row other than $000$: $7$ choices.
---
**The second.** Different from $000$ and from the first, otherwise two outputs would say the same thing: $6$ choices.
---
**The third.** Different from the four sums that can be made with the first two: $8-4=4$ choices. In all $7\cdot6\cdot4=168$.
---
**With X.** Each output can have an extra $1$: $2^3=8$ possibilities for each, and $168\cdot8=1344$.
:::

## Did you get it? {#domande}

::: domanda Involutivity of the CNOT
The same CNOT is applied twice in a row to an arbitrary state of two qubits. What happens?
( ) The two qubits are swapped. | The swap needs three CNOTs with alternating controls.
(x) The state returns to the starting one. | The target receives the same bit twice, and $x\oplus x=0$; by linearity it holds for every state.
( ) The two qubits stay entangled. | The second CNOT undoes the bond created by the first.
:::

::: domanda Matrix of the CNOT
With the configurations in the order $00,01,10,11$, which does $\mathrm{CNOT}_{01}$ swap, that is control $0$ and target $1$?
( ) $01$ and $10$. | That is the swap of the two qubits.
(x) $01$ and $11$. | The right bit is $1$ in both, and the left one changes.
( ) $10$ and $11$. | That is $\mathrm{CNOT}_{10}$, with the control on the left.
:::

::: domanda Limits of linear circuits
With $X$ and CNOT, on three bits, which of these tasks is impossible?
( ) Changing the third bit when the first two are different. | It is the sum of the first two: two CNOTs.
( ) Swapping the first bit with the third. | Three CNOTs between those two are enough.
(x) Changing the third bit only when the first two are both $1$. | A product of bits is needed, and these gates make only sums.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The CNOT changes the target when the control is at $1$: $y$ becomes $y\oplus x$.
- A reversible circuit reorders the configurations, and is undone from the last gate to the first.
- Three CNOTs with alternating controls swap two qubits.
- On a superposition the CNOT acts on every term, and usually creates a bond.
- With $X$ and CNOT one gets all sums without carry, and nothing else. Products need the Toffoli.
:::

**Before this lesson**: [The square root of NOT](unit:porte-a-un-qubit-1); [States of two qubits](unit:sistemi-composti-ed-entanglement-1); for classical gates, [digital logic](unit:logica-digitale-1).

**After this lesson**: [Phase kickback](unit:porte-a-piu-qubit-2).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 1.3 and 1.4; M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, section 1.3.
