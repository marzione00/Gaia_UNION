---
id: m09
titolo: The radiometer equation
sottotitolo: Where the root of the product of band and time comes from
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: radiometer equation; system temperature; signal-to-noise ratio; narrowband signal
fonti: register of the observatory of {{colonia}}, notebook of calculation; Book of the galaxy, chapter “Technosignatures, SETI and the Drake equation”, section The search for radio signals
c-gr: g/9.81
---

The natural arch to the north of the observatory houses the calculation room, and the session on the derivation is held there.

## The statement {#enunciato}

The minimum flux density detectable by a radio telescope is worth

$$\sigma=\frac{2kT_{\text{sys}}}{A_{\text{eff}}\sqrt{\Delta\nu\,\tau}}$$

where the product of width of band and time of integration appears under a root. The derivation explains where that root comes from, and why it is the most important result of the whole relation.

## The first step: the power of noise {#potenza}

A receiver at a temperature of system $T_{\text{sys}}$ that observes over a band $\Delta\nu$ gathers a power of noise equal to $kT_{\text{sys}}\Delta\nu$, a result known as the formula of Nyquist. The power of noise therefore grows in proportion to the band, and this would suggest observing over extremely narrow bands.

| Band | Power of noise with a temperature of system of 25 kelvin |
|---|---|
| 1 hertz | 3.45 times ten to the minus twenty-second watts |
| 1 kilohertz | 3.45 times ten to the minus nineteenth |
| 1 megahertz | 3.45 times ten to the minus sixteenth |
| 300 megahertz | 1.04 times ten to the minus thirteenth |

The four rows show the direct proportionality, and the hasty conclusion would consist in reducing the band as much as possible.

## The second step: the fluctuation {#fluttuazione}

The power of noise measured fluctuates around its own mean value, and the detection of a signal depends on the fluctuation instead of on the mean value, because the mean value can be subtracted. The quantity that counts is therefore the standard deviation of the power measured.

A signal of noise with a band $\Delta\nu$, observed for a time $\tau$, contains a number of independent samples equal to $N=\Delta\nu\,\tau$, a result that descends from the theorem of sampling: a band of width $\Delta\nu$ requires $2\Delta\nu$ samples a second and each pair supplies an independent piece of information about the power. The mean of $N$ independent measurements has a standard deviation equal to that of the single measurements divided by the root of $N$, and therefore

$$\frac{\Delta P}{P}=\frac{1}{\sqrt{\Delta\nu\,\tau}}.$$

| Band and time | Independent samples | Relative fluctuation |
|---|---|---|
| 1 hertz, 1 second | 1 | 100 per cent |
| 1 hertz, 300 seconds | 300 | 5.8 |
| 1 hertz, 3,600 seconds | 3,600 | 1.7 |
| 1 megahertz, 1 second | a million | 0.1 |

The last row shows the effect of the wide band on the stability of the measurement, and together with the preceding table clarifies the compromise.

## The third step: the combination {#combinazione}

The power of noise is worth $kT_{\text{sys}}\Delta\nu$ and its fluctuation is worth that power divided by the root of the product of band and time:

$$\Delta P=\frac{kT_{\text{sys}}\Delta\nu}{\sqrt{\Delta\nu\,\tau}}.$$

The flux that produces a power equal to $\Delta P$ on the antenna is obtained by dividing by the effective area and by the band, with a factor of two that takes account of the single polarisation received:

$$\sigma=\frac{2\Delta P}{A_{\text{eff}}\Delta\nu}=\frac{2kT_{\text{sys}}}{A_{\text{eff}}\sqrt{\Delta\nu\,\tau}}$$

which is the statement. The band therefore appears twice with opposite effects, in the numerator in the power of noise and in the denominator in the conversion into flux, and a single power of it remains under the root.

## What the relation implies {#implica}

| Choice | Effect on the sensitivity in flux density | Effect on the detectability of a narrow signal |
|---|---|---|
| wider band | it improves with the root | it worsens, the signal is diluted |
| longer time | it improves with the root | it improves |
| greater area | it improves in proportion | it improves |
| lower temperature | it improves in proportion | it improves |

The first row contains the apparent paradox that the session faces last: the minimum flux density improves by widening the band, and the detectability of a signal in a narrow band worsens.

