---
id: m11
titolo: The microscope and its limits
sottotitolo: What each instrument shows, and what it adds
tipo: strumento
livello: applica
minuti: 40
luogo: sito:stazione
concetti: optical microscopy; electron microscopy; resolving power; orders of magnitude; cell theory
fonti: E. Abbe, Beiträge zur Theorie des Mikroskops, Archiv für mikroskopische Anatomie 9 (1873) 413-468; E. Ruska, The Development of the Electron Microscope, Reviews of Modern Physics 59 (1987) 627-638; E. Betzig et al., Imaging Intracellular Fluorescent Proteins at Nanometer Resolution, Science 313 (2006) 1642-1645; B. Alberts et al., Molecular Biology of the Cell, 7th edition, Norton, 2022, chapters 1, 9 and 11; Book of the galaxy, chapter “Cells, scale and surface”, section “A scale of sizes”
---

## The diffraction limit {#diffrazione}

An optical microscope does not distinguish two points closer than about half the wavelength used.

The reason is diffraction: the image of a point, formed by a lens, is a small disc of finite size, and two overlapping discs look like one.

Abbe’s criterion quantifies the limit:

$$d = \frac{\lambda}{2\,\mathrm{AN}} , \qquad \mathrm{AN} = n\sin\theta ,$$

where the numerical aperture depends on the refractive index of the medium between sample and objective and on the half-angle of collection.

Air has index 1.00, so the maximum numerical aperture in air is just under 1. Immersion oil has index 1.52, and with it one reaches 1.4.

| Condition | NA | Resolution at 550 nm |
|---|---|---|
| 10× objective, air | 0.25 | 1.10 μm |
| 40× objective, air | 0.65 | 0.42 μm |
| 100× objective, immersion | 1.40 | 0.20 μm |
| ultraviolet light, 250 nm | 1.40 | 0.089 μm |

The last row shows the second way of improving the resolution, that is, shortening the wavelength, and explains why ultraviolet microscopy existed before electron microscopy.

## What magnification does not do {#ingrandimento}

The distinction the station teaches first concerns magnification and resolution.

Magnification is the ratio of the size of the image to that of the object, and can be increased as much as one likes.

Resolution is the minimum distance between two points that can be told apart, and is fixed by physics.

Magnifying beyond the resolution produces a large, blurred image, and the phenomenon is called empty magnification. The practical rule is that the maximum useful magnification is about a thousand times the numerical aperture, and therefore 1,400 for the best immersion objective.

A microscope that declares two thousand magnifications with an objective of numerical aperture 0.65 magnifies three times more than it should.

## The electron microscope {#elettronico}

Electrons have a wavelength that depends on their energy, according to de Broglie’s relation $\lambda = h/p$.

An electron accelerated through a potential difference $V$ acquires energy $eV$, and its wavelength, in the non-relativistic approximation, is

$$\lambda = \frac{h}{\sqrt{2 m e V}} .$$

For $V = 100$ kilovolts one obtains 3.88 picometres, which the relativistic correction brings to 3.70.

The diffraction limit would therefore be of the order of picometres, and in practice the aberrations of the magnetic lenses bring it to around 0.1 nanometres.

Two families of instruments use this principle.

**Transmission.** The electrons pass through an extremely thin section of the sample, under a hundred nanometres, and the image shows the internal structure with a resolution of up to 0.1 nanometres.

**Scanning.** A thin beam runs over the surface and the emitted electrons are collected. The image shows the surface in relief, with a resolution of around a nanometre.

## What each instrument adds {#aggiunge}

The point that the register of scales underlines is that every technique modifies the sample, and that knowing the modification is part of knowing how to observe.

| Technique | Preparation | Typical artefact |
|---|---|---|
| optical, live | none | none, low resolution |
| optical with staining | fixation, dyes | shrinking of the cytoplasm, aggregation |
| fluorescence | labelling with fluorescent molecules | fading of the signal, non-specific binding |
| transmission electron | fixation, embedding, cutting, contrast with heavy metals | extraction of material, distortion of the membranes |
| scanning electron | dehydration, metal coating | grains of the coating, collapse of soft structures |

