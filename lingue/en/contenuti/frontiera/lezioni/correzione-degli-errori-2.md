---
unit: correzione-degli-errori-2
titolo: The Shor code
sottotitolo: Whoever repairs flips and signs repairs anything, and nine qubits are enough
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Increase of phase errors
The code with three qubits repairs flips. A sign reversal, $Z$, on any one of the three takes $\alpha\ket{000}+\beta\ket{111}$ to $\alpha\ket{000}-\beta\ket{111}$, and no question notices. The exposed qubits are three, and the damage is three times more likely. And then there are rotations by any angle, losses of energy, lost qubits. Is a code needed for each?
:::

No. Flips and signs are enough. A code that repairs $X$ and $Z$ on a qubit repairs **everything** that can happen to that qubit, without anyone having listed the possible faults. It is the most surprising fact of the whole theory, and the reason why a reliable quantum machine is conceivable.

## The idea in words {#idea}

::: idea Rows and columns
A notebook has three pages, and on each page the same word is written three times. If a letter is stained one compares the three writings on the page. If a whole page is upside down one compares the pages with one another. Two different comparisons, one inside the page and one between pages, discover two different faults.
:::

This is how Peter Shor's nine qubits work. Inside each block of three one looks for flips, with the two questions you know. Between the blocks one compares the signs, with two more.

The analogy has two limits.

- A page upside down can be seen by looking at it. The sign of a block is invisible to whoever looks at its qubits: it is found only by comparing two whole blocks.
- In the notebook stains and reversals are two separate accidents. A quantum error is usually a superposition of both, and it will be the questions that separate them.

## The guided experiment {#esperimento}

In the laboratory a type of error is chosen and the qubits are touched. The lights inside the blocks compare the digits of neighbours, the two on the right compare the signs of two blocks.

::: previsione Degeneracy of phase errors
A $Z$ hits qubit $7$. Can the questions tell which of the three qubits of the first block was hit?
( ) Yes, with the lights inside the block.
( ) Yes, with the two lights on the right.
(x) No, and it makes no difference.
( ) No, and so the error remains.
>>> esito
A $Z$ on $8$, on $7$ or on $6$ has the same effect: it reverses the sign of the block. The remedy applies one on $8$, and the sign is right again. Two errors with the same effect have the same remedy, and the name of the culprit is superfluous.
:::

::: laboratorio sindromi
{"vista":"nove","x":[],"z":[7],"tipo":"X"}
---
Add an $X$ on qubit $4$: does the code repair the two errors together? Then try a $Y$ alone. Finally look for two errors that deceive it: two $X$ in the same block, two in different blocks, two $Z$ in the same block, two in different blocks. Which pairs survive?
:::

Two $X$ deceive only if they are in the same block, two $Z$ only if they are in different blocks. In the same block two $Z$ cancel: they reverse the sign twice.

## The formalism {#formalismo}

**Looking from the side.** The gate $H$ swaps the roles: $HZH=X$. A sign reversal, seen in the basis $\ket+,\ket-$, is a flip. The code $\alpha\ket{+++}+\beta\ket{---}$ therefore repairs signs with the same reasoning as the [previous lesson](unit:correzione-degli-errori-1).

**One inside the other.** Start from the code for signs and protect each of its three qubits with the code for flips. $\ket\pm$ becomes $\tfrac{\ket{000}\pm\ket{111}}{\sqrt2}$, and

$$\ket{0_L}=\Bigl(\tfrac{\ket{000}+\ket{111}}{\sqrt2}\Bigr)^{\otimes3},\qquad\ket{1_L}=\Bigl(\tfrac{\ket{000}-\ket{111}}{\sqrt2}\Bigr)^{\otimes3}.$$

The $L$ stands for **logical**: the protected qubit, as distinct from the nine **physical** ones that contain it.

