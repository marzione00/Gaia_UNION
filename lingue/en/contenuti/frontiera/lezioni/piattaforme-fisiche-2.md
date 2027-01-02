---
unit: piattaforme-fisiche-2
titolo: The transmon qubit
sottotitolo: An electrical circuit with energy levels, and the trick that isolates two of them
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Equidistant levels and selectivity
A coil and a capacitor form a circuit that oscillates, like a spring. Cooled to twenty millikelvin it has well-separated energy levels, $5$ gigahertz each. The lowest could be $\ket0$, the next $\ket1$. You send the pulse that takes $\ket0$ to $\ket1$. What happens to whatever was already in $\ket1$?
:::

It rises to $\ket2$, because the step is identical. And from $\ket2$ to $\ket3$, and so on. The pulse should swap two levels, and sets infinitely many in motion. A spring is a bad qubit precisely because it is a perfect spring.

We need a slightly wrong oscillator, with steps that differ from one another. In superconducting metals there is a component that does exactly this.

## The idea in words {#idea}

::: idea The swing pushed hard
A swing that moves little always has the same rhythm, whatever the amplitude. Pushed high it slows down: whoever pushes it at the earlier rhythm finds himself out of time. Between the smallest movement and the next there is already a difference, a tiny one, and on a qubit it can be exploited.
:::

The role of the swing is played by a **Josephson junction**: two pieces of superconductor separated by a veil of insulator a couple of nanometres thick. Pairs of electrons cross it, and the energy depends on the phase difference $\varphi$ between the two parts as $-E_J\cos\varphi$: the same curve as the swing.

The analogy has two limits.

- The swing can have any energy. The circuit has only certain ones, like an atom, and that is why it is called an artificial atom.
- A swing is one object. Here what oscillates is a current of billions of electrons that behave like a single particle.

## The guided experiment {#esperimento}

In the laboratory on the left is the well with its levels, on the right the error of a pulse that should take $\ket0$ to $\ket1$, as the duration varies. In yellow the part that escapes to $\ket2$.

::: previsione Spectral width of a short pulse
The two steps differ by $287$ megahertz. What part of the state does a pulse of $5$ nanoseconds send to $\ket2$?
( ) None: the frequency is that of the first step.
(x) About six per cent.
( ) About half.
( ) All of it.
>>> esito
A very short sound has no precise note, and a short pulse contains all the frequencies within about $\tfrac1{5\text{ ns}}=200$ megahertz of the chosen one. The second step takes a part of them. With $20$ nanoseconds the escape falls below two parts in a hundred thousand.
:::

::: laboratorio macchine
{"vista":"transmon","rapporto":50,"durata":5}
---
Lengthen the pulse and follow the two curves. Then take the duration back to $20$ nanoseconds and lower the ratio to $5$: the steps become more different, and this is an advantage. Which number says what was lost in exchange?
:::

It is the last row of the frequencies: with ratio $5$ the first jump changes by $268$ megahertz depending on the charges that happen to be near the chip. With $50$ it changes by $10$ **kilo**hertz.

The blue curve lies higher than the yellow one. During the pulse the third level also shifts the first jump a little, and part of the state stays in $\ket0$. It is an error that is always the same, and is removed by adjusting the frequency and the shape of the pulse; the escape to $\ket2$ is harder to repair.

## The formalism {#formalismo}

The circuit has two energies, which we write as frequencies by dividing by $h$. $E_C$ is the cost of moving one electron onto the capacitor: the larger the capacitor, the smaller it is. $E_J$ is the height of the well of the junction. If $n$ counts the electron pairs that have crossed,

$$H=4E_C\,(n-n_g)^2-E_J\cos\varphi,$$

where $n_g$ is the disturbance of the nearby charges. It is a spring with a defect: near the bottom $-\cos\varphi\approx-1+\tfrac{\varphi^2}2$, and higher up the well widens.

