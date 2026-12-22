---
id: m13
titolo: The pumps of the Riri mine
sottotitolo: A case study on a level regulator that made the water oscillate in a coastal mine, reconstructed with iterations; the correction factor and the stability of the fixed point, the delay of a sensor that changes the recurrence, the roots that decide the growth of the oscillations, the cycle produced by the limit of the pumps and the choice of the remedy
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: orbits and fixed points; stability and derivative at the fixed point; cycles and multiplier; contractions and error estimates; bifurcations
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Orbite, punti fissi e costruzione a ragnatela”, “Una pendenza misura l’effetto delle perturbazioni” and “Quando un equilibrio lascia posto a un ciclo”; the regulator, the levels and the decisions are invented
---
## A dredging basin below sea level {#miniera}

The Riri mine was closed six years ago, when the vein of ore in the coastal sea bed ran out: taking the load away from the planet required exceeding the escape velocity, 14.6 kilometres per second, and with a poor vein the cost exceeded the value of the ore. In the dredging basin, dug below sea level and protected by an embankment, the tanks, the containers and the motionless pumps are still there. Ezio Marangon, who today directs the Marri mine for the colony {{colonia}}, worked here as a technician and takes Benvenuta Lazzarotto’s class to see the pumps. He tells of a problem that tormented the mine in its last years of activity: the water level in the basin oscillated, the pumps wore out, and twice the water invaded the lowest gallery.

## The original regulator {#regolatore}

Sea water filtered through the embankment, and the pumps sent it back out. A regulator measured the level every minute and adjusted the flow of the pumps in proportion to the deviation from the desired level. With $e_n$ for the deviation at minute $n$, in centimetres, and $k$ for the correction factor, the level followed the recurrence
$$e_{n+1}=e_n-k\,e_n=(1-k)\,e_n.$$
Benvenuta recognises an affine iteration with fixed point zero, the zero deviation. The deviation is reduced if $|1-k|<1$, that is for $0<k<2$. With $k$ between 0 and 1 the level approaches the target from one side only; with $k=1$ it reaches it in one step; with $k$ between 1 and 2 it overshoots and comes back, alternating sides with oscillations that die down; with $k>2$ the oscillations grow.

After a sea storm, the technicians raised $k$ to 1.6 to make the pumps react more quickly. With an initial deviation of 10 centimetres the level went to $-6$, then to $3.6$, then to $-2.2$: the factor $1-k=-0.6$ made the level oscillate, but the oscillation died down. Soravi, a student who comes from the {{villaggio}}, observes that the regulation was more nervous but still stable.

## A late sensor {#ritardo}

The problem began when the old sensor was replaced by a more precise one, mounted at the bottom of a stilling tube that damped the waves. The new sensor was more reliable, but its reading reached the regulator one minute late. The correction applied at minute $n$ therefore used the deviation of the preceding minute:
$$e_{n+1}=e_n-k\,e_{n-1}.$$
Benvenuta shows the class what changes. The new recurrence involves two past values, and its solutions are combinations of powers $\lambda^n$, where $\lambda$ solves the equation $\lambda^2-\lambda+k=0$. The deviation dies down only if both roots have modulus less than 1. For $k>\frac14$ the roots are complex conjugates, and their modulus is $\sqrt k$, because the product of the roots is $k$. The condition becomes $k<1$: a delay of one minute has halved the range of acceptable factors.

With $k=1.6$ the modulus is $\sqrt{1.6}\approx1.26$, and every minute the oscillation grows by 26 per cent. Ezio recalls the registers: starting from 10 centimetres the deviation went to $-6$, then to $-22$, then to $-12$, then to $23$, then to $43$. The regulator, which with the old sensor was stable, had become unstable through the delay alone.

## A cycle created by the limit of the pumps {#ciclo}

The growth of the oscillation had a limit, however. The pumps had a maximum flow, which in one minute could correct at most 15 centimetres. Benvenuta puts the limit into the recurrence: the correction is $k\,e_{n-1}$, but cut off at $\pm15$. After some tens of minutes the level settles into a sequence that is repeated every six minutes: $15$, $15$, $0$, $-15$, $-15$, $0$, then 15 again. It is an attracting cycle, produced by the non-linearity of the limit.

Soravi recognises the behaviour of the logistic map: a fixed point that loses its stability gives way to a periodic orbit, and the periodicity arises from the non-linear part of the model. Ezio adds the practical consequences: every three minutes the pumps passed from the maximum in one direction to the maximum in the other, the motors overheated, and when a storm wave was added to the high phase of the cycle the water went over the threshold of the lower gallery.

## The solutions discussed {#decisione}

The mine’s council discussed three remedies, and Benvenuta asks the class to assess them with the recurrence.

The first remedy was to go back to the old sensor, without delay. The recurrence became $e_{n+1}=(1-k)e_n$ again, stable for $k=1.6$, but the old sensor was disturbed by the waves, and its readings made the pumps act to no purpose. The second remedy was to reduce the correction factor while keeping the new sensor. With $k=0.5$ the roots have modulus $\sqrt{0.5}\approx0.71$, and the deviation dies down while oscillating: 10, 10, 5, 0, $-2.5$, $-2.5$, then smaller and smaller values. With $k=\frac14$ the two roots coincide at $\frac12$, and the deviation falls without oscillating: 10, 10, 7.5, 5, 3.1, 1.9. The third remedy was a more complex regulator, which predicted the deviation of the current minute from the delayed reading and from the correction just applied.

The council chose the second remedy, with $k=0.25$, because it could be applied by changing a single number. The oscillations disappeared, and the level returned to the target in about eight minutes after a disturbance. Ezio admits that the choice was made by trial and error, testing different values of $k$ on the regulator in operation, and that nobody at the time wrote the equation of the roots.

## What the case teaches {#lezione}

The class gathers three lessons. The first: the stability of a fixed point depends on the whole path of the information, and a delay, even with a more precise instrument, changes the iteration and may make unstable what was stable. The second: for linear recurrences stability is read in the roots of the associated equation, which play the part of the derivative at the fixed point. The third: physical limits, such as the maximum flow of the pumps, turn an endless growth into a cycle, which may be stable and harmful at the same time. Benvenuta adds that the case could have been predicted with one page of calculations, before installing the new sensor.

## Check questions {#controllo}

::: esercizio The factor without delay [base]
With the regulator without delay and $k=0.7$, what is the deviation after three minutes if at the beginning it is 20 centimetres? Does the level oscillate?
>>> soluzione
$e_3=(1-0.7)^3\cdot20=0.027\cdot20=0.54$ centimetres. The factor $0.3$ is positive, so the deviation is reduced without changing sign.
:::

::: esercizio The limit with the delay [medio]
For what range of values of $k$ is the regulator with a delay of one minute stable? For which values does the deviation die down without oscillating?
>>> soluzione
The roots of $\lambda^2-\lambda+k=0$ have modulus less than 1 for $0<k<1$. They are real, and the deviation does not oscillate, for $k\le\frac14$; for $\frac14<k<1$ they are complex and the deviation dies down while oscillating.
:::

::: esercizio The speed of damping [medio]
With the delay and $k=0.5$, by what factor is the amplitude of the oscillation reduced on average every minute? After how many minutes is it reduced to less than a hundredth?
>>> soluzione
The modulus of the roots is $\sqrt{0.5}\approx0.707$. We need $0.707^n<0.01$, that is $n>\ln100/\ln\sqrt2\approx13.3$: about 14 minutes.
:::
