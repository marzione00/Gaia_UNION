---
unit: teletrasporto-e-codifica-superdensa-3
titolo: Fidelity and distillation
sottotitolo: What an imperfect pair is worth, and how to obtain a good one from many mediocre ones
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Value of an imperfect pair
The two halves of a pair have travelled through twenty kilometres of fibre, and have stayed a few milliseconds in a memory. A check says that the bond is still the right one eight times out of ten. Ada uses it for a [teleportation](unit:teletrasporto-e-codifica-superdensa-2). Is the result better than what she would get by measuring the state and telling over the phone the digit she read?
:::

We need a measure of how similar two states are, and a threshold beyond which the quantum bond gives something that the phone alone denies. Once the threshold is found a second question arises: with many mediocre pairs, can two distant people make a good one?

## The idea in words {#idea}

::: idea Two badly copied lists
Ada and Bruno have copied by hand the same long list of zeros and ones, and Bruno gets one digit in five wrong. Neither knows which ones. So they take the digits two by two, and each says over the phone only whether the sum of their two is even or odd. If the answers differ, there is a mistake, and they throw away both digits. If they coincide, they throw away the second and keep the first.
:::

A wrong digit survives only when its companion was wrong too: $0.04$ against $0.64$. Among those left the errors fall from $20\%$ to $6\%$. The list has become shorter, and more reliable than the hand that copied it.

The analogy has two limits.

- A digit can be wrong in one way only. An entangled pair can be wrong in three, and comparing digits uncovers two of them.
- The digits could be read and kept. Of the pairs one can read only the one that is sacrificed.

## The guided experiment {#esperimento}

In the section of the sphere the grey arrow is the sent state, the yellow one the state that arrived. The green oval gathers the arrivals of all the possible states. On the right the dashed line is what is obtained without any pair.

::: previsione Distillation round
Two pairs have fidelity $0.80$, with the defect shared equally among the three wrong bonds. Ada and Bruno make the comparison, the answers coincide, and one pair survives. What is its fidelity now?
( ) $0.94$, as for the digits of the lists.
( ) $0.64$: two defects add up.
(x) $0.84$.
( ) $0.80$: the telephone cannot improve a pair.
>>> esito
$0.84$. The comparison unmasks the swapped digits and is silent on the signs, which even spread from the sacrificed pair to the one kept. The gain is there, and it is slower than for the lists.
:::

::: laboratorio trasporto
{"vista":"fedelta","F":0.8,"stato":60,"giri":0,"scelte":[{"nome":"uniform defect","difetto":"bianco"},{"nome":"signs only","difetto":"fase"},{"nome":"swaps only","difetto":"scambio"}]}
---
Take the fidelity to $0.5$: where does the bar of the mean end up? Go back to $0.75$ and raise the rounds of distillation until you exceed $0.95$: how many starting pairs are needed for each? Then try the defects of a single kind: which states arrive unharmed?
:::

At $F=0.5$ the bar touches the dashed line. From $0.75$ seven rounds are needed, and almost five hundred pairs to get a single one.

## The formalism {#formalismo}

::: definizione Fidelity
The **fidelity** of a state $\rho$ with respect to a pure state $\ket\psi$ is the probability of finding it in $\ket\psi$ when it is measured in a basis that contains it:

$$F=\bra\psi\rho\ket\psi.$$

For a qubit with arrow $\vect r$ and a pure state with arrow $\vect n$ it is $\tfrac{1+\vect r\cdot\vect n}2$.
:::

For a pair the reference is $\ket{\Phi^+}$. Ada and Bruno can moreover shuffle the defect, applying to every pair two twin rotations, chosen by lot and announced over the phone: the fidelity stays, and the three wrong bonds become equally probable.

::: definizione Werner pair
A **Werner pair** of fidelity $F$ is the [mixture](unit:matrici-densita-e-canali-1) of $\ket{\Phi^+}$ with weight $F$ and of the other three Bell states with weight $\tfrac{1-F}3$ each. With $F=\tfrac14$ it is pure chance. It is entangled when $F>\tfrac12$.
:::

