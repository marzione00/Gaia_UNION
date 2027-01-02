---
unit: porte-a-piu-qubit-2
titolo: Phase kickback
sottotitolo: The sign that comes back, and controlled gates seen from another basis
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Reversal of the roles in the Hadamard basis
In a CNOT the control decides and the target obeys: so says the table. A technician prepares the control in $\ket+$ and the target in $\ket-$, runs the gate and checks the two qubits. The target is exactly as it was. The control has gone from $\ket+$ to $\ket-$, which is the opposite state. Who controlled whom?
:::

The table is right, and the technician worked well. The words “control” and “target” describe what happens to $\ket0$ and $\ket1$. With other states the same gate can be described just as well the other way round. This reversal is the engine of almost all quantum algorithms: one computes on one qubit, and the answer appears on another.

## The idea in words {#idea}

::: idea Pushing a wall from a boat
You are on a boat next to a pier and push the pier with your hands. The pier stays still, and the boat moves away. The action was directed at the pier, the effect is seen on the boat. The pier does not move because it is made to resist that push. A target in $\ket-$ is a pier for the gate $X$: the gate leaves it where it is, apart from a **sign**. The sign has to end up somewhere, and it ends up on the control.
:::

In English the effect is called *phase kickback*: the recoil of the phase.

The analogy has two limits.

- In mechanics the pier too receives a push, a very small one. Here the target stays identical, exactly.
- The boat always moves. The control changes only if it was in a superposition: a sign in front of $\ket1$ alone is a common phase, and nobody sees it.

## The guided experiment {#esperimento}

In the laboratory the starting states of the two qubits are chosen. The two tables show the four amplitudes before and after: the rows are qubit $1$, the control, and the columns are qubit $0$, the target.

::: previsione CNOT on two equatorial states
The control is in $\ket-$ and the target in $\ket-$. Where are they after the CNOT?
( ) Both still.
( ) The control in $\ket-$, the target in $\ket+$.
(x) The control in $\ket+$, the target in $\ket-$.
( ) Entangled.
>>> esito
The CNOT changes the sign of the row where the control is $1$. That row already had a minus sign, and now it has two: the control becomes $\ket+$. Read on the states $\ket+$ and $\ket-$, the table is that of a CNOT in which qubit $0$ is in command.
:::

::: laboratorio registro
{"vista":"rinculo","controllo":"+","bersaglio":"-","porta":"CNOT"}
---
Try the four pairs with $\ket+$ and $\ket-$, and write a table: who changes, and when? Then put the target in $\ket0$ and the control in $\ket+$: why does neither have a state of its own any more? Finally choose CZ and swap the two states with each other.
:::

With $\ket0$ and $\ket1$ the CNOT copies a bit from the control to the target. With $\ket+$ and $\ket-$ it copies a sign from the target to the control. With a mix of the two, it entangles.

## The formalism {#formalismo}

The starting point is that $\ket+$ and $\ket-$ are the still points of $X$: $X\ket+=\ket+$ and $X\ket-=-\ket-$. If the control is $x$, the target in $\ket-$ receives the minus sign $x$ times:

$$\mathrm{CNOT}_{10}\,\ket x\ket-=(-1)^x\ket x\ket-.$$

The sign is a number, and a number in front of a product can be attributed to either factor. It is convenient to attribute it to $\ket x$: on a superposition $\alpha\ket0+\beta\ket1$ it becomes $\alpha\ket0-\beta\ket1$, that is a gate $Z$ on the control.

::: legge Phase kickback
A gate $U$ is controlled by a qubit, and the target is in a state $\ket u$ with $U\ket u=e^{i\varphi}\ket u$. Then the target stays in $\ket u$ and the control receives the gate $P(\varphi)$: $\alpha\ket0+\beta\ket1$ becomes $\alpha\ket0+e^{i\varphi}\beta\ket1$.
:::

The law has a consequence for common phases. For a gate alone $U$ and $e^{i\alpha}U$ are indistinguishable. Controlled, they differ by a gate $P(\alpha)$ on the control. This is why controlled $Z$ and controlled $R_z(180°)$ are different gates, even though $Z$ and $R_z(180°)$ make [the same turn](unit:porte-a-un-qubit-2).

