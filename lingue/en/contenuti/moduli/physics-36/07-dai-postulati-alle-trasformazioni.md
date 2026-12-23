---
id: m07
titolo: From the postulates to the transformations
sottotitolo: Proof worked out on top of a monolith that overlooks the forest, where from two hypotheses alone, the principle of relativity and the constancy of the speed of light, one derives the Lorentz transformations, the relativistic rule for composing velocities and the invariance of the interval between two events
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: Lorentz transformations; composition of velocities; interval and Minkowski diagram
fonti: Book of the galaxy, chapter “Special relativity”, paragraphs “Einstein’s postulates”, “The Lorentz transformations” and “The composition of velocities”
---
## Above the treetops {#monolite}

The Monolithus Lerbe is a dome of granite that rises two hundred metres above the forest, south of {{colonia}}. From the top one can see the river, the plain and, on clear days, the {{villaggio}}. Settimia Gualdoni climbs it with Ivano Calamai to observe an eclipse by one of the two moons, and while they wait she suggests an exercise that can be done with paper and pencil: deriving the Lorentz transformations from the postulates alone, without taking them from a book.

## The hypotheses {#ipotesi}

Consider two inertial frames of reference, $S$ and $S'$. The frame $S'$ moves with respect to $S$ with velocity $v$ along the axis $x$, and the origins coincide at the instant $t=t'=0$. An event has coordinates $(x,t)$ in $S$ and $(x',t')$ in $S'$. The coordinates perpendicular to the motion stay equal, and Settimia leaves them aside.

First hypothesis: the transformation is linear. A body that moves uniformly in one frame must move uniformly in the other too, and space and time have no privileged points; a relation with squares or roots would violate one of the two. Since the origin of $S'$, which has $x'=0$, is in $S$ at the position $x=vt$, the transformation of space must have the form

$$x'=A\,(x-vt),$$

with $A$ a constant to be found. For Galileo $A=1$.

Second hypothesis, the principle of relativity: neither of the two frames is privileged. Seen from $S'$, the frame $S$ moves with velocity $-v$, and the inverse transformation must have the same form, with the same constant:

$$x=A\,(x'+vt').$$

Third hypothesis, the constancy of the speed of light. At instant zero a flash leaves the common origin towards positive $x$. In $S$ its position is $x=ct$, in $S'$ it is $x'=ct'$, with the same $c$.

## The factor $\gamma$ {#gamma}

It is enough to substitute. For the flash, the first relation gives $ct'=A\,(c-v)\,t$ and the second $ct=A\,(c+v)\,t'$. Multiplying them side by side,

$$c^2\,t\,t'=A^2\,(c^2-v^2)\,t\,t',$$

and therefore

$$A=\frac1{\sqrt{1-v^2/c^2}}=\gamma.$$

The constant is the Lorentz factor. Ivano notices that the root exists only if $v<c$: the hypotheses themselves forbid a frame of reference to move at the speed of light.

## The transformation of time {#tempo}

Time remains. The first relation is substituted in the second: $x=\gamma\,(\gamma\,(x-vt)+vt')$. Isolating $t'$ and using the identity $\gamma^2(1-v^2/c^2)=1$, one arrives at

$$t'=\gamma\left(t-\frac{vx}{c^2}\right).$$

The four complete relations are the **Lorentz transformations**: $x'=\gamma(x-vt)$, $t'=\gamma(t-vx/c^2)$, $y'=y$, $z'=z$. Settimia points out the term $vx/c^2$: two events with the same $t$ and different positions have different times in $S'$. It is the relativity of simultaneity, written in a formula. For speeds small compared with $c$, $\gamma\approx1$ and the term $vx/c^2$ becomes negligible: one finds Galileo’s transformations again, $x'=x-vt$ and $t'=t$, and this is why Newton’s mechanics works so well in everyday life.

## Dilation and contraction found again {#ritrovate}

The transformations contain the results already met, and Settimia asks Ivano to find them again. A clock at rest at the origin of $S'$ marks two instants separated by $\Delta t'$, always at the point $x'=0$. Using the inverse transformation, $t=\gamma(t'+vx'/c^2)$, with $x'=0$ one obtains $\Delta t=\gamma\,\Delta t'$: someone in $S$ measures a longer interval, and this is time dilation. A rod at rest in $S'$, of length $L_0$, has its ends at $x'=0$ and $x'=L_0$. To measure it in $S$ one must mark the position of the two ends at the same instant $t$; the first transformation gives $L_0=\gamma\,\Delta x$, that is $\Delta x=L_0/\gamma$: this is length contraction. Ivano remarks that the contraction arises precisely from the words “same instant”, which for $S'$ mean two different instants.

## The tilted axes {#assi}

The formulas can also be drawn. In the Minkowski diagram of the frame $S$, the time axis of $S'$ is the set of events with $x'=0$, that is $x=vt$: a straight line that rises with slope $c/v$ with respect to the horizontal axis, tilted towards the line of light. The space axis of $S'$ is the set of events with $t'=0$, that is $t=vx/c^2$: a straight line with slope $v/c$, also tilted towards the line of light, from the other side. The two axes close like the blades of a pair of scissors around the line at 45 degrees, and the closer $v$ gets to $c$, the tighter they close. Ivano traces the lines for $v=0.5\,c$ in his notebook and checks that two events on the same horizontal, simultaneous for $S$, lie on different lines parallel to the space axis of $S'$.

## The composition of velocities {#velocita}

A body moves in $S'$ with velocity $u'$, and in $S$ with velocity $u$. Velocities are ratios between displacements and intervals of time, and transforming both with the formulas just found one obtains

$$u'=\frac{u-v}{1-uv/c^2},\qquad u=\frac{u'+v}{1+u'v/c^2}.$$

Ivano at once tries two cases. A shuttle moving away at $0.8\,c$ launches forward a probe at $0.8\,c$ with respect to itself: the probe travels with respect to the planet at $1.6\,c/1.64$, about $0.976\,c$. A ray of light sent out by the shuttle, with $u'=c$: $u=(c+v)/(1+v/c)=c$, whatever $v$ may be. The formula respects the second postulate from which it was born, and when speeds below $c$ are composed it always gives a speed below $c$. For small speeds the denominator is almost one, and one finds Galileo’s sum again.

## The interval that remains {#intervallo}

The last step is the most elegant. Work out in $S'$ the combination $(ct')^2-x'^2$:

