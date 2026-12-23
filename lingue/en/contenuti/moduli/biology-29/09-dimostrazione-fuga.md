---
id: m09
titolo: The escape velocity
sottotitolo: From the conservation of the energy to a formula that depends on the radius
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: escape velocity; orbital velocity
fonti: notebook of the springs of {{colonia}}, notes of mechanics; A. M. Shaw, Astrochemistry, chapter 10; Book of the galaxy, chapter “Enceladus and its plumes”, section The escape velocity
c-albp: 100*albedo
c-gr: g/9.81
---

The natural arch above the second spring offers shade in the central hours, and the sessions of mechanics are held there.

## The statement {#enunciato}

| Element | Content |
|---|---|
| hypothesis | spherical body of a mass $M$ and a radius $R$, with no atmosphere, rotation neglected |
| thesis | the minimum velocity for not falling back is worth $v_f=\sqrt{2GM/R}$ |
| instrument | conservation of the mechanical energy |
| consequence | at a fixed density the escape velocity is proportional to the radius |

The last row is the result that explains why the small bodies retain with difficulty what they expel.

## The steps {#passi}

| Step | Content |
|---|---|
| 1 | the gravitational potential energy at a distance $r$ is worth $-GMm/r$ |
| 2 | at infinity the potential energy is null |
| 3 | in order to arrive at infinity with a null velocity a null total energy is needed |
| 4 | therefore $\tfrac12 mv_f^2-GMm/R=0$ |
| 5 | from which $v_f=\sqrt{2GM/R}$ |

The third step is the condition that defines the escape, and the register of the springs notes that a velocity only slightly greater leads to infinity with a residual velocity.

Substituting the mass of a homogeneous sphere, $M=\tfrac43\pi R^3\rho$, one obtains

$$v_f=R\sqrt{\frac{8\pi G\rho}{3}}$$

which at a fixed density grows in proportion to the radius.

| Body | Radius | Density | Escape velocity |
|---|---|---|---|
| Enceladus | 252.1 kilometres | 1,610 kilograms per cubic metre | 239 metres per second |
| Europa | 1,560.8 | 3,010 | about 2.0 kilometres per second |
| Moon | 1,737.4 | 3,344 | 2.4 |
| Titan | 2,574.7 | 1,880 | 2.6 |
| {{pianeta}} | {{R|0}} | 5,520 | {{vesc|2}} |

The first and the fourth row have similar densities and radii different by ten times, and the escape velocities indeed stand in the same ratio.

## The orbital velocity {#orbitale}

| Quantity | Expression | Relation with the escape |
|---|---|---|
| grazing orbital velocity | $\sqrt{GM/R}$ | smaller by a factor of $\sqrt2$ |
| escape velocity | $\sqrt{2GM/R}$ | reference |

The first row is derived by equating the gravitational force with the centripetal force, and the ratio between the two velocities does not depend on the body.

| Body | Grazing orbital velocity | Escape velocity |
|---|---|---|
| Enceladus | 169 metres per second | 239 |
| Europa | 1.41 kilometres per second | 2.0 |
| {{pianeta}} | 6.22 | {{vesc|2}} |

The ratio is worth 1.414 in all three rows, and the register of the springs uses it as a rapid control of the calculations.

## The application to the plumes {#pennacchi}

| Component | Velocity | Destiny |
|---|---|---|
| molecules of vapour | a few hundred metres per second | in part they escape |
| small grains | close to that of the gas | in part they escape |
| large grains | far smaller | they fall back |

The second row depends on the dragging by the gas, and the chapter on the errors explains its mechanism.

| Quantity | Value |
|---|---|
| mean velocity of the molecules of water at 273 kelvins | about 567 metres per second |
| escape velocity of Enceladus | 239 |
| ratio | 2.37 |
| consequence | an appreciable fraction of the vapour escapes |

The last row explains why Enceladus cannot retain a stable atmosphere, and the vapour that escapes feeds the cloud along the orbit instead of accumulating above the surface.

## Where the demonstration halts {#limiti}

| Hypothesis | Validity |
|---|---|
| spherical body | good for Enceladus |
| absence of atmosphere | good |
| negligible rotation | good, the rotation is extremely slow |
| no other mass | approximate, Saturn is near |

