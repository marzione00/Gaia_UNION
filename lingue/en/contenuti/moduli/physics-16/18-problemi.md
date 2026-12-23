---
id: m18
titolo: Problem bank on oscillations
sottotitolo: Seventeen problems on three levels, with the numbers of {{pianeta}} and complete solutions
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: Hooke's law and spring constant; equation of harmonic motion; period and frequency; kinetic energy and elastic potential energy; simple pendulum; measuring g with a pendulum; limits of the ideal model (large amplitudes, friction); natural frequency and resonance
fonti: Book of the galaxy, chapter “Harmonic oscillations”, section “Exercises”; original problems written for this planet
c-m1: 0.5
c-k1: 200
c-w1: sqrt(k1/m1)
c-T1: 2*pi/w1
c-f1: 1/T1
c-A1: 0.03
c-v1: w1*A1
c-a1: w1^2*A1
c-E1: 0.5*k1*A1^2
c-L2: 1.5
c-T2: 2*pi*sqrt(L2/g)
c-T2E: 2*pi*sqrt(L2/g0)
c-T3: 1.8
c-L3: g*T3^2/(4*pi^2)
c-m4: 2
c-x4: 0.06
c-k4: m4*g/x4
c-T4: 2*pi*sqrt(m4/k4)
c-T4b: 2*pi*sqrt(x4/g)
c-x5: A1/2
c-v5: w1*sqrt(A1^2-x5^2)
c-mb: 60
c-Sb: 0.25
c-kb: 1000*g*Sb
c-ms: 0.5
c-vs: 4
c-u6: ms*vs/(mb+ms)
c-ds: ms*g/kb
c-A6: sqrt(ds^2+(mb+ms)*u6^2/kb)
c-Lr: 2.2
c-tr: 20*2*pi*sqrt(Lr/g)+0.1
c-Tr: tr/20
c-gr: 4*pi^2*Lr/Tr^2
c-rel: 0.005/Lr+2*0.2/tr
c-dgr: rel*gr
c-mw: 2000
c-fw: 0.9
c-kw: 4*pi^2*mw*fw^2
c-th: 40*pi/180
c-T9: T2*(1+th^2/16)
c-ell: 0.9
c-Tbar: 2*pi*sqrt(2*ell/(3*g))
c-Leq: 2*ell/3
c-lag: 86400*(1-sqrt(g/g0))/60
c-wrot: 2*pi/(dayH*3600)
c-ac: wrot^2*R*1000
c-dT: ac/(2*g)
c-dTp: 100*dT
c-cut: 100*(1-gRel)
c-d10: 10*(T9-T2)
---
## How to use the bank {#uso}

The problems are divided by level. The basic ones require one formula and one step; the intermediate ones combine two ideas or require choosing the model; the advanced ones ask for a longer argument or a critical estimate. Every solution shows the steps and the check on the units; it is best to open it only after writing your own. The data of {{pianeta}} are those of the card: $g = {{g|2}}\un{m/s^2}$, $g_0 = 9.81\un{m/s^2}$ on Earth.

## Basic level {#base}

::: esercizio Spring and period [base]
A mass of {{m1|1}} kg hangs from a spring with constant {{k1}} N/m. Work out the angular frequency, period and frequency of the oscillations.
>>> soluzione
$\omega = \sqrt{k/m} = {{w1|1}}\un{rad/s}$; $T = 2\pi/\omega = {{T1|3}}\un{s}$; $f = 1/T = {{f1|2}}\un{Hz}$. The result is the same on {{pianeta}} and on Earth, because gravity does not enter the period of a mass on a spring.
:::

::: esercizio Maximum velocity and acceleration [base]
The same mass oscillates with amplitude {{A1|2}} m. Find the maximum velocity, the maximum acceleration and the energy of the motion.
>>> soluzione
$v_{\max} = \omega A = {{v1|2}}\un{m/s}$; $a_{\max} = \omega^2 A = {{a1|1}}\un{m/s^2}$; $E = \frac12 k A^2 = {{E1|3}}\un{J}$. Check: $\frac12 m v_{\max}^2$ must give the same value.
:::

