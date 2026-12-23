---
id: m09
titolo: Where the diffusion limit comes from
sottotitolo: Demonstration of the maximum radius of an aggregate that respires
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: minore:grotta
concetti: diffusion limit; multicellularity; aerobic respiration; oxygen reservoir
fonti: E. M. Purcell, Life at low Reynolds number, American Journal of Physics, 1977; H. C. Berg, Random Walks in Biology, 1993, chapter 2; Book of the galaxy, chapter “Oxygen, endosymbiosis and complex cells”, section “Becoming multicellular”
c-gr: g/9.81
---

The lava cave below the ridge offers smooth walls to write on, and the demonstration that follows was derived there during a survey.

## The problem {#problema}

| Element | Meaning |
|---|---|
| spherical aggregate of radius $R$ | organism devoid of circulation |
| external concentration $C_0$ | oxygen available on the outside |
| consumption $q$ | oxygen consumed per unit of volume and of time |
| coefficient of diffusion $D$ | rapidity with which the oxygen moves |

The third row is a property of the tissue and the fourth of the medium, and the result depends on their ratio together with the concentration available.

The question is for which radius the concentration at the centre falls to zero, because beyond that value the centre stays devoid of oxygen.

## The equation {#equazione}

In stationary conditions the flow that enters a spherical shell equals the consumption of the volume that it encloses.

| Quantity | Expression |
|---|---|
| volume enclosed by the radius $r$ | $\frac43\pi r^3$ |
| consumption of that volume | $\frac43\pi r^3 q$ |
| area of the shell | $4\pi r^2$ |
| flow per unit of area, Fick’s law | $-D\,\mathrm dC/\mathrm dr$ |

The fourth row is Fick’s law: the flow is proportional to the gradient of the concentration, with a sign such that the oxygen runs towards the poor zones.

Equating the total flow to the consumption one obtains

$$4\pi r^2\,D\,\frac{\mathrm dC}{\mathrm dr}=\frac43\pi r^3 q$$

from which

$$\frac{\mathrm dC}{\mathrm dr}=\frac{q\,r}{3D}$$

## The integration {#integrazione}

| Passage | Result |
|---|---|
| integration in $r$ | $C(r)=C(0)+\dfrac{q\,r^2}{6D}$ |
| condition at the boundary, $C(R)=C_0$ | $C_0=C(0)+\dfrac{q R^2}{6D}$ |
| concentration at the centre | $C(0)=C_0-\dfrac{q R^2}{6D}$ |

The third row contains the result: the concentration at the centre decreases with the square of the radius, so doubling the dimensions quadruples the deficit.

Imposing $C(0)=0$ one obtains the maximum radius

$$R_\text{max}=\sqrt{\frac{6\,D\,C_0}{q}}$$

| Dependence | Exponent |
|---|---|
| on the coefficient of diffusion | 1/2 |
| on the external concentration | 1/2 |
| on the consumption | −1/2 |

The second row has a severe consequence: quadrupling the oxygen available doubles the maximum dimension alone, so the increase of atmospheric oxygen produces modest gains of size.

## The other geometries {#geometrie}

| Geometry | Critical dimension | Result |
|---|---|---|
| sphere | radius | $\sqrt{6DC_0/q}$ |
| long cylinder | radius | $\sqrt{4DC_0/q}$ |
| sheet with two exposed faces | half-thickness | $\sqrt{2DC_0/q}$ |

The three coefficients differ by the number of directions from which the oxygen arrives, and the sphere is the most favourable geometry because it receives from all of them.

| Quantity | Numerical value |
|---|---|
| sphere | 1.6 millimetres of radius |
| cylinder | 1.3 millimetres of radius |
| sheet | 0.95 millimetres of half-thickness |

The values are calculated with $D=2.0\times10^{-9}$ square metres per second, $C_0=0.28$ moles per cubic metre and $q=1.24\times10^{-3}$ moles per cubic metre per second.

## The checks {#verifiche}

| Check | Outcome |
|---|---|
| dimensions of the formula | length, as required |
| consumption that tends to zero | radius that diverges |
| concentration that tends to zero | radius that falls to zero |
| numerical value with respect to the real organisms | consistent with the millimetre |

The fourth row is the most instructive check: the organisms devoid of systems of transport do have dimensions of the order of the millimetre, and the larger ones all possess either a thin form or a circulatory system.