::: legge Mean fidelity of teleportation
With a pair that is a mixture of Bell states, of fidelity $F$, the mean fidelity over all the sent states is

$$\overline f=\frac{2F+1}3.$$

Without pairs the maximum is $\tfrac23$. The pair is useful if $F>\tfrac12$.
:::

::: lettura Usefulness threshold of a pair
{"w":420,"h":242,"items":[{"t":"line","p":[56.0,196.0,405.1,196.0],"c":"muted","w":1.4},{"t":"line","p":[56.0,196.0,56.0,36.0],"c":"muted","w":1.4},{"t":"line","p":[56.0,138.2,396.0,138.2],"c":"accent","w":2,"dash":"6 5","parte":"s"},{"t":"line","p":[56.0,182.7,396.0,49.3],"c":"force","w":3.4,"parte":"t"},{"t":"circle","p":[169.3,138.2,6],"c":"accent","parte":"s"},{"t":"circle","p":[396.0,49.3,6],"c":"force","parte":"t"},{"t":"line","p":[169.3,196.0,169.3,138.2],"c":"muted","w":1.4,"dash":"3 4"},{"t":"text","p":[56.0,214.0],"s":"0.25","size":14,"c":"muted"},{"t":"text","p":[169.3,214.0],"s":"0.5","size":14,"c":"muted"},{"t":"text","p":[282.7,214.0],"s":"0.75","size":14,"c":"muted"},{"t":"text","p":[396.0,214.0],"s":"1","size":14,"c":"muted"},{"t":"text","p":[34.0,187.7],"s":"1/2","size":14,"c":"muted"},{"t":"text","p":[34.0,143.2],"s":"2/3","size":14,"c":"muted"},{"t":"text","p":[34.0,54.3],"s":"1","size":14,"c":"muted"},{"t":"text","p":[394,124],"s":"without a pair","size":14.5,"c":"accent","a":"end","parte":"s"},{"t":"text","p":[262,66],"s":"teleportation","size":15,"c":"force","a":"end","parte":"t"},{"t":"text","p":[398,232],"s":"fidelity of the pair","size":14,"c":"muted","a":"end"}]}
---
$$\parte{t}{\overline f=\tfrac{2F+1}3}\;>\;\parte{s}{\tfrac23}\quad\Longleftrightarrow\quad F>\tfrac12$$

[t] $\overline f$ : the mean fidelity with the pair, from $\tfrac12$ for a random bond to $1$ for a perfect one
[s] $\tfrac23$ : measuring, phoning the digit and preparing again the state that was read
:::

The number $\tfrac23$ is the benchmark of every experiment. A teleportation with fidelity $0.80$ proves that there was a bond between the two places; one with fidelity $0.60$ could be imitated with a phone call.

**From many pairs to few.** Now the comparison between lists becomes a circuit. Ada and Bruno have two pairs. Each applies a CNOT between their own two qubits, with the first pair as control, and measures the qubit of the second.

::: metodo Entanglement distillation
1. Take two Werner pairs of fidelity $F>\tfrac12$.
2. Ada applies a CNOT from the first to the second on her side, Bruno does the same on his.
3. Each measures the qubit of the second pair and phones the digit.
4. Equal digits: the first pair is kept, and its defect is shuffled. Different digits: both are thrown away.
5. Repeat with the surviving pairs.
:::

::: legge Gain of one round
With $g=\tfrac{1-F}3$, the digits coincide with probability $p$ and the pair kept has fidelity $F'$:

$$p=F^2+2Fg+5g^2,\qquad F'=\frac{F^2+g^2}p.$$

For $F$ between $\tfrac12$ and $1$ one always has $F'>F$.
:::

Every round uses up on average $\tfrac2p$ pairs for each one it returns. Starting from $F=0.75$:

