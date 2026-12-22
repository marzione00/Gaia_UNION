---
id: m11
titolo: The grazing eclipse at the Marar outpost
sottotitolo: A dialogue under the antenna of an outpost, while it is decided whether a moon will cover the star; a grazing eclipse in which the very existence of the roots depends on the digits of the data, a tiny residual that decides little, and the certification of an instant of contact with an interval of opposite signs
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:avamposto
concetti: residual; error on the root; certifying an approximation; existence of a root; sign computed with rounded values; comparison between methods
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraph “From the exact solution to the controlled error”, and worked exercises B.06 and B.12; the dialogue is invented
---
## The scene {#scena}

The Excubitorium Marar is 1.6 km from the colony {{colonia}}, and its data reach the base through a radio relay. Quirino Lazzarini has climbed onto the roof to realign the antenna, and has brought with him the terminal with the ephemerides of the two moons. Tomorrow one of the moons will pass in front of the star, seen from the outpost, and the researchers want to know whether the solar panels will be in shadow and for how long. Nerina Orlandini and Iacopo Testoni are waiting for him under the lattice tower.

To decide whether there is an eclipse, Quirino’s program calculates a function $g(t)$: the square of the apparent distance between the centres of the moon and of the star, minus the square of the sum of the apparent radii. When $g$ is negative the discs overlap; the instants of contact are the zeros of $g$. Near the moment of closest approach the program uses the approximation $g(t)=(t-t_0)^2-\delta$, with time measured in hours and $\delta$ equal to the difference between the square of the sum of the radii and the square of the minimum distance.

## The dialogue {#dialogo}

**Quirino.** The program says that the closest approach falls at 3 o’clock tomorrow night and that $\delta=0.0004$. The roots of $(t-3)^2-0.0004$ are $3\pm0.02$: a grazing eclipse of 0.04 hours, that is, about two and a half minutes.

**Iacopo.** At $t=3$ the value of $g$ is $-0.0004$. It is negative, so the discs overlap and the roots exist, one before and one after. So far it seems to me a correct piece of reasoning.

**Nerina.** The reasoning is correct. Where does the number 0.0004 come from?

**Quirino.** It is the difference between two large numbers. The sum of the apparent radii, in the units of the program, is about 10, and so is the minimum distance between the centres. The squares are close to 100, and each is known with an uncertainty of about 0.02.

**Iacopo.** Then $\delta$ is $0.0004\pm0.02$, at least. It might be $-0.0196$, and in that case $g(3)$ would be positive, the discs would pass close without touching and the roots would not exist.

**Quirino.** The program has printed the roots with six digits.

**Nerina.** The program has solved with great precision an equation whose data do not allow us to decide whether it has solutions. Here the right question concerns existence: with these data the sign of $g(3)$ is unknown.

**Iacopo.** And it is the sign that is needed to begin a bisection. Without a point at which $g$ is certainly negative, an interval with ends of opposite sign is missing.

**Quirino.** Suppose that tomorrow we are given a more precise minimum distance and that $\delta$ turns out to be 0.0004 with an uncertainty of 0.0001. The roots are $3\pm\sqrt\delta$. With $\delta$ between 0.0003 and 0.0005, $\sqrt\delta$ goes from 0.0173 to 0.0224.

**Iacopo.** An uncertainty of 25% on $\delta$ becomes an uncertainty of between 12 and 13% on the instants of contact. And if $\delta$ were 0.000001, the square root would be 0.001, while with $\delta$ four times larger the root doubles. Near the case in which the two roots touch, small changes of the data move them a great deal.

**Nerina.** That is what happens near a double root: the function is flat, and to change its value a little we have to move a long way along the time axis. The same fact makes the residual deceptive. Quirino, what residual does the program give at $t=3$?

**Quirino.** $-0.0004$. Four ten-thousandths.

**Nerina.** A tiny residual, at a point that is 0.02 hours away from both roots, if they exist. The residual measures how nearly the equation is satisfied; the distance from the root is something else.

**Iacopo.** Then for the outpost the honest answer is: with the present data we cannot say whether there will be an eclipse.

