---
id: m07
titolo: Random with respect to what
sottotitolo: Five common statements about mutations
tipo: errore
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: mutation; advantageous mutation; mutation rate; error catastrophe; gene duplication
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.3, 20.2; S. E. Luria, M. Delbrück, Genetics 28, 491 (1943); Book of the galaxy, chapter “Mutations and the error threshold”, section “Common mistakes”
c-gr: g/9.81
---

The first living module, abandoned after the move into the trench, preserves the manuals of the first expedition, and the notebook of the substitutions keeps them as a reminder.

## First statement: mutations happen in response to a need {#bisogno}

A bacterium exposed to an antibiotic develops resistance, and the immediate reading is that the exposure caused the mutation.

The experiment of Luria and Delbrück of 1943 showed that the mutation precedes the exposure.

| Hypothesis | Prediction for the number of mutants in parallel cultures |
|---|---|
| mutation induced by the exposure | similar numbers, Poisson distribution |
| spontaneous mutation, earlier | very different numbers, with rare extremely rich cultures |

The observation corresponds to the second row, because a mutation that happened early produces a numerous progeny.

| Culture | Mutants observed in the original experiment |
|---|---|
| typical | 0-5 |
| about one in twenty | 50-200 |
| average | 11.4 |
| variance | 694 |

The ratio of variance to mean is sixty instead of one, so the distribution is not a Poisson one and the hypothesis of induction falls.

