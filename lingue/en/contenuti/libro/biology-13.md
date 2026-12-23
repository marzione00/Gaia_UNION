---
unit: biology-13
titolo: Heredity and natural selection
sottotitolo: Mendel, Hardy-Weinberg and selection, or how the frequencies of genes change
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §1.3; J. R. Morris et al., Biology: How Life Works, 2nd ed., §16.2–16.4, 21.3–21.5
---

## Before you start {#apertura}

On 1 July 1858, at the Linnean Society of London, two papers by Charles Darwin and Alfred Russel Wallace were read that proposed the same idea: species change in time because individuals vary, part of the variation is passed on to descendants, and the individuals with the variations best suited to the environment leave on average more descendants. This is **natural selection**. The following year Darwin presented it in a book, *On the Origin of Species*.

The theory lacked a piece. Darwin did not know how characters were transmitted, and the most widespread idea, that the characters of the parents were mixed in the children like colours in a bucket, created a serious problem: in a few crosses every advantageous variant would have been diluted until it vanished. The solution had already been published in 1866, in a provincial journal, by an Augustinian monk of Brno, Gregor Mendel, who by crossing pea plants had discovered that characters are transmitted through discrete units, today called genes, which do not mix. Mendel’s work was ignored for thirty-four years and rediscovered in 1900. Between 1918 and 1932 Ronald Fisher, J. B. S. Haldane and Sewall Wright united Mendel’s laws and selection in a mathematical theory of evolution, **population genetics**.

This chapter follows the same path. It presents Mendel’s laws and their molecular meaning, introduces allele frequencies and the Hardy-Weinberg equilibrium, the reference model of a population that does not evolve, and derives how selection changes the frequencies generation after generation. For astrobiology natural selection has a special role: the definition of life adopted by many NASA researchers, proposed by Gerald Joyce in 1994, describes life as a self-sustaining chemical system capable of Darwinian evolution. Any form of life we discover elsewhere should therefore obey the same mathematical rules.

::: obiettivi
- state the laws of segregation and of independent assortment and predict the ratios between phenotypes;
- use a chi-squared test to compare crossing data and predictions;
- calculate the Hardy-Weinberg genotype frequencies and recognise their assumptions;
- define relative fitness and the selection coefficient;
- derive and use the formula $p'=p(1+s)/(1+sp)$ and calculate the spreading time of a variant;
- describe selection in diploids and heterozygote advantage, with the example of sickle-cell anaemia;
- discuss examples of selection observed in nature and in the laboratory, and the role of Darwinian evolution in the definition of life.
:::

The chapter uses the mutations of the chapter [Mutations and the error threshold](unit:biology-12) and the probability of the chapter [Combinatorics, probability and statistics](unit:math-c10). The geometric growth of variants is an application of the chapter [Exponentials and logarithms](unit:math-c06).

## Mendel’s laws {#mendel}

Mendel chose the pea for good reasons: it is easy to grow, produces many seeds, pollinates itself and yet can be crossed by hand, and has varieties that differ in clear-cut characters, such as round or wrinkled seeds, yellow or green. For eight years Mendel crossed pure lines, which when bred among themselves always gave the same character, and patiently counted the descendants.

Crossing a line with round seeds with one with wrinkled seeds he obtained in the first generation, F1, only round seeds. When the F1 plants were left to pollinate themselves, in the second generation, F2, the wrinkled seeds reappeared: $5474$ round and $1850$ wrinkled, a ratio of $2.96$ to $1$. For the colour of the seed he obtained $6022$ yellow and $2001$ green, a ratio of $3.01$ to $1$. Mendel interpreted these numbers with a model of extraordinary simplicity.

::: legge Law of segregation
Every character is determined by a pair of hereditary factors, the **alleles**, one received from each parent. The alleles of a pair separate in the formation of gametes, so that every gamete carries only one of them, with equal probability. If one allele is **dominant** and the other **recessive**, the individual that carries both shows the dominant character.
:::

Denoting by $R$ the dominant allele of round seeds and by $r$ the recessive one of wrinkled seeds, the F1 plants are $Rr$. Each produces gametes $R$ and $r$ in equal parts, and the random meeting of the gametes gives in F2 the combinations $RR$, $Rr$, $rR$ and $rr$ with equal probability (figure 1). Three combinations out of four contain at least one $R$ and give round seeds; only one, $rr$, gives wrinkled seeds: the expected ratio is $3$ to $1$. The set of the alleles of an individual is its **genotype**, the character observed its **phenotype**; an individual with two equal alleles is **homozygous**, one with two different alleles **heterozygous**.