**Quirino.** Fortunately the second moon, on Thursday, makes a real eclipse. There the program gives $\delta=0.25$, with the same uncertainty of 0.02, and the first contact at $t=2.5$.

**Iacopo.** With $\delta$ between 0.23 and 0.27, the root $3-\sqrt\delta$ goes from 2.480 to 2.520. Existence is certain, because $\delta$ stays positive in the whole interval of uncertainty.

**Nerina.** And can the figure that the program prints, 2.50000, be certified?

**Quirino.** I calculate $g$ at $2.49995$ and at $2.50005$. I get $(0.50005)^2-0.25=0.0000500025$, positive, and $(0.49995)^2-0.25=-0.0000499975$, negative. Opposite signs: there is a root between the two values, and the midpoint 2.5 is at most 0.00005 hours away from it.

**Iacopo.** Less than two tenths of a second. To certify it I had to calculate two squares with ten digits. With five digits the two values would have become 0.25005 and 0.24995, and the difference from 0.25 could still have been read. With four digits they would have become 0.2501 and 0.2500, and the second sign would have been lost.

**Quirino.** And the method with which the program found 2.5 does not count. It could have been a fast method that uses the slope of the curve, or a random attempt.

**Nerina.** Once the interval of opposite signs has been verified, the value is certified, however it was found. There remains the part that concerns the data. The calculation error is two tenths of a second, the one due to the uncertainty on $\delta$ is 0.02 hours, more than a minute.

**Iacopo.** One more question. If the minimum distance were measured ten times more precisely, would Tuesday become decidable?

**Quirino.** With an uncertainty of 0.002 on $\delta$, the interval would go from $-0.0016$ to $0.0024$. The sign would remain uncertain.

**Nerina.** To decide we would need an uncertainty of less than 0.0004, fifty times smaller than the present one. Near a grazing contact the measurements must be much more precise than for a full eclipse.

**Quirino.** Then I will write to the researchers: “Tuesday eclipse uncertain, with the present data impossible to say whether it will happen. Thursday first contact at 2.30, with an uncertainty of little more than a minute”.

**Iacopo.** Without the six digits.

## What remains {#bilancio}

A small residual is different from a small error, and the difference is greatest near a double root, where the function is flat. In those cases a minimal uncertainty on the data moves the roots a great deal, and can decide whether they exist. Before looking for the digits of a root we must establish that it exists, with a certain sign and a continuous function. A value found with any method is certified with two calculations: a narrow interval around it with ends of opposite sign. The signs must be calculated with enough digits, and the final error takes into account both the calculation and the data.

## Check questions {#controllo}

::: esercizio The root that disappears [avanzato]
For $g(t)=(t-3)^2-\delta$, find the roots for $\delta=0.01$ and for $\delta=0.0001$. What is the duration of the eclipse in the two cases? What happens for $\delta<0$?
>>> soluzione
Roots $3\pm0.1$ and $3\pm0.01$: durations 0.2 hours and 0.02 hours. Dividing $\delta$ by 100 divides the duration by 10. For $\delta<0$, $g$ is always positive and the roots do not exist.
:::

::: esercizio Certifying a contact [avanzato]
Certify that $g(t)=(t-3)^2-0.09$ has a root within 0.001 of 2.7.
>>> soluzione
$g(2.699)=(0.301)^2-0.09=0.000601>0$ and $g(2.701)=(0.299)^2-0.09=-0.000599<0$. The function is continuous, the signs are opposite, and 2.7 is the midpoint of an interval 0.002 long.
:::

::: esercizio Residual and distance [avanzato]
For $g(t)=(t-3)^2-0.0004$, what is the residual at $t=3.01$? How far is $3.01$ from the nearest root? Compare with $h(t)=100\,(t-3.02)$ at the same point.
>>> soluzione
$g(3.01)=0.0001-0.0004=-0.0003$; the nearest root is 3.02, at a distance of 0.01. For $h$ the residual is $-1$ at the same distance from the root. Very different residuals correspond to the same error.
:::
