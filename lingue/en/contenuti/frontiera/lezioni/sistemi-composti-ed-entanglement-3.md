---
unit: sistemi-composti-ed-entanglement-3
titolo: Correlations at a distance and Bell's inequality
sottotitolo: Answers that agree in every direction, and no message
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Correlations from shared instructions
A factory ships a box to Ada, in Trieste, and one to Bruno, in Palermo. Ada opens hers and finds a right-hand glove: she knows at once that Bruno's is a left-hand one. No mystery, it was decided at the factory. With a pair of entangled qubits something very similar happens: if the two instruments are turned the same way, the answers are always equal. Was everything decided at the factory this time too?
:::

The difference hides in the word “turned”. A glove has a single property, a qubit answers infinitely many questions. As long as Ada and Bruno ask the same question gloves are enough. When they ask **different** questions, the agreement between the answers has a precise shape, and no glove factory can copy it.

## The idea in words {#idea}

::: idea Two compasses without a north
Imagine two twin compasses, in two cities. Left to themselves they point nowhere. When Ada asks hers “north or south?”, it chooses at random. If then Bruno asks the same question, his gives the same answer. If Bruno asks “east or west?”, the answer has nothing to do with Ada's. For questions in between, the agreement is in between.
:::

Each of the two, alone, sees a compass gone mad. The pattern appears when they meet and put their notebooks side by side.

The analogy has two limits.

- Two twin compasses suggest an invisible wire between the cities. No experiment on the answers of one alone can reveal what the other is doing: a wire, if any, would stay silent.
- One can say “first Ada, then Bruno”, though the order is a convenience of the story. The probabilities are the same in the other order, and for two measurements far enough apart there is not even a “first” equal for everyone.

## The guided experiment {#esperimento}

The pair is $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. Each instrument has a dial: the angle is the one on the sphere, in the plane containing the $z$ and $x$ axes.

::: previsione Agreement between rotated instruments
With parallel instruments the answers are equal in $100\%$ of cases, with opposite instruments in $0\%$. If there are $60°$ between the two?
( ) $66.7\%$: sixty degrees are a third of the way.
(x) $75\%$
( ) $50\%$
( ) $100\%$
>>> esito
After Ada's answer Bruno's qubit lies on her axis, and his instrument, turned by $60°$, agrees with probability $\tfrac{1+\cos60°}2=75\%$. The first answer, the proportional one, is what very well-made gloves would do.
:::

::: laboratorio coppie
{"vista":"lontani","alfa":0,"beta":60}
---
Turn Bruno's instrument: which numbers change, and which stay still? Then turn both by the same amount: what happens to the agreement?
:::

The shares of Ada and of Bruno, taken alone, stay at $50\%$ whatever the other does. The agreement depends only on the difference between the two angles.

## The formalism {#formalismo}

Let us count $+1$ and $-1$ for the two answers of each. The **correlation** is the mean of the product: how often they are equal, minus how often they differ.

::: legge Correlations of a Bell pair
For $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$, with instruments turned by $\alpha$ and $\beta$ in the $z$, $x$ plane,

$$E(\alpha,\beta)=\cos(\alpha-\beta),\qquad P(\text{equal})=\frac{1+\cos(\alpha-\beta)}2.$$
:::

::: legge No-communication theorem
The probabilities of Bruno's answers are the same whatever Ada does: measuring in one direction, in another, applying a gate, doing nothing. This is the **no-communication theorem**.
:::

The second law holds for every state, and reconciles entanglement with relativity: the bond is there, and nobody can use it as a telephone.

**What if it were decided at the factory?** Let us try to build better gloves. In each box we put a hidden arrow, the same in both, chosen at random. The instrument answers $+$ if the arrow is on the side of its axis, $-$ otherwise. With parallel instruments the answers are always equal, and each alone sees a coin: two rules out of two. But at an angle $\theta$

$$E_{\text{arrows}}=1-\frac{2\theta}{180°}.$$

