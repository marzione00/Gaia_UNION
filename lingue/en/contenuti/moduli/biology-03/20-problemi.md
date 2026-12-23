---
id: m20
titolo: Problems on membranes and protocells
sottotitolo: Fourteen exercises of calculation and reasoning
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: critical micelle concentration; membrane permeability; osmosis; osmotic pressure; Nernst equation; vesicle; growth and division of vesicles; bilayer; fatty acids; protocell
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 5 and 6; J. N. Israelachvili, Intermolecular and Surface Forces, 3rd edition, Academic Press, 2011, chapters 19 and 20; I. A. Chen, P. Walde, From Self-Assembled Vesicles to Protocells, Cold Spring Harbor Perspectives in Biology 2 (2010) a002170; I. A. Chen, J. W. Szostak, Membrane Growth Can Generate a Transmembrane pH Gradient in Fatty Acid Vesicles, PNAS 101 (2004) 7965-7970; B. Damer, D. Deamer, The Hot Spring Hypothesis for an Origin of Life, Astrobiology 20 (2020) 429-452; Book of the galaxy, chapter “Membranes and protocells”, section “Exercises”
c-gr: g/9.81
c-co2p: 100*co2
---

## The data that recur {#dati}

| Quantity | Value |
|---|---|
| atmospheric pressure of {{pianeta}} | {{pBar|2}} bar |
| mean temperature | {{Tc|1}} °C, that is, {{T|1}} K |
| carbon dioxide in the air | {{co2p|1}}% |
| gravity | {{g|2}} m/s², that is, {{gr|3}} times the terrestrial one |
| local day | {{dayH|1}} hours |

Constants for use: gas constant 8.314 J/(mol·K); Faraday constant 96,485 C/mol; Boltzmann constant $1.381\times10^{-23}$ J/K; viscosity of water at 25 °C $8.9\times10^{-4}$ Pa·s, at 60 °C $4.7\times10^{-4}$.

## How a solution is presented {#presentazione}

The notebook of boundaries asks for the starting datum with its units, the relation used, and the result with three significant figures, plus the direction of the flow when the problem concerns a membrane.

## Problems {#esercizi}

::: esercizio Osmotic pressure [base]
Calculate the osmotic pressure of a 0.25 M solution of glucose at 25 °C.
>>> soluzione
Glucose does not dissociate, so $i = 1$ and $\Pi = cRT = 250 \times 8.314 \times 298 = 6.19\times10^{5}$ pascals, that is, 6.2 bar.
:::

::: esercizio The salt that dissociates [base]
What pressure does the same concentration of calcium chloride give?
>>> soluzione
Calcium chloride gives three ions, so $i = 3$ and $\Pi = 3 \times 6.19\times10^{5} = 1.86\times10^{6}$ pascals, that is, 18.6 bar.
:::

::: esercizio The Nernst potential [medio]
A membrane permeable to potassium separates two solutions at 150 and 5 mmol/L. What potential is established at 25 °C?
>>> soluzione
$\Delta\phi = (RT/F)\ln(5/150) = 25.7 \times \ln(0.0333) = 25.7 \times (-3.40) = -87.4$ millivolts.
:::

::: esercizio The same at this temperature [medio]
Repeat the calculation at the mean temperature of {{pianeta}}.
>>> soluzione
$RT/F = 8.314 \times {{T|1}}/96{,}485 = 29.4$ millivolts, so $\Delta\phi = 29.4 \times (-3.40) = -99.9$ millivolts, about fourteen per cent more in absolute value.
:::

::: esercizio The critical concentration [avanzato]
A fatty acid with 12 carbons has a cmc of 5.4 mmol/L. Estimate that of the acid with 14 carbons, with a factor of 0.29 per carbon.
>>> soluzione
$5.4 \times 0.29^2 = 5.4 \times 0.0841 = 0.45$ millimoles per litre. The tabulated value, 0.69, is of the same order.
:::

::: esercizio The time of loss [avanzato]
A vesicle 1.5 μm in radius has a permeability to glycerol of $4.0\times10^{-5}$ cm/s. In how long does it lose half its contents?
>>> soluzione
$\tau = r/(3P) = 1.5\times10^{-4}/(3 \times 4.0\times10^{-5}) = 1.25$ seconds. The half-time is $\tau \ln 2 = 0.87$ seconds.
:::

::: esercizio The surface of a vesicle [medio]
How many fatty acid molecules are needed for a vesicle 100 nm in diameter, with an area per molecule of 0.30 nm²?
>>> soluzione
The outer surface is $4\pi (50)^2 = 3.14\times10^{4}$ nm², the inner one a little less; considering both layers and neglecting the difference, $2 \times 3.14\times10^{4}/0.30 = 2.1\times10^{5}$ molecules are needed.
:::

::: esercizio Brownian motion [avanzato]
How far does a vesicle 1.0 μm in radius move in one minute in water at 25 °C?
>>> soluzione
$D = k_BT/(6\pi\eta r) = 1.381\times10^{-23} \times 298/(6\pi \times 8.9\times10^{-4} \times 10^{-6}) = 2.45\times10^{-13}$ m²/s. In 60 seconds, $\sqrt{2Dt} = \sqrt{2.94\times10^{-11}} = 5.4$ micrometres.
:::

::: esercizio The cycle of the pool [medio]
A pool of 500 L at 1.5 mmol/L of fatty acid evaporates down to 20 L. What concentration does it reach, and does it exceed the threshold of 2 mmol/L?
>>> soluzione
The concentration is $1.5 \times 500/20 = 37.5$ millimoles per litre, that is, nineteen times the threshold. The vesicles form well before the end of the evaporation.
:::

::: esercizio The fluctuation at division [avanzato]
A protocell contains 250 molecules of a polymer and divides. What relative difference is expected between the daughters?
>>> soluzione
The relative deviation is about $1/\sqrt{250} = 0.063$, that is, six per cent. The daughters receive on average 125 molecules each, with a fluctuation of about eight.
:::

::: esercizio The energy of the gradient [avanzato]
Calculate the energy per mole of protons with ΔpH = 1.2 and Δφ = 120 mV at 298 K.
>>> soluzione
$\Delta G = 2.303 \times 8.314 \times 298 \times 1.2 + 96{,}485 \times 0.120 = 6846 + 11{,}578 = 1.84\times10^{4}$ joules per mole.
:::

::: esercizio The plant [medio]
A plant treats water at 5.0 g/L with a recovery of 65%. What osmotic pressure does it have to overcome at the outlet, if 5.0 g/L corresponds to 3.7 bar?
>>> soluzione
The salinity of the concentrate is $5.0/(1-0.65) = 14.3$ g/L, so the osmotic pressure is $3.7 \times 14.3/5.0 = 10.6$ bar.
:::

::: esercizio Drop or vesicle [base]
Under the microscope one sees spheres of 4 μm in a suspension of oleic acid at pH 5.5. Are they vesicles?
>>> soluzione
Almost certainly not: at pH 5.5 the neutral form prevails and drops of an oily phase are formed. The decisive evidence is the addition of a hydrophilic dye, which enters the vesicles and stays outside the drops.
:::

::: esercizio The balance of a cycle [avanzato]
A cycle multiplies the number of vesicles by 50 and destroys 80% of them before the next cycle. Does the number grow or fall?
>>> soluzione
The net factor per cycle is $50 \times 0.20 = 10$, so the number grows ten times per cycle. The limit comes from the concentration of fatty acids available, which fixes the total surface that can be built.
:::
