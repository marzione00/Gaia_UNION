---
id: m20
titolo: Problems
sottotitolo: Exercises on balances, transients, diffusion and biosignatures
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: oxygen reservoir; source and sink; residence time; steady state; oxygenic photosynthesis; aerobic respiration; diffusion limit; multicellularity; biosignature; false positive; great oxidation; endosymbiosis
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §23.1-23.6, exercises; Book of the galaxy, chapter “Oxygen, endosymbiosis and complex cells”, section “Exercises”
c-gr: g/9.81
c-dayh: dayH
---

The wreck of the landing module, three kilometres from the settlement, houses the pressurised station in which the programme has the end-of-chapter exercises carried out.

## The reference data {#dati}

| Quantity | Value |
|---|---|
| reservoir of the modules | 312 kilograms |
| production of the reactors | 18.0 kilograms per local day |
| overall consumption | 16.8 kilograms per local day |
| residence time | 18.6 local days |
| local day | {{dayh|1}} hours |

The fourth row follows from the ratio between the first and the third, and the exercises use it as the value of reference for the transients.

| Formula | Expression |
|---|---|
| balance | $\mathrm dO/\mathrm dt=S-O/\tau$ |
| transient from an empty reservoir | $O(t)=S\tau(1-\mathrm e^{-t/\tau})$ |
| equilibrium | $O_\infty=S\tau$ |
| with an independent sink | $O_\infty=(S-R)\tau$ |
| maximum radius by diffusion | $R_\text{max}=\sqrt{6DC_0/q}$ |
| time of diffusion | $t\approx L^2/(2D)$ |

The last row supplies an order of magnitude instead of an exact value, and the exercises use it for comparisons alone.

## The tables of the exercises {#tabelle}

| System | Source | Residence time |
|---|---|---|
| A | 25 units per day | 18 days |
| B | 40 units per day | 1.0 day |
| C | 10 units per day | 50 days |

The three systems have different equilibria and times of response, and the exercises ask for them to be compared.

| Quantity for the diffusion | Value |
|---|---|
| coefficient of diffusion in water | 2.0×10⁻⁹ square metres per second |
| concentration in water saturated with air | 0.28 moles per cubic metre |
| consumption of an active tissue | 1.24×10⁻³ moles per cubic metre per second |
| consumption of a tissue of low activity | 3.1×10⁻⁴ moles per cubic metre per second |

The last two rows differ by a factor of four, and the comparison between the radii derived from them is the object of an exercise.

| Atmospheric composition observed | Planet X | Planet Y |
|---|---|---|
| oxygen | 15 per cent | 18 per cent |
| methane | below 0.01 parts per million | 1.6 parts per million |
| carbon dioxide | 2 per cent | 0.04 per cent |
| star | active red dwarf | similar to the Sun |

The two cases are constructed for the final exercise on the biosignatures, and they differ in the three elements that the chapter considers relevant.

## Warnings {#avvertenze}

| Warning | Content |
|---|---|
| units always indicated | reservoirs in mass, flows in mass over time |
| significant figures | two or three |
| transients | to indicate whether the reservoir starts empty or from a value |
| conclusions on the biosignatures | to list the abiotic hypotheses considered |

The last row is the rule that the programme applies in the exercises as well, because a conclusion devoid of the list of the alternatives is incomplete whatever the context.

| Final check | Question |
|---|---|
| dimensional consistency | the units work out |
| order of magnitude | the result is plausible |
| limit | the value respects the known extreme cases |

The third row is the check that the exercises make fail most often, because an error of sign in the balance produces negative reservoirs that on a rapid reading look like results.

## How an answer is presented {#risposta}

| Element required | Content |
|---|---|
| value with units | mass, flow or length according to the case |
| indication of the formula used | one line |
| check of the order of magnitude | comparison with a known value |
| for the biosignatures, abiotic hypotheses | listed |

The fourth row is the element that distinguishes a complete answer from a correct calculation, and the programme requires it from the first exercises onwards.

