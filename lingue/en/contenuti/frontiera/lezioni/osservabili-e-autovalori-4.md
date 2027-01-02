---
unit: osservabili-e-autovalori-4
titolo: Time evolution and Rabi oscillations
sottotitolo: How a qubit evolves, and how it is commanded with a wave
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Control of a qubit by a weak field
In a quantum processor a hundred qubits sit on the same piece of silicon, a few centimetres from a cable. From the cable comes a very weak radio wave, for twenty billionths of a second. Qubit number $17$ goes from $\ket0$ to $\ket1$. The other ninety-nine stay where they are. What is special, for them, about that wave?
:::

A quantum gate, on paper, is a matrix. In the laboratory it is energy acting for a certain time. The same physics makes magnetic resonance in hospitals and atomic clocks work, and it is summed up in a single curve.

## The idea in words {#idea}

::: idea A swing and whoever pushes it
A child on a swing oscillates at its own rhythm. Someone pushing gently, but each time at the right moment, takes the child higher and higher. Someone pushing with the same force at the wrong rhythm sometimes helps and sometimes brakes, and the swing makes small, confused movements. The rhythm counts much more than the force.
:::

The rhythm of a qubit is the energy difference between its two levels, divided by Planck's constant. A wave with that frequency moves it; a different wave barely makes it tremble.

The analogy has two limits.

- The swing can go as high as one likes. The qubit reaches $\ket1$, and if the push goes on it comes back.
- The height of the swing can be seen at every instant. For the qubit what grows is the **probability** of finding it in $\ket1$, which is read only by measuring.

## The guided experiment {#esperimento}

The wave has strength $1$ megahertz: this means that, with the right frequency, the qubit makes a round trip in one microsecond.

::: previsione Off-resonance driving
The frequency of the qubit is $5000$ megahertz, that of the wave $5001.5$. What, more or less, is the highest probability that can be reached?
( ) $100\%$, it is enough to wait a little longer.
( ) Almost $100\%$: the error is three parts in ten thousand.
(x) $31\%$
( ) $0\%$
>>> esito
The error must be compared with the strength of the wave, and here it is one and a half times larger: $\tfrac{1^2}{1^2+1.5^2}\approx0.31$. The frequency of the qubit, five thousand times larger, stays out of the calculation.
:::

::: laboratorio grandezze
{"vista":"spinta","spinta":1,"scarto":1.5,"tempo":0.28}
---
Bring the frequency error to zero and find the length that gives $100\%$. Double the strength: how does that length change? Then watch the lower curve: with a longer push does the central hump widen or shrink?
:::

A long, weak push is more selective: the central hump shrinks, and qubits with a slightly different frequency are ignored. A short, strong push is faster and less precise.

## The formalism {#formalismo}

**Without pushes.** Energy is a quantity like the others, with its matrix, which by tradition is called $H$, from Hamilton. Beware: it is the same letter as the Hadamard gate, and the context tells them apart. Its eigenvectors are the **levels**, its eigenvalues the energies $E_0$ and $E_1$.

::: legge Evolution of states of definite energy
A state of definite energy $E$ acquires only a phase: after a time $t$ it is multiplied by $e^{-iEt/\hbar}$. By linearity

$$\alpha\ket0+\beta\ket1\ \longrightarrow\ \alpha\,e^{-iE_0t/\hbar}\ket0+\beta\,e^{-iE_1t/\hbar}\ket1.$$

In compact form $\ket{\psi(t)}=U(t)\ket{\psi(0)}$, with $U(t)=e^{-iHt/\hbar}$ unitary.
:::

Three consequences can be read at once.

- The levels are **stationary**: a common phase is invisible.
- In a superposition the difference counts: the state turns around the $z$ axis of the sphere with frequency $f=\tfrac{E_1-E_0}h$. It is the hand of the clocks of [Phase interferometry](unit:qubit-4).
- The probabilities of $E_0$ and $E_1$ stay still, and with them the mean energy.

**With a push.** To go from one level to the other a wave is needed. Let $\Omega$ be its strength, measured in round trips a second, and $\Delta$ the frequency error.

