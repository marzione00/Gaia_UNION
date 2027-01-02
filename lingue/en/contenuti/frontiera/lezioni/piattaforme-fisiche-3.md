---
unit: piattaforme-fisiche-3
titolo: Trapped ions and neutral atoms
sottotitolo: Qubits identical by nature, and two ways of making them talk to each other
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Interaction between isolated atoms
A rubidium atom in a vacuum is an almost perfect qubit: it has two extremely stable levels, it is equal to every other rubidium atom in the universe, it lasts for seconds. You place a second one five millionths of a metre away. The two ignore each other completely, and this is precisely the reason they last. How do you make a gate between them?
:::

The previous lesson built an atom of metal, different from every other and to be tuned by hand. Here we start from real atoms. The problem is reversed: quality comes free, the meeting has to be arranged. A strong interaction must be switched on for a millionth of a second, and then switched off completely.

## The idea in words {#idea}

::: idea Two ways of making oneself heard
Two people sitting at the ends of a seesaw feel each other without touching: if one moves, the other notices through the plank. So do **ions**, bound by electric repulsion in a row that vibrates all together. Two people in a room, if one spreads her arms wide, fill all the space: the other must keep his closed. So do **neutral atoms**, inflated for an instant to a thousand times their size.
:::

In both cases the information lies in two quiet levels, and the interaction uses something else: the motion, or a very high level. When the gate is over one goes back to the quiet levels, and all is silent.

The analogy has two limits.

- Whoever is on the seesaw knows of having been moved. At the end of a gate between ions the motion must return identical to before, otherwise it would stay bound to the qubits and spoil them.
- Arms are opened one person at a time. With two nearby atoms one is excited, and **nobody** knows which: it is a superposition of the two cases.

## The guided experiment {#esperimento}

In the laboratory two rubidium atoms receive the same laser. The circle is the region in which an excited atom prevents the other from being excited. Below, how often only one is found excited, and how often both.

::: previsione Collective Rabi frequency
A single atom goes from the rest level to the high one in $250$ nanoseconds. How long do two very close atoms, lit together, take to go to the state with **one** excited atom?
( ) $500$ nanoseconds: they must share the laser.
( ) $250$ nanoseconds, as when alone.
(x) $177$ nanoseconds.
( ) $125$ nanoseconds, half.
>>> esito
Two roads lead to the same state, and their amplitudes add up. The strength grows by $\sqrt2$, and the time is divided by $\sqrt2$. This speed-up is the proof that the two atoms move as one.
:::

::: laboratorio macchine
{"vista":"blocco","distanza":5,"forza":2}
---
Move the atoms apart half a micrometre at a time: when does the “both” curve appear? At what distance do the two go back to acting each on its own? Then put them back at $7$ micrometres and increase the strength of the laser: does the blockade get stronger or weaker?
:::

The blockade gives way around $8$ micrometres, and at $12$ the two are almost independent. A stronger laser shrinks the circle, because it overcomes a higher obstacle. Fast gates therefore call for closer atoms.

## The formalism {#formalismo}

**Two levels that feel nothing.** In an atom or an ion $\ket0$ and $\ket1$ are usually two **hyperfine** levels: they differ in the orientation of the nucleus with respect to the electron. They are the same as in atomic clocks, and for caesium the jump of $9\,192\,631\,770$ hertz defines the second. All the atoms have the same frequency, with no need to tune it.

**Ions: the shared motion.** An ion is charged, and an oscillating electric field keeps it suspended. Two ions repel each other and the trap brings them back together: they rest a few micrometres apart. If one moves, the other moves. The row has its modes of vibration, like a string: all together, with the frequency $f$ of the trap, or in opposite directions, with frequency $\sqrt3\,f$.

A laser pushes each ion in a direction that depends on its state. If the two states are equal the row moves in one way, if they are different in another, and the [phase](unit:porte-a-piu-qubit-2) left at the end is different. It is a controlled gate, and works even between two ions far apart in the row.

**Neutral atoms: the giant level.** A laser takes the electron to a very high level, called a **Rydberg** level: for rubidium, often the seventieth. The electron is then a quarter of a micrometre from the nucleus, and the atom becomes extremely sensitive to its neighbours. Two inflated atoms at distance $r$ have an extra energy $V=\tfrac{C_6}{r^6}$.

