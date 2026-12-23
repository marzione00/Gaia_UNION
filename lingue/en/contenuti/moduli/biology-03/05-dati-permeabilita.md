---
id: m05
titolo: The permeability measurements
sottotitolo: How much a membrane leaks, and what difference the lipid makes
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: membrane permeability; bilayer; fatty acids; phospholipids; concentration gradient; vesicle
fonti: A. D. Bangham, M. M. Standish, J. C. Watkins, Diffusion of Univalent Ions across the Lamellae of Swollen Phospholipids, Journal of Molecular Biology 13 (1965) 238-252; D. W. Deamer, The First Living Systems: A Bioenergetic Perspective, Microbiology and Molecular Biology Reviews 61 (1997) 239-261; B. Alberts et al., Molecular Biology of the Cell, 7th edition, Norton, 2022, chapters 10 and 11; Book of the galaxy, chapter “Membranes and protocells”, section “Crossing the membrane: permeability and Fick’s law”
---

## The method {#metodo}

Permeability is measured by loading the vesicles with a substance and following its exit over time.

A suspension is prepared in the presence of the substance, then the vesicles are separated from the medium with a gel column, and the internal concentration is measured at intervals.

The internal concentration falls exponentially:

$$c(t) = c_0 e^{-t/\tau} , \qquad \tau = \frac{V}{PS} ,$$

with $P$ the permeability, $S$ the surface and $V$ the volume of the vesicle.

For a spherical vesicle of radius $r$ the ratio $V/S$ is $r/3$, so

$$\tau = \frac{r}{3P} .$$

## The station’s data {#dati}

The table gives the characteristic times measured on vesicles 2 micrometres in diameter, at 25 degrees.

| Solute | Fatty acids (s) | Phospholipids (s) | Ratio |
|---|---|---|---|
| water | 0.0022 | 0.0067 | 3.0 |
| glycerol | 1.4 | 310 | 221 |
| ribose | 24 | 4,200 | 175 |
| glucose | 52 | 9,800 | 188 |
| potassium ion | 1,900 | 3.3×10⁷ | 17,000 |
| adenosine monophosphate | 4,600 | over 10⁸ | over 20,000 |

The column of the ratio shows the central fact: a fatty acid membrane leaks much faster than a phospholipid one, and the difference grows with the charge and the size of the solute.

## The reasons for the difference {#perche}

Three causes, in increasing order of importance.

**The thickness.** A membrane of single-tailed fatty acids is about 3 nanometres thick, one of double-tailed phospholipids about 4.5. The permeability of a homogeneous slab is inversely proportional to its thickness, so this cause, by itself, is worth a factor of one and a half.

**The disorder.** Fatty acid molecules continually enter and leave the bilayer, with residence times of milliseconds, against the hours of a phospholipid. A membrane that keeps reshuffling lets more through.

**The defects.** Fatty acid vesicles have transient defects, that is, pores that open and close, through which ions too can pass.

## The compromise of protocells {#compromesso}

The data describe a compromise that the module with the dialogue takes up again.

A permeable membrane lets nutrients in without any need for transporters, which is an enormous advantage for a protocell that has no proteins.

The same permeability lets out everything the protocell produces, so it prevents it from accumulating products and maintaining gradients.

| Characteristic | Fatty acid membrane | Phospholipid membrane |
|---|---|---|
| nutrients enter by themselves | yes | no |
| products stay inside | no | yes |
| lasting ion gradients | no | yes |
| growth by spontaneous addition | yes | very slow |
| a transport apparatus is needed | no | yes |

The two columns describe two incompatible strategies, and the passage from one to the other is one of the great open problems of the origin of life: a transport apparatus is needed before the membrane can be closed, and the apparatus requires a closed membrane in order to be built.

## The measurements on the vesicles of the pools {#pozze}

Anselm Weiss has measured the permeability of the vesicles collected in the pools, using glycerol as a probe.

| Pool | Mean diameter (μm) | Characteristic time (s) | Permeability (cm/s) |
|---|---|---|---|
| second terrace | 3.1 | 1.8 | 2.9×10⁻⁵ |
| side pools | 5.4 | 2.6 | 3.5×10⁻⁵ |
| dried pools | 8.2 | 1.1 | 1.2×10⁻⁴ |
| reference, pure oleic acid | 2.0 | 1.4 | 2.4×10⁻⁵ |

