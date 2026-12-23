---
id: m01
titolo: Chance in a finite population
sottotitolo: Variance of the frequency, parallel lines and fixation
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: genetic drift; effective population; variance of the frequency; fixation; loss of an allele; parallel lines; Wright-Fisher urn
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §21.5; M. Kimura, Nature 217, 624 (1968); Book of the galaxy, chapter “Genetic drift”, section “Chance in a finite population”
c-gr: g/9.81
---

The laboratory of {{colonia}} occupies two niches dug into the wall of the tube, and the register of the lines opens with the description of the model that the programme uses throughout.

## The sampling of the gametes {#campionamento}

A population of $N$ diploid individuals transmits $2N$ copies to the next generation, chosen at random among those available.

If the frequency of an allele is $p$, the number of copies in the next generation follows a binomial distribution with $2N$ trials and probability $p$.

::: legge Variance of the frequency through drift
$$\operatorname{Var}(p') = \frac{p(1-p)}{2N}, \qquad \sigma_p = \sqrt{\frac{p(1-p)}{2N}}$$
The expected frequency stays $p$, and its dispersion grows as the size decreases.
:::

| Size | σ with p = 0.5 | σ with p = 0.1 |
|---|---|---|
| 10 | 0.112 | 0.067 |
| 50 | 0.050 | 0.030 |
| 100 | 0.035 | 0.021 |
| 1,000 | 0.011 | 0.0067 |
| 10,000 | 0.0035 | 0.0021 |

The first row describes a population in which a frequency of one half can shift by eleven percentage points in a single generation, in one direction or the other.

The expected value stays unchanged, so drift is devoid of direction and shifts the frequencies without favouring any allele.

::: figura libro-binomiale
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[700,"frequency after one generation"],"y":[240,"probability"],"sx":480,"sy":1000,"xt":[[0,"0"],[0.25,"0.25"],[0.5,"0.5"],[0.75,"0.75"],[1,"1.0"]],"yt":[[0,"0"],[0.05,"0.05"],[0.1,"0.1"],[0.15,"0.15"],[0.2,"0.2"]]},{"t":"line","p":[128,250,128,249.8],"c":"force","w":3.5},{"t":"line","p":[152,250,152,248.9],"c":"force","w":3.5},{"t":"line","p":[176,250,176,245.4],"c":"force","w":3.5},{"t":"line","p":[200,250,200,235.2],"c":"force","w":3.5},{"t":"line","p":[224,250,224,213],"c":"force","w":3.5},{"t":"line","p":[248,250,248,176.1],"c":"force","w":3.5},{"t":"line","p":[272,250,272,129.9],"c":"force","w":3.5},{"t":"line","p":[296,250,296,89.8],"c":"force","w":3.5},{"t":"line","p":[320,250,320,73.8],"c":"force","w":3.5},{"t":"line","p":[344,250,344,89.8],"c":"force","w":3.5},{"t":"line","p":[368,250,368,129.9],"c":"force","w":3.5},{"t":"line","p":[392,250,392,176.1],"c":"force","w":3.5},{"t":"line","p":[416,250,416,213],"c":"force","w":3.5},{"t":"line","p":[440,250,440,235.2],"c":"force","w":3.5},{"t":"line","p":[464,250,464,245.4],"c":"force","w":3.5},{"t":"line","p":[488,250,488,248.9],"c":"force","w":3.5},{"t":"line","p":[512,250,512,249.8],"c":"force","w":3.5},{"t":"line","p":[260,250,260,249.9],"c":"force2","w":1.2},{"t":"line","p":[262.4,250,262.4,249.8],"c":"force2","w":1.2},{"t":"line","p":[264.8,250,264.8,249.7],"c":"force2","w":1.2},{"t":"line","p":[267.2,250,267.2,249.6],"c":"force2","w":1.2},{"t":"line","p":[269.6,250,269.6,249.3],"c":"force2","w":1.2},{"t":"line","p":[272,250,272,249],"c":"force2","w":1.2},{"t":"line","p":[274.4,250,274.4,248.5],"c":"force2","w":1.2},{"t":"line","p":[276.8,250,276.8,247.8],"c":"force2","w":1.2},{"t":"line","p":[279.2,250,279.2,246.9],"c":"force2","w":1.2},{"t":"line","p":[281.6,250,281.6,245.6],"c":"force2","w":1.2},{"t":"line","p":[284,250,284,244],"c":"force2","w":1.2},{"t":"line","p":[286.4,250,286.4,242],"c":"force2","w":1.2},{"t":"line","p":[288.8,250,288.8,239.6],"c":"force2","w":1.2},{"t":"line","p":[291.2,250,291.2,236.6],"c":"force2","w":1.2},{"t":"line","p":[293.6,250,293.6,233.1],"c":"force2","w":1.2},{"t":"line","p":[296,250,296,229.2],"c":"force2","w":1.2},{"t":"line","p":[298.4,250,298.4,224.9],"c":"force2","w":1.2},{"t":"line","p":[300.8,250,300.8,220.2],"c":"force2","w":1.2},{"t":"line","p":[303.2,250,303.2,215.4],"c":"force2","w":1.2},{"t":"line","p":[305.6,250,305.6,210.6],"c":"force2","w":1.2},{"t":"line","p":[308,250,308,206.1],"c":"force2","w":1.2},{"t":"line","p":[310.4,250,310.4,201.9],"c":"force2","w":1.2},{"t":"line","p":[312.8,250,312.8,198.5],"c":"force2","w":1.2},{"t":"line","p":[315.2,250,315.2,195.9],"c":"force2","w":1.2},{"t":"line","p":[317.6,250,317.6,194.2],"c":"force2","w":1.2},{"t":"line","p":[320,250,320,193.7],"c":"force2","w":1.2},{"t":"line","p":[322.4,250,322.4,194.2],"c":"force2","w":1.2},{"t":"line","p":[324.8,250,324.8,195.9],"c":"force2","w":1.2},{"t":"line","p":[327.2,250,327.2,198.5],"c":"force2","w":1.2},{"t":"line","p":[329.6,250,329.6,201.9],"c":"force2","w":1.2},{"t":"line","p":[332,250,332,206.1],"c":"force2","w":1.2},{"t":"line","p":[334.4,250,334.4,210.6],"c":"force2","w":1.2},{"t":"line","p":[336.8,250,336.8,215.4],"c":"force2","w":1.2},{"t":"line","p":[339.2,250,339.2,220.2],"c":"force2","w":1.2},{"t":"line","p":[341.6,250,341.6,224.9],"c":"force2","w":1.2},{"t":"line","p":[344,250,344,229.2],"c":"force2","w":1.2},{"t":"line","p":[346.4,250,346.4,233.1],"c":"force2","w":1.2},{"t":"line","p":[348.8,250,348.8,236.6],"c":"force2","w":1.2},{"t":"line","p":[351.2,250,351.2,239.6],"c":"force2","w":1.2},{"t":"line","p":[353.6,250,353.6,242],"c":"force2","w":1.2},{"t":"line","p":[356,250,356,244],"c":"force2","w":1.2},{"t":"line","p":[358.4,250,358.4,245.6],"c":"force2","w":1.2},{"t":"line","p":[360.8,250,360.8,246.9],"c":"force2","w":1.2},{"t":"line","p":[363.2,250,363.2,247.8],"c":"force2","w":1.2},{"t":"line","p":[365.6,250,365.6,248.5],"c":"force2","w":1.2},{"t":"line","p":[368,250,368,249],"c":"force2","w":1.2},{"t":"line","p":[370.4,250,370.4,249.3],"c":"force2","w":1.2},{"t":"line","p":[372.8,250,372.8,249.6],"c":"force2","w":1.2},{"t":"line","p":[375.2,250,375.2,249.7],"c":"force2","w":1.2},{"t":"line","p":[377.6,250,377.6,249.8],"c":"force2","w":1.2},{"t":"line","p":[380,250,380,249.9],"c":"force2","w":1.2},{"t":"text","p":[464,110],"s":"N = 10 (20 copies)","c":"force","size":12,"a":"start"},{"t":"text","p":[464,170],"s":"N = 100 (200 copies)","c":"force2","size":12,"a":"start"}]}
---
Distribution of the frequency of an allele in the next generation, starting from $p=0.5$, in a population of $10$ individuals and in one of $100$. The mean stays $0.5$, while in the small population the frequency can move a great deal by pure chance.
:::