| Rounds | $0$ | $1$ | $2$ | $3$ | $5$ | $7$ | $9$ |
|---|---|---|---|---|---|---|---|
| $F$ | $0.750$ | $0.788$ | $0.827$ | $0.864$ | $0.923$ | $0.961$ | $0.981$ |
| Pairs for each | $1$ | $2.8$ | $7.3$ | $18$ | $101$ | $482$ | $2107$ |

The cost is high because the shuffling, at every round, turns errors of one kind into errors of all kinds. Later recipes avoid it: they alternate the check of the digits with that of the signs, and exceed $0.98$ in four rounds, with forty pairs instead of two thousand.

::: approfondimento Bound entanglement
Distillation dates from $1996$, by Bennett, Brassard, Popescu, Schumacher, Smolin and Wootters. Two years later the Horodecki family, a father and two sons, found states of systems larger than two qubits that are entangled and yet sterile: no quantity of copies, local gates and phone calls extracts a single good pair from them. It was called **bound** entanglement. The bond is there, it cost something to produce, and it stays locked inside. For two qubits the case is excluded: if they are entangled, they can be distilled.
:::

## The proofs {#dimostrazione}

**The mean fidelity.** With the pair in $\ket{\Phi^+}$ what arrives is $\ket\psi$. With the other Bell states $\ket\psi$ arrives with one extra $Z$, $X$ or $XZ$, and the fidelity is $z^2$, $x^2$ or $y^2$, where $(x,y,z)$ is the point of $\ket\psi$ on the sphere. Over the whole sphere the three squares have the same mean, and their sum is $1$: each is $\tfrac13$. So $\overline f=F+(1-F)\tfrac13=\tfrac{2F+1}3$, however the defect is shared. $\square$

**The telephone route.** Ada measures in the $0,1$ basis and phones the digit, Bruno prepares $\ket0$ or $\ket1$. With $P=\tfrac{1+z}2$ the fidelity is $P^2+(1-P)^2=\tfrac{1+z^2}2$, on average $\tfrac23$. No other measurement does better: Serge Massar and Sandu Popescu proved it in $1995$. $\square$

**The distillation round.** Every Bell state is described by two digits: $s$, which is $1$ if the sign is wrong, and $c$, which is $1$ if the digits are swapped. The two CNOTs copy the swap of the first pair onto the second, and the sign of the second onto the first:

$$(s_1,c_1),(s_2,c_2)\ \longrightarrow\ (s_1\oplus s_2,\,c_1),\ (s_2,\,c_1\oplus c_2).$$

The digits read on the second pair coincide when $c_1=c_2$. If $c_1=c_2=0$ each pair weighs $F+g$, if $c_1=c_2=1$ it weighs $2g$: so $p=(F+g)^2+(2g)^2=F^2+2Fg+5g^2$. The pair kept is right if moreover $s_1=s_2$: two perfect pairs, weight $F^2$, or two with only the sign wrong, weight $g^2$. $\square$

## Worked examples {#esempi}

::: esempio Teleportation with pair fidelity 0.8
Answer the initial question.

**The mean.** $\tfrac{2\cdot0.8+1}3=0.867$.

**The comparison.** The phone alone reaches $0.667$: the pair is useful. Over a hundred states checked one by one, the difference is twenty more recognised.
:::

::: esempio Reading an experiment
A group announces states teleported to a satellite with mean fidelity $0.80$. Which fidelity did the pairs have?

**The computation.** $F=\tfrac{3\overline f-1}2=\tfrac{2.4-1}2=0.70$.

**The reading.** Above $\tfrac12$, hence bonded. This estimate blames the pairs for the whole defect: part of it comes from Ada's measurement and from the source, and the pairs were better.
:::

::: esempio Computation of a distillation round
From $F=0.75$, compute $p$ and $F'$. How many pairs are left out of a thousand?

**The weights.** $g=\tfrac{0.25}3=0.0833$.

**The round.** $p=0.5625+0.1250+0.0347=0.7222$ and $F'=\tfrac{0.5625+0.0069}{0.7222}=0.7885$.

