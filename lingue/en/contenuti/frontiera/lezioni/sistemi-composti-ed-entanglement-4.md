---
unit: sistemi-composti-ed-entanglement-4
titolo: The CHSH inequality
sottotitolo: A score that no agreement reaches, and three impossible lights
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema CHSH game
Ada and Bruno take part in a quiz. Beforehand they can agree as much as they like; then they are shut in two distant studios. To each comes a question, $0$ or $1$, chosen with a coin, and each answers $0$ or $1$ knowing nothing about the other. They win if the answers are **equal**, except when the questions are $1$ and $1$: then they must be **different**. What is the best strategy?
:::

Always answering $0$ wins three times out of four. It looks like a mere puzzle. It is Bell's experiment turned into a game, and the question “can one do better?” has an answer that can be measured: yes, if the two bring along an entangled pair.

## The idea in words {#idea}

::: idea Four seats at the table
Seat four people at a table: Ada with question $0$, Ada with question $1$, Bruno with $0$, Bruno with $1$. Three pairs want to sit close, one pair wants to be far apart. If each has a fixed seat it is impossible to please everyone: the first three requests force the fourth pair to be close. But if the positions are **directions on a circle**, everyone can be placed halfway: three pairs at $45°$, the fourth at $135°$. Nobody is fully happy, and the total satisfaction is higher.
:::

Answers already written are fixed seats. A pair of qubits measured with four instruments uses the circle.

The analogy has two limits.

- At the table all four people are present. In the game, at each round, only one of the four double questions is asked, and the other three stay unanswered.
- On the circle the satisfaction could follow any law. Here it is the cosine that decides, and it sets a maximum for qubits too.

## The guided experiment {#esperimento}

::: previsione Maximum with classical strategies
With an agreement made beforehand, even drawing lots among many strategies, what is the largest share of wins?
( ) $100\%$
( ) $85.4\%$
(x) $75\%$
( ) $50\%$
>>> esito
There are sixteen fixed strategies: each wins in an odd number of cases out of four, so in one or in three. Drawing lots makes an average of these, and the average does not exceed the maximum.
:::

::: laboratorio coppie
{"vista":"gioco","modo":"coppia","angoli":[0,90,45,90]}
---
Switch to “an agreement made beforehand” and look for a strategy that always wins. Then go back to the pair and set the four angles by hand, before pressing “Best angles”. How far do you get?
:::

With the angles $0°$ and $90°$ for Ada, $45°$ and $-45°$ for Bruno, every question is won with the same probability, $85.4\%$. It is the most that quantum mechanics allows.

## The formalism {#formalismo}

::: legge Classical bound
If the answers depend only on one's own question and on what was decided beforehand, the share of wins is at most $\tfrac34$.
:::

