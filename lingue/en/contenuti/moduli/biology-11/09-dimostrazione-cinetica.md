---
id: m09
titolo: The level of a messenger, derived
sottotitolo: From constant production to the response time
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: messenger RNA; transcription; response time; gene regulation
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.1; U. Alon, An Introduction to Systems Biology, 2nd ed., ch. 2; Book of the galaxy, chapter “DNA, genetic code and expression”, section “How much messenger RNA?”
c-gr: g/9.81
---

The deposit of gypsum crystals exposed by a serac is the place where Aditi Venkataraman works through the demonstration, because those crystals grow until the supply of solute balances the dissolution, that is, with the same balance as the equation that follows.

## The two hypotheses {#ipotesi}

**First assumption.** The production of messenger proceeds at a constant rate $\alpha$, because it depends on the number of polymerases available and is independent of the quantity of messenger already present.

**Second assumption.** Degradation is proportional to the quantity present, with constant $\delta$, because every molecule has the same probability of being degraded per unit of time.

The two assumptions give the balance

$$\frac{\mathrm dm}{\mathrm dt} = \alpha - \delta m$$

## The solution {#soluzione}

The equation is solved by separating the variables:

$$\frac{\mathrm dm}{\alpha - \delta m} = \mathrm dt$$

Integrating both sides, with $m=0$ at $t=0$:

$$-\frac{1}{\delta}\ln\frac{\alpha - \delta m}{\alpha} = t$$

Hence, isolating the logarithm and then $m$:

$$\alpha - \delta m = \alpha\,\mathrm e^{-\delta t}$$

::: legge Level of a messenger over time
$$m(t) = \frac{\alpha}{\delta}\left(1 - \mathrm e^{-\delta t}\right)$$
The level grows from zero towards the steady-state value $\alpha/\delta$, with a time constant equal to $1/\delta$.
:::

## The three consequences {#conseguenze}

**First consequence: the steady-state level.** At long times the exponential vanishes and there remains

$$m_\infty = \frac{\alpha}{\delta}$$

that is, the ratio between production and degradation. Doubling the production doubles the level, and halving the degradation doubles it as well.

**Second consequence: the response time.** The time needed to reach half of the steady-state level is obtained by setting $m = m_\infty/2$:

$$1 - \mathrm e^{-\delta t} = \frac{1}{2} \quad \Longrightarrow \quad t_{1/2} = \frac{\ln 2}{\delta}$$

The result contains only $\delta$, so the response time depends on the degradation and remains independent of the production.

**Third consequence: switching off.** If the production is interrupted, the level decays according to

$$m(t) = m_\infty\,\mathrm e^{-\delta t}$$

with the same characteristic time as the switching on: a gene switches off as quickly as it switches on.

| Quantity | Expression | Depends on |
|---|---|---|
| steady-state level | α/δ | both |
| rise time to one half | ln2/δ | δ only |
| fall time to one half | ln2/δ | δ only |
| initial slope | α | α only |

The fourth row completes the picture: the speed at which the level begins to rise depends only on the production, while the overall response time depends only on the degradation.

## Why the result counts {#conta}

The independence of the response time from the production sets a design constraint for cells.

| Need | Consequence for the messenger |
|---|---|
| rapid response to a signal | short life, so large δ |
| high level with a short life | high production, so large α |
| saving of energy | low production, so long life |
| high level and rapid response | costly, both large |

The last row describes a real compromise: a gene that must be expressed a great deal and respond quickly requires both an intense production and a rapid degradation, that is, continuously synthesising and destroying the same molecule.

| Type of gene | α | Half-life | Level |
|---|---|---|---|
| regulatory, rapid response | 2 per minute | 2 min | 5.8 copies |
| structural, high level | 0.5 per minute | 300 min | 216 copies |
| emergency, both | 20 per minute | 2 min | 58 copies |

The third row costs forty times the second in transcripts produced, for a level almost four times lower.

Venkataraman closes the demonstration by observing that the same balance describes the gypsum crystal beside which the class is sitting, with the supply of solute in place of transcription and dissolution in place of degradation, and that the form of the solution is identical because the two assumptions are identical.

## From the messenger to the protein {#proteina}

The model is extended to two steps by adding translation, which produces protein at a rate proportional to the quantity of messenger.

$$\frac{\mathrm dp}{\mathrm dt} = \beta m(t) - \delta_p\, p$$

The steady-state level of the protein is

$$p_\infty = \frac{\beta\,\alpha}{\delta_m\,\delta_p}$$

that is, the product of the two gains divided by the two degradation constants.

| Quantity | Typical value in bacteria |
|---|---|
| production of messenger α | 10 per minute |
| degradation of the messenger δm | 0.231 per minute |
| proteins per messenger per minute β | 20 |
| degradation of the protein δp | 0.0231 per minute |
| steady-state level of the messenger | 43 copies |
| steady-state level of the protein | 3.7×10⁴ copies |

The last row shows the amplification of the second step: forty-three messengers sustain thirty-seven thousand proteins, because each messenger is translated many times before it is degraded.

| Time from switching on | Fraction of the final protein level |
|---|---|
| 5 min | 4.5% |
| 10 min | 12.9% |
| 20 min | 30.1% |
| 30 min | 44.5% |
| 40 min | 55.9% |
| 60 min | 72.2% |

The time needed to reach half of the final level is thirty-five minutes, that is, slightly more than the half-life of the protein.

::: legge Response of a two-step cascade
The response time of a cascade is dominated by the slowest step, and the curve starts with zero slope instead of a finite one.
:::

The start with zero slope tells a cascade from a single step, and the laboratory uses it as a criterion: a protein curve that starts at once indicates that the protein was already present before the signal.

In growing cells the degradation of stable proteins is dominated by the dilution due to division, so the constant is the logarithm of two divided by the generation time, and this ties the response time to the growth rate.

## Questions {#esercizi}

::: esercizio The steady-state level [base]
With α = 6 transcripts per minute and a half-life of 4 minutes, what is the steady-state level?
>>> soluzione
$\delta = \ln 2/4 = 0.173$ per minute, so $m_\infty = 6/0.173 = 34.6$ copies.
:::

::: esercizio Doubling the production [medio]
What changes in the response time if the production doubles?
>>> soluzione
Nothing. The steady-state level doubles, while the time needed to reach half of it depends only on the degradation constant and remains unchanged.
:::

::: esercizio The cost of speed [avanzato]
Why is a gene with high expression and rapid response costly?
>>> soluzione
Because the steady-state level is the ratio between production and degradation, so a high level with rapid degradation requires a proportionally high production. In the steady state the cell continuously produces and destroys, and the number of transcripts produced per unit of time is the level multiplied by the degradation constant.
:::