## What happens over many generations {#generazioni}

The programme maintains one hundred parallel lines of a microbial strain, each of fifty effective individuals, all of which started from a frequency of one half.

| Generation | Lines with p between 0.4 and 0.6 | Lines fixed | Lines lost |
|---|---|---|---|
| 0 | 100 | 0 | 0 |
| 10 | 49 | 0 | 0 |
| 25 | 31 | 2 | 1 |
| 50 | 21 | 9 | 8 |
| 100 | 9 | 22 | 21 |
| 200 | 3 | 39 | 38 |

Columns three and four grow symmetrically, because neither of the two alleles is favoured, and the first empties.

The final outcome is predictable: every line ends with the allele fixed or lost, and the probability of each outcome is the initial frequency.

| Initial frequency | Probability of fixation | Probability of loss |
|---|---|---|
| 0.10 | 0.10 | 0.90 |
| 0.25 | 0.25 | 0.75 |
| 0.50 | 0.50 | 0.50 |
| 0.90 | 0.90 | 0.10 |

The second column coincides with the first, a result that is demonstrated by observing that the expected frequency stays constant: if at the end it is zero or one, the probability of ending at one has to equal the initial value.

## Why drift is inevitable {#inevitabile}

| Requirement of drift | Present in every population |
|---|---|
| finite size | yes |
| random transmission of the gametes | yes |
| variation in the number of descendants | yes |

