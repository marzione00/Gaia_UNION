---
id: m02
titolo: How often errors occur, and with what probability
sottotitolo: Mutation rates, Drake’s regularity and the Poisson distribution
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: mutation rate; Drake's regularity; Poisson distribution; mutation; gene duplication
fonti: J. W. Drake, PNAS 88, 7160 (1991); J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.4; Book of the galaxy, chapter “Mutations and the error threshold”, sections “How many errors are made” and “The probability of an error”
c-gr: g/9.81
---

The advanced base on the edge of the field of shafts houses the second computer of the programme, and the wall of the analysis room carries the table of rates that Siv Hovland updates at every measurement.

## The rates measured {#tassi}

The mutation rate is expressed as a number of mutations per nucleotide, per replication or per generation.

| Group | Genome | Rate per nucleotide |
|---|---|---|
| RNA viruses | 10⁴ nucleotides | 10⁻⁶-10⁻⁴ per replication |
| bacteriophage with DNA | 4×10⁴ pairs | 7×10⁻⁸ |
| Escherichia coli | 4.6×10⁶ pairs | 2×10⁻¹⁰ per generation |
| yeast | 1.2×10⁷ pairs | 2×10⁻¹⁰ |
| human being | 3.1×10⁹ pairs | 1.2×10⁻⁸ per generation |

RNA viruses are at the top because their polymerases lack proofreading.

The last row seems to contradict the trend, and the explanation lies in the unit: a human generation comprises many cell divisions in the germ line, so the rate per generation accumulates the errors of all of them.

| Quantity for the human being | Value |
|---|---|
| new mutations per child | 60-75 |
| increase with paternal age | about 2 a year |
| divisions in the male germ line at 30 years | about 400 |
| divisions in the female germ line | about 24 |

The second row follows from the third and the fourth: the male line goes on dividing throughout adult life, so it accumulates errors.

## Drake’s regularity {#drake}

Multiplying the rate per nucleotide by the length of the genome gives the number of mutations per genome per replication.

| Organism | Rate per nucleotide | Length | Mutations per genome |
|---|---|---|---|
| bacteriophage M13 | 7.2×10⁻⁷ | 6,400 | 0.0046 |
| bacteriophage T2 | 2.7×10⁻⁸ | 1.7×10⁵ | 0.0046 |
| Escherichia coli | 5.4×10⁻¹⁰ | 4.6×10⁶ | 0.0025 |
| yeast | 2.2×10⁻¹⁰ | 1.2×10⁷ | 0.0026 |
| Neurospora | 7.2×10⁻¹¹ | 4.2×10⁷ | 0.0030 |

The last column stays almost constant while the third varies by four thousand times.

::: legge Drake’s regularity
In microorganisms with DNA the number of mutations per genome per replication is about 0.003, whatever the length of the genome. In RNA viruses it is between 0.1 and 1.
:::

The regularity implies that organisms with longer genomes copy with proportionally greater accuracy, as if selection kept the number of errors per copy constant.

The module on the error threshold explains where that limit comes from.

## The probability of an error {#probabilita}

With a rate per nucleotide $\mu$ and a stretch of $n$ nucleotides, the probability that at least one mutation falls in the stretch is

$$P = 1 - (1-\mu)^n$$

When $\mu$ is small and the product $n\mu$ stays of the order of unity, the approximation is convenient:

$$P \simeq 1 - \mathrm e^{-n\mu}$$

| n·μ | Exact P with μ = 10⁻⁴ | Approximate P |
|---|---|---|
| 0.01 | 0.00995 | 0.00995 |
| 0.1 | 0.0952 | 0.0952 |
| 0.5 | 0.3936 | 0.3935 |
| 1.0 | 0.6321 | 0.6321 |
| 2.0 | 0.8648 | 0.8647 |

The two columns coincide to the figures reported, and the approximation becomes imprecise only for large rates.

The number of mutations in a stretch follows the Poisson distribution with mean $\lambda = n\mu$.

| Number of mutations | Probability with λ = 0.5 | With λ = 2 |
|---|---|---|
| 0 | 0.607 | 0.135 |
| 1 | 0.303 | 0.271 |
| 2 | 0.076 | 0.271 |
| 3 | 0.013 | 0.180 |
| 4 or more | 0.002 | 0.143 |

The first row contains the quantity that the next module uses: the probability that a genome is copied without any mutation.

