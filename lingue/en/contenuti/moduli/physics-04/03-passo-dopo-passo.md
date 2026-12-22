---
id: m03
titolo: Step by step
sottotitolo: An instrument package dropped from a weather balloon, an acceleration that decreases and the numerical method for reconstructing a motion when formulas are not enough
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: step-by-step integration; air resistance and terminal velocity; instantaneous acceleration; free fall and gravitational acceleration; uniformly accelerated motion; velocity-time graph and area of the trapezium
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Variable acceleration: reconstructing motion step by step” and “Integrals: accumulating continuous contributions”; L. Euler, Institutionum calculi integralis (1768), for the method that bears his name; the tests at the station are invented
c-kk: g/144
---
## A package coming down {#pacco}

Every morning the colony’s weather station launches a balloon that rises for some kilometres and measures temperature, pressure and wind. Once a month the balloon also carries a heavier instrument package, which at a certain height is released and comes down hanging from a small parachute, to be recovered and used again. The technicians of the station want to know how quickly the package reaches its final velocity of descent, and how much height it loses in the meantime, to decide at what height to have it released.

The problem has a new difficulty. As soon as it is released, the package is at rest and falls with the acceleration of gravity, {{g|2}} m/s². As it speeds up, the air brakes it more and more, and the acceleration decreases. After a few seconds the package comes down at an almost constant velocity, the terminal velocity, at which air resistance balances the weight. The acceleration changes during the motion, and the laws of uniformly accelerated motion cease to hold. This chapter shows how the motion is reconstructed in these cases.

## A model for the acceleration {#modello}

For an object moving in the air at a few metres per second, air resistance grows roughly with the square of the velocity. The acceleration of the package, taken as positive downwards, can then be written

$$ a = g - k\,v^2 , $$

where $k$ is a constant that depends on the shape of the package and of the parachute, on their mass and on the density of the air. When the velocity is zero, the acceleration is $g$; when $k v^2$ becomes equal to $g$, the acceleration vanishes, and the velocity stays constant. The terminal velocity is therefore $v_L = \sqrt{g/k}$.

The tests at the station show that the package comes down at 12 m/s when it has reached terminal velocity. The model then requires $k = g/v_L^2 \approx {{kk|4}}$ per metre. About how long the acceleration phase lasts the tests are silent, and to find out we have to follow its evolution in time.

## Euler’s method {#euler}

The idea, which bears the name of the Swiss mathematician Leonhard Euler, is to divide time into short steps, of duration $\Delta t$, and to treat each step as if the acceleration were constant. At the beginning of each step the acceleration is calculated with the model, starting from the velocity at that instant; then velocity and position are updated:

$$ v_{n+1} = v_n + a_n\,\Delta t, \qquad x_{n+1} = x_n + v_n\,\Delta t . $$

The next step starts again from the new values. It is a recipe that is repeated identically, suited to a computer, to a spreadsheet or, with a little patience, to a pocket calculator.

With a step of half a second, starting from $v_0 = 0$, the first rows of the calculation are these:

| $t$ (s) | 0.0 | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 |
|---|---|---|---|---|---|---|---|
| $v$ (m/s) | 0.00 | 4.01 | 7.57 | 9.99 | 11.22 | 11.72 | 11.91 |
| $a$ (m/s²) | 8.02 | 7.13 | 4.83 | 2.47 | 1.01 | 0.36 | 0.12 |

The velocity grows quickly at first and then more and more slowly, approaching 12 m/s; the acceleration falls from {{g|2}} m/s² almost to zero in three seconds. The velocity-time graph is a curve that starts with slope $g$ and flattens towards the horizontal line of the terminal velocity.

## How accurate the method is {#precisione}

Euler’s method makes an error at every step, because it treats as constant an acceleration that in reality decreases during the step. By using the acceleration at the beginning of the step, which is the largest, it overestimates the increase in velocity. The error can be seen by comparing different steps. For this model there is also an exact solution, with hyperbolic functions, which makes the comparison possible:

| Instant | Euler with 0.5 s | Euler with 0.1 s | Euler with 0.01 s | Exact solution |
|---|---|---|---|---|
| 1 s | 7.57 m/s | 7.12 m/s | 7.02 m/s | 7.01 m/s |
| 2 s | 11.22 m/s | 10.59 m/s | 10.47 m/s | 10.45 m/s |
| 3 s | 11.91 m/s | 11.65 m/s | 11.58 m/s | 11.57 m/s |

