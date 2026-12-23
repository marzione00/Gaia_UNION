---
id: m12
titolo: How much hydrogen cyanide a planet produces
sottotitolo: Estimate of the balance between lightning, radiation and hydrolysis
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: hydrogen cyanide; neutral atmosphere; steady value; first-order decomposition
fonti: A. M. Shaw, Astrochemistry, §8.2; R. Stribling, S. L. Miller, Origins of Life and Evolution of Biospheres 17, 261 (1987); Book of the galaxy, chapter “Miller-Urey and prebiotic synthesis”, sections “Which atmosphere” and “Producing is half the work: accumulation and decomposition”
c-gr: g/9.81
c-co2p: 100*co2
---

The fragment of iron meteorite lying beside the northern track of {{colonia}} serves Vittorio Salas as the starting point for an estimate that takes up an hour of lesson.

The question is how much hydrogen cyanide a planet produces, and how much of it accumulates.

## Why hydrogen cyanide in particular {#perche}

Hydrogen cyanide is the central reagent of prebiotic chemistry.

| Product | Role of hydrogen cyanide |
|---|---|
| amino acids | reagent of the Strecker synthesis |
| adenine and guanine | direct oligomerisation |
| cytosine and uracil | through cyanoacetylene |
| nucleotides | reagent of the cyanosulfidic network |
| lipids | precursors in the same network |

All the rows depend on the same molecule, so estimating its availability is estimating the budget of the whole chemistry.

## The production from lightning {#fulmini}

A lightning discharge heats its channel to temperatures of tens of thousands of kelvins, and the rapid cooling freezes in a high-temperature equilibrium composition, rich in reactive species.

The yield depends on the composition of the atmosphere.

| Atmosphere | Molecules of HCN per joule |
|---|---|
| methane and nitrogen | 10¹⁶ |
| carbon monoxide and nitrogen | 10¹⁵ |
| carbon dioxide and nitrogen | 10¹³ |

The energy dissipated by lightning on {{pianeta}} is estimated from the measured frequency, four discharges per square kilometre per year, and from the average energy per discharge, one gigajoule.

$$E = 4 \times 10^{9} \times 4\pi R^2 = 4\times10^{9} \times 4\pi (6.00\times10^{3})^2 = 1.81\times10^{18} \ \text{J/year} ,$$

with the surface in square kilometres and the radius of the planet, {{R|0}} kilometres.

With the local atmosphere, at {{co2p|1}} per cent of carbon dioxide, the yield is that of the last row, so

$$N = 1.81\times10^{18} \times 10^{13} = 1.81\times10^{31} \ \text{molecules/year} ,$$

that is,

$$n = \frac{1.81\times10^{31}}{6.022\times10^{23}} = 3.0\times10^{7} \ \text{mol/year} .$$

## The production from radiation {#radiazione}

A white star emits much more in the ultraviolet than the Sun, and the photochemistry of the upper atmosphere produces hydrogen cyanide starting from nitrogen and carbon compounds.

The ultraviolet flux below two hundred nanometres, measured by the observatory and averaged over the illuminated face, is 0.34 watts per square metre, against the 0.05 or so that the Earth receives from the Sun.

The efficiency of conversion into hydrogen cyanide, estimated from photochemical models for an atmosphere of this type, is about $2\times10^{-4}$ molecules per photon absorbed.

With an average energy per photon of $1.2\times10^{-18}$ joules, the flux of photons is

$$\Phi = \frac{0.34}{1.2\times10^{-18}} = 2.8\times10^{17} \ \text{photons/(m}^2 \cdot \text{s)} ,$$

and over the whole illuminated surface, that is, half of the planet,

$$N = 2.8\times10^{17} \times 2\pi R^2 \times 2\times10^{-4} \times 3.16\times10^{7} = 4.0\times10^{35} \ \text{molecules/year} .$$

The result, $6.6\times10^{11}$ moles per year, is about twenty-two thousand times greater than the contribution of lightning.

The conclusion is that on this planet radiation dominates. The yield assumed for the photochemistry is the least certain number of the estimate, and even a yield a thousand times lower would leave radiation in the lead.

## How much of it accumulates {#accumulo}

The total production is about $6.6\times10^{11}$ moles per year.

Hydrogen cyanide is hydrolysed in water with a half-life of about two years at ten degrees, so

$$k = \frac{\ln 2}{2} = 0.347 \ \text{years}^{-1} .$$

The volume of water available on {{pianeta}} is the critical point of the estimate, because the planet has abundant ice and only seasonal liquid water.

| Reservoir | Volume (km³) | Volume (L) |
|---|---|---|
| permanent ice | 2.1×10⁷ | 2.1×10¹⁹ |
| liquid water, seasonal maximum | 3.4×10⁴ | 3.4×10¹⁶ |
| pools of the sulfide plain | 12 | 1.2×10¹³ |

Using the seasonal maximum:

$$c_\infty = \frac{P}{k} = \frac{6.6\times10^{11}/3.4\times10^{16}}{0.347} = 5.6\times10^{-5} \ \text{mol/L} ,$$

that is, fifty-six micromoles per litre, a value close to the one measured in the full pools.

The value is surprisingly high, and the module discusses the reason in the next section.

## Why the number is high {#alto}

The comparison with the primitive Earth clarifies the result.

| Quantity | Primitive Earth | {{pianeta}} |
|---|---|---|
| production of HCN (mol/year) | about 10¹¹ | 6.6×10¹¹ |
| volume of liquid water (L) | 1.4×10²¹ | 3.4×10¹⁶ |
| steady-state concentration (mol/L) | 2×10⁻¹⁰ | 5.6×10⁻⁵ |

The difference of more than five orders of magnitude comes almost entirely from the denominator: this planet produces almost seven times more hydrogen cyanide and has forty thousand times less liquid water.

The moral of the estimate, which Salas repeats every year, is that for prebiotic chemistry having little water is an advantage.

A planet with global oceans dilutes everything; a planet with seasonal pools concentrates.

This is also the reason why terrestrial prebiotic chemistry has left the ocean in favour of pools, and why {{colonia}} studies the question where the pools are the only liquid water available.

## Questions {#esercizi}

::: esercizio The yield according to the atmosphere [base]
How many times more hydrogen cyanide does a lightning discharge produce in a methane atmosphere than in one of carbon dioxide?
>>> soluzione
A thousand times, from the ratio between 10¹⁶ and 10¹³ molecules per joule.
:::

::: esercizio The weight of the two contributions [medio]
If the photochemical yield were a hundred times lower than the one assumed, which of the two contributions would dominate?
>>> soluzione
The photochemical contribution would fall to $6.6\times10^{9}$ moles per year, that is, still two hundred times the $3.0\times10^{7}$ of lightning, which would remain secondary.
:::

::: esercizio The role of the volume [avanzato]
The estimate depends critically on the volume of liquid water. Discuss how the result would change by considering the pools alone, and which cautions that calculation requires.
>>> soluzione
Using the volume of the pools, $1.2\times10^{13}$ litres, and attributing the whole production to them, one would obtain a steady-state concentration of 0.16 moles per litre, almost four hundred times the maximum measured. The calculation is misleading, because it assigns to twelve cubic kilometres what falls on the whole planet, while almost all the hydrogen cyanide ends up on the ice.
:::
