---
id: m20
titolo: Fourteen problems on chirality
sottotitolo: From the geometry of the tetrahedron to amplification, on three levels
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: chirality; stereogenic centre; enantiomers; optical activity; specific rotation; enantiomeric excess; homochirality; autocatalysis; circularly polarised light; racemisation
fonti: A. M. Shaw, Astrochemistry, §1.3, 8.6; P. Atkins, J. de Paula, Physical Chemistry, 11th ed., ch. 12; Book of the galaxy, chapter “Chirality and homochirality”, section “Exercises”
c-gr: g/9.81
c-fluxp: 100*flux
---

The wreck of the cargo shuttle south of {{colonia}} serves as a classroom for the tests, because the empty hold is the only pressurised space large enough to hold an entire class away from the instruments.

The fourteen problems that follow cover the whole path, and are arranged by growing level.

## How to tackle them {#come}

The basic-level problems require a single formula, applied directly.

The medium-level problems require two steps, or a formula and an interpretation.

The advanced problems require choosing the model before applying it, and in two cases noticing that the model chosen is not enough.

The planet data used in the problems are the gravity, {{g|2}} metres per second squared, the mean temperature, {{Tc|1}} degrees, the flux received, {{fluxp|1}} per cent of the terrestrial one, and the length of the day, {{dayH|1}} hours.

## The reference data {#dati}

| Quantity | Value |
|---|---|
| specific rotation of sucrose | +66.5° |
| specific rotation of L-alanine, in acid | +14.5° |
| ee of isovaline in Murchison | 18.5% |
| ee of isovaline in the shadowed ices | 0.42% |
| ee of isovaline in the exposed surfaces | 2.64% |
| mean circular polarisation of the ultraviolet sky | +0.6% |
| typical dissociation anisotropy | 5×10⁻³ |
| gas constant | 8.314 J/(mol·K) |

## Problems {#esercizi}

::: esercizio Stereogenic centres [base]
How many stereogenic centres does a molecule with eight stereoisomers have?
>>> soluzione
From $2^n = 8$ one obtains $n = 3$.
:::

::: esercizio A rotation measured [base]
A solution of sucrose at 0.25 g/mL in a tube of 2 dm. What angle is read?
>>> soluzione
$\alpha = 66.5 \times 2 \times 0.25 = 33.25$ degrees.
:::

::: esercizio Fractions from the excess [base]
What fraction of the L form corresponds to an excess of 18.5 per cent?
>>> soluzione
$(1+0.185)/2 = 0.5925$, that is, 59.25 per cent.
:::

::: esercizio The excess from the areas [base]
Two chromatographic peaks have areas of 52,300 and 49,700. What is the excess?
>>> soluzione
$(52{,}300-49{,}700)/102{,}000 = 0.0255$, that is, 2.55 per cent.
:::

::: esercizio Statistical fluctuation [base]
What typical random excess does a sample of $2.5\times10^{5}$ molecules have?
>>> soluzione
$1/\sqrt{2.5\times10^{5}} = 2.0\times10^{-3}$, that is, 0.20 per cent.
:::

::: esercizio The concentration from the rotation [medio]
A solution of L-alanine in acid, in a tube of 1 dm, gives +0.58 degrees. What concentration does it have?
>>> soluzione
$c = \alpha/([\alpha] \, l) = 0.58/(14.5 \times 1.00) = 0.040$ grams per millilitre.
:::

::: esercizio Optical purity [medio]
A sample of sucrose shows a specific rotation of +53.2 degrees. What excess does it have?
>>> soluzione
$53.2/66.5 = 0.80$, that is, eighty per cent.
:::

::: esercizio The volume of the fluctuation [medio]
At $10^{-3}$ mol/L, how many molecules does a cube of 0.50 µm in side contain, and what typical random excess results?
>>> soluzione
The volume is $1.25\times10^{-13}$ cm³, and the density $6.0\times10^{17}$ molecules per cubic centimetre, so $7.5\times10^{4}$ molecules. The typical excess is $1/\sqrt{7.5\times10^{4}} = 3.7\times10^{-3}$, that is, 0.37 per cent.
:::

::: esercizio The decay of the excess [medio]
An excess of 4.0 per cent decays with a half-life of 1,500 years. How much of it remains after 4,000 years?
>>> soluzione
$4.0 \times 2^{-4000/1500} = 4.0 \times 2^{-2.67} = 0.63$ per cent.
:::

::: esercizio Chromatographic separation [medio]
What difference in free energy is needed for a separation factor of 1.20 at 420 kelvins?
>>> soluzione
$\Delta\Delta G = RT \ln(1.20) = 8.314 \times 420 \times 0.182 = 636$ joules per mole.
:::

::: esercizio The excess from photolysis [avanzato]
With an anisotropy of $5\times10^{-3}$, a polarisation of 0.6 per cent and a destruction of 95 per cent, what excess forms? Compare it with the 2.64 per cent measured in the exposed surfaces and comment.
>>> soluzione
$ee \approx (g V/2)\ln[1/(1-f)] = (5\times10^{-3} \times 6\times10^{-3}/2) \times 3.00 = 4.5\times10^{-5}$, that is, 0.0045 per cent. The value measured is almost six hundred times greater, so photolysis alone does not account for the figure and a later amplification process is needed, or a revision of the measurement.
:::

::: esercizio Amplification times [avanzato]
How many characteristic times are needed to take an excess from 0.42 per cent to 95 per cent, with the logistic dynamics $d(ee)/d\tau = ee(1-ee^2)$?
>>> soluzione
The solution gives $ee/\sqrt{1-ee^2} = C e^{\tau}$, so $\Delta\tau = \ln[(0.95/0.312)/(0.0042/1.000)] = \ln(725) = 6.6$ characteristic times.
:::

::: esercizio The limit of the polarimeter [avanzato]
A polarimeter has an uncertainty of 0.02 degrees on the zero. With isovaline at 0.010 g/mL in a tube of 4 dm and a specific rotation of 15 degrees, what is the minimum excess it distinguishes? Is it enough for the shadowed ices?
>>> soluzione
The rotation of the pure form is $15 \times 4 \times 0.010 = 0.60$ degrees, so the minimum excess is $0.02/0.60 = 0.033$, that is, 3.3 per cent. The value of the shadowed ices, 0.42 per cent, stays eight times below that threshold, so polarimetry is not enough and chromatography is needed.
:::

::: esercizio Designing the decisive comparison [avanzato]
One wants to establish whether the local circular polarisation determines the direction of the excess. Indicate which bodies are needed, how many measurements and which outcome would falsify the hypothesis.
>>> soluzione
At least four bodies with a measured local polarisation are needed, two for each direction, and on each at least ten samples of unexposed material and ten of exposed material, to separate the inheritance from the local effect. The hypothesis predicts that the direction of the excess in the exposed samples follows the direction of the local polarisation. A body with polarisation of one direction and an excess of the other would falsify it, provided the measurement of the direction of the sky is independent of that of the excess.
:::
