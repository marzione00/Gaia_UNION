---
id: m02
titolo: Building a tree and correcting the distances
sottotitolo: Alignment, methods of reconstruction, saturation and the Jukes-Cantor model
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: alignment; homologous sequence; distance method; maximum parsimony; maximum likelihood; saturation; Jukes-Cantor model; evolutionary distance; branch support
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.2-22.3; T. H. Jukes, C. R. Cantor, Evolution of protein molecules, 1969; Book of the galaxy, chapter “The universal tree and LUCA”, section “Building a tree”
c-gr: g/9.81
---

The computing station of the base occupies a pressurised container and reconstructs trees for the whole network of {{pianeta}}, with three different methods on the same data.

## From the alignment to the tree {#passi}

| Step | Operation | Typical mistake |
|---|---|---|
| 1 | checking the orthology of the sequences | including paralogues |
| 2 | aligning, inserting gaps where needed | forcing the alignment of repeated regions |
| 3 | discarding the uncertain columns | discarding too many and losing signal |
| 4 | reconstructing the tree | trusting a single method |
| 5 | measuring the support of the nodes | reporting the tree without the values |

The second step determines the quality of all the rest, because every column of the alignment states that those bases derive from the same ancestral position, and a wrong alignment produces a wrong tree with excellent support values.

| Method | Criterion | Cost of calculation |
|---|---|---|
| distance, UPGMA or neighbor joining | joins the closest first | low |
| maximum parsimony | minimises the changes needed | medium |
| maximum likelihood | maximises the probability of the data under a model | high |
| Bayesian inference | explores the posterior distribution of the trees | very high |

The first row is enough for numerous samples and similar sequences, the last two are needed when the sequences are distant, because only they use an explicit model of the substitutions.

## Why the differences underestimate {#saturazione}

When two sequences separate, each one accumulates mutations, and the fraction of positions that differ grows with the time. The growth slows down, though, because a second mutation at the same position can bring the base back to the starting one or mask the first.

| Type of event at the same position | Effect on the difference observed |
|---|---|
| a single substitution | the position turns out different |
| two substitutions in the same sequence | the position can become equal again |
| parallel substitutions in the two sequences | the position turns out equal |
| different successive substitutions | the position turns out different, with two events |

The first row is the only case in which the direct count is exact, and the other three explain why the fraction observed of positions that differ always stays lower than the number of substitutions that have happened.

With four equiprobable bases, two sequences with no kinship at all differ in three quarters of the positions: this is the value of **saturation**, beyond which the difference observed stops growing and loses all information about the time.

| Evolutionary distance $d$ | Fraction expected of positions that differ |
|---|---|
| 0.1 | 0.094 |
| 0.3 | 0.247 |
| 0.5 | 0.365 |
| 1.0 | 0.552 |
| 2.0 | 0.698 |
| 3.0 | 0.736 |

The last two rows differ little although they correspond to very different distances, so in that region a small uncertainty on the fraction observed translates into an enormous uncertainty on the distance.

## The Jukes-Cantor model {#jukes}

The simplest model assumes that all the substitutions among the four bases happen with the same probability. Calling $p$ the fraction of positions that differ and $d$ the mean number of substitutions per position, the model gives

$$p=\frac34\left(1-\mathrm e^{-4d/3}\right)$$

and, solving for $d$,

$$d=-\frac34\ln\left(1-\frac{4p}{3}\right)$$

| $p$ observed | $d$ corrected | Ratio $d/p$ |
|---|---|---|
| 0.05 | 0.052 | 1.03 |
| 0.10 | 0.107 | 1.07 |
| 0.20 | 0.233 | 1.16 |
| 0.30 | 0.383 | 1.28 |
| 0.40 | 0.572 | 1.43 |
| 0.50 | 0.824 | 1.65 |
| 0.60 | 1.207 | 2.01 |
| 0.70 | 2.031 | 2.90 |

The first row shows that for similar sequences the correction is negligible, and the last that for distant sequences the direct count underestimates by a factor of almost three.

For small $d$ the series expansion gives $p\approx d-\frac23 d^2$: at $d=0,1$ the approximate formula gives 0.0933 against the exact value 0.0936, so the error stays below half a per cent.

