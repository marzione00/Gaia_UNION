---
id: m12
titolo: The probability of contaminating the neighbour
sottotitolo: From the bioburden to the probability of growth
tipo: stima
livello: applica
minuti: 55
luogo: minore:grotta
concetti: forward contamination; bioburden; special regions; planetary protection
fonti: register of the collection of {{colonia}}, calculation of the risk; Book of the galaxy, chapter “Panspermia and planetary protection”, section Planetary protection
c-albp: 100*albedo
---

The cave at twenty metres of depth, where the second exposure rack is found, houses the session on the calculation of the risk, because its data on survival enter the estimate.

## The chain of factors {#catena}

The probability that a flight contaminates the biosphere of the neighbouring planet is decomposed into the product of independent factors, each estimable separately.

| Factor | Meaning | Value adopted |
|---|---|---|
| spores put on board | bioburden after the sterilisation | 30 |
| fraction that survives the flight | dose accumulated negligible | 1 |
| fraction released into the environment | detachment from the surfaces at the contact | 0.01 |
| fraction that reaches liquid water | the basins are the objective of the flight | 0.3 |
| fraction that finds conditions of growth | temperature, nutrients, chemistry | 0.001 |
| fraction that establishes itself in competition | the local biosphere already occupies the niche | 0.01 |

The last row constitutes the least justifiable factor, because nobody knows the competition between organisms of different biospheres.

## The calculation {#conto}

The product of the six factors supplies the number of events of colonisation expected per flight:

$$N=30\times 1\times 0,01\times 0,3\times 0,001\times 0,01=9\times 10^{-7}.$$

With an expected number so much smaller than one, the probability of at least one event practically coincides with the expected number, and therefore about one chance in a million per flight.

| Number of flights | Expected number of events | Probability of at least one |
|---|---|---|
| 1 | 0.0000009 | one in a million |
| 100 | 0.00009 | one in eleven thousand |
| 10,000 | 0.009 | 0.9 per cent |
| 1,000,000 | 0.9 | 59 per cent |

The last row shows the behaviour of the cumulative risk: with a programme that is long enough the probability approaches certainty, and the threshold depends on the number of flights foreseen.

## The comparison with the requirement {#requisito}

The international requirement for the missions towards bodies with possible life fixes the probability of contamination per mission at one part in ten thousand. The local calculation gives one part in a million, that is, a hundred times better, and the difference supplies the margin on which the programme counts to cover the uncertainty of the factors.

| Comparison | Value |
|---|---|
| international requirement per mission | 0.0001 |
| local estimate per flight | 0.0000009 |
| margin | factor of 110 |
| number of flights before reaching the cumulative requirement | 110 |

The last row translates the margin into a number of flights, and the programme has accomplished fourteen of them: the margin stays ample for the moment.

## The uncertainty of the factors {#incertezza}

| Factor | Uncertainty estimated | Basis of the estimate |
|---|---|---|
| spores put on board | factor of 3 | sampling and process |
| fraction released | factor of 10 | trials of detachment in a laboratory |
| fraction that reaches water | factor of 2 | profile of the missions |
| fraction with conditions of growth | factor of 100 | analogy with the terrestrial extremophiles |
| fraction that establishes itself | factor of 100 | no data, conjecture |

The last two rows dominate the overall uncertainty, which therefore amounts to about four orders of magnitude: the result is to be read as an interval from one part in a hundred million to one part in ten thousand.

The upper extreme of the interval coincides with the international requirement, and this coincidence constitutes the reason why the programme maintains the most severe level of sterilisation. With three hundred spores instead of thirty the expected number would rise by ten times and the upper extreme would exceed the requirement, so the margin depends entirely on the bioburden put on board, that is, on the only factor that the programme controls.

| Bioburden | Expected number per flight | Upper extreme of the interval |
|---|---|---|
| 30 spores | 0.0000009 | 0.0001 |
| 300 | 0.000009 | 0.001 |
| 3,000 | 0.00009 | 0.01 |
| 300,000, that is, with no dry sterilisation | 0.009 | 1 |

The last row shows the result that justifies the requirement: with no dry sterilisation the upper extreme of the interval reaches certainty, so the contamination becomes possible instead of remote.

## Where the factors come from {#provenienza}

The notebook of calculation documents the origin of each factor, because an estimate of this kind is worth as much as the justification of its terms. Two factors rest on local measurements, two on analogies with the terrestrial literature, and two on conjectures declared as such.

| Factor | Origin | Degree of foundation |
|---|---|---|
| spores put on board | counting and process of sterilisation | local measurement |
| fraction released | trials of detachment on surfaces in a clean room | local measurement |
| fraction that reaches liquid water | profile of the missions towards the basins | calculation on the trajectory |
| fraction with conditions of growth | analogy with the distribution of the terrestrial extremophiles | analogy |
| fraction that establishes itself | no data | conjecture |

The last row is to be reported in every presentation of the estimate, because a conjecture expressed as a number assumes an appearance of precision that does not belong to it.