| Organism | Dimension | Strategy |
|---|---|---|
| larva of an invertebrate | below the millimetre | diffusion |
| flatworm | thin sheet | diffusion with a suitable form |
| sponge | centimetres | channels traversed by water |
| animal with circulation | metres | active transport |

The second row shows the geometrical solution and the fourth the physiological one, and the formula explains why the two are the only ones available.

## The diffusion time {#tempo}

A second useful quantity is the time that the oxygen takes to travel a distance by diffusion.

| Relation | Expression |
|---|---|
| time of diffusion | $t\approx L^2/(2D)$ |
| dependence on the distance | quadratic |

The second row is the property that makes diffusion unusable over large distances: doubling the distance quadruples the time.

| Distance | Time of diffusion in water |
|---|---|
| 1 micrometre | 0.25 milliseconds |
| 10 micrometres | 25 milliseconds |
| 1 millimetre | 250 seconds |
| 1 centimetre | 7 hours |
| 1 metre | 8 years |

The last row closes the question for the large organisms: no animal could live by entrusting the transport of oxygen to the centre of the body to eight years.

| Mechanism | Time for one metre |
|---|---|
| diffusion | 8 years |
| blood circulation | a few tens of seconds |

The ratio between the two rows exceeds six orders of magnitude, and it explains why every organism beyond the millimetre has developed a system of transport or a form that avoids the problem.

## What the demonstration assumes {#assume}

| Assumption | Verifiability |
|---|---|
| steady state | valid if the consumption is constant over time |
| consumption uniform in the volume | approximate, the tissues differ |
| coefficient of diffusion uniform | approximate, the membranes slow it down |
| spherical symmetry | geometrical, rarely exact |
| external concentration constant | valid if the medium is well mixed |

The third row is the assumption furthest from the truth in a real organism: the cell membranes have coefficients of diffusion lower than that of water, so the effective maximum radius is smaller than the one calculated.

| Correction | Effect on $R_\text{max}$ |
|---|---|
| coefficient reduced by a factor of two | divided by 1.41 |
| consumption doubled in the active tissues | divided by 1.41 |
| both of them together | divided by 2 |

The last row is the order of magnitude of the overall correction, and it brings the practical limit below the millimetre for the most active tissues, in agreement with the dimensions observed.

## A use of the result in the reactors {#uso}

| Quantity of the reactor | Value |
|---|---|
| diameter of the cell aggregates tolerated | below 0.2 millimetres |
| consumption of oxygen of the cells in the dark | 3.1×10⁻⁴ moles per cubic metre per second |
| corresponding maximum radius | 3.3 millimetres |
| margin with respect to the aggregates observed | factor of thirty |

The fourth row explains why the aggregation leaves the production unaltered. The aggregates stay far below the diffusion limit, so no internal cell suffers a shortage of oxygen.

| Real problem of the aggregates | Content |
|---|---|
| reciprocal shading | it reduces the light instead of the oxygen |
| sedimentation | it takes cells away from the illuminated zone |
| clogging of the filters | more frequent maintenance |

The first row is the effective constraint, and the register records that the diffusion limit, decisive for the multicellular organisms, stays here a wide and unused margin.

## Questions {#esercizi}

::: esercizio The square of the radius [base]
Why does the deficit of oxygen at the centre grow with the square of the radius?
>>> soluzione
Because the consumption grows with the volume, that is, with the cube of the radius, while the supply grows with the area, that is, with the square: the ratio between the two grows linearly, and the integration of the profile gives a quadratic dependence of the deficit.
:::

::: esercizio Doubling the oxygen [medio]
By how much does the maximum dimension increase if the oxygen available quadruples?
>>> soluzione
By a factor of two alone, because the maximum radius depends on the square root of the external concentration: quadrupling $C_0$ multiplies $R_\text{max}$ by two.
:::

::: esercizio The three geometries [avanzato]
Why does the sheet have the smallest coefficient and the sphere the largest?
>>> soluzione
Because the coefficient counts the directions from which the oxygen can reach the innermost point. In a sphere the supply comes from the whole surrounding surface, in a cylinder from a ring, in a sheet from two opposite faces alone. For an equal consumption and distance, more directions mean more flow, so a greater critical dimension.
:::