::: lettura The steps get shorter
{"w":428,"h":226,"items":[{"t":"poly","pts":[[68.3,44.7],[70.3,55.7],[72.3,66.4],[74.3,76.7],[76.3,86.6],[78.2,96.1],[80.2,105.3],[82.2,114.1],[84.2,122.5],[86.2,130.5],[88.2,138.2],[90.2,145.5],[92.2,152.4],[94.2,159.0],[96.2,165.1],[98.2,170.9],[100.1,176.3],[102.1,181.4],[104.1,186.1],[106.1,190.4],[108.1,194.3],[110.1,197.9],[112.1,201.0],[114.1,203.8],[116.1,206.3],[118.1,208.3],[120.0,210.0],[122.0,211.3],[124.0,212.3],[126.0,212.8],[128.0,213.0],[130.0,212.8],[132.0,212.3],[134.0,211.3],[136.0,210.0],[137.9,208.3],[139.9,206.3],[141.9,203.8],[143.9,201.0],[145.9,197.9],[147.9,194.3],[149.9,190.4],[151.9,186.1],[153.9,181.4],[155.9,176.3],[157.8,170.9],[159.8,165.1],[161.8,159.0],[163.8,152.4],[165.8,145.5],[167.8,138.2],[169.8,130.5],[171.8,122.5],[173.8,114.1],[175.8,105.3],[177.8,96.1],[179.7,86.6],[181.7,76.7],[183.7,66.4],[185.7,55.7],[187.7,44.7]],"c":"muted","w":1.8,"dash":"5 4","parte":"c"},{"t":"poly","pts":[[33.8,43.0],[36.9,43.5],[40.0,44.9],[43.2,47.2],[46.3,50.3],[49.5,54.4],[52.6,59.2],[55.7,64.8],[58.9,71.1],[62.0,78.0],[65.2,85.5],[68.3,93.4],[71.5,101.7],[74.6,110.3],[77.7,119.1],[80.9,128.0],[84.0,136.9],[87.2,145.7],[90.3,154.3],[93.4,162.6],[96.6,170.5],[99.7,178.0],[102.9,184.9],[106.0,191.2],[109.2,196.8],[112.3,201.6],[115.4,205.7],[118.6,208.8],[121.7,211.1],[124.9,212.5],[128.0,213.0],[131.1,212.5],[134.3,211.1],[137.4,208.8],[140.6,205.7],[143.7,201.6],[146.8,196.8],[150.0,191.2],[153.1,184.9],[156.3,178.0],[159.4,170.5],[162.6,162.6],[165.7,154.3],[168.8,145.7],[172.0,136.9],[175.1,128.0],[178.3,119.1],[181.4,110.3],[184.5,101.7],[187.7,93.4],[190.8,85.5],[194.0,78.0],[197.1,71.1],[200.3,64.8],[203.4,59.2],[206.5,54.4],[209.7,50.3],[212.8,47.2],[216.0,44.9],[219.1,43.5],[222.2,43.0]],"c":"ax","w":2.6},{"t":"line","p":[104.0,187.2,152.0,187.2],"c":"force","w":3},{"t":"text","p":[92.0,192.2],"s":"0","size":14,"c":"ax"},{"t":"line","p":[84.5,138.1,171.5,138.1],"c":"force","w":3},{"t":"text","p":[72.5,143.1],"s":"1","size":14,"c":"ax"},{"t":"line","p":[69.0,95.2,187.0,95.2],"c":"muted","w":2},{"t":"text","p":[57.0,100.2],"s":"2","size":14,"c":"ax"},{"t":"arrow","p":[252,187.2,252,138.1],"c":"force","w":3,"parte":"a"},{"t":"arrow","p":[252,138.1,252,95.2],"c":"accent","w":3,"parte":"b"},{"t":"text","p":[266,167.64999999999998],"s":"2.89 GHz","size":15,"c":"force","a":"start","parte":"a"},{"t":"text","p":[266,121.65],"s":"2.52 GHz","size":15,"c":"accent","a":"start","parte":"b"},{"t":"text","p":[262,28],"s":"spring: equal steps","size":14,"c":"muted","a":"start","parte":"c"}]}
---
$$\parte{c}{\sqrt{8E_JE_C}},\qquad\parte{a}{f_{01}\approx\sqrt{8E_JE_C}-E_C},\qquad\parte{b}{f_{12}\approx\sqrt{8E_JE_C}-2E_C}$$