::: figura punnett
{"w":560,"h":310,"items":[{"t":"text","p":[310,40],"s":"gametes of the Rr plant","c":"ax","size":12},{"t":"text","p":[140,180],"s":"gametes","c":"ax","size":12,"a":"end"},{"t":"text","p":[140,196],"s":"of the other Rr","c":"ax","size":12,"a":"end"},{"t":"text","p":[255,62],"s":"R  (1/2)","c":"force2","size":13},{"t":"text","p":[188,130],"s":"R","c":"force2","size":13,"a":"end"},{"t":"text","p":[365,62],"s":"r  (1/2)","c":"force2","size":13},{"t":"text","p":[188,240],"s":"r","c":"force2","size":13,"a":"end"},{"t":"rect","p":[200,70,110,110],"c":"body","r":4},{"t":"poly","pts":[[200,70],[310,70],[310,180],[200,180]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[255,122],"s":"RR","c":"force3","size":13},{"t":"text","p":[255,138],"s":"round","c":"force3","size":13},{"t":"rect","p":[310,70,110,110],"c":"body","r":4},{"t":"poly","pts":[[310,70],[420,70],[420,180],[310,180]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[365,122],"s":"Rr","c":"force3","size":13},{"t":"text","p":[365,138],"s":"round","c":"force3","size":13},{"t":"rect","p":[200,180,110,110],"c":"body","r":4},{"t":"poly","pts":[[200,180],[310,180],[310,290],[200,290]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[255,232],"s":"Rr","c":"force3","size":13},{"t":"text","p":[255,248],"s":"round","c":"force3","size":13},{"t":"rect","p":[310,180,110,110],"c":"body","r":4},{"t":"poly","pts":[[310,180],[420,180],[420,290],[310,290]],"close":true,"c":"force","w":1.6},{"t":"text","p":[365,232],"s":"rr","c":"force","size":13},{"t":"text","p":[365,248],"s":"wrinkled","c":"force","size":13},{"t":"text","p":[450,172],"s":"3 round","c":"force3","size":13,"a":"start"},{"t":"text","p":[450,194],"s":"1 wrinkled","c":"force","size":13,"a":"start"}]}
---
The Punnett square of the cross between two heterozygous $Rr$ plants. Every plant produces gametes $R$ and $r$ with probability $1/2$; the four combinations are equally probable, and three out of four give round seeds.
:::

Crossing plants that differed in two characters, the shape and the colour of the seed, Mendel obtained in F2 four classes: $315$ round yellow seeds, $108$ round green, $101$ wrinkled yellow, $32$ wrinkled green, out of $556$ seeds. They are close to the ratios $9:3:3:1$ expected if the two characters separate independently of each other: this is the **law of independent assortment**. Today we know that it holds for genes that lie on different chromosomes, or far apart on the same chromosome; nearby genes tend to be inherited together.

How close must the data be to the expected values to confirm the model? Statistics answers with the **chi-squared test**. We calculate

$$\chi^2=\sum\frac{(O-A)^2}{A},$$

where $O$ are the observed counts and $A$ the expected ones, and compare the result with a table that depends on the number of independent classes, the degrees of freedom. For Mendel’s data on the two characters the expected values are $312.75$, $104.25$, $104.25$ and $34.75$, and the chi-squared is about $0.47$ (figure 2). With three degrees of freedom, a random deviation exceeds this value in more than $90\%$ of cases: the data agree very well with the model. In 1936 Fisher, reanalysing all the experiments, observed that the agreement was on the whole even too good to be due to chance, and the discussion of how Mendel chose or recorded the data has never been entirely closed; his laws, in any case, have been confirmed by countless later experiments.

::: figura mendel
{"w":720,"h":295,"items":[{"t":"arrow","p":[90,260,90,20],"c":"ax","w":1.6,"head":9},{"t":"text","p":[98,24],"s":"number of seeds","c":"ax","size":12,"a":"start"},{"t":"line","p":[85,260,90,260],"c":"ax","w":1},{"t":"text","p":[80,264],"s":"0","c":"muted","size":11,"a":"end"},{"t":"line","p":[85,190,90,190],"c":"ax","w":1},{"t":"text","p":[80,194],"s":"100","c":"muted","size":11,"a":"end"},{"t":"line","p":[85,120,90,120],"c":"ax","w":1},{"t":"text","p":[80,124],"s":"200","c":"muted","size":11,"a":"end"},{"t":"line","p":[85,50,90,50],"c":"ax","w":1},{"t":"text","p":[80,54],"s":"300","c":"muted","size":11,"a":"end"},{"t":"line","p":[90,260,690,260],"c":"ax","w":1.4},{"t":"rect","p":[130,39.5,50,220.5],"c":"force2","r":3},{"t":"text","p":[155,31.5],"s":"315","c":"force2","size":11},{"t":"rect","p":[186,41.1,50,218.9],"c":"force3","r":3},{"t":"text","p":[211,33.1],"s":"312.75","c":"force3","size":11},{"t":"text","p":[183,280],"s":"round yellow","c":"ax","size":11},{"t":"rect","p":[280,184.4,50,75.6],"c":"force2","r":3},{"t":"text","p":[305,176.4],"s":"108","c":"force2","size":11},{"t":"rect","p":[336,187,50,73],"c":"force3","r":3},{"t":"text","p":[361,179],"s":"104.25","c":"force3","size":11},{"t":"text","p":[333,280],"s":"round green","c":"ax","size":11},{"t":"rect","p":[430,189.3,50,70.7],"c":"force2","r":3},{"t":"text","p":[455,181.3],"s":"101","c":"force2","size":11},{"t":"rect","p":[486,187,50,73],"c":"force3","r":3},{"t":"text","p":[511,179],"s":"104.25","c":"force3","size":11},{"t":"text","p":[483,280],"s":"wrinkled yellow","c":"ax","size":11},{"t":"rect","p":[580,237.6,50,22.4],"c":"force2","r":3},{"t":"text","p":[605,229.6],"s":"32","c":"force2","size":11},{"t":"rect","p":[636,235.7,50,24.3],"c":"force3","r":3},{"t":"text","p":[661,227.7],"s":"34.75","c":"force3","size":11},{"t":"text","p":[633,280],"s":"wrinkled green","c":"ax","size":11},{"t":"rect","p":[470,30,14,10],"c":"force2","r":2},{"t":"text","p":[490,40],"s":"observed","c":"force2","size":11,"a":"start"},{"t":"rect","p":[570,30,14,10],"c":"force3","r":2},{"t":"text","p":[590,40],"s":"expected 9:3:3:1","c":"force3","size":11,"a":"start"}]}
---
Mendel’s counts for the cross between plants that differed in the shape and colour of the seed, compared with the values expected according to the ratio $9:3:3:1$ over $556$ seeds.
:::

Mendel’s laws have a molecular explanation. Genes are stretches of DNA on the chromosomes, and meiosis, the cell division that produces the gametes, separates the two chromosomes of every pair. In 1990 it was discovered that the $r$ allele of wrinkled seeds is a gene for an enzyme that builds starch, interrupted by the insertion of a transposon of about eight hundred base pairs. Without the enzyme the seed accumulates sugars, absorbs more water during ripening and wrinkles as it dries. The character studied by Mendel is a large-scale mutation, of the type described in the previous chapter.

## Allele frequencies and the Hardy-Weinberg equilibrium {#hardy}

Population genetics looks at the frequencies of alleles instead of at single crosses. Consider a gene with two alleles, $A$ and $a$, in a population of diploid organisms. The **allele frequency** $p$ of $A$ is the fraction of the alleles of the population that are $A$, and that of $a$ is $q=1-p$. If in a population of $1000$ individuals there are $360$ homozygotes $AA$, $480$ heterozygotes $Aa$ and $160$ homozygotes $aa$, the $A$ alleles are $2\cdot360+480=1200$ out of $2000$, and $p=0.6$.

In 1908 the English mathematician Godfrey Hardy and the German physician Wilhelm Weinberg showed independently what happens in a population in which nothing changes the frequencies. If the individuals mate at random with respect to the gene considered, every new individual receives two alleles drawn at random from the set of the alleles of the previous generation.

::: legge Hardy-Weinberg equilibrium
In a very large population, with random mating and without selection, mutation, migration and drift, the genotype frequencies after one generation are

$$AA:\;p^2,\qquad Aa:\;2pq,\qquad aa:\;q^2,$$

and the allele frequencies $p$ and $q$ stay constant from one generation to the next.
:::

In the previous example $p^2=0.36$, $2pq=0.48$ and $q^2=0.16$: the population is in equilibrium. Figure 3 shows the three genotype frequencies as a function of $p$. The heterozygotes are at their maximum, half of the population, when $p=q=1/2$.

::: figura hardy
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[680,"frequency p of the A allele"],"y":[240,"genotype frequency"],"sx":560,"sy":220,"xt":[[0,"0"],[0.2,"0.2"],[0.4,"0.4"],[0.6,"0.6"],[0.8,"0.8"],[1,"1.0"]],"yt":[[0,"0"],[0.2,"0.2"],[0.4,"0.4"],[0.6,"0.6"],[0.8,"0.8"],[1,"1.0"]]},{"t":"plot","o":[80,250],"sx":560,"sy":220,"pts":[[0,0],[0.01,0.0001],[0.02,0.0004],[0.03,0.0009],[0.04,0.0016],[0.05,0.0025],[0.06,0.0036],[0.07,0.0049],[0.08,0.0064],[0.09,0.0081],[0.1,0.01],[0.11,0.0121],[0.12,0.0144],[0.13,0.0169],[0.14,0.0196],[0.15,0.0225],[0.16,0.0256],[0.17,0.0289],[0.18,0.0324],[0.19,0.0361],[0.2,0.04],[0.21,0.0441],[0.22,0.0484],[0.23,0.0529],[0.24,0.0576],[0.25,0.0625],[0.26,0.0676],[0.27,0.0729],[0.28,0.0784],[0.29,0.0841],[0.3,0.09],[0.31,0.0961],[0.32,0.1024],[0.33,0.1089],[0.34,0.1156],[0.35,0.1225],[0.36,0.1296],[0.37,0.1369],[0.38,0.1444],[0.39,0.1521],[0.4,0.16],[0.41,0.1681],[0.42,0.1764],[0.43,0.1849],[0.44,0.1936],[0.45,0.2025],[0.46,0.2116],[0.47,0.2209],[0.48,0.2304],[0.49,0.2401],[0.5,0.25],[0.51,0.2601],[0.52,0.2704],[0.53,0.2809],[0.54,0.2916],[0.55,0.3025],[0.56,0.3136],[0.57,0.3249],[0.58,0.3364],[0.59,0.3481],[0.6,0.36],[0.61,0.3721],[0.62,0.3844],[0.63,0.3969],[0.64,0.4096],[0.65,0.4225],[0.66,0.4356],[0.67,0.4489],[0.68,0.4624],[0.69,0.4761],[0.7,0.49],[0.71,0.5041],[0.72,0.5184],[0.73,0.5329],[0.74,0.5476],[0.75,0.5625],[0.76,0.5776],[0.77,0.5929],[0.78,0.6084],[0.79,0.6241],[0.8,0.64],[0.81,0.6561],[0.82,0.6724],[0.83,0.6889],[0.84,0.7056],[0.85,0.7225],[0.86,0.7396],[0.87,0.7569],[0.88,0.7744],[0.89,0.7921],[0.9,0.81],[0.91,0.8281],[0.92,0.8464],[0.93,0.8649],[0.94,0.8836],[0.95,0.9025],[0.96,0.9216],[0.97,0.9409],[0.98,0.9604],[0.99,0.9801],[1,1]],"c":"force2","w":2.6},{"t":"text","p":[648,34],"s":"AA: p²","c":"force2","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":560,"sy":220,"pts":[[0,0],[0.01,0.0198],[0.02,0.0392],[0.03,0.0582],[0.04,0.0768],[0.05,0.095],[0.06,0.1128],[0.07,0.1302],[0.08,0.1472],[0.09,0.1638],[0.1,0.18],[0.11,0.1958],[0.12,0.2112],[0.13,0.2262],[0.14,0.2408],[0.15,0.255],[0.16,0.2688],[0.17,0.2822],[0.18,0.2952],[0.19,0.3078],[0.2,0.32],[0.21,0.3318],[0.22,0.3432],[0.23,0.3542],[0.24,0.3648],[0.25,0.375],[0.26,0.3848],[0.27,0.3942],[0.28,0.4032],[0.29,0.4118],[0.3,0.42],[0.31,0.4278],[0.32,0.4352],[0.33,0.4422],[0.34,0.4488],[0.35,0.455],[0.36,0.4608],[0.37,0.4662],[0.38,0.4712],[0.39,0.4758],[0.4,0.48],[0.41,0.4838],[0.42,0.4872],[0.43,0.4902],[0.44,0.4928],[0.45,0.495],[0.46,0.4968],[0.47,0.4982],[0.48,0.4992],[0.49,0.4998],[0.5,0.5],[0.51,0.4998],[0.52,0.4992],[0.53,0.4982],[0.54,0.4968],[0.55,0.495],[0.56,0.4928],[0.57,0.4902],[0.58,0.4872],[0.59,0.4838],[0.6,0.48],[0.61,0.4758],[0.62,0.4712],[0.63,0.4662],[0.64,0.4608],[0.65,0.455],[0.66,0.4488],[0.67,0.4422],[0.68,0.4352],[0.69,0.4278],[0.7,0.42],[0.71,0.4118],[0.72,0.4032],[0.73,0.3942],[0.74,0.3848],[0.75,0.375],[0.76,0.3648],[0.77,0.3542],[0.78,0.3432],[0.79,0.3318],[0.8,0.32],[0.81,0.3078],[0.82,0.2952],[0.83,0.2822],[0.84,0.2688],[0.85,0.255],[0.86,0.2408],[0.87,0.2262],[0.88,0.2112],[0.89,0.1958],[0.9,0.18],[0.91,0.1638],[0.92,0.1472],[0.93,0.1302],[0.94,0.1128],[0.95,0.095],[0.96,0.0768],[0.97,0.0582],[0.98,0.0392],[0.99,0.0198],[1,0]],"c":"force4","w":2.6},{"t":"text","p":[370,130],"s":"Aa: 2pq","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":560,"sy":220,"pts":[[0,1],[0.01,0.9801],[0.02,0.9604],[0.03,0.9409],[0.04,0.9216],[0.05,0.9025],[0.06,0.8836],[0.07,0.8649],[0.08,0.8464],[0.09,0.8281],[0.1,0.81],[0.11,0.7921],[0.12,0.7744],[0.13,0.7569],[0.14,0.7396],[0.15,0.7225],[0.16,0.7056],[0.17,0.6889],[0.18,0.6724],[0.19,0.6561],[0.2,0.64],[0.21,0.6241],[0.22,0.6084],[0.23,0.5929],[0.24,0.5776],[0.25,0.5625],[0.26,0.5476],[0.27,0.5329],[0.28,0.5184],[0.29,0.5041],[0.3,0.49],[0.31,0.4761],[0.32,0.4624],[0.33,0.4489],[0.34,0.4356],[0.35,0.4225],[0.36,0.4096],[0.37,0.3969],[0.38,0.3844],[0.39,0.3721],[0.4,0.36],[0.41,0.3481],[0.42,0.3364],[0.43,0.3249],[0.44,0.3136],[0.45,0.3025],[0.46,0.2916],[0.47,0.2809],[0.48,0.2704],[0.49,0.2601],[0.5,0.25],[0.51,0.2401],[0.52,0.2304],[0.53,0.2209],[0.54,0.2116],[0.55,0.2025],[0.56,0.1936],[0.57,0.1849],[0.58,0.1764],[0.59,0.1681],[0.6,0.16],[0.61,0.1521],[0.62,0.1444],[0.63,0.1369],[0.64,0.1296],[0.65,0.1225],[0.66,0.1156],[0.67,0.1089],[0.68,0.1024],[0.69,0.0961],[0.7,0.09],[0.71,0.0841],[0.72,0.0784],[0.73,0.0729],[0.74,0.0676],[0.75,0.0625],[0.76,0.0576],[0.77,0.0529],[0.78,0.0484],[0.79,0.0441],[0.8,0.04],[0.81,0.0361],[0.82,0.0324],[0.83,0.0289],[0.84,0.0256],[0.85,0.0225],[0.86,0.0196],[0.87,0.0169],[0.88,0.0144],[0.89,0.0121],[0.9,0.01],[0.91,0.0081],[0.92,0.0064],[0.93,0.0049],[0.94,0.0036],[0.95,0.0025],[0.96,0.0016],[0.97,0.0009],[0.98,0.0004],[0.99,0.0001],[1,0]],"c":"force3","w":2.6},{"t":"text","p":[90,22],"s":"aa: q²","c":"force3","size":12,"a":"start"}]}
---
Frequencies of the three genotypes in a population in Hardy-Weinberg equilibrium, as a function of the frequency $p$ of the allele $A$. When an allele is rare, it is found almost only in heterozygotes.
:::