The three rows are always satisfied, so drift acts in any population, and its importance depends only on the size.

| Effective size | Typical shift per generation | Generations for a shift of 0.1 |
|---|---|---|
| 10 | 0.112 | 1 |
| 100 | 0.035 | 8 |
| 1,000 | 0.011 | 80 |
| 10,000 | 0.0035 | 800 |

The third column grows in proportion to the size, so in a large population drift is slow instead of absent.

## The situation of the colony {#colonia}

| Culture | Effective individuals | Generations in six local years |
|---|---|---|
| air recycling strain | 10⁹ | 4,400 |
| laboratory cultures | 10⁶ | 3,100 |
| parallel experimental lines | 50 | 2,900 |
| plant varieties | 60-200 | 14 |

The first row describes a population in which drift is negligible, the third one in which it dominates, and the comparison between the two is the subject of the whole programme.

| Culture | Shift per generation | In 100 generations |
|---|---|---|
| air recycling | 1.1×10⁻⁵ | 1.1×10⁻⁴ |
| laboratory | 3.5×10⁻⁴ | 3.5×10⁻³ |
| parallel lines | 0.050 | 0.50 |

The third row shows that a line of fifty individuals loses all memory of the initial frequency in about a hundred generations, that is, in a few weeks of culture.

Mahmoud Chalabi notes in the register of the lines that the colony has two microbial populations of opposite size and identical origin, so it supplies a comparison that no laboratory would design because it would require material to be wasted.

## Why the dispersion grows as the square root of the time {#radice}

Drift accumulates independent shifts, so the variances add while the dispersions grow as the square root of the number of generations.

| Generations | Cumulative dispersion, N = 50 |
|---|---|
| 1 | 0.050 |
| 4 | 0.100 |
| 25 | 0.250 |
| 100 | 0.500 |

The last row indicates a value devoid of meaning as a dispersion, because a frequency stays between zero and one: the formula holds while the shift is small, and beyond that point the distribution flattens between the extremes instead of widening.

| Generations, N = 50 | Shape of the distribution of the 100 lines |
|---|---|
| 10 | narrow bell around 0.5 |
| 25 | wide bell |
| 50 | almost flat, with two peaks at the extremes |
| 100 | two dominant peaks, few intermediate lines |
| 200 | almost only the extremes |

The third row describes the moment at which the distribution changes shape, and corresponds to about $N$ generations.

| Quantity | Value in generations |
|---|---|
| time at which the distribution becomes flat | about N |
| mean time of fixation starting from 0.5 | about 2.8 N |
| time at which half of the lines is fixed or lost | about 2.2 N |

The second row is a result that the module on the demonstration derives, and it holds only for the lines that end through fixation instead of through loss.

Eila Rantanen notes in the register of the lines that the dispersion calculated with the formula has to be compared with the interval available before being used, and that the most frequent mistake in the reports consists in applying it beyond the point at which the distribution has already reached the extremes.