**The pairs.** A thousand pairs are five hundred comparisons: on average $361$ are left.
:::

```python Half a million pairs, round after round
import random

def shuffle(s, c, rng):
    """The defect, if any, becomes one of the three by lot."""
    return (0, 0) if (s, c) == (0, 0) else rng.choice([(1, 0), (0, 1), (1, 1)])

def round_(pairs, rng):
    kept = []
    for (s1, c1), (s2, c2) in zip(pairs[::2], pairs[1::2]):
        if c1 == c2:                                   # the two digits read coincide
            kept.append(shuffle(s1 ^ s2, c1, rng))
    return kept

rng = random.Random(1)
F = formula = 0.75
pairs = [(0, 0) if rng.random() < F else rng.choice([(1, 0), (0, 1), (1, 1)]) for _ in range(500_000)]
print("round  pairs    counted   formula")
for k in range(6):
    counted = pairs.count((0, 0)) / len(pairs)
    print(f"{k:4} {len(pairs):8}   {counted:.4f}    {formula:.4f}")
    g = (1 - formula) / 3
    formula = (formula**2 + g * g) / (formula**2 + 2 * formula * g + 5 * g * g)
    pairs = round_(pairs, rng)
>>> uscita
round  pairs    counted   formula
   0   500000   0.7510    0.7500
   1   180984   0.7891    0.7885
   2    68819   0.8266    0.8270
   3    27302   0.8645    0.8635
   4    11434   0.8953    0.8959
   5     4979   0.9225    0.9231
```

Every row has about a third of the pairs of the previous one. The fidelity rises slowly, then faster when the errors become rare.

## Common mistakes {#errori}

::: errore Fidelity of 50% thought mediocre
A Werner pair with $F=\tfrac12$ seems half good, and is worth nothing: two people with a telephone make it on their own, each preparing their own qubit according to agreed digits. The bond begins beyond that value.
:::

::: errore Distillation from unentangled pairs
Local gates and phone calls transform existing bonds, and create none. Starting from $F\le\tfrac12$ no recipe takes a Werner pair beyond $\tfrac12$.
:::

::: errore Check on a single state
A line that errs only on signs transmits $\ket0$ and $\ket1$ without defects. Whoever checks it with those two states declares it perfect. States in different directions of the sphere are needed, at least one per axis.
:::

## Exercises {#esercizi}

::: esercizio Mean fidelity of three pairs [base]
Compute $\overline f$ for pairs with $F=0.95$, $0.60$ and $0.45$. Which are worth using?
>>> soluzione
**The values.** $0.967$, $0.733$ and $0.633$.
---
**The choice.** The first two exceed $\tfrac23$. With the third it is better to measure and phone.
:::

::: esercizio Requirement on the pair [base]
An application requires teleportations with mean fidelity at least $0.99$. Which fidelity must the pairs have?
>>> soluzione
**The computation.** $F\ge\tfrac{3\cdot0.99-1}2=0.985$.
---
**The reading.** The error allowed on the pair is one and a half times that on the result: a third of the errors hits states that do not notice.
:::

::: esercizio Distillation of already good pairs [medio]
From $F=0.90$, compute $p$ and $F'$ after one round. By what factor does the error $1-F$ shrink? How many pairs are left out of a thousand?
>>> soluzione
**The round.** $g=0.0333$, $p=0.81+0.06+0.0056=0.8756$, $F'=\tfrac{0.8111}{0.8756}=0.9264$.
---
**The error.** From $0.100$ to $0.0736$: almost three quarters. For small errors the factor tends to $\tfrac23$, because the comparison uncovers two kinds of defect out of three and doubles the third.
---
**The pairs.** $500\cdot0.8756\approx438$.
:::