The equilibrium has two important consequences. The first is that Mendelian heredity, on its own, preserves variability: a recessive allele does not disappear because it is not seen. The second is that almost all of a rare allele is found in heterozygotes. If a recessive character appears in one individual in ten thousand, $q^2=10^{-4}$ and $q=0.01$; the heterozygous carriers are $2pq\simeq0.02$, one in fifty, two hundred times more numerous than the individuals that show the character.

The Hardy-Weinberg equilibrium has the role that uniform straight-line motion has in mechanics: it describes what happens when nothing acts, and deviations reveal that something is acting. Real populations often respect it to a good approximation for genes that do not affect the choice of partner and survival. The forces that alter it are four: **mutation**, which creates new alleles; **migration**, which brings alleles from other populations; **genetic drift**, the random fluctuations due to the finite number of individuals, treated in the chapter [Genetic drift](unit:biology-14); and **natural selection**.

## Fitness and selection {#selezione}

The **fitness** of a genotype is its average reproductive success: the number of descendants that an individual with that genotype leaves to the next generation, taking survival and fertility into account. What matters for evolution is the **relative fitness**, the ratio of the fitness of a genotype to that of a reference genotype. If a variant leaves on average $1.2$ descendants for every descendant of the reference variant, it has relative fitness $1.2$ and **selection coefficient** $s=0.2$.

The simplest case is that of haploid organisms, such as bacteria, or of replicators such as the RNA molecules of the chapter [The RNA world](unit:biology-10), in which every individual carries a single copy of the gene. Consider a population with two variants: the variant $A$, with frequency $p$ and relative fitness $1+s$, and the reference variant, with frequency $1-p$ and fitness $1$.

::: legge Selection on two haploid variants
After one generation the frequency of the variant $A$ becomes

$$p'=\frac{p\,(1+s)}{1+sp}.$$

The numerator is the contribution of the variant $A$ to the next generation; the denominator, $p(1+s)+(1-p)=1+sp$, is the average fitness of the population.
:::

The formula is obtained by counting the descendants. Out of $N$ individuals, the variant $A$ has $pN$, which leave $pN(1+s)$ descendants; the other has $(1-p)N$, which leave $(1-p)N$ descendants. The new frequency is the ratio of the descendants of $A$ to the total. With $p=0.5$ and $s=0.2$ we obtain $p'=0.6/1.1\simeq0.545$: in a single generation the frequency grows by almost five percentage points. With $s=0$ the frequency stays the same, with $s<0$ it decreases (figure 4).