::: lettura Eight questions
{"w":436,"h":212,"items":[{"t":"rect","p":[26,20,210,48],"c":"muted","r":10,"vuoto":true},{"t":"line","p":[74,44,115,44],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[58,44,15],"c":"body"},{"t":"poly","pts":[[73.0,44.0],[72.7,46.9],[71.9,49.7],[70.5,52.3],[68.6,54.6],[66.3,56.5],[63.7,57.9],[60.9,58.7],[58.0,59.0],[55.1,58.7],[52.3,57.9],[49.7,56.5],[47.4,54.6],[45.5,52.3],[44.1,49.7],[43.3,46.9],[43.0,44.0],[43.3,41.1],[44.1,38.3],[45.5,35.7],[47.4,33.4],[49.7,31.5],[52.3,30.1],[55.1,29.3],[58.0,29.0],[60.9,29.3],[63.7,30.1],[66.3,31.5],[68.6,33.4],[70.5,35.7],[71.9,38.3],[72.7,41.1],[73.0,44.0]],"c":"ax","w":1.8},{"t":"text","p":[58,49],"s":"8","size":14.5,"c":"ax"},{"t":"line","p":[147,44,188,44],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[131,44,15],"c":"body"},{"t":"poly","pts":[[146.0,44.0],[145.7,46.9],[144.9,49.7],[143.5,52.3],[141.6,54.6],[139.3,56.5],[136.7,57.9],[133.9,58.7],[131.0,59.0],[128.1,58.7],[125.3,57.9],[122.7,56.5],[120.4,54.6],[118.5,52.3],[117.1,49.7],[116.3,46.9],[116.0,44.0],[116.3,41.1],[117.1,38.3],[118.5,35.7],[120.4,33.4],[122.7,31.5],[125.3,30.1],[128.1,29.3],[131.0,29.0],[133.9,29.3],[136.7,30.1],[139.3,31.5],[141.6,33.4],[143.5,35.7],[144.9,38.3],[145.7,41.1],[146.0,44.0]],"c":"ax","w":1.8},{"t":"text","p":[131,49],"s":"7","size":14.5,"c":"ax"},{"t":"circle","p":[204,44,15],"c":"body"},{"t":"poly","pts":[[219.0,44.0],[218.7,46.9],[217.9,49.7],[216.5,52.3],[214.6,54.6],[212.3,56.5],[209.7,57.9],[206.9,58.7],[204.0,59.0],[201.1,58.7],[198.3,57.9],[195.7,56.5],[193.4,54.6],[191.5,52.3],[190.1,49.7],[189.3,46.9],[189.0,44.0],[189.3,41.1],[190.1,38.3],[191.5,35.7],[193.4,33.4],[195.7,31.5],[198.3,30.1],[201.1,29.3],[204.0,29.0],[206.9,29.3],[209.7,30.1],[212.3,31.5],[214.6,33.4],[216.5,35.7],[217.9,38.3],[218.7,41.1],[219.0,44.0]],"c":"ax","w":1.8},{"t":"text","p":[204,49],"s":"6","size":14.5,"c":"ax"},{"t":"rect","p":[26,82,210,48],"c":"muted","r":10,"vuoto":true},{"t":"line","p":[74,106,115,106],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[58,106,15],"c":"body"},{"t":"poly","pts":[[73.0,106.0],[72.7,108.9],[71.9,111.7],[70.5,114.3],[68.6,116.6],[66.3,118.5],[63.7,119.9],[60.9,120.7],[58.0,121.0],[55.1,120.7],[52.3,119.9],[49.7,118.5],[47.4,116.6],[45.5,114.3],[44.1,111.7],[43.3,108.9],[43.0,106.0],[43.3,103.1],[44.1,100.3],[45.5,97.7],[47.4,95.4],[49.7,93.5],[52.3,92.1],[55.1,91.3],[58.0,91.0],[60.9,91.3],[63.7,92.1],[66.3,93.5],[68.6,95.4],[70.5,97.7],[71.9,100.3],[72.7,103.1],[73.0,106.0]],"c":"ax","w":1.8},{"t":"text","p":[58,111],"s":"5","size":14.5,"c":"ax"},{"t":"line","p":[147,106,188,106],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[131,106,15],"c":"body"},{"t":"poly","pts":[[146.0,106.0],[145.7,108.9],[144.9,111.7],[143.5,114.3],[141.6,116.6],[139.3,118.5],[136.7,119.9],[133.9,120.7],[131.0,121.0],[128.1,120.7],[125.3,119.9],[122.7,118.5],[120.4,116.6],[118.5,114.3],[117.1,111.7],[116.3,108.9],[116.0,106.0],[116.3,103.1],[117.1,100.3],[118.5,97.7],[120.4,95.4],[122.7,93.5],[125.3,92.1],[128.1,91.3],[131.0,91.0],[133.9,91.3],[136.7,92.1],[139.3,93.5],[141.6,95.4],[143.5,97.7],[144.9,100.3],[145.7,103.1],[146.0,106.0]],"c":"ax","w":1.8},{"t":"text","p":[131,111],"s":"4","size":14.5,"c":"ax"},{"t":"circle","p":[204,106,15],"c":"body"},{"t":"poly","pts":[[219.0,106.0],[218.7,108.9],[217.9,111.7],[216.5,114.3],[214.6,116.6],[212.3,118.5],[209.7,119.9],[206.9,120.7],[204.0,121.0],[201.1,120.7],[198.3,119.9],[195.7,118.5],[193.4,116.6],[191.5,114.3],[190.1,111.7],[189.3,108.9],[189.0,106.0],[189.3,103.1],[190.1,100.3],[191.5,97.7],[193.4,95.4],[195.7,93.5],[198.3,92.1],[201.1,91.3],[204.0,91.0],[206.9,91.3],[209.7,92.1],[212.3,93.5],[214.6,95.4],[216.5,97.7],[217.9,100.3],[218.7,103.1],[219.0,106.0]],"c":"ax","w":1.8},{"t":"text","p":[204,111],"s":"3","size":14.5,"c":"ax"},{"t":"rect","p":[26,144,210,48],"c":"muted","r":10,"vuoto":true},{"t":"line","p":[74,168,115,168],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[58,168,15],"c":"body"},{"t":"poly","pts":[[73.0,168.0],[72.7,170.9],[71.9,173.7],[70.5,176.3],[68.6,178.6],[66.3,180.5],[63.7,181.9],[60.9,182.7],[58.0,183.0],[55.1,182.7],[52.3,181.9],[49.7,180.5],[47.4,178.6],[45.5,176.3],[44.1,173.7],[43.3,170.9],[43.0,168.0],[43.3,165.1],[44.1,162.3],[45.5,159.7],[47.4,157.4],[49.7,155.5],[52.3,154.1],[55.1,153.3],[58.0,153.0],[60.9,153.3],[63.7,154.1],[66.3,155.5],[68.6,157.4],[70.5,159.7],[71.9,162.3],[72.7,165.1],[73.0,168.0]],"c":"ax","w":1.8},{"t":"text","p":[58,173],"s":"2","size":14.5,"c":"ax"},{"t":"line","p":[147,168,188,168],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[131,168,15],"c":"body"},{"t":"poly","pts":[[146.0,168.0],[145.7,170.9],[144.9,173.7],[143.5,176.3],[141.6,178.6],[139.3,180.5],[136.7,181.9],[133.9,182.7],[131.0,183.0],[128.1,182.7],[125.3,181.9],[122.7,180.5],[120.4,178.6],[118.5,176.3],[117.1,173.7],[116.3,170.9],[116.0,168.0],[116.3,165.1],[117.1,162.3],[118.5,159.7],[120.4,157.4],[122.7,155.5],[125.3,154.1],[128.1,153.3],[131.0,153.0],[133.9,153.3],[136.7,154.1],[139.3,155.5],[141.6,157.4],[143.5,159.7],[144.9,162.3],[145.7,165.1],[146.0,168.0]],"c":"ax","w":1.8},{"t":"text","p":[131,173],"s":"1","size":14.5,"c":"ax"},{"t":"circle","p":[204,168,15],"c":"body"},{"t":"poly","pts":[[219.0,168.0],[218.7,170.9],[217.9,173.7],[216.5,176.3],[214.6,178.6],[212.3,180.5],[209.7,181.9],[206.9,182.7],[204.0,183.0],[201.1,182.7],[198.3,181.9],[195.7,180.5],[193.4,178.6],[191.5,176.3],[190.1,173.7],[189.3,170.9],[189.0,168.0],[189.3,165.1],[190.1,162.3],[191.5,159.7],[193.4,157.4],[195.7,155.5],[198.3,154.1],[201.1,153.3],[204.0,153.0],[206.9,153.3],[209.7,154.1],[212.3,155.5],[214.6,157.4],[216.5,159.7],[217.9,162.3],[218.7,165.1],[219.0,168.0]],"c":"ax","w":1.8},{"t":"text","p":[204,173],"s":"0","size":14.5,"c":"ax"},{"t":"poly","pts":[[240,52],[262,52],[262,98],[240,98]],"c":"accent","w":3,"parte":"f"},{"t":"poly","pts":[[240,114],[262,114],[262,160],[240,160]],"c":"accent","w":3,"parte":"f"},{"t":"text","p":[282,40],"s":"equal?","size":14.5,"c":"force","a":"start","parte":"i"},{"t":"text","p":[282,60],"s":"twice per block","size":14.5,"c":"force","a":"start","parte":"i"},{"t":"text","p":[282,126],"s":"same sign?","size":14.5,"c":"accent","a":"start","parte":"f"},{"t":"text","p":[282,146],"s":"twice in all","size":14.5,"c":"accent","a":"start","parte":"f"}]}
---
$$\parte{i}{Z_8Z_7,\ Z_7Z_6,\ Z_5Z_4,\ Z_4Z_3,\ Z_2Z_1,\ Z_1Z_0}\qquad\parte{f}{X_8X_7X_6X_5X_4X_3,\ \ X_5X_4X_3X_2X_1X_0}$$