The most dangerous row is the last, as the module on the mistake has shown.

## The station’s instrument {#stazione}

The station of {{colonia}} has an optical microscope with four objectives, a fluorescence lamp with three filters, and a scanning electron microscope.

The configuration covers two intervals well, from 0.2 micrometres upwards with the optical one and from one nanometre upwards with the electron one, and leaves the internal structure uncovered.

Teodora Marchetti uses a device to fill part of the gap: fluorescence microscopy with specific labels, which leaves the resolution as it is and says where a molecule is found, with a precision of localisation better than the resolution.

The technique distinguishes, for example, whether the genetic material of a cell is concentrated in one region or diffuse, which is the difference between a eukaryote and a prokaryote, although it does not show the nuclear membrane.

## How a sample is prepared at the station {#preparazione}

The procedure of the station of {{colonia}} provides four routes, chosen according to the question.

**Fresh observation.** A drop of culture between slide and cover slip, observed at once. It shows movement, which is the quickest clue to vitality, and lasts a few minutes before the sample dries.

**Vital staining.** Two dyes together, one that enters all cells and one that enters only those with a damaged membrane. Under the fluorescence microscope living and dead cells appear in different colours, and the count gives the living fraction.

**Fixation and staining.** The sample is fixed with aldehyde, stained and mounted permanently. It loses movement and keeps its structure, and the preparations are archived.

**Preparation for the electron microscope.** Dehydration in alcohol of increasing concentration, critical-point drying with carbon dioxide, coating with gold. The procedure requires six hours and destroys the sample.

The table sums up what each route costs.

| Route | Time | What it shows | What it destroys |
|---|---|---|---|
| fresh | 2 min | movement, shape | nothing |
| vital staining | 20 min | living fraction | the sample |
| fixation | 2 h | structure, can be archived | movement and vitality |
| electron microscope | 6 h | surface in detail | everything |

Critical-point drying deserves a note, because it is the only step of the procedure that uses a concept from the chemistry chapter.

A biological sample dried in air collapses, because the surface tension of the water as it withdraws crushes the structures. When the sample is taken into liquid carbon dioxide and then beyond the critical point, the distinction between liquid and gas disappears, the interface vanishes and the surface tension becomes zero.

The sample therefore passes from the soaked state to the dry one without ever crossing an interface, and the structures stay standing.

## Questions {#esercizi}

::: esercizio Magnification and resolution [base]
What is the difference between magnification and resolution?
>>> soluzione
Magnification is the ratio of the dimensions of the image to those of the object and can be increased at will; resolution is the minimum distance between points that can be told apart and is fixed by diffraction. Magnifying beyond the resolution produces a large, blurred image.
:::

::: esercizio The numerical aperture [medio]
Why does immersion oil improve the resolution?
>>> soluzione
Because the numerical aperture is $n \sin\theta$, and oil has a refractive index of 1.52 instead of the 1.00 of air. The numerical aperture can therefore reach 1.4 instead of staying below 1.
:::

::: esercizio The wavelength of the electron [avanzato]
Calculate the wavelength of an electron accelerated at 100 kV, in the non-relativistic approximation.
>>> soluzione
$\lambda = h/\sqrt{2meV} = 6.626\times10^{-34}/\sqrt{2 \times 9.11\times10^{-31} \times 1.602\times10^{-19} \times 10^{5}} = 6.626\times10^{-34}/1.708\times10^{-22} = 3.88$ picometres.
:::

::: esercizio The station’s gap [medio]
Which interval stays uncovered by the station’s instruments, and what consequence does it have?
>>> soluzione
The internal structure of cells, which requires a transmission microscope. The consequence is that of an unknown sample one observes the outer shape, which many abiotic processes reproduce.
:::