::: figura mappa
{"w":720,"h":285,"items":[{"t":"axes","o":[80,250],"x":[600,"frequency before p"],"y":[240,"frequency after p′"],"sx":400,"sy":220,"xt":[[0,"0"],[0.25,"0.25"],[0.5,"0.5"],[0.75,"0.75"],[1,"1.0"]],"yt":[[0,"0"],[0.25,"0.25"],[0.5,"0.5"],[0.75,"0.75"],[1,"1.0"]]},{"t":"plot","o":[80,250],"sx":400,"sy":220,"pts":[[0,0],[0.01,0.019802],[0.02,0.0392157],[0.03,0.0582524],[0.04,0.0769231],[0.05,0.0952381],[0.06,0.1132075],[0.07,0.1308411],[0.08,0.1481481],[0.09,0.1651376],[0.1,0.1818182],[0.11,0.1981982],[0.12,0.2142857],[0.13,0.2300885],[0.14,0.245614],[0.15,0.2608696],[0.16,0.2758621],[0.17,0.2905983],[0.18,0.3050847],[0.19,0.3193277],[0.2,0.3333333],[0.21,0.3471074],[0.22,0.3606557],[0.23,0.3739837],[0.24,0.3870968],[0.25,0.4],[0.26,0.4126984],[0.27,0.4251969],[0.28,0.4375],[0.29,0.4496124],[0.3,0.4615385],[0.31,0.4732824],[0.32,0.4848485],[0.33,0.4962406],[0.34,0.5074627],[0.35,0.5185185],[0.36,0.5294118],[0.37,0.540146],[0.38,0.5507246],[0.39,0.5611511],[0.4,0.5714286],[0.41,0.5815603],[0.42,0.5915493],[0.43,0.6013986],[0.44,0.6111111],[0.45,0.6206897],[0.46,0.630137],[0.47,0.6394558],[0.48,0.6486486],[0.49,0.6577181],[0.5,0.6666667],[0.51,0.6754967],[0.52,0.6842105],[0.53,0.6928105],[0.54,0.7012987],[0.55,0.7096774],[0.56,0.7179487],[0.57,0.7261146],[0.58,0.7341772],[0.59,0.7421384],[0.6,0.75],[0.61,0.757764],[0.62,0.7654321],[0.63,0.7730061],[0.64,0.7804878],[0.65,0.7878788],[0.66,0.7951807],[0.67,0.8023952],[0.68,0.8095238],[0.69,0.816568],[0.7,0.8235294],[0.71,0.8304094],[0.72,0.8372093],[0.73,0.8439306],[0.74,0.8505747],[0.75,0.8571429],[0.76,0.8636364],[0.77,0.8700565],[0.78,0.8764045],[0.79,0.8826816],[0.8,0.8888889],[0.81,0.8950276],[0.82,0.9010989],[0.83,0.9071038],[0.84,0.9130435],[0.85,0.9189189],[0.86,0.9247312],[0.87,0.9304813],[0.88,0.9361702],[0.89,0.9417989],[0.9,0.9473684],[0.91,0.9528796],[0.92,0.9583333],[0.93,0.9637306],[0.94,0.9690722],[0.95,0.974359],[0.96,0.9795918],[0.97,0.9847716],[0.98,0.989899],[0.99,0.9949749],[1,1]],"c":"force","w":2.4},{"t":"plot","o":[80,250],"sx":400,"sy":220,"pts":[[0,0],[0.01,0.011976],[0.02,0.0239044],[0.03,0.0357853],[0.04,0.047619],[0.05,0.0594059],[0.06,0.0711462],[0.07,0.0828402],[0.08,0.0944882],[0.09,0.1060904],[0.1,0.1176471],[0.11,0.1291585],[0.12,0.140625],[0.13,0.1520468],[0.14,0.1634241],[0.15,0.1747573],[0.16,0.1860465],[0.17,0.1972921],[0.18,0.2084942],[0.19,0.2196532],[0.2,0.2307692],[0.21,0.2418426],[0.22,0.2528736],[0.23,0.2638623],[0.24,0.2748092],[0.25,0.2857143],[0.26,0.2965779],[0.27,0.3074004],[0.28,0.3181818],[0.29,0.3289225],[0.3,0.3396226],[0.31,0.3502825],[0.32,0.3609023],[0.33,0.3714822],[0.34,0.3820225],[0.35,0.3925234],[0.36,0.4029851],[0.37,0.4134078],[0.38,0.4237918],[0.39,0.4341373],[0.4,0.4444444],[0.41,0.4547135],[0.42,0.4649446],[0.43,0.4751381],[0.44,0.4852941],[0.45,0.4954128],[0.46,0.5054945],[0.47,0.5155393],[0.48,0.5255474],[0.49,0.5355191],[0.5,0.5454545],[0.51,0.5553539],[0.52,0.5652174],[0.53,0.5750452],[0.54,0.5848375],[0.55,0.5945946],[0.56,0.6043165],[0.57,0.6140036],[0.58,0.6236559],[0.59,0.6332737],[0.6,0.6428571],[0.61,0.6524064],[0.62,0.6619217],[0.63,0.6714032],[0.64,0.6808511],[0.65,0.6902655],[0.66,0.6996466],[0.67,0.7089947],[0.68,0.7183099],[0.69,0.7275923],[0.7,0.7368421],[0.71,0.7460595],[0.72,0.7552448],[0.73,0.7643979],[0.74,0.7735192],[0.75,0.7826087],[0.76,0.7916667],[0.77,0.8006932],[0.78,0.8096886],[0.79,0.8186528],[0.8,0.8275862],[0.81,0.8364888],[0.82,0.8453608],[0.83,0.8542024],[0.84,0.8630137],[0.85,0.8717949],[0.86,0.8805461],[0.87,0.8892675],[0.88,0.8979592],[0.89,0.9066214],[0.9,0.9152542],[0.91,0.9238579],[0.92,0.9324324],[0.93,0.9409781],[0.94,0.9494949],[0.95,0.9579832],[0.96,0.966443],[0.97,0.9748744],[0.98,0.9832776],[0.99,0.9916528],[1,1]],"c":"force2","w":2.4},{"t":"plot","o":[80,250],"sx":400,"sy":220,"pts":[[0,0],[0.01,0.01],[0.02,0.02],[0.03,0.03],[0.04,0.04],[0.05,0.05],[0.06,0.06],[0.07,0.07],[0.08,0.08],[0.09,0.09],[0.1,0.1],[0.11,0.11],[0.12,0.12],[0.13,0.13],[0.14,0.14],[0.15,0.15],[0.16,0.16],[0.17,0.17],[0.18,0.18],[0.19,0.19],[0.2,0.2],[0.21,0.21],[0.22,0.22],[0.23,0.23],[0.24,0.24],[0.25,0.25],[0.26,0.26],[0.27,0.27],[0.28,0.28],[0.29,0.29],[0.3,0.3],[0.31,0.31],[0.32,0.32],[0.33,0.33],[0.34,0.34],[0.35,0.35],[0.36,0.36],[0.37,0.37],[0.38,0.38],[0.39,0.39],[0.4,0.4],[0.41,0.41],[0.42,0.42],[0.43,0.43],[0.44,0.44],[0.45,0.45],[0.46,0.46],[0.47,0.47],[0.48,0.48],[0.49,0.49],[0.5,0.5],[0.51,0.51],[0.52,0.52],[0.53,0.53],[0.54,0.54],[0.55,0.55],[0.56,0.56],[0.57,0.57],[0.58,0.58],[0.59,0.59],[0.6,0.6],[0.61,0.61],[0.62,0.62],[0.63,0.63],[0.64,0.64],[0.65,0.65],[0.66,0.66],[0.67,0.67],[0.68,0.68],[0.69,0.69],[0.7,0.7],[0.71,0.71],[0.72,0.72],[0.73,0.73],[0.74,0.74],[0.75,0.75],[0.76,0.76],[0.77,0.77],[0.78,0.78],[0.79,0.79],[0.8,0.8],[0.81,0.81],[0.82,0.82],[0.83,0.83],[0.84,0.84],[0.85,0.85],[0.86,0.86],[0.87,0.87],[0.88,0.88],[0.89,0.89],[0.9,0.9],[0.91,0.91],[0.92,0.92],[0.93,0.93],[0.94,0.94],[0.95,0.95],[0.96,0.96],[0.97,0.97],[0.98,0.98],[0.99,0.99],[1,1]],"c":"muted","w":1.4,"dash":true},{"t":"plot","o":[80,250],"sx":400,"sy":220,"pts":[[0,0],[0.01,0.0050251],[0.02,0.010101],[0.03,0.0152284],[0.04,0.0204082],[0.05,0.025641],[0.06,0.0309278],[0.07,0.0362694],[0.08,0.0416667],[0.09,0.0471204],[0.1,0.0526316],[0.11,0.0582011],[0.12,0.0638298],[0.13,0.0695187],[0.14,0.0752688],[0.15,0.0810811],[0.16,0.0869565],[0.17,0.0928962],[0.18,0.0989011],[0.19,0.1049724],[0.2,0.1111111],[0.21,0.1173184],[0.22,0.1235955],[0.23,0.1299435],[0.24,0.1363636],[0.25,0.1428571],[0.26,0.1494253],[0.27,0.1560694],[0.28,0.1627907],[0.29,0.1695906],[0.3,0.1764706],[0.31,0.183432],[0.32,0.1904762],[0.33,0.1976048],[0.34,0.2048193],[0.35,0.2121212],[0.36,0.2195122],[0.37,0.2269939],[0.38,0.2345679],[0.39,0.242236],[0.4,0.25],[0.41,0.2578616],[0.42,0.2658228],[0.43,0.2738854],[0.44,0.2820513],[0.45,0.2903226],[0.46,0.2987013],[0.47,0.3071895],[0.48,0.3157895],[0.49,0.3245033],[0.5,0.3333333],[0.51,0.3422819],[0.52,0.3513514],[0.53,0.3605442],[0.54,0.369863],[0.55,0.3793103],[0.56,0.3888889],[0.57,0.3986014],[0.58,0.4084507],[0.59,0.4184397],[0.6,0.4285714],[0.61,0.4388489],[0.62,0.4492754],[0.63,0.459854],[0.64,0.4705882],[0.65,0.4814815],[0.66,0.4925373],[0.67,0.5037594],[0.68,0.5151515],[0.69,0.5267176],[0.7,0.5384615],[0.71,0.5503876],[0.72,0.5625],[0.73,0.5748031],[0.74,0.5873016],[0.75,0.6],[0.76,0.6129032],[0.77,0.6260163],[0.78,0.6393443],[0.79,0.6528926],[0.8,0.6666667],[0.81,0.6806723],[0.82,0.6949153],[0.83,0.7094017],[0.84,0.7241379],[0.85,0.7391304],[0.86,0.754386],[0.87,0.7699115],[0.88,0.7857143],[0.89,0.8018018],[0.9,0.8181818],[0.91,0.8348624],[0.92,0.8518519],[0.93,0.8691589],[0.94,0.8867925],[0.95,0.9047619],[0.96,0.9230769],[0.97,0.9417476],[0.98,0.9607843],[0.99,0.980198],[1,1]],"c":"force4","w":2.4},{"t":"text","p":[170,154],"s":"s = 1","c":"force","size":11,"a":"end"},{"t":"text","p":[370,69.8],"s":"s = 0.2","c":"force2","size":11,"a":"end"},{"t":"text","p":[330,169.7],"s":"s = −0.5","c":"force4","size":11,"a":"start"},{"t":"text","p":[412,94],"s":"s = 0","c":"muted","size":11,"a":"start"}]}
---
Frequency after one generation of selection as a function of the frequency before, for different selection coefficients. The diagonal corresponds to $s=0$; the curves above the diagonal indicate a favoured variant, those below an unfavourable one. The ends $p=0$ and $p=1$ stay fixed: selection does not create new variants.
:::

Repeating the formula generation after generation gives the complete trajectory. There is an elegant way of writing it. The ratio of the frequencies of the two variants, $p/(1-p)$, which mathematicians call the odds, is multiplied at every generation by exactly $1+s$:

$$\frac{p'}{1-p'}=(1+s)\,\frac{p}{1-p}.$$

After $t$ generations the ratio is multiplied by $(1+s)^t$, a geometric growth like that of the replicators in the chapter on the RNA world. The time needed to pass from a frequency $p_0$ to a frequency $p_1$ is therefore

$$t=\frac{\ln\dfrac{p_1}{1-p_1}-\ln\dfrac{p_0}{1-p_0}}{\ln(1+s)}.$$

::: esempio From rare to common
A variant with $s=0.1$ passes from $1\%$ to $99\%$ of the population in

$$t=\frac{\ln99-\ln(1/99)}{\ln1.1}=\frac{2\ln99}{\ln1.1}\simeq96$$

generations. With $s=0.01$, an advantage that is extremely difficult to measure in a single individual, about $920$ generations are needed: for a bacterium that divides every hour, little more than a month.
:::

The trajectory has the shape of an S (figure 5). When the variant is rare it grows almost geometrically, by a factor $1+s$ at every generation; when it is common it slows down, because there is less and less of the unfavourable variant to replace. It is the same logistic curve that describes the growth of a population with limited resources.

