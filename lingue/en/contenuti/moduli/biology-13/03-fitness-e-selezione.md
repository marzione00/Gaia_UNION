---
id: m03
titolo: Fitness, selection and diploids
sottotitolo: How an allele frequency changes, and where it stops
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: fitness; selection coefficient; directional selection; stabilising selection; heterozygote advantage; balanced polymorphism; allele frequency
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §21.3-21.4; Register of the generations of {{colonia}}, seasons 2-8; Book of the galaxy, chapter “Heredity and natural selection”, sections “Fitness and selection” and “Selection in diploids”
c-gr: g/9.81
---

The same archive room houses the second table, the one of the frequencies season by season, and this module derives the formulas that describe it.

## Fitness {#fitness}

The fitness of a genotype is the mean number of descendants that it produces, relative to that of the best genotype.

| Genotype | Mean descendants | Relative fitness |
|---|---|---|
| dwarf | 18.4 | 1.00 |
| tall | 15.6 | 0.85 |

The coefficient of selection is the complement to one of the fitness, so it is 0.15 for the tall genotype.

The opposite convention, which assigns a fitness of one to the worst genotype and $1+s$ to the best, is equivalent and more convenient in the calculations.

| Convention | Favoured genotype | Disfavoured genotype |
|---|---|---|
| by deficit | 1 | 1 − s |
| by excess | 1 + s | 1 |

## How the frequency changes {#cambia}

In a haploid population with two types, of frequencies $p$ and $1-p$, and with the first favoured by a factor $1+s$, the frequency in the next generation is

$$p' = \frac{p(1+s)}{1+sp}$$

The denominator is the mean fitness of the population and normalises the frequencies.

| p | s = 0.2 | p' |
|---|---|---|
| 0.01 | | 0.0120 |
| 0.10 | | 0.1176 |
| 0.25 | | 0.2857 |
| 0.50 | | 0.5455 |
| 0.90 | | 0.9153 |
| 0.99 | | 0.9917 |

The increment is greatest around one half and vanishes at the extremes, because selection acts on the difference between genotypes and requires both of them to be present.

The variation per generation is

$$\Delta p = \frac{sp(1-p)}{1+sp}$$

| p | Δp with s = 0.2 |
|---|---|
| 0.05 | 0.0094 |
| 0.25 | 0.0357 |
| 0.50 | 0.0455 |
| 0.75 | 0.0326 |
| 0.95 | 0.0080 |

The maximum falls a little above one half, shifted by the denominator.

## The time needed {#tempo}

The formula simplifies by passing to the ratio between the frequencies, which is multiplied by a constant factor at every generation.

$$\frac{p'}{1-p'} = (1+s)\,\frac{p}{1-p}$$

Hence the number of generations to pass from $p_0$ to $p_1$:

$$t = \frac{\ln\dfrac{p_1}{1-p_1} - \ln\dfrac{p_0}{1-p_0}}{\ln(1+s)}$$

| Passage | Difference of the logarithms | s = 0.5 | s = 0.1 | s = 0.01 |
|---|---|---|---|---|
| 0.01 to 0.99 | 9.19 | 23 | 96 | 924 |
| 0.10 to 0.90 | 4.39 | 11 | 46 | 441 |
| 0.01 to 0.50 | 4.60 | 11 | 48 | 462 |

The first row shows the dependence on the coefficient: an advantage of one per cent requires nine hundred generations to replace an allele, an advantage of fifty per cent requires twenty-three.

The register of the generations reports the calculation applied to the peas of the greenhouses, with generations of ninety-seven local days.

| Coefficient of selection | Generations | Local years |
|---|---|---|
| 0.5 | 23 | 8.7 |
| 0.15 | 66 | 25 |
| 0.05 | 188 | 71 |

The second row corresponds to the coefficient measured for the height of the stem, and the twenty-five local years explain why the programme uses artificial selection instead of waiting for the natural one.

## Selection in diploids {#diploidi}

In diploids the fitness is assigned to the three genotypes, and the dynamics depend on the relation between them.