::: lettura Four directions fanned out
{"w":440,"h":192,"items":[{"t":"arrow","p":[176,168,176.0,46.0],"c":"accent","w":3.2,"parte":"a"},{"t":"text","p":[176.0,34.0],"s":"a₀","size":18,"c":"accent","i":true,"parte":"a"},{"t":"arrow","p":[176,168,298.0,168.0],"c":"accent","w":3.2,"parte":"a"},{"t":"text","p":[316.0,174.0],"s":"a₁","size":18,"c":"accent","i":true,"parte":"a"},{"t":"arrow","p":[176,168,262.3,81.7],"c":"force","w":3.2,"parte":"b"},{"t":"text","p":[275.0,75.0],"s":"b₀","size":18,"c":"force","i":true,"parte":"b"},{"t":"arrow","p":[176,168,89.7,81.7],"c":"force","w":3.2,"parte":"b"},{"t":"text","p":[77.0,75.0],"s":"b₁","size":18,"c":"force","i":true,"parte":"b"},{"t":"poly","pts":[[137.8,129.8],[138.8,128.8],[139.9,127.9],[140.9,126.9],[142.0,126.0],[143.1,125.2],[144.3,124.3],[145.4,123.5],[146.6,122.7],[147.8,122.0],[149.0,121.2],[150.2,120.5],[151.5,119.9],[152.8,119.3],[154.0,118.7],[155.3,118.1],[156.6,117.6],[158.0,117.1],[159.3,116.6],[160.7,116.2],[162.0,115.8],[163.4,115.5],[164.8,115.2],[166.2,114.9],[167.6,114.7],[169.0,114.5],[170.4,114.3],[171.8,114.2],[173.2,114.1],[174.6,114.0],[176.0,114.0]],"c":"force2","w":2,"parte":"t"},{"t":"poly","pts":[[176.0,108.0],[177.6,108.0],[179.1,108.1],[180.7,108.2],[182.3,108.3],[183.8,108.5],[185.4,108.7],[186.9,109.0],[188.5,109.3],[190.0,109.7],[191.5,110.0],[193.0,110.5],[194.5,110.9],[196.0,111.4],[197.5,112.0],[199.0,112.6],[200.4,113.2],[201.8,113.8],[203.2,114.5],[204.6,115.3],[206.0,116.0],[207.3,116.8],[208.7,117.7],[210.0,118.6],[211.3,119.5],[212.5,120.4],[213.8,121.4],[215.0,122.4],[216.1,123.4],[217.3,124.5],[218.4,125.6]],"c":"force2","w":2,"parte":"t"},{"t":"poly","pts":[[214.2,129.8],[215.2,130.8],[216.1,131.9],[217.1,132.9],[218.0,134.0],[218.8,135.1],[219.7,136.3],[220.5,137.4],[221.3,138.6],[222.0,139.8],[222.8,141.0],[223.5,142.2],[224.1,143.5],[224.7,144.8],[225.3,146.0],[225.9,147.3],[226.4,148.6],[226.9,150.0],[227.4,151.3],[227.8,152.7],[228.2,154.0],[228.5,155.4],[228.8,156.8],[229.1,158.2],[229.3,159.6],[229.5,161.0],[229.7,162.4],[229.8,163.8],[229.9,165.2],[230.0,166.6],[230.0,168.0]],"c":"force2","w":2,"parte":"t"},{"t":"poly","pts":[[152.0,144.0],[153.9,142.1],[156.0,140.5],[158.2,139.0],[160.6,137.7],[163.0,136.6],[165.5,135.7],[168.1,134.9],[170.7,134.4],[173.3,134.1],[176.0,134.0],[178.7,134.1],[181.3,134.4],[183.9,134.9],[186.5,135.7],[189.0,136.6],[191.4,137.7],[193.8,139.0],[196.0,140.5],[198.1,142.1],[200.0,144.0],[201.9,145.9],[203.5,148.0],[205.0,150.2],[206.3,152.6],[207.4,155.0],[208.3,157.5],[209.1,160.1],[209.6,162.7],[209.9,165.3],[210.0,168.0]],"c":"force3","w":2.4,"parte":"g"},{"t":"text","p":[204.5,102.5],"s":"45°","size":14,"c":"force2","parte":"t"},{"t":"text","p":[330,96],"s":"Ada: a₀, a₁","size":15,"c":"accent","a":"start","parte":"a"},{"t":"text","p":[330,120],"s":"Bruno: b₀, b₁","size":15,"c":"force","a":"start","parte":"b"}]}
---
$$P=\frac34\cdot\frac{1+\cos\parte{t}{45°}}2+\frac14\cdot\frac{1-\cos\parte{g}{135°}}2=\cos^2 22.5°\approx0.854$$

The angles are those of the instruments on the sphere, for the pair $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$.
[a] $a_0,\,a_1$ : Ada's instruments for the two questions
[b] $b_0,\,b_1$ : Bruno's
[t] $45°$ : between the three pairs of instruments that must give equal answers
[g] $135°$ : between $a_1$ and $b_1$, which must give different answers
:::

Physicists use the same quantity written with correlations. In $1969$ John Clauser, Michael Horne, Abner Shimony and Richard Holt, hence the acronym **CHSH**, defined

$$S=E(a_0,b_0)+E(a_0,b_1)+E(a_1,b_0)-E(a_1,b_1)=8P-4.$$

| | $P$ | $S$ |
|---|---|---|
| agreements made beforehand | at most $75\%$ | at most $2$ |
| an entangled pair | at most $85.4\%$ | at most $2\sqrt2$ |
| always winning | $100\%$ | $4$ |

The third row is forbidden by both theories, and nobody can say in a single sentence why nature stops at $2\sqrt2$.

**Three lights, no statistics.** With three qubits the contradiction becomes total. The idea is due to Daniel Greenberger, Michael Horne and Anton Zeilinger, $1989$; the version with lights is Mermin's. Three distant instruments, each with a switch on $1$ or on $2$ and a light, red or green. The source sends to each one qubit of the state $\tfrac{\ket{000}+\ket{111}}{\sqrt2}$, called **GHZ** after the initials of the three. Switch $1$ measures $X$, switch $2$ measures $Y$; red is the answer $-1$. Two rules are **always** observed.

