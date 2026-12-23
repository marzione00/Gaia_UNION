---
id: m01
titolo: The pendulum of the command node
sottotitolo: An introductory chapter on dimensional analysis, starting from a pendulum clock brought from the Earth that runs slow in the colony; the dimensions of quantities and the homogeneity of laws, the exponents as unknowns of a linear system, the counting of the dimensionless groups, the pendulum, scale models and the Reynolds number in the planet’s rarefied air
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: dimensions and homogeneity of laws; dimensionless groups and Buckingham's theorem; similarity and Reynolds number
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “Le dimensioni di una legge”, “Gli esponenti formano un sistema lineare” and “Modelli in scala e similitudine”; the clock and the colony’s wind tunnel are invented
---
## A clock that runs slow {#orologio}

In the command node of the colony {{colonia}}, beside the screens that control the modules and the domes, hangs an old pendulum clock. One of the first colonists brought it from the Earth, and since it was reassembled here it has run slow: for every real hour it marks a little less than fifty-five minutes. Bonifacio Brugnoli, the instrument technician, has checked the gears and found them perfect. Tecla Pedrazzini takes the class before the clock with a question: what has changed between the Earth and the planet, and by how much must the pendulum change to mark the right time again? The answer, as we shall see, can be found almost without physics, by reasoning only about units of measurement.

## Quantities and dimensions {#dimensioni}

A physical quantity is a number accompanied by a unit: a length of 0.99 metres, a duration of two seconds. When the unit is changed the number changes, while the quantity stays the same; the ratios between quantities of the same type, by contrast, always stay equal. To take account of this fact a dimension is assigned to every quantity, that is the way in which its numerical value changes when the fundamental units are changed. In mechanics three fundamental dimensions are enough: mass, length and time, indicated by $M$, $L$, $T$. A speed has dimension $LT^{-1}$, an acceleration $LT^{-2}$, and if Newton’s second law is accepted a force has dimension $MLT^{-2}$. The acceleration of gravity at the ground, which here is about 8.2 metres per second squared, has the dimension of an acceleration.

Arcangelo Iacobelli asks what happens to angles. Tecla answers that an angle measured in radians is the ratio between an arc and a radius, two lengths: it is a pure number, without dimension, which stays the same in any system of units. The same holds for all the ratios between homogeneous quantities, and these are precisely the quantities of interest to anyone looking for a law.

## Homogeneity as a check {#omogeneita}

A physical law written correctly must hold in any system of units. A simple and powerful condition follows: the two sides of an equality, and every term of a sum, must have the same dimension. It is called dimensional homogeneity. A formula that added a length to a time would be wrong, whatever it was meant to describe, because when the units were changed the two terms would change differently and the equality would no longer hold.

Homogeneity is a necessary condition, and Tecla insists on its limit: it can exclude a formula, and it leaves two formulas that are both homogeneous indistinguishable. To go beyond the check the condition has to be turned into equations, and here the mathematics of linear systems becomes the main tool.

## The exponents form a linear system {#esponenti}

Suppose that the period $T_p$ of a pendulum can depend only on the length of the string $\ell$, on the acceleration of gravity $g$, on the mass $m$ and on the initial amplitude $\theta_0$, which is an angle and so a pure number. We look for a product of powers $T_p^a\ell^bg^cm^d$ without dimensions. Substituting the dimensions of each factor we obtain
$$[T_p^a\ell^bg^cm^d]=M^d\,L^{b+c}\,T^{a-2c},$$
and the product is dimensionless if all the exponents on the right are zero:
$$d=0,\qquad b+c=0,\qquad a-2c=0.$$
It is a homogeneous linear system in four unknowns. The dimensions of the four quantities can be written as columns of a matrix $D$, with one row for each fundamental dimension; the vector of the exponents must lie in the null space of $D$. Here the matrix has rank three, and the null space has dimension one. Choosing $a=1$ we find $c=1/2$, $b=-1/2$, $d=0$, and the dimensionless group is $T_p\sqrt{g/\ell}$.