::: esercizio A pendulum of one and a half metres [base]
Work out the period of a simple pendulum {{L2|1}} m long on {{pianeta}} and on Earth.
>>> soluzione
$T = 2\pi\sqrt{L/g} = {{T2|3}}\un{s}$ on {{pianeta}} and {{T2E|3}} s on Earth. The ratio between the two is $\sqrt{g_0/g}$, the same for any length.
:::

::: esercizio The right length [base]
How long must a pendulum be to swing on {{pianeta}} with period {{T3|1}} s?
>>> soluzione
From $T = 2\pi\sqrt{L/g}$ we obtain $L = gT^2/(4\pi^2) = {{L3|3}}\un{m}$.
:::

::: esercizio Period and frequency [base]
A tuning fork vibrates at 440 Hz. How long does one vibration last? Would it change on {{pianeta}}?
>>> soluzione
$T = 1/f = 1/440 \approx 2.27\cdot 10^{-3}\un{s}$, a little more than two thousandths of a second. The tuning fork is an elastic oscillator and its frequency is independent of gravity: on the planet it plays the same note.
:::

::: esercizio Where it is fastest [base]
At what point of its swing does a pendulum have its maximum velocity? Where does it have its maximum tangential acceleration?
>>> soluzione
The velocity is greatest at the lowest point, where it passes through equilibrium. The tangential acceleration is greatest at the extremes, where the restoring force is largest and the velocity is zero.
:::

## Intermediate level {#intermedio}

::: esercizio The vertical spring [medio]
A mass of {{m4}} kg hung from a spring stretches it by {{x4|2}} m at equilibrium, on {{pianeta}}. Find the elastic constant and the period of the oscillations. Show that the period can be written as $2\pi\sqrt{x_{eq}/g}$.
>>> soluzione
At equilibrium $kx_{eq} = mg$, so $k = mg/x_{eq} = {{k4|0}}\un{N/m}$. The period is $2\pi\sqrt{m/k} = {{T4|3}}\un{s}$. Substituting $m/k = x_{eq}/g$ we obtain $2\pi\sqrt{x_{eq}/g} = {{T4b|3}}\un{s}$, the same value. The static extension measured on the planet already contains the information about gravity, and for this reason the formula seems to depend on $g$: the same spring, on Earth, would stretch more and would have the same period.
:::

::: esercizio Halfway [medio]
With the data of the first two problems, find the velocity of the mass when it is halfway between equilibrium and an extreme.
>>> soluzione
$v = \omega\sqrt{A^2 - x^2}$ with $x = A/2$: $v = \omega A\sqrt{3}/2 = {{v5|3}}\un{m/s}$, about 87% of the maximum velocity. In that position the kinetic energy is three quarters of the total.
:::

::: esercizio The stone on the buoy, complete version [medio]
A stone of {{ms|1}} kg falls with velocity {{vs}} m/s onto a buoy of {{mb}} kg at rest at equilibrium, with constant $k = \rho g S = {{kb}}\un{N/m}$, and stays on top of it. Find the amplitude of the oscillations taking into account that the stone lowers the equilibrium position.
>>> soluzione
After the collision, by the conservation of momentum, $u = m_s v_s/(M + m_s) = {{u6|4}}\un{m/s}$. The new equilibrium is lower by $\delta = m_s g/k = {{ds|5}}\un{m}$, so the motion starts from the displacement $\delta$ with respect to the new equilibrium with velocity $u$. From the conservation of energy, $\frac12 kA^2 = \frac12 k\delta^2 + \frac12 (M + m_s)u^2$, and hence $A = \sqrt{\delta^2 + (M + m_s)u^2/k} = {{A6|5}}\un{m}$.
:::

::: esercizio A measurement of g [medio]
A pendulum of length $({{Lr|1}} \pm 0.005)$ m completes 20 oscillations in $({{tr|1}} \pm 0.2)$ s. Work out $g$ with its uncertainty and compare it with the value on the card.
>>> soluzione
$T = {{Tr|3}}\un{s}$; $g = 4\pi^2 L/T^2 = {{gr|2}}\un{m/s^2}$. Relative uncertainty: $0.005/{{Lr|1}} + 2\cdot 0.2/{{tr|1}} = {{rel|4}}$, so $\Delta g = {{dgr|2}}\un{m/s^2}$. The value on the card, {{g|2}} m/s², has to be compared with the interval $g \pm \Delta g$: if it falls within it, measurement and card agree.
:::

