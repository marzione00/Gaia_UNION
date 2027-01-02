---
unit: doppia-fenditura-e-ampiezze-2
titolo: Sum of amplitudes
sottotitolo: Three rules for any number of paths
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Interference in thin films
A soap bubble grows thin at the top, and a moment before bursting a black patch appears there. The soapy water is still there: the bubble is whole. And yet at that point it no longer reflects anything. Each of the two faces of the film, alone, reflects $2\%$ of the light. How can two weak mirrors, put together, become no mirror at all?
:::

The light that comes back has two paths: the front face and the back face. They are paths leading to the same ending, and in the previous lesson we saw what happens in such cases. Here we write the rules once and for all, for two paths, for eight, for ten thousand.

## The idea in words {#idea}

::: idea One step for every path
Imagine walking in a field. For every possible path you take a step, as long as that path is easy, in the direction shown by a hand that turns as the path gets longer. At the end you look at how far you are from the starting point. The probability is the **square** of that distance. If the steps all go in the same direction you get far. If they go round in a circle you find yourself where you were, with all the effort made.
:::

Each step is an arrow in the plane: it is the image Richard Feynman chose to explain light to people who do not know complex numbers, and complex numbers are exactly these arrows.

The analogy has two limits.

- A walker takes the steps one after another. The paths all contribute together, and the order in which the arrows are lined up does not matter.
- A walker can be seen halfway. The intermediate arrows serve the calculation, and no instrument shows them.

## The guided experiment {#esperimento}

Each path has an arrow of the same length, and each is turned by an angle $\varphi$ with respect to the previous one. The lengths are chosen so that, with all the arrows aligned, the probability is $1$.

::: previsione Three amplitudes 120 degrees apart
There are three paths, and the phase between one and the next is $120°$. Alone, each path would give $\tfrac19$. What do they give together?
( ) $\tfrac13$
( ) $1$
( ) $\tfrac19$
(x) $0$
>>> esito
Three equal steps, turning by a third of a turn each time, draw a triangle and lead back to the start. The same holds for eight paths at $45°$, which draw an octagon.
:::

::: laboratorio fenditure
{"vista":"frecce","strade":3,"fase":60}
---
Bring the phase to $120°$ and check the triangle. Then increase the number of paths: does the peak around $0°$ widen or shrink? At what phase do four paths first cancel out?
:::

With many paths a small phase is enough to cancel everything. Eight paths are dark already at $45°$, two only at $180°$. This is why a grating of thousands of lines separates colours much better than two slits.

## The formalism {#formalismo}

::: legge Rules for composing amplitudes
**First.** Along a path made of stages, the amplitudes of the stages are **multiplied**.

**Second.** If several paths lead to the same ending, and nothing records which was taken, their amplitudes are **added**, and the probability is the squared modulus of the sum.

**Third.** Endings that can be told apart, even only in principle, are treated as separate events: we add the **probabilities**.
:::

::: lettura Tail to tip
{"w":440,"h":204,"items":[{"t":"arrow","p":[46,168,124.0,168.0],"c":"accent","w":2.8,"parte":"a"},{"t":"arrow","p":[124.0,168.0,188.7,124.4],"c":"accent","w":2.8,"parte":"a"},{"t":"arrow","p":[188.7,124.4,217.9,52.1],"c":"accent","w":2.8,"parte":"a"},{"t":"arrow","p":[46,168,217.9,52.1],"c":"force","w":3.6,"parte":"s"},{"t":"line","p":[124.0,168.0,176.0,168.0],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[160.0,168.0],[160.0,166.7],[159.9,165.3],[159.8,164.0],[159.6,162.7],[159.4,161.4],[159.1,160.1],[158.8,158.8],[158.4,157.5],[158.0,156.2],[157.6,155.0],[157.0,153.7],[156.5,152.5],[155.9,151.3],[155.3,150.1],[154.6,149.0],[153.8,147.9]],"c":"force2","w":2,"parte":"f"},{"t":"text","p":[172.0,157.0],"s":"φ","size":17,"c":"force2","i":true,"parte":"f"},{"t":"text","p":[86,188],"s":"one path","size":14.5,"c":"accent","parte":"a"},{"t":"text","p":[96,96],"s":"the sum","size":15,"c":"force","parte":"s"},{"t":"circle","p":[46,168,4],"c":"ax"},{"t":"rect","p":[322,70,74,74],"c":"force","vuoto":true,"w":2.4,"parte":"q"},{"t":"text","p":[359,112],"s":"P","size":20,"c":"force","i":true,"parte":"q"},{"t":"text","p":[359,166],"s":"its square","size":14.5,"c":"force","parte":"q"}]}
---
$$\parte{q}{P}=\Bigl|\parte{s}{\sum_k}\,\parte{a}{a_k}\Bigr|^2,\qquad a_k=|a_k|\,e^{i\parte{f}{\varphi_k}}$$

