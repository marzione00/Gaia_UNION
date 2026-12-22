---
id: m05
titolo: The springs recovered from the Sene wreck
sottotitolo: A laboratory with two trolleys and three springs recovered from a crane ship that crashed; the measurement of the two angular frequencies of the normal modes, the passage of energy from one trolley to the other, the calculation of the spring constants from the periods and the generalised problem when the masses become different
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:relitto
concetti: normal modes of coupled oscillators; generalised problem and mass matrix; damping and free response
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Due masse e due movimenti collettivi” and “La matrice delle masse e il problema generalizzato”; the apparatus, the measurements and the materials recovered are invented
---
## The material {#materiale}

The crane ship Sene crashed fourteen years ago during its descent towards the colony {{colonia}}, and the hull lies broken in two a few kilometres from the coast. In its holds Filiberto Ferrigno found a box of steel springs, designed to cushion the hooks of the crane, and two counterweight blocks of half a kilogram each. With an aluminium rail and two low-friction trolleys, Clementina Bertolini has set up a simple apparatus in the classroom: the two trolleys, each with a counterweight, are joined to the ends of the rail by two equal springs and to each other by a third, softer spring. Two position sensors record the displacements, and a program traces their course in time.

The aim is threefold: to recognise the two normal modes, to measure their angular frequencies and obtain the spring constants from them, then to predict what happens when one trolley is made heavier.

## First measurement: a single spring {#taratura}

To begin with Rosolino Landolfi hooks a single trolley, with its total mass of 0.50 kilograms, to one of the outer springs and sets it oscillating. The program shows a sinusoid with an amplitude that falls very slowly, and ten oscillations last 9.95 seconds. The period of about 0.995 seconds gives an angular frequency of 6.31 radians per second and a spring constant $k=m\omega^2$ of about 20 newtons per metre. The amplitude is halved in some thirty oscillations: there is damping, and with a quality factor of over a hundred it changes the angular frequency by an amount that is negligible compared with the uncertainty of the measurement.

## Second measurement: the two modes {#modi}

With the three connections in place, Rosolino moves both trolleys by 4 centimetres in the same direction and releases them together. The two traces stay identical, in phase, and ten oscillations again last 9.95 seconds. The central spring is never deformed, so the motion is that of a trolley attached to a single spring. It is the first normal mode.

Then he moves the trolleys by 4 centimetres in opposite directions. The traces stay mirror images, and ten oscillations last 8.13 seconds. Now the central spring lengthens and shortens by twice the displacement of each trolley, and the restoring force on each trolley is $(k+2k_c)x$. From the two angular frequencies we obtain
$$\omega_1^2=\frac km,\qquad \omega_2^2=\frac{k+2k_c}m,\qquad k_c=\frac m2\left(\omega_2^2-\omega_1^2\right).$$
With $\omega_2\approx7.73$ radians per second we get a central spring of about 5 newtons per metre, in agreement with the label found in the box.

## How far we can trust it {#incertezza}

Rosolino started and stopped the stopwatch by hand, and estimates an uncertainty of five hundredths of a second on every group of ten oscillations, that is five thousandths of a second on the period. On the square of the angular frequency the relative error doubles: about one per cent for the slow mode and a little more for the fast one. The constant $k$ is therefore known to one per cent. For the central spring the situation is worse, because $k_c$ arises from the difference of two close numbers, about 59.7 and 39.9: the two absolute errors, of about 0.7 and 0.4, combine in quadrature and weigh on a difference of only 19.9. The relative uncertainty on $k_c$ thus rises to about four per cent. Clementina draws a practical rule from it: when a quantity is obtained from a difference, it is best to measure with more care the two quantities that are subtracted, for example by timing thirty oscillations instead of ten.

## Third measurement: the energy that passes {#battimenti}

Rosolino stops everything, moves only the first trolley and releases it. At the beginning it oscillates almost alone, then its amplitude falls while that of the second grows; after about 2.2 seconds the first is almost still and the second oscillates with the initial amplitude. Then the process is reversed.