A homogeneous law can therefore link this group only to the other pure number available, the amplitude:
$$T_p\sqrt{\frac g\ell}=\Phi(\theta_0),\qquad T_p=\Phi(\theta_0)\sqrt{\frac\ell g}.$$
The function $\Phi$ remains unknown; dimensional analysis does not supply it. The mass, by contrast, has disappeared: among the quantities admitted no other contains the dimension $M$, so no power of the mass can be compensated. Arcangelo observes that the result depends on the initial list. If the friction of the air or the size of the sphere were added, other groups would appear, and the conclusion about the mass would have to be checked again. For small oscillations the dynamics of the pendulum gives $\Phi\approx2\pi$; the number $2\pi$ comes from the equations of motion and from no argument about units.

## How many independent combinations {#buckingham}

The procedure holds in general. If a law involves $n$ quantities and the matrix of their dimensions has rank $r$, the null space has dimension $n-r$: there are $n-r$ independent dimensionless groups, and every other group is a product of their powers. Buckingham’s theorem states that a homogeneous physical relation can always be rewritten as a relation between these $n-r$ groups. We assume it without proving it; the calculation of the groups, by contrast, is a direct application of linear systems. The most delicate part of the work stays outside the theorem, that is the choice of the relevant quantities, which belongs to the physical model.

For the pendulum $n=5$, counting the amplitude too, and $r=3$: the groups are two, $T_p\sqrt{g/\ell}$ and $\theta_0$. The gain is considerable. An unknown function of four variables has become an unknown function of a single one, which can be determined with a single experiment repeated at different amplitudes.

## The colony’s pendulum {#pendolo}

The formula is enough to explain why the clock runs slow. With the same length and the same amplitude, the ratio between the period on the planet and the one on the Earth is
$$\frac{T_p^{\text{planet}}}{T_p^{\text{Earth}}}=\sqrt{\frac{g_{\text{Earth}}}{g_{\text{planet}}}}=\sqrt{\frac{9.81}{8.21}}\approx1.093.$$
The pendulum swings 9.3 per cent more slowly, and the clock, which counts the swings, marks about 54.9 minutes for every real hour: it loses a little more than five minutes an hour, as Bonifacio had measured. The value of the constant $\Phi$ was not needed, because it cancelled in the ratio.

To correct the clock the pendulum has to be shortened. The period stays the same if the ratio $\ell/g$ stays the same, so the length has to be reduced in the same proportion as gravity, by about 16 per cent. A pendulum that on Earth beats seconds, completing a full swing in two seconds, is about 0.994 metres long; in the colony it must be about 0.832 metres long. Bonifacio moves the weight along the pendulum rod by sixteen centimetres, and the next day the clock is wrong by less than a minute.

## Scale models {#scala}

Dimensional analysis also serves to design experiments. Bonifacio has to check the wind resistance of the new aerials for deep space, and would like to test a scale model of them in the outpost’s small wind tunnel. Suppose that the force $F$ of the wind on a body of fixed shape depends on its characteristic size $L$, on the speed $v$ of the wind, on the density $\rho$ of the air and on its viscosity $\eta$, which measures the internal friction of the gas and has dimension $ML^{-1}T^{-1}$. The quantities are five, the fundamental dimensions three, and the rank of the matrix is three: the independent groups are two. A convenient choice is
$$C=\frac F{\rho v^2L^2},\qquad Re=\frac{\rho vL}\eta,$$
and a homogeneous law has the form $C=\Psi(Re)$. The second group is the Reynolds number, which compares the effects of the inertia of the air with those of viscosity.

Two bodies of the same shape, with the same Reynolds number, therefore have the same coefficient $C$, even if the function $\Psi$ remains unknown. It is the principle of similarity. If the model is ten times smaller and the tunnel uses the same air, the Reynolds number stays the same only if the wind in the tunnel is ten times faster. In that case the ratio between the forces is $10^2\cdot(1/10)^2=1$: the greater speed exactly compensates the smaller surface, and the force measured on the model is equal to the one on the real aerial.