::: figura traiettorie
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[660,"generations"],"y":[240,"frequency of the variant"],"sx":2.6,"sy":220,"xt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"]],"yt":[[0,"0"],[0.25,"0.25"],[0.5,"0.5"],[0.75,"0.75"],[1,"1.0"]]},{"t":"plot","o":[80,250],"sx":2.6,"sy":220,"pts":[[0,0.01],[1,0.0149254],[2,0.0222222],[3,0.032967],[4,0.0486486],[5,0.0712401],[6,0.1031847],[7,0.1471835],[8,0.2056417],[9,0.2797033],[10,0.3680785],[11,0.4663003],[12,0.5672062],[13,0.6628289],[14,0.7467573],[15,0.815606],[16,0.86902],[17,0.9086936],[18,0.9372183],[19,0.9572509],[20,0.9710886],[21,0.9805382],[22,0.9869407],[23,0.9912558],[24,0.9941535],[25,0.9960947],[26,0.9973931],[27,0.9982605],[28,0.9988397],[29,0.9992262],[30,0.999484],[31,0.9996559],[32,0.9997706],[33,0.999847],[34,0.999898],[35,0.999932],[36,0.9999547],[37,0.9999698],[38,0.9999799],[39,0.9999866],[40,0.999991],[41,0.999994],[42,0.999996],[43,0.9999973],[44,0.9999982],[45,0.9999988],[46,0.9999992],[47,0.9999995],[48,0.9999997],[49,0.9999998],[50,0.9999998],[51,0.9999999],[52,0.9999999],[53,1],[54,1],[55,1],[56,1],[57,1],[58,1],[59,1],[60,1],[61,1],[62,1],[63,1],[64,1],[65,1],[66,1],[67,1],[68,1],[69,1],[70,1],[71,1],[72,1],[73,1],[74,1],[75,1],[76,1],[77,1],[78,1],[79,1],[80,1],[81,1],[82,1],[83,1],[84,1],[85,1],[86,1],[87,1],[88,1],[89,1],[90,1],[91,1],[92,1],[93,1],[94,1],[95,1],[96,1],[97,1],[98,1],[99,1],[100,1],[101,1],[102,1],[103,1],[104,1],[105,1],[106,1],[107,1],[108,1],[109,1],[110,1],[111,1],[112,1],[113,1],[114,1],[115,1],[116,1],[117,1],[118,1],[119,1],[120,1],[121,1],[122,1],[123,1],[124,1],[125,1],[126,1],[127,1],[128,1],[129,1],[130,1],[131,1],[132,1],[133,1],[134,1],[135,1],[136,1],[137,1],[138,1],[139,1],[140,1],[141,1],[142,1],[143,1],[144,1],[145,1],[146,1],[147,1],[148,1],[149,1],[150,1],[151,1],[152,1],[153,1],[154,1],[155,1],[156,1],[157,1],[158,1],[159,1],[160,1],[161,1],[162,1],[163,1],[164,1],[165,1],[166,1],[167,1],[168,1],[169,1],[170,1],[171,1],[172,1],[173,1],[174,1],[175,1],[176,1],[177,1],[178,1],[179,1],[180,1],[181,1],[182,1],[183,1],[184,1],[185,1],[186,1],[187,1],[188,1],[189,1],[190,1],[191,1],[192,1],[193,1],[194,1],[195,1],[196,1],[197,1],[198,1],[199,1],[200,1]],"c":"force","w":2.6},{"t":"text","p":[117.5,154],"s":"s = 0.5","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":2.6,"sy":220,"pts":[[0,0.01],[1,0.010989],[2,0.0120746],[3,0.0132661],[4,0.0145734],[5,0.0160074],[6,0.01758],[7,0.019304],[8,0.0211935],[9,0.0232636],[10,0.0255305],[11,0.0280121],[12,0.0307272],[13,0.0336964],[14,0.0369415],[15,0.0404861],[16,0.0443552],[17,0.0485752],[18,0.0531745],[19,0.0581825],[20,0.0636306],[21,0.0695511],[22,0.0759777],[23,0.0829453],[24,0.0904893],[25,0.0986456],[26,0.1074502],[27,0.1169387],[28,0.1271457],[29,0.1381044],[30,0.1498454],[31,0.1623965],[32,0.1757815],[33,0.1900194],[34,0.2051236],[35,0.2211007],[36,0.2379497],[37,0.2556612],[38,0.2742167],[39,0.2935877],[40,0.3137355],[41,0.3346112],[42,0.3561549],[43,0.3782972],[44,0.4009587],[45,0.4240519],[46,0.4474815],[47,0.4711467],[48,0.4949424],[49,0.5187609],[50,0.5424945],[51,0.5660368],[52,0.5892848],[53,0.6121407],[54,0.6345136],[55,0.6563206],[56,0.6774877],[57,0.6979512],[58,0.7176573],[59,0.736563],[60,0.7546357],[61,0.7718525],[62,0.7882003],[63,0.8036747],[64,0.8182791],[65,0.8320242],[66,0.8449267],[67,0.8570084],[68,0.8682956],[69,0.8788178],[70,0.8886072],[71,0.8976979],[72,0.906125],[73,0.9139245],[74,0.9211324],[75,0.9277844],[76,0.9339156],[77,0.9395602],[78,0.9447512],[79,0.9495202],[80,0.9538977],[81,0.9579125],[82,0.9615916],[83,0.964961],[84,0.9680445],[85,0.9708649],[86,0.9734433],[87,0.9757991],[88,0.9779506],[89,0.9799149],[90,0.9817074],[91,0.9833427],[92,0.984834],[93,0.9861937],[94,0.987433],[95,0.9885624],[96,0.9895914],[97,0.9905287],[98,0.9913823],[99,0.9921596],[100,0.9928672],[101,0.9935115],[102,0.9940978],[103,0.9946315],[104,0.9951172],[105,0.9955591],[106,0.9959612],[107,0.996327],[108,0.9966598],[109,0.9969625],[110,0.9972379],[111,0.9974884],[112,0.9977162],[113,0.9979234],[114,0.9981118],[115,0.9982832],[116,0.998439],[117,0.9985807],[118,0.9987096],[119,0.9988267],[120,0.9989333],[121,0.9990302],[122,0.9991183],[123,0.9991983],[124,0.9992712],[125,0.9993374],[126,0.9993976],[127,0.9994523],[128,0.9995021],[129,0.9995473],[130,0.9995885],[131,0.9996259],[132,0.9996599],[133,0.9996908],[134,0.9997189],[135,0.9997444],[136,0.9997677],[137,0.9997888],[138,0.999808],[139,0.9998254],[140,0.9998413],[141,0.9998557],[142,0.9998688],[143,0.9998808],[144,0.9998916],[145,0.9999015],[146,0.9999104],[147,0.9999186],[148,0.999926],[149,0.9999327],[150,0.9999388],[151,0.9999444],[152,0.9999494],[153,0.999954],[154,0.9999582],[155,0.999962],[156,0.9999655],[157,0.9999686],[158,0.9999715],[159,0.999974],[160,0.9999764],[161,0.9999786],[162,0.9999805],[163,0.9999823],[164,0.9999839],[165,0.9999854],[166,0.9999867],[167,0.9999879],[168,0.999989],[169,0.99999],[170,0.9999909],[171,0.9999917],[172,0.9999925],[173,0.9999932],[174,0.9999938],[175,0.9999944],[176,0.9999949],[177,0.9999953],[178,0.9999958],[179,0.9999961],[180,0.9999965],[181,0.9999968],[182,0.9999971],[183,0.9999974],[184,0.9999976],[185,0.9999978],[186,0.999998],[187,0.9999982],[188,0.9999984],[189,0.9999985],[190,0.9999986],[191,0.9999988],[192,0.9999989],[193,0.999999],[194,0.9999991],[195,0.9999992],[196,0.9999992],[197,0.9999993],[198,0.9999994],[199,0.9999994],[200,0.9999995]],"c":"force2","w":2.6},{"t":"text","p":[213.4,154],"s":"s = 0.1","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":2.6,"sy":220,"pts":[[0,0.01],[1,0.010099],[2,0.010199],[3,0.0102999],[4,0.0104018],[5,0.0105047],[6,0.0106087],[7,0.0107136],[8,0.0108196],[9,0.0109266],[10,0.0110347],[11,0.0111438],[12,0.011254],[13,0.0113652],[14,0.0114776],[15,0.011591],[16,0.0117056],[17,0.0118213],[18,0.0119381],[19,0.012056],[20,0.0121751],[21,0.0122953],[22,0.0124168],[23,0.0125394],[24,0.0126632],[25,0.0127882],[26,0.0129144],[27,0.0130419],[28,0.0131706],[29,0.0133005],[30,0.0134318],[31,0.0135643],[32,0.013698],[33,0.0138331],[34,0.0139695],[35,0.0141073],[36,0.0142463],[37,0.0143867],[38,0.0145285],[39,0.0146717],[40,0.0148162],[41,0.0149622],[42,0.0151095],[43,0.0152583],[44,0.0154085],[45,0.0155602],[46,0.0157134],[47,0.015868],[48,0.0160242],[49,0.0161818],[50,0.016341],[51,0.0165017],[52,0.016664],[53,0.0168278],[54,0.0169932],[55,0.0171602],[56,0.0173289],[57,0.0174991],[58,0.017671],[59,0.0178446],[60,0.0180198],[61,0.0181967],[62,0.0183753],[63,0.0185557],[64,0.0187378],[65,0.0189216],[66,0.0191072],[67,0.0192946],[68,0.0194838],[69,0.0196748],[70,0.0198676],[71,0.0200623],[72,0.0202589],[73,0.0204573],[74,0.0206577],[75,0.0208599],[76,0.0210641],[77,0.0212703],[78,0.0214784],[79,0.0216885],[80,0.0219007],[81,0.0221148],[82,0.0223311],[83,0.0225493],[84,0.0227697],[85,0.0229922],[86,0.0232167],[87,0.0234435],[88,0.0236723],[89,0.0239034],[90,0.0241367],[91,0.0243722],[92,0.0246099],[93,0.0248499],[94,0.0250921],[95,0.0253367],[96,0.0255836],[97,0.0258328],[98,0.0260844],[99,0.0263384],[100,0.0265947],[101,0.0268536],[102,0.0271148],[103,0.0273785],[104,0.0276447],[105,0.0279135],[106,0.0281847],[107,0.0284586],[108,0.028735],[109,0.029014],[110,0.0292956],[111,0.0295799],[112,0.0298669],[113,0.0301566],[114,0.0304489],[115,0.0307441],[116,0.031042],[117,0.0313427],[118,0.0316462],[119,0.0319525],[120,0.0322617],[121,0.0325738],[122,0.0328889],[123,0.0332068],[124,0.0335278],[125,0.0338517],[126,0.0341786],[127,0.0345086],[128,0.0348417],[129,0.0351778],[130,0.0355171],[131,0.0358596],[132,0.0362052],[133,0.036554],[134,0.036906],[135,0.0372614],[136,0.03762],[137,0.0379819],[138,0.0383471],[139,0.0387157],[140,0.0390878],[141,0.0394632],[142,0.0398421],[143,0.0402245],[144,0.0406104],[145,0.0409999],[146,0.0413929],[147,0.0417895],[148,0.0421898],[149,0.0425937],[150,0.0430014],[151,0.0434127],[152,0.0438278],[153,0.0442467],[154,0.0446694],[155,0.0450959],[156,0.0455264],[157,0.0459607],[158,0.046399],[159,0.0468412],[160,0.0472875],[161,0.0477378],[162,0.0481922],[163,0.0486507],[164,0.0491133],[165,0.0495801],[166,0.050051],[167,0.0505263],[168,0.0510058],[169,0.0514895],[170,0.0519777],[171,0.0524702],[172,0.0529671],[173,0.0534684],[174,0.0539743],[175,0.0544846],[176,0.0549995],[177,0.0555189],[178,0.056043],[179,0.0565717],[180,0.0571052],[181,0.0576433],[182,0.0581862],[183,0.0587339],[184,0.0592864],[185,0.0598438],[186,0.0604061],[187,0.0609733],[188,0.0615455],[189,0.0621227],[190,0.062705],[191,0.0632924],[192,0.0638848],[193,0.0644825],[194,0.0650854],[195,0.0656935],[196,0.0663068],[197,0.0669255],[198,0.0675496],[199,0.068179],[200,0.0688139]],"c":"force3","w":2.6},{"t":"text","p":[608,238.9],"s":"s = 0.01","c":"force3","size":11,"a":"start"}]}
---
Frequency of a favoured variant as a function of the number of generations, starting from $1\%$, for three selection coefficients. All the curves are S-shaped; the spreading time is to a good approximation inversely proportional to the selection coefficient.
:::

