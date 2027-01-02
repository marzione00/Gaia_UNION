---
unit: misura-e-regola-di-born-3
titolo: State distinguishability and the Helstrom bound
sottotitolo: How little one can err, and what it costs to be certain
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Encoding of a bit in non-orthogonal states
Someone sends you a bit inside a single photon. If it is $0$, the photon is polarized at $0°$. If it is $1$, at $45°$. The two cases are equally frequent. You may use any instrument, just once. How often will you guess right? And if errors were forbidden, but you could answer “I don't know”?
:::

With two perpendicular directions the answer would always be right. With two equal directions one would be guessing. In between there is a precise limit, which no technology can overcome. This is why a quantum message can be protected, and it is why a quantum computer must bring its answers onto perpendicular states before reading them.

## The idea in words {#idea}

::: idea A cross between two needles
Two needles leave the same point and form a narrow angle. You have a rigid cross, with its two arms perpendicular, and you can only turn it. One arm is the answer “first”, the other the answer “second”. You would like the first arm on the first needle and the second on the second, but the cross is too wide. The best compromise puts it **astride** the needles, with each arm a little outside its own, by the same amount.
:::

The states of a single question are always perpendicular: this is the cross. The states that someone has prepared may form any angle. The error comes from this difference of shape.

The analogy has two limits.

- The needles are visible and the cross is adjusted by looking at them. Here the two possible states are known beforehand, and which of the two has arrived is discovered only from the answer.
- With needles one can try again. After a measurement the photon lies on an arm of the cross, and its initial angle is lost.

## The guided experiment {#esperimento}

The first attempt that comes to mind is to put the arm “first” exactly on the first state. If the other answer comes out, the photon was certainly the second.

::: previsione Error with the basis aligned to one state
With that choice, how often does one err on average?
( ) Never: one of the two answers is certain.
( ) $50\%$
(x) $25\%$
( ) $14.6\%$
>>> esito
The first state always gives the right answer. The second, at $45°$, gives the answer “first” half of the time, and that is an error. On average $\tfrac12\cdot0+\tfrac12\cdot\tfrac12=\tfrac14$. $14.6\%$ is the best that can be done, with another axis.
:::

::: laboratorio misura
{"vista":"distingui","apertura":45,"asse":-22.5}
---
The axis starts aligned with the first state. Turn it until the error is smallest: how does the cross stand with respect to the two states? Then narrow the angle to $20°$ and compare the minimum with a guess.
:::

The best position is symmetric: each arm is $22.5°$ from its state, on the outside. The two answers are then equally reliable, and neither is certain.

## The formalism {#formalismo}

Let $\ket{\psi_1}$ and $\ket{\psi_2}$ be the two possible states, and $c=|\braket{\psi_1}{\psi_2}|=\cos\vartheta$ their **overlap**, where $\vartheta$ is the angle between the two vectors.

::: legge Helstrom bound
If the two states arrive with probabilities $q_1$ and $q_2$, the smallest possible error is

$$E=\frac{1-\sqrt{1-4q_1q_2\,c^2}}2.$$

With $q_1=q_2=\tfrac12$ it becomes $E=\tfrac{1-\sin\vartheta}2$.
:::

::: lettura The cross astride
{"w":430,"h":196,"items":[{"t":"line","p":[210,176,153.4,39.3],"c":"muted","w":1.8,"dash":true,"parte":"m"},{"t":"line","p":[210,176,346.7,119.4],"c":"muted","w":1.8,"dash":true,"parte":"m"},{"t":"arrow","p":[210,176,210.0,48.0],"c":"accent","w":3.4,"parte":"a"},{"t":"arrow","p":[210,176,300.5,85.5],"c":"force","w":3.4,"parte":"b"},{"t":"poly","pts":[[210.0,130.0],[211.2,130.0],[212.4,130.1],[213.6,130.1],[214.8,130.3],[216.0,130.4],[217.2,130.6],[218.4,130.8],[219.6,131.0],[220.7,131.3],[221.9,131.6],[223.1,131.9],[224.2,132.3],[225.4,132.6],[226.5,133.1],[227.6,133.5],[228.7,134.0],[229.8,134.5],[230.9,135.0],[231.9,135.6],[233.0,136.2],[234.0,136.8],[235.1,137.4],[236.1,138.1],[237.0,138.8],[238.0,139.5],[238.9,140.3],[239.9,141.0],[240.8,141.8],[241.7,142.6],[242.5,143.5]],"c":"force2","w":2.2,"parte":"t"},{"t":"text","p":[234.0,112.7],"s":"ϑ","size":17,"c":"force2","i":true,"parte":"t"},{"t":"text","p":[214,36],"s":"first","size":15,"c":"accent","parte":"a"},{"t":"text","p":[328,80],"s":"second","size":15,"c":"force","parte":"b"},{"t":"text","p":[118,30],"s":"answer 1","size":14,"c":"muted","parte":"m"},{"t":"text","p":[386,110],"s":"answer 2","size":14,"c":"muted","parte":"m"}]}
---
$$E=\frac{1-\sin\parte{t}{\vartheta}}2=\sin^2\!\Bigl(45°-\frac{\parte{t}{\vartheta}}2\Bigr)$$

