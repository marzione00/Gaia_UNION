---
unit: doppia-fenditura-e-ampiezze-3
titolo: The Mach-Zehnder interferometer
sottotitolo: Two paths for a photon, and the price of knowing which
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Dark port of an interferometer
One photon at a time enters a box with two half-silvered mirrors, two ordinary mirrors and two counters. Counter $B$ has been silent for hours: it is always $A$ that clicks. Then you put a hand on one of the two paths. Half of the photons stop on the hand, as is obvious. And $B$ starts clicking. How can an obstacle make light arrive where none arrived before?
:::

The two slits are beautiful to look at and awkward to use: infinitely many paths, a whole screen, fringes to count. An **interferometer** strips everything to the bone. Two paths, two endings, one phase to adjust. It is the best way to see the three rules at work, and it is the instrument with which the smallest distances ever measured are measured. This layout bears the names of Ludwig Mach and Ludwig Zehnder.

## The idea in words {#idea}

::: idea A fork and a reunion
The first half-silvered mirror is a fork: the photon goes straight on or is reflected, half and half. The second is a reunion: there the two paths meet, and from there two exits leave. Towards each exit go two arrows, one per path. Towards $A$ they are aligned, towards $B$ they are opposite. Whoever removes a path removes one arrow per exit, and the one left towards $B$ no longer has anything to cancel it.
:::

The silence of $B$ was a balance between two contributions. The obstacle breaks it.

The analogy has two limits.

- At a road fork every car takes one way. Here, as long as nothing records the choice, both must be considered.
- Two roads can merge in many ways. A half-silvered mirror has a constraint: if towards one exit the arrows add up, towards the other they must cancel, or else the probabilities would exceed one hundred per cent.

## The guided experiment {#esperimento}

A glass plate on the lower path adds a phase, adjustable with the slider. With zero phase all the photons come out at $A$.

::: previsione Counts with one path blocked
With zero phase the lower path is closed and $1000$ photons are sent. How many will $B$ count on average?
( ) $0$
( ) $500$
(x) $250$
( ) $1000$
>>> esito
About $500$ stop on the obstacle. The others take the upper path, and at the second mirror they split evenly between $A$ and $B$. From that moment the phase of the plate no longer matters: two paths are needed to interfere.
:::

::: laboratorio fenditure
{"vista":"interferometro","fase":0}
---
Move the phase through a full turn: for what value does $A$ fall silent? Then close one path and move the phase again. What has changed in the two curves?
:::

Between $0°$ and $180°$ the light moves continuously from one exit to the other. $180°$ corresponds to half a wavelength of extra path, about three hundred nanometres with red light: an interferometer turns a displacement of that size into a signal that can be seen with the naked eye.

## The formalism {#formalismo}

The path is a qubit: $\ket0$ the upper one, $\ket1$ the lower one. Each half-silvered mirror acts as the gate $H$, the plate as a gate that multiplies $\ket1$ by $e^{i\varphi}$.

