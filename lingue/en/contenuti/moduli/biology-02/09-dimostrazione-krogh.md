---
id: m09
titolo: Krogh's critical radius
sottotitolo: From Fick’s law to the maximum size of a tissue
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:camini
concetti: diffusion; Fick's law; Krogh's critical radius; size limit; surface-to-volume ratio
fonti: A. Krogh, The Number and Distribution of Capillaries in Muscles, Journal of Physiology 52 (1919) 409-415; H. C. Berg, Random Walks in Biology, Princeton University Press, 1993, chapters 1 and 2; S. Vogel, Life in Moving Fluids, 2nd edition, Princeton University Press, 1994, chapter 5; B. Alberts et al., Molecular Biology of the Cell, 7th edition, Norton, 2022, chapters 1 and 11; Book of the galaxy, chapter “Cells, scale and surface”, section “The maximum size of an organism without circulation”
---

## The problem {#problema}

Consider a sphere of radius $R$, immersed in a medium with concentration $c_0$ of a substance, which consumes it at a constant rate $M$ per unit of volume.

We look for the concentration at the centre in the steady state, and the radius beyond which the concentration at the centre becomes zero.

## The equation {#equazione}

In the steady state, in every spherical shell the incoming flow equals the sum of the outgoing flow and of the consumption in the shell.

The balance on a shell of radius $r$ and thickness $\mathrm{d}r$ gives

$$\frac{1}{r^2}\frac{\mathrm{d}}{\mathrm{d}r}\left(r^2 D \frac{\mathrm{d}c}{\mathrm{d}r}\right) = M ,$$

which is the diffusion equation with consumption in spherical coordinates.

## The integration {#integrazione}

Multiplying by $r^2/D$ and integrating a first time:

$$r^2 \frac{\mathrm{d}c}{\mathrm{d}r} = \frac{M r^3}{3D} + A .$$

The constant $A$ is zero, because at the centre the gradient has to be finite, so

$$\frac{\mathrm{d}c}{\mathrm{d}r} = \frac{M r}{3D} .$$

Integrating a second time:

$$c(r) = \frac{M r^2}{6D} + B .$$

The condition at the edge, $c(R) = c_0$, gives $B = c_0 - MR^2/(6D)$, so

$$c(r) = c_0 - \frac{M}{6D}\left(R^2 - r^2\right) .$$

## The critical radius {#critico}

At the centre, $r = 0$, the concentration is

$$c(0) = c_0 - \frac{M R^2}{6D} .$$

The sphere stays supplied everywhere as long as $c(0) \ge 0$, that is, as long as

$$R \le R_c = \sqrt{\frac{6 D c_0}{M}} .$$

The critical radius grows with the square root of the diffusion coefficient and of the external concentration, and decreases with the square root of the consumption.

The dependence on the square root has an important practical consequence: doubling the external concentration increases the critical radius by just forty-one per cent.

## The values {#valori}

The table gives the critical radius for a few situations, with $D = 2.1\times10^{-9}$ square metres per second and $c_0 = 0.20$ moles per cubic metre, that is, the oxygen dissolved in water in equilibrium with terrestrial air.

| Situation | $M$ (mol/(m³·s)) | $R_c$ |
|---|---|---|
| tissue at rest | 0.010 | 0.50 mm |
| active tissue | 0.10 | 0.16 mm |
| muscle in exercise | 1.0 | 50 μm |
| *Chlorella* cell | 0.59 | 65 μm |
| microbial sediment | 1.0×10⁻³ | 1.6 mm |

The last row explains a characteristic of terrestrial sediments: oxygen penetrates for a few millimetres, and below that depth life uses other oxidants. The chapter on metabolisms returns to it.

## The use Krogh made of it {#krogh}

August Krogh applied the calculation to the capillaries of muscle in 1919, in a work that came a year before his Nobel Prize.

The geometry of muscle is cylindrical instead of spherical: every capillary supplies a cylinder of tissue around itself, and the question is what radius that cylinder can have.

The analogous sum in cylindrical coordinates gives

$$c(r) = c_0 + \frac{M}{4D}\left(r^2 - r_c^2\right) - \frac{M R^2}{2D}\ln\frac{r}{r_c} ,$$