[a] first : one of the two states that may arrive
[b] second : the other
[t] $\vartheta$ : the angle between the two vectors: $90°$ for perpendicular states
[m] the two answers : perpendicular arms, each at $45°-\tfrac\vartheta2$ from its state
:::

**Answering “I don't know”.** Whoever would rather stay silent than be wrong can use an instrument with **three** answers: “first”, “second”, “I don't know”. The first two are always true. The price is the frequency of the third.

::: legge Unambiguous discrimination
With equally probable states, the largest share of certain answers is $1-c$. “I don't know” occurs with frequency $c=\cos\vartheta$.
:::

| $\vartheta$ | smallest error | certain answers |
|---|---|---|
| $20°$ | $32.9\%$ | $6.0\%$ |
| $45°$ | $14.6\%$ | $29.3\%$ |
| $60°$ | $6.7\%$ | $50\%$ |
| $90°$ | $0$ | $100\%$ |

An instrument with three answers for a single qubit seems impossible, because a basis of the plane has two vectors. We add an auxiliary qubit in $\ket0$, let a gate act on both, and measure the pair, which has four answers.

**Having more copies.** If the same state arrives $n$ times, the overall state is a tensor product, and the overlap becomes $c^n$: it tends to zero, and the two cases become perpendicular for all practical purposes. The error falls exponentially. This is why the properties of a state are learnt from many copies, and never from a single one.

::: approfondimento Application to key distribution
In the distribution of secret keys whoever intercepts a photon must work out which of four states it is in. With the axis at $22.5°$, between the two bases used, the bit is guessed $85$ times out of $100$, as in this lesson. And after measuring it a new one must be sent, which bears the marks of that axis. The receiver notices from the errors. The security rests on a theorem of geometry; in ordinary systems it rests on a calculation that is hard to carry out.
:::

## The proofs {#dimostrazione}

**The error as the axis varies.** Any two states lie in a plane, and by choosing the phases they can be drawn as two real vectors at distance $\vartheta$. Let $x$ be the angle between the arm “first” and the first state, on the outside. The first state errs with probability $\sin^2x$. The second forms with the arm “first” the angle $\vartheta+x$, and errs with probability $\cos^2(\vartheta+x)$. With even cases

$$E(x)=\tfrac12\bigl(\sin^2x+\cos^2(\vartheta+x)\bigr)=\tfrac12\bigl(1-\sin\vartheta\,\sin(\vartheta+2x)\bigr).$$

The minimum is at $\vartheta+2x=90°$, that is $x=45°-\tfrac\vartheta2$, and equals $\tfrac{1-\sin\vartheta}2$. $\square$

**Why a more complicated instrument does not help.** Adding auxiliary qubits and gates means measuring in a larger space. There the two states are still two vectors with the same inner product, because gates preserve it. The answers are grouped into “first” and “second”, that is into two projectors $P$ and $I-P$. The probability of guessing is $\tfrac12\bigl(1+\bra{\psi_1}P\ket{\psi_1}-\bra{\psi_2}P\ket{\psi_2}\bigr)$, and for any projector that difference is at most $\sin\vartheta$. $\square$

**Certainty has a limit.** A gate with an auxiliary takes $\ket{\psi_1}$ to $\sqrt s\,\ket{\text{1}}+\sqrt{1-s}\,\ket{\text{0}}$ and $\ket{\psi_2}$ to $\sqrt s\,\ket{\text{2}}+\sqrt{1-s}\,\ket{\text{0}}$, where $\ket{\text{0}}$ is the outcome “I don't know”. The inner product must stay $c$, and here it is $1-s$. So $s=1-c$. $\square$

## Worked examples {#esempi}

