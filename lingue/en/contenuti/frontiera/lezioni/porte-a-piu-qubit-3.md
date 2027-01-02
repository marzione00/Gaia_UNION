---
unit: porte-a-piu-qubit-3
titolo: Reversible computation and service qubits
sottotitolo: The Toffoli gate, and the leftovers to reset
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Computational residue and interference
A circuit computes the product of two bits, puts it on a service qubit, uses it and goes on. The result is right on every configuration: you tested each one. Inside a quantum algorithm, however, the same circuit gives random answers half of the time. The service qubit, which nobody looks at any more, is still there with its value. Can it be to blame?
:::

Yes. A forgotten sheet of rough paper does not bother an ordinary computer. In a quantum one it remembers something about the inputs, and whoever remembers a path switches off the interference, like a counter next to a [slit](unit:doppia-fenditura-e-ampiezze-3). The remedy is elegant and costs double: after using the leftover, the calculation is run in reverse.

## The idea in words {#idea}

::: idea Borrowed pans
You cook in someone else's house. You take pans and knives, prepare the dish, and at the end put everything back clean in its place. A single difference remains in the house: the dish on the table. Whoever comes in later cannot tell from the pans what you cooked.
:::

The service qubits are the pans: they arrive at $\ket0$ and must return to $\ket0$. The result is the dish, and it sits on a qubit of its own. “Cleaning” means undoing the calculation, gate by gate, from the last to the first. The operation is called **uncomputation**.

The analogy has two limits.

- A dirty pan is washed with water, that is by erasing. Erasing is forbidden to reversible circuits: the path must be retraced.
- In a kitchen a dirty pan is a nuisance. Here it spoils the dish already served, even if nobody looks at it.

## The guided experiment {#esperimento}

In the laboratory two input qubits, $3$ and $2$, start in $\ket+$. Qubit $1$ is the leftover, and receives a value computed from the inputs. That value passes as a sign, with the [recoil](unit:porte-a-piu-qubit-2), through qubit $0$. At the end the two inputs are read after an $H$ each.

::: previsione Interference after clearing the residue
The computed value is “the two bits are different”, that is $x\oplus y$. If the leftover is undone, what is read on the inputs?
( ) The four pairs with the same probability.
( ) $00$ and $11$, half and half.
( ) $00$, always.
(x) $11$, always.
>>> esito
The sign is $(-1)^{x\oplus y}=(-1)^x(-1)^y$: a $Z$ on each input. Each goes from $\ket+$ to $\ket-$, and after the $H$ one reads $1$. With the forgotten leftover one reads instead $11$ or $00$, half and half: the right answer still comes out, and one time in two the wrong one does.
:::

::: laboratorio registro
{"vista":"scarto","funzione":"parita","disfa":false}
---
Switch “undo the leftover” on and off and compare the four bars. Then change function: with “both bits are 1” the leftover is on only a quarter of the time. Is the damage larger or smaller?
:::

The leftover does damage in proportion to what it remembers. A leftover that is always $0$ would be harmless. One that perfectly distinguishes two cases cancels the interference between them entirely.

## The formalism {#formalismo}

**The gate that multiplies.** The **Toffoli** has two controls and one target. The target changes when both controls are at $1$:

$$\ket{a}\ket{b}\ket{y}\to\ket a\ket b\ket{y\oplus ab}.$$

With the target at $0$ it computes AND. With the target at $1$ it computes NAND, and from NAND [every classical circuit](unit:logica-digitale-1) is built. So a reversible circuit can compute everything an ordinary machine computes, provided it has service qubits.

::: definizione Standard form of a function
A function $f$ from $n$ bits to $m$ bits is realised by a gate $U_f$ on two registers, input and output:

$$U_f\ket x\ket y=\ket x\ket{y\oplus f(x)}.$$

The result is **added** to the output register. Applying $U_f$ twice leads back to the start, whatever $f$ is, even when $f$ gives the same value to different inputs.
:::

A circuit that computes $f$ step by step leaves behind intermediate values, $g(x)$: $V\ket x\ket0\ket0=\ket x\ket{f(x)}\ket{g(x)}$. To obtain $U_f$ a scheme in three stages is used.

