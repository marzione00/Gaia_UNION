---
id: m09
titolo: How an advantage of 0.1 per cent becomes total
sottotitolo: Frank’s model, solved step by step
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: autocatalysis; Frank model; enantiomeric excess; Soai reaction
fonti: F. C. Frank, Biochimica et Biophysica Acta 11, 459 (1953); K. Soai et al., Nature 378, 767 (1995); Book of the galaxy, chapter “Chirality and homochirality”, section “Amplifying a small excess”
c-gr: g/9.81
---

The crystal deposit west of {{colonia}} is the place where Nadia Haddad gives the lesson on amplification, because the spontaneous crystallisation of the local sulfates produces, in some veins, a single direction of winding.

The demonstration that follows is the part of the course that requires most paper, and it is worth doing in full.

## The model {#modello}

Consider two chiral species, $L$ and $D$, each of which catalyses its own formation starting from an achiral substrate $A$.

The rates of formation are

$$\frac{dL}{dt} = k \, A \, L , \qquad \frac{dD}{dt} = k \, A \, D ,$$

with the same constant $k$, because the two reactions are mirror images and therefore have the same activation energy.

As long as the substrate is abundant, $A$ can be considered constant, and each species grows exponentially with the same exponent.

## The first result, a disappointing one {#primo}

With autocatalysis alone, the ratio between the two forms stays constant.

In fact, dividing the two equations,

$$\frac{dL}{dD} = \frac{L}{D} ,$$

whose solution is $L/D = \text{constant}$.

The two forms both grow, and in fixed proportion.

| Time (arbitrary units) | L | D | ee |
|---|---|---|---|
| 0 | 1.001 | 0.999 | 0.10 % |
| 1 | 2.721 | 2.716 | 0.10 % |
| 2 | 7.396 | 7.382 | 0.10 % |
| 5 | 148.6 | 148.3 | 0.10 % |
| 10 | 22,048 | 22,004 | 0.10 % |

The excess stays exactly where it started, even after the quantities have grown by four orders of magnitude.

This is the reason why Frank had to add a second ingredient: autocatalysis by itself amplifies the quantities and leaves the proportions intact.

## The second ingredient {#secondo}

Frank added mutual inhibition: $L$ and $D$ combine with each other in an inactive product, and are thus both removed in equal quantities.

The equations become

$$\frac{dL}{dt} = k \, A \, L - j \, L \, D , \qquad \frac{dD}{dt} = k \, A \, D - j \, L \, D .$$

The subtractive term is identical in the two equations, and this is the crucial point: subtracting the same absolute quantity from two different populations increases their relative difference.

Subtracting one equation from the other one obtains, for the difference $\Delta = L - D$,

$$\frac{d\Delta}{dt} = k \, A \, \Delta ,$$

while for the sum $\Sigma = L + D$,

$$\frac{d\Sigma}{dt} = k \, A \, \Sigma - 2 j \, L \, D .$$

The difference grows exponentially without a brake, the sum grows less, so the excess, which is their ratio, grows.

## The calculation of the excess {#conto}

To see the growth it is best to work directly on $ee = \Delta/\Sigma$.

Differentiating the ratio and using the two equations above one obtains

$$\frac{d(ee)}{dt} = \frac{\Delta' \Sigma - \Delta \Sigma'}{\Sigma^2} = \frac{2 j \, L \, D}{\Sigma^2} \, ee .$$

Using $LD = (\Sigma^2 - \Delta^2)/4 = \Sigma^2 (1 - ee^2)/4$, the result simplifies:

$$\frac{d(ee)}{dt} = \frac{j \, \Sigma}{2} \, ee \, (1 - ee^2) .$$

This is a logistic equation for the excess, with an unstable equilibrium point at $ee = 0$ and stable ones at $ee = \pm 1$.

The meaning is direct. The racemic state is an equilibrium, and any deviation from it grows; the pure states are the only stable ones.

## How much time it takes {#tempo}

For small excesses, $1 - ee^2 \approx 1$, so the growth is exponential with constant $j\Sigma/2$.

The time to go from $ee_0$ to a value $ee_1$ that is still small is

$$t = \frac{2}{j \Sigma} \ln \frac{ee_1}{ee_0} .$$

To go from 0.1 per cent to 10 per cent, $\ln(100) = 4.61$ characteristic times are needed.

To get from 10 per cent to 99 per cent the logistic part slows down, and the complete calculation gives another 4.25 characteristic times.

| Transition | Characteristic times |
|---|---|
| da 0.001 % a 0.1 % | 4.61 |
| da 0.1 % a 10 % | 4.61 |
| da 10 % a 90 % | 3.02 |
| da 90 % a 99 % | 1.22 |
| da 0.1 % a 99 % | 8.86 |

The last row is the result the lesson is after: an excess of a thousandth becomes almost total in less than nine characteristic times.

If the characteristic time were a year, the conversion would require about nine years; if it were a day, nine days.

