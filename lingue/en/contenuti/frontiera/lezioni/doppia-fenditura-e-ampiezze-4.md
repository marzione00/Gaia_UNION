---
unit: doppia-fenditura-e-ampiezze-4
titolo: Interaction-free measurement
sottotitolo: A bomb to test, a trace to erase, molecules that make fringes
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Detection of an object without absorption
In a warehouse there are detonators so sensitive that a single photon makes them explode. Some are faulty: they have lost the sensor, and photons go through them with no consequence. At least one good one must be found, intact. To know whether a detonator works the only way seems to be to light it, and lighting it destroys it. Is there another way?
:::

It was proposed in $1993$ by Avshalom Elitzur and Lev Vaidman, and since then it has really been done, with less dangerous objects. It is enough to recall the silent counter of the previous lesson: an obstacle on one path changes what happens at the exit even when the photon went the other way.

## The idea in words {#idea}

::: idea A silence that breaks
A room is built so that its echo cancels out at one point. As long as the room is empty, nothing is heard there. If someone moves in a piece of furniture, at that point the echo is heard again. The listener discovers that there is furniture, and the sound heard may never have grazed it.
:::

Counter $B$ is that point. If it clicks, something has broken the balance: a working detonator is on one path. And if the photon arrived at $B$, the detonator is still whole.

The analogy has two limits.

- Sound fills the room and always touches the furniture a little. A photon that arrived at $B$ is a single one, and has left the detonator as it was.
- The echo tells everything with certainty. Here the detonator sometimes explodes, and the skill lies in reducing those cases.

## The guided experiment {#esperimento}

First version: the balanced interferometer, with the detonator on the lower path and a single photon.

::: previsione Efficiency of a single trial
With what probability is the detonator found to be good without making it explode?
( ) $0\%$
( ) $50\%$
(x) $25\%$
( ) $75\%$
>>> esito
Half of the time it explodes. In the other half the photon took the upper path, and at the second mirror it comes out at $A$ or at $B$ with equal probability. The click of $B$, one time in four, is the proof we wanted. The click of $A$ says nothing, because it also happens with a faulty detonator.
:::

Second version, much better: instead of an even fork, many rounds in which the photon moves only slightly towards the side of the object.

::: laboratorio fenditure
{"vista":"bomba","giri":6}
---
Remove the object and set the rounds to $6$: where does the photon end up? Put it back and increase the rounds: from how many rounds on do you find it intact at least $9$ times out of $10$?
:::

With $6$ rounds the object is found intact in $66\%$ of cases, with $24$ in $90\%$, with $60$ in $96\%$. The more numerous the chances of touching it, the less often it happens.

## The formalism {#formalismo}

**One photon, one round.** Everything fits in a table.

| | explosion | $A$ | $B$ |
|---|---|---|---|
| faulty | $0$ | $1$ | $0$ |
| good | $\tfrac12$ | $\tfrac14$ | $\tfrac14$ |

When $A$ clicks the detonator is whole and the question is open: another photon is sent. In the long run a good detonator is found one time in three and explodes the other two.

**Many rounds.** The photon starts entirely on the free side, the state $\ket0$. At each round a mirror moves it by an angle $\tfrac{90°}n$ towards the side of the object, $\ket1$.

::: lettura One step forward, and back to the start
{"w":440,"h":196,"items":[{"t":"line","p":[34,158,34,40],"c":"muted","w":1.4},{"t":"line","p":[34,158,142,158],"c":"muted","w":1.4},{"t":"arrow","p":[34,158,34.0,54.0],"c":"force","w":3.4,"parte":"v"},{"t":"text","p":[80,184],"s":"start","size":14,"c":"muted"},{"t":"arrow","p":[146,94,170,94],"c":"muted","w":2},{"t":"line","p":[180,158,180,40],"c":"muted","w":1.4},{"t":"line","p":[180,158,288,158],"c":"muted","w":1.4},{"t":"arrow","p":[180,158,206.9,57.5],"c":"force","w":3.4,"parte":"v"},{"t":"text","p":[226,184],"s":"turns one step","size":14,"c":"muted"},{"t":"poly","pts":[[180.0,96.0],[180.5,96.0],[181.1,96.0],[181.6,96.0],[182.2,96.0],[182.7,96.1],[183.2,96.1],[183.8,96.1],[184.3,96.2],[184.9,96.2],[185.4,96.2],[185.9,96.3],[186.5,96.3],[187.0,96.4],[187.6,96.5],[188.1,96.5],[188.6,96.6],[189.2,96.7],[189.7,96.8],[190.2,96.9],[190.8,96.9],[191.3,97.0],[191.8,97.1],[192.4,97.2],[192.9,97.4],[193.4,97.5],[193.9,97.6],[194.5,97.7],[195.0,97.8],[195.5,98.0],[196.0,98.1]],"c":"force2","w":2.2,"parte":"r"},{"t":"line","p":[206.9,57.5,206.9,158],"c":"accent","w":2,"dash":true,"parte":"o"},{"t":"line","p":[180,158,206.9,158],"c":"accent","w":4,"parte":"o"},{"t":"arrow","p":[292,94,316,94],"c":"muted","w":2},{"t":"line","p":[326,158,326,40],"c":"muted","w":1.4},{"t":"line","p":[326,158,434,158],"c":"muted","w":1.4},{"t":"arrow","p":[326,158,326.0,54.0],"c":"force","w":3.4,"parte":"v"},{"t":"text","p":[372,184],"s":"the object is silent","size":14,"c":"muted"}]}
---
$$P_{\text{intact}}=\Bigl(\parte{v}{\cos^2\parte{r}{\tfrac{90°}n}}\Bigr)^n,\qquad \parte{o}{\sin^2\tfrac{90°}n}\ \text{per round}$$