## Selection in diploids {#diploidi}

In diploid organisms selection acts on genotypes, and its effect on allele frequencies depends on dominance. A dominant advantageous allele spreads quickly when it is rare, because it already shows in heterozygotes, while it struggles to eliminate completely the recessive allele, which hides in heterozygotes. A recessive advantageous allele, by contrast, spreads extremely slowly as long as it is rare, because almost all its copies are in heterozygotes, where they are not seen.

An instructive case is **heterozygote advantage**. The gene of the beta chain of haemoglobin has an allele, $S$, which in $SS$ homozygotes causes sickle-cell anaemia, a serious disease that without treatment greatly reduces survival. $AS$ heterozygotes are almost always well and are more resistant to the most serious form of malaria, caused by the parasite *Plasmodium falciparum*, than $AA$ homozygotes. In regions where malaria is widespread the fitness of the three genotypes can be written as $1-s_1$ for $AA$, $1$ for $AS$ and $1-s_2$ for $SS$. In these conditions selection preserves both alleles, and the frequency of $S$ tends to an equilibrium value

$$q^\ast=\frac{s_1}{s_1+s_2},$$

at which the losses due to malaria in $AA$ homozygotes balance those due to anaemia in $SS$ homozygotes (figure 6).

::: figura falciforme
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[660,"generations"],"y":[240,"frequency q of the S allele"],"sx":5.6,"sy":440,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[0,"0"],[0.1,"0.1"],[0.2,"0.2"],[0.3,"0.3"],[0.4,"0.4"],[0.5,"0.5"]]},{"t":"line","p":[80,201.1,640,201.1],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[648,205.1],"s":"q* ≈ 0.11","c":"muted","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":5.6,"sy":440,"pts":[[0,0.5],[1,0.3870968],[2,0.3171545],[3,0.271147],[4,0.2390945],[5,0.2157164],[6,0.1980438],[7,0.1843027],[8,0.1733758],[9,0.1645272],[10,0.1572537],[11,0.1512005],[12,0.1461102],[13,0.1417916],[14,0.1381003],[15,0.1349247],[16,0.1321776],[17,0.1297895],[18,0.1277049],[19,0.1258785],[20,0.124273],[21,0.1228579],[22,0.1216073],[23,0.1204996],[24,0.1195167],[25,0.1186429],[26,0.1178649],[27,0.1171712],[28,0.1165519],[29,0.1159985],[30,0.1155035],[31,0.1150602],[32,0.114663],[33,0.1143068],[34,0.1139872],[35,0.1137003],[36,0.1134425],[37,0.1132109],[38,0.1130027],[39,0.1128154],[40,0.1126469],[41,0.1124953],[42,0.1123588],[43,0.1122358],[44,0.1121251],[45,0.1120254],[46,0.1119356],[47,0.1118546],[48,0.1117817],[49,0.1117159],[50,0.1116566],[51,0.1116032],[52,0.111555],[53,0.1115115],[54,0.1114723],[55,0.111437],[56,0.1114051],[57,0.1113764],[58,0.1113504],[59,0.111327],[60,0.1113059],[61,0.1112869],[62,0.1112697],[63,0.1112542],[64,0.1112403],[65,0.1112276],[66,0.1112163],[67,0.111206],[68,0.1111967],[69,0.1111884],[70,0.1111808],[71,0.111174],[72,0.1111679],[73,0.1111623],[74,0.1111573],[75,0.1111528],[76,0.1111488],[77,0.1111451],[78,0.1111418],[79,0.1111388],[80,0.1111361],[81,0.1111336],[82,0.1111314],[83,0.1111295],[84,0.1111277],[85,0.1111261],[86,0.1111246],[87,0.1111233],[88,0.1111221],[89,0.111121],[90,0.1111201],[91,0.1111192],[92,0.1111184],[93,0.1111177],[94,0.111117],[95,0.1111165],[96,0.1111159],[97,0.1111155],[98,0.111115],[99,0.1111147],[100,0.1111143]],"c":"force","w":2.6},{"t":"text","p":[96,36],"s":"q₀ = 0.5","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":5.6,"sy":440,"pts":[[0,0.01],[1,0.0109989],[2,0.0120854],[3,0.0132647],[4,0.0145418],[5,0.0159215],[6,0.0174081],[7,0.0190052],[8,0.0207158],[9,0.022542],[10,0.0244848],[11,0.0265439],[12,0.0287177],[13,0.0310032],[14,0.0333957],[15,0.0358886],[16,0.0384741],[17,0.0411423],[18,0.0438822],[19,0.046681],[20,0.0495249],[21,0.0523993],[22,0.0552889],[23,0.0581779],[24,0.0610509],[25,0.0638926],[26,0.0666884],[27,0.069425],[28,0.0720898],[29,0.0746721],[30,0.0771625],[31,0.0795532],[32,0.081838],[33,0.0840126],[34,0.0860741],[35,0.0880208],[36,0.0898527],[37,0.0915707],[38,0.093177],[39,0.0946743],[40,0.0960664],[41,0.0973572],[42,0.0985513],[43,0.0996537],[44,0.1006693],[45,0.1016032],[46,0.1024606],[47,0.1032465],[48,0.1039658],[49,0.1046233],[50,0.1052237],[51,0.1057713],[52,0.1062702],[53,0.1067244],[54,0.1071375],[55,0.107513],[56,0.107854],[57,0.1081636],[58,0.1084445],[59,0.1086991],[60,0.10893],[61,0.1091391],[62,0.1093285],[63,0.1095],[64,0.1096552],[65,0.1097956],[66,0.1099226],[67,0.1100374],[68,0.1101413],[69,0.1102352],[70,0.1103201],[71,0.1103968],[72,0.1104661],[73,0.1105287],[74,0.1105852],[75,0.1106363],[76,0.1106825],[77,0.1107242],[78,0.1107618],[79,0.1107958],[80,0.1108265],[81,0.1108542],[82,0.1108792],[83,0.1109018],[84,0.1109222],[85,0.1109406],[86,0.1109572],[87,0.1109722],[88,0.1109857],[89,0.1109979],[90,0.111009],[91,0.1110189],[92,0.1110279],[93,0.111036],[94,0.1110433],[95,0.11105],[96,0.1110559],[97,0.1110613],[98,0.1110662],[99,0.1110705],[100,0.1110745]],"c":"force2","w":2.6},{"t":"text","p":[96,261.6],"s":"q₀ = 0.01","c":"force2","size":11,"a":"start"}]}
---
Frequency of the allele $S$ over the generations, starting from $0.5$ and from $0.01$, with $s_1=0.1$ and $s_2=0.8$. From above and from below, the population tends to the equilibrium frequency $q^\ast\simeq0.11$.
:::

With $s_1=0.1$ and $s_2=0.8$ the equilibrium frequency is $0.1/0.9\simeq0.11$. In some populations of sub-Saharan Africa the frequency of the allele $S$ exceeds $15\%$, and its geographical distribution coincides with the historical one of malaria. The case shows that natural selection optimises the average fitness of the population in the local conditions, and that an allele that is harmful in one environment can be maintained by an advantage in another context.

## Selection observed {#osservata}

Natural selection is also observed while it is happening, besides in reconstructions of the past. The most quoted example is that of the peppered moth, *Biston betularia*. Until the middle of the nineteenth century almost all English moths of this species were pale, with small dark spots, and were camouflaged on tree trunks covered with lichens. In 1848 an almost black form, called *carbonaria*, was caught in Manchester. With the industrial revolution soot killed the lichens and blackened the trunks, and the dark form spread: in 1895 it made up about $98\%$ of the moths of the Manchester area. After the laws against air pollution of the 1950s the trend reversed, and today the dark form is rare again.

The explanation proposed as early as the end of the nineteenth century, predation by birds that see better the moths that contrast with the background, was tested in the 1950s by Bernard Kettlewell with experiments of release and recapture. Some criticisms of his methods were overcome by a large experiment carried out by Michael Majerus between 2001 and 2007, published after his death, which confirmed greater predation on the more visible moths. In 2016 the mutation responsible for the dark form was identified: it is the insertion of a transposon in a gene that regulates the development of the wings, which very probably happened around 1819, a few decades before the first capture.