$$(ct')^2-x'^2=\gamma^2\left[\left(ct-\frac{vx}{c}\right)^2-(x-vt)^2\right].$$

When the squares are expanded, the double products cancel and what remains is $\gamma^2(1-v^2/c^2)(c^2t^2-x^2)$, that is

$$(ct')^2-x'^2=(ct)^2-x^2.$$

The same holds for the differences between any two events. The **interval** $(c\Delta t)^2-(\Delta x)^2$ is equal for all inertial observers: it is the distance of spacetime, the one that in the Minkowski diagram stays equal even when the axes tilt. As the eclipse begins, Settimia remarks that the whole of special relativity is in that line: times and distances change from one observer to another, while the interval stays the same.

## A history of names {#storia}

While the moon begins to bite into the disc of the star, Settimia tells how the formulas have a longer history than the theory. As early as 1887 Woldemar Voigt had written similar transformations for the equations of waves. Hendrik Lorentz found them in their present form between 1899 and 1904, trying to explain why the experiment of Michelson and Morley showed no ether wind, and interpreted them as effects of the motion through the ether on charges and bodies. In 1905 Henri Poincaré called them Lorentz transformations and showed their mathematical structure. In the same year Einstein derived them, as here, from two postulates, without any ether: for him those formulas described the way in which space and time themselves appear to different observers, without any deformation of the bodies. The derivation on top of the monolith, Settimia concludes, is his.

Ivano notices one last thing: in the proof light appears only as something that has the same speed for everybody. Any signal with an invariant speed would have led to the same formulas. The role of $c$ is that of a limiting speed of spacetime, and light, having no mass, simply travels at that speed.

When the eclipse is over, Ivano goes back over the logical chain: three hypotheses, a constant determined by a flash of light, two transformations, a rule for velocities and an invariant. Settimia suggests that he do the calculation again the following week without looking at his notes, because one truly possesses a proof only when one can rebuild it alone.

## Check questions {#controllo}

::: esercizio Half and half [base]
A shuttle moves away at $0.50\,c$ and launches forward a probe at $0.50\,c$ with respect to itself. At what speed does the probe move with respect to the planet?
>>> soluzione
$u=(0.50+0.50)c/(1+0.25)=0.80\,c$.
:::

::: esercizio Nine tenths plus nine tenths [medio]
Compose two speeds of $0.90\,c$ with the relativistic formula.
>>> soluzione
$u=1.80\,c/(1+0.81)=1.80\,c/1.81\approx0.994\,c$.
:::

::: esercizio An event seen from two frames [avanzato]
An event has in $S$ the coordinates $x=600$ m and $t=3.0$ μs. Work out $x'$ and $t'$ in a frame moving at $0.80\,c$, and check that $(ct)^2-x^2$ stays equal.
>>> soluzione
$\gamma=5/3$; $vt=720$ m, so $x'=\tfrac53(600-720)=-200$ m; $vx/c^2=1.6$ μs, so $t'=\tfrac53\times1.4\approx2.33$ μs and $ct'=700$ m. In $S$: $900^2-600^2=4.5\times10^5$ m²; in $S'$: $700^2-200^2=4.5\times10^5$ m².
:::

::: esercizio The probe that turns back [medio]
A shuttle moves away from the planet at $0.60\,c$ and launches backwards, towards the planet, a probe at $0.80\,c$ with respect to itself. At what speed does the probe move with respect to the planet, and in which direction?
>>> soluzione
With $u'=-0.80\,c$ and $v=0.60\,c$: $u=(-0.80+0.60)c/(1-0.48)\approx-0.38\,c$. The probe approaches the planet at about $0.38\,c$.
:::