| $p$ observed | $d$ calculable |
|---|---|
| 0.70 | yes, 2.03 |
| 0.74 | yes, 3.24, with a large uncertainty |
| 0.75 | no, the argument of the logarithm vanishes |
| over 0.75 | no, the model does not apply |

The third row marks the mathematical limit of the model: once saturation is reached the distance diverges, and no correction can recover information that the sequences have lost.

::: figura libro-saturazione
{"w":820,"h":285,"items":[{"t":"axes","o":[80,250],"x":[710,"substitutions per site d"],"y":[240,"fraction of different sites p"],"sx":180,"sy":280,"xt":[[0,"0"],[0.5,"0.5"],[1,"1"],[1.5,"1.5"],[2,"2"],[2.5,"2.5"],[3,"3"]],"yt":[[0,"0"],[0.25,"0.25"],[0.5,"0.5"],[0.75,"0.75"]]},{"t":"plot","o":[80,250],"sx":180,"sy":280,"pts":[[0,0],[0.01,0.0099336],[0.02,0.0197357],[0.03,0.0294079],[0.04,0.038952],[0.05,0.0483698],[0.06,0.0576627],[0.07,0.0668326],[0.08,0.0758811],[0.09,0.0848097],[0.1,0.09362],[0.11,0.1023137],[0.12,0.1108922],[0.13,0.119357],[0.14,0.1277098],[0.15,0.1359519],[0.16,0.1440849],[0.17,0.1521101],[0.18,0.1600291],[0.19,0.1678432],[0.2,0.1755537],[0.21,0.1831622],[0.22,0.1906699],[0.23,0.1980781],[0.24,0.2053882],[0.25,0.2126015],[0.26,0.2197193],[0.27,0.2267428],[0.28,0.2336732],[0.29,0.2405119],[0.3,0.24726],[0.31,0.2539187],[0.32,0.2604892],[0.33,0.2669727],[0.34,0.2733703],[0.35,0.2796832],[0.36,0.2859125],[0.37,0.2920592],[0.38,0.2981246],[0.39,0.3041096],[0.4,0.3100153],[0.41,0.3158429],[0.42,0.3215932],[0.43,0.3272674],[0.44,0.3328664],[0.45,0.3383913],[0.46,0.343843],[0.47,0.3492224],[0.48,0.3545307],[0.49,0.3597686],[0.5,0.3649372],[0.51,0.3700373],[0.52,0.3750698],[0.53,0.3800357],[0.54,0.3849358],[0.55,0.389771],[0.56,0.3945422],[0.57,0.3992502],[0.58,0.4038958],[0.59,0.4084799],[0.6,0.4130033],[0.61,0.4174667],[0.62,0.4218711],[0.63,0.4262171],[0.64,0.4305056],[0.65,0.4347372],[0.66,0.4389128],[0.67,0.4430331],[0.68,0.4470988],[0.69,0.4511107],[0.7,0.4550695],[0.71,0.4589758],[0.72,0.4628303],[0.73,0.4666339],[0.74,0.470387],[0.75,0.4740904],[0.76,0.4777448],[0.77,0.4813508],[0.78,0.484909],[0.79,0.4884201],[0.8,0.4918847],[0.81,0.4953034],[0.82,0.4986768],[0.83,0.5020055],[0.84,0.5052902],[0.85,0.5085313],[0.86,0.5117295],[0.87,0.5148854],[0.88,0.5179994],[0.89,0.5210722],[0.9,0.5241043],[0.91,0.5270963],[0.92,0.5300486],[0.93,0.5329618],[0.94,0.5358365],[0.95,0.538673],[0.96,0.541472],[0.97,0.5442339],[0.98,0.5469593],[0.99,0.5496485],[1,0.5523021],[1.01,0.5549206],[1.02,0.5575044],[1.03,0.560054],[1.04,0.5625698],[1.05,0.5650523],[1.06,0.5675019],[1.07,0.569919],[1.08,0.5723042],[1.09,0.5746577],[1.1,0.5769801],[1.11,0.5792717],[1.12,0.581533],[1.13,0.5837643],[1.14,0.5859661],[1.15,0.5881387],[1.16,0.5902825],[1.17,0.5923979],[1.18,0.5944854],[1.19,0.5965451],[1.2,0.5985776],[1.21,0.6005832],[1.22,0.6025622],[1.23,0.604515],[1.24,0.6064419],[1.25,0.6083433],[1.26,0.6102195],[1.27,0.6120709],[1.28,0.6138977],[1.29,0.6157004],[1.3,0.6174792],[1.31,0.6192344],[1.32,0.6209664],[1.33,0.6226754],[1.34,0.6243618],[1.35,0.6260258],[1.36,0.6276679],[1.37,0.6292881],[1.38,0.6308869],[1.39,0.6324646],[1.4,0.6340213],[1.41,0.6355574],[1.42,0.6370732],[1.43,0.6385689],[1.44,0.6400448],[1.45,0.6415011],[1.46,0.6429382],[1.47,0.6443562],[1.48,0.6457554],[1.49,0.6471361],[1.5,0.6484985],[1.51,0.6498429],[1.52,0.6511695],[1.53,0.6524785],[1.54,0.6537701],[1.55,0.6550447],[1.56,0.6563023],[1.57,0.6575434],[1.58,0.6587679],[1.59,0.6599763],[1.6,0.6611686],[1.61,0.6623452],[1.62,0.6635062],[1.63,0.6646518],[1.64,0.6657822],[1.65,0.6668976],[1.66,0.6679983],[1.67,0.6690844],[1.68,0.6701561],[1.69,0.6712136],[1.7,0.6722572],[1.71,0.6732868],[1.72,0.6743029],[1.73,0.6753055],[1.74,0.6762948],[1.75,0.677271],[1.76,0.6782343],[1.77,0.6791848],[1.78,0.6801228],[1.79,0.6810483],[1.8,0.6819615],[1.81,0.6828627],[1.82,0.6837519],[1.83,0.6846294],[1.84,0.6854952],[1.85,0.6863495],[1.86,0.6871926],[1.87,0.6880245],[1.88,0.6888453],[1.89,0.6896553],[1.9,0.6904546],[1.91,0.6912432],[1.92,0.6920214],[1.93,0.6927894],[1.94,0.6935471],[1.95,0.6942948],[1.96,0.6950326],[1.97,0.6957607],[1.98,0.696479],[1.99,0.6971879],[2,0.6978874],[2.01,0.6985776],[2.02,0.6992587],[2.03,0.6999308],[2.04,0.7005939],[2.05,0.7012483],[2.06,0.701894],[2.07,0.7025312],[2.08,0.7031599],[2.09,0.7037803],[2.1,0.7043925],[2.11,0.7049965],[2.12,0.7055926],[2.13,0.7061808],[2.14,0.7067611],[2.15,0.7073338],[2.16,0.7078989],[2.17,0.7084565],[2.18,0.7090068],[2.19,0.7095497],[2.2,0.7100855],[2.21,0.7106142],[2.22,0.7111358],[2.23,0.7116506],[2.24,0.7121585],[2.25,0.7126597],[2.26,0.7131543],[2.27,0.7136423],[2.28,0.7141238],[2.29,0.714599],[2.3,0.7150679],[2.31,0.7155306],[2.32,0.7159871],[2.33,0.7164376],[2.34,0.7168821],[2.35,0.7173208],[2.36,0.7177536],[2.37,0.7181807],[2.38,0.7186021],[2.39,0.719018],[2.4,0.7194283],[2.41,0.7198333],[2.42,0.7202328],[2.43,0.7206271],[2.44,0.7210161],[2.45,0.7214],[2.46,0.7217788],[2.47,0.7221526],[2.48,0.7225214],[2.49,0.7228854],[2.5,0.7232445],[2.51,0.7235989],[2.52,0.7239486],[2.53,0.7242936],[2.54,0.7246341],[2.55,0.72497],[2.56,0.7253016],[2.57,0.7256287],[2.58,0.7259515],[2.59,0.72627],[2.6,0.7265843],[2.61,0.7268944],[2.62,0.7272005],[2.63,0.7275024],[2.64,0.7278004],[2.65,0.7280945],[2.66,0.7283846],[2.67,0.7286709],[2.68,0.7289534],[2.69,0.7292321],[2.7,0.7295072],[2.71,0.7297786],[2.72,0.7300465],[2.73,0.7303107],[2.74,0.7305715],[2.75,0.7308289],[2.76,0.7310828],[2.77,0.7313333],[2.78,0.7315806],[2.79,0.7318245],[2.8,0.7320653],[2.81,0.7323028],[2.82,0.7325372],[2.83,0.7327685],[2.84,0.7329967],[2.85,0.7332219],[2.86,0.7334441],[2.87,0.7336634],[2.88,0.7338798],[2.89,0.7340933],[2.9,0.734304],[2.91,0.7345119],[2.92,0.734717],[2.93,0.7349194],[2.94,0.7351192],[2.95,0.7353163],[2.96,0.7355108],[2.97,0.7357027],[2.98,0.735892],[2.99,0.7360789],[3,0.7362633]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":180,"sy":280,"pts":[[0,0],[0.01,0.01],[0.02,0.02],[0.03,0.03],[0.04,0.04],[0.05,0.05],[0.06,0.06],[0.07,0.07],[0.08,0.08],[0.09,0.09],[0.1,0.1],[0.11,0.11],[0.12,0.12],[0.13,0.13],[0.14,0.14],[0.15,0.15],[0.16,0.16],[0.17,0.17],[0.18,0.18],[0.19,0.19],[0.2,0.2],[0.21,0.21],[0.22,0.22],[0.23,0.23],[0.24,0.24],[0.25,0.25],[0.26,0.26],[0.27,0.27],[0.28,0.28],[0.29,0.29],[0.3,0.3],[0.31,0.31],[0.32,0.32],[0.33,0.33],[0.34,0.34],[0.35,0.35],[0.36,0.36],[0.37,0.37],[0.38,0.38],[0.39,0.39],[0.4,0.4],[0.41,0.41],[0.42,0.42],[0.43,0.43],[0.44,0.44],[0.45,0.45],[0.46,0.46],[0.47,0.47],[0.48,0.48],[0.49,0.49],[0.5,0.5],[0.51,0.51],[0.52,0.52],[0.53,0.53],[0.54,0.54],[0.55,0.55],[0.56,0.56],[0.57,0.57],[0.58,0.58],[0.59,0.59],[0.6,0.6],[0.61,0.61],[0.62,0.62],[0.63,0.63],[0.64,0.64],[0.65,0.65],[0.66,0.66],[0.67,0.67],[0.68,0.68],[0.69,0.69],[0.7,0.7],[0.71,0.71],[0.72,0.72],[0.73,0.73],[0.74,0.74],[0.75,0.75]],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[80,40,620,40],"c":"force","w":1.2,"dash":true},{"t":"text","p":[628,44],"s":"limit 3/4","c":"force","size":11,"a":"start"},{"t":"text","p":[183.6,72.4],"s":"p = d","c":"muted","size":11,"a":"end"},{"t":"circle","p":[170,147.8,5],"c":"force4"},{"t":"circle","p":[620,43.8,5],"c":"force4"},{"t":"text","p":[180,161.8],"s":"d = 0.5: p ≈ 0.365","c":"force4","size":11,"a":"start"}]}
---
Fraction of different sites as a function of the number of substitutions per site according to the Jukes-Cantor model. For small distances the fraction coincides with the distance, dashed line; for large distances it approaches the limit of $3/4$, and the observed differences no longer distinguish between very different divergences.
:::

## The calculations of the station {#conti}

The sample of the mats and the reference strain brought by the colony differ in 375 positions out of 1,500 of the ribosomal RNA.

| Quantity | Value |
|---|---|
| positions compared | 1,500 |
| positions that differ | 375 |
| fraction $p$ | 0.250 |
| corrected distance $d$ | 0.304 |
| substitutions estimated over the whole molecule | 456 |

The difference between the second and the last row is the contribution of the multiple substitutions: 81 substitutions that happened and are invisible in the direct comparison.

Branka Pavlović notes in the register of the branches that the station applies the correction even when it is negligible, because the habit of always applying it costs less than the discipline of remembering when it is needed.

## Aligning before counting {#allineare}

The alignment is the step that the station redoes most often, because every choice about the uncertain columns changes the distances.

| Treatment of the uncertain columns | Positions kept out of 1,542 | Nodes with bootstrap over 70 |
|---|---|---|
| no discarding | 1,542 | 13 |
| discarding of the columns with gaps in over half of the sequences | 1,423 | 17 |
| discarding of the regions of maximum variability | 1,211 | 20 |
| discarding of every column with at least one gap | 712 | 15 |

The third row is the compromise that the programme adopts, and the fourth shows that discarding too much reduces the support as much as discarding too little, because it removes signal together with the noise.

| Region of the 16S ribosomal RNA | Variability | Use |
|---|---|---|
| conserved regions | low | alignment between different domains |
| variable regions V1-V9 | high | distinction between close species |
| exposed loops | very high | discarded in distant comparisons |

The first row is what makes the molecule suited to the universal tree, because without regions that can be aligned between bacteria and archaea no comparison would be possible.

## Three methods on the same data {#tremetodi}

The protocol of the station requires every tree to be reconstructed with three methods and the topologies to be compared.

| Method | Nodes out of 23 | Nodes in agreement with the other two |
|---|---|---|
| neighbor joining | 23 | 19 |
| maximum parsimony | 23 | 20 |
| maximum likelihood | 23 | 21 |

The four nodes on which the methods diverge are the same ones that the bootstrap signals as weak, so the two criteria of solidity agree.

| Cause of disagreement | Remedy |
|---|---|
| long branches attracted by their length | add intermediate taxa |
| inadequate model of substitution | use a model with variable rates |
| uncertain alignment in a region | discard that region |
| branchings close together in time | collapse the node into a polytomy |

The first row describes long-branch attraction, the systematic error whereby two very divergent lines are grouped together through the sheer quantity of changes accumulated, and the remedy requires new material instead of new calculation.

Esteri Niemelä notes that the value of the protocol lies in the disagreements: three methods that agree add little to what the first said, three methods that diverge indicate exactly where the tree has to be treated with caution.

## What stays in the register {#registro}

Every tree reconstructed at the station leaves five fixed entries in the register of the branches: the code of the alignment, the treatment applied to the uncertain columns, the model of substitution, the method of reconstruction and the support values of the nodes.

| Entry | Why the register requires it |
|---|---|
| code of the alignment | it allows the tree to be redone on the same data |
| treatment of the columns | the choice changes the distances |
| model of substitution | the correction depends on the model |
| method of reconstruction | different methods give different topologies |
| support values | they tell the solid nodes from the unresolved ones |

The first row is the condition of every later check: a tree reconstructed from a lost alignment stays a drawing, because nobody can redo it to check it.

The register of {{colonia}} counts 318 trees deposited in five seasons, of which 41 redone by a different operator as a control. In 38 cases the topology of the solid nodes turned out identical; in the three remaining ones the difference concerned nodes that the bootstrap placed below fifty, that is, nodes that the protocol prescribed collapsing from the start.

The rate of reproducibility measured in this way, 38 cases out of 41, holds only for the topologies: the lengths of the branches always differ by a few per cent between two independent reconstructions, because they depend on the treatment of the uncertain columns, and the register reports them with two significant figures to remind whoever reads them again. The same rule holds for the corrected distances: the value deposited is the one calculated on the alignment deposited, and a third figure would suggest a precision that the starting material does not possess. Whoever reads them again therefore finds in the register the numbers together with the margin within which they are to be taken.

## Questions {#esercizi}

::: esercizio Saturation [base]
Why do two sequences with no kinship differ in three quarters of the positions instead of in all of them?
>>> soluzione
Because at every position the two sequences carry a base chosen independently among four: the probability that they coincide by chance is a quarter, so they differ in three quarters of the positions.
:::

::: esercizio Applying the correction [medio]
Two sequences differ in 240 positions out of 1,200. Calculate the corrected distance.
>>> soluzione
The fraction observed is $p=240/1200=0,20$. The model gives $d=-0,75\ln(1-4\cdot 0,20/3)=-0,75\ln(0,7333)=0,233$ substitutions per position, against the 0.200 counted directly, so about 280 substitutions over the whole sequence instead of 240.
:::

::: esercizio The limit of the model [avanzato]
Why does the formula lose its meaning when the fraction observed reaches three quarters?
>>> soluzione
Because the argument of the logarithm is $1-4p/3$, which vanishes for $p=0,75$: the logarithm diverges and the distance estimated becomes infinite. The biological reason is that three quarters is the difference expected between sequences with no kinship at all, so a pair that reaches that value is compatible with any sufficiently large evolutionary distance, and the data stop containing information about the time elapsed.
:::