[a] $a_k$ : one path: the length says how easy it is, the direction is the phase
[f] $\varphi$ : how much the hand turns between one path and the next
[s] the sum : from start to finish, skipping the stages
[q] $P$ : the area of the square built on the sum
:::

The phase of a path of length $\ell$ is $\varphi=2\pi\tfrac\ell\lambda$: one turn for each wavelength. A reflection against a medium in which light goes slower adds half a turn; against a medium in which it goes faster the phase stays the same.

**Stages are a product of matrices.** If between the start and the finish there are several intermediate stations $m$, the first two rules together give

$$\braket{f}{i}=\sum_m\braket{f}{m}\braket{m}{i}.$$

It is the row-by-column product formula. A succession of apparatuses is a succession of matrices, and a quantum circuit is a sum over all the paths that the bits could take.

**Many paths.** With $N$ equal paths, of amplitude $\tfrac1N$ each and phase $\varphi$ between neighbours,

$$P=\left(\frac{\sin(N\varphi/2)}{N\sin(\varphi/2)}\right)^2.$$

| | $\varphi=0°$ | $\varphi=45°$ | $\varphi=90°$ | first zero |
|---|---|---|---|---|
| $N=2$ | $1$ | $0.854$ | $0.5$ | $180°$ |
| $N=4$ | $1$ | $0.427$ | $0$ | $90°$ |
| $N=8$ | $1$ | $0$ | $0$ | $45°$ |

**Phases in disorder.** If the phases change at random from one run to the next, the arrows form an aimless walk. On average the square of the distance is the sum of the squares of the steps, that is the sum of the probabilities. The rules of ordinary probability come back by themselves, whenever the phases are shuffled. This is the everyday world.

::: approfondimento Principle of least time
Between a lamp and the eye light has infinitely many paths, including those that make absurd detours. Around the fastest path, however, the nearby ones take almost the same time, and so have almost the same phase: the arrows line up. Far from there nearby paths have very different phases, and the arrows go round in circles. What remains is the contribution of the fastest path and its neighbours. That light “chooses” the quickest route, as Fermat said, is the result of this sum.
:::

## The proofs {#dimostrazione}

**The formula for $N$ paths.** Let $z=e^{i\varphi}$. The sum $1+z+\dots+z^{N-1}$ is geometric and equals $\tfrac{z^N-1}{z-1}$. For any angle $|e^{i\alpha}-1|=2|\sin\tfrac\alpha2|$, because it is the chord of an arc $\alpha$ on the circle of radius $1$. So the modulus of the sum is $\left|\tfrac{\sin(N\varphi/2)}{\sin(\varphi/2)}\right|$; dividing by $N$ and squaring gives the formula. It vanishes for the first time at $\tfrac{N\varphi}2=180°$, that is $\varphi=\tfrac{360°}N$. $\square$

**The mean with random phases.** The square of the sum is

$$\Bigl|\sum_ka_k\Bigr|^2=\sum_k|a_k|^2+\sum_{j\ne k}|a_j||a_k|\cos(\varphi_j-\varphi_k).$$

If the phases are independent and uniform on the circle, every cosine has mean zero. What remains is $\sum_k|a_k|^2$. $\square$

**The soap film.** The reflection at the front face goes from air to water and adds half a turn; the one at the back face goes from water to air and adds nothing. The second path crosses the thickness $e$ twice, where the wavelength is $\tfrac\lambda n$, and accumulates $\delta=\tfrac{4\pi ne}\lambda$. With two arrows of length $r$ and the minus sign of the first, $P=r^2|e^{i\delta}-1|^2=4r^2\sin^2\tfrac\delta2$. As $e$ tends to zero so does $P$. $\square$

## Worked examples {#esempi}

::: esempio Reflection from a soap film
Each face reflects $2\%$, and water has index $n=1.33$. How much green light, $\lambda=550$ nanometres, can come back at most? For what thickness? And for what thickness does none come back?

**The maximum.** The two arrows have length $r=\sqrt{0.02}\approx0.141$. Aligned they give $(2r)^2=4\cdot0.02=0.08$: $8\%$, twice the sum.

**The thickness.** We need $\tfrac\delta2=\tfrac{2\pi ne}\lambda=90°$, that is $e=\tfrac\lambda{4n}=\tfrac{550}{5.32}\approx 103$ nanometres.