::: lettura Two curves that touch three times
{"w":430,"h":196,"items":[{"t":"line","p":[56.0,104,413.2,104],"c":"muted","w":1.4},{"t":"line","p":[56.0,183.2,56.0,21.2],"c":"muted","w":1.4},{"t":"line","p":[141.5,100,141.5,108],"c":"muted","w":1.4},{"t":"text","p":[141.5,124],"s":"45°","size":13,"c":"muted"},{"t":"line","p":[227.0,100,227.0,108],"c":"muted","w":1.4},{"t":"text","p":[227.0,124],"s":"90°","size":13,"c":"muted"},{"t":"line","p":[312.5,100,312.5,108],"c":"muted","w":1.4},{"t":"text","p":[312.5,124],"s":"135°","size":13,"c":"muted"},{"t":"line","p":[398.0,100,398.0,108],"c":"muted","w":1.4},{"t":"text","p":[398.0,124],"s":"180°","size":13,"c":"muted"},{"t":"text","p":[44.0,37],"s":"1","size":14,"c":"muted"},{"t":"text","p":[42.0,181],"s":"−1","size":14,"c":"muted"},{"t":"line","p":[56.0,32,398.0,176],"c":"accent","w":2.8,"parte":"c"},{"t":"poly","pts":[[56.0,32.0],[61.7,32.1],[67.4,32.4],[73.1,32.9],[78.8,33.6],[84.5,34.5],[90.2,35.5],[95.9,36.8],[101.6,38.2],[107.3,39.8],[113.0,41.6],[118.7,43.6],[124.4,45.8],[130.1,48.0],[135.8,50.5],[141.5,53.1],[147.2,55.8],[152.9,58.7],[158.6,61.7],[164.3,64.8],[170.0,68.0],[175.7,71.3],[181.4,74.7],[187.1,78.2],[192.8,81.8],[198.5,85.4],[204.2,89.0],[209.9,92.7],[215.6,96.5],[221.3,100.2],[227.0,104.0],[232.7,107.8],[238.4,111.5],[244.1,115.3],[249.8,119.0],[255.5,122.6],[261.2,126.2],[266.9,129.8],[272.6,133.3],[278.3,136.7],[284.0,140.0],[289.7,143.2],[295.4,146.3],[301.1,149.3],[306.8,152.2],[312.5,154.9],[318.2,157.5],[323.9,160.0],[329.6,162.2],[335.3,164.4],[341.0,166.4],[346.7,168.2],[352.4,169.8],[358.1,171.2],[363.8,172.5],[369.5,173.5],[375.2,174.4],[380.9,175.1],[386.6,175.6],[392.3,175.9],[398.0,176.0]],"c":"force","w":3.2,"parte":"q"},{"t":"line","p":[141.5,68.0,141.5,53.1],"c":"force3","w":4,"parte":"d"},{"t":"text","p":[181.4,52.2],"s":"two qubits","size":15,"c":"force","a":"start","parte":"q"},{"t":"text","p":[242.2,160.2],"s":"hidden arrows","size":15,"c":"accent","a":"end","parte":"c"}]}
---
$$\parte{q}{\cos\theta}\qquad\text{against}\qquad\parte{c}{1-\frac{2\theta}{180°}}$$

[q] two qubits : almost flat at the start: small angles cost very little agreement
[c] hidden arrows : a straight line: every degree costs the same
[d] the difference : at $45°$ it is $0.71-0.5$, clearly visible in an experiment
:::

Can a cleverer factory be invented, with more complicated instructions? John Bell, in $1964$, proved that none works. The argument fits in three angles, and we do it now.

::: legge Bell inequality with three angles
If the answers to three questions are already written in the boxes, the same in both, then

$$P(\text{different};\,0°,90°)\ \le\ P(\text{different};\,0°,45°)+P(\text{different};\,45°,90°).$$

With qubits the left-hand side is $50\%$, the right-hand side $2\cdot14.64\%\approx29.3\%$.
:::

Half against less than a third. The answers cannot all be written beforehand, unless one box knows which question is being asked of the other.

::: approfondimento Assumptions of Bell's theorem
Bell uses two reasonable assumptions. The first: the answers were determined before the question. The second: what Ada does has no instant influence on what happens at Bruno's. Together they give the inequality, and nature violates it. At least one of the two must be dropped, and physicists hold different opinions as to which. The experiment does not choose for them.
:::

## The proofs {#dimostrazione}

**The correlation.** Let us turn both qubits by the same angle in the real plane. The table of the pair is $\tfrac1{\sqrt2}I$, and becomes $\tfrac1{\sqrt2}R\,I\,R^{\mathsf T}=\tfrac1{\sqrt2}I$: it stays the same. So only the difference $\theta=\alpha-\beta$ counts, and Ada can be put at $0°$. If she gets $+$, Bruno has $\ket0$, and his instrument at $\theta$ answers $+$ with probability $\tfrac{1+\cos\theta}2$. If she gets $-$, Bruno has $\ket1$ and answers $-$ with the same probability. $\square$

**No-communication theorem.** Let $\ket\Psi=\sum_xa_x\ket{x}\ket{\phi_x}$ with $x$ Ada's answer in any basis. The probability that Bruno answers $k$ is $\sum_x|a_x|^2|\braket{b_k}{\phi_x}|^2$, that is the squared length of $(I\otimes\bra{b_k})\ket\Psi$. This last expression does not contain Ada's basis. $\square$