::: figura libro-probabilita
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[690,"copied sites n"],"y":[240,"probability of at least one error"],"sx":0.052,"sy":220,"xt":[[0,"0"],[2000,"2.000"],[4000,"4.000"],[6000,"6.000"],[8000,"8.000"],[10000,"10.000"]],"yt":[[0,"0"],[0.2,"0.2"],[0.4,"0.4"],[0.6,"0.6"],[0.8,"0.8"],[1,"1.0"]]},{"t":"line","p":[80,110.9,600,110.9],"c":"muted","w":1,"dash":true},{"t":"text","p":[86,104.9],"s":"63%","c":"muted","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":0.052,"sy":220,"pts":[[0,0],[100,0.0952079],[200,0.1813512],[300,0.259293],[400,0.3298141],[500,0.3936211],[600,0.4513531],[700,0.5035886],[800,0.5508509],[900,0.5936134],[1000,0.6323046],[1100,0.6673121],[1200,0.6989866],[1300,0.7276454],[1400,0.7535757],[1500,0.7770372],[1600,0.798265],[1700,0.8174718],[1800,0.8348499],[1900,0.8505735],[2000,0.8648001],[2100,0.8776722],[2200,0.8893187],[2300,0.8998565],[2400,0.9093909],[2500,0.9180176],[2600,0.925823],[2700,0.9328852],[2800,0.9392751],[2900,0.9450566],[3000,0.9502876],[3100,0.9550206],[3200,0.959303],[3300,0.9631777],[3400,0.9666835],[3500,0.9698555],[3600,0.9727254],[3700,0.9753222],[3800,0.9776717],[3900,0.9797975],[4000,0.981721],[4100,0.9834613],[4200,0.9850359],[4300,0.9864606],[4400,0.9877497],[4500,0.988916],[4600,0.9899713],[4700,0.9909261],[4800,0.99179],[4900,0.9925717],[5000,0.9932789],[5100,0.9939188],[5200,0.9944978],[5300,0.9950216],[5400,0.9954956],[5500,0.9959245],[5600,0.9963125],[5700,0.9966636],[5800,0.9969812],[5900,0.9972686],[6000,0.9975287],[6100,0.997764],[6200,0.9979769],[6300,0.9981695],[6400,0.9983438],[6500,0.9985014],[6600,0.9986441],[6700,0.9987732],[6800,0.99889],[6900,0.9989957],[7000,0.9990913],[7100,0.9991778],[7200,0.9992561],[7300,0.9993269],[7400,0.999391],[7500,0.999449],[7600,0.9995014],[7700,0.9995489],[7800,0.9995919],[7900,0.9996307],[8000,0.9996659],[8100,0.9996977],[8200,0.9997265],[8300,0.9997525],[8400,0.9997761],[8500,0.9997974],[8600,0.9998167],[8700,0.9998341],[8800,0.9998499],[8900,0.9998642],[9000,0.9998771],[9100,0.9998888],[9200,0.9998994],[9300,0.999909],[9400,0.9999177],[9500,0.9999255],[9600,0.9999326],[9700,0.999939],[9800,0.9999448],[9900,0.9999501],[10000,0.9999548]],"c":"force","w":2.6},{"t":"text","p":[606,22],"s":"μ = 10⁻³","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":0.052,"sy":220,"pts":[[0,0],[100,0.0099507],[200,0.0198023],[300,0.0295559],[400,0.0392125],[500,0.048773],[600,0.0582383],[700,0.0676094],[800,0.0768873],[900,0.0860729],[1000,0.0951671],[1100,0.1041708],[1200,0.1130849],[1300,0.1219103],[1400,0.1306479],[1500,0.1392985],[1600,0.147863],[1700,0.1563424],[1800,0.1647373],[1900,0.1730487],[2000,0.1812774],[2100,0.1894243],[2200,0.19749],[2300,0.2054755],[2400,0.2133816],[2500,0.221209],[2600,0.2289584],[2700,0.2366308],[2800,0.2442268],[2900,0.2517473],[3000,0.2591929],[3100,0.2665644],[3200,0.2738626],[3300,0.2810881],[3400,0.2882418],[3500,0.2953242],[3600,0.3023362],[3700,0.3092784],[3800,0.3161516],[3900,0.3229563],[4000,0.3296934],[4100,0.3363634],[4200,0.342967],[4300,0.3495049],[4400,0.3559777],[4500,0.3623862],[4600,0.3687309],[4700,0.3750124],[4800,0.3812315],[4900,0.3873886],[5000,0.3934845],[5100,0.3995197],[5200,0.4054949],[5300,0.4114106],[5400,0.4172675],[5500,0.4230661],[5600,0.4288069],[5700,0.4344907],[5800,0.4401179],[5900,0.4456891],[6000,0.4512048],[6100,0.4566657],[6200,0.4620722],[6300,0.467425],[6400,0.4727245],[6500,0.4779712],[6600,0.4831657],[6700,0.4883086],[6800,0.4934002],[6900,0.4984412],[7000,0.5034321],[7100,0.5083733],[7200,0.5132653],[7300,0.5181086],[7400,0.5229037],[7500,0.5276512],[7600,0.5323513],[7700,0.5370048],[7800,0.5416119],[7900,0.5461731],[8000,0.550689],[8100,0.55516],[8200,0.5595864],[8300,0.5639688],[8400,0.5683076],[8500,0.5726032],[8600,0.5768561],[8700,0.5810667],[8800,0.5852353],[8900,0.5893625],[9000,0.5934486],[9100,0.5974941],[9200,0.6014993],[9300,0.6054646],[9400,0.6093905],[9500,0.6132773],[9600,0.6171255],[9700,0.6209353],[9800,0.6247073],[9900,0.6284417],[10000,0.632139]],"c":"force2","w":2.6},{"t":"text","p":[606,114.9],"s":"μ = 10⁻⁴","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":0.052,"sy":220,"pts":[[0,0],[100,0.0009995],[200,0.001998],[300,0.0029955],[400,0.003992],[500,0.0049875],[600,0.0059821],[700,0.0069756],[800,0.0079681],[900,0.0089597],[1000,0.0099502],[1100,0.0109398],[1200,0.0119283],[1300,0.0129159],[1400,0.0139025],[1500,0.0148881],[1600,0.0158728],[1700,0.0168564],[1800,0.0178391],[1900,0.0188207],[2000,0.0198014],[2100,0.0207811],[2200,0.0217599],[2300,0.0227376],[2400,0.0237144],[2500,0.0246902],[2600,0.025665],[2700,0.0266389],[2800,0.0276118],[2900,0.0285837],[3000,0.0295546],[3100,0.0305246],[3200,0.0314936],[3300,0.0324616],[3400,0.0334287],[3500,0.0343948],[3600,0.0353599],[3700,0.036324],[3800,0.0372872],[3900,0.0382495],[4000,0.0392108],[4100,0.0401711],[4200,0.0411304],[4300,0.0420888],[4400,0.0430463],[4500,0.0440027],[4600,0.0449583],[4700,0.0459128],[4800,0.0468664],[4900,0.0478191],[5000,0.0487708],[5100,0.0497216],[5200,0.0506714],[5300,0.0516202],[5400,0.0525681],[5500,0.0535151],[5600,0.0544611],[5700,0.0554062],[5800,0.0563503],[5900,0.0572935],[6000,0.0582357],[6100,0.059177],[6200,0.0601174],[6300,0.0610568],[6400,0.0619953],[6500,0.0629328],[6600,0.0638694],[6700,0.0648051],[6800,0.0657398],[6900,0.0666736],[7000,0.0676065],[7100,0.0685384],[7200,0.0694694],[7300,0.0703995],[7400,0.0713286],[7500,0.0722569],[7600,0.0731841],[7700,0.0741105],[7800,0.0750359],[7900,0.0759604],[8000,0.076884],[8100,0.0778067],[8200,0.0787284],[8300,0.0796492],[8400,0.0805691],[8500,0.0814881],[8600,0.0824062],[8700,0.0833233],[8800,0.0842395],[8900,0.0851548],[9000,0.0860692],[9100,0.0869827],[9200,0.0878953],[9300,0.0888069],[9400,0.0897177],[9500,0.0906275],[9600,0.0915364],[9700,0.0924444],[9800,0.0933515],[9900,0.0942577],[10000,0.095163]],"c":"force3","w":2.6},{"t":"text","p":[606,233.1],"s":"μ = 10⁻⁵","c":"force3","size":11,"a":"start"}]}
---
Probability that a copy contains at least one error as a function of the number of sites copied, for three values of the error probability per site. Every curve exceeds $63\%$ when $n\mu=1$, that is, for $n=1/\mu$.
:::