Other examples are just as clear. After the drought of 1977 on the island of Daphne Major, in the Galápagos, Peter and Rosemary Grant observed that the surviving finches had on average larger beaks, suited to opening the hard seeds that were left, and that the difference was passed on to the next generation. Every hospital sees every day the selection of bacteria resistant to antibiotics: in a population of billions of bacteria a few resistant mutants almost always exist, as the experiment of Luria and Delbrück showed, and the antibiotic eliminates the others. And the populations of *Escherichia coli* cultured by the group of Richard Lenski for over thirty-five years have continuously increased their growth rate in the laboratory medium, with a trend that does not yet show a limit.

## Selection in the laboratory {#laboratorio}

Selection works on any system in which there are variation, heredity and differences in reproductive success, and laboratories use it as a tool. The chapter [The RNA world](unit:biology-10) described the selection of RNA molecules in a test tube. With the same principle Frances Arnold, since the 1990s, has made protein enzymes evolve: random mutations are introduced into the gene of an enzyme, the variants obtained are measured and the best are used as the starting point of the next cycle. In a few cycles enzymes are obtained that are able to work in organic solvents, at high temperatures or on reactions that no natural enzyme catalyses. Arnold received the Nobel Prize in Chemistry in 2018, together with George Smith and Gregory Winter, who had applied selection to antibodies and peptides displayed on the surface of bacterial viruses.

**Directed evolution** shows two properties of selection that also hold in nature. The first is that selection works on the available variation: it chooses among the mutations present, and creates none. The second is that it proceeds by small steps, each of which must be advantageous or at least neutral; a function that requires several simultaneous mutations, each useless on its own, is difficult to reach. The appearance of the ability to use citrate in one of Lenski’s populations, after about thirty-one thousand generations, required precisely a sequence of preparatory mutations, and it happened in only one of the twelve populations.

## Selection as a definition of life {#definizione}

What distinguishes a living system from a complex chemical system? In the chapter [What life is](unit:biology-01) we saw that no definition is fully satisfactory. The one proposed by Gerald Joyce and adopted in many of NASA’s astrobiology programmes centres on Darwinian evolution: life is a self-sustaining chemical system capable of Darwinian evolution. The choice has a deep reason. Variation, heredity and selection are the minimum conditions for a system to accumulate information about its environment and become more complex in time; a system that satisfies them will sooner or later produce adaptations, whatever its chemical make-up.

For the search for life elsewhere the definition has two consequences. The first is practical: it is difficult to recognise Darwinian evolution in a sample collected by a rover, which shows the state of a system at one instant. Missions therefore look for indirect signs, such as complex molecules produced in abundance with strong selectivity, discussed in the chapter [Biosignatures and false positives](unit:biology-33). The second is theoretical: the mathematics of selection does not depend on chemistry. The formulas of this chapter would hold for organisms made of silicon, for molecules of a polymer different from DNA or for replicators in an ocean of methane, provided there are copies, errors and differences in success.

## An experiment: hunting for beans {#esperienza}

Selection can be simulated with a predation game, which shows the growth of the frequency of a camouflaged variant and allows the selection coefficient to be estimated.

::: metodo Camouflaged prey
**Materials.** A cloth or a sheet of wrapping paper with a dense, coloured pattern, about one metre by one metre; a hundred white beans and a hundred beans of a colour similar to that of the pattern, for example borlotti; a stopwatch; a table with the columns “generation”, “white”, “coloured” and “frequency of the coloured”.

**Procedure.** Scatter fifty white beans and fifty coloured ones on the cloth. A classmate, the predator, has fifteen seconds to pick up one at a time, with one hand only, as many beans as possible. Count the survivors of each colour; every survivor reproduces, that is, another bean of its colour is added to the cloth, and everything is mixed. Repeat for five generations, changing predator at every turn, and record the frequency of the coloured beans.

**Analysis.** For every generation calculate the ratio of the coloured survivors to the white ones, and estimate the relative fitness of the coloured ones by dividing this ratio by that of the previous generation. Compare the frequency observed with the prediction $p'=p(1+s)/(1+sp)$, using the average estimate of $s$. Discuss why the results of a single group are irregular and what would happen on a white cloth.
:::

The game reproduces the essentials of selection: a heritable difference, the colour, and a difference in survival that depends on the environment, the cloth. The results fluctuate because the populations are small, an effect that the next chapter describes as genetic drift.

## Common mistakes {#errori}

::: errore Thinking that selection creates the variants that are needed
Selection chooses among the variants already produced by mutations and recombination. If a useful variant does not exist, selection cannot make it appear.
:::

::: errore Believing that a dominant allele must become the most frequent
Dominance concerns the way in which alleles show in the heterozygote, and frequencies depend on selection, on drift and on the history of the population. Many dominant alleles are rare.
:::

::: errore Considering the Hardy-Weinberg equilibrium a law that populations always respect
It is a reference model valid under precise assumptions: large population, random mating, no selection, mutation or migration. The deviations from equilibrium are precisely the signals that something is acting on the population.
:::

::: errore Confusing fitness with physical strength
Fitness is relative reproductive success in a given environment. A dark moth has greater fitness on a blackened trunk and lower fitness on a pale one, without being stronger.
:::

::: errore Expecting a small advantage to have negligible effects
An advantage of $1\%$ takes a variant from $1\%$ to $99\%$ in about nine hundred generations, an extremely short time for a microorganism and a short one even on the geological scale for an animal.
:::

## Summary {#sintesi}

::: sintesi In short
- Characters are transmitted through pairs of alleles that separate in the gametes; a cross between heterozygotes gives phenotypes in the ratio $3:1$, and two independent genes in the ratio $9:3:3:1$. The chi-squared test compares data and predictions.
- In a large population with random mating and without evolutionary forces the genotype frequencies are $p^2$, $2pq$ and $q^2$ and stay constant: this is the Hardy-Weinberg equilibrium, the reference model.
- Mutation, migration, drift and selection change the allele frequencies.
- Relative fitness measures reproductive success; with an advantage $s$ a haploid variant passes from $p$ to $p(1+s)/(1+sp)$, and the ratio $p/(1-p)$ grows by a factor $1+s$ at every generation.
- The spread of a favoured variant follows an S-shaped curve; the spreading time is about inversely proportional to $s$.
- In diploids the effect of selection depends on dominance; heterozygote advantage keeps two alleles in equilibrium, as for sickle-cell anaemia in malarial regions.
- Selection is observed in nature, from moths to resistant bacteria, and is used in the laboratory to make molecules evolve; Darwinian evolution is at the centre of the definition of life used in astrobiology.
:::

## Glossary {#glossario}

- **Allele**: each of the alternative forms of a gene.
- **Selection coefficient**: difference between the relative fitness of a variant and that of the reference variant.
- **Dominant**: allele that shows even when it is present in a single copy.
- **Heterozygote**: individual with two different alleles of a gene.
- **Phenotype**: set of the observable characters of an individual.
- **Relative fitness**: reproductive success of a genotype with respect to that of a reference genotype.
- **Allele frequency**: fraction of the alleles of a gene, in a population, that belong to a given form.
- **Genotype**: set of the alleles of an individual for one or more genes.
- **Hardy-Weinberg**: equilibrium of the genotype frequencies $p^2$, $2pq$, $q^2$ in a population without evolutionary forces.
- **Homozygote**: individual with two equal alleles of a gene.
- **Recessive**: allele that shows only when it is present in two copies.
- **Natural selection**: greater reproductive success of the heritable variants best suited to the environment.
- **Heterozygote advantage**: fitness of the heterozygote greater than that of both homozygotes.

## Exercises {#esercizi}

::: esercizio A cross between heterozygotes [base]
Two pea plants $Rr$ are crossed and produce $400$ seeds. How many round seeds and how many wrinkled ones are expected? And from a cross $Rr\times rr$?
>>> soluzione
From the cross $Rr\times Rr$ three quarters round seeds and one quarter wrinkled are expected: $300$ and $100$. From the cross $Rr\times rr$ half of the descendants are $Rr$ and half $rr$: $200$ round and $200$ wrinkled. The second cross, with a recessive homozygote, reveals the genotype of a plant with the dominant phenotype.
:::

::: esercizio Mendel’s ratios [base]
Calculate the ratios of round to wrinkled seeds, $5474$ and $1850$, and of yellow to green seeds, $6022$ and $2001$, in Mendel’s second generation. What ratio does the law of segregation predict?
>>> soluzione
The ratios are $5474/1850\simeq2.96$ and $6022/2001\simeq3.01$, both close to the value $3$ expected for a dominant character over a recessive one.
:::

::: esercizio Counting alleles [base]
In a population of $1000$ individuals there are $490$ homozygotes $AA$, $420$ heterozygotes and $90$ homozygotes $aa$. Calculate the allele frequencies and check whether the population is in Hardy-Weinberg equilibrium.
>>> soluzione
The $A$ alleles are $2\cdot490+420=1400$ out of $2000$: $p=0.7$ and $q=0.3$. The expected frequencies are $p^2=0.49$, $2pq=0.42$ and $q^2=0.09$, equal to those observed: the population is in equilibrium.
:::

::: esercizio Hidden carriers [base]
A recessive character appears in one newborn in $2500$. Assuming the Hardy-Weinberg equilibrium, what fraction of the population carries the allele without showing it?
>>> soluzione
We have $q^2=1/2500$ and $q=0.02$; the heterozygous carriers are $2pq=2\cdot0.98\cdot0.02\simeq0.039$, about one in twenty-five, a hundred times more numerous than the individuals that show the character.
:::