::: lettura The interferometer, piece by piece
{"w":420,"h":220,"items":[{"t":"arrow","p":[20,46,88,46],"c":"force","w":2.6},{"t":"line","p":[104,46,300,46],"c":"accent","w":2.4,"parte":"a"},{"t":"line","p":[300,46,300,150],"c":"accent","w":2.4,"parte":"a"},{"t":"line","p":[104,46,104,156],"c":"force2","w":2.4,"parte":"b"},{"t":"line","p":[104,156,294,156],"c":"force2","w":2.4,"parte":"b"},{"t":"line","p":[89,31,119,61],"c":"ax","w":3,"dash":true,"parte":"h"},{"t":"line","p":[285,141,315,171],"c":"ax","w":3,"dash":true,"parte":"h"},{"t":"line","p":[285,31,315,61],"c":"muted","w":5},{"t":"line","p":[89,141,119,171],"c":"muted","w":5},{"t":"rect","p":[180,142,44,28],"c":"force3","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[202,162],"s":"φ","size":18,"c":"ax","i":true,"parte":"f"},{"t":"arrow","p":[308,156,372,156],"c":"force","w":2.6,"parte":"u"},{"t":"arrow","p":[300,164,300,206],"c":"force","w":2.6,"parte":"u"},{"t":"text","p":[388,162],"s":"A","size":18,"c":"force","parte":"u"},{"t":"text","p":[316,208],"s":"B","size":18,"c":"force","parte":"u"},{"t":"text","p":[202,34],"s":"upper path","size":14.5,"c":"accent","parte":"a"},{"t":"text","p":[202,190],"s":"lower path","size":14.5,"c":"force2","parte":"b"}]}
---
$$\parte{u}{P_A}=\Bigl|\parte{a}{\tfrac12}+\parte{b}{\tfrac12}\,e^{i\parte{f}{\varphi}}\Bigr|^2=\frac{1+\cos\parte{f}{\varphi}}2,\qquad \parte{u}{P_B}=\Bigl|\parte{a}{\tfrac12}-\parte{b}{\tfrac12}\,e^{i\parte{f}{\varphi}}\Bigr|^2=\frac{1-\cos\parte{f}{\varphi}}2$$

[h] half mirrors : each counts $\tfrac1{\sqrt2}$ for every path, with a minus sign on just one of the four combinations
[a] upper path : two half mirrors, so $\tfrac1{\sqrt2}\cdot\tfrac1{\sqrt2}=\tfrac12$
[b] lower path : the same value, turned by the phase
[f] $\varphi$ : the extra phase: $2\pi$ for each wavelength of difference
[u] $P_A,\,P_B$ : the two exits, which together always make $1$
:::

::: metodo Calculation of the outputs of an interferometer
1. List the paths from the source to each exit.
2. For each path multiply the amplitudes of the mirrors and the accumulated phase.
3. Ask yourself whether anything records the path. If not, add the amplitudes and square. If so, add the squares.
4. Check that the exits, plus whatever stopped on the way, make $1$.
:::

**A partial trace.** Let us put on the lower path a filter that rotates the polarization of the photon by an angle $\vartheta$. Whoever measured the polarization at the exit could guess the path, the better the closer $\vartheta$ is to $90°$. The complete state is $\tfrac1{\sqrt2}\bigl(\ket0\ket{m_0}+e^{i\varphi}\ket1\ket{m_1}\bigr)$, where $\ket{m_0}$ and $\ket{m_1}$ are the two marks left by the paths.

::: legge Relation between visibility and distinguishability
Let $V$ be the **sharpness**, that is the size of the oscillation: $P_A=\tfrac{1+V\cos\varphi}2$. Let $K$ be the **knowledge of the path**: whoever looks at the mark in the best way guesses the path with probability $\tfrac{1+K}2$. Then

$$V=|\braket{m_0}{m_1}|,\qquad V^2+K^2=1.$$
:::

With two equal marks $V=1$ and $K=0$; with two perpendicular marks $V=0$ and $K=1$. In between one can have a little of both: with $K=0.6$ the fringes keep a sharpness of $0.8$. If the mark is spoiled by disturbance from the environment something is lost on both sides, and the sum of the squares falls below $1$.

::: approfondimento Single-photon sources
A very weak beam contains on average less than one photon, though now and then two together. To be certain, Philippe Grangier, Gérard Roger and Alain Aspect used in $1986$ atoms that emit one at a time. First they put two counters after a single half-silvered mirror: these clicked almost always one at a time, a sign that the photon is indivisible. Then they added the second mirror, and with the same photons the fringes appeared.
:::

## The proofs {#dimostrazione}

**The sharpness is an inner product.** After the second mirror the amplitude for coming out at $A$, together with the mark, is the vector $\tfrac12\bigl(\ket{m_0}+e^{i\varphi}\ket{m_1}\bigr)$. The probability of $A$ is the square of its length:

$$P_A=\tfrac14\bigl(1+1+2\,\mathrm{Re}\,e^{i\varphi}\braket{m_0}{m_1}\bigr).$$

If $\braket{m_0}{m_1}=V e^{i\gamma}$, we get $P_A=\tfrac{1+V\cos(\varphi+\gamma)}2$. The sharpness is $V$, and any $\gamma$ merely shifts the fringes. $\square$

**The knowledge.** Two unit vectors forming an angle $\vartheta$ have inner product $\cos\vartheta$. The best way of telling them apart errs with probability $\tfrac{1-\sin\vartheta}2$: we shall prove it in [State distinguishability and the Helstrom bound](unit:misura-e-regola-di-born-3). So $K=\sin\vartheta$, $V=\cos\vartheta$, and the sum of the squares is $1$ by Pythagoras. $\square$

**Why the two exits are opposite.** The amplitudes towards $A$ and towards $B$ form a matrix that preserves the length of every vector, because a photon that enters must come out. Its rows are then perpendicular: if the first is $\tfrac1{\sqrt2}(1,1)$, the second is $\tfrac1{\sqrt2}(1,-1)$ up to a phase. The minus sign is forced. $\square$

## Worked examples {#esempi}

::: esempio Refractive index of air
On one path there is a glass tube $10$ centimetres long, full of air. It is slowly emptied with a pump and $44$ fringes are counted going by, with light of $633$ nanometres. What is the refractive index of air?

**The extra path.** Air slows light down, and the full tube counts $(n-1)\cdot0.10$ metres more than the empty one. These are $44$ wavelengths: $44\cdot633\cdot10^{-9}\approx 2.79\cdot10^{-5}$ metres.

**The index.** $n-1\approx\tfrac{2.79\cdot10^{-5}}{0.10}=2.79\cdot10^{-4}$, that is $n\approx1.000279$.

**The reading.** An effect of three parts in ten thousand, measured by counting fringes by eye.
:::

::: esempio Detection of gravitational waves
A gravitational-wave detector is an interferometer with arms $4$ kilometres long. A typical wave lengthens them by one part in $10^{21}$. The light, of $1064$ nanometres, runs along each arm about three hundred times. What is the phase? How many photons are needed to see it?

**The lengthening.** $4000\cdot10^{-21}=4\cdot10^{-18}$ metres, two hundred times less than the radius of a proton.

**The phase.** Three hundred passages bring it to $1.2\cdot10^{-15}$ metres: $\varphi=2\pi\cdot\tfrac{1.2\cdot10^{-15}}{1.064\cdot10^{-6}}\approx 7.1\cdot10^{-9}$ radians.

**The photons.** With $N$ photons the error on the phase is about $\tfrac1{\sqrt N}$, as in [Phase interferometry](unit:qubit-4). We need $N\approx\tfrac1{(7.1\cdot10^{-9})^2}\approx 2\cdot10^{16}$. A powerful laser supplies them in a fraction of a second.
:::

::: esempio Visibility with partial information
A filter on the lower path rotates the polarization by $30°$. How sharp do the fringes stay, and how well can the path be guessed?

**The sharpness.** $V=\cos30°\approx 0.866$.

**The knowledge.** $K=\sin30°=0.5$, and one guesses with probability $\tfrac{1+0.5}2=75\%$.

**The reading.** Three times out of four one knows where it went, and the fringes have lost barely $13\%$. The exchange is very favourable at first, and grows expensive towards the end.
:::

```python The path and its mark
from cmath import exp, pi
from math import cos, sin, sqrt

def exit_a(phase, angle):
    # one list per path: the two amplitudes of the mark
    upper = [1 / sqrt(2), 0]
    lower = [exp(1j * phase) * v / sqrt(2) for v in (cos(angle), sin(angle))]
    return sum(abs(a + b) ** 2 / 2 for a, b in zip(upper, lower))

print("degrees  sharpness  path guessed")
for degrees in (0, 30, 45, 60, 90):
    t = degrees * pi / 180
    v = exit_a(0, t) - exit_a(pi, t)
    print(f"{degrees:5} {v:10.3f} {100 * (1 + sin(t)) / 2:14.1f}%")
>>> uscita
degrees  sharpness  path guessed
    0      1.000           50.0%
   30      0.866           75.0%
   45      0.707           85.4%
   60      0.500           93.3%
   90      0.000          100.0%
```

The sharpness is computed from the exits, without using the formula: it is the difference between the counts of $A$ at zero phase and at half a turn. It coincides with the cosine of the angle between the two marks.

## Common mistakes {#errori}

::: errore Action at a distance attributed to the obstacle
With the lower path closed, a photon that arrived at $B$ went along the upper one. Nothing warned it. It is the sum that has changed: towards $B$ a single arrow is left. The amplitudes describe the whole apparatus, obstacle included.
:::

::: errore Loss of fringes attributed to a kick
Sometimes a detector pushes the particle, and the push is blamed. In the case of polarization no push changes the path: it is enough that the two marks differ. What cancels the fringes is the bond between path and mark.
:::

::: errore Rigid alternative between wave and particle
With $K=0.6$ and $V=0.8$ the same photon shows fairly sharp fringes and a fairly well-known path. The two pictures are the extreme cases of a single rule.
:::

## Exercises {#esercizi}

::: esercizio Counts at the two outputs [base]
With a phase of $120°$ $2000$ photons are sent. How many do $A$ and $B$ count on average? And if the upper path is closed?
>>> soluzione
**Two paths.** $P_A=\tfrac{1+\cos120°}2=\tfrac{1-0.5}2=0.25$: $500$ in $A$ and $1500$ in $B$.
---
**Only one.** $1000$ stopped, $500$ in $A$ and $500$ in $B$, whatever the phase.
:::

::: esercizio Limit on path knowledge [base]
In an experiment the counts of $A$ oscillate between $20\%$ and $80\%$. What is the sharpness? With what probability, at most, could someone guess the path of each photon?
>>> soluzione
**The sharpness.** $\tfrac{1+V}2=0.8$, so $V=0.6$.
---
**The knowledge.** $K\le\sqrt{1-0.36}=0.8$, and the probability is at most $\tfrac{1+0.8}2=90\%$.
:::

::: esercizio Partial absorber on one path [medio]
On the lower path a dark filter is placed that lets one photon in four through. With zero phase, what are $P_A$, $P_B$ and the probability of stopping?
>>> soluzione
**The amplitude.** It passes a quarter of the time, so the amplitude is multiplied by $\sqrt{\tfrac14}=\tfrac12$.
---
**The exits.** $P_A=(\tfrac12+\tfrac14)^2=\tfrac9{16}$ and $P_B=(\tfrac12-\tfrac14)^2=\tfrac1{16}$.
---
**The check.** $\tfrac12\cdot\tfrac34=\tfrac38=\tfrac6{16}$ stops, and $9+1+6=16$.
:::

::: esercizio Phase introduced by a tilted plate [medio]
A plate $0.1$ millimetres thick, of index $1.5$, is inserted on one path. By how many wavelengths, at $633$ nanometres, does the optical path grow? Why, to work near a precise phase, must the thickness be controlled to a hundredth of a micrometre?
>>> soluzione
**The growth.** $(1.5-1)\cdot0.1\ \text{mm}=50\ \mu\text{m}$, that is $\tfrac{50\,000}{633}\approx 79$ wavelengths.
---
**The sensitivity.** Only the fractions of a turn count. An error of $0.01\ \mu\text{m}$ in the thickness changes the path by $5$ nanometres, that is the phase by $\tfrac5{633}\cdot360°\approx 2.8°$.
:::

::: esercizio Cumulative effect of many weak records [avanzato]
On one path the photon hits $n$ molecules, and each keeps a mark little different from the one it would have had without the hit: the inner product between the two states of a molecule is $c<1$. What is the sharpness of the fringes? With $c=0.99$, after how many hits is it halved? What does this teach about a speck of dust?
>>> soluzione
**The overall mark** is a tensor product of $n$ states, and the inner product of two tensor products is the product of the inner products: $V=c^n$.
---
**The halving.** $0.99^n=\tfrac12$ gives $n=\tfrac{\ln2}{-\ln0.99}\approx 69$.
---
**The dust.** In air it receives billions of hits in an instant. Each carries away very little, and the product is zero before any interference can be seen. This process is called **decoherence**, and on it depends [how long a qubit lasts](unit:matrici-densita-e-canali-4).
:::

## Did you get it? {#domande}

::: domanda Dark port with the upper path blocked
In a balanced interferometer $B$ never clicks. Closing the **upper** path instead of the lower one, what does $B$ do?
(x) It clicks for a quarter of the photons. | Whichever path is closed, towards $B$ an arrow of length $\tfrac12$ is left.
( ) It stays silent: it depends on the lower path. | The two paths play the same role.
( ) It clicks for half of the photons. | Half stop earlier, and the rest split between $A$ and $B$.
:::

::: domanda Information destroyed after the passage
The two paths leave perpendicular marks in a crystal, which is thrown away right afterwards without being read. Are there fringes?
(x) No: what counts is how much the two marks differ, read or not. | With inner product zero the sharpness is zero.
( ) Yes, but shifted. | A shift comes from a phase, here the sharpness is zero.
( ) Yes, because the information is lost. | It is lost to us, and it still exists in the crystal.
:::

::: domanda Unitarity constraint on a beam splitter
An inventor proposes a half-silvered mirror that adds the two paths at both exits. What is wrong?
( ) It would work only with a lot of light. | The constraint concerns the single photon.
(x) The probabilities would make $2$: every photon would come out twice. | With two arrows of $\tfrac12$ aligned everywhere we get $1+1$.
( ) Nothing, a good quality glass is enough. | The limit holds for any device that loses no photons.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An interferometer has two paths and two exits: $P_A=\tfrac{1+\cos\varphi}2$, $P_B=\tfrac{1-\cos\varphi}2$.
- Closing a path switches on the exit that was silent.
- The sharpness is the inner product between the marks left by the two paths.
- Sharpness and knowledge of the path pay for each other: $V^2+K^2=1$.
- Many weak traces wipe out the fringes as one strong trace does.
:::

**Before this lesson**: [Sum of amplitudes](unit:doppia-fenditura-e-ampiezze-2); [Amplitudes and interference](unit:qubit-1).

**After this lesson**: [Interaction-free measurement](unit:doppia-fenditura-e-ampiezze-4); [Phase interferometry](unit:qubit-4).

**Further reading**: P. Grangier, G. Roger, A. Aspect, “Experimental Evidence for a Photon Anticorrelation Effect on a Beam Splitter”, 1986; B.-G. Englert, “Fringe Visibility and Which-Way Information: An Inequality”, 1996; M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, chapter 7.
