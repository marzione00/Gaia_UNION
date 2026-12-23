---
id: m10
titolo: The seals that kept cracking
sottotitolo: A problem of molecular structure solved by changing skeleton
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: polymer; conformation; geometric isomerism; carbon chain; alkene; functional group
fonti: F. W. Billmeyer, Textbook of Polymer Science, 3rd edition, Wiley, 1984, chapters 2, 6 and 10; T. W. G. Solomons, C. B. Fryhle, S. A. Snyder, Organic Chemistry, 12th edition, Wiley, 2016, chapter 10; M. E. Dry, The Fischer-Tropsch Process: 1950-2000, Catalysis Today 71 (2002) 227-241; Book of the galaxy, chapter “Organic chemistry and carbon skeletons”, section “Typical reactions”
---

## The problem {#problema}

The seals of the hatches of the mine of {{colonia}} work astride two environments: inside the module, at twenty degrees and full pressure; outside, at {{Tc|1}} degrees and {{pBar|4}} bars.

The first seals were of polyethylene, produced by Rafael Pires’s department with the monomer from the synthesis plant. After four months they began to crack, always in the same position: the outer fold, the one that flexes every time the hatch opens.

The count of the cycles confirmed it. The seals gave way after between three and four thousand opening cycles, against the hundred thousand required by the specification.

## The first diagnosis {#prima}

Rafael suspected a production defect, and checked it on the test pieces.

The polyethylene produced had a density of 0.955 grams per cubic centimetre, that is, it was of the high-density type, with linear chains and few branches. The measurement of the mean molecular mass gave 180,000, in the right interval. The crystallinity, measured by differential calorimetry, was seventy-three per cent.

None of the three numbers was anomalous for a high-density polyethylene. The material was what it was supposed to be, and it gave way all the same.

## The second diagnosis {#seconda}

The key was the glass transition temperature, that is, the temperature below which the polymer chains lose the freedom to rotate about their single bonds and the material becomes rigid and brittle.

For polyethylene the glass transition falls at around minus a hundred and twenty degrees, that is, well below the working temperature: the material ought to be flexible.

The measurement on the test piece, however, concerned the behaviour of the crystalline part instead of the glass transition. In a high-density polyethylene seventy-three per cent of the mass is crystalline, and the crystals are rigid at any temperature below melting. The flexibility comes from the twenty-seven per cent that is amorphous, and at minus forty-five degrees that amorphous fraction is too small to absorb the deformation.

The result is a brittle fracture that starts from the edges of the crystals and spreads.

## The solution through structure {#struttura}

The remedy required reducing the crystallinity, and the crystallinity of a polymer depends on the regularity of its chain.

Three ways were possible, and all consist in making the chain less regular.

**Branching**, by producing low-density polyethylene instead of high-density. The branches prevent the packing, and the crystallinity falls to forty or fifty per cent. It requires a different polymerisation process, at high pressure, which the plant did not have.

**Copolymerising**, that is, inserting into the chain a different monomer that interrupts its regularity. By inserting two or three per cent of 1-octene one obtains a linear low-density polyethylene, with a crystallinity of forty-five per cent, using the same process with the addition of a comonomer.

**Changing polymer**, by moving to an elastomer, that is, to a material that is cross-linked and amorphous by construction. It requires a monomer with two double bonds, which the plant did not produce.

The second was chosen, because 1-octene already appears in the alkene fraction of the Fischer-Tropsch synthesis and it was enough to separate it.

## The result {#risultato}

The copolymer with 2.5 per cent of 1-octene gave these numbers.

| Property | high-density polyethylene | copolymer with octene |
|---|---|---|
| density (g/cm³) | 0.955 | 0.920 |
| crystallinity (%) | 73 | 44 |
| elongation at break at −45 °C (%) | 12 | 310 |
| cycles before breaking | 3,500 | over 100,000 |
| melting temperature (°C) | 134 | 122 |

The elongation at break, which is the decisive quantity, went from twelve to three hundred and ten per cent: the material stopped being brittle.

The price is the melting point, down by twelve degrees, and the rigidity, down by about forty per cent. For seals both losses are acceptable; for pressure pipes they would weigh too much, and those stay in high-density polyethylene.

## Why octene {#ottene}

The choice of the comonomer deserves a note, because the skeleton notebook gives it as an example of structural reasoning.