[c] the parabola : a perfect spring would have all its steps equal
[a] from 0 to 1 : the jump of the qubit. With $E_J=5$ and $E_C=0.25$ it is $2.89$ GHz
[b] from 1 to 2 : shorter, and the frequency of the first jump misses it
:::

::: definizione Anharmonicity
The **anharmonicity** is $\alpha=f_{12}-f_{01}$, the difference between the second step and the first. For a spring it is zero, for these circuits it is about $-E_C$.
:::

**The choice of the ratio.** With $E_J$ similar to $E_C$ the anharmonicity is huge, and the jump depends very strongly on $n_g$, that is on every passing electron. The first charge qubits lived a few nanoseconds for this reason. As the ratio increases the dependence on $n_g$ collapses, while the anharmonicity decreases calmly.

::: legge Transmon trade-off
As $\tfrac{E_J}{E_C}$ grows the disturbance of the charges falls **exponentially**, as $e^{-\sqrt{8E_J/E_C}}$. The anharmonicity, measured relative to $f_{01}$, falls only as a root, $\sqrt{\tfrac{E_C}{8E_J}}$.
:::

A circuit with a ratio between $30$ and $100$ is called a **transmon**. It was proposed at Yale in $2007$, and is the basis of almost all of today's superconducting processors.

| $E_J/E_C$ | $f_{01}$ (GHz) | $\alpha$ (MHz) | disturbance of the charges |
|---|---|---|---|
| $5$ | $1.41$ | $-881$ | $268$ MHz |
| $10$ | $1.98$ | $-637$ | $63$ MHz |
| $20$ | $2.89$ | $-364$ | $4.4$ MHz |
| $50$ | $4.74$ | $-287$ | $10$ kHz |
| $100$ | $6.81$ | $-274$ | $6$ Hz |

(All with $E_C=0.25$ GHz. The values come from the calculation of the levels, without approximations.)

::: legge Minimum duration of a gate
A pulse of length $\tau$ contains frequencies spread over about $\tfrac1\tau$. To leave the level $\ket2$ in peace $\tau$ must be a few times $\tfrac1{|\alpha|}$.
:::

With $|\alpha|=287$ megahertz, $\tfrac1{|\alpha|}\approx3.5$ nanoseconds, and real gates last between $20$ and $40$. It is a speed limit that comes from the shape of the well.

**Tuning, joining, reading.** Two junctions in parallel form a loop, and a small magnetic field changes $E_J$: the frequency becomes a knob. Two neighbouring transmons, brought for an instant to the same frequency, exchange the excitation, and from that a [controlled gate](unit:porte-a-piu-qubit-1) is born. To read one uses a resonator beside the qubit: its note shifts a little depending on whether the qubit is in $\ket0$ or in $\ket1$, and a microwave crossing it brings back the answer in half a microsecond.

::: approfondimento Macroscopic quantum tunnelling
Between $1984$ and $1985$, in Berkeley, John Clarke, Michel Devoret and John Martinis cooled a junction and studied it as if it were an atom. They found that it escaped from its well by passing **through** the wall, and that it absorbed microwaves only at certain frequencies: a circuit visible to the naked eye, with tunnelling and energy levels. In $2025$ they received the Nobel Prize in Physics. From that work descend the first superconducting qubit, built in Japan in $1999$, and the transmon.
:::