::: esempio Three discrimination strategies
For the two states at $45°$ of the problem, compare three behaviours on $1000$ photons: aligned cross, best cross, three answers.

**Aligned.** $750$ right answers and $250$ wrong. A quarter of the answers, those saying “second”, is certain.

**Best.** $\tfrac{1-\sin45°}2\approx 0.146$: $854$ right and $146$ wrong, without knowing which.

**Three answers.** $1-\cos45°\approx 0.293$: $293$ certain answers, $707$ “I don't know”, no errors.

**The reading.** Which is best depends on how much an error costs and how much a silence costs.
:::

::: esempio Individual and collective measurements
Five equal photons arrive for the same bit. They can be measured one by one, each with the best cross, taking a majority vote. Or a single measurement is made on the whole set. How often does one err in the two cases?

**By majority.** At least three errors out of five are needed, each with probability $0.146$: the sum is about $2.5\%$.

**All together.** $c=\cos^545°\approx 0.177$, and $E=\tfrac{1-\sqrt{1-0.177^2}}2\approx 0.8\%$.

**The reading.** The collective measurement errs three times less. It requires gates among the five photons, and questions the group about a property that none of them has alone.
:::

::: esempio States with unequal prior probabilities
With the same states, the first arrives $80\%$ of the time. What is the smallest error? And answering always “first”?

**The minimum.** $4q_1q_2c^2=4\cdot0.8\cdot0.2\cdot0.5=0.32$, so $E=\tfrac{1-\sqrt{0.68}}2\approx 8.8\%$.

**Without measuring.** $20\%$.

**The reading.** The best axis moves closer to the more frequent state. It is the same logic with which a doctor takes account of how rare a disease is.
:::

```python Looking for the best axis
from math import cos, pi, sin, sqrt

def error(opening, x, q=0.5):
    # x: angle between the arm “first” and the first state, outside
    return q * sin(x) ** 2 + (1 - q) * cos(opening + x) ** 2

axes = [k * pi / 3600 for k in range(1801)]
print("angle   axis    error   formula")
for degrees in (10, 30, 45, 60, 80):
    a = degrees * pi / 180
    x = min(axes, key=lambda x: error(a, x))
    print(f"{degrees:6} {x * 180 / pi:5.1f} {error(a, x):8.4f} {(1 - sin(a)) / 2:9.4f}")

print("copies  error")
for n in (1, 2, 5, 10, 20):
    print(f"{n:5} {(1 - sqrt(1 - cos(pi / 4) ** (2 * n))) / 2:8.4f}")
>>> uscita
angle   axis    error   formula
    10  40.0   0.4132    0.4132
    30  30.0   0.2500    0.2500
    45  22.5   0.1464    0.1464
    60  15.0   0.0670    0.0670
    80   5.0   0.0076    0.0076
copies  error
    1   0.1464
    2   0.0670
    5   0.0079
   10   0.0002
   20   0.0000
```

The search tries $1801$ axes and recovers the formula. The axis is always at $45°-\tfrac\vartheta2$. With twenty copies the error is below one in a million, and rounds to zero.

## Common mistakes {#errori}

::: errore Limit attributed to detector imperfection
The Helstrom bound holds for perfect instruments. A real detector does worse, an ideal one reaches it, and none beats it. The uncertainty lies in the states, and it is the same for everyone.
:::

::: errore Repeated measurements on the same photon
After the first measurement the photon lies on the chosen axis, and any further question concerns that axis. To gain information more copies prepared afresh are needed.
:::

::: errore Different states believed distinguishable
Two states at $1°$ are different, and over billions of copies they give different frequencies. With a single copy the probability of guessing is $50.9\%$. Only perpendicular states can be told apart with certainty.
:::

## Exercises {#esercizi}

::: esercizio Minimum error for states 30 degrees apart [base]
Two equally probable states form an angle of $30°$. What is the smallest error? How many certain answers, at most, with the three-answer instrument?
>>> soluzione
**The error.** $\tfrac{1-\sin30°}2=\tfrac{1-0.5}2=25\%$.
---
**The certain answers.** $1-\cos30°\approx 13.4\%$.
:::

::: esercizio Orientation of the optimal measurement [base]
Two states are at $0°$ and at $60°$. At what angles must the two arms of the best measurement be placed? With what probability does each state give the right answer?
>>> soluzione
**The arms.** Each at $45°-30°=15°$ from its state, on the outside: $-15°$ and $75°$, which are perpendicular.
---
**The probability.** $\cos^215°\approx 93.3\%$ for both.
:::

