---
id: m11
titolo: The parachute of the Bolis Loel
sottotitolo: A dialogue on the descent of a probe hanging from a parachute; two models of air resistance and their differential equations, the terminal velocity as a limit for a growing time, the tolerance that decides when it can be considered reached, and an integral for the time of descent in air that becomes denser towards the ground
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: first-order differential equations; separable equations, existence and uniqueness; convergence and tolerance; Riemann sums and integral; exponential and composition law
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “Quando l’incognita è una funzione del tempo”, “L’esponenziale determinata dalla composizione del tempo” and “Il teorema fondamentale e le primitive”; models of linear and quadratic drag for a body falling in a fluid; the measurements of the probe are invented, and the dialogue is invented
---
## The scene {#scena}

The Bolis Loel was launched from the colony {{colonia}} to study the atmosphere. It lost contact thirty years ago and came down to the ground hanging from its parachute, measuring pressure and temperature throughout the descent: at the ground it recorded {{pBar|2}} bar and about 86 degrees. The archive keeps its last transmissions, with the altitude obtained from the pressure. In the common room Tarcisio Pignatelli, who has to design a new probe, discusses it with Gilberta Mazzocchi, Olimpia Sbaraglia and Ninfa Bellagamba.

## The dialogue {#dialogo}

**Tarcisio.** In the last minutes the probe was coming down at about 8 metres per second, almost constant. The parachute had opened at an altitude of 5 kilometres. I want to understand how long a probe takes to reach the ground and with what speed it touches down.

**Ninfa.** If it falls, gravity accelerates it. Why does the speed stop growing?

**Gilberta.** Because the air slows it, and the braking grows with speed. Let’s take the simplest model, a resistance proportional to the speed. For unit mass the equation is $v'=g-v/\tau$, where $\tau$ is a time that depends on the parachute.

**Olimpia.** And it is an equation like that of the basalt sample: the speed approaches an equilibrium.

**Gilberta.** Precisely. The equilibrium is the value at which the derivative vanishes, $v_T=g\,\tau$, the terminal velocity. With $v(0)=0$ the solution is $v(t)=v_T\,\bigl(1-e^{-t/\tau}\bigr)$. With $g$ of about 7.7 m/s² and $v_T=8$ m/s, we obtain $\tau\approx1.03$ seconds.

**Ninfa.** And when does it reach the terminal velocity?

**Gilberta.** Never, in a finite time: $e^{-t/\tau}$ always stays positive. The terminal velocity is the limit of $v(t)$ when $t$ grows without end. To say that the probe has reached it in practice a tolerance is needed. After five times $\tau$, about five seconds, the difference is $e^{-5}$, less than one per cent.

**Tarcisio.** The physicist who designed the parachute, however, wrote that the resistance was proportional to the square of the speed.

**Gilberta.** For a parachute it is the more realistic model. The equation becomes $v'=g-c\,v^2$. The equilibrium is again the value that makes the derivative vanish, $v_T=\sqrt{g/c}$. It is a separable equation, and with $v(0)=0$ the solution is $v(t)=v_T\tanh(g\,t/v_T)$.

**Ninfa.** What is the hyperbolic tangent?

**Gilberta.** A function that starts from zero, grows, and approaches 1 without reaching it. You can check the solution by differentiating: the derivative of $\tanh$ is $1-\tanh^2$, and you find exactly $g-g\,v^2/v_T^2$ again. With $v_T=8$ m/s, after about 3.1 seconds the speed is at 99.5% of the terminal one.

**Olimpia.** So the two models give almost the same result: a few seconds to arrive at the terminal velocity, and then a descent at constant speed.

**Tarcisio.** And then the descent from 5 kilometres lasts $5000/8$, that is 625 seconds, a little more than ten minutes.

**Olimpia.** Not quite. The terminal velocity depends on the density of the air: where the air is thinner, the probe comes down faster. The probe’s pressure measurements say that, going up, the density decreases by a factor of $e$ every 14 kilometres or so.

**Gilberta.** With quadratic resistance the terminal velocity is inversely proportional to the square root of the density. If at the ground it is $v_0=8$ m/s, at the altitude $z$ it is about $v_0\,e^{z/(2H)}$, with $H=14$ km. At 5 kilometres that is about 9.6 metres per second.

**Ninfa.** And the time of descent becomes a sum of many pieces, each covered at its own speed.