| Recurring error | Frequency out of 58 attempts |
|---|---|
| reservoir and flow confused | 24 |
| transient applied with an initial reservoir other than zero | 19 |
| root forgotten in the diffusion limit | 15 |
| conclusion on the biosignatures with no alternatives | 31 |

The last row is the most frequent, and the register attributes it to the habit of treating oxygen as evidence instead of as an indication, which the chapter corrects explicitly in three different modules.

## Problems {#esercizi}

::: esercizio Equilibrium of system A [base]
Calculate the reservoir of equilibrium of system A.
>>> soluzione
$O_\infty=S\tau=25\cdot 18=450$ units.
:::

::: esercizio Three systems compared [medio]
Order the three systems by reservoir of equilibrium and by rapidity of response.
>>> soluzione
Equilibria: A 450, C 500, B 40 units. Rapidity: B responds in one day, A in eighteen, C in fifty.
:::

::: esercizio Transient [medio]
How much is the reservoir of system B worth after 1.5 days, starting from empty?
>>> soluzione
$O=40(1-\mathrm e^{-1.5})=40\cdot 0.777=31$ units, equal to 78 per cent of the equilibrium.
:::

::: esercizio Ninety per cent [medio]
After how many residence times does the reservoir reach ninety per cent of the equilibrium?
>>> soluzione
From $1-\mathrm e^{-t/\tau}=0.9$ it follows that $t/\tau=\ln 10=2.3$ residence times.
:::

::: esercizio Independent sink [medio]
With $S=25$, $R=28$ and $\tau=18$, how much is the reservoir at equilibrium worth?
>>> soluzione
Zero: the source is lower than the independent sink, so all the oxygen produced is consumed and the reservoir stays empty.
:::

::: esercizio The margin of the modules [base]
How many local days are needed for the reservoir of the modules to fall by ten per cent with a deficit of 3.2 kilograms per day?
>>> soluzione
Ten per cent of 312 is 31.2 kilograms, so about 10 local days.
:::

::: esercizio Maximum radius [medio]
Calculate the maximum radius for a tissue of low activity.
>>> soluzione
$R_\text{max}=\sqrt{6\cdot 2.0\times10^{-9}\cdot 0.28/3.1\times10^{-4}}=3.3$ millimetres, double that of the active tissue.
:::

::: esercizio Oxygen reduced [medio]
If the external concentration falls to a quarter, how does the maximum radius change?
>>> soluzione
It halves, because it depends on the square root of the concentration: from 1.6 to 0.8 millimetres for the active tissue.
:::

::: esercizio Time of diffusion [base]
How long does oxygen take to diffuse for half a millimetre in water?
>>> soluzione
$t\approx L^2/(2D)=(5\times10^{-4})^2/(4\times10^{-9})=62$ seconds.
:::

::: esercizio Yield of the respiration [base]
By how many times does aerobic respiration exceed fermentation as a yield?
>>> soluzione
By about fifteen times: some thirty energy units per molecule of glucose against two.
:::

::: esercizio Oxygen to oxidise [avanzato]
How much oxygen is needed to oxidise 1.0×10¹⁵ kilograms of ferrous oxide?
>>> soluzione
It takes 16 grams of oxygen for every 144 of oxide, that is, a factor of 0.111: the answer is 1.1×10¹⁴ kilograms.
:::

::: esercizio Planet X [avanzato]
Assess the oxygen of planet X as a biosignature.
>>> soluzione
A weak indication: the oxygen is abundant but the methane is absent, so the disequilibrium is missing; the high carbon dioxide and the star active in the ultraviolet make photolysis plausible as an abiotic source.
:::

::: esercizio Planet Y [avanzato]
Assess the oxygen of planet Y as a biosignature.
>>> soluzione
A strong indication: oxygen and methane coexist although they react with each other over short times, so both require active sources; the star similar to the Sun makes photolysis a less effective abiotic source.
:::

::: esercizio Absence of oxygen [medio]
Is a planet devoid of oxygen devoid of life?
>>> soluzione
No: the sinks can consume all the oxygen produced, as on Earth before 2.45 billion years ago, or else the biosphere can be entirely anaerobic.
:::