[i] six questions : the digits of neighbours, inside each block. They find an $X$
[f] two questions : the signs of two neighbouring blocks. A $Z$ in a block makes them different
:::

$X_8X_7X_6$ swaps $\ket{000}$ and $\ket{111}$: it is $+1$ on the block with the plus, $-1$ on the one with the minus. The product over two blocks is $+1$ if the signs are equal, and is silent about which it is: again, a question about the error that ignores the data.

::: legge Sufficiency of $X$ and $Z$ errors
Any operation on a qubit is written as

$$E=a\,I+b\,X+c\,Y+d\,Z,\qquad Y=iXZ.$$

A code that repairs $X$ and $Z$ on a qubit repairs every $E$ on that qubit.
:::

The reason is the same as for the rotations of the previous lesson. After $E$ the state is a superposition of four cases, with four different syndromes. The measurement chooses one, and from that moment the error **is** $I$, $X$, $Y$ or $Z$. The numbers $a,b,c,d$ decide only with what probability.

**How many qubits are needed, at least.** With $n$ qubits the errors to be told apart are $1+3n$: none, or one of the three types on one of the $n$. Each needs a space of its own, of two dimensions, to host the data.

::: legge Quantum Hamming bound
If a different syndrome corresponds to each error, we need

$$2\,(1+3n)\le2^n,$$

