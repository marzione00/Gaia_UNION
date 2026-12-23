---
id: m11
titolo: The column that separates the two hands
sottotitolo: Chromatography on a chiral stationary phase and mass spectrometry
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: enantiomeric excess; isovaline; properties of enantiomers; racemisation
fonti: D. C. Harris, Quantitative Chemical Analysis, 10th ed., ch. 24; D. P. Glavin, J. P. Dworkin, PNAS 106, 5487 (2009); Book of the galaxy, chapter “Chirality and homochirality”, section “The enantiomeric excess”
c-gr: g/9.81
---

The outpost east of {{colonia}} houses the analytical laboratory, built far from the settlement because trace analyses require filtered air and no traffic.

The central instrument is a chromatographic column thirty metres long, wound in a spiral twenty centimetres in diameter, which separates two molecules identical in everything but the hand.

## The principle {#principio}

Two enantiomers have the same physical properties, so no ordinary column separates them.

The separation requires the stationary phase to be itself chiral: then the two enantiomers form with it two diastereoisomeric complexes, which have different energies and therefore different residence times.

The difference in energy is small, of the order of a few tenths of a kilojoule per mole, and it translates into a difference in retention time of a few per cent.

The separation factor is

$$\alpha_s = \frac{t_2 - t_m}{t_1 - t_m} = \exp\left(\frac{\Delta\Delta G}{RT}\right) ,$$

where $t_m$ is the dead time of the column.

With $\Delta\Delta G = 0.50$ kilojoules per mole at 400 kelvins:

$$\alpha_s = \exp\left(\frac{500}{8.314 \times 400}\right) = \exp(0.150) = 1.162 .$$

A factor of 1.16 is sufficient, provided the column is efficient enough.

## The stationary phase {#fase}

The chiral phases used for amino acids belong to three families.

| Family | Mechanism | Suited to |
|---|---|---|
| amino acid derivatives bonded to polysiloxane | multiple hydrogen bonds | derivatised amino acids |
| modified cyclodextrins | inclusion in the cavity | small, rigid molecules |
| chiral crown ethers | coordination of the amino group | free amino acids |

The laboratory uses the first family, because it is the most robust and tolerates the high temperatures needed for the derivatised compounds.

The phase is a polymer with residues of an amino acid of a single form, and this is the source of the asymmetry.

## Why derivatisation is needed {#derivati}

Amino acids have an acid group and a basic one, so in ordinary conditions they exist as double ions, not very volatile.

A gas chromatograph requires the molecules to pass into the gas phase without decomposing, so a preliminary transformation is needed.

The standard derivatisation covers both groups: the carboxyl becomes an ester, the amino group an amide.

| Step | Reagent | Group modified |
|---|---|---|
| esterification | isopropanol with acid | carboxyl |
| acylation | trifluoroacetic anhydride | amino |

The delicate point is that the reagents must be achiral: a chiral reagent would turn the two enantiomers into two diastereoisomers with different yields, falsifying the ratio measured.

The laboratory checks every batch of reagents on a certified racemate before using it on the samples.

## The detector {#rivelatore}

At the outlet of the column the mass spectrometer identifies and quantifies.

The molecule is fragmented, and the fragments are separated by mass-to-charge ratio. For derivatised isovaline the diagnostic fragment has mass 168.

Quantification uses selected ion monitoring, that is, recording only the fragment of interest instead of the complete spectrum, which improves the signal-to-noise ratio by a factor of a hundred.

| Mode | Detection limit for isovaline |
|---|---|
| complete spectrum | 50 picograms |
| selected ions | 0.5 picograms |

Half a picogram corresponds to about $2.5\times10^{9}$ molecules, and this sensitivity is what makes it possible to work on the micrograms of extract that an ice sample provides.

## How the result is read {#lettura}

The chromatogram shows two peaks, and the excess is calculated from the areas.

For an ice sample from the exposed plain, the areas measured were 48,720 and 46,180 arbitrary units.

$$ee = \frac{48{,}720 - 46{,}180}{48{,}720 + 46{,}180} = \frac{2540}{94{,}900} = 0.0268 = 2.68 \ \% .$$

The uncertainty comes from the integration of the peaks, and is of the order of 0.3 per cent absolute when the two peaks are well resolved.

The resolution between the peaks is measured with

$$R = \frac{2(t_2 - t_1)}{w_1 + w_2} ,$$

where $w$ are the widths at the base. With times of 18.42 and 18.91 minutes and widths of 0.22 and 0.24 minutes:

$$R = \frac{2 \times 0.49}{0.46} = 2.13 .$$

A resolution above 1.5 guarantees peaks separated at the base, so 2.13 is comfortable.

## The causes of error {#errori}

The laboratory keeps a list, drawn from seven years of work.

**The column ages.** The stationary phase degrades, the peaks broaden and the resolution falls. Below 1.5 the column has to be replaced.

**The reagents vary.** A batch contaminated by chiral traces introduces an apparent excess.

**Coelution.** A different compound that comes out at the same time as one of the two peaks swells its area. It is recognised by comparing the mass spectrum of the peak with that of the standard.

**Integration.** Asymmetrical peaks give areas that depend on the integration criteria, and this is the most insidious error because it stays invisible.

**Racemisation during derivatisation.** Esterification takes place hot in an acid environment, conditions that can racemise ordinary amino acids. For isovaline the problem does not arise, and this is one more reason to prefer it.

## Questions {#esercizi}

::: esercizio The separation factor [base]
Calculate the separation factor for a difference in energy of 0.30 kilojoules per mole at 400 kelvins.
>>> soluzione
$\alpha_s = \exp(300/(8.314 \times 400)) = \exp(0.0902) = 1.094$.
:::

::: esercizio The resolution at the limit [medio]
An aged column gives times of 18.40 and 18.88 minutes with widths of 0.34 and 0.38 minutes. Can the column still be used?
>>> soluzione
$R = 2 \times 0.48/(0.34+0.38) = 0.96/0.72 = 1.33$. The value is below 1.5, so the peaks are not separated at the base and the areas depend on the integration. The column has to be replaced.
:::

::: esercizio The chiral reagent [avanzato]
Explain why a derivatisation reagent contaminated with traces of a chiral substance produces an apparent excess, and estimate how much a contamination of one per cent can falsify the result.
>>> soluzione
A chiral reagent reacts with the two enantiomers at different rates, because the transition states are diastereoisomeric instead of mirror images. If the yield differs between the two forms, the ratio of the areas after derivatisation is no longer the ratio in the sample.
:::