## Why the distribution is a Poisson one {#perche}

The three conditions that generate a Poisson distribution are all satisfied.

| Condition | Satisfied because |
|---|---|
| rare events | the rate per nucleotide is extremely small |
| independent events | an error in one position does not influence the others |
| constant rate along the stretch | approximately true |

The third row is the weakest: there are positions more prone to mutation than others, called hot spots, and in their presence the distribution has a longer tail than the Poisson one.

| Position | Relative rate |
|---|---|
| average of the genome | 1 |
| methylated cytosine | 10-50 |
| short repeated sequences | 100-1,000 for insertions and deletions |
| average sequence without features | 0.5 |

The third row concerns the slippage of the polymerase on repetitive stretches, a mechanism different from substitution and with much higher rates.

Siv Hovland notes in the notebook of the substitutions that every count of mutants must be compared with the Poisson expectation before being interpreted, because a departure from the distribution signals a hot spot or an error of procedure, and telling the two cases apart requires repeating the measurement on another stretch.

## How a rate is measured {#misurare}

The mutation rate is deduced by counting the mutants that appear in a population, since it cannot be observed directly.

| Method | What it counts | Limit |
|---|---|---|
| count of resistant mutants | cells that grow on a selective medium | covers only the mutations that give resistance |
| accumulation in single lines | differences between lines isolated for many generations | slow, months of work |
| direct sequencing | all the mutations in a genome | costly, requires high coverage |
| fluorescent reporter | mutations in a marker gene | covers a single gene |