which is false up to $n=4$ and becomes an equality at $n=5$. The condition is called the **quantum Hamming bound**.
:::

A code with five qubits exists, and fills the space exactly. Shor's nine are more than necessary, and in exchange have simple questions. Those of the next lesson are seven.

::: metodo Correction procedure
1. Read the two questions of each block: $10$, $11$, $01$ point to the first, second, third qubit. Apply $X$.
2. Read the two questions between the blocks: by the same rule they point to a block. Apply $Z$ on any of its qubits.
3. A $Y$ lights both types of questions, and is repaired by itself with the two steps.
:::

::: approfondimento Origin of quantum codes
In $1995$ Shor's algorithm was a year old, and many considered it an elegant exercise: noise would destroy any computation before the end. Rolf Landauer suggested that articles on the subject carry a warning: the apparatus had little hope of working. Shor himself answered with the scheme of nine qubits. The next year Andrew Steane found one with seven, and two other groups the one with five. In less than a year a physics thought fragile had become, at least on paper, repairable.
:::

## The proofs {#dimostrazione}

**The four matrices are enough.** $I,X,Y,Z$ are four independent $2\times2$ matrices, and the space of those matrices has dimension four: every $E$ is a combination of them. $\square$

**The measurement separates the four cases.** Let $\ket\Psi$ be the protected state and $E$ an error on qubit $q$. $E\ket\Psi=a\ket\Psi+bX_q\ket\Psi+cY_q\ket\Psi+dZ_q\ket\Psi$. Each term is an eigenstate of all eight questions, with answers different from the others: no lights, only those in the block, both types, only those between the blocks. Measuring the questions projects onto one of them, without touching $\alpha$ and $\beta$, and the remedy brings it back to $\ket\Psi$. $\square$