## The comparison with Soai {#soai}

The Soai reaction realises both ingredients: autocatalysis through the product that catalyses its own formation, and inhibition through the inactive pairs that sequester the minority form.

The experimental data give, for four cycles, the passage from 0.6 per cent to over 99.5 per cent.

For that transition the model predicts

$$\ln \frac{10}{0.6} = 2.81$$

characteristic times to reach ten per cent, plus the 4.60 of the logistic part up to 99.5, that is, 7.41 in all.

With four experimental cycles, each is worth about 1.85 characteristic times, a value consistent with the duration of the reactions.

The agreement between a model of 1953 and an experiment of 1995 is the reason why Haddad uses this demonstration as the centre of the course.

## What the model does not explain {#nonspiega}

The demonstration closes with three limits.

**First limit.** The model does not say which form wins, only that one wins. The direction depends entirely on the initial excess.

**Second limit.** The model requires a closed system with abundant substrate. In an open system, with a continuous supply of racemic substrate, the growth of the excess may stop.

**Third limit.** No known reaction realises the model in water. The Soai reaction uses organozinc reagents incompatible with water, so the demonstration of the chemical possibility stays separate from the demonstration of prebiotic plausibility.

## The case with limited substrate {#substrato}

The assumption that the substrate stays constant holds at the beginning and falls as the reaction proceeds.

With limited substrate, the total quantity of product is fixed by the initial quantity of $A$, and the system reaches a point at which growth stops.

The question then becomes whether the excess has time to grow before the substrate runs out.

The calculation is made by comparing two times.

The time to exhaust the substrate is about

$$t_A = \frac{1}{k A_0} \ln\frac{A_0}{\Sigma_0} ,$$

while the amplification time required is, as the section above shows, about nine times $2/(j\Sigma)$.

The ratio between the two depends on the ratio between the constants $k$ and $j$, that is, between autocatalysis and inhibition.

| Ratio j/k | Outcome |
|---|---|
| much smaller than 1 | the substrate runs out first, excess almost unchanged |
| about 1 | partial amplification |
| much greater than 1 | excess almost total before exhaustion |

The table says that amplification requires an inhibition that is strong compared with autocatalysis, and this is a severe constraint on the candidate reactions.

In the Soai reaction the sequestering of the minority form in the inactive pairs is very efficient, and this is the reason for its success.

## Why the reaction is repeated in cycles {#cicli}

The Soai experiment proceeds in cycles instead of in a single step, and the reason follows from the calculation above.

In a single step the substrate runs out when the product has reached a quantity comparable with the initial quantity of substrate, so the amplification stops at an intermediate excess.

By taking the product, using it as the initial catalyst and adding fresh substrate, the process starts again from the excess reached.

| Cycle | Initial excess | Final excess | Characteristic times |
|---|---|---|---|
| first | 0.6% | 8% | 2.6 |
| second | 8% | 45% | 1.8 |
| third | 45% | 91% | 1.5 |
| fourth | 91% | 99.5% | 1.5 |

The useful quantity of the logistic model is $q = ee/\sqrt{1-ee^2}$, which grows exponentially over time, and the right-hand column gives the logarithm of its ratio between the end and the beginning of each cycle.

The four values lie between 1.5 and 2.6, so the cycles last roughly the same time, as the model requires.

The first cycle is the longest, and the difference is explained by the time the catalyst takes to reach a useful concentration starting from a minimal quantity.

This correspondence between the structure of the experiment and the structure of the model is the most stringent check that the Soai reaction offers, because it concerns the course of the process instead of only the extreme values.

## Questions {#esercizi}

::: esercizio Why autocatalysis alone is not enough [base]
Show that with autocatalysis alone the excess stays constant.
>>> soluzione
The two equations $dL/dt = kAL$ and $dD/dt = kAD$ both give exponential growth with the same exponent, so $L(t) = L_0 e^{kAt}$ and $D(t) = D_0 e^{kAt}$. The ratio $L/D$ stays equal to $L_0/D_0$, and with it the excess stays unchanged, since it depends on that ratio alone.
:::

::: esercizio The conversion time [medio]
With a characteristic time of 40 days, how much time is needed to go from 0.1 per cent to 99 per cent?
>>> soluzione
From the table 8.86 characteristic times are needed, so $8.86 \times 40 = 354$ days, that is, a little less than a terrestrial year. On {{pianeta}}, whose year lasts {{year|1}} terrestrial days, the process would take about six and a half local years.
:::

::: esercizio The open system [avanzato]
In an open system the racemic substrate is supplied continuously and the product is removed at a rate proportional to its quantity. Discuss qualitatively how the behaviour of the model changes.
>>> soluzione
Proportional removal takes from each form a quantity proportional to the form itself, so it acts as a reduction of the growth constant and leaves the ratio unchanged. The effect on the excess then depends on the competition between the inhibition term, which makes the excess grow, and the inflow of racemic substrate, which dilutes it.
:::