The first row is the classic method and has a statistical problem: the number of mutants in parallel cultures varies enormously, because a mutation that happened early produces a numerous progeny.

| Parallel culture | Mutants counted |
|---|---|
| first | 1 |
| second | 0 |
| third | 4 |
| fourth | 0 |
| fifth | 182 |
| sixth | 2 |

The fifth row illustrates the phenomenon: a single mutation that happened in the first divisions produces hundreds of mutant descendants, and the average over a few cultures turns out dominated by that single event.

The consequence is that the rate must be estimated from the fraction of cultures without any mutant instead of from the average.

$$P_0 = \mathrm e^{-m} \quad \Longrightarrow \quad m = -\ln P_0$$

where $m$ is the expected number of mutational events per culture.

| Cultures without mutants | Fraction | m estimated |
|---|---|---|
| 2 su 6 | 0.33 | 1.10 |
| 10 su 20 | 0.50 | 0.69 |
| 3 su 20 | 0.15 | 1.90 |
| 1 su 50 | 0.02 | 3.91 |

The method requires many parallel cultures, and the programme uses forty for every measurement.

Siv Hovland notes that counting the zeros alone discards most of the data and still produces the better estimate, because the number of mutants in a culture depends on the moment at which the mutation happened, while the presence of at least one mutant depends only on the fact that it happened.

## From the count to the rate per nucleotide {#conversione}

The estimate of the number of events per culture must be converted into a rate per nucleotide, and the conversion requires three quantities.

| Quantity | Symbol | How it is obtained |
|---|---|---|
| mutational events per culture | m | from the fraction of cultures without mutants |
| final cells per culture | N | direct count |
| nucleotides of the marker gene | n | from the sequence |

The rate per nucleotide per generation is

$$\mu = \frac{m}{N\,n}$$

because the number of divisions in a culture that grows to $N$ cells starting from a few is approximately $N$.

| Measurement of the programme | Value |
|---|---|
| parallel cultures | 40 |
| cultures without mutants | 6 |
| m estimated | 1.90 |
| final cells per culture | 2.0×10⁸ |
| nucleotides of the marker | 1,350 |
| rate derived | 7.0×10⁻¹² |

The last value is lower than the one expected for a bacterium, and the reason is known: the marker detects only the mutations that inactivate the gene, that is, a fraction of all the possible ones.

| Type of mutation in the marker | Detected |
|---|---|
| nonsense | yes |
| missense in a critical position | yes |
| missense elsewhere | no |
| synonymous | no |
| with a frame shift | yes |

The correction is estimated from the fraction of inactivating mutations, measured by sequencing the mutants obtained.

| Quantity | Value |
|---|---|
| mutants sequenced | 112 |
| inactivating mutations among all the possible ones | 28% |
| corrected rate | 2.5×10⁻¹¹ |

The corrected value is still lower than the one in the literature, and the notebook of the substitutions attributes the difference to the culture conditions, colder than the standard ones because the colony works at twenty-five degrees.

The notebook of the substitutions reports the culture conditions beside every measurement, because a rate measured at twenty-five degrees and one measured at thirty-seven are not comparable. The speed of replication changes, and with it the time available for repair before the next fork passes. The programme keeps the lower temperature for logistic reasons and always reports the value beside the datum.

A second caution concerns the comparison between different markers. A long gene offers more positions in which a mutation inactivates it, so it produces more mutants at the same rate, and a gene whose protein tolerates many substitutions produces fewer. The programme uses the same marker in all the measurements precisely in order to make the values comparable with one another, accepting that the absolute value remains less reliable than the ratio between two measurements.

## Questions {#esercizi}

::: esercizio The probability over a thousand bases [base]
With μ = 10⁻⁴ per nucleotide, what is the probability that a stretch of 1,000 bases undergoes at least one mutation?
>>> soluzione
$P = 1 - 0.9999^{1000} \simeq 1 - \mathrm e^{-0.1} = 0.095$, that is, about ten per cent.
:::

::: esercizio The mutations per child [medio]
With a rate of 1.2×10⁻⁸ per nucleotide and 3.1×10⁹ pairs per set, how many new mutations in a child?
>>> soluzione
$1.2\times10^{-8} \times 2 \times 3.1\times10^{9} \simeq 74$, counting both sets.
:::

::: esercizio Drake’s regularity [avanzato]
Why does a constant number of mutations per genome imply that long genomes are copied better?
>>> soluzione
Because the number per genome is the rate per nucleotide multiplied by the length, so keeping it constant while the length grows requires the rate to decrease in the same proportion. A genome a thousand times longer must be copied with a rate a thousand times lower.
:::