with $r_c$ the radius of the capillary and $R$ that of the cylinder of tissue: more complicated and with the same structure.

Krogh obtained from it the density of capillaries needed, and compared it with the one measured in the muscles of different animals. The agreement was good, and the result established that the structure of the tissue is determined by the transport of oxygen.

## The check on the reactors {#verifica}

Teodora’s department uses the relation to set the density of the cultures.

A dense culture consumes oxygen in proportion to the concentration of cells, so $M$ grows with the density. The critical radius, which here is the distance from the surface supplied with gas, falls with the square root.

| Density (g/L) | $M$ (mol/(m³·s)) | Critical distance |
|---|---|---|
| 0.5 | 0.0074 | 0.58 mm |
| 1.0 | 0.015 | 0.41 mm |
| 2.0 | 0.030 | 0.29 mm |
| 4.0 | 0.059 | 0.21 mm |

The values explain why the reactors have a distributed gas supply instead of a single inlet: at four grams per litre, a zone more than 0.2 millimetres from a bubble stays without oxygen.

In practice mixing reduces the problem, because it brings the liquid close to the bubbles, and the calculation gives the limit in the absence of mixing.

## The case of the slab and that of the cylinder {#geometrie}

The three elementary geometries give similar formulas with different coefficients, and it is worth having them together.

| Geometry | Concentration at the centre | Critical dimension |
|---|---|---|
| slab, thickness $2L$, supplied from two sides | $c_0 - ML^2/(2D)$ | $L_c = \sqrt{2Dc_0/M}$ |
| cylinder, radius $R$ | $c_0 - MR^2/(4D)$ | $R_c = \sqrt{4Dc_0/M}$ |
| sphere, radius $R$ | $c_0 - MR^2/(6D)$ | $R_c = \sqrt{6Dc_0/M}$ |

The coefficients 2, 4 and 6 are twice the number of dimensions along which the supply arrives.

The consequence is that, for the same consumption, a sphere can be larger than a cylinder, which in its turn can be larger than a slab: the sphere receives from all directions.

The ratio between the critical dimensions is $\sqrt{6}:\sqrt{4}:\sqrt{2}$, that is, 1.73 : 1.41 : 1, so the sphere gains seventy-three per cent over the slab.

The gain is modest compared with the one that would be obtained by reducing the consumption, and this explains why cells have very varied shapes: shape counts for little, size counts for a very great deal.

## A check of the result {#controllo}

It is worth verifying the formula with a dimensional argument, which is the quickest check.

The quantities involved are $D$, in square metres per second, $c_0$, in moles per cubic metre, and $M$, in moles per cubic metre per second.

The only combination with the dimensions of a length is $\sqrt{Dc_0/M}$: the moles per cubic metre cancel, there remain square metres, whose square root is a metre.

The check confirms the structure of the formula and leaves the numerical coefficient undetermined, which depends on the geometry and requires the integration.

The exercise is general: a dimensional analysis gives the form of a relation and never its coefficient, and this is the reason why derivations are needed.

## Questions {#esercizi}

::: esercizio The constant that becomes zero [avanzato]
Why is the constant $A$ of the first integration zero?
>>> soluzione
Because the concentration gradient at the centre has to be finite. With $A$ different from zero the term $A/r^2$ would diverge for $r \to 0$.
:::

::: esercizio The dependence on the square root [medio]
By how much does the critical radius increase when the external concentration is doubled?
>>> soluzione
By forty-one per cent, because $R_c$ is proportional to the square root of $c_0$ and $\sqrt{2} = 1.41$.
:::

::: esercizio The sediment [medio]
Why does oxygen penetrate for just a few millimetres into a microbial sediment?
>>> soluzione
Because with a consumption of $10^{-3}$ moles per cubic metre per second the critical radius is 1.6 millimetres. Below that depth the oxygen is used up and life uses other oxidants.
:::

::: esercizio The distributed gas supply [avanzato]
Why does a reactor at four grams per litre require many gas inlets?
>>> soluzione
Because at that density the consumption is 0.059 moles per cubic metre per second and the critical distance falls to 0.21 millimetres. Without mixing, every point further than that from a bubble would stay without oxygen.
:::
