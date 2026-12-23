---
id: m18
titolo: The limits of remote spectroscopy
sottotitolo: What an antenna cannot say
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:masso
concetti: spectral lines; rotational spectroscopy; census of interstellar molecules; molecular transitions; molecular cloud
fonti: C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, chapters 1 and 4; B. A. McGuire, 2021 Census of Interstellar Molecules, Astrophysical Journal Supplement 259 (2022) 30; L. E. Snyder et al., A Rigorous Attempt to Verify Interstellar Glycine, Astrophysical Journal 619 (2005) 914-930; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, chapters 1, 4 and 6; Book of the galaxy, chapter “Elements and molecules of life in space”, section “Recognising molecules from a distance”
---

## What the method does well {#bene}

Rotational spectroscopy identifies chemical species thousands of light years away, measures their abundance, temperature and velocity, and does so with a precision that no other remote technique reaches.

The confirmed identifications are almost three hundred, and none has been disproved when the criteria were applied correctly.

This module lists what the method leaves out.

## First limit: symmetrical molecules {#simmetriche}

A molecule without a permanent dipole moment has no rotational spectrum.

The category includes extremely important species: molecular hydrogen, molecular nitrogen, carbon dioxide, methane, acetylene, benzene.

| Molecule | Dipole | Observable by rotation |
|---|---|---|
| H₂ | nil | no |
| N₂ | nil | no |
| CO₂ | nil | no |
| CH₄ | nil | no |
| C₂H₂ | nil | no |
| CO | 0.11 debye | yes |
| H₂O | 1.85 debye | yes |
| HCN | 2.98 debye | yes |

The first part of the table is made up of molecules that the census sees only in other ways: in infrared absorption in the ices, or in vibrational transitions in hot gas.

Molecular nitrogen, the probable main reservoir of the nitrogen of the clouds, remains without direct observations in any cold cloud.

## Second limit: the sensitivity depends on the dipole {#dipolo}

Among the observable molecules, the intensity of the lines grows with the square of the dipole moment.

Carbon monoxide, with a dipole of 0.11 debye, emits weakly per molecule, and is easily observed only because it is extremely abundant.

A species with a dipole of 3 debye emits seven hundred times more per molecule, so it is detected at concentrations seven hundred times smaller.

The census is therefore unbalanced: very polar molecules are over-represented, and those of low polarity are invisible even when they abound.

## Third limit: the solid phase {#solida}

The molecules frozen on the grains do not rotate, so they emit no rotational lines.

In cold clouds most of the material is frozen, so rotational spectroscopy sees the minority that stays in the gas.

Infrared measurements of the ices fill the gap and have three disadvantages: they require a hot source behind the cloud, they have a much lower spectral resolution, and the vibrational bands are broad and overlap, so they distinguish the classes of bonds instead of the single species.

## Fourth limit: the angular resolution {#angolare}

A single antenna mixes everything that lies in its beam.

For the outpost’s antenna, fifty-five seconds of arc at 115 gigahertz correspond, at the distance of the nearby cloud, to 0.11 light years, that is, to a region that contains many different structures.

The abundances measured are therefore weighted averages over heterogeneous regions, and a strong signal coming from a small region is indistinguishable from a weak, diffuse one.

## Fifth limit: the conversion into abundance {#conversione}

The intensity of a line depends on three things together: how many molecules there are, at what temperature they are, and how optically thick the line is.

The last point is the most insidious. If the line is so intense that it absorbs its own emission, the intensity observed saturates and no longer grows with the abundance.

The check is made by observing the rare isotope of the same species, for example carbon monoxide with carbon-13, whose abundance is seventy times smaller and whose line is therefore optically thin.

The ratio between the two intensities should be seventy, and in practice it is between five and twenty in the dense regions, which measures how saturated the main line is.

## What remains of the method {#resta}

Dag Sørensen sums up the assessment in three points.

**The method is irreplaceable for what it does.** No alternative identifies chemical species at those distances.

**The method has a partial and known field of view.** The five limits can all be quantified, and the corrections are applied.

**The method has to be integrated.** The ices require the infrared, the structure requires interferometry, symmetrical molecules require absorption techniques, and definitive confirmations require samples.

The last point explains why the question of glycine was settled by probes instead of by antennas.

## The boulder {#masso}

The module is held near the erratic boulder of the eastern plain, which Mira Kovač uses for a last observation.

The boulder is a carbonaceous chondrite of 1.4 tonnes, the largest found on the planet, and it was discovered because it stands out on a plain of pale regolith.

No observation at a distance could have said what it contained. It took an expedition, a core drill and six months of analysis.

The general observation is that remote techniques narrow the field and definitive conclusions require contact, and this is the reason why sample-return missions are worth their cost.

## Questions {#esercizi}

::: esercizio The invisible molecules [medio]
Why has molecular nitrogen never been observed in a cold cloud?
>>> soluzione
Because it is symmetrical and has no permanent dipole moment, so it has no rotational spectrum. The alternative techniques cannot be applied to the conditions of a cold cloud.
:::

::: esercizio The weight of the dipole [avanzato]
How much easier is it to detect a molecule with a dipole of 3 D than one of 0.11 D, at equal abundance?
>>> soluzione
The intensity grows with the square of the dipole, so the ratio is $(3/0.11)^2 = 744$, that is, about seven hundred times.
:::

::: esercizio The saturated line [avanzato]
How does one recognise that a line is optically thick?
>>> soluzione
By comparing it with the line of the rare isotope of the same species. The ratio of the intensities should equal the ratio of the isotopic abundances, about seventy; much smaller values indicate saturation of the main line.
:::

::: esercizio Remote and direct [base]
Why was the question of glycine settled by probes instead of by antennas?
>>> soluzione
Because mass spectrometry on samples counts the molecules directly, without the problems of spectral coincidence, saturation and spatial mixing that afflict observation at a distance.
:::