## The proofs {#dimostrazione}

**The spring.** Near the bottom $H\approx4E_Cn^2+\tfrac{E_J}2\varphi^2$, with $n$ and $\varphi$ related like position and velocity. It is an oscillator, and its levels are $\sqrt{8E_JE_C}$ apart: just compare with $\tfrac{p^2}{2m}+\tfrac k2x^2$, which gives $\sqrt{\tfrac km}$ with $\tfrac1{m}=8E_C$ and $k=E_J$. $\square$

**The defect.** The next term of $-E_J\cos\varphi$ is $-\tfrac{E_J}{24}\varphi^4$. On level $m$ of an oscillator the mean of $\varphi^4$ is $3\,(2m^2+2m+1)\bigl(\tfrac{2E_C}{E_J}\bigr)$. The energy falls by $\tfrac{E_C}4(2m^2+2m+1)$: by $\tfrac{E_C}4$, $\tfrac{5E_C}4$, $\tfrac{13E_C}4$ for $m=0,1,2$. The steps lose $E_C$ and $2E_C$. $\square$

**Why the charges stop counting.** $n_g$ changes the levels only if the phase can make a complete turn, from $-\pi$ to $\pi$, passing over or through the crest. At the bottom of a deep well the wave reaches the crest almost extinguished, and its tail decreases exponentially with $\sqrt{E_J/E_C}$. $\square$

## Worked examples {#esempi}

::: esempio Parameters for a $5$-gigahertz transmon
With $E_C=0.25$ gigahertz, what $E_J$ is needed for $f_{01}=5$ gigahertz? Is it a transmon?

**The equation.** $\sqrt{8\cdot0.25\,E_J}=5.25$, so $2E_J=27.56$ and $E_J\approx13.8$ gigahertz.

**The ratio.** $\tfrac{13.8}{0.25}\approx55$: yes.

**In the laboratory.** $E_C=0.25$ gigahertz corresponds to a capacitor of about $77$ femtofarads, two plates half a millimetre wide. The junction carries about $28$ nanoamperes.
:::

::: esempio Minimum duration of a pulse
With $\alpha=-287$ megahertz, a bell-shaped pulse gives an escape to $\ket2$ of $6.2\%$ in $5$ nanoseconds, $0.015\%$ in $8$ and $1.6\cdot10^{-5}$ in $20$. A coherence of $89$ microseconds costs $\tfrac\tau{3T_2}$. What duration is best?

**The coherence.** $\tfrac{0.005}{267}\approx1.9\cdot10^{-5}$ at $5$ nanoseconds, $3\cdot10^{-5}$ at $8$, $7.5\cdot10^{-5}$ at $20$.

**The comparison.** At $5$ the escape dominates by far. Between $8$ and $20$ the two errors are comparable.

**The reading.** One stays a little above the meeting point, and the shape of the pulse does the rest.
:::

::: esempio Charge sensitivity
In the worst case the jump shifts by the whole value written in the table. After how long is the phase wrong by one radian, with ratio $5$, $50$ and $100$?

**The formula.** A shift $\Delta f$ accumulates $2\pi\,\Delta f\,t$ radians: $t=\tfrac1{2\pi\Delta f}$.

**The times.** $0.6$ nanoseconds, $16$ microseconds, $25$ milliseconds.

**The reading.** Between the first and the last there are seven orders of magnitude, obtained by enlarging a capacitor.
:::