The last row is the greater limitation, because the gravity of Saturn reduces the velocity necessary in order to move definitively away from the moon.

| Quantity | Value |
|---|---|
| radius of the Hill sphere of Enceladus | about 950 kilometres |
| ratio with the radius of the moon | 3.8 |
| consequence | it suffices to exceed the gravity of Enceladus within that distance |
| effect on the velocity required | it reduces it by a few per cent |

The last row is a small correction, and the register of the springs notes that for the orders of magnitude the simple formula suffices.

## The extension to a body in orbit {#orbita}

The demonstration supplies the velocity necessary in order to escape the gravity of an isolated body, while Enceladus orbits around Saturn at two hundred and thirty-eight thousand kilometres from the centre of the planet, inside a gravitational field far more intense than its own. A particle that leaves the surface with a little more than two hundred and forty metres per second escapes the satellite, and stays bound to Saturn, on an orbit of its own that takes it to cross that of Enceladus. This explains the shape of the E ring, which is a tenuous structure extending for hundreds of thousands of kilometres with the maximum density at the level of the orbit of the satellite.

The boundary within which the gravity of the satellite prevails is called the Hill radius and is worth approximately

$$r_H=a\sqrt[3]{\frac{m}{3M_S}}$$

where $a$ is the radius of the orbit, $m$ the mass of the satellite and $M_S$ that of Saturn. For Enceladus the calculation gives about nine hundred and fifty kilometres, that is, fewer than four radii of the satellite: beyond that distance the particle belongs to the system of Saturn. The escape velocity calculated from the surface stays valid as a threshold, and what happens afterwards depends on the field of the planet instead of on that of the moon.

A second effect concerns the long-term destiny of the grains. Those of micrometric dimension are affected by the pressure of the solar radiation and of the magnetospheric plasma, which modify their orbits over times of decades or centuries, and a part ends up falling back onto the satellite or onto other moons, while another disperses itself. The continuous supply of the E ring therefore requires a continuous activity, and the very existence of the ring, observed since 1966, constitutes an independent argument in favour of an activity prolonged over time.

In the springs of {{colonia}} the comparison is made with different numbers. The escape velocity of the planet is worth {{vesc|2}} kilometres per second, more than thirty-seven times that of Enceladus, and no process of the surface approaches that value: the vapour of the springs rises a few metres, cools, condenses and falls back within a few tens of metres of the mouth. The difference of regime is seen in the deposits as well, because here all the material expelled stays to form travertine while on Enceladus a considerable part abandons the surface for ever.

## Questions {#esercizi}

::: esercizio The escape velocity of Enceladus [base]
Calculate the escape velocity of Enceladus from the mass and the radius.
>>> soluzione
$v_f=\sqrt{2\cdot6.674\times10^{-11}\cdot1.08\times10^{20}/252100}=239$ metres per second.
:::

::: esercizio The form with the density [medio]
Verify the escape velocity of Enceladus with the formula that uses the density.
>>> soluzione
$v_f=R\sqrt{8\pi G\rho/3}=252100\cdot\sqrt{8\pi\cdot6.674\times10^{-11}\cdot1610/3}=239$ metres per second, in agreement with the calculation from the mass.
:::

::: esercizio Why the small bodies lose [avanzato]
Why does a smaller body at a fixed density retain less of what it expels?
>>> soluzione
Because the escape velocity is proportional to the radius, while the velocity of the molecules of a gas depends only on the temperature and on the molecular mass. At 273 kelvins the molecules of water have a mean velocity of about 567 metres per second, whatever the body that emits them: on Enceladus, where the escape velocity is worth 239 metres per second, an appreciable fraction exceeds it; on Titan, ten times larger and of a similar density, the escape velocity is 2.6 kilometres per second and almost no molecule of water reaches it. The same physical process therefore produces opposite outcomes, and the threshold depends on the radius of the body instead of on the local conditions of the emission.
:::

## Sources {#fonti}

Notebook of the springs of {{colonia}}, notes of mechanics of the fourth season. A. M. Shaw, Astrochemistry, chapter 10. Book of the galaxy, chapter “Enceladus and its plumes”, section The escape velocity.