**Gilberta.** An integral. The time to come down a stretch $dz$ is $dz/v_T(z)$, and in all
$$t=\int_0^{5000}\frac{dz}{v_0\,e^{z/(2H)}}=\frac{2H}{v_0}\Bigl(1-e^{-5000/(2H)}\Bigr)\approx572\ \text{s}.$$
About 53 seconds less than the estimate at constant speed.

**Tarcisio.** For the new probe it matters: the batteries have to last for the whole descent, and I prefer to be wrong by excess. I’ll use 625 seconds as a margin and 572 as an estimate.

**Ninfa.** Can I check the units? In the linear equation $v/\tau$ must be an acceleration, so $\tau$ is a time. And in the quadratic one?

**Gilberta.** $c\,v^2$ must be an acceleration too, metres per second squared. With $v^2$ in metres squared per second squared, $c$ is measured in one over metres. With $v_T=8$ m/s it is $g/v_T^2$, about 0.12 per metre.

**Tarcisio.** And which of the two models is right for the new probe?

**Olimpia.** For a large parachute in air the braking grows like the square of the speed; the linear one holds for small and slow objects in a viscous fluid, like a grain of ash that comes down in calm air. For the speeds of descent the two models give almost the same times, but to design the parachute the quadratic one is what counts, because it says how the terminal velocity changes when the area of the canopy changes.

**Ninfa.** A question about the equation. What if the probe started already faster than the terminal velocity, for example because the parachute opens late?

**Gilberta.** The derivative would be negative, and the speed would fall towards $v_T$ from above. The equilibrium attracts the solutions from both sides. And the equation has only one solution for every initial speed: the law $g-cv^2$ varies regularly with $v$, and the theorem of existence and uniqueness applies.

**Olimpia.** So the curve that rises and the one that falls always stay apart.

**Gilberta.** Exactly. Two solutions that met at a point would have the same future from there on, and so they would coincide.

**Tarcisio.** There remains the speed at impact: 8 metres per second. It is like falling from more than three metres on Earth. For the new probe a larger parachute will be needed, or a shock absorber.

**Ninfa.** Three metres?

**Tarcisio.** On Earth, to arrive at 8 metres per second starting from rest, you have to fall from $v^2/(2g)$, that is about 3.3 metres with the Earth’s gravity; here, with the weaker gravity, from about 4.1 metres. The same impact, a higher fall.

## What remains {#bilancio}

The descent of a probe with a parachute follows a differential equation in which gravity accelerates and air resistance slows. With linear or quadratic resistance the speed tends to a terminal velocity, the value that makes the derivative vanish, without reaching it in a finite time; a tolerance decides when it can be considered reached, and in a few seconds the difference falls below one per cent. If the density of the air changes with altitude, the terminal velocity changes too, and the time of descent is the integral of the inverse of the speed along the path. The uniqueness of the solutions guarantees that two descents with different initial speeds stay in order.

## Check questions {#controllo}

::: esercizio The characteristic time [base]
With linear resistance and a terminal velocity of 6 m/s, what is $\tau$ with $g=7.7$ m/s²? After how long is the speed at 95% of the limit?
>>> soluzione
$\tau=6/7.7\approx0.78$ s. We need $e^{-t/\tau}=0.05$, that is $t=\tau\ln20\approx2.3$ s.
:::

::: esercizio Checking the hyperbolic tangent [medio]
Check that $v(t)=v_T\tanh(gt/v_T)$ solves $v'=g-cv^2$ with $c=g/v_T^2$ and $v(0)=0$.
>>> soluzione
$v(0)=0$. The derivative is $v_T\cdot\frac{g}{v_T}\bigl(1-\tanh^2\bigr)=g-g\frac{v^2}{v_T^2}=g-cv^2$.
:::

::: esercizio A lower opening [medio]
If the parachute opens at 2 km, how long does the descent last with the terminal velocity varying with altitude, and how long with a constant speed of 8 m/s?
>>> soluzione
$\frac{2H}{v_0}\bigl(1-e^{-2000/28000}\bigr)=3500\,(1-e^{-0.0714})\approx241$ s, against $2000/8=250$ s. The lower the altitude, the smaller the difference.
:::

::: esercizio Terminal velocity and area [avanzato]
With quadratic resistance, the coefficient $c$ is proportional to the area of the canopy. If the area doubles, how does the terminal velocity change?
>>> soluzione
$v_T=\sqrt{g/c}$: if $c$ doubles the terminal velocity is divided by $\sqrt2$, from 8 to about 5.7 m/s.
:::