**Noises too.** A [channel](unit:matrici-densita-e-canali-3) is a sum of operators $K_k$, and each is an $E$. If each term is repaired, the sum is repaired. $\square$

**The two kinds of question are compatible.** $X_8\cdots X_3$ and $Z_8Z_7$ share the qubits $8$ and $7$. On each $XZ=-ZX$, and the two signs cancel: they can be measured together. $\square$

## Worked examples {#esempi}

::: esempio Syndrome and correction of $Y_4$
Write the eight answers and the remedy for $Y_4$.

**The $X$ part.** Qubit $4$ is in the middle of the second block: answers $00\ 11\ 00$.

**The $Z$ part.** The second block has its sign reversed, different from the first and from the third: $11$.

**The remedy.** $X_4$, and $Z$ on a qubit of the second block, for example $Z_5$. The error $Y_4$ and the remedy together make $Z_4Z_5$, which on $\tfrac{\ket{000}\pm\ket{111}}{\sqrt2}$ has no effect.
:::

::: esempio Loss of a qubit
Someone removes qubit $4$ and puts any other in its place, without saying so. Is the data saved?

**The noise.** Replacing a qubit with a random one is equivalent to applying $I$, $X$, $Y$ or $Z$ with probability $\tfrac14$ each.

**The correction.** Each of the four cases is repaired, so the data comes back perfect.

**The reading.** If a whole qubit can be lost, no qubit by itself contains information about the data: its [density matrix](unit:matrici-densita-e-canali-2) is $\tfrac12I$ for every $\alpha$ and $\beta$.
:::

::: esempio Advantage of the nine-qubit code
Each qubit suffers an error with probability $p$, which is $X$, $Y$ or $Z$ equally often. The possible pairs of errors are $36\cdot9=324$, and $144$ deceive the code. What is the final error for $p=1\%$?

**The count.** A given pair of errors has probability $\bigl(\tfrac p3\bigr)^2$: in all $144\cdot\tfrac{p^2}9=16p^2$.

**The value.** $0.16\%$, six times less than the starting error. With $p=0.1\%$ the gain rises to sixty times.

**The boundary.** The square alone would put break-even at $\tfrac1{16}$. Counting also the cases with three or more errors, it lies around $8.5\%$: beyond it, protecting costs more than it yields.
:::

