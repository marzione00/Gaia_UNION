---
id: m11
titolo: The temperature of the salt pans
sottotitolo: [sottotitolo] At the outpost that studies salt-loving organisms, a dialogue on how to build a sinusoid for the temperature of a day almost thirty-four hours long: mean level, amplitude, period and phase, the inequality of the hottest hours, the asymmetry between warming and cooling and the sudden drop of an eclipse
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:avamposto
concetti: sinusoids, amplitude, period and phase; trigonometric inequalities; trigonometric equations; inverse trigonometric functions; selecting solutions in an interval
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Equazioni e famiglie di soluzioni”, “Disequazioni goniometriche” and “Dal cerchio al tempo: costruire una sinusoide”; the sensor data and the dialogue are invented
c-om: 2*3.14159265/dayH
c-tmax: 4+dayH/2
c-t1: 4+2.4189*dayH/(2*3.14159265)
c-t2: 4+3.8643*dayH/(2*3.14159265)
c-len: 1.4454*dayH/(2*3.14159265)
---
## The scene {#scena}

The Excubitorium Tomar stands a short distance from the base of {{colonia}}, on the edge of the coastal salt pans. Eight researchers study there the organisms that tolerate salt, among them the endemic species Calamoneella halophila. The data reach the colony by radio link, and Corrado Pallavicini has come to check the aerial. Ottavia Lanzoni and Nicolò Fabbriani have accompanied him, and in front of the screen of the temperature sensor of the salt pans a conversation begins.

## The dialogue {#dialogo}

**Nicolò.** The curve of the temperature goes up and down like a wave. Is it a sine?

**Ottavia.** It resembles a sine, and we can try to describe it with a sinusoid. What do we need?

**Corrado.** The mean value, the range, the length of the cycle and the moment at which the minimum falls. The sensor says that in recent weeks the minimum has been on average 19 degrees and the maximum 35.

**Ottavia.** The mean level is the mean of the two extremes, $(19+35)/2=27$ degrees, precisely the planet’s average temperature. The amplitude is half of the range, $(35-19)/2=8$ degrees.

**Nicolò.** And the period is the length of the day, about {{dayH|1}} hours. So the angular frequency is $\omega=2\pi/{{dayH|2}}\approx{{om|3}}$ radians per hour.

**Corrado.** The minimum falls at around 4, counting the hours from local midnight, a little before dawn.

**Ottavia.** Then it is best to use a cosine with the minus sign, which equals $-1$ at the beginning of the cycle. With $t$ in hours,
$$T(t)=27-8\cos\big(\omega\,(t-4)\big).$$
For $t=4$ the argument is zero, the cosine is 1 and the temperature 19. The maximum falls half a period later, when the cosine is $-1$: at about {{tmax|1}} hours, with 35 degrees.

**Nicolò.** Is the phase that 4 inside the bracket?

**Ottavia.** The phase places the beginning of the cycle. Written as $\cos(\omega t-4\omega)$, the phase is $-4\omega$ radians, but in time it is clearer to read it as a shift of 4 hours to the right of the curve $27-8\cos(\omega t)$.

**Corrado.** The researchers want to know for how many hours the salt pans exceed 33 degrees. Above that temperature the water evaporates faster and the salt crystallises at the edges of the pans.

**Ottavia.** It is an inequality: $27-8\cos u\ge33$, with $u=\omega(t-4)$. Subtracting 27 and dividing by $-8$, the direction is reversed:
$$\cos u\le-\tfrac34.$$

**Nicolò.** On the unit circle they are the points with abscissa less than or equal to $-0.75$, the arc on the left. The ends are the angles with cosine $-0.75$: $\arccos(-0.75)\approx2.419$ radians, and its mirror image, $2\pi-2.419\approx3.864$.

**Ottavia.** In one cycle the inequality holds for $2.419\le u\le3.864$. Going back to time, we divide by $\omega$ and add the 4 hours.

**Nicolò.** From about {{t1|1}} to about {{t2|1}}: a little less than eight hours, {{len|1}} to be exact. And they are centred on the maximum at {{tmax|1}}.

**Corrado.** Every day, then, an interval of almost eight hours. On Earth, with a day of 24 hours and the same curve, there would be fewer than six.

**Ottavia.** Because the fraction of the cycle is the same, $(3.864-2.419)/(2\pi)\approx23\%$, and only the length of the cycle changes. Trigonometric inequalities are solved on the circle; the length in hours depends on the period.

**Nicolò.** And at night? For how many hours does the temperature stay below 21 degrees?