| Case | Fitness of AA, Aa, aa | Outcome |
|---|---|---|
| dominance of the favoured allele | 1, 1, 1−s | a eliminated, slowly at the end |
| recessiveness of the favoured allele | 1, 1−s, 1−s | a eliminated, slowly at the beginning |
| additivity | 1, 1−s/2, 1−s | a eliminated, as in the haploid case |
| advantage of the heterozygote | 1−s₁, 1, 1−s₂ | balanced polymorphism |
| disadvantage of the heterozygote | 1, 1−s, 1 | one of the two becomes fixed, according to the starting point |

The first row contains the reason why eliminating a harmful recessive allele is extremely slow: when it becomes rare, almost all its copies are in the heterozygotes, where selection does not see them.

| Frequency of the recessive allele | Generations to halve it, with s = 1 |
|---|---|
| 0.50 | 1 |
| 0.10 | 10 |
| 0.01 | 100 |
| 0.001 | 1,000 |

The last row shows that complete elimination takes an unlimited time, because every halving costs ten times the previous one.

::: figura libro-falciforme
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[660,"generations"],"y":[240,"frequency q of the S allele"],"sx":5.6,"sy":440,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[0,"0"],[0.1,"0.1"],[0.2,"0.2"],[0.3,"0.3"],[0.4,"0.4"],[0.5,"0.5"]]},{"t":"line","p":[80,201.1,640,201.1],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[648,205.1],"s":"q* ≈ 0.11","c":"muted","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":5.6,"sy":440,"pts":[[0,0.5],[1,0.3870968],[2,0.3171545],[3,0.271147],[4,0.2390945],[5,0.2157164],[6,0.1980438],[7,0.1843027],[8,0.1733758],[9,0.1645272],[10,0.1572537],[11,0.1512005],[12,0.1461102],[13,0.1417916],[14,0.1381003],[15,0.1349247],[16,0.1321776],[17,0.1297895],[18,0.1277049],[19,0.1258785],[20,0.124273],[21,0.1228579],[22,0.1216073],[23,0.1204996],[24,0.1195167],[25,0.1186429],[26,0.1178649],[27,0.1171712],[28,0.1165519],[29,0.1159985],[30,0.1155035],[31,0.1150602],[32,0.114663],[33,0.1143068],[34,0.1139872],[35,0.1137003],[36,0.1134425],[37,0.1132109],[38,0.1130027],[39,0.1128154],[40,0.1126469],[41,0.1124953],[42,0.1123588],[43,0.1122358],[44,0.1121251],[45,0.1120254],[46,0.1119356],[47,0.1118546],[48,0.1117817],[49,0.1117159],[50,0.1116566],[51,0.1116032],[52,0.111555],[53,0.1115115],[54,0.1114723],[55,0.111437],[56,0.1114051],[57,0.1113764],[58,0.1113504],[59,0.111327],[60,0.1113059],[61,0.1112869],[62,0.1112697],[63,0.1112542],[64,0.1112403],[65,0.1112276],[66,0.1112163],[67,0.111206],[68,0.1111967],[69,0.1111884],[70,0.1111808],[71,0.111174],[72,0.1111679],[73,0.1111623],[74,0.1111573],[75,0.1111528],[76,0.1111488],[77,0.1111451],[78,0.1111418],[79,0.1111388],[80,0.1111361],[81,0.1111336],[82,0.1111314],[83,0.1111295],[84,0.1111277],[85,0.1111261],[86,0.1111246],[87,0.1111233],[88,0.1111221],[89,0.111121],[90,0.1111201],[91,0.1111192],[92,0.1111184],[93,0.1111177],[94,0.111117],[95,0.1111165],[96,0.1111159],[97,0.1111155],[98,0.111115],[99,0.1111147],[100,0.1111143]],"c":"force","w":2.6},{"t":"text","p":[96,36],"s":"q₀ = 0.5","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":5.6,"sy":440,"pts":[[0,0.01],[1,0.0109989],[2,0.0120854],[3,0.0132647],[4,0.0145418],[5,0.0159215],[6,0.0174081],[7,0.0190052],[8,0.0207158],[9,0.022542],[10,0.0244848],[11,0.0265439],[12,0.0287177],[13,0.0310032],[14,0.0333957],[15,0.0358886],[16,0.0384741],[17,0.0411423],[18,0.0438822],[19,0.046681],[20,0.0495249],[21,0.0523993],[22,0.0552889],[23,0.0581779],[24,0.0610509],[25,0.0638926],[26,0.0666884],[27,0.069425],[28,0.0720898],[29,0.0746721],[30,0.0771625],[31,0.0795532],[32,0.081838],[33,0.0840126],[34,0.0860741],[35,0.0880208],[36,0.0898527],[37,0.0915707],[38,0.093177],[39,0.0946743],[40,0.0960664],[41,0.0973572],[42,0.0985513],[43,0.0996537],[44,0.1006693],[45,0.1016032],[46,0.1024606],[47,0.1032465],[48,0.1039658],[49,0.1046233],[50,0.1052237],[51,0.1057713],[52,0.1062702],[53,0.1067244],[54,0.1071375],[55,0.107513],[56,0.107854],[57,0.1081636],[58,0.1084445],[59,0.1086991],[60,0.10893],[61,0.1091391],[62,0.1093285],[63,0.1095],[64,0.1096552],[65,0.1097956],[66,0.1099226],[67,0.1100374],[68,0.1101413],[69,0.1102352],[70,0.1103201],[71,0.1103968],[72,0.1104661],[73,0.1105287],[74,0.1105852],[75,0.1106363],[76,0.1106825],[77,0.1107242],[78,0.1107618],[79,0.1107958],[80,0.1108265],[81,0.1108542],[82,0.1108792],[83,0.1109018],[84,0.1109222],[85,0.1109406],[86,0.1109572],[87,0.1109722],[88,0.1109857],[89,0.1109979],[90,0.111009],[91,0.1110189],[92,0.1110279],[93,0.111036],[94,0.1110433],[95,0.11105],[96,0.1110559],[97,0.1110613],[98,0.1110662],[99,0.1110705],[100,0.1110745]],"c":"force2","w":2.6},{"t":"text","p":[96,261.6],"s":"q₀ = 0.01","c":"force2","size":11,"a":"start"}]}
---
Frequency of the allele $S$ over the generations, starting from $0.5$ and from $0.01$, with $s_1=0.1$ and $s_2=0.8$. From above and from below, the population tends to the equilibrium frequency $q^\ast\simeq0.11$.
:::