[r] $\tfrac{90°}n$ : the rotation of one round, small if $n$ is large
[o] towards the object : the component that risks making it explode
[v] the state : if the object is silent, the photon is again entirely on the free side, and the rotation is lost
:::

With no object the rotations add up: after $n$ rounds the photon has moved to the other side. With the object every round starts afresh, and in the end the photon is still in its place. It is enough to see on which side it comes out.

::: legge Quantum Zeno effect
With $n$ rounds the object is found intact with probability at least $1-\tfrac{\pi^2}{4n}$. The risk becomes as small as desired. The phenomenon is called the **quantum Zeno effect**.
:::

**Erasing a trace.** Let us go back to the two paths with two perpendicular marks $\ket{m_0}$ and $\ket{m_1}$: no fringes. The mark can be measured in two ways.

- **Reading it.** The answer is $m_0$ or $m_1$, and it tells the path.
- **Erasing it.** We measure along the two intermediate axes, $\tfrac{\ket{m_0}\pm\ket{m_1}}{\sqrt2}$. The answer is “plus” or “minus”, and the path stays unknown for ever.

In the second case, among the photons that gave “plus” the fringes reappear, $\tfrac{1+\cos\varphi}2$. Among those that gave “minus” there are the opposite fringes, $\tfrac{1-\cos\varphi}2$. Together they make $\tfrac12$ everywhere, as before the erasure. This is called a **quantum eraser**.

**How large can something be and still interfere?** No formula sets a limit. Electrons, neutrons, atoms; in $1999$ molecules of sixty carbon atoms; in $2019$ molecules of two thousand atoms, weighing $25\,000$ times a hydrogen atom; in $2026$ grains of sodium beyond $170\,000$. Each time the difficulty is the same: preventing gas, heat and light from carrying away a trace of the path.

::: approfondimento Experimental applications
In $1995$ a group in Innsbruck realized the first version with single photons, and in $1999$ the version with several rounds reached $73\%$ of objects found without absorbing light. The idea interests those who observe samples that radiation spoils, such as cells under an electron microscope. In a quantum computer the same effect, called the **quantum Zeno effect**, serves to hold a state still by questioning it often.
:::

## The proofs {#dimostrazione}

**One time in three.** A good detonator, at each photon, is found with probability $\tfrac14$, explodes with $\tfrac12$, and with $\tfrac14$ we start again. The probability $p$ of finding it sooner or later satisfies $p=\tfrac14+\tfrac14p$, so $p=\tfrac13$. $\square$

**The limit with many rounds.** At each round the risk is $\sin^2\tfrac\pi{2n}\le\tfrac{\pi^2}{4n^2}$, because the sine of an angle is smaller than the angle. In $n$ rounds the total risk is at most the sum of the risks, $n\cdot\tfrac{\pi^2}{4n^2}=\tfrac{\pi^2}{4n}$. $\square$

**The eraser.** The state at exit $A$ is the vector $\tfrac12(\ket{m_0}+e^{i\varphi}\ket{m_1})$. Its component along $\tfrac{\ket{m_0}\pm\ket{m_1}}{\sqrt2}$ is $\tfrac1{2\sqrt2}(1\pm e^{i\varphi})$, with square $\tfrac{1\pm\cos\varphi}4$. The two answers are equally probable, so among the “plus” the share of $A$ is $\tfrac{1+\cos\varphi}2$ and among the “minus” $\tfrac{1-\cos\varphi}2$. The average of the two groups is $\tfrac12$: whoever looks only at the exit cannot know whether the eraser was used. $\square$

## Worked examples {#esempi}

::: esempio Expected outcome of sixty trials
$60$ good detonators are tested with a balanced interferometer, one photon each. How many remain certainly good? And insisting on the uncertain ones? And with the version with $20$ rounds?