The values of the first two rows coincide with that of the reference to within fifty per cent, so the vesicles of the pools are made of simple fatty acids.

The third row is different, with a permeability four times greater, and the analysis showed that those vesicles contain a fraction of branched hydrocarbons that disorder the bilayer.

The datum is consistent with the origin: dried pools also concentrate the molecules that do not form membranes, and these are incorporated in the bilayer and make it worse.

## The comparison with the colony’s membranes {#colonia}

The same measurements apply to the technical membranes of the plant, and the comparison makes clear how different the two families are.

| Membrane | Active thickness | Permeability to water (cm/s) | Rejection of salts |
|---|---|---|---|
| fatty acid vesicle | 3 nm | 1.5×10⁻² | none |
| phospholipid vesicle | 4.5 nm | 5×10⁻³ | almost total |
| cell membrane with aquaporins | 7 nm | 5×10⁻² | almost total |
| reverse osmosis membrane | 100 nm | 3×10⁻⁴ | 99.5% |
| nanofiltration membrane | 150 nm | 2×10⁻³ | 60% |

The column of the rejection is the one that counts for {{colonia}}, and in the two technical rows it shows the compromise that every artificial membrane incorporates: the more water it lets through, the less it retains the salts.

The third row gets round it. Aquaporins let water through and block ions completely, because their channel is as narrow as a water molecule and has charges arranged so as to repel protons and ions.

The channel is two nanometres long and 0.3 wide, and water passes through it in single file, one molecule at a time, at a rate of three billion molecules per second.

Jun-ho Pak has for years been following the attempts to build artificial membranes with incorporated aquaporins, and the station’s register gives the laboratory results: permeabilities ten times those of ordinary membranes, for the same rejection, with the problem of durability, because the proteins degrade in weeks.

## Why the measurement has to be repeated at different temperatures {#temperature}

The permeabilities of the table hold at twenty-five degrees, and on {{pianeta}} almost nothing is at twenty-five degrees.

The dependence on temperature follows an Arrhenius law:

$$P(T) = P_0 e^{-E_a/RT} ,$$

with an activation energy that is between 30 and 60 kilojoules per mole according to the solute and the membrane.

With 40 kilojoules per mole, on passing from 25 to 68 degrees the permeability is multiplied by

$$\frac{P_2}{P_1} = \exp\left[\frac{40{,}000}{8.314}\left(\frac{1}{298} - \frac{1}{341}\right)\right] = \exp(2.03) = 7.6 .$$

A factor of over seven is considerable, and explains why the vesicles of the hottest pools lose their contents in fractions of a second.

The datum has a consequence for the report on the hot-spring field: the hot pools form vesicles that retain nothing small, and the colder ones alone keep their contents long enough for something to be able to happen.

## Questions {#esercizi}

::: esercizio The characteristic time [medio]
Calculate the characteristic time of loss for a vesicle 2 μm in radius with a permeability of $3.0\times10^{-5}$ cm/s.
>>> soluzione
$\tau = r/(3P) = 2.0\times10^{-4}/(3 \times 3.0\times10^{-5}) = 2.2$ seconds, with the radius and the permeability both expressed in centimetres and centimetres per second.
:::

::: esercizio The factor of the thickness [avanzato]
Why is the thickness by itself not enough to explain the difference in permeability?
>>> soluzione
Because the flow through a slab is inversely proportional to the thickness, so passing from 3 to 4.5 nanometres reduces it by one and a half times. The ratios measured, from a hundred to over twenty thousand, come from the disorder of the tails and from the transient defects.
:::

::: esercizio The compromise [medio]
Why is a permeable membrane at once an advantage and a limit for a protocell?
>>> soluzione
Because it lets nutrients in without any need for transporters, which a protocell does not have, and lets products out, preventing it from accumulating them and from maintaining gradients.
:::

::: esercizio The dried pools [avanzato]
Why do the vesicles of the dried pools leak four times more than the others?
>>> soluzione
Because they contain branched hydrocarbons, concentrated by the evaporation together with the fatty acids, which insert themselves in the bilayer and disorder its packing, increasing the permeability.
:::
