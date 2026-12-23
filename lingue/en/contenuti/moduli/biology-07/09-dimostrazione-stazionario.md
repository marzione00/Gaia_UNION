---
id: m09
titolo: The steady value, derived in full
sottotitolo: From the rate law to the solution, with evaporation and renewal
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: steady value; first-order decomposition; half-life; environments that concentrate
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th ed., ch. 17; Book of the galaxy, chapter “Miller-Urey and prebiotic synthesis”, section “Producing is half the work: accumulation and decomposition”
c-gr: g/9.81
---

The deposit of sulfate crystals north of {{colonia}} is the place where Ottavia Ranieri works through the demonstration, because the concentric crusts of the fossil pools show to the naked eye the result of the process that the mathematics describes.

## The problem {#problema}

A molecule is produced at a constant rate $P$ and decomposes at a rate proportional to its own concentration.

The balance is written

$$\frac{dc}{dt} = P - kc ,$$

with $c$ in moles per litre, $P$ in moles per litre and per unit of time, $k$ in inverse units of time.

The initial condition is $c(0) = 0$, that is, no molecule present at the start.

## The solution {#soluzione}

The equation is linear and of the first order, and it is solved by separating the variables.

$$\frac{dc}{P - kc} = dt$$

Integrating the left-hand side between zero and $c$ and the right-hand side between zero and $t$:

$$-\frac{1}{k} \ln\frac{P - kc}{P} = t$$

$$\frac{P - kc}{P} = e^{-kt}$$

$$c(t) = \frac{P}{k}\left(1 - e^{-kt}\right) .$$

The limit for long times gives the steady-state value:

$$c_\infty = \frac{P}{k} .$$

The same result is obtained faster by setting the derivative equal to zero in the starting equation, and the complete passage is needed because it also supplies the time necessary to get there.

## The form with the half-life {#dimezzamento}

Since $k = \ln 2 / t_{1/2}$, the steady-state value can be rewritten

$$c_\infty = \frac{P \, t_{1/2}}{\ln 2} = 1.443 \, P \, t_{1/2} .$$

The form is useful because experimental data give half-lives instead of constants.

| Product | t₁⸝₂ at 0 °C | P (µmol/(L·year)) | c∞ (µmol/L) |
|---|---|---|---|
| glycine | 10⁶ years | 0.8 | 1.2×10⁶ |
| adenine | 10⁴ years | 0.02 | 2.9×10² |
| ribose | 44 years | 0.5 | 32 |
| hydrogen cyanide | 2 years | 40 | 115 |

The table shows the point that the demonstration is meant to establish: the steady-state value depends on the product of production and stability, so a molecule produced in abundance and fragile can accumulate less than one produced in small amounts and stable.

The comparison between the second and the fourth row makes this evident: hydrogen cyanide is produced two thousand times more than adenine and reaches a steady-state concentration less than half as high, because its half-life is five thousand times shorter.

## Adding the renewal {#ricambio}

A real environment also loses molecules by renewal of the water, at a rate proportional to the concentration and with constant $q$.

The balance becomes

$$\frac{dc}{dt} = P - (k + q)c ,$$

identical to the previous one with $k$ replaced by $k+q$, so

$$c_\infty = \frac{P}{k + q} .$$

The form says which of the two processes dominates: the one with the larger constant.

| Situation | k (years⁻¹) | q (years⁻¹) | Which dominates |
|---|---|---|---|
| closed pool, stable molecule | 10⁻⁶ | 0 | the decomposition |
| pool with a spring, stable molecule | 10⁻⁶ | 0.5 | the renewal |
| pool with a spring, fragile molecule | 2 | 0.5 | the decomposition |
| lake with an outlet, fragile molecule | 2 | 5 | the renewal |

The second row describes the most common situation in fed pools, and explains why prebiotic chemistry prefers closed environments.

## Adding the evaporation {#evaporazione}

Evaporation reduces the volume instead of removing solute, so it acts in a different way from the two previous terms.

If the volume shrinks at the relative rate $e$, that is, $V(t) = V_0 e^{-et}$, the number of moles $n$ follows

$$\frac{dn}{dt} = P V - k n ,$$

and dividing by the volume one obtains, for the concentration,

$$\frac{dc}{dt} = P - kc + ec .$$

The evaporation term has the opposite sign to the decomposition term, so

$$c_\infty = \frac{P}{k - e} ,$$

valid as long as $e < k$.

When evaporation is faster than decomposition the concentration grows without limit, until the solution reaches saturation and the solute precipitates.

This is exactly what the sulfate crusts of the deposit show: evaporation has won, and the result is a solid deposit.

| e / k | Behaviour |
|---|---|
| much smaller than 1 | steady-state value almost equal to P/k |
| 0.5 | steady-state value doubled |
| 0.9 | steady-state value ten times higher |
| greater than 1 | growth up to saturation |

## The second-order loss {#secondo}

The last case concerns the molecules that are lost by reacting with one another, such as the sugars that polymerise into tar.

The balance becomes

$$\frac{dc}{dt} = P - k_2 c^2 ,$$

and the steady-state value is obtained by setting the derivative to zero:

$$c_\infty = \sqrt{\frac{P}{k_2}} .$$

The dependence on the square root has an important practical consequence: doubling the production raises the steady-state concentration by only forty-one per cent, instead of doubling it.

| Factor on the production | First order | Second order |
|---|---|---|
| 2 | 2.00 | 1.41 |
| 10 | 10.0 | 3.16 |
| 100 | 100 | 10.0 |

The right-hand column explains why evaporation favours the molecules fragile to hydrolysis and penalises those that react with one another: concentrating by a factor of forty multiplies the concentration of a first-order molecule by forty and that of a second-order one by six.

The register of the pools considers this asymmetry the most useful theoretical result of the whole programme, because it predicts which molecules a concentrating environment must contain and which it must lack.

## Questions {#esercizi}

::: esercizio The steady-state value with renewal [base]
A molecule with $k = 0.02$ years⁻¹ in a pool with $q = 0.08$ years⁻¹, produced at 5 µmol/(L·year). What concentration does it reach?
>>> soluzione
$c_\infty = 5/(0.02+0.08) = 50$ micromoles per litre.
:::

::: esercizio The evaporation that wins [medio]
What happens when the relative rate of evaporation exceeds the decomposition constant?
>>> soluzione
The concentration grows without reaching a steady-state value, until the solution arrives at saturation and the solute precipitates. The mineral crusts of the fossil pools are the result of this condition.
:::

::: esercizio First order against second order [avanzato]
In a pool the volume shrinks by a factor of 40 in the dry season. Compare the effect on the concentration of a molecule that is lost by hydrolysis and of one that polymerises, and discuss what follows from it about the composition of the residue.
>>> soluzione
For the first-order molecule the concentration grows in proportion to the concentration factor, that is, forty times, because the balance stays linear. For the second-order one the production per unit of volume grows forty times and the steady-state concentration grows as the square root, that is, 6.3 times.
:::