**The zeros.** For $e=\tfrac\lambda{2n}\approx207$ nanometres, and for $e$ close to zero. In the second case all the colours go dark together: it is the black patch.
:::

::: esempio Amplitudes along paths with an intermediate stop
From a source two stations are reached with amplitudes $0.6$ and $0.8$. From the first one goes to ending $X$ with amplitude $0.8$ and to ending $Y$ with $0.6$; from the second to $X$ with $-0.6$ and to $Y$ with $0.8$. How probable are the two endings? And if a spy notes the station?

**Without a spy.** For $X$: $0.6\cdot0.8-0.8\cdot0.6=0$. For $Y$: $0.6\cdot0.6+0.8\cdot0.8=1$. One always arrives at $Y$.

**With the spy.** For $X$: $0.36\cdot0.64+0.64\cdot0.36=0.4608$. For $Y$ what remains is $0.5392$.

**The reading.** In the first case two matrices were multiplied, in the second the tables of the squares. They give different results because the square of a sum differs from the sum of the squares.
:::

::: esempio Diffraction from a compact disc
The tracks of a compact disc are $1.6$ micrometres apart. At what angle from the perpendicular do they all reinforce each other, for red light of $650$ nanometres and for blue light of $450$?

**The condition.** Neighbouring tracks have paths that differ by $g\sin\vartheta$, with $g=1.6\ \mu\text{m}$. The arrows line up when the difference is $\lambda$.

**The angles.** $\sin\vartheta=\tfrac{650}{1600}\approx0.406$, that is $24°$ for red; $\tfrac{450}{1600}\approx0.281$, that is $16°$ for blue.

**The reading.** A beam one millimetre wide covers $625$ tracks. The peak is about $\tfrac{360°}{625}$ of phase wide, and the colours stay well separated.
:::

```python Which colours come back
from cmath import exp, pi

colours = {"red": 650, "green": 530, "blue": 450}
r, n = 0.02 ** 0.5, 1.33

def comes_back(thickness, wave):
    front = -r
    back = r * exp(2j * pi * 2 * n * thickness / wave)
    return abs(front + back) ** 2

print("  nm", *(f"{c:>6}" for c in colours))
for thickness in (5, 50, 100, 170, 200, 245):
    shares = [f"{100 * comes_back(thickness, o):5.1f}%" for o in colours.values()]
    print(f"{thickness:4}", *shares)
>>> uscita
  nm    red  green   blue
   5   0.0%   0.0%   0.1%
  50   2.9%   4.0%   5.1%
 100   7.4%   8.0%   7.4%
 170   5.3%   1.6%   0.0%
 200   2.3%   0.0%   2.3%
 245   0.0%   3.5%   7.8%
```

At $5$ nanometres the film is black for every colour. At $100$ it reflects almost all of them, and looks white. At $170$ blue is missing and red comes back, at $200$ green is missing, at $245$ red is missing: the tints of a bubble are white light from which one colour has been taken away.

## Common mistakes {#errori}

::: errore Squaring before summing
Calculating the probability of each path and then adding is the third rule, which holds for endings that can be told apart. Before doing the sum it pays to ask: could I know, by looking everywhere, which path was taken? If the answer is no, the amplitudes are added.
:::

::: errore Adding moduli instead of amplitudes
Two arrows of length $0.3$ and $0.4$ can give a sum of any length between $0.1$ and $0.7$. If they are perpendicular it gives $0.5$: there the probability coincides with the ordinary one.
:::

::: errore Conservation of light at a minimum
When the film reflects $0\%$, all the light goes through. Interference moves probability from one ending to another, and the sum over all the endings stays $1$. A calculation giving a different total has forgotten a path or a sign.
:::

## Exercises {#esercizi}

::: esercizio Probability from two amplitudes out of phase [base]
Two paths have amplitudes of modulus $0.3$ each. What is the probability if the phase between the two is $0°$, $90°$, $180°$? In which case does it coincide with the ordinary one?
>>> soluzione
**At $0°$** the sum has length $0.6$: $P=0.36$. **At $180°$** it is zero.
---
**At $90°$**, by Pythagoras, $P=0.3^2+0.3^2=0.18$: it is the ordinary value.
:::

::: esercizio Number of paths through two walls [base]
Between the source and the screen two walls are placed, the first with two slits and the second with three. How many paths lead to a point of the screen? How many amplitudes are multiplied along each path? And how many paths are there with ten walls of two slits?
>>> soluzione
**The paths** are $2\cdot3=6$. Each multiplies three amplitudes: source to first wall, first to second, second to screen.
---
**With ten walls** the paths are $2^{10}=1024$. The product of matrices avoids listing them: it keeps two numbers at a time, one per slit.
:::