The explanation comes from the modes. The initial displacement $(a,0)$ is the sum of $(a/2,a/2)$ and of $(a/2,-a/2)$, that is of half of the first mode and half of the second. Each evolves with its own angular frequency:
$$x_1=\frac a2(\cos\omega_1t+\cos\omega_2t)=a\cos\frac{(\omega_2-\omega_1)t}2\,\cos\frac{(\omega_1+\omega_2)t}2,$$
and in a similar way $x_2$ contains the sine of the half-difference. The first trolley oscillates with the mean angular frequency inside a slow envelope, and the energy passes entirely to the second after a time $\pi/(\omega_2-\omega_1)$. With the angular frequencies measured the prediction is 2.22 seconds, in agreement with what was observed. Clementina points out that no trolley oscillates with a frequency of its own in this experiment: the only frequencies present are those of the modes.

The time of the passage depends on the coupling. With a softer central spring the two angular frequencies come closer, the difference falls and the transfer becomes slower; with no central spring the trolleys would be independent and the energy would stay where it was put. Nazario Crisafulli, who is watching the experiment, recalls that in molecules something similar happens: the two bonds of carbon dioxide influence each other through the central carbon, and for this reason every stretch of the molecule always involves both ends together.

## Fourth measurement: different masses {#masse}

Finally Rosolino adds another counterweight to the second trolley, bringing its mass to 1.00 kilograms. Now the masses are different, and the class has to solve the generalised problem $Kv=\omega^2Mv$ with
$$M=\begin{pmatrix}0.5&0\\0&1.0\end{pmatrix},\qquad K=\begin{pmatrix}25&-5\\-5&25\end{pmatrix},$$
in kilograms and newtons per metre. The condition $\det(K-\omega^2M)=0$ becomes, with $\lambda=\omega^2$, the equation $\lambda^2-75\lambda+1200=0$, with roots about 23.1 and 51.9. The angular frequencies predicted are 4.81 and 7.20 radians per second.

The eigenvectors tell of the movements. In the slow mode the second trolley, which is heavier, moves 2.69 times as far as the first and in the same direction; in the fast mode the first trolley moves a great deal and the second only a little, in the opposite direction, with a ratio of about $-0.19$. The two vectors, $(1;\,2.69)$ and $(1;\,-0.19)$, have an ordinary scalar product of about 0.5, while the product weighted by the masses, $0.5\cdot1+1.0\cdot2.69\cdot(-0.19)$, turns out to be zero within the rounding. The measurements confirm the two angular frequencies to within one per cent.

## What we take away {#conclusioni}

The laboratory shows three facts. Normal modes are recognised by preparing the right initial conditions, and then every coordinate oscillates with a single frequency. Any other displacement is a combination of modes, and the beats reveal the difference of their frequencies. With different masses the modes stay independent in the product weighted by the masses, and that is the product to use to break a motion down into its modes.

::: esercizio The constants from the periods [base]
In a similar apparatus with trolleys of 0.40 kilograms the in-phase mode has a period of 1.20 seconds and the opposite-phase one 0.90 seconds. Find $k$ and $k_c$.
>>> soluzione
$\omega_1=5.24$ and $\omega_2=6.98$ radians per second. $k=0.40\cdot27.4\approx11.0$ newtons per metre, $k_c=0.20\,(48.7-27.4)\approx4.3$ newtons per metre.
:::

::: esercizio The time of the passage [base]
With the angular frequencies of the previous exercise, estimate after how long the energy passes entirely from the first to the second trolley if only the first is displaced.
>>> soluzione
$\pi/(6.98-5.24)\approx1.8$ seconds.
:::

::: esercizio Breaking down into modes [medio]
With the different masses of the fourth measurement, break down the initial displacement $(1;\,0)$, in centimetres, into the two modes $(1;\,2.69)$ and $(1;\,-0.19)$ using the weighted product.
>>> soluzione
The coefficient of the mode $v$ is $v^TMx/(v^TMv)$. For the slow mode: $0.5/(0.5+7.24)\approx0.065$. For the fast one: $0.5/(0.5+0.036)\approx0.93$. Check: $0.065\cdot2.69-0.93\cdot0.19\approx0$, and $0.065+0.93\approx1$.
:::