- With one switch on $1$ and two on $2$ the number of red lights is **odd**.
- With all three on $1$ the number of red lights is **even**.

::: laboratorio coppie
{"vista":"tre"}
---
Decide six colours, one for each instrument and each switch, so that all four runs are satisfied. How many do you reach? Try to understand why the fourth breaks whenever the first three fall into place.
:::

Six colours written beforehand satisfy at most three runs. With the qubits all are satisfied, at every attempt. A single failed run would be enough to refute the theory, a single successful series refutes the agreements.

::: approfondimento Closing of the experimental loopholes
Stuart Freedman and John Clauser did the first experiment in $1972$; Alain Aspect, in $1982$, changed the instruments while the photons were in flight. Two objections remained: the detectors missed many of them, and perhaps those missed were special; or the instruments were too close, and a signal could pass. In $2015$ a group in Delft closed both together, with two electrons in two buildings $1.3$ kilometres apart. In $2022$ Aspect, Clauser and Zeilinger received the Nobel prize.
:::

## The proofs {#dimostrazione}

**The limit of three quarters.** A fixed strategy is made of four bits, $a_0,a_1,b_0,b_1$. Always winning means $a_0\oplus b_0=0$, $a_0\oplus b_1=0$, $a_1\oplus b_0=0$, $a_1\oplus b_1=1$. Adding the four, every bit appears twice and the total on the left is $0$; on the right it is $1$. At least one is false: at most three out of four. A random strategy is an average of fixed strategies. $\square$

**The score of the qubits.** From the previous lesson the answers are equal with probability $\tfrac{1+\cos\theta}2$. At $45°$ it is $\cos^222.5°$; at $135°$ **different** answers have probability $\tfrac{1-\cos135°}2$, the same number. $\square$

**Why more is impossible**, for the Bell pair and instruments in the plane. Let $\vers a_0,\vers a_1,\vers b_0,\vers b_1$ be the directions. $S=\vers a_0\cdot(\vers b_0+\vers b_1)+\vers a_1\cdot(\vers b_0-\vers b_1)\le|\vers b_0+\vers b_1|+|\vers b_0-\vers b_1|$. The two vectors are the diagonals of a rhombus of side $1$, of lengths $2\cos\gamma$ and $2\sin\gamma$: the sum is at most $2\sqrt2$. Boris Tsirelson proved it in $1980$ for any state. $\square$

**The three lights.** $X$ swaps $\ket0$ and $\ket1$; $Y\ket0=i\ket1$ and $Y\ket1=-i\ket0$. On $\ket{000}+\ket{111}$: $XXX$ swaps the two terms, so it is $+1$. $XYY$ sends $\ket{000}$ to $i^2\ket{111}=-\ket{111}$ and $\ket{111}$ to $(-i)^2\ket{000}=-\ket{000}$, so it is $-1$, and likewise the other two. With answers already written $x_k,y_k=\pm1$ we would have $x_1y_2y_3=y_1x_2y_3=y_1y_2x_3=-1$. Their product is $x_1x_2x_3\,(y_1y_2y_3)^2=x_1x_2x_3=-1$, while the experiment gives $+1$. $\square$

## Worked examples {#esempi}

::: esempio Significance of the Delft experiment
In $2015$ the Delft group played $245$ rounds and found $S=2.42$. To what share of wins does it correspond? How many wins are they, and how many would be expected at most from an agreement?

**The share.** $P=\tfrac{4+2.42}8\approx 80.3\%$, that is about $197$ wins.

**An agreement.** On average $0.75\cdot245\approx184$, with a typical error of $\sqrt{245\cdot0.75\cdot0.25}\approx 6.8$.

**The reading.** Almost two typical errors: the authors computed a probability of $3.9\%$ of a stroke of luck. Each round took almost an hour, and it was worth playing so few because, for the first time, no loophole was left open. Other experiments, with photons and millions of rounds, removed all doubt a few months later.
:::

::: esempio Minimum visibility of the source
A source emits the right pair with probability $w$, and otherwise two random qubits. For what $w$ is every agreement beaten?

**The score.** The correlations are multiplied by $w$: $S=2\sqrt2\,w$.