::: lettura A level out of place
{"w":452,"h":216,"items":[{"t":"line","p":[60,170,126,170],"c":"ax","w":3},{"t":"text","p":[42,175],"s":"gg","size":15,"c":"ax","i":true},{"t":"line","p":[60,108,126,108],"c":"ax","w":3},{"t":"text","p":[42,113],"s":"W","size":15,"c":"ax","i":true},{"t":"line","p":[60,46,126,46],"c":"force3","w":3},{"t":"text","p":[42,51],"s":"rr","size":15,"c":"force3","i":true},{"t":"arrow","p":[93,166,93,112],"c":"force","w":3,"parte":"o"},{"t":"text","p":[108,144],"s":"√2 Ω","size":14.5,"c":"force","a":"start","parte":"o"},{"t":"arrow","p":[93,104,93,50],"c":"force","w":3},{"t":"text","p":[93,204],"s":"far apart","size":15,"c":"ax"},{"t":"line","p":[274,170,340,170],"c":"ax","w":3},{"t":"text","p":[256,175],"s":"gg","size":15,"c":"ax","i":true},{"t":"line","p":[274,108,340,108],"c":"ax","w":3},{"t":"text","p":[256,113],"s":"W","size":15,"c":"ax","i":true},{"t":"line","p":[274,18,340,18],"c":"force3","w":3},{"t":"text","p":[256,23],"s":"rr","size":15,"c":"force3","i":true},{"t":"arrow","p":[307,166,307,112],"c":"force","w":3,"parte":"o"},{"t":"text","p":[322,144],"s":"√2 Ω","size":14.5,"c":"force","a":"start","parte":"o"},{"t":"line","p":[274,46,340,46],"c":"muted","w":1.6,"dash":"4 4"},{"t":"arrow","p":[307,104,307,50],"c":"muted","w":2.4},{"t":"arrow","p":[356,46,356,19],"c":"accent","w":2.4,"parte":"v"},{"t":"text","p":[368,38],"s":"V = C₆/r⁶","size":15,"c":"accent","i":true,"a":"start","parte":"v"},{"t":"text","p":[307,204],"s":"close","size":15,"c":"ax"}]}
---
$$\ket{gg}\xrightarrow{\ \parte{o}{\sqrt2\,\Omega}\ }\ket W=\tfrac{\ket{gr}+\ket{rg}}{\sqrt2}\qquad\parte{v}{E_{rr}\to E_{rr}+\frac{C_6}{r^6}}$$

[o] $\sqrt2\,\Omega$ : two roads to the same state: the passage is faster than for a single atom
[v] $V$ : their repulsion shifts the level with two excited atoms, and the laser no longer finds it
:::

::: legge Blockade radius
A laser of strength $\Omega$ excites only one atom among all those that lie within

$$R_b=\Bigl(\frac{C_6}{\Omega}\Bigr)^{1/6}.$$

At distance $r<R_b$ the probability of exciting two is at most of the order of $\tfrac{\Omega^2}{2V^2}$.
:::

For level $70$ of rubidium $C_6\approx8.6\cdot10^5$ megahertz times micrometre to the sixth. With $\Omega=2$ megahertz the radius is $8.7$ micrometres. The sixth power makes it almost insensitive to details: halving it takes a laser $64$ times stronger.

::: metodo CZ gate in three pulses
The laser acts only on whatever is in $\ket1$. The two atoms are inside the blockade radius.

1. On the control a pulse that takes $\ket1$ to the giant level.
2. On the target a double pulse, there and back: if it succeeds it leaves a minus sign. If the control is inflated, it is blocked and nothing happens.
3. On the control the return, which completes a turn and leaves another minus sign.
:::

The signs are $+$ for $\ket{00}$ and $-$ for the other three. With a $Z$ on each atom they become $+,+,+,-$: a CZ. In today's machines a single pulse on both atoms together is preferred, shorter and more precise, and the principle is the same.

**Who talks to whom.** On a chip every qubit has its neighbours, and a [CNOT between distant ones](unit:universalita-e-compilazione-3) costs swaps. Ions and atoms can be **moved**: ions along the lanes of a chip, atoms gripped by tweezers of light. Any pair can meet, and the price is the travel time.