```python All the pairs of errors on the nine qubits
from itertools import combinations, product

BLOCKS = ((8, 7, 6), (5, 4, 3), (2, 1, 0))
POINTS_TO = {(1, 0): 0, (1, 1): 1, (0, 1): 2}
TYPES = {"X": (1, 0), "Z": (0, 1), "Y": (1, 1)}

def remains(errors):
    """What is left on the data after the remedy: flip, sign."""
    x, z = [0] * 9, [0] * 9
    for q, t in errors:
        x[q] ^= TYPES[t][0]
        z[q] ^= TYPES[t][1]
    for b in BLOCKS:
        s = (x[b[0]] ^ x[b[1]], x[b[1]] ^ x[b[2]])
        if any(s):
            x[b[POINTS_TO[s]]] ^= 1
    signs = [z[a] ^ z[b] ^ z[c] for a, b, c in BLOCKS]
    s = (signs[0] ^ signs[1], signs[1] ^ signs[2])
    if any(s):
        signs[POINTS_TO[s]] ^= 1
    # three reversed signs flip the data; a block all flipped changes its sign
    return signs[0], sum(x[b[0]] for b in BLOCKS) % 2

singles = [((q, t),) for q in range(9) for t in TYPES]
print("single errors repaired:", sum(remains(e) == (0, 0) for e in singles), "/", len(singles))
failures = {}
for a, b in combinations(range(9), 2):
    for t, u in product(TYPES, repeat=2):
        key = "".join(sorted(t + u))
        bad, all_pairs = failures.get(key, (0, 0))
        failures[key] = (bad + (remains(((a, t), (b, u))) != (0, 0)), all_pairs + 1)
for key, (bad, all_pairs) in sorted(failures.items()):
    print(f"{key}: {bad:3} out of {all_pairs}")
total = sum(bad for bad, _ in failures.values())
print("pairs that deceive:", total, "coefficient", total / 9)
>>> uscita
single errors repaired: 27 / 27
XX:   9 out of 36
XY:  18 out of 72
XZ:   0 out of 72
YY:  36 out of 36
YZ:  54 out of 72
ZZ:  27 out of 36
pairs that deceive: 144 coefficient 16.0
```

A flip and a sign together, on different qubits, are always repaired: the two types of questions work independently. Pairs of signs fail three times more often than pairs of flips.

## Common mistakes {#errori}

::: errore Unique identification of the error
The code gives back the right data. The name of the fault, at times, stays unknown. Different errors with the same effect share the syndrome and the remedy. Such a code is called *degenerate*, and it is an advantage.
:::

::: errore Number of correctable errors
The code repairs **one** arbitrary error. Some pairs are repaired by luck, others are not. To withstand two arbitrary errors a larger code is needed.
:::

::: errore Correction performed only once
The correction repairs the errors that have happened up to that moment, and a second later others arrive. The questions are repeated continuously, for the whole computation, and must be asked before the errors become two.
:::

## Exercises {#esercizi}

::: esercizio Interpretation of a complete syndrome [base]
The answers are $00\ 00\ 01$ inside the blocks and $00$ between the blocks. What remedy do you apply?
>>> soluzione
**The block.** The third, with qubits $2,1,0$: $2$ and $1$ equal, $1$ and $0$ different.
---
**The remedy.** $X_0$. No sign to correct.
:::

::: esercizio Phase error in the third block [base]
$Z_2$ takes place. Which lights go on? What remedy?
>>> soluzione
**The lights.** None inside the blocks. Between the blocks: first and second equal, second and third different, that is $01$.
---
**The remedy.** A $Z$ on $2$, on $1$ or on $0$: the effect is the same.
:::

::: esercizio Computation of the quantum Hamming bound [medio]
Check the inequality $2(1+3n)\le2^n$ for $n=3,4,5,7$. How many syndromes are left unused with seven qubits?
>>> soluzione
**The cases.** $n=3$: $20>8$. $n=4$: $26>16$. $n=5$: $32=32$. $n=7$: $44<128$.
---
**The syndromes.** With seven qubits and one datum there are $\tfrac{128}2=64$ syndromes, and single errors use $22$. The other $42$ correspond to pairs, a flip and a sign, which are repaired all the same.
:::