::: lettura Compute, copy, undo
{"w":456,"h":212,"items":[{"t":"line","p":[46,44,392,44],"c":"muted","w":1.8},{"t":"text","p":[28,50],"s":"|x⟩","size":17,"c":"ax"},{"t":"line","p":[46,100,392,100],"c":"muted","w":1.8},{"t":"text","p":[28,106],"s":"|0⟩","size":17,"c":"ax"},{"t":"line","p":[46,156,392,156],"c":"muted","w":1.8},{"t":"text","p":[28,162],"s":"|y⟩","size":17,"c":"ax"},{"t":"rect","p":[82,22,60,100],"c":"body","r":6},{"t":"rect","p":[82,22,60,100],"c":"force","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[112,78],"s":"V","size":22,"c":"force","i":true,"parte":"v"},{"t":"rect","p":[294,22,60,100],"c":"body","r":6},{"t":"rect","p":[294,22,60,100],"c":"force2","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[324,78],"s":"V†","size":22,"c":"force2","i":true,"parte":"w"},{"t":"line","p":[218,100,218,167],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[218,100,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[229.0,156.0],[228.8,158.1],[228.2,160.2],[227.1,162.1],[225.8,163.8],[224.1,165.1],[222.2,166.2],[220.1,166.8],[218.0,167.0],[215.9,166.8],[213.8,166.2],[211.9,165.1],[210.2,163.8],[208.9,162.1],[207.8,160.2],[207.2,158.1],[207.0,156.0],[207.2,153.9],[207.8,151.8],[208.9,149.9],[210.2,148.2],[211.9,146.9],[213.8,145.8],[215.9,145.2],[218.0,145.0],[220.1,145.2],[222.2,145.8],[224.1,146.9],[225.8,148.2],[227.1,149.9],[228.2,151.8],[228.8,153.9],[229.0,156.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[207,156,229,156],"c":"accent","w":2.2,"parte":"c"},{"t":"text","p":[176,90],"s":"f, g","size":15,"c":"force","i":true,"parte":"v"},{"t":"text","p":[266,90],"s":"f, g","size":15,"c":"force","i":true,"parte":"v"},{"t":"text","p":[414,50],"s":"|x⟩","size":17,"c":"ax"},{"t":"text","p":[414,106],"s":"|0⟩","size":17,"c":"force2","parte":"w"},{"t":"text","p":[425,162],"s":"|y⊕f⟩","size":16,"c":"accent","parte":"c"},{"t":"text","p":[112,200],"s":"compute","size":14.5,"c":"force","parte":"v"},{"t":"text","p":[218,200],"s":"copy","size":14.5,"c":"accent","parte":"c"},{"t":"text","p":[324,200],"s":"undo","size":14.5,"c":"force2","parte":"w"}]}
---
$$\begin{aligned}\ket x\ket0\ket y&\;\parte{v}{\to}\;\ket x\ket{f,g}\ket y\\&\;\parte{c}{\to}\;\ket x\ket{f,g}\ket{y\oplus f}\\&\;\parte{w}{\to}\;\ket x\ket0\ket{y\oplus f}\end{aligned}$$

[v] $V$ : the calculation, which fills the service qubits with $f(x)$ and the leftovers $g(x)$
[c] copy : one CNOT for each bit of $f$, towards the output register
[w] $V^\dagger$ : the same gates in reverse: the service qubits return to $\ket0$
:::

The copy is allowed, because what is copied is a value, $0$ or $1$, written in each term of the superposition. The ban concerns unknown states; here the CNOT entangles the output with the input, and this is exactly what is wanted.

The price is twice the gates, plus the copies. In exchange every function computable in $T$ steps becomes a quantum gate with about $2T$ steps, and the algorithm that uses it can forget about the service qubits.

::: approfondimento Landauer's principle
The idea was born before quantum computers. In $1961$ Rolf Landauer showed that erasing a bit costs a minimum energy, $k_BT\ln2$: about $3\cdot10^{-21}$ joules at room temperature. In $1973$ Charles Bennett proved that every calculation can be done without erasing anything, with the scheme compute, copy, undo. Landauer's limit is far below what a transistor consumes today, and reversibility remained a curiosity until quantum computers made it compulsory.
:::

## The proofs {#dimostrazione}

**What a leftover takes away.** An input starts in $\ket+$, and the calculation leaves the leftover in a state $\ket{g_0}$ if the bit is $0$, $\ket{g_1}$ if it is $1$. The state is $\tfrac1{\sqrt2}\bigl(\ket0\ket{g_0}+\ket1\ket{g_1}\bigr)$. After an $H$ on the input, the part with the input at $\ket0$ is $\tfrac12\bigl(\ket{g_0}+\ket{g_1}\bigr)$, and its squared length is

$$P(0)=\tfrac12\bigl(1+\operatorname{Re}\braket{g_0}{g_1}\bigr).$$

If the leftover is clean, $\ket{g_0}=\ket{g_1}$ and $P(0)=1$: $H$ has brought $\ket+$ back to $\ket0$. If the two leftovers are perpendicular, $P(0)=\tfrac12$, as if the input had been measured. $\square$

**The scheme works.** On a configuration $\ket x$ the three stages give $\ket x\ket0\ket{y\oplus f(x)}$, because the copy leaves the service qubits intact and $V^\dagger$ finds them as $V$ had left them. By linearity, on a superposition $\sum_xc_x\ket x$ the result is $\sum_xc_x\ket x\ket{y\oplus f(x)}$, with the factor $\ket0$ collected outside the sum. The service qubits are entangled with nothing. $\square$

## Worked examples {#esempi}

::: esempio Reversible product of three bits
Add $abc$ to a qubit $y$, using Toffolis and one service qubit $s$ at $\ket0$.

**Compute.** Toffoli from $a,b$ to $s$: $s=ab$.

**Use.** Toffoli from $s,c$ to $y$: $y\oplus abc$.

**Undo.** Toffoli from $a,b$ to $s$: $s=ab\oplus ab=0$.

**The reading.** Three Toffolis instead of two. With $n$ factors one needs $2n-3$ Toffolis and $n-2$ service qubits, all returned clean.
:::

::: esempio Reversible half adder
Compute the sum and carry of $a$ and $b$, reversibly, with a qubit $r$ at $\ket0$ for the carry.

**The carry.** It is $1$ only if both are $1$: Toffoli from $a,b$ to $r$.

**The sum.** $a\oplus b$: a CNOT from $a$ to $b$, which writes the sum in place of $b$.

**The order.** First the Toffoli, because the CNOT overwrites the old $b$.

**The reading.** The inputs can be recovered: $b$ is the sum plus $a$. An addition that overwrites one of the addends is reversible, provided the other stays.
:::

::: esempio Loss of contrast due to the residue
In the laboratory, with the function “both 1” and the forgotten leftover, the pair $00$ comes out in $62.5\%$ of cases. Recover the number.

**The two groups.** The leftover divides the inputs: at $0$ are $00,01,10$, with a plus sign; at $1$ is $11$, with a minus sign. The two groups do not interfere.

**The amplitudes of 00.** After the two $H$ each input leads to $00$ with amplitude $\tfrac12\cdot\tfrac12=\tfrac14$: the first group gives $\tfrac34$, the second $-\tfrac14$.

**The probability.** $\tfrac9{16}+\tfrac1{16}=\tfrac{10}{16}=62.5\%$. With the clean leftover the amplitudes are summed first: $\bigl(\tfrac34-\tfrac14\bigr)^2=25\%$.
:::

```python A two-bit adder that returns the carry clean
def toffoli(m, a, b, t):
    m[t] ^= m[a] & m[b]

def cnot(m, c, t):
    m[t] ^= m[c]

def add(m):
    toffoli(m, "a0", "b0", "r")   # the carry of the first column
    cnot(m, "a0", "b0")           # b0 becomes the low digit
    toffoli(m, "a1", "b1", "s2")
    cnot(m, "a1", "b1")
    toffoli(m, "r", "b1", "s2")   # s2 is the high digit
    cnot(m, "r", "b1")            # b1 becomes the middle digit
    cnot(m, "a0", "b0")           # here the carry is undone: b0 goes back
    toffoli(m, "a0", "b0", "r")
    cnot(m, "a0", "b0")

mistakes = dirty = 0
for a in range(4):
    for b in range(4):
        m = {"a0": a & 1, "a1": a >> 1, "b0": b & 1, "b1": b >> 1, "r": 0, "s2": 0}
        add(m)
        mistakes += m["b0"] + 2 * m["b1"] + 4 * m["s2"] != a + b
        dirty += m["r"]
print("additions tried: 16, wrong:", mistakes)
print("carries left dirty:", dirty)
>>> uscita
additions tried: 16, wrong: 0
carries left dirty: 0
```

Four Toffolis and five CNOTs. The last three gates serve only to clean: removing them would leave the sixteen additions right, and a circuit unusable inside a quantum algorithm.

## Common mistakes {#errori}

::: errore Testing limited to basis states
A dirty leftover goes unnoticed in every test with inputs $0$ and $1$. A complete test also checks that all the service qubits are back at $0$, for every input.
:::

::: errore Resetting the residue by a measurement
The measurement leaves the leftover in a known state, and at the same instant chooses one group of inputs and cancels the other. The damage is the same as with a forgotten leftover. The only way to make the leftover forget what it knows is to undo the calculation.
:::

::: errore Inversion performed before the copy
$V^\dagger$ takes the result back to zero as well. If the copy in the middle is missing, the whole circuit does nothing, at a great expense of gates.
:::

## Exercises {#esercizi}

::: esercizio Logic gates from the Toffoli gate [base]
You have Toffoli, $X$ and qubits at $\ket0$ or at $\ket1$. How do you get NAND, OR and a CNOT?
>>> soluzione
**NAND.** Target at $1$: $1\oplus ab$.
---
**OR.** $a$ or $b$ is the opposite of “neither of the two”: $X$ on $a$ and on $b$, Toffoli with the target at $1$, then $X$ on $a$ and $b$ again to put them back.
---
**CNOT.** One control fixed at $1$: what remains is $y\oplus a$.
:::

::: esercizio Resources for a product of $n$ bits [base]
How many Toffolis and how many service qubits are needed to add to a qubit the product of $6$ bits, returning everything clean? And without cleaning?
>>> soluzione
**Clean.** $2\cdot6-3=9$ Toffolis and $4$ service qubits.
---
**Without cleaning.** Four partial products and the final one: $5$. The cleaning redoes the four partial ones.
:::

::: esercizio Residue with partial overlap [medio]
A calculation leaves the leftover in $\ket0$ if the input is $0$, and in $\cos20°\ket0+\sin20°\ket1$ if it is $1$. The input starts in $\ket+$ and at the end passes through an $H$. With what probability is $0$ read?
>>> soluzione
**The overlap.** $\braket{g_0}{g_1}=\cos20°\approx0.940$.
---
**The probability.** $\tfrac12(1+0.940)=97.0\%$. The leftover knows little about the input, and the damage is small.
:::

::: esercizio Majority function of three bits [medio]
Add to $y$ the value shared by at least two of the three bits $a$, $b$, $c$, that is the majority. Use the formula $ab\oplus bc\oplus ca$, and then find a way with a single Toffoli.
>>> soluzione
**With the formula.** Three Toffolis on the same target $y$, one per product. No service qubits, nothing to clean.
---
**With a single one.** The majority is $a\oplus(a\oplus b)(a\oplus c)$: if $b$ and $c$ are both different from $a$ their value wins, otherwise $a$ wins.
---
**The circuit.** CNOT from $a$ to $b$ and from $a$ to $c$; Toffoli from $b,c$ to $y$; CNOT from $a$ to $y$; then the first two CNOTs again, to clean. One Toffoli and five CNOTs.
:::

::: esercizio In-place computation of a bijective function [avanzato]
If $f$ is one-to-one one would like a circuit that takes $\ket x$ to $\ket{f(x)}$, without keeping $x$. You have the circuits $U_f$ and $U_{f^{-1}}$, for $f$ and for its inverse, and a service register at $\ket0$. How do you do it?
>>> soluzione
**The first step.** $U_f$: $\ket x\ket0\to\ket x\ket{f(x)}$.
---
**The swap.** Swap the registers: $\ket{f(x)}\ket x$.
---
**The cleaning.** $U_{f^{-1}}$ adds to the second register $f^{-1}(f(x))=x$: what remains is $x\oplus x=0$, giving $\ket{f(x)}\ket0$.
---
**The remark.** One must be able to compute the inverse too. For a function that is easy to compute and hard to invert, the leftover $x$ cannot be removed.
:::

## Did you get it? {#domande}

::: domanda Reversibility of addition modulo two
Why does $U_f$ add $f(x)$ to $y$, instead of replacing $y$ with $f(x)$?
(x) Because replacing erases $y$, and a gate must be undoable. | The addition is undone by repeating it.
( ) Because $f(x)$ might be wrong. | The value is exact in both cases.
( ) Because addition is faster. | Speed is irrelevant, because replacement is forbidden.
:::

::: domanda Residue independent of the input
A calculation leaves a service qubit at $\ket1$, the same for every input. What damage does it do to the interference?
(x) None: an $X$ is enough to reset it. | The leftover is collected outside the sum, as a common factor.
( ) It cancels it, because the leftover differs from $\ket0$. | What counts is whether the leftover distinguishes the inputs, and this one is silent.
( ) It halves it. | The overlap between $\ket1$ and $\ket1$ is $1$: no loss.
:::

::: domanda Omission of the inverse computation
What is lost by skipping the last stage, $V^\dagger$, in a program that measures all the qubits at once?
(x) Nothing. | Without further gates after the calculation the interference is no longer needed.
( ) The input $x$. | The input stays in its register.
( ) The result $f(x)$. | It has already been copied into the output register.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The Toffoli adds to the target the product of the two controls, and with service qubits it computes any function.
- The standard form is $\ket x\ket y\to\ket x\ket{y\oplus f(x)}$.
- A leftover that distinguishes the inputs switches off their interference, even if nobody reads it.
- Compute, copy, undo: twice the gates, and the service qubits return to zero.
- A complete test checks the result and the cleanliness.
:::

**Before this lesson**: [Phase kickback](unit:porte-a-piu-qubit-2); [The Mach-Zehnder interferometer](unit:doppia-fenditura-e-ampiezze-3).

**After this lesson**: [Quantum parallelism](unit:porte-a-piu-qubit-4); [Partial trace and reduced states](unit:matrici-densita-e-canali-2), where the leftover becomes a matrix.

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 2.1 and 2.3; C. H. Bennett, “Logical reversibility of computation”, 1973; R. Landauer, “Irreversibility and heat generation in the computing process”, 1961.