::: approfondimento Development of two-qubit gates
Ignacio Cirac and Peter Zoller proposed the gate between ions in $1995$, and in the same year David Wineland's group, with Christopher Monroe, realized it on a single ion, using its motion as the second qubit. The blockade between atoms was proposed in $2000$ and shown on two atoms in $2009$. In mid-$2026$ an ion machine with $98$ barium qubits reports an average fidelity of $99.921\%$ for the gates between two qubits, and in laboratory tests on a few ions $99.99\%$ has been exceeded; for neutral atoms the best value published by then is $99.854\%$. Arrays of more than six thousand atoms have already been held together, so far without computing with them.
:::

## The proofs {#dimostrazione}

**The root of two.** The laser acts on each atom with the same strength. From $\ket{gg}$ it leads to $\tfrac\Omega2\bigl(\ket{gr}+\ket{rg}\bigr)=\tfrac{\sqrt2\,\Omega}2\ket W$. If $\ket{rr}$ is out of play two levels remain, $\ket{gg}$ and $\ket W$, connected with strength $\sqrt2\,\Omega$: they oscillate like a [qubit pushed at resonance](unit:osservabili-e-autovalori-4). $\square$

**How solid the blockade is.** From $\ket W$ to $\ket{rr}$ the strength is again $\sqrt2\,\Omega$, and the frequency offset is $V$. When $V$ is much larger, the amplitude of $\ket{rr}$ follows that of $\ket W$ without ever filling up, and stays below $\tfrac{\sqrt2\,\Omega}{2V}$ times it. The square is $\tfrac{\Omega^2}{2V^2}$. $\square$

**The signs of the three pulses.** A complete turn of a qubit between two levels brings it back where it was with a minus sign. $\ket{00}$ sees nothing. $\ket{01}$: the target makes one turn. $\ket{10}$: the control makes half a turn, waits, makes the other half. $\ket{11}$: as before, and the target is blocked. A single minus sign in three cases out of four. $\square$

## Worked examples {#esempi}

::: esempio Rydberg blockade at five micrometres
With $\Omega=2$ megahertz and $r=5$ micrometres, what is $V$? How solid is the blockade? How long does a CZ in three pulses last?

**The energy.** $\tfrac{862\,690}{5^6}\approx55$ megahertz, twenty-eight times $\Omega$.

**The blockade.** $\tfrac{2^2}{2\cdot55^2}\approx6.6\cdot10^{-4}$, the same $0.07\%$ read in the laboratory.

**The duration.** Half a turn lasts $\tfrac1{2\Omega}=250$ nanoseconds. A half, a whole one, a half: one microsecond in all.
:::

::: esempio Vibrational modes of two ions
Two barium ions ($137$ mass units) sit in a trap of $1$ megahertz. At what distance do they rest?

**The equilibrium.** The trap pushes each with $m\omega^2\tfrac d2$, the repulsion with $\tfrac{k}{d^2}$, where $k=2.31\cdot10^{-28}$ newton square metres.

**The distance.** $d^3=\tfrac{2k}{m\omega^2}=\tfrac{4.61\cdot10^{-28}}{2.27\cdot10^{-25}\cdot3.95\cdot10^{13}}\approx5.1\cdot10^{-17}$ cubic metres: $d\approx3.7$ micrometres.

**The reading.** It is more than the wavelength of light: a well-focused laser hits one and leaves the other alone.
:::

::: esempio Distance for a given error
With $\Omega=4$ megahertz we want a probability of double excitation below one in a thousand. At what maximum distance can the atoms be?

**The energy.** $\tfrac{\Omega^2}{2V^2}=10^{-3}$ gives $V=\tfrac\Omega{\sqrt{0.002}}\approx22.4\,\Omega\approx89$ megahertz.

**The distance.** $\bigl(\tfrac{862\,690}{89}\bigr)^{1/6}\approx4.6$ micrometres, $60\%$ of the blockade radius.

**Outside the gate** the atoms must be moved away by a few radii, otherwise the laser would bind those it should not.
:::