::: lettura Rabi oscillations
{"w":440,"h":194,"items":[{"t":"line","p":[46,150,418.1,150],"c":"muted","w":1.4},{"t":"line","p":[46,150,46,24.6],"c":"muted","w":1.4},{"t":"line","p":[168,146,168,154],"c":"muted","w":1.4},{"t":"text","p":[168,170],"s":"1","size":13.5,"c":"muted"},{"t":"line","p":[290,146,290,154],"c":"muted","w":1.4},{"t":"text","p":[290,170],"s":"2","size":13.5,"c":"muted"},{"t":"line","p":[412,146,412,154],"c":"muted","w":1.4},{"t":"text","p":[412,170],"s":"3","size":13.5,"c":"muted"},{"t":"line","p":[46,38,418.1,38],"c":"muted","w":1.2,"dash":true},{"t":"poly","pts":[[46.0,150.0],[49.0,149.3],[52.1,147.3],[55.1,143.9],[58.2,139.3],[61.2,133.6],[64.3,126.9],[67.3,119.4],[70.4,111.3],[73.5,102.8],[76.5,94.0],[79.6,85.2],[82.6,76.7],[85.7,68.6],[88.7,61.1],[91.8,54.4],[94.8,48.7],[97.8,44.1],[100.9,40.7],[103.9,38.7],[107.0,38.0],[110.0,38.7],[113.1,40.7],[116.1,44.1],[119.2,48.7],[122.2,54.4],[125.3,61.1],[128.4,68.6],[131.4,76.7],[134.4,85.2],[137.5,94.0],[140.6,102.8],[143.6,111.3],[146.6,119.4],[149.7,126.9],[152.8,133.6],[155.8,139.3],[158.9,143.9],[161.9,147.3],[164.9,149.3],[168.0,150.0],[171.0,149.3],[174.1,147.3],[177.2,143.9],[180.2,139.3],[183.2,133.6],[186.3,126.9],[189.3,119.4],[192.4,111.3],[195.5,102.8],[198.5,94.0],[201.5,85.2],[204.6,76.7],[207.7,68.6],[210.7,61.1],[213.8,54.4],[216.8,48.7],[219.8,44.1],[222.9,40.7],[226.0,38.7],[229.0,38.0],[232.0,38.7],[235.1,40.7],[238.2,44.1],[241.2,48.7],[244.2,54.4],[247.3,61.1],[250.3,68.6],[253.4,76.7],[256.5,85.2],[259.5,94.0],[262.5,102.8],[265.6,111.3],[268.6,119.4],[271.7,126.9],[274.8,133.6],[277.8,139.3],[280.9,143.9],[283.9,147.3],[287.0,149.3],[290.0,150.0],[293.0,149.3],[296.1,147.3],[299.2,143.9],[302.2,139.3],[305.2,133.6],[308.3,126.9],[311.3,119.4],[314.4,111.3],[317.4,102.8],[320.5,94.0],[323.6,85.2],[326.6,76.7],[329.7,68.6],[332.7,61.1],[335.8,54.4],[338.8,48.7],[341.8,44.1],[344.9,40.7],[347.9,38.7],[351.0,38.0],[354.1,38.7],[357.1,40.7],[360.2,44.1],[363.2,48.7],[366.2,54.4],[369.3,61.1],[372.3,68.6],[375.4,76.7],[378.4,85.2],[381.5,94.0],[384.6,102.8],[387.6,111.3],[390.7,119.4],[393.7,126.9],[396.8,133.6],[399.8,139.3],[402.8,143.9],[405.9,147.3],[408.9,149.3],[412.0,150.0]],"c":"force","w":3,"parte":"g"},{"t":"poly","pts":[[46.0,150.0],[48.3,149.6],[50.6,148.5],[52.9,146.6],[55.1,144.1],[57.4,141.2],[59.7,137.8],[62.0,134.2],[64.3,130.6],[66.6,127.0],[68.9,123.7],[71.2,120.8],[73.5,118.5],[75.7,116.8],[78.0,115.8],[80.3,115.6],[82.6,116.1],[84.9,117.4],[87.2,119.4],[89.5,122.0],[91.8,125.0],[94.0,128.5],[96.3,132.1],[98.6,135.7],[100.9,139.2],[103.2,142.5],[105.5,145.2],[107.8,147.5],[110.0,149.0],[112.3,149.9],[114.6,149.9],[116.9,149.2],[119.2,147.8],[121.5,145.7],[123.8,143.0],[126.1,139.8],[128.4,136.3],[130.6,132.7],[132.9,129.1],[135.2,125.6],[137.5,122.5],[139.8,119.8],[142.1,117.7],[144.4,116.3],[146.6,115.6],[148.9,115.7],[151.2,116.6],[153.5,118.1],[155.8,120.4],[158.1,123.2],[160.4,126.4],[162.7,130.0],[164.9,133.6],[167.2,137.2],[169.5,140.6],[171.8,143.7],[174.1,146.2],[176.4,148.2],[178.7,149.5],[181.0,150.0],[183.2,149.7],[185.5,148.7],[187.8,147.0],[190.1,144.6],[192.4,141.7],[194.7,138.4],[197.0,134.8],[199.3,131.2],[201.5,127.6],[203.8,124.2],[206.1,121.3],[208.4,118.8],[210.7,117.0],[213.0,115.9],[215.3,115.5],[217.6,116.0],[219.8,117.1],[222.1,119.0],[224.4,121.5],[226.7,124.5],[229.0,127.9],[231.3,131.5],[233.6,135.1],[235.9,138.7],[238.2,141.9],[240.4,144.8],[242.7,147.1],[245.0,148.8],[247.3,149.8],[249.6,150.0],[251.9,149.4],[254.2,148.1],[256.5,146.1],[258.7,143.5],[261.0,140.4],[263.3,136.9],[265.6,133.3],[267.9,129.7],[270.2,126.2],[272.5,123.0],[274.8,120.2],[277.0,118.0],[279.3,116.5],[281.6,115.7],[283.9,115.6],[286.2,116.4],[288.5,117.8],[290.8,120.0],[293.0,122.7],[295.3,125.9],[297.6,129.4],[299.9,133.0],[302.2,136.6],[304.5,140.1],[306.8,143.2],[309.1,145.9],[311.3,147.9],[313.6,149.3],[315.9,150.0],[318.2,149.8],[320.5,148.9],[322.8,147.3],[325.1,145.0],[327.4,142.2],[329.7,139.0],[331.9,135.4],[334.2,131.8],[336.5,128.2],[338.8,124.8],[341.1,121.7],[343.4,119.2],[345.7,117.3],[347.9,116.0],[350.2,115.5],[352.5,115.8],[354.8,116.9],[357.1,118.6],[359.4,121.0],[361.7,124.0],[364.0,127.3],[366.2,130.9],[368.5,134.5],[370.8,138.1],[373.1,141.4],[375.4,144.4],[377.7,146.8],[380.0,148.6],[382.3,149.7],[384.6,150.0],[386.8,149.5],[389.1,148.3],[391.4,146.4],[393.7,143.9],[396.0,140.9],[398.3,137.5],[400.6,133.9],[402.8,130.3],[405.1,126.7],[407.4,123.5],[409.7,120.6],[412.0,118.3]],"c":"accent","w":2.6,"parte":"s"},{"t":"text","p":[34,43],"s":"1","size":14,"c":"muted"},{"t":"circle","p":[107.0,38,6],"c":"force3","parte":"x"},{"t":"text","p":[107.0,24],"s":"X","size":17,"c":"force3","parte":"x"},{"t":"text","p":[245.0,26],"s":"right frequency","size":14.5,"c":"force","a":"start","parte":"g"},{"t":"text","p":[290,80.6],"s":"wrong","size":14.5,"c":"accent","parte":"s"},{"t":"text","p":[418.1,186],"s":"time","size":14,"c":"muted","a":"end"}]}
---
$$P_1(t)=\frac{\Omega^2}{\Omega^2+\Delta^2}\ \sin^2\!\Bigl(\pi\sqrt{\Omega^2+\Delta^2}\;t\Bigr)$$