::: esercizio The stiffness of the walkway [medio]
A walkway span of {{mw}} kg oscillates sideways with frequency {{fw|1}} Hz. What sideways stiffness do you attribute to it? By how much must it grow for the frequency to double?
>>> soluzione
$k = 4\pi^2 m f^2 = {{kw|0}}\un{N/m}$. Since $f \propto \sqrt k$, to double the frequency the stiffness must become four times as great.
:::

::: esercizio The hanging rod [medio]
A thin rod {{ell|1}} m long oscillates hung by one end. Find the period for small oscillations on {{pianeta}} and the length of the equivalent simple pendulum.
>>> soluzione
For the rod $I = \frac13 m\ell^2$ and $d = \ell/2$, so $T = 2\pi\sqrt{2\ell/(3g)} = {{Tbar|3}}\un{s}$. The equivalent simple pendulum has length $2\ell/3 = {{Leq|2}}\un{m}$.
:::

## Advanced level {#avanzato}

::: esercizio The clock of the expedition [avanzato]
A pendulum clock that is exact on Earth is taken to {{pianeta}}. How many minutes does it lose in one Earth day? By what percentage must the pendulum be shortened to correct it?
>>> soluzione
The clock counts the oscillations, which on the planet last longer by a factor $\sqrt{g_0/g}$. In 86,400 s it shows $86{,}400\sqrt{g/g_0}$ seconds, and loses $86{,}400(1 - \sqrt{g/g_0})$ s, that is about {{lag|0}} minutes. To correct it the length must scale like $g$: the pendulum has to be shortened by {{cut|0}}%, to {{gRel|2}} times the original length.
:::

::: esercizio Wide oscillations [avanzato]
The pendulum of the problem “A pendulum of one and a half metres” swings with an amplitude of 40°. Estimate the period with the correction $\theta_0^2/16$ and explain whether, by measuring 10 oscillations with a hand-held stopwatch, the difference would be noticed.
>>> soluzione
With $\theta_0 = 0.698\un{rad}$, the correction is $\theta_0^2/16 \approx 0.030$: $T \approx {{T9|3}}\un{s}$ instead of {{T2|3}} s. In ten oscillations the difference is about {{d10|2}} s, much more than the two tenths of uncertainty of the stopwatch: it would be noticed. The exact correction at 40° is slightly larger, about 3.1%.
:::

::: esercizio The rotation of the planet [avanzato]
The planet rotates in about {{dayH|1}} hours and has a radius of about {{R|0}} km. Work out the centripetal acceleration at the equator and the relative difference between the period of one and the same pendulum at the equator and at the pole, neglecting the flattened shape of the planet.
>>> soluzione
$\omega_{\text{rot}} = 2\pi/(\text{day})$ and $a_c = \omega_{\text{rot}}^2 R = {{ac|4}}\un{m/s^2}$. At the equator the apparent gravity is $g - a_c$; the period, proportional to $g^{-1/2}$, grows by a fraction of about $a_c/(2g) = {{dT|4}}$, that is by {{dTp|2}}%.
:::

::: esercizio The model of resonance [avanzato]
Explain why, for a weakly damped oscillator, a weak periodic push with the natural frequency can produce a large amplitude, and by what the steady amplitude is fixed.
>>> soluzione
If the push has the natural frequency and the right phase, at every cycle it does positive work and adds energy; the energy, and so the amplitude, grows. Friction dissipates in one cycle a quantity of energy proportional to $A^2$ and inversely proportional to the quality factor. The steady amplitude is the one for which the energy dissipated in one cycle equals the energy supplied by the push: with a high quality factor this happens at a large amplitude.
:::

::: esercizio A planet to be guessed [avanzato]
An explorer lands on an unknown planet with a pendulum one metre long and a stopwatch. A period of 2.51 s is measured. What is the planet’s gravity, in Earth units? What would you add to the measurement to find out whether the value holds for the whole planet?
>>> soluzione
$g = 4\pi^2 L/T^2 = 39.48/6.30 \approx 6.27\un{m/s^2}$, that is about 0.64 times the Earth’s. The value holds in the place of the measurement: to extend it to the whole planet measurements at different latitudes would be needed, to separate the effect of the rotation, and knowledge of the height, because gravity decreases on the way up.
:::
