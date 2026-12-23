---
id: m09
titolo: The density of a mixture
sottotitolo: Two formulas derived from the rule of additive volumes, their inversion to find a composition and the propagation of uncertainty
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:stazione
concetti: density of mixtures; propagation of uncertainty in a ratio; definition of density; pure substances and mixtures; homogeneous and heterogeneous mixtures
fonti: W. M. Haynes (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016, table of the densities of ethanol and water mixtures at 20 °C; JCGM 100:2008, Evaluation of measurement data. Guide to the expression of uncertainty in measurement, BIPM, 2008, paragraph 5.1; Vitruvius, De architectura, book IX, preface; Book of the galaxy, chapter “Matter, properties and density”, paragraph “Pure substances and mixtures”
c-we: 39.47/(39.47+49.91)
c-ww: 1-we
c-rid: 1/(we/0.7893+ww/0.9982)
c-rre: 0.93518-(we*100-40)/10*(0.93518-0.91384)
c-vre: (39.47+49.91)/rre
c-dex: (rre/rid-1)*100
c-ia: 1/19.32
c-ib: 1/10.49
c-wau: (1/16.7-ib)/(ia-ib)*100
c-sens: 1/16.7^2/(ib-ia)*100
c-uw: sens*0.3
---
## The problem {#problema}

Samples that are mixtures of two known components often arrive at the measuring station of {{colonia}}: a solution of ethanol and water for the instruments, an alloy of two metals recovered from a wreck, a sand with two minerals. Tomás Echeverría would like a formula that gives the density of the mixture from the composition and, conversely, the composition from the measured density. This module derives it, states its hypothesis and puts it to the test with real data.

## The hypothesis of additive volumes {#ipotesi}

Consider two substances, 1 and 2, with densities $\rho_1$ and $\rho_2$. The masses $m_1$ and $m_2$ are mixed. The hypothesis on which the whole reasoning rests is that the volume of the mixture is the sum of the volumes of the components:

$$V = V_1 + V_2 = \frac{m_1}{\rho_1} + \frac{m_2}{\rho_2} .$$

The hypothesis is reasonable for heterogeneous mixtures, such as a sand of two minerals or a conglomerate, where the components stay physically separate. For solutions and for many alloys it is an approximation, because the particles of the two components interact and the volume of the mixture may come out smaller or larger than the sum.

## First formula: the mass fractions {#massa}

The total mass is $m = m_1 + m_2$, and the mass fractions are $w_1 = m_1/m$ and $w_2 = m_2/m$, with $w_1 + w_2 = 1$. Dividing the equation of the volumes by $m$:

$$\frac{V}{m} = \frac{w_1}{\rho_1} + \frac{w_2}{\rho_2} .$$

The left-hand side is the inverse of the density of the mixture. Therefore

$$\frac{1}{\rho} = \frac{w_1}{\rho_1} + \frac{w_2}{\rho_2} .$$

The quantity $1/\rho$ is called specific volume: it is the volume occupied by one kilogram of material. The formula says that, under the hypothesis of additive volumes, the specific volume of the mixture is the average of the specific volumes of the components, weighted by the mass fractions. The density of the mixture is therefore the weighted harmonic mean of the densities of the components, different from their arithmetic mean.

## Second formula: the volume fractions {#volume}

The volume fractions are defined as $\varphi_1 = V_1/V$ and $\varphi_2 = V_2/V$, again with sum one. The total mass is $m = \rho_1 V_1 + \rho_2 V_2$; dividing by the total volume one obtains

$$\rho = \varphi_1 \rho_1 + \varphi_2 \rho_2 .$$

With the volume fractions the density is the weighted arithmetic mean. The two formulas are equivalent, because they derive from the same hypothesis; only the weights change. Using the arithmetic mean with the mass fractions, a frequent error, gives a value that is the more wrong the more the densities of the components differ.

## The inversion: from density to composition {#inversione}

Substituting $w_2 = 1 - w_1$ in the first formula and solving for $w_1$ one obtains

$$w_1 = \frac{1/\rho - 1/\rho_2}{1/\rho_1 - 1/\rho_2} .$$

It is the formula that solves the problem of Hiero’s crown, as Vitruvius tells it in the preface to the ninth book of *De architectura*. Let a crown that ought to be gold, with a measured density of 16.7 grams per cubic centimetre, be made of gold, with 19.32, and of silver, with 10.49. With the hypothesis of additive volumes, which for gold and silver alloys is good, the mass fraction of gold comes out at

$$w_{\mathrm{Au}} = \frac{1/16.7 - 1/10.49}{1/19.32 - 1/10.49} \approx {{wau|0}}\% .$$

## How much the uncertainty of the measurement counts {#incertezza}

The density of the crown is measured, and hence uncertain. For a function of a single quantity, the uncertainty propagates by multiplying the uncertainty of the quantity by the derivative of the function. Taking the derivative of the inversion formula with respect to $\rho$:

$$\frac{\partial w_1}{\partial \rho} = \frac{-1/\rho^2}{1/\rho_1 - 1/\rho_2} .$$

With the numbers of the crown the derivative is about {{sens|2}} percentage points for every gram per cubic centimetre. If the density is known to within three tenths, the gold fraction is uncertain by about {{uw|1}} percentage points. The same rule, applied to a quotient such as $\rho = m/V$, gives the formula used in the laboratory: for independent quantities

$$\left(\frac{u_\rho}{\rho}\right)^2 = \left(\frac{u_m}{m}\right)^2 + \left(\frac{u_V}{V}\right)^2 ,$$

because the logarithmic derivatives with respect to $m$ and $V$ are $+1$ and $-1$ respectively, and their random contributions add in quadrature.

## The test with a real solution {#prova}

The formulas can be compared with the data of a well-studied mixture. 50 millilitres of ethanol, with a mass of 39.47 grams at 20 degrees, are mixed with 50 millilitres of water, with a mass of 49.91 grams. The mass fraction of ethanol is {{we|4}}. With the hypothesis of additive volumes the predicted density is

$$\rho_{\mathrm{id}} = \left(\frac{{{we|4}}}{0.7893} + \frac{{{ww|4}}}{0.9982}\right)^{-1} \approx {{rid|4}}\un{g/mL} .$$

The experimental tables, interpolated between 40 and 50% by mass, give instead {{rre|4}}, about {{dex|1}}% higher. The volume of the mixture is about {{vre|1}} millilitres, less than the 100 expected. The contraction comes from the hydrogen bonds between the molecules of ethanol and of water, which arrange themselves more compactly than they do in the pure liquids.

The comparison marks out where the formulas can be used. For heterogeneous mixtures and for alloys of similar metals, such as gold and silver, the rule of additive volumes is wrong by little, and the composition derived from the density is reliable within the uncertainty of the measurement. For solutions with strong interactions between the components, such as ethanol and water or salts and water, the composition has to be derived from experimental tables; using the ideal formula for ethanol would lead to overestimating the water fraction by some fifteen percentage points.

## Check questions {#controllo}

::: esercizio A sand of two minerals [medio]
A sand is made of quartz, with a density of 2.65, and of magnetite, with a density of 5.18. The density of the grains, measured without the spaces between them, is 3.10. What is the mass fraction of magnetite?
>>> soluzione
With $w_1$ the fraction of magnetite: $w_1 = (1/3.10 - 1/2.65)/(1/5.18 - 1/2.65) = (0.3226 - 0.3774)/(0.1931 - 0.3774) \approx 0.30$. For a heterogeneous mixture the hypothesis of additive volumes is excellent. Using the arithmetic mean of the densities with the mass fractions would give about 0.18, a serious error.
:::

::: esercizio The sign of the correction [avanzato]
For a mixture that contracts on mixing, does the ideal formula overestimate or underestimate the density? And the fraction of the denser component derived from the measured density?
>>> soluzione
The ideal formula predicts too large a volume and hence underestimates the density. Inverting the formula with the true, higher density, one attributes to the mixture more of the dense component than it contains: the fraction of the denser component comes out overestimated.
:::