```python Two atoms under the same laser
from math import pi, sin, sqrt

C6, OMEGA = 862_690.0, 2.0                           # MHz times micrometre to the sixth, MHz

def run(r, duration=1.0):
    """Amplitudes of gg, W, rr, step by step: maximum of rr and first peak of W."""
    V, g = 2 * pi * C6 / r**6, 2 * pi * OMEGA / sqrt(2)
    H = ((0, g, 0), (g, 0, g), (0, g, V))
    dt = min(1e-3, 0.02 / V)
    s = [1 + 0j, 0j, 0j]

    def slope(v):
        return [-1j * sum(H[i][k] * v[k] for k in range(3)) for i in range(3)]

    double, peak, t = 0.0, (0.0, 0.0), 0.0
    while t < duration:
        a = slope(s)
        b = slope([x + dt / 2 * y for x, y in zip(s, a)])
        c = slope([x + dt / 2 * y for x, y in zip(s, b)])
        d = slope([x + dt * y for x, y in zip(s, c)])
        s = [x + dt / 6 * (p + 2 * q + 2 * u + w) for x, p, q, u, w in zip(s, a, b, c, d)]
        t += dt
        double = max(double, abs(s[2]) ** 2)
        if t < 0.3:
            peak = max(peak, (abs(s[1]) ** 2, t))
    return double, peak

print(f"blockade radius: {(C6 / OMEGA) ** (1 / 6):.1f} micrometres")
for r in (5, 7, 9, 16):
    double, (w, t) = run(r)
    print(f"r = {r:2}: both {100 * double:6.2f}%, one only {100 * w:5.1f}% after {1000 * t:.0f} ns")

print("signs after the three pulses, and with a Z on each:")
for control in (0, 1):
    for target in (0, 1):
        sign = -1 if control or target else 1
        print(f"  {control}{target}: {sign:+d}  {sign * (-1) ** (control + target):+d}")
>>> uscita
blockade radius: 8.7 micrometres
r =  5: both   0.07%, one only  99.9% after 177 ns
r =  7: both   5.06%, one only  96.3% after 176 ns
r =  9: both  67.38%, one only  52.9% after 133 ns
r = 16: both  99.96%, one only  50.0% after 125 ns
signs after the three pulses, and with a Z on each:
  00: +1  +1
  01: -1  +1
  10: -1  +1
  11: -1  -1
```

At five micrometres the peak arrives after $177$ nanoseconds, that is $\tfrac{250}{\sqrt2}$. At sixteen the two atoms are independent: halfway each is excited one time in two, and only one of the two in $50\%$ of cases.

## Common mistakes {#errori}

::: errore Collective excitation mistaken for a random choice
“The blockade lets only one be excited, by chance.” If it were chance there would be a mixture, and no common oscillation. $\ket W$ is a superposition, a true entangled state, and the rhythm $\sqrt2\,\Omega$ proves it.
:::

::: errore Dwelling in the Rydberg level
A Rydberg atom lasts a hundred microseconds or so and feels every stray electric field. One passes through it for the time of a gate and comes back at once: the information lives in the quiet levels.
:::

::: errore Neglected gate duration
A gate between ions lasts tens or hundreds of microseconds, and moving them costs more. A superconducting circuit makes a gate in a few tens of nanoseconds. Atoms win in quality and in freedom of meeting, circuits in speed: for a long problem this too counts.
:::

## Exercises {#esercizi}

::: esercizio Blockade radius and Rabi frequency [base]
Compute the blockade radius for $\Omega=1$ and for $\Omega=8$ megahertz, with $C_6=862\,690$.
>>> soluzione
**The first.** $862\,690^{1/6}\approx9.8$ micrometres.
---
**The second.** $8^{1/6}=\sqrt2$, so $\tfrac{9.8}{\sqrt2}\approx6.9$ micrometres.
:::

::: esercizio Dependence of the interaction on distance [base]
Two atoms go from $4$ to $8$ micrometres. By how many times is $V$ reduced? What is it in the two cases?
>>> soluzione
**The factor.** $2^6=64$.
---
**The values.** $\tfrac{862\,690}{4096}\approx211$ megahertz, and $3.3$ megahertz.
:::