**Bell inequality with three angles.** Every pair of boxes contains three answers, for $0°$, $45°$ and $90°$. If those for $0°$ and $90°$ differ, the one for $45°$ differs from at least one of the two. So every pair that counts on the left also counts on the right. And since the two boxes have the same instructions, each share is measured by asking one angle of Ada and the other of Bruno. $\square$

## Worked examples {#esempi}

::: esempio Number of pairs for the test
At $60°$ the qubits agree in $75\%$ of cases, the hidden arrows in $66.7\%$. How many pairs are needed for the difference to exceed three typical errors?

**The error.** With $n$ pairs the frequency fluctuates by $\sqrt{\tfrac{0.75\cdot0.25}n}\approx\tfrac{0.433}{\sqrt n}$.

**The condition.** $\tfrac{3\cdot0.433}{\sqrt n}<0.0833$ gives $n>243$.

**The reading.** A few hundred pairs, if the source and the detectors are good. The hard part is having them good and far apart.
:::

::: esempio Impossibility of signalling
Ada wants to send a bit to Bruno: for $0$ she measures along $z$, for $1$ along $x$. Bruno always measures along $z$. What does he see in the two cases?

**Ada along $z$.** Bruno has $\ket0$ or $\ket1$, evenly: $+$ half of the time.

**Ada along $x$.** Bruno has $\ket+$ or $\ket-$, evenly, and along $z$ each gives $+$ half of the time.

**The reading.** Two different stories, the same coin. If Bruno could copy his qubit, a thousand copies would tell the two cases apart: the ban on copying and the ban on telephoning hold each other up.
:::

::: esempio Violation with partial entanglement
With $\sqrt{0.9}\,\ket{00}+\sqrt{0.1}\,\ket{11}$, what is the correlation if the two instruments are both along $z$? And if they are both along $x$?

**Along $z$.** Always equal: $E=1$, and Ada alone reads $+$ in $90\%$ of cases.

**Along $x$.** $X\otimes X$ swaps $\ket{00}$ and $\ket{11}$: $E=2\sqrt{0.9\cdot0.1}=0.6$, which is exactly the bond $C$.

**The reading.** Agreement in just one direction is given by gloves too. Entanglement shows in the agreement that remains on changing direction.
:::

```python Gloves against qubits
from math import cos, pi
from random import Random

r = Random(9)

def gloves(theta):
    # the same hidden arrow in the two boxes
    arrow = r.uniform(0, 2 * pi)
    return (cos(arrow) > 0) == (cos(arrow - theta) > 0)

def qubit(theta):
    # after Ada's answer, Bruno agrees with probability (1 + cos) / 2
    return r.random() < (1 + cos(theta)) / 2

print("degrees  gloves  qubits")
different = {}
for degrees in (0, 45, 60, 90, 180):
    n, t = 20000, degrees * pi / 180
    g, q = (sum(f(t) for _ in range(n)) / n for f in (gloves, qubit))
    different[degrees] = (1 - g, 1 - q)
    print(f"{degrees:5} {g:7.3f} {q:7.3f}")

for k, name in enumerate(("gloves", "qubits")):
    a, b = different[90][k], 2 * different[45][k]
    print(f"{name:7} {a:.3f} against {b:.3f}")
>>> uscita
degrees  gloves  qubits
    0   1.000   1.000
   45   0.750   0.854
   60   0.669   0.747
   90   0.500   0.501
  180   0.000   0.000
gloves  0.500 against 0.499
qubits  0.499 against 0.293
```

The last two lines contain the inequality of the three angles: on the left the different answers at $90°$, on the right twice those at $45°$. The gloves sit on the edge, the qubits violate it by far.

## Common mistakes {#errori}

::: errore Correlation interpreted as a signal
One often reads that on measuring one qubit the other “changes instantly”. What changes is what Ada can predict about Bruno. The frequencies Bruno observes stay identical, and to discover the correlation the two must exchange the results by ordinary means.
:::

::: errore Comparison limited to parallel axes
With parallel instruments gloves and qubits behave in the same way, and there seems to be nothing to explain. The whole difference is at the intermediate angles: Einstein, Podolsky and Rosen looked at the extreme cases, Bell at those in between.
:::

::: errore Common sign for all Bell states
With $\tfrac{\ket{01}-\ket{10}}{\sqrt2}$ parallel instruments always give **opposite** answers, and $E=-\cos(\alpha-\beta)$. Many books use that pair: before comparing a sign check the state.
:::

## Exercises {#esercizi}

::: esercizio Angle from the frequency of agreement [base]
On $400$ pairs Ada and Bruno have equal answers $342$ times. What is the correlation? What angle, roughly, is there between the instruments, if the pair is that of the lesson?
>>> soluzione
**The correlation.** $\tfrac{342-58}{400}=0.71$.
---
**The angle.** $\arccos0.71\approx 45°$.
:::