[g] $\Delta=0$ : right frequency: it reaches $1$ and comes back
[s] $\Delta\ne0$ : wrong frequency: faster and lower
[x] $t=\tfrac1{2\Omega}$ : the push that produces the gate $X$
:::

::: metodo Implementation of a gate
1. Measure the frequency of the qubit and tune the wave, so that $\Delta=0$.
2. Choose the strength $\Omega$. A push of length $t$ rotates the state by an angle $360°\cdot\Omega t$ on the sphere.
3. For an $X$ $180°$ are needed: $t=\tfrac1{2\Omega}$. For an even superposition $90°$: $t=\tfrac1{4\Omega}$.
4. Shift the initial phase of the wave to change the axis of rotation, between $x$ and $y$.
:::

Rotations around $x$ and $y$, plus the rotations around $z$ obtained by waiting, are enough for any gate on one qubit. The station on single-qubit gates will start from here.

::: approfondimento Nuclear magnetic resonance
In $1938$ Isidor Rabi flipped the nuclei of a beam of molecules with a radio wave, and saw the probability rise and fall as the field varied. Eight years later the same resonance was found in water and in paraffin. In a magnetic resonance machine the field changes slightly from point to point, and so does the frequency of the hydrogen nuclei: every frequency tells of a different place in the body. The wave used has photons more than a hundred billion times less energetic than X-rays.
:::