**One photon.** $30$ explode, $15$ are recognized, $15$ stay uncertain.

**Insisting.** On average $60\cdot\tfrac13=20$ are saved.

**Twenty rounds.** $\left(\cos^24.5°\right)^{20}\approx0.884$: $53$ are saved.
:::

::: esempio Wavelength of a molecule
A molecule weighs $25\,000$ atomic units, that is $4.15\cdot10^{-23}$ kilograms, and flies at $300$ metres a second. What is $\lambda$? How far apart are the fringes behind a grating of pitch $266$ nanometres, at one metre?

**The wave.** $\lambda=\tfrac{6.63\cdot10^{-34}}{4.15\cdot10^{-23}\cdot300}\approx 5.3\cdot10^{-14}$ metres: a hundred thousand times less than the diameter of the molecule.

**The fringes.** $s=\tfrac{\lambda L}d=\tfrac{5.3\cdot10^{-14}\cdot1}{266\cdot10^{-9}}\approx 2\cdot10^{-7}$ metres, two tenths of a micrometre.

**The reading.** They can be seen, with gratings and vibrations controlled to the nanometre. For ten times the mass one needs ten times the precision, or molecules ten times slower.
:::

::: esempio Bayesian update after a count in $A$
Half of the detonators in the warehouse are faulty. One is tested with a photon and $A$ clicks. With what probability is it good?

**The sum.** With Bayes: $\tfrac{\frac12\cdot\frac14}{\frac12\cdot\frac14+\frac12\cdot1}=\tfrac{1/8}{5/8}=\tfrac15$.

**The reading.** From $50\%$ we go down to $20\%$: even the counter that “says nothing” shifts the judgement a little. After two clicks of $A$ we go down to $\tfrac1{17}$.
:::

```python The eraser, counting the photons
from cmath import exp, pi
from random import Random

def run(phase, how_many, r):
    # key: exit and answer of the eraser
    shares = {}
    for exit_, s in (("A", 1), ("B", -1)):
        for eraser, g in (("+", 1), ("-", -1)):
            shares[exit_ + eraser] = abs(1 + s * g * exp(1j * phase)) ** 2 / 8
    outcomes = r.choices(list(shares), list(shares.values()), k=how_many)
    return {k: outcomes.count(k) for k in shares}

r = Random(6)
print("phase   A of all   A among +   A among -")
for degrees in (0, 60, 120, 180):
    c = run(degrees * pi / 180, 10000, r)
    total = (c["A+"] + c["A-"]) / 10000
    plus = c["A+"] / (c["A+"] + c["B+"])
    minus = c["A-"] / (c["A-"] + c["B-"])
    print(f"{degrees:4} {total:11.3f} {plus:11.3f} {minus:11.3f}")
>>> uscita
phase   A of all   A among +   A among -
   0       0.504       1.000       0.000
  60       0.501       0.752       0.257
 120       0.498       0.249       0.747
 180       0.508       0.000       1.000
```

The first column stays around one half for any phase: no fringes. Dividing the same photons according to the answer of the eraser, two series appear, one the reverse of the other.

## Common mistakes {#errori}

::: errore Absence of absorption taken for absence of effect
A good detonator has an effect even when it is silent: without it the amplitudes would be different. The name “interaction-free measurement” describes the result, that is an intact object. An apparatus in which the object cannot affect anything would always give the same exit.
:::

::: errore Backward action in time of the quantum eraser
The trace can be erased after the photon has already arrived, and the choice seems to act backwards. The total of the arrivals, however, is always the same. The eraser gives a label to each arrival that has already happened, and the fringes are seen only after comparing the two lists.
:::

::: errore Boundary between the quantum and the classical world
So far every experiment with larger objects has agreed with the same rules. A chair makes no fringes because its wavelength is tiny and because the environment records its position at every instant. Whether a true threshold exists is a question that these experiments are putting to the test.
:::

## Exercises {#esercizi}

::: esercizio Repeated interrogation with four cycles [base]
With $n=4$ by how much does the photon turn at each round? With what probability does it pass one round without explosion, and with what probability all four? And with no object where does it come out?
>>> soluzione
**One round.** $\tfrac{90°}4=22.5°$ and $\cos^222.5°\approx 0.854$.
---
**Four rounds.** $0.854^4\approx 0.53$: better than the previous $25\%$ and $33\%$.
---
**With no object** the rotations add up, $4\cdot22.5°=90°$: it always comes out on the opposite side.
:::

::: esercizio Complementary fringes and antifringes [base]
With two perpendicular marks and the eraser, at phase $60°$ $1000$ photons arrive. How many are expected at $A$ among the “plus”, how many among the “minus”, how many in all?
>>> soluzione
**The groups.** “Plus” and “minus” are about $500$ each.
---
**At $A$.** $500\cdot0.75=375$ and $500\cdot0.25=125$, in all $500$, half.
:::

