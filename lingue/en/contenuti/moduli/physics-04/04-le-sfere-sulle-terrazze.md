---
id: m04
titolo: The balls on the terraces
sottotitolo: A smooth channel in the travertine, a steel ball that rolls and the check of the rule of odd numbers, with a surprise about the value of the acceleration
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:travertino
concetti: inclined plane and the odd-number rule; position law of accelerated motion; parabolic position-time graph; uniformly accelerated motion; free fall and gravitational acceleration
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Uniformly accelerated motion” and “Case studies and experimental activities”; G. Galilei, Two New Sciences (1638), third day; T. B. Settle, An experiment in the history of science, Science 133 (1961) 19; the measurements are invented
c-gs: g*sin(3*pi/180)
c-ar: 2*0.1497
c-rt: ar/gs
---
## The travertine terraces {#terrazze}

Upstream of the lagoon, a hot spring has built over the millennia a staircase of white terraces: shallow pools separated by rims of travertine, the rock that water deposits when it loses carbon dioxide. Nari, who often accompanies the children of the colony along the paths of the terraces, shows them a dry channel, long and straight, smoothed by the water that ran in it before changing course. The channel goes down with a gentle, regular slope, and Ilse Varga measures its inclination with a digital level: exactly three degrees.

A channel like this is the inclined plane that Galileo built in wood. Ilse proposes repeating his experiment: rolling a ball along the channel and checking whether the distances travelled grow with the square of the time, as predicted by the law of motion uniformly accelerated from rest.

## The rule to be checked {#regola}

For an object that starts from rest with constant acceleration $a$, the equation of motion is $x = \tfrac12 a t^2$. After 1, 2, 3, 4 seconds the distances are to each other as 1, 4, 9, 16; the distances travelled in each second, that is the differences, are as 1, 3, 5, 7. Galileo stated the rule in this second form, with the odd numbers, and checked it, according to the account in the Two New Sciences, by rolling a bronze ball in a groove lined with parchment, and measuring the times with a water clock.

With a slope of three degrees, if the ball slid without friction, its acceleration would be the component of gravity along the channel, $g\sin\theta \approx {{gs|3}}$ m/s². It is about twenty times less than in free fall: the inclined plane slows the motion down just enough to measure it with simple instruments, and this is precisely the reason why Galileo chose it.

## The method {#metodo}

Ilse uses a steel ball of three centimetres, well polished, and holds it back with a ruler at the top of the channel. Along the channel the children set up four small bells hung from thin threads, so that the ball strikes them as it passes. The idea, once again, is Galileo’s, or at least that of a reconstruction of his work: the historian of science Stillman Drake suggested in the 1970s that Galileo had adjusted the positions of obstacles along the plane until the sounds of the ball were equally spaced in time, in rhythm with a melody. The human ear recognises a regular rhythm with great precision.

The children move the bells until the four tinkles fall exactly on the beats of a metronome set to one beat per second, with the ball released on the beat before the first. Then they measure with a tape the distance of each bell from the starting point. They repeat the adjustment three times, and take the mean.

## The measurements {#misure}

| Beat | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Time (s) | 1 | 2 | 3 | 4 |
| Distance (m) | 0.152 | 0.598 | 1.353 | 2.396 |
| Distance in the second (m) | 0.152 | 0.446 | 0.755 | 1.043 |

The distances travelled in each second are to each other as $1 : 2.93 : 4.97 : 6.86$, very close to the odd numbers $1 : 3 : 5 : 7$. The total distances, divided by the square of the time, give 0.152; 0.150; 0.150; 0.150 m/s²: constant within a few thousandths. The law of uniformly accelerated motion is verified.

A more accurate way of analysing the data is to plot the distance as a function of the square of the time. The graph must be a straight line through the origin, with slope $\tfrac12 a$. The least-squares line has a slope of about 0.1497 m/s², and the acceleration is therefore about {{ar|3}} m/s².

## The surprise {#sorpresa}

The acceleration measured is clearly smaller than that predicted for an object sliding without friction, {{gs|3}} m/s². The ratio is about {{rt|3}}. The uncertainties of the measurement, a few millimetres on the distances and a few hundredths of a second on the times, are too small to explain a difference of thirty per cent. The difference is systematic, and has a physical cause.

The ball rolls, instead of sliding. When it sets off, its forward velocity grows, and at the same time its rotation about its own centre grows. The rotation requires energy too, and this is taken away from the forward motion. The study of the dynamics of rotation, in another unit, shows that for a solid ball that rolls without slipping the acceleration along the plane is $\tfrac57 g\sin\theta$, and $5/7 \approx 0.714$: the value measured by the children. Galileo, who used a ball and did not know of this correction, correctly obtained the proportionality to the square of the time, which does not depend on the factor $5/7$; the right value of $g$, instead, he could not have obtained from his inclined plane.

## What Galileo was measuring {#galileo-misure}

The experiment on the terraces helps us to understand Galileo’s difficulties. His inclined plane, according to the Two New Sciences, was about twelve braccia long, a good seven metres, and raised at one end by one or two braccia. With a slope of that kind, the ball travelled down the plane in a few seconds, long enough to be followed by eye and measured with a water clock. Galileo says that he repeated the measurements about a hundred times, finding differences between the trials of less than a tenth of a pulse beat.

His water clock had an intrinsic uncertainty: the beginning and the end of the flow depended on the reflexes of the person opening and closing the hole, and the weight of the water collected had to be measured with a balance. For this reason the idea attributed to Galileo by Stillman Drake, of using the regular rhythm of a melody to check that the times were equal, is plausible: the ear judges the regularity of a rhythm with a precision of a few hundredths of a second, better than that of a water clock.

## What the experiment shows {#dimostra}

The experiment separates two statements. The first, that distances grow with the square of the time, concerns the form of the law, and holds for any constant acceleration: it is verified with great precision. The second, that the acceleration is $g\sin\theta$, concerns the value, and depends on the model of the object: it is false for a ball that rolls, true for a block that slides without friction. Many historical debates about Galileo’s inclined plane arose from the confusion between the two statements.

In 1961 the historian Thomas Settle rebuilt Galileo’s apparatus with materials of the period and showed that, with a water clock and a little practice, it is possible to obtain measurements precise enough to verify the rule of odd numbers. The experiment on the terraces, with a metronome and four bells, repeats the same demonstration with equally simple means.

## Check questions {#controllo}

::: esercizio The fifth beat [base]
Where should a fifth bell be placed so as to ring on the fifth beat, with the acceleration measured?
>>> soluzione
$x = \tfrac12 \times {{ar|3}} \times 5^2 \approx 3.74$ m. The distance travelled in the fifth second, about 1.35 m, is to the first as 9 is to 1.
:::

::: esercizio A sliding block [medio]
A block of ice, which slides almost without friction, is released in the same channel. What acceleration do we expect, and after how long does it reach the bell of the ball’s fourth beat?
>>> soluzione
$a \approx g\sin 3^\circ \approx {{gs|3}}$ m/s². To travel 2.396 m $t = \sqrt{2 \times 2.396/{{gs|3}}} \approx 3.38$ s are needed, less than the 4 s of the ball.
:::
