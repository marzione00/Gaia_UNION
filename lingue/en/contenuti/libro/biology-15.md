---
unit: biology-15
titolo: The universal tree and LUCA
sottotitolo: Molecular phylogeny, the three domains of life and the last universal common ancestor
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §9.3; J. R. Morris et al., Biology: How Life Works, 2nd ed., §23.1, 23.2, 26.1, 26.6, 27.2
---

## Before you start {#apertura}

In July 1837, in his Notebook B, Charles Darwin drew a small branching tree and wrote two words above it: “I think”. Twenty-two years later the only figure in the *Origin of Species* was still a tree, with the living species at the tips of the branches and their common ancestors at the points where the branches separate. If all species descend with modification from common ancestors, their history has the shape of a tree, and going back along the branches we arrive at a single root.

For a century the root remained out of reach. Trees were built by comparing the form of organisms and fossils, and these tools work well for animals and plants, badly for microorganisms, which have simple forms and rare fossils, and not at all for comparing a bacterium with a fungus. The turning point came in the 1970s, when Carl Woese had the idea of comparing a molecule present in all living things, the RNA of the small subunit of the ribosome. In 1977 he discovered that some microorganisms considered bacteria, the methanogens, were as different from bacteria as animals are: living things are divided into three great groups, the **domains** of Bacteria, Archaea and Eukaryotes.

At the point where the branches of the three domains join stands the **last universal common ancestor**, denoted by the abbreviation **LUCA**, the population from which all organisms living today descend. This chapter explains how phylogenetic trees are read and built, why the differences between very distant sequences underestimate the number of mutations that have happened, how ribosomal RNA revealed the three domains, how the root of the tree is placed and what we know, or think we know, about LUCA: where it lived, what it ate, when it lived.

::: obiettivi
- read a phylogenetic tree, recognising root, nodes, sister groups and branch lengths;
- describe the steps in building a tree from aligned sequences;
- use the Jukes-Cantor model to correct the distances between sequences;
- explain why ribosomal RNA is suited to building the universal tree and describe the three domains;
- explain how the universal tree is rooted with the genes duplicated before LUCA;
- discuss horizontal gene transfer and the two-domain hypothesis;
- describe the characteristics attributed to LUCA and the limits of these reconstructions.
:::

The chapter uses the mutations and the molecular clock of the chapters [Mutations and the error threshold](unit:biology-12) and [Genetic drift](unit:biology-14), the acetyl-CoA pathway of the chapter [Hydrothermal vents and early metabolism](unit:biology-09) and the exponential function of the chapter [Exponentials and logarithms](unit:math-c06).

## Reading a tree {#leggere}

A **phylogenetic tree** represents the relationships of descent between organisms, or between genes, as a series of branchings (figure 1). The tips of the branches are the organisms studied, usually living species. Every internal **node** represents the common ancestor of the groups that separate from it. The **root** is the common ancestor of all the organisms of the tree. Two groups that descend directly from the same node are **sister groups**: they are more closely related to each other than to any other group of the tree. A group formed of an ancestor and all its descendants is called a **monophyletic group**, or clade.

::: figura albero
{"w":680,"h":330,"items":[{"t":"text","p":[574,54],"s":"species A","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,104],"s":"species B","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,164],"s":"species C","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,224],"s":"species D","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,284],"s":"species E","c":"ax","size":12,"a":"start"},{"t":"line","p":[420,75,420,50],"c":"force2","w":2.4},{"t":"line","p":[420,50,560,50],"c":"force2","w":2.4},{"t":"line","p":[420,75,420,100],"c":"force2","w":2.4},{"t":"line","p":[420,100,560,100],"c":"force2","w":2.4},{"t":"line","p":[320,117,320,75],"c":"force2","w":2.4},{"t":"line","p":[320,75,420,75],"c":"force2","w":2.4},{"t":"line","p":[320,117,320,160],"c":"force2","w":2.4},{"t":"line","p":[320,160,560,160],"c":"force2","w":2.4},{"t":"line","p":[380,250,380,220],"c":"force2","w":2.4},{"t":"line","p":[380,220,560,220],"c":"force2","w":2.4},{"t":"line","p":[380,250,380,280],"c":"force2","w":2.4},{"t":"line","p":[380,280,560,280],"c":"force2","w":2.4},{"t":"line","p":[140,183,140,117],"c":"force2","w":2.4},{"t":"line","p":[140,117,320,117],"c":"force2","w":2.4},{"t":"line","p":[140,183,140,250],"c":"force2","w":2.4},{"t":"line","p":[140,250,380,250],"c":"force2","w":2.4},{"t":"line","p":[100,183,140,183],"c":"force2","w":2.4},{"t":"circle","p":[420,75,5],"c":"force"},{"t":"circle","p":[320,117,5],"c":"force"},{"t":"circle","p":[380,250,5],"c":"force"},{"t":"circle","p":[140,183,6],"c":"force4"},{"t":"text","p":[130,205],"s":"root","c":"force4","size":12,"a":"end"},{"t":"text","p":[310,142],"s":"node: common ancestor","c":"force","size":11,"a":"end"},{"t":"line","p":[470,45,470,105],"c":"force3","w":1.2,"dash":true},{"t":"text","p":[466,128],"s":"sister groups","c":"force3","size":11,"a":"end"},{"t":"arrow","p":[200,300,540,300],"c":"muted","w":1.2,"head":8},{"t":"text","p":[370,318],"s":"time, or number of changes","c":"muted","size":11}]}
---
The parts of a rooted phylogenetic tree. The tips are present-day organisms, the nodes the common ancestors, the root the ancestor of all; two groups that separate from the same node are sister groups. The length of the branches can indicate the number of changes accumulated.
:::

Reading a tree requires some care. What counts is the order of the branchings, and the order of the tips along the edge is arbitrary: rotating a branch about its node does not change the tree. No present-day species is “more evolved” than another: all the tips have behind them the same time of evolution from the root, and a species that separates near the root is a distant relative of the others, which has gone on evolving on its own account, instead of an ancestor of theirs. When the length of the branches is proportional to the number of substitutions, branches of different length indicate lines that have changed at different rates.

## Building a tree {#costruire}

Molecular trees are built by comparing **homologous** sequences, that is, sequences derived from a common ancestral sequence, such as the copies of the same gene in different species. The first step is **alignment**: the sequences are arranged one below the other so that the bases derived from the same ancestral position are in the same column, inserting gaps where a sequence has lost or gained bases.

From the aligned sequences there are several methods of obtaining a tree. **Distance methods** calculate for every pair of sequences an evolutionary distance and group the closest organisms first; the simplest, called UPGMA, joins at every step the two closest sequences or groups and recalculates the distances as averages. The **maximum parsimony** method looks for the tree that explains the observed sequences with the smallest number of changes. **Maximum likelihood** and **Bayesian** methods, the most used today, look for the tree that makes the observed sequences most probable according to an explicit model of how sequences change in time. It is precisely the need for a model of change that leads to the problem of saturation.

## When differences deceive {#saturazione}