**The threshold.** $S>2$ gives $w>\tfrac1{\sqrt2}\approx 0.71$.

**The reading.** The game measures the quality of a pair. Builders of quantum networks use it like this: if the score exceeds $75\%$, the pair is entangled, whatever the maker of the device says.
:::

::: esempio GHZ state with real detectors
In $2000$ a group in Vienna found that the three photons satisfied each of the four rules in $85\%$ of cases. Six colours written beforehand, choosing the run at random, how often do they satisfy them at most?

**The limit.** Three runs out of four: $75\%$.

**The reading.** The ideal argument asks for perfection, and no laboratory offers it. With errors in the way one goes back to counting, and $85\%$ is more than $75\%$.
:::

```python All the strategies, one by one
from itertools import product
from math import cos, pi

questions = list(product((0, 1), repeat=2))

def wins(a0, a1, b0, b1):
    return sum(((a0, a1)[x] ^ (b0, b1)[y]) == (x & y) for x, y in questions)

scores = [wins(*s) for s in product((0, 1), repeat=4)]
print("agreements by number of wins:", {k: scores.count(k) for k in sorted(set(scores))})

def pair(a0, a1, b0, b1):
    total = 0
    for x, y in questions:
        e = cos(((a0, a1)[x] - (b0, b1)[y]) * pi / 180)
        total += (1 - e if x & y else 1 + e) / 2
    return total / 4

degrees = range(-180, 180, 15)
best = max(((pair(0, a, b, c), (0, a, b, c)) for a, b, c in product(degrees, repeat=3)), key=lambda t: round(t[0], 9))
print(f"entangled pair: {best[0]:.4f}")

runs = (((0, 0, 0), 0), ((0, 1, 1), 1), ((1, 0, 1), 1), ((1, 1, 0), 1))
lights = [
    sum(sum(c[2 * j + i] for j, i in enumerate(run)) % 2 == rest for run, rest in runs)
    for c in product((0, 1), repeat=6)
]
print("three lights, runs satisfied:", {k: lights.count(k) for k in sorted(set(lights))})
>>> uscita
agreements by number of wins: {1: 8, 3: 8}
entangled pair: 0.8536
three lights, runs satisfied: {1: 32, 3: 32}
```

Sixteen agreements for the game, sixty-four for the three lights: the complete list fits in one line. In both the number of successes is always odd, for the same reason of parity.

## Common mistakes {#errori}

::: errore Einstein's contribution misunderstood
Einstein was the first to see that the theory had this consequence, and took it seriously when others ignored it. What proved wrong is the conclusion he drew from it. Without that article quantum cryptography and teleportation would be missing today.
:::

::: errore Frequent winning mistaken for communication
Ada learns nothing about Bruno's question from her own answer: alone she always sees a coin. The advantage lies in the comparison, which is made afterwards, by ordinary means.
:::

::: errore Questions fixed in advance
If the questions are known, or predictable, an agreement always wins. The experiment has value only if the choice is unpredictable and is made when the two can no longer talk.
:::

## Exercises {#esercizi}

::: esercizio Score of a deterministic strategy [base]
Ada always answers $0$; Bruno answers the same as the question he receives. In which cases do they win? What is $S$?
>>> soluzione
**The cases.** With $(0,0)$ and $(1,0)$ the answers are $0$ and $0$: won. With $(0,1)$ they are $0$ and $1$: lost. With $(1,1)$ they are $0$ and $1$, different: won.
---
**The score.** $P=\tfrac34$ and $S=8\cdot\tfrac34-4=2$.
:::

::: esercizio Non-optimal angles [base]
With the pair of the lesson Ada uses $0°$ and $90°$, Bruno $0°$ and $90°$. Compute the probability of winning for each pair of questions, and the mean.
>>> soluzione
**The four.** $(0,0)$: parallel instruments, $100\%$. $(0,1)$ and $(1,0)$: at $90°$, $50\%$. $(1,1)$: parallel, equal answers, $0\%$.
---
**The mean.** $50\%$. Entanglement alone is useless, without the right angles.
:::

::: esercizio Number of rounds for a significant violation [medio]
With the ideal pair how many rounds are needed for the expected share of wins to exceed $75\%$ by three typical errors? With a pair that wins $80\%$?
>>> soluzione
**The ideal pair.** The error is $\sqrt{\tfrac{0.854\cdot0.146}n}$. We need $0.104>3\cdot\tfrac{0.353}{\sqrt n}$, that is $n>\left(\tfrac{1.06}{0.104}\right)^2\approx 104$.
---
**With $80\%$.** $0.05>3\cdot\tfrac{0.4}{\sqrt n}$ gives $n>576$.
:::

