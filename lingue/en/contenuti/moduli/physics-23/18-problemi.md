---
id: m18
titolo: Circuit problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the charge that crosses a wire to the skin depth of aluminium in the cold, by way of the resistance of a cable, series and parallel, the divider, the battery with internal resistance, a network with two generators, the charging capacitor, the losses of a line, the drift of electrons, the Drude model and resonance
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: electric current and current density; drift velocity; Ohm's law and resistance; resistivity and its dependence on temperature; resistors in series and in parallel; voltage divider; Kirchhoff's laws; electromotive force and internal resistance; power and Joule effect; RC transients; RLC circuit, impedance and resonance; Drude model; plasma frequency and skin depth
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraph “Exercises”; original problems written for this planet
c-rq: 1+0.0039*(Tc-20)
c-dq: 11.5*sqrt(1+0.0040*(Tc-20))
---
## The data {#dati}

The problems use $e = 1.602 \times 10^{-19}$ C, $m_e = 9.11 \times 10^{-31}$ kg and $\mu_0 = 4\pi \times 10^{-7}$ H/m. Copper has a resistivity of $1.68 \times 10^{-8}$ Ω·m at 20 °C and a temperature coefficient of 0.0039 per degree; aluminium has $n \approx 1.8 \times 10^{29}$ free electrons per cubic metre, a conductivity of $3.8 \times 10^7$ S/m and a coefficient of 0.0040 per degree. The mean temperature of {{pianeta}} is {{Tc|0}} °C.

## How to check a result {#verifica}

Before trusting a number it is worth putting it to a few tests. The units: cross-sections in square millimetres must be converted into square metres, by multiplying by $10^{-6}$. The inequalities: a series is more than its largest resistor, a parallel set less than its smallest. The nodes: the currents found must satisfy the junction rule at every point, and it is a check that takes a few seconds. The order of magnitude: drift velocities are fractions of a millimetre per second, the times between collisions in metals of the order of $10^{-14}$ seconds.

## Basic level {#base}

::: esercizio The charge of two minutes [base]
A wire carries 0.50 A for two minutes. How much charge passes through it, and how many electrons?
>>> soluzione
$Q = 0.50 \cdot 120 = 60$ C, that is $60/1.602 \times 10^{-19} \approx 3.7 \times 10^{20}$ electrons.
:::

::: esercizio The extension lead [base]
What is the resistance of a copper wire 25 m long with a cross-section of 2.5 mm², at 20 °C?
>>> soluzione
$R = 1.68 \times 10^{-8} \cdot 25/2.5 \times 10^{-6} \approx 0.17$ Ω.
:::

::: esercizio Two resistors [base]
What are the series and the parallel of two resistors of 40 Ω and 60 Ω?
>>> soluzione
Series: 100 Ω. Parallel: $40 \cdot 60/100 = 24$ Ω.
:::

::: esercizio The cabin lamp [base]
A lamp fed at 24 V draws 0.50 A. What power does it absorb, and what resistance does its lit filament have?
>>> soluzione
$P = 12$ W; $R = 24/0.50 = 48$ Ω.
:::

::: esercizio The divider [base]
A divider is made of resistors of 3.0 kΩ and 1.0 kΩ in series, fed at 12 V. What voltage is there across the 1.0 kΩ resistor?
>>> soluzione
$V = 12 \cdot 1/4 = 3.0$ V.
:::

## Intermediate level {#medio}

::: esercizio The battery under load [medio]
A battery with an electromotive force of 12 V and an internal resistance of 0.40 Ω feeds a load of 5.6 Ω. What current does it supply, and what voltage is measured at its terminals?
>>> soluzione
$I = 12/6.0 = 2.0$ A; $V = 12 - 0.40 \cdot 2.0 = 11.2$ V.
:::