The simplest way of measuring the distance between two sequences is to count the fraction $p$ of sites at which they differ. For close sequences it works well. For distant sequences it underestimates the number of substitutions that have really happened, because several successive substitutions may have happened at the same site: an A that became G and then T shows only one difference, and an A that became G and then A again shows none. As time passes the observed differences stop growing and approach a limiting value: the sequences are **saturated**.

The simplest model that describes this effect was proposed by Thomas Jukes and Charles Cantor in 1969. It assumes that the four bases are equally frequent and that every base can be substituted by each of the other three with the same probability, at all sites and in all lines. In these conditions two completely unrelated sequences coincide by chance at one site in four, and therefore differ at most at three quarters of the sites.

::: legge Jukes-Cantor model
If two sequences are separated by $d$ substitutions per site, counting those accumulated in both lines, the expected fraction of different sites is

$$p=\frac34\left(1-\mathrm e^{-4d/3}\right),$$

and in a sequence of $L$ sites the expected differences are $Lp$. Inverting the relation the distance is estimated from the observed differences:

$$d=-\frac34\ln\left(1-\frac{4p}{3}\right).$$
:::

For small $d$ the exponential is approximated by $1-4d/3$ and we obtain $p\simeq d$: almost every substitution produces a visible difference. For large $d$ $p$ tends to $3/4$ (figure 2).

::: esempio A hundred sites
In a sequence of $100$ sites, with $d=0.5$ substitutions per site $75(1-\mathrm e^{-2/3})\simeq36.5$ differences are expected, with $d=3$ about $74$, almost the maximum of $75$. Conversely, if two sequences differ at $30\%$ of the sites the estimated distance is $-0.75\ln0.6\simeq0.38$ substitutions per site, little more than the observed differences; if they differ at $70\%$ it is about $2.0$, almost three times as much.
:::