## The urn of Wright and Fisher {#urna}

The model is represented with an urn, and the programme uses it as an operational definition.

**The procedure.** An urn contains $2N$ marbles, of two colours in the given proportions. One marble is drawn, its colour is recorded, it is put back into the urn and the operation is repeated $2N$ times. The colours recorded form the next generation, which fills a new urn.

| Element of the urn | Biological quantity |
|---|---|
| marble | copy of a gene |
| colour | allele |
| number of marbles | twice the size |
| drawing with replacement | reproduction with an unlimited number of gametes |
| new urn | next generation |

The fourth row contains the central assumption: every individual produces many more gametes than will be used, so the drawing does not impoverish the reservoir.

| Variant of the model | Difference with respect to the simple urn |
|---|---|
| separate sexes | the effective size depends on the less numerous sex |
| overlapping generations | the sampling happens continuously |
| variable number of descendants | the variance grows beyond the binomial one |
| self-pollination | the effective size halves |

The third row is the one that tells real populations apart from the model: when some individuals leave many more descendants than others, the variance of the frequency exceeds the binomial one, and the effective size turns out lower than the census one.

| Distribution of the number of descendants | Ratio between effective and census size |
|---|---|
| all equal | 2 |
| as in the model, variance equal to the mean | 1 |
| variance double the mean | 0.67 |
| variance quadruple | 0.40 |

The first row is a surprise: if all the individuals left exactly the same number of descendants, the effective size would turn out double the real one, because a source of randomness would be missing.

Ansovino Ferraguti uses the urn with the classes because it is built in ten minutes with coloured marbles, and the module on the experiment describes the version used in the classroom.

The register of the lines notes that the urn also supplies the criterion by which the programme chooses the size of the experimental lines: fifty effective individuals make drift visible in a few dozen generations and leave enough material for the counting of the colonies, while ten would make it too rapid to follow and five hundred too slow to observe in one season.

A final warning closes the module. The size that appears in all the formulas is the effective one, which for the microbial cultures of the colony has to be estimated instead of counted: the number of cells in a millilitre exceeds a billion, while the number of cells that effectively contribute to the next generation depends on the transfer procedure, and the module on the tool describes how the programme measures it.

## What drift does not do {#nonfa}

| Statement | State |
|---|---|
| it shifts the frequencies | true |
| it shifts them in a preferred direction | false |
| it reduces the variability of a population | true, on average over the lines |
| it reduces the variability of a single line monotonically | false, it can rise again |
| it produces adaptation | false |

The fourth row deserves attention: in a single line the frequency can return towards one half after having moved away from it, and only the mean over the set of lines shows a regular course.

| Line of the programme | p at generation 25 | At 50 | At 100 |
|---|---|---|---|
| 14 | 0.62 | 0.48 | 0.71 |
| 27 | 0.34 | 0.22 | 0.09 |
| 51 | 0.58 | 0.76 | 1.00 |
| 83 | 0.44 | 0.51 | 0.38 |

The four rows show different paths starting from the same frequency, and the register of the lines reports them as an example of what a single trajectory does not demonstrate.

## Questions {#esercizi}

::: esercizio The typical shift [base]
In a population of 50 individuals with p = 0.5, what typical shift per generation?
>>> soluzione
$\sigma = \sqrt{0.25/100} = 0.050$, that is, five percentage points.
:::

::: esercizio The probability of fixation [medio]
Why does the probability of fixation coincide with the initial frequency?
>>> soluzione
Because drift leaves the expected value of the frequency unchanged, which stays equal to the initial one in every generation. Since at the end the frequency is zero or one, the final expected value is the probability of fixation, which therefore has to coincide with the starting frequency.
:::

::: esercizio The symmetrical lines [avanzato]
Why are the lines fixed and those lost almost equal in number?
>>> soluzione
Because the one hundred lines started from a frequency of one half and no allele is favoured, so each line has the same probability of ending in one of the two states. The small differences observed, nine against eight at the fiftieth generation and thirty-nine against thirty-eight at the two hundredth, are fluctuations compatible with the number of lines: with forty outcomes on each side, a departure of one is well within the statistical uncertainty.
:::