::: esercizio One generation of selection [base]
A haploid variant with $s=0.2$ has frequency $0.5$. What frequency does it have after one generation? And if it started from $0.25$?
>>> soluzione
From $0.5$: $p'=0.6/1.1\simeq0.545$. Da $0.25$:

$$\begin{aligned}p'&=\frac{0.25\cdot1.2}{1+0.2\cdot0.25}\\&=\frac{0.3}{1.05}\simeq0.286.\end{aligned}$$
:::

::: esercizio Measuring an advantage [base]
In a culture the frequency of a variant goes from $0.4$ to $0.5$ in one generation. Estimate the selection coefficient.
>>> soluzione
The ratio $p/(1-p)$ goes from $0.4/0.6\simeq0.667$ to $0.5/0.5=1$, that is, it increases by a factor $1.5$. So $1+s=1.5$ and $s=0.5$.
:::

::: esercizio Mendel’s chi-squared [medio]
Calculate the chi-squared for the counts $315$, $108$, $101$ and $32$ of the cross between two characters, compared with the ratio $9:3:3:1$. The critical value at $5\%$ with three degrees of freedom is $7.81$: should the model be rejected?
>>> soluzione
The expected values out of $556$ seeds are $312.75$, $104.25$, $104.25$ and $34.75$. The contributions are $0.016$, $0.135$, $0.101$ and $0.218$, and the sum is

$$\chi^2\simeq0.47,$$

well below $7.81$: the model should not be rejected, and the agreement is indeed excellent.
:::

::: esercizio Spreading times [medio]
How many generations does a haploid variant need to pass from $1\%$ to $99\%$ with $s=0.5$, $s=0.1$ and $s=0.01$?
>>> soluzione
The numerator is $2\ln99\simeq9.19$. We obtain

$$\begin{aligned}\frac{9.19}{\ln1.5}&\simeq23,\\\frac{9.19}{\ln1.1}&\simeq96,\\\frac{9.19}{\ln1.01}&\simeq924\end{aligned}$$

generations.
:::

::: esercizio The Manchester moth [medio]
Suppose that the dark form of the peppered moth had frequency $1\%$ in 1848 and $98\%$ in 1895, with one generation a year, and treat it as a haploid variant. What constant selection coefficient would explain the change?
>>> soluzione
The ratio $p/(1-p)$ goes from $1/99$ to $98/2=49$, and the logarithm increases by

$$\ln49+\ln99\simeq3.89+4.60=8.49$$

in $47$ generations. So $\ln(1+s)\simeq8.49/47\simeq0.181$ and $s\simeq0.20$. The estimate depends strongly on the initial frequency, which is not known precisely, and the haploid model is a simplification.
:::

::: esercizio Malaria and anaemia [medio]
With fitness $0.9$ for $AA$, $1$ for $AS$ and $0.2$ for $SS$, calculate the equilibrium frequency of the allele $S$ and, at Hardy-Weinberg equilibrium at birth, the frequencies of the homozygotes $SS$ and of the carriers.
>>> soluzione
With $s_1=0.1$ and $s_2=0.8$, $q^\ast=0.1/0.9\simeq0.111$. At birth the homozygotes $SS$ are $q^2\simeq0.012$, about $1.2\%$, and the carriers $2pq\simeq2\cdot0.889\cdot0.111\simeq0.198$, about one in five.
:::

::: esercizio Ten generations [medio]
A haploid variant starts from $p_0=0.01$. Calculate its frequency after ten generations with $s=0.1$ and with $s=0.5$.
>>> soluzione
The initial ratio is $0.01/0.99\simeq0.0101$. With $s=0.1$ it becomes $0.0101\cdot1.1^{10}\simeq0.0262$, and $p\simeq0.0262/1.0262\simeq0.026$. With $s=0.5$ it becomes $0.0101\cdot1.5^{10}\simeq0.582$, and $p\simeq0.582/1.582\simeq0.37$.
:::

::: esercizio An unfavourable variant [medio]
A variant with $s=-0.1$ starts from $p=0.5$. What frequency does it have after ten generations?
>>> soluzione
The ratio $p/(1-p)$, initially $1$, is multiplied by $0.9^{10}\simeq0.349$. So $p\simeq0.349/1.349\simeq0.26$.
:::

::: esercizio When selection is fastest [avanzato]
From the formula $p'=p(1+s)/(1+sp)$ derive the change $\Delta p=p'-p$ in one generation. For what frequency is it greatest when $s$ is small? Calculate it for $p=0.5$ and $s=0.2$.
>>> soluzione
We have

$$\begin{aligned}\Delta p&=\frac{p(1+s)-p(1+sp)}{1+sp}\\&=\frac{sp(1-p)}{1+sp}.\end{aligned}$$

For small $s$ the denominator is about $1$ and $\Delta p\simeq sp(1-p)$, greatest for $p=0.5$. With $s=0.2$ and $p=0.5$: $\Delta p=0.2\cdot0.25/1.1\simeq0.045$.
:::

::: esercizio A recessive advantage [avanzato]
In a diploid organism the homozygote $aa$ has fitness $1+s$ and the other genotypes fitness $1$; for small $s$ the change in one generation is about $\Delta q\simeq sq^2(1-q)$. Compare the speed with that of a haploid variant with the same $s$ when $q=0.01$ and $s=0.1$.
>>> soluzione
In the diploid $\Delta q\simeq0.1\cdot10^{-4}\cdot0.99\simeq9.9\times10^{-6}$; in the haploid $\Delta p\simeq sp(1-p)\simeq9.9\times10^{-4}$. The rare recessive allele grows a hundred times more slowly, that is, by a factor $q$, because almost all its copies are in heterozygotes, where they do not show.
:::

::: esercizio The heterozygote equilibrium [avanzato]
With fitness $1-s_1$, $1$ and $1-s_2$ for $AA$, $AS$ and $SS$, an allele $A$ is found with probability $p$ in an $AA$ and $q$ in an $AS$; an allele $S$ with probability $p$ in an $AS$ and $q$ in an $SS$. Setting the average fitnesses of the two alleles equal, derive $q^\ast$. Calculate the average fitness of the population at equilibrium with $s_1=0.1$ and $s_2=0.8$.
>>> soluzione
The average fitness of $A$ is $p(1-s_1)+q$, that of $S$ is $p+q(1-s_2)$. Setting them equal gives $ps_1=qs_2$, and with $p=1-q$

$$q^\ast=\frac{s_1}{s_1+s_2}.$$

The average fitness is $1-p^2s_1-q^2s_2$, which at equilibrium is

$$\begin{aligned}\bar w&=1-\frac{s_1s_2}{s_1+s_2}\\&=1-\frac{0.08}{0.9}\simeq0.911:\end{aligned}$$

about $9\%$ of conceptions are lost, through malaria or anaemia.
:::

::: esercizio The budget of a directed evolution [avanzato]
In an experiment on directed evolution every cycle increases the activity of an enzyme by $30\%$, and in every cycle a thousand variants are measured. How many cycles and how many measurements are needed to increase the activity a hundred times?
>>> soluzione
We need $1.3^n\ge100$, that is,

$$n\ge\frac{\ln100}{\ln1.3}\simeq17.6,$$

so $18$ cycles and about $18{,}000$ measurements. Small but repeated improvements produce large changes, as in natural selection.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §1.3 (copying errors, adaptation and evolution), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §16.2 (foundations of transmission genetics), §16.3 (segregation), §16.4 (independent assortment), §21.3 (evolution and Hardy-Weinberg equilibrium), §21.4 (natural selection) and §21.5 (migration, mutation and drift). Data and experiments come from the following primary sources.

1. C. Darwin, A. R. Wallace, *Journal of the Proceedings of the Linnean Society, Zoology* 3, 45 (1858); C. Darwin, *On the Origin of Species*, John Murray, 1859.
2. G. Mendel, *Verhandlungen des naturforschenden Vereines in Brünn* 4, 3 (1866); R. A. Fisher, *Annals of Science* 1, 115 (1936).
3. M. K. Bhattacharyya and co-workers, *Cell* 60, 115 (1990): the gene of wrinkled seeds.
4. G. H. Hardy, *Science* 28, 49 (1908); W. Weinberg, *Jahreshefte des Vereins für vaterländische Naturkunde in Württemberg* 64, 368 (1908).
5. J. B. S. Haldane, *Transactions of the Cambridge Philosophical Society* 23, 19 (1924); R. A. Fisher, *The Genetical Theory of Natural Selection*, Clarendon Press, 1930; S. Wright, *Genetics* 16, 97 (1931).
6. A. C. Allison, *British Medical Journal* 1, 290 (1954); F. B. Piel and co-workers, *Nature Communications* 1, 104 (2010): sickle-cell haemoglobin and malaria.
7. L. M. Cook, B. S. Grant, I. J. Saccheri, J. Mallet, *Biology Letters* 8, 609 (2012); A. E. van’t Hof and co-workers, *Nature* 534, 102 (2016); L. M. Cook, J. R. G. Turner, *Biological Journal of the Linnean Society* 129, 765 (2020): the peppered moth.
8. P. T. Boag, P. R. Grant, *Science* 214, 82 (1981): the finches of Daphne Major.
9. Z. D. Blount, C. Z. Borland, R. E. Lenski, *PNAS* 105, 7899 (2008); M. J. Wiser, N. Ribeck, R. E. Lenski, *Science* 342, 1364 (2013): long-term evolution of *E. coli*.
10. F. H. Arnold, *Angewandte Chemie International Edition* 57, 4143 (2018): the directed evolution of enzymes.
11. G. F. Joyce, foreword to D. W. Deamer, G. R. Fleischaker (eds.), *Origins of Life: The Central Concepts*, Jones and Bartlett, 1994: the definition of life.