**Ottavia.** You try. The inequality is $27-8\cos u<21$.

**Nicolò.** It becomes $\cos u>0.75$, that is the arc on the right between $-\arccos0.75$ and $\arccos0.75$, about $\pm0.723$ radians. The arc is about 1.445 radians, the same size as the arc of the hot hours.

**Ottavia.** It was to be expected: 21 and 33 are symmetric about the mean level, 27, and the sinusoid spends the same time above 33 and below 21. The cool hours too are therefore about {{len|1}}, centred on the minimum at 4.

**Nicolò.** Looking at the screen, though, the curve is not quite symmetric. In the morning it rises faster than it falls in the evening.

**Corrado.** True. The radiation of the star heats the salt in a few hours, while at night the heat is slowly lost into the dense air.

**Ottavia.** A single sinusoid is symmetric by construction: the rising stretch and the falling one last half a period each. To describe the asymmetry we can add a second sinusoid with half the period and a smaller amplitude. Sums of sinusoids with shorter and shorter periods describe any regular periodic curve: Fourier showed this in the nineteenth century, while studying the propagation of heat.

**Nicolò.** And that hole in the curve three weeks ago? The temperature suddenly fell by two degrees in the middle of the afternoon.

**Corrado.** An eclipse. The moon passed in front of the star, and for half an hour the salt pans received less light.

**Ottavia.** An event that the periodic model cannot predict on its own, because it depends on the motion of the moon, with a period different from that of the day. The model describes the regular rhythm; the deviations from the model reveal all the rest.

**Nicolò.** One last thing. The star is highest at noon, that is in the middle of the day, about 17 hours after local midnight. Why does the maximum temperature come at 21?

**Corrado.** Because the salt and the air store heat. Even after noon the star brings more energy than the salt pans lose, and the temperature goes on rising until the two quantities balance.

**Ottavia.** In the language of sinusoids, the curve of the temperature is out of phase by about four hours with that of the light. Two phenomena with the same period may have different phases, and the difference of phase measures the delay of one with respect to the other. On Earth the same delay shifts the maximum of a summer’s day towards the early afternoon.

## What remains {#bilancio}

A sinusoid is built from four pieces of information: the mean level, which is the mean of maximum and minimum, the amplitude, which is half of the range, the period, which gives the angular frequency $\omega=2\pi/T$, and the instant of the minimum or of the maximum, which fixes the phase. The inequality about the hottest hours is solved on the circle, and then we go back to time by dividing by the angular frequency; the fraction of the cycle depends only on the threshold, the length in hours on the period too. Two phenomena with the same period may have different phases, and the difference measures the delay of one behind the other. A single sinusoid is symmetric, and the asymmetry of a real curve requires the sum of several sinusoids. Events such as eclipses appear as deviations from the model.

## Check questions {#controllo}

::: esercizio [blocco] A sinusoid from the data [avanzato]
One of the salt pans oscillates between 22 and 30 degrees, with the minimum at 5 and a period of {{dayH|1}} hours. Write the function of the temperature.
>>> soluzione
Mean level 26, amplitude 4, angular frequency $\omega=2\pi/{{dayH|2}}$: $T(t)=26-4\cos\big(\omega(t-5)\big)$. Check: $T(5)=22$.
:::

::: esercizio [blocco] The cool hours [avanzato]
With the model of the dialogue, for how many hours a day does the temperature stay below 23 degrees?
>>> soluzione
$27-8\cos u<23$ gives $\cos u>\tfrac12$, that is $-\tfrac\pi3<u<\tfrac\pi3$ in one cycle. The interval is $\tfrac{2\pi}3$, a third of the cycle: about ${{dayH|2}}/3$ hours, a little more than eleven.
:::

::: esercizio [blocco] The same model on Earth [avanzato]
With the same curve and a period of 24 hours, for how many hours would the temperature exceed 33 degrees?
>>> soluzione
The fraction of the cycle stays $(3.864-2.419)/(2\pi)\approx0.230$, so about $0.230\cdot24\approx5.5$ hours.
:::

::: esercizio [blocco] The delay of the temperature [avanzato]
If the maximum temperature fell six hours after local noon, by what fraction of the period would it be out of phase with the light, in a day of {{dayH|1}} hours? Express the phase difference in radians.
>>> soluzione
The fraction is $6/{{dayH|2}}$, and the phase difference is $2\pi\cdot6/{{dayH|2}}$ radians, a little more than a sixth of a turn.
:::