## The Reynolds number in thin air {#reynolds}

On the planet the air is rarefied. With a pressure of {{pBar|2}} bar, a temperature of about 232 kelvin and a composition that is three quarters carbon dioxide, the density is about 0.10 kilograms per cubic metre, about a twelfth of that of the air at sea level on Earth. The viscosity of a gas, by contrast, depends very little on pressure, and at these temperatures it is of the same order as that of the Earth’s air. For the same size and speed, therefore, the Reynolds number of an aerial in the colony is smaller than that of an equal aerial on Earth by a factor close to ten. Viscous effects count for more, and the data collected in wind tunnels on Earth cannot be carried over without checking this number.

Arcangelo tries to work out the test in the tunnel. For a wind of 20 metres per second, the one-to-ten scale model would require 200 metres per second. Bonifacio stops him: in the planet’s air sound travels at about 250 metres per second, and at speeds so close to that of sound the air is compressed appreciably. A third dimensionless group comes into play, the ratio between the speed of the wind and that of sound, which in the model would be ten times larger than in reality. The similarity would be incomplete, and the result unreliable. The solution adopted in laboratories on Earth is to increase the density of the gas in the tunnel by pressurising it: with a density ten times as large the Reynolds number of the model becomes equal to the real one again without increasing the speed. Bonifacio decides to fill the tunnel with air compressed to half a bar, ten times the outside pressure.

## What the method leaves out {#limiti}

Tecla closes the lesson with a summing up. Dimensional analysis has explained why the clock runs slow, has said how to shorten the pendulum and how to design a test on a model, using only units of measurement and a linear system. It has left three questions open: the value of the unknown functions such as $\Phi$ and $\Psi$, which requires equations of motion or measurements; the choice of the quantities to be included, which belongs to the physics of the problem; and checking that no other group becomes important when the scale is changed, as happened with the speed of sound.

## Check questions {#controllo}

::: esercizio The dimensions of pressure [base]
A pressure is a force divided by a surface. Write its dimension and check that the product of a density, an acceleration and a height has the same dimension.
>>> soluzione
Pressure has dimension $MLT^{-2}/L^2=ML^{-1}T^{-2}$. The product $\rho gh$ has dimension $ML^{-3}\cdot LT^{-2}\cdot L=ML^{-1}T^{-2}$: the two quantities are homogeneous, as the law of hydrostatic pressure requires.
:::

::: esercizio Two pendulums in the colony [base]
Two ideal pendulums swing in the colony with the same small amplitude; their lengths are in the ratio 16 to 9. What is the ratio between their periods?
>>> soluzione
The period is proportional to $\sqrt{\ell/g}$ with the same constant and the same gravity, so the ratio is $\sqrt{16/9}=4/3$. There is no need to know the common constant.
:::

::: esercizio The time of fall [medio]
Let the time $t$ that a stone takes to fall from rest from a height $h$ depend on $h$, on $g$ and on the mass $m$, neglecting the air. Find the dimensionless group and compare the time of fall from 5 metres in the colony and on Earth.
>>> soluzione
With $t^ah^bg^cm^d$ we obtain $d=0$, $b+c=0$, $a-2c=0$, so the group $t\sqrt{g/h}$ and the law $t=K\sqrt{h/g}$. For the same height the ratio of the times is $\sqrt{9.81/8.21}\approx1.09$: in the colony the fall lasts about 9 per cent longer.
:::

::: esercizio A one-to-five scale model [medio]
A one-to-five scale model of an aerial is tested with the same air as outside. What speed is needed to reproduce a wind of 12 metres per second? What ratio is expected between the forces, and which hypothesis has to be checked?
>>> soluzione
To keep the Reynolds number a speed five times as large is needed, 60 metres per second. The ratio between the forces is $5^2\cdot(1/5)^2=1$. We have to check that no other group becomes important: at 60 metres per second the ratio to the speed of sound, about 250 metres per second, is already close to a quarter, and the compressibility of the air might begin to count.
:::