::: esercizio Minimum angle for a given error [medio]
You want to write a bit in a photon so that the reader errs less than once in a hundred, with two even cases. How large must the angle be at least? Why then not always use $90°$?
>>> soluzione
**The angle.** $\tfrac{1-\sin\vartheta}2<0.01$ gives $\sin\vartheta>0.98$, that is $\vartheta>78.5°$.
---
**Why not.** At $90°$ an interceptor also reads without errors, and can send on a perfect copy. Two close states make life hard for the reader and for the spy.
:::

::: esercizio Number of copies for a given error [medio]
Two states form an angle of $20°$. How many copies are needed, measured together, for the error to fall below $1\%$?
>>> soluzione
**The condition.** $\sqrt{1-c^{2n}}>0.98$, that is $c^{2n}<1-0.9604=0.0396$, with $c=\cos20°\approx0.9397$.
---
**The number.** $n>\tfrac{\ln0.0396}{2\ln0.9397}\approx 26$.
---
**The comparison.** With one copy the error was $32.9\%$.
:::

::: esercizio Helstrom bound with generic probabilities [avanzato]
With probabilities $q_1$ and $q_2$ the error is $E(x)=q_1\sin^2x+q_2\cos^2(\vartheta+x)$. Rewrite it with double angles and find the minimum. Check that for $q_1=1$ it is zero. What is $x$ when $q_1$ is much larger than $q_2$?
>>> soluzione
**Double angles.** $E=\tfrac12\bigl(1-[q_1\cos2x-q_2\cos(2x+2\vartheta)]\bigr)$.
---
**The minimum.** The square bracket is a single oscillation in $2x$, of amplitude $\sqrt{q_1^2+q_2^2-2q_1q_2\cos2\vartheta}$. With $q_1+q_2=1$ and $\cos2\vartheta=2c^2-1$ it becomes $\sqrt{1-4q_1q_2c^2}$: this is the Helstrom bound.
---
**The extreme cases.** With $q_1=1$ and $q_2=0$ we get $E=0$. If $q_1$ is much larger the maximum of $\cos2x$ dominates, and $x$ goes to zero: the arm aligns with the frequent state.
:::

## Did you get it? {#domande}

::: domanda Impossibility of certain discrimination
A colleague claims to have an instrument that tells $\ket0$ from $\ket+$ without errors and without “I don't know”, on a single qubit. What do you think?
(x) That it is impossible, because the two states have a nonzero inner product. | Only perpendicular states give answers that always differ.
( ) That it is expensive. | No expense overcomes a geometric constraint.
( ) That it works only at low temperature. | The bound holds for ideal instruments.
:::

::: domanda Invariance of the angle under unitary gates
Before measuring, the same well-chosen unitary gate is applied to the two states. Can the smallest error fall?
( ) Yes, but only with a gate on several qubits. | Even with an auxiliary the inner product stays the same.
(x) No: the gate turns the two states together. | It is useful for convenience, because it lets us choose which axis to measure.
( ) Yes, if the gate moves them apart. | A gate preserves inner products, and so angles.
:::

::: domanda Role of unambiguous discrimination
With two states at $60°$, on $1000$ photons the three-answer instrument gives $500$ “I don't know”. What are the other $500$ answers like?
( ) Half right. | Someone guessing would have this share.
( ) $93\%$ right. | That is the share of the best two-answer measurement.
(x) All right. | This is the purpose of the instrument: it is silent in every doubtful case.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Two states can be told apart with certainty only if they are perpendicular.
- With even cases the smallest error is $\tfrac{1-\sin\vartheta}2$, reached by placing the cross astride the two states.
- By accepting “I don't know”, always true answers come with frequency $1-\cos\vartheta$.
- More copies make the states almost perpendicular: the overlap becomes $c^n$.
- No gate, and no detector, can move two states further apart.
:::

**Before this lesson**: [The Born rule](unit:misura-e-regola-di-born-2); [Trees, tables, likelihood ratios](unit:probabilita-e-teorema-di-bayes-3).

**After this lesson**: [The no-cloning theorem](unit:misura-e-regola-di-born-4); [Choice of the threshold and the ROC curve](unit:classificazione-3).

**Further reading**: C. W. Helstrom, *Quantum Detection and Estimation Theory*, 1976; S. M. Barnett, S. Croke, “Quantum state discrimination”, 2009; M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, section 2.2.