A comonomer interrupts the crystallinity more, the longer the branch it introduces. 1-octene, on polymerising, leaves hanging from the main chain a hexyl group of six carbon atoms, long enough to prevent the packing.

Shorter comonomers are less effective: 1-butene leaves an ethyl hanging, and for the same percentage reduces the crystallinity less. Longer comonomers are more effective and harder to separate from the fraction.

The sum that Rafael presented to the meeting: to obtain a crystallinity of forty-five per cent one needs 6 per cent of 1-butene, 3.5 of 1-hexene, or 2.5 of 1-octene. Octene requires the smallest quantity, and separating it from the fraction costs as much as separating hexene.

## What changed in the department {#cambio}

The episode produced two changes.

The first is the introduction of the measurement of elongation at break at the working temperature on every new material, instead of at room temperature. The previous specification asked only for tensile strength, which high-density polyethylene satisfied.

The second is the systematic separation of the linear alkenes from the fraction, which until then were hydrogenated together with the rest. The department now has a stock of them, and uses them as comonomers for three different materials.

Rafael notes in the notebook that the problem was solved by changing the shape of the skeleton instead of the chemistry, and that this is the typical case in materials science: the composition stays almost the same, and the structure decides.

## The department’s three materials {#tre}

After the episode the department standardised on three materials, and the table explains which goes where.

| Material | Crystallinity (%) | Minimum working temperature (°C) | Where it is used |
|---|---|---|---|
| high-density polyethylene | 73 | −10 | pressure pipes, tanks |
| ethene-octene copolymer | 44 | −60 | seals, flexible pipes |
| polypropylene | 55 | +0 | rigid bodies, internal fittings |

Polypropylene has the highest working limit of the three, and the reason is its glass transition temperature, which falls at around zero degrees. Below that value the material is glassy and brittle, whatever its crystallinity.

The difference between polyethylene and polypropylene is instructive. Both are polyolefins, obtained by addition to a double bond, and they differ by one pendant methyl every two atoms of chain. That methyl hinders the rotation about the bonds of the main chain, and raises the glass transition by a hundred and twenty degrees.

Rafael points out that the consequence is a design rule: everything that flexes outside the modules, on {{pianeta}}, is made of the copolymer, high-density polyethylene goes in insulated trenches, and polypropylene stays inside.

## The tests the department carries out {#prove}

Every new material goes through six tests, in this order.

**Density**, which gives a quick estimate of the crystallinity for polyolefins.

**Differential calorimetry**, which gives the melting temperature, the glass transition temperature and the crystallinity by integrating the melting peak.

**Tension at room temperature**, which gives modulus, breaking load and elongation.

**Tension at the minimum working temperature**, which is the test that the episode of the seals introduced.

**Cyclic flexing**, which simulates use, with at least ten thousand cycles at the working temperature.

**Accelerated ageing under ultraviolet**, six hundred hours with lamps calibrated on the local flux.

The first three were already being made, the last three were added after as many episodes, and the skeleton notebook gives beside each of them the date and the reference to the page of the episode that motivated it.

## Questions {#esercizi}

::: esercizio The amorphous fraction [base]
Why does a polyethylene with seventy-three per cent crystallinity become brittle at low temperature?
>>> soluzione
Because the flexibility comes from the amorphous fraction, which at that crystallinity is only twenty-seven per cent. At low temperature that fraction is too small to absorb the deformation, and the fracture starts from the edges of the crystals.
:::

::: esercizio The three ways [medio]
Which three ways exist of reducing the crystallinity of a polyethylene, and why was the second chosen?
>>> soluzione
Branching with a high-pressure process, copolymerising with a different monomer, or moving to a cross-linked elastomer. Copolymerisation was chosen because it used the same process and a comonomer already present in the alkene fraction.
:::

::: esercizio The length of the comonomer [avanzato]
Why is 1-octene more effective than 1-butene for the same percentage?
>>> soluzione
Because it leaves hanging from the main chain a group of six atoms instead of two, and a longer branch hinders more the packing of the chains in the crystal lattice.
:::

::: esercizio The price paid [medio]
What was lost by moving to the copolymer, and why does the choice for pressure pipes remain different?
>>> soluzione
Twelve degrees of melting point and about forty per cent of the rigidity were lost. For pressure pipes rigidity is the decisive property, so they stay in high-density polyethylene.
:::