The trials of detachment that supply the third factor deserve a description. A known number of spores is applied on a sample of the external surface of the craft, it is subjected to the vibrations and the thermal excursions of a flight, and how many spores turn out to be transferred onto a surface of collection placed in contact is measured. The trials give a fraction between 0.3 and three per cent according to the material, and the value adopted, one per cent, corresponds to the mean weighted over the areas.

| Material of the surface | Fraction transferred at the contact |
|---|---|
| polished alloy of aluminium | 0.3 per cent |
| thermal coating | 3 |
| joints and gaskets | 2.5 |
| composite panels | 0.8 |
| mean weighted over the areas | 1.0 |

The second and the third row identify the parts on which the programme has concentrated the modifications, because the thermal coating and the gaskets contribute more than half of the total although they cover a fifth of the surface.

## The same estimate for the back contamination {#inversa}

The notebook reports a second calculation, less discussed than the first, which concerns the opposite risk: the transport of organisms from the basins of the neighbouring planet towards the colony and towards the bodies that the colony reaches. The structure of the calculation stays identical and the factors change, because the source is a biosphere instead of a sterilised vehicle.

| Factor | Meaning | Value adopted |
|---|---|---|
| organisms present on the material gathered | microbial mats of the basins | ten to the ninth per sample |
| fraction that survives the transport | containers at a controlled temperature | 0.5 |
| fraction released at the opening in an ordinary laboratory | sealing of the containers and procedures | 0.001 |
| fraction that finds conditions of growth | the colony offers water and nutrients | 0.1 |
| fraction that establishes itself in competition | the biosphere of the colony is terrestrial | 0.001 |

The fourth row constitutes the structural difference with respect to the forward calculation: an inhabited colony offers conditions of growth that are much better than a sterile planet, so that factor rises by a hundred times.

The product of the five factors gives fifty expected events of establishment per sample brought back, a number greater than one, and therefore the risk is to be treated as a certainty instead of as a probability. The result led to the decision that the programme considers the most important taken on the matter: the samples of the basins are not opened in the colony, but rather analysed inside sealed containers with instruments that operate from the outside, and no living sample enters the inhabited environments.

| Procedure | Expected events per sample |
|---|---|
| opening in an ordinary laboratory | 50 |
| opening in a hood with laminar flow | 5 |
| opening in a sealed container with manipulators | 0.05 |
| no opening, analysis from the outside | below 0.001 |

The last row describes the procedure adopted, and its adoption required instruments that measure through the walls of the container: optical spectroscopy, counting through the scattering of the light, measurement of the gases released.

The difference between the two calculations has a conceptual consequence that the register stresses. Classical planetary protection concentrates on the forward contamination, that is, on what we carry elsewhere, because in terrestrial history the back contamination concerned bodies with no ascertained life. Here the situation is reversed: the neighbouring planet houses a documented biosphere, so the greater risk concerns the inverse direction, and the international categories, built for the opposite case, supply little guidance. The programme has had to build its own procedures starting from the principles instead of from the recommendations.

| Aspect | Terrestrial situation | Local situation |
|---|---|---|
| life ascertained on the body of destination | none | yes, microbial mats |
| dominant risk | forward contamination | back contamination |
| guidance available in the categories | detailed | scarce |
| origin of the procedures | international recommendations | principles, applied locally |

The four rows together describe the position in which the programme finds itself, and Oluwaseun Bamidele considers it the reason why the documentation of the decisions counts as much as the decisions themselves: other colonies will find the same situation, and the register is what remains to be transmitted.

## Questions {#esercizi}

::: esercizio The structure of the calculation [base]
Why is the probability calculated as a product of factors?
>>> soluzione
Because the contamination requires all the events to happen together: that the spores depart, survive, detach, reach the water, find conditions of growth and establish themselves.
:::

::: esercizio The cumulative risk [medio]
Why does the programme also calculate the risk over many flights?
>>> soluzione
Because the expected number of events grows in proportion to the flights: with a million flights the expected number reaches 0.9 and the probability of at least one event rises to 59 per cent, even if every single flight stays extremely safe.
:::

::: esercizio The factor that the programme controls [avanzato]
Why does the margin depend on the bioburden?
>>> soluzione
Because the other five factors depend on properties of the environment and of the organisms that the programme cannot modify, and two of them carry an uncertainty of a factor of a hundred each. The overall uncertainty amounts to four orders of magnitude, so the estimate is to be read as an interval that goes from one part in a hundred million to one part in ten thousand, and the upper extreme coincides with the international requirement. The bioburden is the only factor that the sterilisation modifies: passing from thirty to three hundred thousand spores, that is, giving up the dry sterilisation, the whole interval moves by four orders of magnitude and its upper extreme reaches certainty. The margin on which the programme counts to cover the ignorance of the other factors is therefore produced entirely by the treatment.
:::

## Sources {#fonti}

Register of the collection of {{colonia}}, calculation of the risk. Book of the galaxy, chapter “Panspermia and planetary protection”, section Planetary protection.