::: figura libro-luria
{"w":720,"h":298,"items":[{"t":"text","p":[170,22],"s":"early mutation","c":"ax","size":12},{"t":"line","p":[170,50,100,100],"c":"force","w":2},{"t":"line","p":[170,50,240,100],"c":"muted","w":1.2},{"t":"line","p":[100,100,65,150],"c":"force","w":2},{"t":"line","p":[100,100,135,150],"c":"force","w":2},{"t":"line","p":[240,100,205,150],"c":"muted","w":1.2},{"t":"line","p":[240,100,275,150],"c":"muted","w":1.2},{"t":"line","p":[65,150,47.5,200],"c":"force","w":2},{"t":"line","p":[65,150,82.5,200],"c":"force","w":2},{"t":"line","p":[135,150,117.5,200],"c":"force","w":2},{"t":"line","p":[135,150,152.5,200],"c":"force","w":2},{"t":"line","p":[205,150,187.5,200],"c":"muted","w":1.2},{"t":"line","p":[205,150,222.5,200],"c":"muted","w":1.2},{"t":"line","p":[275,150,257.5,200],"c":"muted","w":1.2},{"t":"line","p":[275,150,292.5,200],"c":"muted","w":1.2},{"t":"line","p":[47.5,200,38.8,250],"c":"force","w":2},{"t":"line","p":[47.5,200,56.2,250],"c":"force","w":2},{"t":"line","p":[82.5,200,73.8,250],"c":"force","w":2},{"t":"line","p":[82.5,200,91.2,250],"c":"force","w":2},{"t":"line","p":[117.5,200,108.8,250],"c":"force","w":2},{"t":"line","p":[117.5,200,126.2,250],"c":"force","w":2},{"t":"line","p":[152.5,200,143.8,250],"c":"force","w":2},{"t":"line","p":[152.5,200,161.2,250],"c":"force","w":2},{"t":"line","p":[187.5,200,178.8,250],"c":"muted","w":1.2},{"t":"line","p":[187.5,200,196.2,250],"c":"muted","w":1.2},{"t":"line","p":[222.5,200,213.8,250],"c":"muted","w":1.2},{"t":"line","p":[222.5,200,231.2,250],"c":"muted","w":1.2},{"t":"line","p":[257.5,200,248.8,250],"c":"muted","w":1.2},{"t":"line","p":[257.5,200,266.2,250],"c":"muted","w":1.2},{"t":"line","p":[292.5,200,283.8,250],"c":"muted","w":1.2},{"t":"line","p":[292.5,200,301.2,250],"c":"muted","w":1.2},{"t":"circle","p":[170,50,6],"c":"force2"},{"t":"circle","p":[100,100,6],"c":"force"},{"t":"circle","p":[240,100,6],"c":"force2"},{"t":"circle","p":[65,150,6],"c":"force"},{"t":"circle","p":[135,150,6],"c":"force"},{"t":"circle","p":[205,150,6],"c":"force2"},{"t":"circle","p":[275,150,6],"c":"force2"},{"t":"circle","p":[47.5,200,6],"c":"force"},{"t":"circle","p":[82.5,200,6],"c":"force"},{"t":"circle","p":[117.5,200,6],"c":"force"},{"t":"circle","p":[152.5,200,6],"c":"force"},{"t":"circle","p":[187.5,200,6],"c":"force2"},{"t":"circle","p":[222.5,200,6],"c":"force2"},{"t":"circle","p":[257.5,200,6],"c":"force2"},{"t":"circle","p":[292.5,200,6],"c":"force2"},{"t":"circle","p":[38.8,250,6],"c":"force"},{"t":"circle","p":[56.2,250,6],"c":"force"},{"t":"circle","p":[73.8,250,6],"c":"force"},{"t":"circle","p":[91.2,250,6],"c":"force"},{"t":"circle","p":[108.8,250,6],"c":"force"},{"t":"circle","p":[126.2,250,6],"c":"force"},{"t":"circle","p":[143.8,250,6],"c":"force"},{"t":"circle","p":[161.2,250,6],"c":"force"},{"t":"circle","p":[178.8,250,6],"c":"force2"},{"t":"circle","p":[196.2,250,6],"c":"force2"},{"t":"circle","p":[213.8,250,6],"c":"force2"},{"t":"circle","p":[231.2,250,6],"c":"force2"},{"t":"circle","p":[248.8,250,6],"c":"force2"},{"t":"circle","p":[266.2,250,6],"c":"force2"},{"t":"circle","p":[283.8,250,6],"c":"force2"},{"t":"circle","p":[301.2,250,6],"c":"force2"},{"t":"text","p":[550,22],"s":"late mutation","c":"ax","size":12},{"t":"line","p":[550,50,480,100],"c":"muted","w":1.2},{"t":"line","p":[550,50,620,100],"c":"muted","w":1.2},{"t":"line","p":[480,100,445,150],"c":"muted","w":1.2},{"t":"line","p":[480,100,515,150],"c":"muted","w":1.2},{"t":"line","p":[620,100,585,150],"c":"muted","w":1.2},{"t":"line","p":[620,100,655,150],"c":"muted","w":1.2},{"t":"line","p":[445,150,427.5,200],"c":"muted","w":1.2},{"t":"line","p":[445,150,462.5,200],"c":"muted","w":1.2},{"t":"line","p":[515,150,497.5,200],"c":"muted","w":1.2},{"t":"line","p":[515,150,532.5,200],"c":"muted","w":1.2},{"t":"line","p":[585,150,567.5,200],"c":"muted","w":1.2},{"t":"line","p":[585,150,602.5,200],"c":"muted","w":1.2},{"t":"line","p":[655,150,637.5,200],"c":"muted","w":1.2},{"t":"line","p":[655,150,672.5,200],"c":"muted","w":1.2},{"t":"line","p":[427.5,200,418.8,250],"c":"force","w":2},{"t":"line","p":[427.5,200,436.2,250],"c":"muted","w":1.2},{"t":"line","p":[462.5,200,453.8,250],"c":"muted","w":1.2},{"t":"line","p":[462.5,200,471.2,250],"c":"muted","w":1.2},{"t":"line","p":[497.5,200,488.8,250],"c":"muted","w":1.2},{"t":"line","p":[497.5,200,506.2,250],"c":"muted","w":1.2},{"t":"line","p":[532.5,200,523.8,250],"c":"muted","w":1.2},{"t":"line","p":[532.5,200,541.2,250],"c":"muted","w":1.2},{"t":"line","p":[567.5,200,558.8,250],"c":"muted","w":1.2},{"t":"line","p":[567.5,200,576.2,250],"c":"muted","w":1.2},{"t":"line","p":[602.5,200,593.8,250],"c":"muted","w":1.2},{"t":"line","p":[602.5,200,611.2,250],"c":"muted","w":1.2},{"t":"line","p":[637.5,200,628.8,250],"c":"muted","w":1.2},{"t":"line","p":[637.5,200,646.2,250],"c":"muted","w":1.2},{"t":"line","p":[672.5,200,663.8,250],"c":"muted","w":1.2},{"t":"line","p":[672.5,200,681.2,250],"c":"muted","w":1.2},{"t":"circle","p":[550,50,6],"c":"force2"},{"t":"circle","p":[480,100,6],"c":"force2"},{"t":"circle","p":[620,100,6],"c":"force2"},{"t":"circle","p":[445,150,6],"c":"force2"},{"t":"circle","p":[515,150,6],"c":"force2"},{"t":"circle","p":[585,150,6],"c":"force2"},{"t":"circle","p":[655,150,6],"c":"force2"},{"t":"circle","p":[427.5,200,6],"c":"force2"},{"t":"circle","p":[462.5,200,6],"c":"force2"},{"t":"circle","p":[497.5,200,6],"c":"force2"},{"t":"circle","p":[532.5,200,6],"c":"force2"},{"t":"circle","p":[567.5,200,6],"c":"force2"},{"t":"circle","p":[602.5,200,6],"c":"force2"},{"t":"circle","p":[637.5,200,6],"c":"force2"},{"t":"circle","p":[672.5,200,6],"c":"force2"},{"t":"circle","p":[418.8,250,6],"c":"force"},{"t":"circle","p":[436.2,250,6],"c":"force2"},{"t":"circle","p":[453.8,250,6],"c":"force2"},{"t":"circle","p":[471.2,250,6],"c":"force2"},{"t":"circle","p":[488.8,250,6],"c":"force2"},{"t":"circle","p":[506.2,250,6],"c":"force2"},{"t":"circle","p":[523.8,250,6],"c":"force2"},{"t":"circle","p":[541.2,250,6],"c":"force2"},{"t":"circle","p":[558.8,250,6],"c":"force2"},{"t":"circle","p":[576.2,250,6],"c":"force2"},{"t":"circle","p":[593.8,250,6],"c":"force2"},{"t":"circle","p":[611.2,250,6],"c":"force2"},{"t":"circle","p":[628.8,250,6],"c":"force2"},{"t":"circle","p":[646.2,250,6],"c":"force2"},{"t":"circle","p":[663.8,250,6],"c":"force2"},{"t":"circle","p":[681.2,250,6],"c":"force2"},{"t":"text","p":[170,282],"s":"8 resistant out of 16","c":"force","size":12},{"t":"text","p":[550,282],"s":"1 resistant out of 16","c":"force","size":12}]}
---
The idea of the experiment of Luria and Delbrück. If a mutation appears early in the growth of a culture, all the descendants of the mutated cell are resistant; if it appears late, the resistant cells are few. Random mutations therefore produce cultures with very different numbers of resistant cells, some with an exceptionally high number.
:::