## The equilibrium with an advantage of the heterozygote {#equilibrio}

When the heterozygote is the best genotype, neither of the two alleles is eliminated.

::: legge Equilibrium with an advantage of the heterozygote
$$q^* = \frac{s_1}{s_1 + s_2}$$
where $s_1$ and $s_2$ are the coefficients of selection against the two homozygotes.
:::

| s₁ | s₂ | q* | Mean fitness at equilibrium |
|---|---|---|---|
| 0.1 | 0.8 | 0.111 | 0.911 |
| 0.2 | 0.2 | 0.500 | 0.900 |
| 0.5 | 0.5 | 0.500 | 0.750 |
| 0.05 | 0.95 | 0.050 | 0.953 |

The fourth column is always smaller than one, because at equilibrium a part of the population is homozygous and therefore disfavoured.

The cost is called the genetic load and is the product of the two coefficients divided by their sum.

| Quantity | Formula |
|---|---|
| frequency at equilibrium | s₁/(s₁+s₂) |
| mean fitness | 1 − s₁s₂/(s₁+s₂) |
| genetic load | s₁s₂/(s₁+s₂) |

Teodora Branković notes in the register that the programme met a case of this kind in the sixth season, in a line of barley where the homozygote for an allele of cold resistance has stems that are too fragile, while the heterozygote withstands the cold without losing robustness.

## Artificial selection in the greenhouses {#artificiale}

The programme chooses the parents of every generation according to an explicit criterion, instead of waiting for natural selection.

| Method of selection | Procedure | Response expected |
|---|---|---|
| mass selection | the seeds of the best plants are kept, mixed together | moderate |
| selection by pure lines | the progenies are assessed and the line is chosen | high, slow |
| recurrent selection | the best are crossed with one another at every cycle | high, keeps variability |
| index selection | several traits are combined into a single score | depends on the weights |

The programme uses the first in the food crops and the third in the experimental lines, because the second requires space to assess many separate progenies.

The response to selection is predicted with a simple relation.

::: legge Response to selection
$$R = h^2 S$$
where $S$ is the selection differential, that is, the difference between the mean of the parents chosen and that of the population, and $h^2$ the heritability of the trait.
:::