## The proofs {#dimostrazione}

**The evolution is unitary.** In the basis of the levels $U(t)$ is diagonal, with entries of modulus $1$: it preserves inner products. With an arbitrary linear matrix the probabilities would stop adding up to one. Differentiating with respect to time we find $i\hbar\tfrac{\mathrm d}{\mathrm dt}\ket\psi=H\ket\psi$, the **Schrödinger equation**. $\square$

**The Rabi formula, with a rotation.** Let us watch the qubit from a merry-go-round turning with the frequency of the wave. There the wave is still, and pushes around the $x$ axis with frequency $\Omega$. The qubit, which turns at almost the same speed, keeps a residual rotation $\Delta$ around $z$. The two together are a single rotation, of frequency $\Omega'=\sqrt{\Omega^2+\Delta^2}$, around an axis tilted by an angle $\alpha$ from $z$, with $\sin\alpha=\tfrac\Omega{\Omega'}$.

The point starts from the north pole and follows a circle around that axis. After an angle $\beta=2\pi\Omega't$ its height is $z=\cos^2\alpha+\sin^2\alpha\cos\beta$. So

$$P_1=\frac{1-z}2=\sin^2\alpha\;\frac{1-\cos\beta}2=\frac{\Omega^2}{\Omega'^2}\sin^2(\pi\Omega't).\qquad\square$$

With a tilted axis the circle misses the south pole: this is why with the wrong frequency $\ket1$ stays out of reach.

## Worked examples {#esempi}

::: esempio Strength required for an $X$ gate
A gate $X$ lasting $20$ nanoseconds is wanted. What strength is needed? A neighbouring qubit has a frequency different by $200$ megahertz: how much, at most, does the same wave disturb it?

**The strength.** $\Omega=\tfrac1{2t}=\tfrac1{4\cdot10^{-8}}=25$ megahertz.

**The neighbour.** $\tfrac{25^2}{25^2+200^2}=\tfrac{625}{40\,625}\approx 1.5\%$.

**The reading.** Too much, for a long computation. The remedies are pushes that rise and fall gently, frequencies further apart, slower gates. Each costs something.
:::

::: esempio Temperature and thermal population
A superconducting circuit has $f=5$ gigahertz. At what temperature does heat have the energy $hf$ of a jump? How often would the qubit be in $\ket1$ by itself, at $20$ millikelvin and at room temperature? Boltzmann's constant is $1.38\cdot10^{-23}\ \text{J/K}$.

**The temperature.** $\tfrac{6.63\cdot10^{-34}\cdot5\cdot10^9}{1.38\cdot10^{-23}}\approx 0.24$ kelvin.

**At $20$ millikelvin.** The ratio is $12$, and the probability about $e^{-12}\approx 6\cdot10^{-6}$. **At $300$ kelvin** it is practically $50\%$.

**The reading.** The refrigerators of quantum processors serve to begin every computation from $\ket0$.
:::

::: esempio Resonance frequency of hydrogen
A hydrogen nucleus in a field of $1$ tesla has frequency $42.6$ megahertz. In a machine of $1.5$ teslas, what wave is needed? If the field grows by $10$ milliteslas per metre, how much do the frequencies of two points one millimetre apart differ?

**The wave.** $42.6\cdot1.5\approx 63.9$ megahertz, a little below FM radio.