**Reversing a CNOT.** $H$ turns $\ket0,\ket1$ into $\ket+,\ket-$ and back. By putting an $H$ on every wire, before and after, we look at the gate from the other basis.

::: lettura Four H and the roles are swapped
{"w":430,"h":184,"items":[{"t":"line","p":[38,48,222,48],"c":"muted","w":1.8},{"t":"text","p":[24,53],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[38,122,222,122],"c":"muted","w":1.8},{"t":"text","p":[24,127],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[55.0,32,34,32],"c":"body","r":5},{"t":"rect","p":[55.0,32,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[72,54],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[55.0,106,34,32],"c":"body","r":5},{"t":"rect","p":[55.0,106,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[72,128],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[171.0,32,34,32],"c":"body","r":5},{"t":"rect","p":[171.0,32,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[188,54],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[171.0,106,34,32],"c":"body","r":5},{"t":"rect","p":[171.0,106,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[188,128],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[130,48,130,133],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[130,48,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[141.0,122.0],[140.8,124.1],[140.2,126.2],[139.1,128.1],[137.8,129.8],[136.1,131.1],[134.2,132.2],[132.1,132.8],[130.0,133.0],[127.9,132.8],[125.8,132.2],[123.9,131.1],[122.2,129.8],[120.9,128.1],[119.8,126.2],[119.2,124.1],[119.0,122.0],[119.2,119.9],[119.8,117.8],[120.9,115.9],[122.2,114.2],[123.9,112.9],[125.8,111.8],[127.9,111.2],[130.0,111.0],[132.1,111.2],[134.2,111.8],[136.1,112.9],[137.8,114.2],[139.1,115.9],[140.2,117.8],[140.8,119.9],[141.0,122.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[119,122,141,122],"c":"accent","w":2.2,"parte":"c"},{"t":"text","p":[252,92],"s":"=","size":26,"c":"ax"},{"t":"line","p":[298,48,404,48],"c":"muted","w":1.8},{"t":"text","p":[284,53],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[298,122,404,122],"c":"muted","w":1.8},{"t":"text","p":[284,127],"s":"0","size":14.5,"c":"muted"},{"t":"line","p":[351,122,351,37],"c":"force","w":2.2,"parte":"r"},{"t":"circle","p":[351,122,5],"c":"force","parte":"r"},{"t":"poly","pts":[[362.0,48.0],[361.8,50.1],[361.2,52.2],[360.1,54.1],[358.8,55.8],[357.1,57.1],[355.2,58.2],[353.1,58.8],[351.0,59.0],[348.9,58.8],[346.8,58.2],[344.9,57.1],[343.2,55.8],[341.9,54.1],[340.8,52.2],[340.2,50.1],[340.0,48.0],[340.2,45.9],[340.8,43.8],[341.9,41.9],[343.2,40.2],[344.9,38.9],[346.8,37.8],[348.9,37.2],[351.0,37.0],[353.1,37.2],[355.2,37.8],[357.1,38.9],[358.8,40.2],[360.1,41.9],[361.2,43.8],[361.8,45.9],[362.0,48.0]],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[340,48,362,48],"c":"force","w":2.2,"parte":"r"},{"t":"text","p":[130,168],"s":"qubit 1 controls","size":14.5,"c":"accent","parte":"c"},{"t":"text","p":[351,168],"s":"qubit 0 controls","size":14.5,"c":"force","parte":"r"}]}
---
$$\parte{h}{(H\otimes H)}\;\parte{c}{\mathrm{CNOT}_{10}}\;\parte{h}{(H\otimes H)}=\parte{r}{\mathrm{CNOT}_{01}}$$

[h] $H\otimes H$ : one $H$ for each qubit: we enter the basis $\ket+,\ket-$ and leave it
[c] $\mathrm{CNOT}_{10}$ : control $1$, target $0$
[r] $\mathrm{CNOT}_{01}$ : the same gate, seen from the other basis: control $0$, target $1$
:::

**The symmetric gate.** Putting the $H$ only on the target gives controlled $Z$, or **CZ**: $\mathrm{CZ}=(I\otimes H)\,\mathrm{CNOT}_{10}\,(I\otimes H)$. It changes the sign of the configuration $\ket{11}$ only. In this description the two qubits have the same role, and the question “who is in command” loses its meaning. Many machines run exactly this one.

**The matrices.** The symbol $A\otimes B$ puts $A$ on qubit $1$, on the left, and $B$ on qubit $0$. The matrix is obtained by replacing every number $a_{jk}$ of $A$ with the block $a_{jk}B$, as in the station on [tensor products](unit:spazi-complessi-e-prodotto-tensoriale-3). A gate $U$ controlled by qubit $1$ has two blocks:

$$\begin{pmatrix}I&0\\0&U\end{pmatrix}.$$

At the top left the control is $0$ and nothing happens, at the bottom right it is $1$ and $U$ acts.

::: approfondimento Propagation of sign errors
The reversal holds for errors too. If the control suffers an accidental $X$ before a CNOT, the error passes to the target, as one would expect. If the **target** suffers an accidental $Z$, the error passes to the **control**: $\mathrm{CNOT}\,(I\otimes Z)=(Z\otimes Z)\,\mathrm{CNOT}$. Whoever designs circuits that resist errors must follow both directions.
:::

## The proofs {#dimostrazione}

**The CNOT written with the Pauli matrices.** On qubit $1$ the combination $\tfrac12(I+Z_1)$ equals $1$ if the bit is $0$ and $0$ if it is $1$; $\tfrac12(I-Z_1)$ does the opposite. The gate leaves the target as it is in the first case, and applies $X_0$ in the second:

$$\mathrm{CNOT}_{10}=\tfrac12(I+Z_1)+\tfrac12(I-Z_1)X_0=\tfrac12\bigl(I+Z_1+X_0-Z_1X_0\bigr).$$

**The reversal.** An $H$ before and one after turn $Z$ into $X$ and $X$ into $Z$. With an $H$ on every wire the expression becomes $\tfrac12\bigl(I+X_1+Z_0-X_1Z_0\bigr)$. It is the previous one with the names $1$ and $0$ swapped, that is $\mathrm{CNOT}_{01}$. $\square$

**CZ is symmetric.** With the $H$ only on qubit $0$ we have $\tfrac12\bigl(I+Z_1+Z_0-Z_1Z_0\bigr)$, which stays the same when the names are swapped. On $\ket{11}$ it equals $\tfrac12(1-1-1-1)=-1$, on the other configurations $+1$. $\square$

**The recoil.** The controlled gate takes $\alpha\ket0\ket u+\beta\ket1\ket u$ to $\alpha\ket0\ket u+\beta\ket1\,U\ket u$, that is to $\bigl(\alpha\ket0+e^{i\varphi}\beta\ket1\bigr)\ket u$. The factor $\ket u$ is collected, and the state stays a product. $\square$

## Worked examples {#esempi}

::: esempio Identification of a CNOT with one query
A box with two wires contains a CNOT, or nothing. You may use it once, and you may measure **only the control wire**. How do you find out what it contains?

**The preparation.** Control in $\ket+$, target in $\ket-$.

**After the box.** If it is empty the control is still in $\ket+$. If there is the CNOT it is in $\ket-$.

**The reading.** An $H$ and a measurement: $0$ for the empty box, $1$ for the CNOT, with certainty. The wire measured is the one that the gate “leaves as it is”.
:::

::: esempio Phase acquired by the control of an $S$ gate
The control is in $\ket+$, the target in $\ket1$, the controlled gate is $S$. Where do the two qubits end up?

**The still point.** $S\ket1=i\ket1$: the phase is $90°$.

**The recoil.** The control receives $P(90°)$ and becomes $\tfrac1{\sqrt2}(\ket0+i\ket1)=\ket i$. The target stays in $\ket1$.

**The reading.** The control has become a hand that shows the phase of the gate. Reading hands of this kind, one for each digit of the phase, is the idea of **phase estimation**, one of the most used quantum algorithms.
:::

::: esempio Matrices of CNOT and CZ
Write $\mathrm{CNOT}_{01}$ and $\mathrm{CZ}$ with the configurations in the order $00,01,10,11$.

**The configurations.** $\mathrm{CNOT}_{01}$ swaps $01$ and $11$; $\mathrm{CZ}$ leaves them all still and changes the sign of $11$.

**The matrices.** $\begin{pmatrix}1&0&0&0\\0&0&0&1\\0&0&1&0\\0&1&0&0\end{pmatrix}$ and $\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&1&0\\0&0&0&-1\end{pmatrix}$.

**The reading.** The two-block form holds for the control on the left. With the control on the right the numbers scatter, and the gate is just as simple.
:::

```python The reversal, checked with matrices
def tensor(a, b):
    n = len(b)
    return [[a[i // n][j // n] * b[i % n][j % n] for j in range(len(a) * n)] for i in range(len(a) * n)]

def per(*m):
    r = m[0]
    for b in m[1:]:
        r = [[sum(r[i][k] * b[k][j] for k in range(len(b))) for j in range(len(b))] for i in range(len(b))]
    return r

def cnot(c, b):
    # configuration x: qubit q is the bit of weight 2**q
    goes = [x ^ (((x >> c) & 1) << b) for x in range(4)]
    return [[1 if goes[x] == y else 0 for x in range(4)] for y in range(4)]

def same(a, b):
    return all(abs(u - v) < 1e-12 for r, s in zip(a, b) for u, v in zip(r, s))

s = 0.5 ** 0.5
I, H = [[1, 0], [0, 1]], [[s, s], [s, -s]]
HH, IH, HI = tensor(H, H), tensor(I, H), tensor(H, I)
print("four H reverse the CNOT:", same(per(HH, cnot(1, 0), HH), cnot(0, 1)))
cz = per(IH, cnot(1, 0), IH)
print("diagonal of CZ:", [round(cz[k][k]) for k in range(4)])
print("CZ the same from both sides:", same(cz, per(HI, cnot(0, 1), HI)))
>>> uscita
four H reverse the CNOT: True
diagonal of CZ: [1, 1, 1, -1]
CZ the same from both sides: True
```

The last line says that the CZ obtained with the $H$ on qubit $0$ and the one obtained with the $H$ on qubit $1$ are the same matrix.

## Common mistakes {#errori}

::: errore Invariability of the control
It holds for $\ket0$ and $\ket1$. A control in $\ket+$ with a target in $\ket0$ loses its state entirely, because the two qubits become entangled. With a target in $\ket-$ it goes to the opposite state.
:::

::: errore Global phase of a controlled gate
Replacing $Z$ with $R_z(180°)$ in a circuit is allowed as long as the gate acts alone. Under a control the replacement adds an $S^\dagger$ on the control wire, and the result changes.
:::

::: errore Order of the factors in the tensor product
$H\otimes I$ acts on qubit $1$, the one written on the left. Some programs print matrices with the same order and draw qubit $0$ at the top: before comparing two matrices it is wise to try both on $\ket{01}$.
:::

## Exercises {#esercizi}

::: esercizio CNOT in the Hadamard basis [base]
Complete the table of the CNOT with control $1$ and target $0$ for the starts $\ket{+}\ket{+}$, $\ket{+}\ket{-}$, $\ket{-}\ket{+}$, $\ket{-}\ket{-}$.
>>> soluzione
**Target in plus.** $X\ket+=\ket+$: no sign, nothing changes. $\ket+\ket+$ and $\ket-\ket+$ stay still.
---
**Target in minus.** The control receives $Z$, which swaps $\ket+$ and $\ket-$: $\ket+\ket-\to\ket-\ket-$ and $\ket-\ket-\to\ket+\ket-$.
:::

::: esercizio Controlled $T$ gate [base]
The control is in $\ket+$, the target in $\ket1$, and a controlled $T$ is run eight times. In which state is the control after four times? And after eight?
>>> soluzione
**Each time.** $T\ket1=e^{i\pi/4}\ket1$: the control turns by $45°$ about $z$.
---
**After four and eight.** $180°$: $\ket-$. After eight it has made a full turn and is in $\ket+$ again.
:::

::: esercizio CNOT from CZ and Hadamard [medio]
Your machine runs $H$ and $\mathrm{CZ}$. Write $\mathrm{CNOT}_{10}$ and $\mathrm{CNOT}_{01}$. Then write the swap of the two qubits with $H$ and $\mathrm{CZ}$ only: how many gates are needed, after cancelling the $H$ that annihilate?
>>> soluzione
**The two CNOTs.** $H$ on the target, $\mathrm{CZ}$, $H$ on the target.
---
**The swap.** $\mathrm{CNOT}_{10}\,\mathrm{CNOT}_{01}\,\mathrm{CNOT}_{10}$ becomes: $H_0\,\mathrm{CZ}\,H_0\;\,H_1\,\mathrm{CZ}\,H_1\;\,H_0\,\mathrm{CZ}\,H_0$. No pair of equal $H$ is adjacent on the same wire.
---
**The count.** Three $\mathrm{CZ}$ and six $H$: nine gates. The two $H$ between two $\mathrm{CZ}$, one per wire, run together.
:::

::: esercizio Phase kickback on two controls [medio]
Two control qubits are in $\ket+\ket+$, and a common target is in $\ket-$. We run a CNOT from the first to the target and one from the second to the target. In which state are the two controls? And with a Toffoli in place of the two CNOTs, are they still independent?
>>> soluzione
**Two CNOTs.** Each control receives its own $Z$: $\ket-\ket-$. The overall sign is $(-1)^{x+y}$, a product of two signs.
---
**One Toffoli.** The sign is $(-1)^{xy}$, that is minus only for $\ket{11}$: a $\mathrm{CZ}$ acts on the two controls.
---
**The bond.** $\tfrac12(\ket{00}+\ket{01}+\ket{10}-\ket{11})$ has rows $(1,1)$ and $(1,-1)$, which are not proportional. The two controls are entangled, without ever having met.
:::

::: esercizio Global phase transferred to the control [avanzato]
Prove that the controlled gate $e^{i\alpha}U$ is equal to controlled $U$ followed by $P(\alpha)$ on the control. Use the result to write controlled $Z$ with controlled $R_z(180°)$ and a gate on the control.
>>> soluzione
**On the two halves.** If the control is $0$ both do nothing. If it is $1$ the first applies $e^{i\alpha}U$, the second applies $U$ and then multiplies by $e^{i\alpha}$. They coincide on both, and hence everywhere.
---
**The case of Z.** $Z=iR_z(180°)$, so $\alpha=90°$: $\mathrm{CZ}$ is controlled $R_z(180°)$ followed by $P(90°)=S$ on the control.
:::

## Did you get it? {#domande}

::: domanda Choice of the target state
You want a controlled $X$ to change the control and leave the target as it is. In which state do you prepare the target?
( ) $\ket1$. | The target would go to $\ket0$ when the control is at $1$.
( ) $\ket+$. | $X\ket+=\ket+$ without a sign: nothing comes back.
(x) $\ket-$. | $X\ket-=-\ket-$: the sign passes to the control.
:::

::: domanda Control in a basis state
The control is in $\ket1$ and the target in $\ket-$. After the CNOT which measurement on the two qubits reveals that the gate has acted?
( ) A measurement of the control. | The control is still in $\ket1$.
( ) A measurement of the target after an $H$. | The target is still in $\ket-$.
(x) None. | The state is $-\ket1\ket-$, and a common sign is invisible.
:::

::: domanda Symmetry of the CZ gate
Why is CZ often drawn with two equal dots, one per wire?
( ) Because CZ uses two controls and a hidden target. | It acts on two qubits only.
(x) Because swapping the two qubits leaves the gate the same. | It changes the sign of $\ket{11}$, which reads the same from both sides.
( ) Because both qubits always stay still. | On $\ket+\ket+$ the gate creates entanglement.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- If the target is a still point of the gate, the phase it receives appears on the control.
- On the states $\ket+$ and $\ket-$ the CNOT has its roles swapped: four $H$ reverse it.
- CZ changes the sign of $\ket{11}$ and is symmetric; an $H$ before and one after on the target turn it into a CNOT.
- The common phase of a gate becomes visible when the gate is controlled.
:::

**Before this lesson**: [The CNOT gate](unit:porte-a-piu-qubit-1); [Gates as rotations of the sphere](unit:porte-a-un-qubit-2); [Factorisation and the Schmidt decomposition](unit:spazi-complessi-e-prodotto-tensoriale-3).

**After this lesson**: [Reversible computation and service qubits](unit:porte-a-piu-qubit-3).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 1.4 and 2.2; R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, “Quantum algorithms revisited”, 1998.