With steps of half a second the error reaches almost eight tenths of a metre per second; with steps of a tenth of a second it falls below two tenths; with steps of a hundredth it is about one hundredth or two. The error is reduced in proportion to the step: when the step is divided by five, the error is also divided by about five. It is the signature of a method that mathematicians call first-order.

There are methods that are more accurate for the same step. The simplest of the improvements uses, for every step, the mean of the acceleration at the beginning and an estimate of the acceleration at the end, as the trapezium rule uses the mean of the velocities at the ends to calculate a displacement. With the same step the error is much reduced, and falls with the square of the step. The programs that calculate the trajectories of spacecraft use even more refined methods, but the basic idea is still Euler’s: to break up time and treat every fragment as a simple motion.

## The height lost {#quota}

The position is reconstructed with the same recipe, adding up the displacements $v_n\,\Delta t$ of every step: it is an area under the velocity-time graph calculated with many rectangles. With steps of a hundredth of a second the calculation says that in four seconds the package comes down by about 35.6 metres, and that from that moment it goes on at an almost constant velocity, a little less than 12 m/s. If the package fell without a parachute and without air, in the same time it would come down by $\tfrac12 g t^2$, that is by about 64 metres, with a velocity of 32 m/s.

For the technicians the answer is useful: the package reaches terminal velocity within about forty metres of its release, and the rest of the descent is calculated as a uniform motion. From a height of 2000 metres it arrives at the ground in a little less than three minutes, and the wind, which blows at a few metres per second, carries it horizontally by a few hundred metres.

## The same recipe for a rover {#rover}

The recipe is not tied to air resistance. Bruno Ferraz uses it for a completely different problem: a transport rover that sets off on an uphill track, with an engine that gives an acceleration that is smaller the faster the rover goes. The tests on the track suggest the model $a = a_0\,(1 - v/v_\text{max})$, with an initial acceleration $a_0 = 2.0$ m/s² and a maximum velocity $v_\text{max} = 10$ m/s. With a step of one second, the calculation gives a velocity of 2.0 m/s after the first second; the acceleration then falls to $2.0 \times 0.8 = 1.6$ m/s², and after the second second the velocity is 3.6 m/s; then the acceleration is 1.28 m/s², and after three seconds the velocity is about 4.9 m/s.

Every second the rover gains a constant fraction, twenty per cent, of the velocity it still lacks to reach the maximum. It is a behaviour different from that of the package, in which the resistance grows with the square of the velocity, and it can be recognised at once from the table: the gains in velocity decrease in a geometric progression, 2.0; 1.6; 1.28. The numerical method, applied to different models, makes their differences visible without any need to solve an equation for each. Bruno uses the table to estimate the length of the acceleration lane that loaded rovers need before joining the main track.

## When the numerical method is needed {#quando}

Uniformly accelerated motion has three closed laws, which give position and velocity at any instant with a formula. For almost all real motions, in which the acceleration depends on the velocity, on the position or on time, closed formulas do not exist, or else they are complicated and not very instructive. The step-by-step method always works, provided we have a model for the acceleration and choose a step short enough. The price is the lack of a general law, because the method gives a table of numbers for one specific case, which has to be calculated again if the conditions change.

The way to trust a numerical calculation is the check that the station made: to repeat the calculation with a smaller step and verify that the result changes little. When halving the step changes the result by less than the uncertainty that matters, the calculation is accurate enough. The Book of the galaxy develops this approach in the paragraph on [variable acceleration](unit:physics-04#s-1-14).

## Check questions {#controllo}

::: esercizio Two steps by hand [medio]
With the model $a = g - k v^2$, $g = {{g|2}}$ m/s² and $k = {{kk|4}}$ m⁻¹, work out with Euler’s method and a step of 0.5 s the velocity at 0.5 s and at 1.0 s, starting from rest.
>>> soluzione
At $t = 0$: $a = {{g|2}}$ m/s², so $v(0.5) \approx 0 + {{g|2}} \times 0.5 \approx 4.01$ m/s. Then $a \approx {{g|2}} - {{kk|4}} \times 4.01^2 \approx 7.13$ m/s², and $v(1.0) \approx 4.01 + 7.13 \times 0.5 \approx 7.57$ m/s.
:::

::: esercizio A larger parachute [avanzato]
With a larger parachute the terminal velocity falls to 8 m/s. What is the new $k$? Does the package reach terminal velocity earlier or later, for the same fraction of the terminal velocity?
>>> soluzione
$k = g/64 \approx 0.125$ m⁻¹. The characteristic time for approaching terminal velocity is about $v_L/g$, and it decreases with $v_L$: the package gets there earlier, in about two thirds of the time needed before.
:::