```python The levels of a transmon
from math import sqrt

def below(d, e, x):
    """How many eigenvalues of a tridiagonal matrix are smaller than x."""
    count, q = 0, 1.0
    for i, v in enumerate(d):
        q = v - x - (e * e / q if i else 0)
        q = q or 1e-300
        count += q < 0
    return count

def levels(EJ, EC, ng=0.0, count=3):
    # electron pairs that have crossed, from -20 to 20; the junction moves one at a time
    d = [4 * EC * (n - ng) ** 2 for n in range(-20, 21)]
    found = []
    for k in range(count):
        a, b = -EJ - 1, 4 * EC * 441 + EJ
        for _ in range(80):
            m = (a + b) / 2
            a, b = (a, m) if below(d, EJ / 2, m) > k else (m, b)
        found.append((a + b) / 2)
    return found

EC = 0.25
print("EJ/EC    f01    formula   alpha (MHz)  charges (MHz)")
for r in (5, 10, 20, 50, 100):
    E = levels(r * EC, EC)
    moved = levels(r * EC, EC, 0.5)
    f01, f12 = E[1] - E[0], E[2] - E[1]
    wobble = abs(moved[1] - moved[0] - f01)
    print(f"{r:4} {f01:8.3f} {EC * (sqrt(8 * r) - 1):8.3f} {1000 * (f12 - f01):10.0f} {1000 * wobble:14.5f}")
>>> uscita
EJ/EC    f01    formula   alpha (MHz)  charges (MHz)
   5    1.411    1.331       -881      268.32261
  10    1.975    1.986       -637       62.80958
  20    2.889    2.912       -364        4.35291
  50    4.735    4.750       -287        0.00991
 100    6.811    6.821       -274        0.00001
```

The approximate formula is already good for a ratio of $20$, and at $50$ it is wrong by $15$ megahertz out of almost five thousand.

## Common mistakes {#errori}

::: errore Transmon reduced to two levels
It has many, and two are used. The level $\ket2$ is always there, and what ends up in it leaves the computation: none of the gates designed for $\ket0$ and $\ket1$ brings it back.
:::

::: errore Maximum anharmonicity as a goal
Very different steps allow faster gates. In the transmon they are paid for with sensitivity to charges, and a fast qubit that lasts half a nanosecond is of no use. Other circuits, such as the fluxonium, seek a different balance.
:::

::: errore Uniformity attributed to the devices
Two rubidium atoms are identical. Two transmons designed in the same way differ by a few per cent, because the insulating layer never comes out the same. Each qubit must be measured, and each pulse tuned for it.
:::

## Exercises {#esercizi}

::: esercizio Frequencies from the circuit parameters [base]
$E_J=20$ and $E_C=0.2$ gigahertz. Estimate $f_{01}$, $f_{12}$ and the anharmonicity.
>>> soluzione
**The root.** $\sqrt{8\cdot20\cdot0.2}=\sqrt{32}\approx5.66$.
---
**The frequencies.** $5.46$ and $5.26$ gigahertz. The anharmonicity is about $-200$ megahertz.
:::

::: esercizio Driven harmonic oscillator [base]
A perfect oscillator at $5$ gigahertz starts from $\ket0$. It receives a pulse at its frequency. Can it end up exactly in $\ket1$?
>>> soluzione
**The passages.** As soon as $\ket1$ begins to fill, the same frequency pushes it towards $\ket2$, and so on.
---
**The answer.** No: the state spreads over many levels together. With pulses alone a spring stays a spring, and $\ket1$ by itself is not reached.
:::

::: esercizio Flux-tunable transmon [medio]
In a loop with two equal junctions $E_J$ becomes $E_J\,|\cos\pi\Phi|$, with $\Phi$ the flux in natural units. A transmon has $f_{01}=5$ and $E_C=0.25$ gigahertz for $\Phi=0$. What is $f_{01}$ for $\Phi=\tfrac13$?
>>> soluzione
**The junction.** $\cos60°=\tfrac12$: $E_J$ is halved.
---
**The frequency.** $\tfrac{5.25}{\sqrt2}-0.25\approx3.46$ gigahertz.
---
**The price.** A sensitive knob also feels stray magnetic fields. At the point $\Phi=0$, where the curve is flat, the effect of small disturbances vanishes to first order.
:::