::: esercizio Invariance under common rotations [base]
Ada is at $20°$ and Bruno at $110°$. With what probability are the answers equal? And if both add $35°$?
>>> soluzione
**The difference** is $90°$: $\tfrac{1+0}2=50\%$.
---
**After the rotation** the difference is the same, and so is the probability.
:::

::: esercizio Inequality with angles of 60 degrees [medio]
Redo the inequality with the angles $0°$, $60°$ and $120°$. What are the two sides for the qubits? And for the hidden arrows?
>>> soluzione
**The qubits.** Different answers: $\tfrac{1-\cos60°}2=25\%$ and $\tfrac{1-\cos120°}2=75\%$. The inequality would require $75\%\le50\%$: violated.
---
**The arrows.** $\tfrac{60}{180}=33.3\%$ and $\tfrac{120}{180}=66.7\%$: $66.7\%\le66.7\%$, satisfied at the limit.
:::

::: esercizio Noise threshold for the violation [medio]
A source emits the right pair with probability $w$, and otherwise two qubits that answer at random. What is the correlation? For what $w$ does the inequality of the three angles, at $0°$, $60°$, $120°$, stop being violated?
>>> soluzione
**The correlation.** The random pairs have mean zero: $E=w\cos\theta$.
---
**The inequality.** $\tfrac{1+w/2}2\le2\cdot\tfrac{1-w/2}2$, that is $1+\tfrac w2\le2-w$, so $w\le\tfrac23$.
---
**A caution.** The argument of the three angles assumes answers that are always equal with parallel instruments, and with noise they no longer are. This is why real experiments use the version with four angles of the next lesson.
:::

::: esercizio Proof of no signalling [avanzato]
Ada applies any gate $U$ to her qubit, and Bruno measures in a basis $\ket{b_k}$. Starting from a table $M$, write the amplitudes after the gate and show that the probability of each of Bruno's answers stays the same. Where is it used that $U$ is unitary?
>>> soluzione
**The table** becomes $UM$. Bruno's answer $k$ selects the vector $M\bar b_k$, which becomes $UM\bar b_k$.
---
**The probability** is the squared length of that vector, and $U$ preserves lengths.
---
**Unitarity** is needed exactly here. With an arbitrary matrix, for instance one that shortens $\ket0$, Ada would change Bruno's frequencies and could telephone him. Linearity, unitarity and the absence of messages are parts of the same mechanism.
:::

## Did you get it? {#domande}

::: domanda Local statistics and distant choices
Halfway through the series Ada stops measuring and goes home. How does Bruno's notebook change?
(x) It stays as before, and goes on filling with $+$ and $-$ evenly. | His probabilities are independent of what Ada does.
( ) The answers all become the same. | Nothing fixes his qubit on one answer.
( ) The answers become more random. | They were already as random as can be.
:::

::: domanda Insufficiency of two axes alone
Why is comparing instruments at $0°$ and $90°$ alone not enough to rule out hidden instructions?
( ) Because more than two qubits are needed. | Two qubits and an intermediate angle are enough.
( ) Because at $90°$ the detectors are less precise. | Precision does not depend on the angle.
(x) Because $100\%$, $50\%$ and $0\%$ are also obtained with hidden arrows. | The two curves coincide at $0°$, $90°$ and $180°$.
:::

::: domanda Time order of the measurements
An astronaut rushing by sees Bruno measure before Ada. The probabilities of the answers, according to the astronaut?
( ) They are different, because Bruno chooses first. | The calculation is symmetric in the two.
( ) They are equal only with parallel instruments. | They hold for every angle.
(x) They are the same. | The table of the four probabilities contains no order.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With a Bell pair the answers are equal with probability $\tfrac{1+\cos\theta}2$, where $\theta$ is the angle between the instruments.
- Each, alone, sees a coin, whatever the other does: no message.
- Instructions hidden in the boxes would give at best an agreement that falls in proportion to the angle.
- At $0°$, $45°$ and $90°$ the qubits violate the inequality of the three angles: $50\%$ against $29.3\%$.
- Answers already written and no influence at a distance: at least one of the two ideas is false.
:::

**Before this lesson**: [Separable and entangled states](unit:sistemi-composti-ed-entanglement-2); [Events, rules, independence](unit:probabilita-e-teorema-di-bayes-2).

**After this lesson**: [The CHSH inequality](unit:sistemi-composti-ed-entanglement-4).

**Further reading**: J. S. Bell, “On the Einstein Podolsky Rosen Paradox”, 1964; N. D. Mermin, “Is the moon there when nobody looks? Reality and the quantum theory”, 1985; J. S. Bell, *Speakable and Unspeakable in Quantum Mechanics*.
