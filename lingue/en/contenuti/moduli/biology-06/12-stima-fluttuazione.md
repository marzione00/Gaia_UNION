---
id: m12
titolo: How much excess pure chance gives
sottotitolo: Statistical fluctuations and the size of the first replicating system
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: enantiomeric excess; homochirality; autocatalysis; racemic mixture
fonti: A. M. Shaw, Astrochemistry, §8.6; J. R. Taylor, An Introduction to Error Analysis, 2nd ed., ch. 10; Book of the galaxy, chapter “Chirality and homochirality”, section “Where the first asymmetry comes from”
c-gr: g/9.81
---

The meteorite fragment set in the marker stone along the northern track of {{colonia}} weighs six grams, and Emmerich Zoll uses it for an estimate that is done in one’s head.

The question is how much enantiomeric excess pure chance produces, and the answer depends on how many molecules are counted.

## The basic sum {#base}

If a chiral molecule forms from achiral reagents without chiral catalysts, each molecule has a probability of one half of being L and one half of being D.

On $N$ molecules, the difference between the two counts has an expected value of zero and a standard deviation of

$$\sigma_\Delta = \sqrt{N} .$$

The typical enantiomeric excess is therefore

$$ee_{\text{typ}} = \frac{\sqrt{N}}{N} = \frac{1}{\sqrt{N}} .$$

The formula says everything: the random excess falls as the square root of the number of molecules.

| N | typical ee |
|---|---|
| 100 | 10 % |
| 10⁴ | 1 % |
| 10⁶ | 0.10 % |
| 10¹² | 1.0×10⁻⁴ % |
| 10¹⁸ | 1.0×10⁻⁷ % |
| 6×10²³ | 1.3×10⁻¹¹ % |

The last row corresponds to one mole, that is, to macroscopic quantities, and shows that on a laboratory scale chance produces nothing measurable.

## What it means for the volume {#volume}

The sum becomes interesting when the number of molecules is translated into a volume.

A solution of amino acids with a concentration of $10^{-3}$ moles per litre contains

$$6.022\times10^{23} \times 10^{-3} \times 10^{-3} = 6.0\times10^{17} \ \text{molecules per cubic centimetre} .$$

The volume that contains a million molecules is therefore

$$V = \frac{10^{6}}{6.0\times10^{17}} = 1.7\times10^{-12} \ \text{cm}^3 ,$$

that is, a cube with a side of

$$l = (1.7\times10^{-12})^{1/3} = 1.2\times10^{-4} \ \text{cm} = 1.2 \ \mu\text{m} .$$

A volume of little more than a micrometre in side contains a million molecules and therefore has a typical random excess of 0.1 per cent.

| Side of the cube | Molecules contained | typical ee |
|---|---|---|
| 0.12 µm | 1.0×10³ | 3.2 % |
| 1.2 µm | 1.0×10⁶ | 0.10 % |
| 12 µm | 1.0×10⁹ | 3.2×10⁻³ % |
| 120 µm | 1.0×10¹² | 1.0×10⁻⁴ % |

The first row is remarkable: a volume of a tenth of a micrometre, comparable with a mineral pore or a small vesicle, has a typical random excess of three per cent.

## The link with amplification {#collegamento}

The sum by itself does not explain homochirality, because a random excess in a tiny volume vanishes as soon as that volume mixes with its neighbours.

The system therefore has to be compartmentalised, that is, the volume with the excess has to stay separate, and the amplification has to act before mixing wipes it out.

The comparison between the two times is the heart of the estimate.

The mixing time by diffusion over a distance $l$ is

$$t_{\text{mix}} \approx \frac{l^2}{6D} ,$$

with $D$ around $10^{-9}$ square metres per second for a small molecule in water.

For a micrometre:

$$t_{\text{mix}} = \frac{(10^{-6})^2}{6\times10^{-9}} = 1.7\times10^{-4} \ \text{s} .$$

Amplification requires, as the module with the demonstration shows, about nine characteristic times, and no amplification reaction known has characteristic times of tens of microseconds.

The conclusion is clear: in free solution the chance hypothesis does not work, because mixing is too rapid.

## Where the hypothesis can work {#dove}

For chance to be enough barriers are needed.

| Compartment | Size | Exchange time |
|---|---|---|
| lipid vesicle | 1 µm | hours or days |
| closed mineral pore | 0.1-10 µm | days or years |
| fluid inclusion in a crystal | 1-100 µm | millennia |
| droplet in an emulsion | 1-50 µm | minutes or hours |

The third row is the one of interest to Ingrid Halvorsen: fluid inclusions in crystals are volumes sealed for geological times, and they contain concentrated solutions.

An inclusion ten micrometres in side contains $6.0\times10^{8}$ molecules at the concentration assumed, so it has a typical random excess of $4.1\times10^{-5}$, that is, 0.0041 per cent.

The value is small, and the amplification has in compensation all the time it needs.

## The final estimate {#finale}

Putting the pieces together, the chance hypothesis requires three conditions.

**First condition.** A compartment small enough to have a useful fluctuation, that is, below a micrometre.

**Second condition.** An isolation long enough to allow the amplification, that is, days or more.

**Third condition.** An amplification mechanism that works in water, which is still to be found.

The first two are satisfied by the smallest fluid inclusions and by mineral pores; the third is the open problem that all the hypotheses share.

Zoll closes the lesson by observing that the estimate leaves the chance hypothesis unproved and indicates where to look for it, that is, in small, isolated and persistent volumes: exactly the minerals that the crystal deposit offers a few hours’ walk away.

## Questions {#esercizi}

::: esercizio The random excess [base]
How many molecules are needed for the typical random excess to fall below 0.01 per cent?
>>> soluzione
From $1/\sqrt{N} < 10^{-4}$ one obtains $N > 10^{8}$, that is, a hundred million molecules.
:::

::: esercizio The mixing time [medio]
How long does a molecule take to mix by diffusion over 10 micrometres, with $D = 10^{-9}$ square metres per second?
>>> soluzione
$t = (10^{-5})^2/(6\times10^{-9}) = 1.7\times10^{-2}$ seconds, that is, seventeen milliseconds. Even over ten micrometres mixing stays much faster than any amplification reaction known.
:::

::: esercizio The compromise [avanzato]
The random excess grows as the volume decreases, while amplification requires enough molecules to sustain a reaction. Discuss whether there is an optimal volume and what it depends on.
>>> soluzione
A volume that is too small contains few molecules, so the autocatalytic reaction proceeds with large fluctuations and can die out by chance before amplifying; a volume that is too large has a negligible initial excess.
:::