::: esercizio Scaling of duration and anharmonicity [medio]
With $\alpha=-287$ megahertz and a pulse of $10$ nanoseconds the escape to $\ket2$ is $2.7\cdot10^{-4}$. Another transmon has $\alpha=-205$. What duration gives the same escape?
>>> soluzione
**The product.** For pulses of the same shape everything depends on $\alpha\tau$, which is a pure number.
---
**The duration.** $10\cdot\tfrac{287}{205}=14$ nanoseconds.
:::

::: esercizio Spectrum of the transmon [avanzato]
Use $E_m\approx\sqrt{8E_JE_C}\,\bigl(m+\tfrac12\bigr)-\tfrac{E_C}4(2m^2+2m+1)$ to find the step from $m$ to $m+1$. Up to which level do the steps stay positive with $\tfrac{E_J}{E_C}=50$? Why does the formula stop holding earlier?
>>> soluzione
**The step.** $2(m+1)^2+2(m+1)-2m^2-2m=4(m+1)$, so $E_{m+1}-E_m=\sqrt{8E_JE_C}-(m+1)E_C$: each step is shorter than the previous one by $E_C$.
---
**The count.** $\sqrt{8\cdot50}=20$: positive up to $m=18$.
---
**The limit.** The well is $2E_J=100E_C$ high. Starting from the lowest level, at $9.75$, and adding the steps we find $9.75+19+18+17+16+15=94.75$: six levels, and the next would come out. Up there the phase turns freely and the levels depend on the charges again. $\square$
:::

## Did you get it? {#domande}

::: domanda Function of the Josephson junction
Why is a junction put in place of the coil in a superconducting qubit?
( ) To raise the working temperature. | The cold is needed anyway: the jump is still a few gigahertz.
(x) To make the energy steps different. | So a pulse can choose between $\ket0$ and $\ket1$ without climbing further.
( ) To let more current through. | A junction lets very little through, tens of nanoamperes.
:::

::: domanda Effect of a doubled capacitance
You double the capacitor keeping the same junction. What do you get?
( ) More different steps and faster gates. | The anharmonicity is about $-E_C$, which has been halved.
(x) Less disturbance from charges and slower gates. | The ratio doubles, the anharmonicity is halved.
( ) A higher frequency. | $\sqrt{8E_JE_C}$ falls.
:::

::: domanda Limit on the gate speed
You have a perfect generator, capable of very short pulses. Why do you not use a one-nanosecond gate?
( ) It would use too much energy. | The energy is tiny: what counts is the spectrum.
( ) The qubit needs time to cool. | In one nanosecond the temperature has no time to change anything.
(x) A pulse that short also contains the frequency of the second jump. | It is a property of waves, which no generator gets around.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A spring has equal steps and cannot act as a qubit. The Josephson junction makes them different.
- $f_{01}\approx\sqrt{8E_JE_C}-E_C$ and $\alpha\approx-E_C$.
- With $\tfrac{E_J}{E_C}$ large the disturbance of the charges collapses and the anharmonicity falls little: it is the transmon.
- The anharmonicity sets the speed of the gates: a few times $\tfrac1{|\alpha|}$, that is some twenty nanoseconds.
:::

**Before this lesson**: [Temperature and state preparation](unit:piattaforme-fisiche-1); [Time evolution and Rabi oscillations](unit:osservabili-e-autovalori-4).

**After this lesson**: [Trapped ions and neutral atoms](unit:piattaforme-fisiche-3).

**Further reading**: J. Koch and others, “Charge-insensitive qubit design derived from the Cooper pair box”, 2007; Y. Nakamura, Y. A. Pashkin, J. S. Tsai, “Coherent control of macroscopic quantum states in a single-Cooper-pair box”, 1999; F. Motzoi and others, “Simple pulses for elimination of leakage in weakly nonlinear qubits”, 2009; Royal Swedish Academy of Sciences, *The Nobel Prize in Physics 2025*.