| Trait | Differential applied | Heritability estimated | Response expected | Observed |
|---|---|---|---|---|
| height of the stem | −12 cm | 0.62 | −7.4 cm | −7.1 cm |
| diameter of the stem | +1.8 mm | 0.48 | +0.86 mm | +0.91 mm |
| number of seeds | +9 | 0.21 | +1.9 | +1.4 |
| days to flowering | −6 | 0.55 | −3.3 | −3.5 |

Columns four and five agree within thirty per cent, and the third row has the largest departure because the number of seeds has the lowest heritability and depends greatly on the growing conditions.

| Heritability | Meaning |
|---|---|
| close to 1 | the differences observed are almost all genetic |
| around 0.5 | half of the differences is genetic |
| close to 0 | the differences depend on the environment |

The third row describes the traits on which selection does not work, and the register of the generations notes that the programme abandoned in the third season the selection for overall yield, whose heritability in the greenhouses turned out to be 0.09.

The reason is environmental: the yield depends on the position in the greenhouse, on the distance from the lamps and on the irrigation regime, so the differences between plants reflect above all the place in which they grew.

| Position in the greenhouse | Mean relative yield |
|---|---|
| under the central lamps | 1.00 |
| two metres from the centre | 0.81 |
| at the edges | 0.58 |
| in the corners | 0.44 |

The fourth row differs from the first by more than a factor of two, and no genetic selection produces effects of that size: the programme has therefore introduced the rotation of the positions between generations, so that the place is not confounded with the line.

The register of the generations keeps the table of the positions for every season, and Mirka Jelínková uses it as a correction in the calculations of heritability: subtracting the mean effect of the position, the heritability of the yield rises from nine to twenty-six hundredths, a value still low and sufficient for a slow selection.

## When selection stops {#plateau}

A response to selection does not go on indefinitely, and the programme has met the limit in two traits.

| Trait | Generations of response | Overall gain | Present state |
|---|---|---|---|
| diameter of the stem | 7 | +38% | under way |
| days to flowering | 5 | −19% | halted since the sixth |
| height of the stem | 4 | −26% | halted since the fifth |

The last two rows describe a halt, and there are three possible causes.

| Cause of the halt | Check |
|---|---|
| exhaustion of the genetic variability | measure the residual heritability |
| physiological limit | check whether other traits get worse |
| opposing natural selection | compare with an unselected line |

| Trait | Initial heritability | Residual heritability |
|---|---|---|
| days to flowering | 0.55 | 0.11 |
| height of the stem | 0.62 | 0.38 |

The first row indicates exhaustion of the variability, the second another cause: the heritability stays high, so the variability is there and something prevents selection from using it.

The examination of the lines showed that the shorter plants have lower yields, so the artificial selection for height meets an opposing natural selection mediated by the yield.

| Relative height | Relative yield |
|---|---|
| 1.00 | 1.00 |
| 0.85 | 0.97 |
| 0.74 | 0.88 |
| 0.66 | 0.71 |

The fourth row shows the loss that halts the programme, and the register of the generations notes that the present compromise, three quarters of the original height, was chosen by comparing the gain in resistance to lodging with the loss of yield.

## Questions {#esercizi}

::: esercizio The next frequency [base]
With p = 0.25 and s = 0.2, what frequency in the next generation?
>>> soluzione
$p' = 0.25 \times 1.2/(1 + 0.2 \times 0.25) = 0.30/1.05 = 0.286$.
:::

::: esercizio The time of replacement [medio]
How many generations to pass from 0.01 to 0.99 with s = 0.1?
>>> soluzione
The difference of the logarithms of the ratios is $2\ln 99 = 9.19$, so $t = 9.19/\ln 1.1 = 96$ generations.
:::

::: esercizio The rare recessive allele [avanzato]
Why does eliminating a harmful recessive allele become slower and slower?
>>> soluzione
Because selection acts on the phenotype, and a recessive allele shows itself only in the homozygotes, whose frequency is the square of the allele frequency. When the allele is rare, the fraction of its copies that lies in the homozygotes coincides with its frequency: at one per cent, only one copy in a hundred is exposed to selection and the other ninety-nine stay in the heterozygotes.
:::