::: figura saturazione
{"w":820,"h":285,"items":[{"t":"axes","o":[80,250],"x":[710,"substitutions per site d"],"y":[240,"fraction of different sites p"],"sx":180,"sy":280,"xt":[[0,"0"],[0.5,"0.5"],[1,"1"],[1.5,"1.5"],[2,"2"],[2.5,"2.5"],[3,"3"]],"yt":[[0,"0"],[0.25,"0.25"],[0.5,"0.5"],[0.75,"0.75"]]},{"t":"plot","o":[80,250],"sx":180,"sy":280,"pts":[[0,0],[0.01,0.0099336],[0.02,0.0197357],[0.03,0.0294079],[0.04,0.038952],[0.05,0.0483698],[0.06,0.0576627],[0.07,0.0668326],[0.08,0.0758811],[0.09,0.0848097],[0.1,0.09362],[0.11,0.1023137],[0.12,0.1108922],[0.13,0.119357],[0.14,0.1277098],[0.15,0.1359519],[0.16,0.1440849],[0.17,0.1521101],[0.18,0.1600291],[0.19,0.1678432],[0.2,0.1755537],[0.21,0.1831622],[0.22,0.1906699],[0.23,0.1980781],[0.24,0.2053882],[0.25,0.2126015],[0.26,0.2197193],[0.27,0.2267428],[0.28,0.2336732],[0.29,0.2405119],[0.3,0.24726],[0.31,0.2539187],[0.32,0.2604892],[0.33,0.2669727],[0.34,0.2733703],[0.35,0.2796832],[0.36,0.2859125],[0.37,0.2920592],[0.38,0.2981246],[0.39,0.3041096],[0.4,0.3100153],[0.41,0.3158429],[0.42,0.3215932],[0.43,0.3272674],[0.44,0.3328664],[0.45,0.3383913],[0.46,0.343843],[0.47,0.3492224],[0.48,0.3545307],[0.49,0.3597686],[0.5,0.3649372],[0.51,0.3700373],[0.52,0.3750698],[0.53,0.3800357],[0.54,0.3849358],[0.55,0.389771],[0.56,0.3945422],[0.57,0.3992502],[0.58,0.4038958],[0.59,0.4084799],[0.6,0.4130033],[0.61,0.4174667],[0.62,0.4218711],[0.63,0.4262171],[0.64,0.4305056],[0.65,0.4347372],[0.66,0.4389128],[0.67,0.4430331],[0.68,0.4470988],[0.69,0.4511107],[0.7,0.4550695],[0.71,0.4589758],[0.72,0.4628303],[0.73,0.4666339],[0.74,0.470387],[0.75,0.4740904],[0.76,0.4777448],[0.77,0.4813508],[0.78,0.484909],[0.79,0.4884201],[0.8,0.4918847],[0.81,0.4953034],[0.82,0.4986768],[0.83,0.5020055],[0.84,0.5052902],[0.85,0.5085313],[0.86,0.5117295],[0.87,0.5148854],[0.88,0.5179994],[0.89,0.5210722],[0.9,0.5241043],[0.91,0.5270963],[0.92,0.5300486],[0.93,0.5329618],[0.94,0.5358365],[0.95,0.538673],[0.96,0.541472],[0.97,0.5442339],[0.98,0.5469593],[0.99,0.5496485],[1,0.5523021],[1.01,0.5549206],[1.02,0.5575044],[1.03,0.560054],[1.04,0.5625698],[1.05,0.5650523],[1.06,0.5675019],[1.07,0.569919],[1.08,0.5723042],[1.09,0.5746577],[1.1,0.5769801],[1.11,0.5792717],[1.12,0.581533],[1.13,0.5837643],[1.14,0.5859661],[1.15,0.5881387],[1.16,0.5902825],[1.17,0.5923979],[1.18,0.5944854],[1.19,0.5965451],[1.2,0.5985776],[1.21,0.6005832],[1.22,0.6025622],[1.23,0.604515],[1.24,0.6064419],[1.25,0.6083433],[1.26,0.6102195],[1.27,0.6120709],[1.28,0.6138977],[1.29,0.6157004],[1.3,0.6174792],[1.31,0.6192344],[1.32,0.6209664],[1.33,0.6226754],[1.34,0.6243618],[1.35,0.6260258],[1.36,0.6276679],[1.37,0.6292881],[1.38,0.6308869],[1.39,0.6324646],[1.4,0.6340213],[1.41,0.6355574],[1.42,0.6370732],[1.43,0.6385689],[1.44,0.6400448],[1.45,0.6415011],[1.46,0.6429382],[1.47,0.6443562],[1.48,0.6457554],[1.49,0.6471361],[1.5,0.6484985],[1.51,0.6498429],[1.52,0.6511695],[1.53,0.6524785],[1.54,0.6537701],[1.55,0.6550447],[1.56,0.6563023],[1.57,0.6575434],[1.58,0.6587679],[1.59,0.6599763],[1.6,0.6611686],[1.61,0.6623452],[1.62,0.6635062],[1.63,0.6646518],[1.64,0.6657822],[1.65,0.6668976],[1.66,0.6679983],[1.67,0.6690844],[1.68,0.6701561],[1.69,0.6712136],[1.7,0.6722572],[1.71,0.6732868],[1.72,0.6743029],[1.73,0.6753055],[1.74,0.6762948],[1.75,0.677271],[1.76,0.6782343],[1.77,0.6791848],[1.78,0.6801228],[1.79,0.6810483],[1.8,0.6819615],[1.81,0.6828627],[1.82,0.6837519],[1.83,0.6846294],[1.84,0.6854952],[1.85,0.6863495],[1.86,0.6871926],[1.87,0.6880245],[1.88,0.6888453],[1.89,0.6896553],[1.9,0.6904546],[1.91,0.6912432],[1.92,0.6920214],[1.93,0.6927894],[1.94,0.6935471],[1.95,0.6942948],[1.96,0.6950326],[1.97,0.6957607],[1.98,0.696479],[1.99,0.6971879],[2,0.6978874],[2.01,0.6985776],[2.02,0.6992587],[2.03,0.6999308],[2.04,0.7005939],[2.05,0.7012483],[2.06,0.701894],[2.07,0.7025312],[2.08,0.7031599],[2.09,0.7037803],[2.1,0.7043925],[2.11,0.7049965],[2.12,0.7055926],[2.13,0.7061808],[2.14,0.7067611],[2.15,0.7073338],[2.16,0.7078989],[2.17,0.7084565],[2.18,0.7090068],[2.19,0.7095497],[2.2,0.7100855],[2.21,0.7106142],[2.22,0.7111358],[2.23,0.7116506],[2.24,0.7121585],[2.25,0.7126597],[2.26,0.7131543],[2.27,0.7136423],[2.28,0.7141238],[2.29,0.714599],[2.3,0.7150679],[2.31,0.7155306],[2.32,0.7159871],[2.33,0.7164376],[2.34,0.7168821],[2.35,0.7173208],[2.36,0.7177536],[2.37,0.7181807],[2.38,0.7186021],[2.39,0.719018],[2.4,0.7194283],[2.41,0.7198333],[2.42,0.7202328],[2.43,0.7206271],[2.44,0.7210161],[2.45,0.7214],[2.46,0.7217788],[2.47,0.7221526],[2.48,0.7225214],[2.49,0.7228854],[2.5,0.7232445],[2.51,0.7235989],[2.52,0.7239486],[2.53,0.7242936],[2.54,0.7246341],[2.55,0.72497],[2.56,0.7253016],[2.57,0.7256287],[2.58,0.7259515],[2.59,0.72627],[2.6,0.7265843],[2.61,0.7268944],[2.62,0.7272005],[2.63,0.7275024],[2.64,0.7278004],[2.65,0.7280945],[2.66,0.7283846],[2.67,0.7286709],[2.68,0.7289534],[2.69,0.7292321],[2.7,0.7295072],[2.71,0.7297786],[2.72,0.7300465],[2.73,0.7303107],[2.74,0.7305715],[2.75,0.7308289],[2.76,0.7310828],[2.77,0.7313333],[2.78,0.7315806],[2.79,0.7318245],[2.8,0.7320653],[2.81,0.7323028],[2.82,0.7325372],[2.83,0.7327685],[2.84,0.7329967],[2.85,0.7332219],[2.86,0.7334441],[2.87,0.7336634],[2.88,0.7338798],[2.89,0.7340933],[2.9,0.734304],[2.91,0.7345119],[2.92,0.734717],[2.93,0.7349194],[2.94,0.7351192],[2.95,0.7353163],[2.96,0.7355108],[2.97,0.7357027],[2.98,0.735892],[2.99,0.7360789],[3,0.7362633]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":180,"sy":280,"pts":[[0,0],[0.01,0.01],[0.02,0.02],[0.03,0.03],[0.04,0.04],[0.05,0.05],[0.06,0.06],[0.07,0.07],[0.08,0.08],[0.09,0.09],[0.1,0.1],[0.11,0.11],[0.12,0.12],[0.13,0.13],[0.14,0.14],[0.15,0.15],[0.16,0.16],[0.17,0.17],[0.18,0.18],[0.19,0.19],[0.2,0.2],[0.21,0.21],[0.22,0.22],[0.23,0.23],[0.24,0.24],[0.25,0.25],[0.26,0.26],[0.27,0.27],[0.28,0.28],[0.29,0.29],[0.3,0.3],[0.31,0.31],[0.32,0.32],[0.33,0.33],[0.34,0.34],[0.35,0.35],[0.36,0.36],[0.37,0.37],[0.38,0.38],[0.39,0.39],[0.4,0.4],[0.41,0.41],[0.42,0.42],[0.43,0.43],[0.44,0.44],[0.45,0.45],[0.46,0.46],[0.47,0.47],[0.48,0.48],[0.49,0.49],[0.5,0.5],[0.51,0.51],[0.52,0.52],[0.53,0.53],[0.54,0.54],[0.55,0.55],[0.56,0.56],[0.57,0.57],[0.58,0.58],[0.59,0.59],[0.6,0.6],[0.61,0.61],[0.62,0.62],[0.63,0.63],[0.64,0.64],[0.65,0.65],[0.66,0.66],[0.67,0.67],[0.68,0.68],[0.69,0.69],[0.7,0.7],[0.71,0.71],[0.72,0.72],[0.73,0.73],[0.74,0.74],[0.75,0.75]],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[80,40,620,40],"c":"force","w":1.2,"dash":true},{"t":"text","p":[628,44],"s":"limit 3/4","c":"force","size":11,"a":"start"},{"t":"text","p":[183.6,72.4],"s":"p = d","c":"muted","size":11,"a":"end"},{"t":"circle","p":[170,147.8,5],"c":"force4"},{"t":"circle","p":[620,43.8,5],"c":"force4"},{"t":"text","p":[180,161.8],"s":"d = 0.5: p ≈ 0.365","c":"force4","size":11,"a":"start"}]}
---
Fraction of different sites as a function of the number of substitutions per site according to the Jukes-Cantor model. For small distances the fraction coincides with the distance, dashed line; for large distances it approaches the limit of $3/4$, and the observed differences no longer distinguish between very different divergences.
:::

Saturation is the central problem of deep phylogeny. Near the limit of $3/4$ a small uncertainty in the observed fraction produces an enormous uncertainty in the estimated distance: the derivative of $d$ with respect to $p$ is $1/(1-4p/3)$ and diverges for $p\to3/4$. This is why trees that go back billions of years are built with the genes that change most slowly, with the sequences of proteins instead of DNA, and with models much richer than that of Jukes and Cantor, which take into account the different frequencies of the bases and the different rates of change of the sites.

## Ribosomal RNA and the three domains {#domini}

To build a tree of all living things we need a molecule that satisfies severe conditions. It must be present in all organisms, with the same function, so that homologue can be compared with homologue. It must change slowly enough to stay far from saturation over distances of billions of years, and also have more variable regions, useful for the recent branches. It must rarely have passed from one organism to another by routes other than descent. Woese chose the **RNA of the small subunit of the ribosome**, called 16S in prokaryotes, from its sedimentation coefficient, and 18S in eukaryotes: a molecule of about $1500$ nucleotides in bacteria, essential for translation and therefore highly conserved.

In the 1970s Woese and George Fox digested ribosomal RNA with an enzyme that cuts it after every guanine and compared the catalogues of the fragments obtained. In 1977 the methanogens, analysed with this method, turned out to be as different from bacteria as from eukaryotes. Woese called the new group archaebacteria, and in 1990, with Otto Kandler and Mark Wheelis, he proposed dividing living things into three domains: **Bacteria**, **Archaea** and **Eucarya** (figure 3).

::: figura domini
{"w":790,"h":290,"items":[{"t":"text","p":[160,24],"s":"three domains","c":"ax","size":12},{"t":"line","p":[20,160,50,160],"c":"force4","w":2.4},{"t":"circle","p":[50,160,5],"c":"force4"},{"t":"text","p":[46,184],"s":"LUCA","c":"force4","size":11,"a":"end"},{"t":"line","p":[50,160,50,70],"c":"force2","w":2.4},{"t":"line","p":[50,70,260,70],"c":"force2","w":2.4},{"t":"text","p":[266,74],"s":"Bacteria","c":"force2","size":12,"a":"start"},{"t":"line","p":[50,160,50,220],"c":"force3","w":2.4},{"t":"line","p":[50,220,140,220],"c":"force3","w":2.4},{"t":"line","p":[140,220,140,190],"c":"force3","w":2.4},{"t":"line","p":[140,190,260,190],"c":"force3","w":2.4},{"t":"line","p":[140,220,140,250],"c":"force","w":2.4},{"t":"line","p":[140,250,260,250],"c":"force","w":2.4},{"t":"text","p":[266,194],"s":"Archaea","c":"force3","size":12,"a":"start"},{"t":"text","p":[266,254],"s":"Eukaryotes","c":"force","size":12,"a":"start"},{"t":"text","p":[550,24],"s":"two domains","c":"ax","size":12},{"t":"line","p":[410,160,440,160],"c":"force4","w":2.4},{"t":"circle","p":[440,160,5],"c":"force4"},{"t":"text","p":[436,184],"s":"LUCA","c":"force4","size":11,"a":"end"},{"t":"line","p":[440,160,440,70],"c":"force2","w":2.4},{"t":"line","p":[440,70,650,70],"c":"force2","w":2.4},{"t":"text","p":[656,74],"s":"Bacteria","c":"force2","size":12,"a":"start"},{"t":"line","p":[440,160,440,210],"c":"force3","w":2.4},{"t":"line","p":[440,210,510,210],"c":"force3","w":2.4},{"t":"line","p":[510,210,510,160],"c":"force3","w":2.4},{"t":"line","p":[510,160,650,160],"c":"force3","w":2.4},{"t":"line","p":[510,210,510,240],"c":"force3","w":2.4},{"t":"line","p":[510,240,570,240],"c":"force3","w":2.4},{"t":"line","p":[570,240,570,220],"c":"force3","w":2.4},{"t":"line","p":[570,220,650,220],"c":"force3","w":2.4},{"t":"line","p":[570,240,570,262],"c":"force","w":2.4},{"t":"line","p":[570,262,650,262],"c":"force","w":2.4},{"t":"text","p":[656,164],"s":"other Archaea","c":"force3","size":12,"a":"start"},{"t":"text","p":[656,224],"s":"Asgard","c":"force3","size":12,"a":"start"},{"t":"text","p":[656,266],"s":"Eukaryotes","c":"force","size":12,"a":"start"},{"t":"line","p":[390,40,390,280],"c":"muted","w":1,"dash":true}]}
---
Two representations of the universal tree. On the left the three-domain scheme of Woese, Kandler and Wheelis, with the root between the Bacteria and the other two domains. On the right the two-domain scheme supported by the most recent analyses, in which eukaryotes arise within the archaea, close to the Asgard group.
:::

Archaea are prokaryotes like bacteria: they have no membrane-bound nucleus and carry their genes on a circular chromosome. Their membranes, however, are made of different lipids, with isoprenoid chains joined to glycerol by ether bonds instead of ester bonds, and their cell wall does not contain the peptidoglycan of bacteria. Their RNA polymerase and their ribosomes resemble those of eukaryotes, and many antibiotics that block protein synthesis in bacteria have no effect on them. The first archaea studied lived in extreme environments, hot springs, salt pans, extremely acidic waters; today we know that they are also common in the soil, in lakes and in the open ocean.

## Where is the root? {#radice}

A tree built with sequences alone has no root: it indicates which organisms are closer to each other, without saying which branch separated first. For the trees of a single group the root is found by adding an **outgroup**, an organism certainly more distant from all the others: the root lies between the outgroup and the rest. For the universal tree this method is impossible, because there is no organism outside life.

In 1989 two groups, that of Peter Gogarten and that of Naoyuki Iwabe, solved the problem with an ingenious idea. Some genes present in all the domains exist in two similar copies, born from the duplication of an ancestral gene that took place before LUCA: for example the two elongation factors of translation, which are related proteins, or two subunits of ATP synthase. The two copies form two parallel trees, and each can serve as an outgroup for the other (figure 4). Both studies placed the root between the Bacteria on one side and the Archaea and the Eukaryotes on the other: archaea and eukaryotes are sister groups.

::: figura radice
{"w":680,"h":310,"items":[{"t":"text","p":[30,160],"s":"ancestral gene","c":"ax","size":11,"a":"start"},{"t":"line","p":[30,170,70,170],"c":"ax","w":2.4},{"t":"circle","p":[70,170,6],"c":"force4"},{"t":"text","p":[78,196],"s":"duplication","c":"force4","size":11,"a":"start"},{"t":"text","p":[78,210],"s":"before LUCA","c":"force4","size":11,"a":"start"},{"t":"line","p":[70,170,70,95],"c":"force2","w":2.4},{"t":"line","p":[70,95,150,95],"c":"force2","w":2.4},{"t":"line","p":[150,95,150,40],"c":"force2","w":2.4},{"t":"line","p":[150,40,520,40],"c":"force2","w":2.4},{"t":"line","p":[150,95,150,120],"c":"force2","w":2.4},{"t":"line","p":[150,120,300,120],"c":"force2","w":2.4},{"t":"line","p":[300,120,300,100],"c":"force2","w":2.4},{"t":"line","p":[300,100,520,100],"c":"force2","w":2.4},{"t":"line","p":[300,120,300,140],"c":"force2","w":2.4},{"t":"line","p":[300,140,520,140],"c":"force2","w":2.4},{"t":"text","p":[526,44],"s":"Bacteria α","c":"force2","size":12,"a":"start"},{"t":"text","p":[526,104],"s":"Archaea α","c":"force2","size":12,"a":"start"},{"t":"text","p":[526,144],"s":"Eukaryotes α","c":"force2","size":12,"a":"start"},{"t":"circle","p":[150,95,5],"c":"force2"},{"t":"line","p":[70,170,70,245],"c":"force","w":2.4},{"t":"line","p":[70,245,150,245],"c":"force","w":2.4},{"t":"line","p":[150,245,150,190],"c":"force","w":2.4},{"t":"line","p":[150,190,520,190],"c":"force","w":2.4},{"t":"line","p":[150,245,150,270],"c":"force","w":2.4},{"t":"line","p":[150,270,300,270],"c":"force","w":2.4},{"t":"line","p":[300,270,300,250],"c":"force","w":2.4},{"t":"line","p":[300,250,520,250],"c":"force","w":2.4},{"t":"line","p":[300,270,300,290],"c":"force","w":2.4},{"t":"line","p":[300,290,520,290],"c":"force","w":2.4},{"t":"text","p":[526,194],"s":"Bacteria β","c":"force","size":12,"a":"start"},{"t":"text","p":[526,254],"s":"Archaea β","c":"force","size":12,"a":"start"},{"t":"text","p":[526,294],"s":"Eukaryotes β","c":"force","size":12,"a":"start"},{"t":"circle","p":[150,245,5],"c":"force"},{"t":"text","p":[156,80],"s":"LUCA (copy α)","c":"force2","size":10,"a":"start"},{"t":"text","p":[156,230],"s":"LUCA (copy β)","c":"force","size":10,"a":"start"}]}
---
How the universal tree is rooted with genes duplicated before LUCA. An ancestral gene is duplicated into the copies $\alpha$ and $\beta$; both are passed on to all the domains. In the complete tree the $\beta$ copies act as an outgroup for the $\alpha$ copies, and vice versa, and the root lies on the branch that separates the Bacteria from the other domains.
:::

The same method was later applied to many other genes duplicated before LUCA, and it is also the basis of the most recent estimates of the age of LUCA, which date the duplications and the subsequent separations with the molecular clock. The position of the root between Bacteria and Archaea is the most accepted today, even though some studies question it.

## A tree or a network? {#rete}

The image of the tree assumes that genes pass only from parents to children. In prokaryotes this is not so. Bacteria and archaea acquire genes from other organisms, even extremely distant ones, by **horizontal gene transfer**: they absorb DNA from the environment, receive it from another cell through direct contact, or receive it from a virus that took it from a previous cell. The rapid spread of antibiotic resistance among different species of pathogenic bacteria is the best-known example. By sequencing whole genomes it was discovered that a considerable part of the genes of many prokaryotes has a history different from that of the rest of the genome.

In 1999 W. Ford Doolittle proposed replacing the tree with a network, at least at the base: the branches continually exchange material, and different histories of the single genes overlap (figure 5). Universal trees are therefore built with the genes least subject to transfer, mainly those of the ribosome and of transcription, which work in large complexes where a foreign piece would work badly. For the reconstructions of LUCA horizontal transfer is a serious problem: a gene present in bacteria and archaea may have been inherited from LUCA, or have passed from one domain to the other much later. Modern methods compare the tree of every gene with that of the species to distinguish the two cases.

::: figura rete
{"w":700,"h":300,"items":[{"t":"line","p":[80,60,620,60],"c":"force2","w":2.4},{"t":"text","p":[630,64],"s":"line 1","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,120,620,120],"c":"force3","w":2.4},{"t":"text","p":[630,124],"s":"line 2","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,180,620,180],"c":"force","w":2.4},{"t":"text","p":[630,184],"s":"line 3","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,240,620,240],"c":"force4","w":2.4},{"t":"text","p":[630,244],"s":"line 4","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,60,80,240],"c":"ax","w":2.4},{"t":"line","p":[40,150,80,150],"c":"ax","w":2.4},{"t":"arrow","p":[220,60,260,120],"c":"muted","w":1.4,"head":8},{"t":"poly","pts":[[220,60],[260,120]],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[330,180,370,60],"c":"muted","w":1.4,"head":8},{"t":"poly","pts":[[330,180],[370,60]],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[450,240,490,120],"c":"muted","w":1.4,"head":8},{"t":"poly","pts":[[450,240],[490,120]],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[540,120,580,240],"c":"muted","w":1.4,"head":8},{"t":"poly","pts":[[540,120],[580,240]],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[350,288],"s":"dashed arrows: genes transferred between different lines","c":"muted","size":11}]}
---
Tree and network. The solid lines are the vertical descent from parents to children; the dashed arrows represent horizontal transfers of genes between different lines. A transferred gene has a history different from that of the organism that carries it.
:::

## Two domains or three? {#asgard}

The three-domain scheme places eukaryotes as a sister group of archaea. Already in 1984 James Lake had proposed an alternative, the eocyte hypothesis: eukaryotes would have arisen within the archaea, from a particular group of archaea. The analyses of the last fifteen years, with many genes and more realistic models, support it. In 2015 the group of Thijs Ettema identified in deep marine sediments near a hydrothermal vent between Greenland and Norway, called Loki’s Castle, the DNA of unknown archaea, the Lokiarchaeota, with genes previously thought exclusive to eukaryotes, linked to the cytoskeleton and to membrane traffic. The group to which they belong, called **Asgard**, turned out to be the closest relative of eukaryotes.

In 2020 a Japanese group, after twelve years of attempts, managed to culture in the laboratory an Asgard archaeon, *Prometheoarchaeum syntrophicum*, which grows extremely slowly in association with bacteria and forms long protrusions. In 2023 an analysis with many new genomes placed eukaryotes within a branch of Asgard, the Heimdallarchaeia. If this picture is correct, the primary domains are two, Bacteria and Archaea, and eukaryotes are archaea that incorporated a bacterium, the future mitochondrion: this is the subject of the chapter [Oxygen, endosymbiosis and complex cells](unit:biology-17).

## What we know about LUCA {#luca}

LUCA is the node from which Bacteria and Archaea separate. It is important to understand what this definition implies. LUCA was preceded by a long history, perhaps by the RNA world, and its genome and its ribosome were already the product of a great deal of evolution. Moreover it lived in a population and in an ecosystem, with other organisms whose lines died out, like the contemporaries of the mitochondrial Eve of the chapter [Genetic drift](unit:biology-14).

The characteristics common to all present-day living things give a minimal portrait of LUCA. It had DNA as genetic material, transcribed it into RNA and translated it into proteins with ribosomes and with the universal genetic code. It used the twenty amino acids in the L form and ATP as its energy currency, and probably a membrane ATP synthase driven by an ion gradient. The most detailed reconstructions compare thousands of gene families to establish which go back to LUCA.

In 2016 the group of William Martin, as we saw in the chapter [Hydrothermal vents and early metabolism](unit:biology-09), identified $355$ protein families attributable to LUCA with severe criteria, and drew from them the portrait of an anaerobic organism, which fixed carbon dioxide with the acetyl-CoA pathway, depended on hydrogen and probably lived in a hot hydrothermal environment. In 2024 an international group led by Edmund Moody and Philip Donoghue, with methods that take gene losses and horizontal transfers into account, estimated a genome of at least $2.5$ million bases with about $2600$ proteins, comparable to that of a present-day prokaryote, and the metabolism of an anaerobic acetogen. LUCA would also have had a defence system against viruses similar to that of present-day bacteria, a sign that viruses already existed and that LUCA was part of a complex ecosystem.

The temperature at which LUCA lived is debated. The closeness to the root of many hyperthermophilic bacteria and archaea long suggested a heat-loving ancestor, and Shaw deduces from it a common origin in hot springs. In 2008, however, Bastien Boussau and co-workers, estimating from the reconstructed sequences the composition of the ancestral proteins and ribosomal RNA, concluded that LUCA was probably mesophilic, suited to moderate temperatures, and that its first descendants, the ancestors of the Bacteria and of the Archaea, adapted to heat independently. In the same year Eric Gaucher and co-workers reconstructed in the laboratory ancestral versions of a translation protein and measured their resistance to heat, finding ancient environments hotter than the present ones. The two conclusions are not necessarily in conflict, and the question remains open.

## When did LUCA live? {#quando}

Dating LUCA is difficult, because the molecular clock has to be calibrated with fossils, and the fossils of the oldest microorganisms are few and debated. The most recent limit comes from the first certain traces of life, about $3.5$ billion years old, described in the chapter [The first traces of life and geological time](unit:biology-16): LUCA must be older than the bacteria and archaea that left them. The oldest limit comes from the habitability of the Earth: a planet with liquid oceans existed at least from about $4.4$ billion years ago, as the oldest zircon crystals show.

The 2024 study used the genes duplicated before LUCA to date their separation with a clock calibrated with fossils and isotopic clues, and estimated that LUCA lived about $4.2$ billion years ago, with a range between $4.09$ and $4.33$ billion years. If the estimate is correct, life was already complex a few hundred million years after the formation of the Earth, about $4.5$ billion years ago, and perhaps during the period in which the planet was still undergoing frequent impacts by large asteroids.

## LUCA and the search for life elsewhere {#altrove}

The reconstruction of LUCA has three consequences for astrobiology. The first concerns speed: if life appears and diversifies shortly after a planet becomes habitable, the origin of life might be a frequent event in the right conditions, an argument used to estimate the number of inhabited planets, discussed in the chapter [Technosignatures, SETI and the Drake equation](unit:biology-35). The argument has a statistical limit, however: we have a single example, and the very fact of existing obliges us to observe a planet on which life appeared.

The second concerns kinship. All known organisms are on the same tree. An organism found on Mars or on Enceladus that was placed inside the tree, perhaps close to bacteria of the Earth, would indicate contamination or an exchange of material between planets; an organism impossible to place, with a different code or chemistry, would indicate a second origin. The third concerns environments: an anaerobic LUCA that used hydrogen and carbon dioxide would live well, today, in the ocean of Enceladus, where the Cassini probe found precisely hydrogen and carbon dioxide.

## An experiment: a tree with pencil and paper {#esperienza}

A small tree can be built by hand with four aligned sequences of twenty bases, which represent a gene in four imaginary species.

::: metodo Distances and groupings
**Materials.** A sheet of paper, a pencil, a calculator with the natural logarithm, and the following four sequences, already aligned:

- S1: ACGTTGCAAGTCCTGAAGCT
- S2: ACGTTGCAAGTCCTGTAGCT
- S3: ACGATGCAAGTGCTGTAGCA
- S4: TCGATCCAGGTGCAGTAGCA

**Procedure.** For every pair of sequences count the different sites and divide by $20$, obtaining the fraction $p$. Calculate the corrected distance $d=-0.75\ln(1-4p/3)$. Build the tree with the UPGMA method: join the two closest sequences into a group, recalculate the distances of the group from the other sequences as the average of the distances of its members, and repeat until all the sequences are joined. Draw the tree with the nodes at a height of half the distance between the groups joined.

**Analysis.** Compare the fractions $p$ with the corrected distances $d$. For which pairs is the correction largest, and why? Check that the tree obtained with the corrected distances has the same order of branching as the one obtained with the fractions $p$. Discuss which sequence is best used as an outgroup to root the tree.
:::

The differences are $1$ between S1 and S2, $4$ between S1 and S3, $3$ between S2 and S3, $8$ between S1 and S4, $7$ between S2 and S4 and $4$ between S3 and S4. The method first joins S1 and S2, then their group to S3, finally S4 (figure 6). The Jukes-Cantor correction is small for the close pairs, $0.05$ becomes $0.052$, and larger for the distant ones, $0.40$ becomes about $0.57$: this is saturation at work even in a tiny example.

::: figura upgma
{"w":640,"h":340,"items":[{"t":"text","p":[570,64],"s":"S1","c":"ax","size":13,"a":"start"},{"t":"text","p":[570,114],"s":"S2","c":"ax","size":13,"a":"start"},{"t":"text","p":[570,174],"s":"S3","c":"ax","size":13,"a":"start"},{"t":"text","p":[570,244],"s":"S4","c":"ax","size":13,"a":"start"},{"t":"line","p":[525,85,525,60],"c":"force2","w":2.4},{"t":"line","p":[525,60,560,60],"c":"force2","w":2.4},{"t":"line","p":[525,85,525,110],"c":"force2","w":2.4},{"t":"line","p":[525,110,560,110],"c":"force2","w":2.4},{"t":"line","p":[437.5,127,437.5,85],"c":"force2","w":2.4},{"t":"line","p":[437.5,85,525,85],"c":"force2","w":2.4},{"t":"line","p":[437.5,127,437.5,170],"c":"force2","w":2.4},{"t":"line","p":[437.5,170,560,170],"c":"force2","w":2.4},{"t":"line","p":[338.3,183,338.3,127],"c":"force2","w":2.4},{"t":"line","p":[338.3,127,437.5,127],"c":"force2","w":2.4},{"t":"line","p":[338.3,183,338.3,240],"c":"force2","w":2.4},{"t":"line","p":[338.3,240,560,240],"c":"force2","w":2.4},{"t":"circle","p":[525,85,4],"c":"force"},{"t":"text","p":[519,77],"s":"0.025","c":"force","size":10,"a":"end"},{"t":"circle","p":[437.5,127,4],"c":"force"},{"t":"text","p":[431.5,119],"s":"0.087","c":"force","size":10,"a":"end"},{"t":"circle","p":[338.3,183,4],"c":"force"},{"t":"text","p":[332.3,175],"s":"0.158","c":"force","size":10,"a":"end"},{"t":"line","p":[280,290,560,290],"c":"ax","w":1.2},{"t":"line","p":[560,286,560,294],"c":"ax","w":1},{"t":"text","p":[560,310],"s":"0.00","c":"muted","size":10},{"t":"line","p":[490,286,490,294],"c":"ax","w":1},{"t":"text","p":[490,310],"s":"0.05","c":"muted","size":10},{"t":"line","p":[420,286,420,294],"c":"ax","w":1},{"t":"text","p":[420,310],"s":"0.10","c":"muted","size":10},{"t":"line","p":[350,286,350,294],"c":"ax","w":1},{"t":"text","p":[350,310],"s":"0.15","c":"muted","size":10},{"t":"line","p":[280,286,280,294],"c":"ax","w":1},{"t":"text","p":[280,310],"s":"0.20","c":"muted","size":10},{"t":"text","p":[420,328],"s":"height of the nodes (half of the distance)","c":"ax","size":11}]}
---
The tree built with the UPGMA method from the four sequences of the experiment, using the fractions of different sites. The height of every node is half the average distance between the groups it joins; S4, the most distant branch, is the natural candidate for an outgroup.
:::

## Common mistakes {#errori}

::: errore Reading the tree as a ladder from the simple to the complex
All present-day species have behind them the same time of evolution from the root. A group that separates near the root is a distant relative of the other species, which has evolved on its own account as long as they have.
:::

::: errore Counting differences as if they were substitutions
For distant sequences several substitutions at the same site overlap, and the fraction of different sites tends to $3/4$. The distance has to be corrected with a model, such as that of Jukes and Cantor.
:::

::: errore Thinking that ribosomal RNA is a useless sequence
Ribosomal RNA is essential for protein synthesis, and it is useful for the universal tree precisely because its function keeps it highly conserved in all living things.
:::

::: errore Believing that LUCA was the first living being
LUCA is the most recent common ancestor of present-day organisms. It was preceded by a long evolutionary history and lived together with other organisms whose lines died out.
:::

::: errore Using the length of the genome to establish how ancient a species is
Genome sizes vary enormously even between close species, through the accumulation of repeated sequences and transposons, and say little about the age of an evolutionary line: all present-day species are equally ancient with respect to LUCA.
:::

## Summary {#sintesi}

::: sintesi In short
- A phylogenetic tree represents descent from common ancestors: the tips are the organisms, the nodes the ancestors, the root the ancestor of all. What counts is the order of the branchings, and no present-day species is more evolved than another.
- Molecular trees are built by aligning homologous sequences and using distance, parsimony, maximum likelihood or Bayesian methods.
- For distant sequences the observed differences underestimate the substitutions; according to the Jukes-Cantor model $p=\tfrac34(1-\mathrm e^{-4d/3})$, with limit $3/4$, and the distance is estimated with $d=-\tfrac34\ln(1-4p/3)$.
- The RNA of the small subunit of the ribosome, universal and conserved, allowed Woese to discover the Archaea and to divide living things into three domains.
- The genes duplicated before LUCA place the root between the Bacteria and the Archaea; recent analyses place eukaryotes within the Asgard archaea, in a two-domain scheme.
- Horizontal gene transfer turns the base of the tree into a network and complicates the reconstruction of the ancestors.
- LUCA, the most recent common ancestor of all living things, already had DNA, ribosomes, genetic code and ATP; the reconstructions describe it as an anaerobic prokaryote that used hydrogen and carbon dioxide, and that lived perhaps about $4.2$ billion years ago.
:::

## Glossary {#glossario}

- **Alignment**: arrangement of homologous sequences in columns of corresponding positions.
- **Archaea**: domain of prokaryotes with membranes of ether-linked lipids and transcription machinery similar to that of eukaryotes.
- **Domain**: the broadest category in the classification of living things: Bacteria, Archaea, Eukaryotes.
- **Outgroup**: organism certainly more distant than the others, used to place the root of a tree.
- **Sister groups**: two groups that descend directly from the same node.
- **Monophyletic group**: group formed of an ancestor and all its descendants.
- **LUCA**: last universal common ancestor, the node from which Bacteria and Archaea separate.
- **Jukes-Cantor model**: substitution model in which every base turns with equal probability into each of the other three.
- **Node**: branching point of a tree, which represents a common ancestor.
- **Homologous**: said of sequences or structures derived from a common ancestor.
- **Saturation**: loss of information due to multiple substitutions at the same site.
- **Horizontal gene transfer**: passage of genes between organisms by routes other than descent.

## Exercises {#esercizi}

::: esercizio Reading relationships [base]
In a rooted tree the root divides into two branches: the first leads to a node from which A and B come out, the second to a node from which C and D come out. Which are the sister groups? Is A closer to B or to C? Does anything change if C and D are swapped in the drawing?
>>> soluzione
A and B are sister groups, and so are C and D; the two groups AB and CD are in turn sisters. A is closer to B, with which it shares a more recent ancestor. Swapping C and D in the drawing is a rotation about their node and does not change the tree.
:::

::: esercizio Expected differences [base]
According to the Jukes-Cantor model, what fraction of different sites is expected for $d=0.1$, $d=0.5$ and $d=3$ substitutions per site?
>>> soluzione
With $p=0.75(1-\mathrm e^{-4d/3})$ we obtain about $0.094$, $0.365$ and $0.736$. The first is almost equal to $d$; the last is close to the limit $0.75$.
:::

::: esercizio Counting in a sequence [base]
How many differences are expected in a sequence of $200$ sites with $d=0.75$ substitutions per site?
>>> soluzione
The fraction is $0.75(1-\mathrm e^{-1})\simeq0.474$, and the expected differences are $200\cdot0.474\simeq95$.
:::

::: esercizio The three-quarters limit [base]
Why, according to the Jukes-Cantor model, do two extremely distant sequences differ at three quarters of the sites and not at all of them?
>>> soluzione
After a very large number of substitutions the base present at a site is entirely random in both sequences. With four equally probable bases, two random bases coincide with probability $1/4$, and differ with probability $3/4$.
:::

::: esercizio Bacteria or archaea? [base]
A microorganism without a nucleus has membranes of isoprenoid lipids joined to glycerol by ether bonds, and a wall without peptidoglycan. To which domain does it belong? What other characteristic brings it close to eukaryotes?
>>> soluzione
It belongs to the Archaea. Its RNA polymerase and its ribosomes resemble those of eukaryotes more than those of bacteria.
:::

::: esercizio Are prokaryotes a natural group? [base]
According to the two-domain scheme, eukaryotes arise within the archaea. Do prokaryotes, that is, bacteria and archaea together, form a monophyletic group?
>>> soluzione
They form a monophyletic group only if they contain all the descendants of their common ancestor, which is LUCA. Eukaryotes descend from LUCA and yet are excluded from prokaryotes: the group of prokaryotes is a set defined by the absence of a character, the nucleus, and therefore lacks the requirements of a clade.
:::

::: esercizio From difference to distance [medio]
Two sequences differ at $30\%$ of the sites, another two at $70\%$. Estimate the evolutionary distances with the Jukes-Cantor model.
>>> soluzione
For $p=0.3$:

$$d=-0.75\ln(1-0.4)\simeq0.38.$$

For $p=0.7$:

$$d=-0.75\ln(1-0.933)\simeq2.0.$$

The correction is small in the first case and almost triples the distance in the second.
:::

::: esercizio The uncertainty near the limit [medio]
A fraction of different sites is measured with an uncertainty of $\pm0.02$. Calculate the range of the estimated distances for $p=0.30$ and for $p=0.70$.
>>> soluzione
For $p$ between $0.28$ and $0.32$ the distance goes from about $0.35$ to $0.42$. For $p$ between $0.68$ and $0.72$ it goes from about $1.78$ to $2.41$. Near saturation the same uncertainty in the differences becomes an uncertainty ten times larger in the distance.
:::

::: esercizio A simple UPGMA [medio]
The distances between four species are: A–B $0.10$; A–C and B–C $0.30$; A–D, B–D and C–D $0.50$. Build the tree with the UPGMA method, indicating the height of the nodes.
>>> soluzione
A and B are joined first, with the node at $0.05$. The distance of the group AB from C is the average $0.30$, and the node that joins C is at $0.15$. The distance of D from the group ABC is $0.50$, and the last node is at $0.25$. The tree is $(((A,B),C),D)$.
:::

::: esercizio The sequences of the experiment [medio]
With the differences found in the experiment, $1$, $4$, $3$, $8$, $7$ and $4$ out of $20$ sites, calculate the Jukes-Cantor distances for the pairs S1–S2 and S1–S4.
>>> soluzione
For S1–S2, $p=0.05$ and $d\simeq0.052$. For S1–S4, $p=0.40$ and

$$d=-0.75\ln(1-0.533)\simeq0.57.$$

The distant pair receives a correction of $43\%$, the close one of $4\%$.
:::

::: esercizio A clock for bacteria [medio]
In bacteria the 16S ribosomal RNA sequences diverge by about $1\%$ every $50$ million years. Two bacteria differ at $5\%$ of the sites. Estimate when they separated, with and without the Jukes-Cantor correction.
>>> soluzione
Without the correction, $5\%$ corresponds to $5\cdot50=250$ million years. With the correction $d\simeq0.0517$, that is, $5.17\%$, and the estimate becomes about $260$ million years. At this distance the correction is small.
:::

::: esercizio The window for the origin [medio]
The oldest zircons indicate liquid water on Earth from about $4.4$ billion years ago, and LUCA has been dated between $4.09$ and $4.33$ billion years ago. How much time is left, in the two extreme cases, for the evolution that leads from prebiotic chemistry to LUCA?
>>> soluzione
Between $4.4$ and $4.33$ billion years ago there are $70$ million years; between $4.4$ and $4.09$, about $310$ million. In both cases this is a short interval compared with the history of the Earth, if the dates are correct.
:::

::: esercizio The approximation for small distances [avanzato]
Expanding the exponential to second order, show that for small $d$ $p\simeq d-\tfrac23d^2$. Compare with the exact value for $d=0.1$.
>>> soluzione
With $\mathrm e^{-x}\simeq1-x+x^2/2$ and $x=4d/3$:

$$\begin{aligned}p&\simeq\frac34\left(\frac{4d}{3}-\frac{8d^2}{9}\right)\\&=d-\frac23d^2.\end{aligned}$$

For $d=0.1$ we obtain $0.0933$, against the exact value $0.0936$. The negative term represents the substitutions hidden by other substitutions at the same site.
:::

::: esercizio How many possible trees [avanzato]
The number of different rooted trees for $n$ species is $(2n-3)!!=1\cdot3\cdot5\cdots(2n-3)$. Calculate it for $4$, $10$ and $20$ species. What does this imply for the search for the best tree?
>>> soluzione
For $4$ species the trees are $5!!=15$; for $10$ species $17!!\simeq3.4\times10^7$; for $20$ species $37!!\simeq8.2\times10^{21}$. Examining all the trees is impossible already for a few tens of species: programs use search strategies that explore only the most promising regions of the space of trees.
:::

::: esercizio Rooting with duplicates [avanzato]
A gene was duplicated before LUCA into the copies $\alpha$ and $\beta$. In the tree of the $\alpha$ copies, Archaea and Eukaryotes form a group; in the tree of the $\beta$ copies the same. Using the $\beta$ copies as an outgroup for the $\alpha$ copies, where is the root of the species tree? Why does the method work only if the duplication took place before LUCA?
>>> soluzione
The root is on the branch that separates the Bacteria from the group of Archaea and Eukaryotes, because that is the first branch to separate in the tree of the $\alpha$ copies seen from the $\beta$ copies. If the duplication had taken place after LUCA, in only one of the domains, the two copies would be missing in the other domains and could not be used as outgroups for each other.
:::

::: esercizio A clock that does not hold [avanzato]
In some highly conserved regions of ribosomal RNA Bacteria and Archaea differ at $25\%$ of the sites. If the substitution rate in those regions were $10^{-10}$ per site per year in each line, when would they have separated? Is the result compatible with the first traces of life of $3.5$ billion years ago? What can be deduced?
>>> soluzione
The corrected distance is

$$d=-0.75\ln(1-0.333)\simeq0.30,$$

and with $d=2rt$ we obtain $t=0.30/(2\times10^{-10})\simeq1.5$ billion years. The result is incompatible with much older traces of life: the assumed rate is too high, or it has not stayed constant. Over the deepest distances the molecular clock has to be calibrated with care, and rates vary between lines and in time.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §9.3 (the universal tree of life), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §23.1 (reading a phylogenetic tree), §23.2 (building a tree), §26.1 (the two prokaryotic domains), §26.6 (evolutionary history of prokaryotes) and §27.2 (origin of eukaryotes). Some statements of §9.3 of Shaw have been corrected: ribosomal RNA is a functional, conserved molecule, chosen for this reason as a clock; the length of the genome does not indicate how ancient a species is; bacteria have cell membranes and lack only a nucleus; the origin of present-day living things in hot environments is a debated hypothesis. Data and experiments come from the following primary sources.

1. C. Darwin, *Notebook B*, 1837; C. Darwin, *On the Origin of Species*, John Murray, 1859.
2. T. H. Jukes, C. R. Cantor, in H. N. Munro (ed.), *Mammalian Protein Metabolism*, Academic Press, 1969: the substitution model.
3. C. R. Woese, G. E. Fox, *PNAS* 74, 5088 (1977); C. R. Woese, O. Kandler, M. L. Wheelis, *PNAS* 87, 4576 (1990): the Archaea and the three domains.
4. J. P. Gogarten and co-workers, *PNAS* 86, 6661 (1989); N. Iwabe and co-workers, *PNAS* 86, 9355 (1989): the root of the universal tree.
5. W. F. Doolittle, *Science* 284, 2124 (1999): horizontal transfer and the tree of life.
6. J. A. Lake and co-workers, *PNAS* 81, 3786 (1984); T. A. Williams and co-workers, *Nature* 504, 231 (2013); A. Spang and co-workers, *Nature* 521, 173 (2015); H. Imachi and co-workers, *Nature* 577, 519 (2020); L. Eme and co-workers, *Nature* 618, 992 (2023): eukaryotes and the Asgard archaea.
7. M. C. Weiss and co-workers, *Nature Microbiology* 1, 16116 (2016); E. R. R. Moody and co-workers, *Nature Ecology & Evolution* 8, 1654 (2024): the reconstruction of LUCA and its age.
8. B. Boussau and co-workers, *Nature* 456, 942 (2008); E. A. Gaucher, S. Govindarajan, O. K. Ganesh, *Nature* 451, 704 (2008): the temperature of the ancestors.
9. S. A. Wilde and co-workers, *Nature* 409, 175 (2001): the oldest zircons.
10. H. Ochman, A. C. Wilson, *Journal of Molecular Evolution* 26, 74 (1987): the clock of bacterial ribosomal RNA.