::: esercizio Number of cycles for a given risk [medio]
Use the estimate $\tfrac{\pi^2}{4n}$ to find how many rounds are enough to have a risk below $1\%$. If at each round $0.1\%$ of the photons is lost to defects of the mirrors, how many photons reach the end? What does this suggest about the number of rounds?
>>> soluzione
**The rounds.** $\tfrac{\pi^2}{4n}<0.01$ gives $n>\tfrac{\pi^2}{0.04}\approx247$.
---
**The losses.** $0.999^{247}\approx 0.78$: more than one photon in five disappears.
---
**The advice.** Beyond a certain number extra rounds cost more than they yield. The optimum is a compromise.
:::

::: esercizio Wavelength of fullerene [medio]
A molecule of $60$ carbon atoms weighs $720$ units, $1.2\cdot10^{-24}$ kilograms, and flies at $220$ metres a second. What is the wavelength? How many times does it fit into the diameter of the molecule, $0.7$ nanometres? At what angle does the first fringe fall behind a grating of pitch $100$ nanometres?
>>> soluzione
**The wave.** $\tfrac{6.63\cdot10^{-34}}{1.2\cdot10^{-24}\cdot220}\approx 2.5\cdot10^{-12}$ metres, $2.5$ picometres.
---
**The comparison.** $\tfrac{700}{2.5}=280$ times.
---
**The angle.** $\tfrac{2.5\cdot10^{-12}}{10^{-7}}=2.5\cdot10^{-5}$ radians: two and a half hundredths of a millimetre after one metre.
:::

::: esercizio Interferometer with unbalanced mirrors [avanzato]
The first mirror sends only a share $R$ of the photons towards the detonator, and the second is chosen so that $B$ is silent when the detonator is faulty: whoever arrives from the free path comes out at $B$ with probability $R$. Compute the probabilities of explosion and of finding it with one photon. What share of good detonators is saved, by insisting? How large can it be at most?
>>> soluzione
**One photon.** Explosion $R$; found $(1-R)R$.
---
**By insisting** only the decisive cases count: $\tfrac{(1-R)R}{(1-R)R+R}=\tfrac{1-R}{2-R}$.
---
**The maximum.** For $R=\tfrac12$ we find $\tfrac13$ again. For $R$ close to zero it tends to $\tfrac12$, using a great many photons. To go beyond one half the version with several rounds is needed.
:::

## Did you get it? {#domande}

::: domanda Meaning of a count in $B$
In a balanced interferometer with a detonator on one path $B$ clicks. What can be concluded?
(x) That the detonator is good, and whole. | With a faulty one the amplitudes towards $B$ cancel out.
( ) That the detonator is probably faulty. | With a faulty one $B$ never clicks.
( ) That the photon grazed the detonator. | Had it touched it, the detonator would have exploded.
:::

::: domanda Delayed choice and data selection
The photon has already arrived and its mark is travelling to a distant laboratory, where someone chooses whether to read it or to erase it. Can the holder of the list of arrivals discover the choice, alone?
( ) Yes, if the fringes reappear. | In the complete list they never reappear.
(x) No: the fringes appear only by putting the two lists together. | Alone the list is identical in the two cases.
( ) Yes, but only with many photons. | The number does not change the average of the two groups.
:::

::: domanda Total risk as the cycles increase
Doubling the rounds also doubles the chances of touching the object. Why does the total risk fall?
( ) Because the photon loses energy. | The energy of the photon stays the same.
( ) Because the object gets used to it. | The object is the same at every round.
(x) Because the risk of each round becomes four times smaller. | It goes with the square of the angle, which is halved.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A silent exit that lights up reveals an object even when no photon has touched it.
- With a balanced interferometer one detonator in three is saved; with many rounds the risk falls below any value.
- Questioning often a state that changes slowly holds it still: this is the Zeno effect.
- Erasing a trace brings the fringes back only by dividing the photons into two groups.
- So far no size has stopped interference; the environment stops it.
:::

**Before this lesson**: [The Mach-Zehnder interferometer](unit:doppia-fenditura-e-ampiezze-3); [Bayesian classification and decision thresholds](unit:probabilita-e-teorema-di-bayes-4).

**After this lesson**: [The measurement gate](unit:misura-e-regola-di-born-1).

**Further reading**: A. Elitzur, L. Vaidman, “Quantum mechanical interaction-free measurements”, 1993; P. Kwiat and others, “High-efficiency quantum interrogation measurements via the quantum Zeno effect”, 1999; Y. Fein and others, “Quantum superposition of molecules beyond 25 kDa”, 2019.