::: esercizio Two generators [medio]
A generator of 9.0 V with an internal resistance of 1.0 Ω and one of 6.0 V with an internal resistance of 2.0 Ω are connected in parallel, with like poles joined, to a load of 6.0 Ω. Find the voltage of the load and the three currents.
>>> soluzione
With $V$ the potential of the positive pole: $(9 - V)/1 + (6 - V)/2 = V/6$, that is $72 = 10V$ and $V = 7.2$ V. The currents are 1.8 A from the first generator, $-0.6$ A from the second, which is therefore being charged, and 1.2 A in the load: $1.8 - 0.6 = 1.2$.
:::

::: esercizio The cable in the cold [medio]
A copper cable has a resistance of 1.00 Ω at 20 °C. What is it at the mean temperature of the planet?
>>> soluzione
$R = 1.00\,[1 + 0.0039\,(T - 20)] \approx$ {{rq|2}} Ω.
:::

::: esercizio The capacitor at ninety per cent [medio]
A capacitor of 470 µF charges through a 10 kΩ resistor. What is the time constant, and after how long does the capacitor reach 90% of the final voltage?
>>> soluzione
$\tau = 4.7$ s. From the condition $1 - e^{-t/\tau} = 0.90$ we obtain $t = \tau\ln 10 \approx 10.8$ s.
:::

::: esercizio Doubling the voltage [medio]
A line with a resistance of 0.20 Ω carries 50 A. How much does it lose by the Joule effect? And if the same power were carried at twice the voltage?
>>> soluzione
$RI^2 = 0.20 \cdot 2500 = 500$ W. At twice the voltage the current halves, 25 A, and the loss goes down to a quarter, 125 W.
:::

## Advanced level {#avanzato}

::: esercizio Drift in aluminium [avanzato]
An aluminium conductor of 16 mm² carries 40 A. What drift velocity do the electrons have?
>>> soluzione
$v_d = I/nAe = 40/(1.8 \times 10^{29} \cdot 1.6 \times 10^{-5} \cdot 1.602 \times 10^{-19}) \approx 8.7 \times 10^{-5}$ m/s.
:::

::: esercizio The time between collisions in silver [avanzato]
Silver has a conductivity of $6.3 \times 10^7$ S/m and $5.86 \times 10^{28}$ free electrons per cubic metre. What is, in the Drude model, the mean time between two collisions?
>>> soluzione
$\tau = m\sigma/ne^2 \approx 9.11 \times 10^{-31} \cdot 6.3 \times 10^7/(5.86 \times 10^{28} \cdot 2.57 \times 10^{-38}) \approx 3.8 \times 10^{-14}$ s.
:::

::: esercizio Resonance [avanzato]
A series RLC circuit has $L = 50$ mH, $C = 2.0$ µF and $R = 20$ Ω and is fed with 10 V alternating. Find the resonant frequency, the quality factor and the current at resonance.
>>> soluzione
$\omega_0 = 1/\sqrt{LC} = 1/\sqrt{10^{-7}} \approx 3160$ rad/s, that is about 503 Hz. $Q = \omega_0L/R \approx 7.9$. At resonance $Z = R$, and the current is $10/20 = 0.50$ A.
:::

::: esercizio The skin of aluminium [avanzato]
What is the skin depth of aluminium at 50 Hz and 20 °C? How does it change at the mean temperature of the planet?
>>> soluzione
$\delta = \sqrt{2/\mu_0\sigma\omega} = \sqrt{2/(4\pi \times 10^{-7} \cdot 3.8 \times 10^7 \cdot 314)} \approx 11.5$ mm. In the cold the conductivity grows, and $\delta$, proportional to $1/\sqrt{\sigma}$, goes down to about {{dq|1}} mm.
:::

::: esercizio The panel and the load [avanzato]
A solar panel behaves, in a certain condition of light, like a 40 V generator with an internal resistance of 2.5 Ω. Which load receives the greatest power, and what is it?
>>> soluzione
The best load has the same resistance, 2.5 Ω; the current is $40/5.0 = 8.0$ A and the power $\mathcal{E}^2/4r = 1600/10 = 160$ W.
:::