::: esercizio Assignment of colours to three switches [medio]
Write six colours that satisfy the three runs with two switches on $2$. What do they predict for the run with all on $1$? How many of the sixty-four ways satisfy those three?
>>> soluzione
**An example.** Switch $2$ always green, switch $1$ always red: every run with two $2$s has one red light, odd.
---
**The fourth.** Three red: odd, whereas the qubits always give an even number.
---
**How many.** The three colours of switch $2$ are chosen freely, and each of the three runs fixes one colour of switch $1$: $8$ ways, all with the fourth wrong.
:::

::: esercizio CHSH maximum with partial entanglement [avanzato]
With $\cos\gamma\ket{00}+\sin\gamma\ket{11}$ the correlations in the plane are $E=\cos\alpha\cos\beta+C\sin\alpha\sin\beta$, with $C=\sin2\gamma$. Ada uses $0°$ and $90°$, Bruno $\beta$ and $-\beta$. Write $S$, find the best $\beta$ and show that every pure entangled pair beats the limit of agreements.
>>> soluzione
**The correlations.** With $\alpha=0°$: $\cos\beta$ for both of Bruno's questions. With $\alpha=90°$: $C\sin\beta$ and $-C\sin\beta$.
---
**The score.** $S=2\cos\beta+2C\sin\beta$, largest for $\tan\beta=C$, where it is $2\sqrt{1+C^2}$.
---
**The conclusion.** For $C>0$ it is more than $2$; for $C=1$ it is $2\sqrt2$. Every bond, even a weak one, can be exposed by the game.
:::

## Did you get it? {#domande}

::: domanda Mixed strategies with shared randomness
Ada and Bruno, before the game, draw lots at every round among a thousand different strategies, in agreement with each other. Can they exceed $75\%$?
(x) No: an average of strategies that win at most three times out of four stays below that value. | Shared chance does not help.
( ) Yes, if the draw is truly random. | The limit holds for any draw made beforehand.
( ) Yes, with enough strategies. | Their number does not matter.
:::

::: domanda Scores above the Tsirelson bound
A company sells two boxes that, it claims, win the game in $95\%$ of cases, at any distance. What do you conclude?
( ) That they use a very clever agreement. | An agreement stops at $75\%$.
(x) That the boxes communicate, or know the questions beforehand. | No other known mechanism gets beyond $85.4\%$.
( ) That they contain excellent entangled pairs. | The maximum for pairs is $85.4\%$.
:::

::: domanda Comparison between GHZ and CHSH
What does the experiment with three qubits add to the game with two?
( ) A higher score in the same game. | It is a different experiment, with its own rules.
(x) A contradiction between certainties: agreements predict odd where even is always observed. | In the ideal case no statistics are needed.
( ) The possibility of sending messages. | It stays excluded with any number of qubits.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In the game of the two questions an agreement wins at most $75\%$ of the time, an entangled pair $85.4\%$.
- In terms of correlations: $S\le2$ for agreements, $S\le2\sqrt2$ for qubits.
- With three qubits the refutation needs no statistics: even against odd.
- Experiments, since $2015$ without loopholes, side with the qubits.
- A score above $75\%$ certifies entanglement, with no need to trust the maker of the device.
:::

**Before this lesson**: [Correlations at a distance and Bell's inequality](unit:sistemi-composti-ed-entanglement-3); [Commutators and uncertainty](unit:osservabili-e-autovalori-3).

**After this lesson**: [The CNOT gate](unit:porte-a-piu-qubit-1), to build the circuits that entangle; [A Bell experiment with faults and uncertainties](unit:programmazione-in-qiskit-e-q-4), where the game is played on a machine with its faults; [The null hypothesis and the p-value](unit:test-di-ipotesi-1); [Weak pulses, losses and decoy states](unit:distribuzione-di-chiavi-bb84-4), where the violation of the inequality guarantees a key.

**Further reading**: N. D. Mermin, *Quantum Computer Science: An Introduction*, chapter 6; N. D. Mermin, “Quantum mysteries revisited”, 1990; J. F. Clauser and others, “Proposed Experiment to Test Local Hidden-Variable Theories”, 1969; B. Hensen and others, “Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres”, 2015.