**The difference.** The field changes by $10^{-5}$ teslas: $42.6\cdot10^6\cdot10^{-5}=426$ hertz.

**The reading.** To separate them a weak, long push is needed, with $\Omega$ smaller than $426$ hertz: a few milliseconds. The sharpness of the image is paid for in time.
:::

```python Many small steps
from math import hypot, pi, sin

def simulate(strength, error, t, steps=20000):
    # Schrödinger equation seen from the merry-go-round, one step at a time
    a, b, dt = 1 + 0j, 0j, t / steps
    for _ in range(steps):
        half_a = a - 0.5j * dt * pi * (error * a + strength * b)
        half_b = b - 0.5j * dt * pi * (strength * a - error * b)
        a -= 1j * dt * pi * (error * half_a + strength * half_b)
        b -= 1j * dt * pi * (strength * half_a - error * half_b)
    return abs(b) ** 2

print("strength  error  time  simulated  formula")
for f, d, t in ((1, 0, 0.5), (1, 0, 0.25), (1, 1.5, 0.28), (1, 1.5, 0.5), (3, 1.5, 0.15)):
    w = hypot(f, d)
    print(f"{f:5} {d:7} {t:6} {simulate(f, d, t):9.4f} {(f / w * sin(pi * w * t)) ** 2:8.4f}")
>>> uscita
strength  error  time  simulated  formula
    1       0    0.5    1.0000   1.0000
    1       0   0.25    0.5000   0.5000
    1     1.5   0.28    0.3076   0.3076
    1     1.5    0.5    0.0286   0.0286
    3     1.5   0.15    0.7999   0.7999
```

The program knows only the equation: at each step it updates the two amplitudes by very little. The Rabi formula skips all the steps with one idea, the merry-go-round.

## Common mistakes {#errori}

::: errore Free state believed to be still
It stays still in $\ket0$ or in $\ket1$. In a superposition it turns around the $z$ axis billions of times a second. The programmer does not notice, because the electronics counts the turns and adjusts the phase of every following wave.
:::

::: errore Greater strength in place of the right frequency
With $\Omega$ much larger than $\Delta$ the error weighs less, and this is true. But the hump widens, and the wave begins to move the neighbouring qubits too. Tuning the frequency costs less.
:::

::: errore Excessive duration of the pulse
A push twice as long as the right one brings the qubit back to $\ket0$. The probability oscillates, and the time must be measured out: an error of $5\%$ in the length leaves $0.6\%$ of probability in the wrong place.
:::

## Exercises {#esercizi}

::: esercizio Half-rotation gate [base]
With $\Omega=2$ megahertz and the right frequency, how long does a gate $X$ last? After a third of that time, what is $P_1$?
>>> soluzione
**The length.** $\tfrac1{2\cdot2}=0.25$ microseconds.
---
**At one third.** The rotation is $60°$ on the sphere, and $P_1=\sin^230°=0.25$.
:::

::: esercizio Detuning equal to the strength [base]
If $\Delta=\Omega=1$ megahertz, what is the largest $P_1$? After how long is it first reached?
>>> soluzione
**The maximum.** $\tfrac1{1+1}=0.5$.
---
**The time.** $\Omega'=\sqrt2$, and the sine is $1$ at $t=\tfrac1{2\sqrt2}\approx 0.354$ microseconds, earlier than with the right frequency.
:::

::: esercizio Spectroscopy of a qubit [medio]
A newly built qubit has unknown frequency. Pushes of strength $0.1$ megahertz and length $5$ microseconds are sent, changing the frequency at every series. What is observed? How wide is the hump, at half height, more or less? And with pushes ten times weaker and longer?
>>> soluzione
**The signal.** $P_1$ stays near zero except near the frequency of the qubit, where it rises to $1$, because $\Omega t=\tfrac12$.
---
**The width.** For $\Delta=\Omega$ the largest possible value is already $\tfrac12$, and with this length $P_1=\tfrac12\sin^2(\pi\sqrt2\cdot0.5)\approx 0.32$. Half height falls at $\Delta\approx0.8\,\Omega$: the hump is about $0.16$ megahertz wide.
---
**Ten times longer** pushes make it ten times narrower. It pays to begin with strong pushes, to find the region, and then weaken them.
:::

