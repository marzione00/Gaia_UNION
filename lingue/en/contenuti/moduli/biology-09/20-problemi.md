---
id: m20
titolo: Fourteen problems on hydrothermal vents
sottotitolo: From serpentinisation to gradients, on three levels
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: serpentinisation; methanogenesis; Gibbs energy under non-standard conditions; Henry's law; minimum energy threshold; gradient of protons; proton-motive force; habitability; electron donor; electron acceptor
fonti: A. M. Shaw, Astrochemistry, §8.7-8.8; B. Schink, Microbiology and Molecular Biology Reviews 61, 262 (1997); Book of the galaxy, chapter “Hydrothermal vents and early metabolism”, section “Exercises”
c-gr: g/9.81
---

The wreck of the cargo submersible, stranded in the bay south of {{colonia}}, serves as a classroom for the tests because its hold is dry and close to the pier.

The fourteen problems go through the whole path, from the simplest to the most demanding.

## How to tackle them {#come}

At the basic level a formula applied to the data as they stand is enough.

At the medium level two steps in a row are needed, or a calculation followed by an interpretation.

At the advanced level one has to choose the model, and in two cases to notice that the model chosen is incomplete.

## The reference data {#dati}

| Quantity | Value |
|---|---|
| gravity of the planet | {{g|2}} m/s² |
| density of sea water | 1,025 kg/m³ |
| atmospheric pressure | {{pBar|3}} bar |
| ΔG° of methanogenesis at 25 °C | −130.6 kJ/mol |
| ΔH° of methanogenesis | −253.0 kJ/mol |
| ΔS° of methanogenesis | −410.4 J/(mol·K) |
| Henry constant of hydrogen at 25 °C | 0.78 mmol/(L·bar) |
| RT ln 10 at 25 °C | 5.71 kJ/mol |
| minimum energy threshold | 20 kJ/mol |
| Faraday constant | 96,485 C/mol |

## Problems {#esercizi}

::: esercizio The pressure at the bottom [base]
What is the total pressure at a depth of 1,840 metres?
>>> soluzione
$1025 \times 8.69 \times 1840 = 1.64\times10^{7}$ pascals, that is, 164 bars, plus the 3.6 bars of the atmosphere, so 168 bars.
:::

::: esercizio The hydrogen of serpentinisation [base]
How many moles of hydrogen does the serpentinisation of one mole of fayalite produce?
>>> soluzione
From the reaction, three moles of fayalite give two moles of hydrogen, so one mole gives two thirds of one.
:::

::: esercizio The factor of ten [base]
By how much does the energy of methanogenesis change if the hydrogen goes from 10⁻³ to 10⁻⁵ bar?
>>> soluzione
Two factors of ten, so $2 \times 22.8 = 45.6$ kilojoules per mole less in its favour.
:::

::: esercizio From concentration to pressure [base]
A fluid contains 6.1 mmol/kg of hydrogen at 25 degrees. What is the partial pressure?
>>> soluzione
$6.1/0.78 = 7.8$ bar.
:::

::: esercizio The energy of the gradient [base]
How much energy per mole of protons is there between pH 9.8 and pH 7.9?
>>> soluzione
$5.71 \times 1.9 = 10.8$ kilojoules per mole.
:::

::: esercizio The threshold at twenty [medio]
What dissolved concentration of hydrogen corresponds to the threshold of twenty kilojoules per mole, with methane and carbon dioxide at the same pressure?
>>> soluzione
$\log_{10} p = (-130.6+20)/22.83 = -4.84$, that is, $1.4\times10^{-5}$ bar, which by Henry’s law give $1.1\times10^{-8}$ moles per litre, that is, eleven nanomoles per litre.
:::

::: esercizio The critical temperature [medio]
At what temperature does methanogenesis stop paying, with gases at one bar?
>>> soluzione
$T = \Delta H^\circ/\Delta S^\circ = 253{,}000/410.4 = 616$ kelvins, that is, 343 degrees.
:::

::: esercizio The potential from the energy [medio]
A reaction transfers eight electrons and releases 131 kJ/mol. What is the potential difference?
>>> soluzione
$\Delta E = 131{,}000/(8 \times 96{,}485) = 0.170$ volts.
:::

::: esercizio The proton-motive force [medio]
A wall shows a ΔpH of 1.6 and a measured potential of 88 mV. What is the ratio, and what does the gap from the expected 59 mV indicate?
>>> soluzione
$88/1.6 = 55$ millivolts per unit of pH, that is, seven per cent below the equilibrium value. The gap measures the permeability of the wall to protons, which prevents the system from reaching electrochemical equilibrium.
:::

::: esercizio The flux of a field [medio]
A field has a flow of 45 L/s and 11 mmol/kg of hydrogen. What is the annual flow of hydrogen?
>>> soluzione
$45 \times 11\times10^{-3} = 0.495$ moles per second, that is, $1.56\times10^{7}$ moles per year.
:::

::: esercizio The methanogen at the limit [avanzato]
A methanogen lives at 70 degrees with hydrogen at 2×10⁻⁴ bar, and methane and carbon dioxide at the same pressure. Does the reaction yield enough for it?
>>> soluzione
At 343 kelvins the enthalpy and entropy term gives $-253.0 + 343 \times 0.4104 = -112.2$ kilojoules per mole. The factor $RT\ln 10$ is $8.314\times10^{-3} \times 343 \times 2.303 = 6.57$, so the hydrogen term is $-4 \times 6.57 \times \log_{10}(2\times10^{-4}) = +97.2$ kilojoules per mole. The sum is −15 kilojoules per mole: the reaction is favourable and yields less than the threshold of twenty.
:::

::: esercizio The hydrogen balance of the planet [avanzato]
From three fields with flows of 31, 9 and 74 L/s and concentrations of 9.4, 6.1 and 13.8 mmol/kg, estimate the total flow of the planet, assuming that the known fields are 2 per cent of the total.
>>> soluzione
The flows of the three fields are $31 \times 9.4\times10^{-3} = 0.291$, $9 \times 6.1\times10^{-3} = 0.055$ and $74 \times 13.8\times10^{-3} = 1.021$ moles per second, for a total of 1.37 moles per second, that is, $4.3\times10^{7}$ moles per year. If they are 2 per cent of the total, the planet produces $2.2\times10^{9}$ per year.
:::

::: esercizio Energy against biomass [avanzato]
A field offers 5×10⁴ W and hosts 10¹³ cells. What fraction of the energy limit does it occupy, and what follows from it?
>>> soluzione
With cells in maintenance at $10^{-16}$ watts, the limit is $5\times10^{20}$ cells, so the observed population occupies $2\times10^{-8}$ of it, that is, two parts in a hundred million. Energy does not limit the biomass in any way, and the limiting factor has to be sought elsewhere: in the nutrients other than carbon, in the residence time of the fluid, in the temperature or in the history of the field.
:::

::: esercizio Designing the decisive measurement [avanzato]
One wants to establish whether the nutrients limit the biomass in a field. Design the experiment.
>>> soluzione
The experiment requires adding the suspected nutrients and measuring the response. Six sectors of wall are chosen in the same field, at comparable depth and temperature, and slow-release diffusers are installed: one with ammonium, one with phosphate, one with trace metals, one with all three, one with an inert solution as a control, and one without a diffuser.
:::