::: esercizio Antireflection coating [medio]
On a lens a layer is deposited with index $1.38$, between that of air and that of glass. The two reflections both add half a turn. What minimum thickness turns off green reflections, $\lambda=550$ nanometres? Why do treated lenses have a purplish reflection?
>>> soluzione
**The condition.** The two half turns compensate: only the extra path counts, $2ne$. To cancel we need half a wavelength: $2ne=\tfrac\lambda2$.
---
**The thickness.** $e=\tfrac\lambda{4n}=\tfrac{550}{5.52}\approx 99.6$ nanometres.
---
**The colour.** For red and for blue the cancellation is incomplete. Together they give purple.
:::

::: esercizio Coherent and incoherent sources [medio]
A hundred equal sources each send an amplitude of modulus $a$ to the same point. How intense is the light, compared with a single one, if the phases are all equal? And if they change at random? What happens elsewhere, in the first case?
>>> soluzione
**Equal phases.** $(100a)^2=10\,000\,a^2$: ten thousand times.
---
**Random phases.** On average $100\,a^2$: a hundred times.
---
**Elsewhere** light is missing: the total energy is the same, concentrated in an area a hundred times smaller. This is what makes a laser beam thin.
:::

::: esercizio Amplitudes composed by matrix product [avanzato]
An apparatus transforms the amplitudes of two stations with $M=\begin{pmatrix}\cos\alpha&-\sin\alpha\\\sin\alpha&\cos\alpha\end{pmatrix}$. Starting from the first station, compute the probability of being in the second after one apparatus and after two. Compare it, for $\alpha=30°$, with the one obtained by recording the station between the two. For what number of apparatuses is the second reached with certainty?
>>> soluzione
**The amplitudes.** $M^2$ is the rotation by $2\alpha$. The probabilities are $\sin^2\alpha$ and $\sin^22\alpha$: at $30°$ they are $\tfrac14$ and $\tfrac34$.
---
**Recording in between.** $\tfrac34\cdot\tfrac14+\tfrac14\cdot\tfrac34=\tfrac38$, half as much.
---
**Certainty.** We need $k\alpha=90°$: three apparatuses. With a recording at each step the probability tends instead to $\tfrac12$ and certainty stays out of reach.
:::

## Did you get it? {#domande}

::: domanda Quantity added over alternative paths
A photon can reach a detector along two paths of equal length. On one of the two a filter changes its polarization, which the detector ignores. How is the probability calculated?
(x) By adding the probabilities, if the two polarizations are perpendicular. | The two endings could be told apart with another instrument.
( ) By multiplying the amplitudes of the two paths. | It is the stages of one same path that are multiplied.
( ) By adding the amplitudes, because the detector does not distinguish. | The polarization carries the trace, even if that detector ignores it.
:::

::: domanda Dimming caused by a third path
With two paths open a point is lit. A third is opened and it goes dark. Is this possible?
( ) No, an extra path always adds probability. | This holds for endings that can be told apart.
( ) Yes, but only if the third path absorbs light. | The right phase is enough, with no absorption.
(x) Yes, if the third arrow brings the first two back to the start. | It happens with three equal arrows at $120°$.
:::

::: domanda Absence of interference between ordinary bulbs
Why do two light bulbs on the same wall make no stripes?
(x) Because the phase between the two keeps changing, and on average the stripes wash out. | What remains is the sum of the two lights.
( ) Because they are too weak. | Stripes form even with one photon at a time.
( ) Because the light of bulbs is made of particles. | All light is, lasers included.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The stages of a path are multiplied, indistinguishable paths are added, distinguishable endings add their probabilities.
- An amplitude is an arrow: length and direction. The direction turns with the length of the path.
- With $N$ regular paths the peak narrows as $\tfrac{360°}N$.
- Random phases lead back to ordinary probability.
- Adding over the intermediate stations is doing a product of matrices.
:::

**Before this lesson**: [Interference of single electrons](unit:doppia-fenditura-e-ampiezze-1); [Amplitudes and interference](unit:qubit-1).

**After this lesson**: [The Mach-Zehnder interferometer](unit:doppia-fenditura-e-ampiezze-3).

**Further reading**: R. Feynman, *QED: The Strange Theory of Light and Matter*; R. Feynman, *The Feynman Lectures on Physics*, volume III, chapter 3.