The explanation lies in the distinction between flux density and flux. A signal in a narrow band carries all its own power inside a few hertz, so its flux density stays high and its overall flux stays fixed; by observing it with a band of one megahertz the noise of a million hertz is summed to the signal of one alone, and the signal-to-noise ratio worsens. The correct choice consists in adapting the band of the channel to the width of the signal sought, and since the latter is unknown the searches analyse the same data with channels of different widths.

| Width of the channel | Signal-to-noise ratio for a signal of 1 hertz |
|---|---|
| 1 hertz | optimal |
| 10 | it worsens by 3.2 times |
| 100 | it worsens by 10 times |
| 1,000 | it worsens by 32 times |

The four rows show the dependence on the root of the ratio between the widths, and justify the cost of calculation of the channels of one hertz.

## The experimental verification of the relation {#verifica}

The notebook reports the trial with which the observatory verifies the equation at the beginning of every season, because a relation that has been derived is to be compared with the real instrument. The trial consists in measuring the fluctuation of the power on a region of sky devoid of sources, as the time of integration varies, and comparing it with the prediction.

| Time of integration | Fluctuation foreseen | Fluctuation measured |
|---|---|---|
| 1 second | 143 jansky | 146 |
| 10 | 45.2 | 46.8 |
| 100 | 14.3 | 15.1 |
| 300 | 8.3 | 9.4 |
| 1,000 | 4.5 | 6.8 |
| 3,000 | 2.6 | 6.1 |

The last two rows show the departure that the trial looks for, because beyond a certain time the fluctuation stops falling like the root.

The departure has a name and a cause. The slow drifts of the gain of the amplifier and of the temperature of the structures introduce a variation of the signal measured that is systematic in nature, which averaging for longer leaves unaltered. Beyond the time at which those drifts become comparable with the statistical fluctuation, integrating further stays devoid of effect. The limit time of the dish of {{colonia}} is worth about six hundred seconds, and the programme adopts integrations of three hundred in order to stay with a margin below that value.

| Cause of the departure | Characteristic time |
|---|---|
| drift of the gain of the amplifier | 800 seconds |
| variation of the temperature of the mirror | 2,000 seconds |
| variation of the spillover with the elevation | it depends on the pointing |
| instability of the local oscillator | more than 5,000 seconds |

The first row dominates, and the technique used to get around it consists in alternating the pointing between the source and a nearby position at brief intervals: the difference between the two measurements eliminates the common drifts, at the cost of halving the useful time on the source.

Tomás Arriaga notes that this alternation, adopted for instrumental reasons, supplies at the same time the verification on the provenance of the signal described in the chapter on the radio search: a single technique resolves two distinct problems, a circumstance that the notebook signals as an example of how often this happens in instrumental practice.

## Questions {#esercizi}

::: esercizio The formula of Nyquist [base]
How does the power of noise depend on the band observed?
>>> soluzione
In direct proportion: it is worth the product of the constant of Boltzmann, the temperature of system and the width of band.
:::

::: esercizio The origin of the root [medio]
Where does the root of the product of band and time come from?
>>> soluzione
From the number of independent samples contained in the measurement, equal to the product of band and time: the mean of those samples has a relative fluctuation equal to the inverse of the root of their number.
:::

::: esercizio The paradox of the band [avanzato]
Why does widening the band improve the sensitivity and worsen the detectability of a narrow signal?
>>> soluzione
Because the two quantities are different. The minimum detectable flux density improves with the root of the band, because a wider band contains more independent samples and the mean fluctuates less; this holds for a source that emits over the whole band observed, like the continuous astrophysical sources. A signal in a narrow band instead concentrates all its own power in a few hertz, so its overall flux stays fixed while the noise gathered grows in proportion to the band of the channel: the signal-to-noise ratio worsens with the root of the ratio between the width of the channel and that of the signal. Observing a signal of one hertz with channels of a thousand weakens it by thirty-two times, and since the width of the signal sought stays unknown the searches analyse the same data with channels of different widths, paying the corresponding cost of calculation.
:::

## Sources {#fonti}

Register of the observatory of {{colonia}}, notebook of calculation. Book of the galaxy, chapter “Technosignatures, SETI and the Drake equation”, section The search for radio signals.