::: esercizio Neighbours within the blockade radius [medio]
Atoms arranged on a square grid of spacing $4$ micrometres receive a laser with $\Omega=4$ megahertz. How many neighbours does an excited atom block? What happens if the laser lights the whole grid?
>>> soluzione
**The radius.** $\bigl(\tfrac{862\,690}4\bigr)^{1/6}\approx7.7$ micrometres.
---
**The neighbours.** Four at distance $4$, four on the diagonal at $5.7$. At $8$ they are already outside: eight in all.
---
**The whole grid.** No excited atom can have another within two steps. The system seeks by itself the sets of atoms far enough apart, and it is a way of tackling graph problems.
:::

::: esercizio CZ gate from three pulses [medio]
Three pulses give the signs $+,-,-,-$ to $\ket{00},\ket{01},\ket{10},\ket{11}$. Check that with a $Z$ on each atom a CZ is obtained. What would the signs be without the blockade?
>>> soluzione
**The two Zs.** $Z\otimes Z$ gives $+,-,-,+$. Multiplying: $+,+,+,-$. It is the CZ.
---
**Without the blockade.** For $\ket{11}$ both would turn, with two minus signs: $+,-,-,+$, that is two separate $Z$s, which bind nothing. All the entanglement comes from the sign of $\ket{11}$.
:::

::: esercizio Frequency of the breathing mode [avanzato]
Two ions rest at distance $d$, with $d^3=\tfrac{2k}{m\omega^2}$. Move both a small $u$ away from the centre. Prove that they oscillate with frequency $\sqrt3\,\omega$, and that if they move to the same side the frequency is $\omega$.
>>> soluzione
**To the same side.** The distance stays $d$, the repulsion does not change, and only the spring of the trap counts: $\omega$.
---
**In opposite directions.** The distance is $d+2u$. The outward force on each is $\tfrac k{(d+2u)^2}-m\omega^2\bigl(\tfrac d2+u\bigr)\approx-\tfrac{4k}{d^3}u-m\omega^2u$.
---
**The calculation.** $\tfrac{4k}{d^3}=2m\omega^2$: the force is $-3m\omega^2u$, and the frequency $\sqrt3\,\omega$. The value is independent of mass and charge, and is a widely used test for recognizing two ions. $\square$
:::

## Did you get it? {#domande}

::: domanda Origin of the interaction between neutral atoms
Two neutral atoms five micrometres apart ignore each other. What allows a gate between them?
(x) A short passage through a very high level, in which the atom is huge. | There the energy grows so much that it prevents both from being excited.
( ) A wire connecting them. | They stay suspended in light: what binds them is the laser, for an instant.
( ) The vacuum, which lets their natural attraction through. | In the low levels the attraction at that distance is negligible.
:::

::: domanda Identity of atoms
What advantage do atoms have over transmons, even before coherence?
( ) They make faster gates. | They are tens or hundreds of times slower.
( ) They can be produced in a factory on a chip. | That is the advantage of circuits and of silicon.
(x) They all have exactly the same frequency. | No manufacturing differences to measure and compensate.
:::

::: domanda Trade-off between speed and blockade radius
You increase $\Omega$ by $64$ times to get faster gates. What happens to the blockade radius?
( ) It stays the same, because it depends only on the atom. | $R_b$ compares $C_6$ with $\Omega$.
( ) It doubles. | A stronger laser overcomes higher obstacles, and the radius decreases.
(x) It is halved. | $64^{1/6}=2$, and the atoms must be brought closer.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Atoms and ions are identical and quiet qubits: the meeting is arranged from outside, for the time of a gate.
- Ions talk to each other through the shared motion of the row.
- Neutral atoms block each other within $R_b=(C_6/\Omega)^{1/6}$, and the blockade gives a CZ.
- They can be moved: every pair can meet, at the price of time.
:::

**Before this lesson**: [The transmon qubit](unit:piattaforme-fisiche-2); [Phase kickback](unit:porte-a-piu-qubit-2).

**After this lesson**: [Performance metrics](unit:piattaforme-fisiche-4).

**Further reading**: J. I. Cirac, P. Zoller, “Quantum computations with cold trapped ions”, 1995; D. Jaksch and others, “Fast quantum gates for neutral atoms”, 2000; M. Saffman, T. G. Walker, K. Mølmer, “Quantum information with Rydberg atoms”, 2010; A. Ransford and others, “A 98-qubit trapped-ion quantum computer with all-to-all connectivity”, 2026; S. J. Evered and others, “High-fidelity entangling gates and nonlocal circuits with neutral atoms”, 2026.