::: esercizio Correction of an unwanted $S$ gate [medio]
Qubit $3$ undergoes $S=\begin{pmatrix}1&0\\0&i\end{pmatrix}$. Write it as $aI+dZ$. With what probability do the questions signal an error?
>>> soluzione
**The coefficients.** $a+d=1$ and $a-d=i$: $a=\tfrac{1+i}2$, $d=\tfrac{1-i}2$.
---
**The probability.** $|d|^2=\tfrac12$. Half the time the measurement cancels $S$, half it completes it to $Z$, which is repaired. A phase shift of a quarter of a turn has disappeared in every case.
:::

::: esercizio Logical operators of the code [avanzato]
Prove that $\bar Z=X_8X_7X_6$ and $\bar X=Z_8Z_5Z_2$ act on the logical qubit as $Z$ and $X$, commute with all the questions and anticommute with each other.
>>> soluzione
**The action.** $X_8X_7X_6$ is $+1$ on $\ket{0_L}$ and $-1$ on $\ket{1_L}$: it is $Z$. $Z_8Z_5Z_2$ reverses the sign of all three blocks, and swaps $\ket{0_L}$ with $\ket{1_L}$: it is $X$.
---
**With the questions.** $\bar Z$ meets the $ZZ$ of the first block on two qubits: two minus signs, which cancel. $\bar X$ meets each question of six $X$ on two qubits, one per block: the same.
---
**With each other.** They share only qubit $8$: one minus sign, so $\bar X\bar Z=-\bar Z\bar X$. $\square$
:::

## Did you get it? {#domande}

::: domanda Discretisation of continuous errors
A qubit can be turned by any angle, lose energy, disappear. How many types of error must a code be able to repair?
( ) Three, one for each axis, with three separate codes. | Once $X$ and $Z$ are repaired, $Y$ is repaired by itself.
(x) Two, flip and sign. | $Y$ is their product, and all the rest a combination.
( ) Infinitely many, one for each angle. | Every error is a combination of four, and the measurement chooses one.
:::

::: domanda Pair of phase errors in the same block
$Z_8$ and $Z_7$ take place. What does the code do?
( ) It signals an error and repairs it badly. | No light goes on: the two signs cancel.
(x) It sees nothing, and the data is intact. | $Z_8Z_7$ is precisely one of the questions: the protected state does not feel it.
( ) It sees nothing, and the data is spoiled. | The data is intact, because the sign of the block is back to what it was.
:::

::: domanda Break-even threshold
The code with nine qubits has a final error of about $16p^2$. When does it make things worse?
( ) When $p$ is very small, because protection is useless. | Precisely there the gain is greatest.
( ) Never: more qubits means more protection. | The extra qubits are also extra targets.
(x) When $p$ exceeds a few per cent. | $16p^2$ reaches $p$ at $\tfrac1{16}$, and the full count at $8.5\%$: beyond it, the extra qubits bring more errors than they repair.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A sign reversal is a flip seen in the basis $\ket+,\ket-$.
- Every error on a qubit is a combination of $I,X,Y,Z$, and the measurement of the syndrome leaves one.
- Shor's nine qubits repair any one error with eight questions: six inside the blocks, two between the blocks.
- The minimum number of qubits for repairing any one error is five.
:::

**Before this lesson**: [The repetition code](unit:correzione-degli-errori-1); [Quantum channels](unit:matrici-densita-e-canali-3).

**After this lesson**: [The Steane code and stabilizers](unit:correzione-degli-errori-3).

**Further reading**: P. W. Shor, “Scheme for reducing decoherence in quantum computer memory”, 1995; R. Laflamme, C. Miquel, J. P. Paz, W. H. Zurek, “Perfect quantum error correcting code”, 1996; E. Knill, R. Laflamme, “Theory of quantum error-correcting codes”, 1997; N. D. Mermin, *Quantum Computer Science*, chapter 5.