## Second statement: random means without causes {#casuale}

Mutations have precise physical and chemical causes, and the word random indicates only the absence of correlation with usefulness.

| Sense of “random” | True for mutations |
|---|---|
| without a cause | no |
| unpredictable in the single event | yes |
| uniform along the genome | no |
| independent of the organism’s need | yes |

The third row deserves attention: there are hot spots with rates a hundred times above the average, so randomness does not imply uniformity.

## Third statement: mutations are nearly always harmful {#dannose}

| Category | Fraction estimated in bacteria |
|---|---|
| lethal | 1-3% |
| harmful | 20-30% |
| neutral or nearly so | 60-70% |
| advantageous | 0.01-1% |

The third row dominates, and the reason lies in the degeneracy of the code and in the tolerance of proteins to substitutions in non-critical positions.

## Fourth statement: more mutations mean more evolution {#piu}

The relation has an intermediate maximum, because too low a rate limits the variation while too high a rate destroys the information.

| Rate | Effect on the population |
|---|---|
| very low | slow adaptation |
| optimal | rapid adaptation, information conserved |
| high | numerous defective variants |
| beyond the threshold | error catastrophe |

The optimal row depends on the speed at which the environment changes, so no value is universally better.

## Fifth statement: one mutation changes one trait {#carattere}