::: esercizio Defect of a single kind [medio]
The pairs are $\ket{\Phi^+}$ with probability $0.8$ and $\ket{\Phi^-}$ with probability $0.2$. What happens in one distillation round without shuffling? And if Ada and Bruno first apply an $H$ each to every qubit?
>>> soluzione
**Without $H$.** No swapped digits: the answers always coincide. The signs add up, and the pair kept is right with probability $0.64+0.04=0.68$: worse than before.
---
**With $H$.** $H\otimes H$ leaves $\ket{\Phi^+}$ as it is and takes $\ket{\Phi^-}$ to $\ket{\Psi^+}$: wrong signs become swaps, which the comparison sees. What is left is $\tfrac{0.64}{0.64+0.04}=0.941$.
---
**The reading.** It is the case of the badly copied lists. Knowing the kind of error is worth more than an extra round.
:::

::: esercizio Fixed points of distillation [avanzato]
Show that $F'-F$ has the same sign as $(1-F)(2F-1)(4F-1)$. What happens to a pair with $F=0.4$, round after round?
>>> soluzione
**The computation.** $p(F'-F)=F^2+g^2-F(F^2+2Fg+5g^2)$. Multiplying by $9$ and setting $3g=1-F$ gives $9F^2+(1-F)^2-9F^3-6F^2(1-F)-5F(1-F)^2$.
---
**The factorisation.** Expanding: $1-7F+14F^2-8F^3=(1-F)(2F-1)(4F-1)$. The three fixed points are $\tfrac14$, $\tfrac12$ and $1$.
---
**The case $0.4$.** Between $\tfrac14$ and $\tfrac12$ the sign is negative: the fidelity falls, and stops at $\tfrac14$, pure chance. Insisting with poor material makes it worse. $\square$
:::

## Did you get it? {#domande}

::: domanda Meaning of the two-thirds threshold
An experiment transfers states with mean fidelity $0.64$. What does it prove?
(x) Nothing that a phone call could not achieve. | Measuring and preparing again reaches $0.667$.
( ) That the pair was entangled, because $0.64>0.5$. | The right comparison is with $\tfrac23$.
( ) That Ada's measurement was faulty. | It could depend on many other parts.
:::

::: domanda Price of distillation
Why is the pair sacrificed at each round indispensable?
( ) It gives its own share of the bond to the first. | The bonds stay separate, and one only discovers where they are missing.
( ) It is used to teleport the first. | No state is transferred.
(x) It collects the swap of the first pair, and can be read without ruining the one that is kept. | The first pair cannot be measured directly without dissolving it.
:::

::: domanda Pairs of fidelity 0.45
Ada and Bruno have a million Werner pairs with $F=0.45$. How many good pairs can they obtain?
( ) About $450\,000$. | The fidelity does not count perfect pairs hidden among the others.
(x) None. | Below $\tfrac12$ the bond is missing, and local gates and phone calls do not create it.
( ) A few, after many rounds. | Every round makes them worse.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The fidelity is the probability of finding the desired state again, $\bra\psi\rho\ket\psi$.
- With a pair of fidelity $F$ teleportation has on average $\tfrac{2F+1}3$; without a pair the maximum is $\tfrac23$.
- A Werner pair is useful, and is entangled, when $F>\tfrac12$.
- Distillation sacrifices one pair to check another: fewer pairs, better ones.
- The comparison sees the swaps and ignores the signs; alternating the two checks saves many pairs.
:::

**Before this lesson**: [Teleportation of a state](unit:teletrasporto-e-codifica-superdensa-2); [Mixed states and the density matrix](unit:matrici-densita-e-canali-1).

**After this lesson**: [Entanglement swapping and repeaters](unit:teletrasporto-e-codifica-superdensa-4).

**Further reading**: C. H. Bennett and others, “Purification of noisy entanglement and faithful teleportation via noisy channels”, *Physical Review Letters*, 1996; D. Deutsch and others, “Quantum privacy amplification and the security of quantum cryptography over noisy channels”, *Physical Review Letters*, 1996; M. Horodecki, P. Horodecki, R. Horodecki, “Mixed-state entanglement and distillation: is there a bound entanglement in nature?”, *Physical Review Letters*, 1998.