::: esercizio Free precession [medio]
A qubit with $f=5$ gigahertz is in $\ket+$. In which state is it after $50$ picoseconds? And after $100$? How precise must a clock be to know the phase within one degree?
>>> soluzione
**The turn.** A full turn takes $\tfrac1{5\cdot10^9}=200$ picoseconds.
---
**The states.** After $50$ picoseconds it has turned by $90°$ around $z$: $\tfrac{\ket0-i\ket1}{\sqrt2}$, with the signs of our convention. After $100$ it is in $\ket-$.
---
**The clock.** $\tfrac{200}{360}\approx0.56$ picoseconds per degree.
:::

::: esercizio Sensitivity to the duration error [avanzato]
With the right frequency a push lasts $(1+\varepsilon)$ times the time of the gate $X$. Show that the probability of staying in $\ket0$ is about $\tfrac{\pi^2\varepsilon^2}4$. What is it for $\varepsilon=1\%$? How many such gates can be put in a row before the error, adding up in amplitude always in the same direction, reaches $10\%$?
>>> soluzione
**The probability.** $P_0=\cos^2\bigl(\tfrac\pi2(1+\varepsilon)\bigr)=\sin^2\tfrac{\pi\varepsilon}2\approx\tfrac{\pi^2\varepsilon^2}4$.
---
**With one per cent.** $2.5\cdot10^{-4}$: it looks negligible.
---
**In a row** the angles add up: after $k$ gates the error is $\tfrac{\pi^2k^2\varepsilon^2}4$. It reaches $0.1$ for $k=\tfrac{2\sqrt{0.1}}{\pi\varepsilon}\approx 20$. Systematic errors grow with the square of the number of gates, random ones only in proportion.
:::

## Did you get it? {#domande}

::: domanda Common shift of the levels
Both levels of a qubit are raised by $1$ joule. What changes in its experiments?
(x) Nothing: only the difference between the levels counts. | A common, invisible phase is added.
( ) It goes to $\ket1$ by itself. | A stationary level stays where it is.
( ) It turns faster. | The frequency is the difference of the energies, which stays the same.
:::

::: domanda Pulse of double duration
A push of length $t$ takes $\ket0$ to $\ket1$. What does a push of length $2t$ do?
( ) It takes it to $\ket1$ more surely. | At $t$ it was already complete.
(x) It brings it back to $\ket0$. | It is a full turn on the sphere.
( ) It destroys the qubit. | The energy involved is that of a microwave photon.
:::

::: domanda Ratio between detuning and strength
A wave has a frequency wrong by $2$ megahertz. With what strength does it disturb a qubit most?
(x) With $10$ megahertz. | $\tfrac{100}{100+4}$, that is $96\%$.
( ) The strength does not matter: only the frequency counts. | What counts is the ratio of the two.
( ) With $0.1$ megahertz, because it acts longer. | The most it could reach is $0.25\%$, for any length.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A state of definite energy acquires only a phase; a superposition turns with frequency $\tfrac{E_1-E_0}h$.
- The evolution of an isolated system is unitary: $U(t)=e^{-iHt/\hbar}$.
- A tuned wave takes the qubit from $\ket0$ to $\ket1$ and back, with frequency $\Omega$.
- With an error $\Delta$ the probability stops at $\tfrac{\Omega^2}{\Omega^2+\Delta^2}$.
- Long, weak pushes tell close frequencies apart; short, strong ones are fast and less selective.
:::

**Before this lesson**: [Commutators and uncertainty](unit:osservabili-e-autovalori-3); [Phase interferometry](unit:qubit-4).

**After this lesson**: [States of two qubits](unit:sistemi-composti-ed-entanglement-1); [Composite pulses](unit:porte-a-un-qubit-4), for wrong pushes; [Temperature and state preparation](unit:piattaforme-fisiche-1), for real machines; [Hamiltonian and energy levels](unit:simulazione-quantistica-1).

**Further reading**: R. Feynman, *The Feynman Lectures on Physics*, volume III, chapters 8 and 9; J. J. Sakurai, *Modern Quantum Mechanics*, sections 2.1 and 5.5; P. Krantz and others, “A quantum engineer's guide to superconducting qubits”, 2019.