The correspondence holds for a few cases, such as sickle cell anaemia, and falls for most traits.

| Trait | Genes involved |
|---|---|
| AB0 blood group | 1 |
| sickle cell anaemia | 1 |
| human height | over 10,000 variants |
| resistance to an antibiotic | from 1 to dozens |

The third row is the typical example, and the notebook of the substitutions notes that the first and the second row are exactly the cases that appear in the textbooks, which explains why the mistake persists.

## What the programme has corrected {#corretto}

| Practice of the first expedition | Present practice |
|---|---|
| average of the mutants over a few cultures | estimate from the fraction of cultures without mutants |
| one marker alone, no correction | correction for the fraction of inactivating mutations |
| rate reported without the conditions | rate reported with temperature and medium |

The first row corrects the statistical mistake that the experiment of Luria and Delbrück had already identified in 1943, and the notebook notes that the first expedition had repeated it in full before noticing.

## Where these mistakes come from {#origine}

Three of the five statements have an identifiable origin, and knowing it helps to correct them.

| Statement | Origin |
|---|---|
| mutations answer a need | Lamarckism, surviving as a spontaneous intuition |
| random means without causes | confusion between two senses of the word |
| one mutation changes one trait | the school cases, all of them monogenic |

The third row has a precise teaching reason: the traits that appear in the textbooks are those with a simple genetic basis, because they are the only ones explainable in one page, and the student generalises from a selected sample.

| Trait in the textbooks | Genes involved | Why it appears in the textbooks |
|---|---|---|
| AB0 blood group | 1 | simple and verifiable |
| sickle cell anaemia | 1 | one base, one clear effect |
| colour of pea seeds | 1 | historical, Mendel’s experiments |
| height | over 10,000 variants | absent from the elementary textbooks |

The last row is the typical case and the hardest to treat, and therefore the one that students meet last or never.

The register of the internal course of {{colonia}} reports the correction that Garofani uses: asking which human traits are known with a single gene responsible, and pointing out that the list is short and made almost entirely of rare diseases.

The reason is selective: a common and advantageous trait depends on many genes because many pathways contribute to building it, while a defect can come from the breaking of a single one of them. The asymmetry explains why medical genetics gives the impression of a correspondence between genes and traits that population genetics does not confirm.

## Questions {#esercizi}

::: esercizio Variance and mean [base]
Why does a ratio of variance to mean of sixty rule out induction?
>>> soluzione
Because mutations induced by the exposure would be independent events at the moment of the count, so distributed according to Poisson, where variance and mean coincide. A much greater ratio indicates that the events happened earlier and produced progenies of very different sizes.
:::

::: esercizio Random and uniform [medio]
Why does random not mean uniform?
>>> soluzione
Because randomness concerns the absence of correlation with usefulness, while uniformity concerns the distribution along the genome. There are hot spots with rates a hundred times above the average, so mutations are random with respect to need and uneven in space.
:::

::: esercizio The optimal rate [avanzato]
Why is there no universally better mutation rate?
>>> soluzione
Because the convenient value depends on the speed at which the environment changes. In a stable environment the population is already adapted, so almost every mutation makes things worse and the best rate is the lowest obtainable. In a rapidly changing environment, such as a host with active defences, a high rate produces suitable variants before the population goes extinct, and the cost of the defective variants is made up for.
:::
