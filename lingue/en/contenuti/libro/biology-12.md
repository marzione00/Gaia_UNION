---
unit: biology-12
titolo: Mutations and the error threshold
sottotitolo: Copying errors, damage and repair of DNA, and the maximum length of a primitive genome
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §1.3, 8.9; J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.1, 14.1–14.4, 21.1
---

## Before you start {#apertura}

Every time a cell copies its DNA it makes some errors, and every day the DNA of each cell undergoes thousands of instances of chemical damage. Most are corrected; a small part remains and becomes a **mutation**, a heritable change in the sequence. Mutations are at the origin of many diseases, and yet without them evolution would be impossible: every variation on which natural selection acts began as an error.

Life must therefore find a compromise. Copying too badly means losing the information accumulated; copying perfectly means giving up the ability to change, and it would in any case be impossible, because every correction mechanism has a cost and a limit. For the first replicators the compromise was particularly difficult. A polymerase ribozyme of the RNA world, like those described in the chapter [The RNA world](unit:biology-10), gets about one nucleotide in a hundred wrong. With this accuracy, how long can a genome be? The answer, formulated by Manfred Eigen in 1971, is called the **error threshold**, and it poses one of the deepest problems of the origin of life.

This chapter describes the types of mutation, their chemical and physical causes and the systems that cells use to repair them. It introduces a probability model for the number of errors in a copy, uses it to derive the error threshold, and compares the result with the mutation rates measured in viruses, in bacteria and in multicellular organisms. Finally it discusses the paradox that the threshold poses to the first replicators, the solutions proposed and the role of mutations as a source of novelty.

::: obiettivi
- classify point mutations, insertions and deletions, and predict their effect on a protein;
- describe the main causes of damage to DNA and the repair systems;
- calculate the probability of at least one error in a copy with the model $1-(1-\mu)^n$ and with the exponential approximation;
- derive Eigen’s error threshold and estimate the maximum length of a genome for a given accuracy;
- compare the mutation rates of viruses, bacteria and animals and explain Drake’s rule;
- discuss Eigen’s paradox and the solutions proposed;
- describe the experiment of Luria and Delbrück and the role of mutations in evolution.
:::

The chapter uses the replication of DNA and the genetic code of the chapter [DNA, genetic code and expression](unit:biology-11), the growth of replicators of the chapter [The RNA world](unit:biology-10) and the probability of the chapter [Combinatorics, probability and statistics](unit:math-c10).

## What changes in a mutation {#tipi}

The simplest mutation is the **substitution** of one base with another. It is called a **transition** if a purine is replaced by another purine, or a pyrimidine by another pyrimidine, for example A in place of G; a **transversion** if a purine is replaced by a pyrimidine or vice versa. Transitions are more frequent, because the bases involved have similar shapes and the pairing errors that produce them are easier.

The effect of a substitution depends on where it falls and on how the genetic code reads it (figure 1). If it falls in a codon and turns it into another codon of the same amino acid, the mutation is **synonymous**, or silent, and the protein stays identical; thanks to the redundancy of the code this often happens when the substitution concerns the third base. If it changes the amino acid, it is a **missense** mutation, and the effect goes from none to severe depending on the role of the amino acid in the protein. If it turns a codon of an amino acid into a stop codon, it is a **nonsense** mutation, and the protein is truncated.

::: figura tipi
{"w":760,"h":320,"items":[{"t":"text","p":[150,46],"s":"original","c":"force2","size":12,"a":"end"},{"t":"rect","p":[170,26,80,28],"c":"body","r":4},{"t":"poly","pts":[[170,26],[250,26],[250,54],[170,54]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[210,44],"s":"AUG","c":"force2","size":13},{"t":"text","p":[210,70],"s":"Met","c":"force2","size":11},{"t":"rect","p":[280,26,80,28],"c":"body","r":4},{"t":"poly","pts":[[280,26],[360,26],[360,54],[280,54]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[320,44],"s":"GAG","c":"force2","size":13},{"t":"text","p":[320,70],"s":"Glu","c":"force2","size":11},{"t":"rect","p":[390,26,80,28],"c":"body","r":4},{"t":"poly","pts":[[390,26],[470,26],[470,54],[390,54]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[430,44],"s":"AAA","c":"force2","size":13},{"t":"text","p":[430,70],"s":"Lys","c":"force2","size":11},{"t":"rect","p":[500,26,80,28],"c":"body","r":4},{"t":"poly","pts":[[500,26],[580,26],[580,54],[500,54]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[540,44],"s":"UGG","c":"force2","size":13},{"t":"text","p":[540,70],"s":"Trp","c":"force2","size":11},{"t":"text","p":[150,104],"s":"synonymous","c":"force3","size":12,"a":"end"},{"t":"rect","p":[170,84,80,28],"c":"body","r":4},{"t":"poly","pts":[[170,84],[250,84],[250,112],[170,112]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[210,102],"s":"AUG","c":"force2","size":13},{"t":"text","p":[210,128],"s":"Met","c":"force2","size":11},{"t":"rect","p":[280,84,80,28],"c":"body","r":4},{"t":"poly","pts":[[280,84],[360,84],[360,112],[280,112]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[320,102],"s":"GAA","c":"force3","size":13},{"t":"text","p":[320,128],"s":"Glu","c":"force3","size":11},{"t":"rect","p":[390,84,80,28],"c":"body","r":4},{"t":"poly","pts":[[390,84],[470,84],[470,112],[390,112]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[430,102],"s":"AAA","c":"force2","size":13},{"t":"text","p":[430,128],"s":"Lys","c":"force2","size":11},{"t":"rect","p":[500,84,80,28],"c":"body","r":4},{"t":"poly","pts":[[500,84],[580,84],[580,112],[500,112]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[540,102],"s":"UGG","c":"force2","size":13},{"t":"text","p":[540,128],"s":"Trp","c":"force2","size":11},{"t":"text","p":[150,162],"s":"missense","c":"force4","size":12,"a":"end"},{"t":"rect","p":[170,142,80,28],"c":"body","r":4},{"t":"poly","pts":[[170,142],[250,142],[250,170],[170,170]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[210,160],"s":"AUG","c":"force2","size":13},{"t":"text","p":[210,186],"s":"Met","c":"force2","size":11},{"t":"rect","p":[280,142,80,28],"c":"body","r":4},{"t":"poly","pts":[[280,142],[360,142],[360,170],[280,170]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[320,160],"s":"GUG","c":"force4","size":13},{"t":"text","p":[320,186],"s":"Val","c":"force4","size":11},{"t":"rect","p":[390,142,80,28],"c":"body","r":4},{"t":"poly","pts":[[390,142],[470,142],[470,170],[390,170]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[430,160],"s":"AAA","c":"force2","size":13},{"t":"text","p":[430,186],"s":"Lys","c":"force2","size":11},{"t":"rect","p":[500,142,80,28],"c":"body","r":4},{"t":"poly","pts":[[500,142],[580,142],[580,170],[500,170]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[540,160],"s":"UGG","c":"force2","size":13},{"t":"text","p":[540,186],"s":"Trp","c":"force2","size":11},{"t":"text","p":[150,220],"s":"nonsense","c":"force","size":12,"a":"end"},{"t":"rect","p":[170,200,80,28],"c":"body","r":4},{"t":"poly","pts":[[170,200],[250,200],[250,228],[170,228]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[210,218],"s":"AUG","c":"force2","size":13},{"t":"text","p":[210,244],"s":"Met","c":"force2","size":11},{"t":"rect","p":[280,200,80,28],"c":"body","r":4},{"t":"poly","pts":[[280,200],[360,200],[360,228],[280,228]],"close":true,"c":"force","w":1.6},{"t":"text","p":[320,218],"s":"UAG","c":"force","size":13},{"t":"text","p":[320,244],"s":"Stop","c":"force","size":11},{"t":"text","p":[150,278],"s":"insertion","c":"force","size":12,"a":"end"},{"t":"rect","p":[170,258,80,28],"c":"body","r":4},{"t":"poly","pts":[[170,258],[250,258],[250,286],[170,286]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[210,276],"s":"AUG","c":"force2","size":13},{"t":"text","p":[210,302],"s":"Met","c":"force2","size":11},{"t":"rect","p":[280,258,80,28],"c":"body","r":4},{"t":"poly","pts":[[280,258],[360,258],[360,286],[280,286]],"close":true,"c":"force","w":1.6},{"t":"text","p":[320,276],"s":"CGA","c":"force","size":13},{"t":"text","p":[320,302],"s":"Arg","c":"force","size":11},{"t":"rect","p":[390,258,80,28],"c":"body","r":4},{"t":"poly","pts":[[390,258],[470,258],[470,286],[390,286]],"close":true,"c":"force","w":1.6},{"t":"text","p":[430,276],"s":"GAA","c":"force","size":13},{"t":"text","p":[430,302],"s":"Glu","c":"force","size":11},{"t":"rect","p":[500,258,80,28],"c":"body","r":4},{"t":"poly","pts":[[500,258],[580,258],[580,286],[500,286]],"close":true,"c":"force","w":1.6},{"t":"text","p":[540,276],"s":"AUG","c":"force","size":13},{"t":"text","p":[540,302],"s":"Met","c":"force","size":11},{"t":"text","p":[610,278],"s":"… the frame is shifted","c":"muted","size":11,"a":"start"}]}
---
Effects of a mutation on a short stretch of gene. A substitution in the third base may leave the amino acid unchanged; a substitution in another position may change it or create a stop codon; the insertion of a base shifts the reading frame and changes all the following codons.
:::

A celebrated example of a missense mutation is that of sickle-cell anaemia: in the gene of the beta chain of haemoglobin the sixth codon, GAG, becomes GTG, and glutamic acid, charged and hydrophilic, is replaced by valine, hydrophobic. The mutated haemoglobin molecules tend to aggregate into fibres when they give up oxygen, and the red blood cells take on the shape of a sickle. A single base out of about three billion is enough to cause the disease.

**Insertions** and **deletions** add or remove one or more bases. If the number of bases is not a multiple of three, they shift the reading frame and alter all the following codons, as we saw in the previous chapter; usually the resulting protein is useless. Finally there are large-scale mutations: duplications of whole genes, inversions, translocations of stretches of chromosome, insertions of **transposons**, sequences able to move from one point of the genome to another. Duplications have a special role in evolution. One copy of the gene goes on carrying out the original function, while the other is free to accumulate mutations and, sometimes, to acquire a new function.

## The causes of mutations {#cause}

A first source of mutations is the errors of replication: a polymerase inserts a wrong nucleotide, or slips on a repeated sequence and adds or skips a few bases. A second source, just as important, is spontaneous chemical damage. DNA is a stable molecule only in comparison with RNA. In water, at body temperature, the bond between the base and the sugar breaks every now and then and the chain loses a purine; cytosine loses its amino group and becomes uracil; the bases react with the reactive forms of oxygen produced by respiration, and guanine becomes 8-oxoguanine, which pairs by mistake with adenine. In 1993 Tomas Lindahl estimated that in a human cell some thousands of purines are lost every day and that some hundreds of cytosines turn into uracil.

External agents increase the damage. The ultraviolet light of the Sun, in the band between about $260$ and $320\un{nm}$, joins two adjacent thymines of the same chain in a **dimer**, which deforms the helix and blocks the polymerases. Ionising radiation, X-rays, gamma rays and the particles of cosmic rays, breaks the chains, sometimes both at the same point, producing double-strand breaks, the damage that is most difficult to repair. Many chemical substances, such as some components of tobacco smoke, bind to the bases and alter their pairing.

For astrobiology this damage has particular weight. The surface of Mars, without an ozone layer and without a global magnetic field, receives both solar ultraviolet and cosmic rays. The radiation detector of the Curiosity rover measured at the surface an absorbed dose of about $0.21\un{mGy}$ a day: in a million years, for a dormant organism that does not repair its DNA, the accumulated dose would be tens of thousands of grays, far beyond the resistance of the hardiest microorganisms on Earth. The subject returns in the chapters [Mars: water and past habitability](unit:biology-26) and [Extremophiles](unit:biology-18).

## The repair of DNA {#riparazione}

Cells have many repair systems, and their study earned the 2015 Nobel Prize in Chemistry for Tomas Lindahl, Paul Modrich and Aziz Sancar. During replication accuracy is entrusted to three checks in series (figure 2). The polymerase chooses the right nucleotide with an error frequency between $10^{-4}$ and $10^{-5}$; its proofreading activity removes about $99\%$ of the errors just made; the **mismatch repair** system, which in bacteria begins with a protein called MutS, recognises the badly paired bases after the passage of the fork, cuts out the stretch of the new chain that contains them and has it rebuilt. The final result is one error every $10^9$–$10^{10}$ nucleotides.

::: figura correzione
{"w":720,"h":290,"items":[{"t":"rect","p":[120,151,90,99],"c":"force4","r":3},{"t":"text","p":[165,141],"s":"10⁻⁴–10⁻⁵","c":"force4","size":12},{"t":"text","p":[165,272],"s":"selection of the nucleotide","c":"ax","size":11},{"t":"rect","p":[310,107,90,143],"c":"force2","r":3},{"t":"text","p":[355,97],"s":"10⁻⁶–10⁻⁷","c":"force2","size":12},{"t":"text","p":[355,272],"s":"proofreading","c":"ax","size":11},{"t":"rect","p":[500,41,90,209],"c":"force3","r":3},{"t":"text","p":[545,31],"s":"10⁻⁹–10⁻¹⁰","c":"force3","size":12},{"t":"text","p":[545,272],"s":"mismatch repair","c":"ax","size":11},{"t":"arrow","p":[80,250,80,20],"c":"ax","w":1.6,"head":9},{"t":"text","p":[88,24],"s":"errors per nucleotide (higher up, fewer errors)","c":"ax","size":11,"a":"start"},{"t":"line","p":[75,250,80,250],"c":"ax","w":1},{"t":"text","p":[70,254],"s":"1","c":"muted","size":10,"a":"end"},{"t":"line","p":[75,206,80,206],"c":"ax","w":1},{"t":"text","p":[70,210],"s":"10⁻²","c":"muted","size":10,"a":"end"},{"t":"line","p":[75,162,80,162],"c":"ax","w":1},{"t":"text","p":[70,166],"s":"10⁻⁴","c":"muted","size":10,"a":"end"},{"t":"line","p":[75,118,80,118],"c":"ax","w":1},{"t":"text","p":[70,122],"s":"10⁻⁶","c":"muted","size":10,"a":"end"},{"t":"line","p":[75,74,80,74],"c":"ax","w":1},{"t":"text","p":[70,78],"s":"10⁻⁸","c":"muted","size":10,"a":"end"},{"t":"line","p":[75,30,80,30],"c":"ax","w":1},{"t":"text","p":[70,34],"s":"10⁻¹⁰","c":"muted","size":10,"a":"end"},{"t":"line","p":[80,250,700,250],"c":"ax","w":1.2}]}
---
The three checks on the accuracy of replication, with the error frequency per nucleotide after each step, on a logarithmic scale. The values are typical orders of magnitude for bacteria and for eukaryotic cells.
:::

Other systems repair the damage that happens outside replication. **Base excision repair** recognises a base that is damaged or out of place, such as a uracil in DNA or an 8-oxoguanine, detaches it from the sugar and has the nucleotide replaced. **Nucleotide excision repair** recognises the deformations of the helix, such as thymine dimers, and replaces a whole stretch of a dozen nucleotides or more; in humans a defect in it causes xeroderma pigmentosum, a rare disease in which exposure to the Sun causes tumours of the skin. Many bacteria, plants and animals also have an enzyme, photolyase, which uses the energy of blue light to break directly the bond between the thymines of a dimer. Double-strand breaks are repaired by joining the ends, at the risk of losing a few bases, or by copying the missing sequence from an intact copy of the chromosome, by homologous recombination.

The importance of these systems can be seen when they are missing. Hereditary defects in the human genes corresponding to MutS and to the proteins that work with it predispose to some tumours of the colon, because uncorrected replication errors accumulate. At the opposite extreme the bacterium *Deinococcus radiodurans* survives doses of ionising radiation thousands of times higher than those lethal to humans, rebuilding in a few hours a genome broken into hundreds of pieces.

## How many errors are made {#tassi}

The **mutation rate** is measured as the number of mutations per nucleotide per replication, or per generation. It varies by almost eight orders of magnitude among the different groups of organisms.

| Group | Genome | Mutations per nucleotide |
|---|---|---|
| RNA viruses | $10^4$ nucleotides | $10^{-6}$–$10^{-4}$ per replication |
| *E. coli* | $4.6\times10^6$ pairs | $2\times10^{-10}$ per generation |
| humans | $3.1\times10^9$ pairs per set | $1.2\times10^{-8}$ per generation |

RNA viruses have the highest rates, because their polymerases have no proofreading activity. Cellular organisms copy much better. In humans a generation includes many cell divisions in the germ line, especially in the male one, and the rate per generation corresponds to about sixty to seventy new mutations in every child, a number that grows with the age of the father by about two mutations a year.

In 1991 John Drake noticed a surprising regularity. Multiplying the mutation rate per nucleotide by the length of the genome gives the number of mutations per genome per replication, and for DNA microorganisms, from bacteriophages to bacteria and yeasts, this number is almost constant, around $0.003$, while the length of the genomes varies by thousands of times. For RNA viruses the number per genome is much higher, of the order of $0.1$–$1$. Organisms with longer genomes therefore copy with greater accuracy, as if selection kept the number of errors per copy within a limit. The following model explains where this limit comes from.

## The probability of an error {#probabilita}

Suppose that every site of a genome of $n$ sites is copied wrongly with the same probability $\mu$, independently of the others. The probability that a site is copied correctly is $1-\mu$, and the probability that all the $n$ sites are correct is the product of the single probabilities.

::: legge Probability of at least one error
The probability that a copy of $n$ sites is perfect is $(1-\mu)^n$, and the probability that it contains at least one error is

$$P=1-(1-\mu)^n.$$

For small $\mu$, $(1-\mu)^n\simeq\mathrm e^{-n\mu}$, and

$$P\simeq1-\mathrm e^{-n\mu}.$$

The average number of errors per copy is $n\mu$, and the number of errors follows to a good approximation a Poisson distribution with this mean.
:::

The approximation comes from the limit $(1-\mu)^{1/\mu}\to\mathrm e^{-1}$ for $\mu\to0$, and it is excellent when $\mu$ is small, even if $n\mu$ is not. The product $n\mu$ decides everything. If it is much smaller than $1$, almost all the copies are perfect; if it is $1$, one copy in $\mathrm e$, that is, about $37\%$, is perfect; if it is much larger than $1$, almost none is (figure 3).

::: esempio A thousand and ten thousand sites
With $\mu=10^{-4}$ and $n=1000$ the average number of errors is $0.1$, and the probability of at least one error is $1-\mathrm e^{-0.1}\simeq9.5\%$. With $n=10{,}000$ the average number is $1$, and the probability rises to $1-\mathrm e^{-1}\simeq63\%$. To have at least one error in half of the copies $n=\ln2/\mu\simeq6900$ sites are needed.
:::

::: figura probabilita
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[690,"copied sites n"],"y":[240,"probability of at least one error"],"sx":0.052,"sy":220,"xt":[[0,"0"],[2000,"2.000"],[4000,"4.000"],[6000,"6.000"],[8000,"8.000"],[10000,"10.000"]],"yt":[[0,"0"],[0.2,"0.2"],[0.4,"0.4"],[0.6,"0.6"],[0.8,"0.8"],[1,"1.0"]]},{"t":"line","p":[80,110.9,600,110.9],"c":"muted","w":1,"dash":true},{"t":"text","p":[86,104.9],"s":"63%","c":"muted","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":0.052,"sy":220,"pts":[[0,0],[100,0.0952079],[200,0.1813512],[300,0.259293],[400,0.3298141],[500,0.3936211],[600,0.4513531],[700,0.5035886],[800,0.5508509],[900,0.5936134],[1000,0.6323046],[1100,0.6673121],[1200,0.6989866],[1300,0.7276454],[1400,0.7535757],[1500,0.7770372],[1600,0.798265],[1700,0.8174718],[1800,0.8348499],[1900,0.8505735],[2000,0.8648001],[2100,0.8776722],[2200,0.8893187],[2300,0.8998565],[2400,0.9093909],[2500,0.9180176],[2600,0.925823],[2700,0.9328852],[2800,0.9392751],[2900,0.9450566],[3000,0.9502876],[3100,0.9550206],[3200,0.959303],[3300,0.9631777],[3400,0.9666835],[3500,0.9698555],[3600,0.9727254],[3700,0.9753222],[3800,0.9776717],[3900,0.9797975],[4000,0.981721],[4100,0.9834613],[4200,0.9850359],[4300,0.9864606],[4400,0.9877497],[4500,0.988916],[4600,0.9899713],[4700,0.9909261],[4800,0.99179],[4900,0.9925717],[5000,0.9932789],[5100,0.9939188],[5200,0.9944978],[5300,0.9950216],[5400,0.9954956],[5500,0.9959245],[5600,0.9963125],[5700,0.9966636],[5800,0.9969812],[5900,0.9972686],[6000,0.9975287],[6100,0.997764],[6200,0.9979769],[6300,0.9981695],[6400,0.9983438],[6500,0.9985014],[6600,0.9986441],[6700,0.9987732],[6800,0.99889],[6900,0.9989957],[7000,0.9990913],[7100,0.9991778],[7200,0.9992561],[7300,0.9993269],[7400,0.999391],[7500,0.999449],[7600,0.9995014],[7700,0.9995489],[7800,0.9995919],[7900,0.9996307],[8000,0.9996659],[8100,0.9996977],[8200,0.9997265],[8300,0.9997525],[8400,0.9997761],[8500,0.9997974],[8600,0.9998167],[8700,0.9998341],[8800,0.9998499],[8900,0.9998642],[9000,0.9998771],[9100,0.9998888],[9200,0.9998994],[9300,0.999909],[9400,0.9999177],[9500,0.9999255],[9600,0.9999326],[9700,0.999939],[9800,0.9999448],[9900,0.9999501],[10000,0.9999548]],"c":"force","w":2.6},{"t":"text","p":[606,22],"s":"μ = 10⁻³","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":0.052,"sy":220,"pts":[[0,0],[100,0.0099507],[200,0.0198023],[300,0.0295559],[400,0.0392125],[500,0.048773],[600,0.0582383],[700,0.0676094],[800,0.0768873],[900,0.0860729],[1000,0.0951671],[1100,0.1041708],[1200,0.1130849],[1300,0.1219103],[1400,0.1306479],[1500,0.1392985],[1600,0.147863],[1700,0.1563424],[1800,0.1647373],[1900,0.1730487],[2000,0.1812774],[2100,0.1894243],[2200,0.19749],[2300,0.2054755],[2400,0.2133816],[2500,0.221209],[2600,0.2289584],[2700,0.2366308],[2800,0.2442268],[2900,0.2517473],[3000,0.2591929],[3100,0.2665644],[3200,0.2738626],[3300,0.2810881],[3400,0.2882418],[3500,0.2953242],[3600,0.3023362],[3700,0.3092784],[3800,0.3161516],[3900,0.3229563],[4000,0.3296934],[4100,0.3363634],[4200,0.342967],[4300,0.3495049],[4400,0.3559777],[4500,0.3623862],[4600,0.3687309],[4700,0.3750124],[4800,0.3812315],[4900,0.3873886],[5000,0.3934845],[5100,0.3995197],[5200,0.4054949],[5300,0.4114106],[5400,0.4172675],[5500,0.4230661],[5600,0.4288069],[5700,0.4344907],[5800,0.4401179],[5900,0.4456891],[6000,0.4512048],[6100,0.4566657],[6200,0.4620722],[6300,0.467425],[6400,0.4727245],[6500,0.4779712],[6600,0.4831657],[6700,0.4883086],[6800,0.4934002],[6900,0.4984412],[7000,0.5034321],[7100,0.5083733],[7200,0.5132653],[7300,0.5181086],[7400,0.5229037],[7500,0.5276512],[7600,0.5323513],[7700,0.5370048],[7800,0.5416119],[7900,0.5461731],[8000,0.550689],[8100,0.55516],[8200,0.5595864],[8300,0.5639688],[8400,0.5683076],[8500,0.5726032],[8600,0.5768561],[8700,0.5810667],[8800,0.5852353],[8900,0.5893625],[9000,0.5934486],[9100,0.5974941],[9200,0.6014993],[9300,0.6054646],[9400,0.6093905],[9500,0.6132773],[9600,0.6171255],[9700,0.6209353],[9800,0.6247073],[9900,0.6284417],[10000,0.632139]],"c":"force2","w":2.6},{"t":"text","p":[606,114.9],"s":"μ = 10⁻⁴","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":0.052,"sy":220,"pts":[[0,0],[100,0.0009995],[200,0.001998],[300,0.0029955],[400,0.003992],[500,0.0049875],[600,0.0059821],[700,0.0069756],[800,0.0079681],[900,0.0089597],[1000,0.0099502],[1100,0.0109398],[1200,0.0119283],[1300,0.0129159],[1400,0.0139025],[1500,0.0148881],[1600,0.0158728],[1700,0.0168564],[1800,0.0178391],[1900,0.0188207],[2000,0.0198014],[2100,0.0207811],[2200,0.0217599],[2300,0.0227376],[2400,0.0237144],[2500,0.0246902],[2600,0.025665],[2700,0.0266389],[2800,0.0276118],[2900,0.0285837],[3000,0.0295546],[3100,0.0305246],[3200,0.0314936],[3300,0.0324616],[3400,0.0334287],[3500,0.0343948],[3600,0.0353599],[3700,0.036324],[3800,0.0372872],[3900,0.0382495],[4000,0.0392108],[4100,0.0401711],[4200,0.0411304],[4300,0.0420888],[4400,0.0430463],[4500,0.0440027],[4600,0.0449583],[4700,0.0459128],[4800,0.0468664],[4900,0.0478191],[5000,0.0487708],[5100,0.0497216],[5200,0.0506714],[5300,0.0516202],[5400,0.0525681],[5500,0.0535151],[5600,0.0544611],[5700,0.0554062],[5800,0.0563503],[5900,0.0572935],[6000,0.0582357],[6100,0.059177],[6200,0.0601174],[6300,0.0610568],[6400,0.0619953],[6500,0.0629328],[6600,0.0638694],[6700,0.0648051],[6800,0.0657398],[6900,0.0666736],[7000,0.0676065],[7100,0.0685384],[7200,0.0694694],[7300,0.0703995],[7400,0.0713286],[7500,0.0722569],[7600,0.0731841],[7700,0.0741105],[7800,0.0750359],[7900,0.0759604],[8000,0.076884],[8100,0.0778067],[8200,0.0787284],[8300,0.0796492],[8400,0.0805691],[8500,0.0814881],[8600,0.0824062],[8700,0.0833233],[8800,0.0842395],[8900,0.0851548],[9000,0.0860692],[9100,0.0869827],[9200,0.0878953],[9300,0.0888069],[9400,0.0897177],[9500,0.0906275],[9600,0.0915364],[9700,0.0924444],[9800,0.0933515],[9900,0.0942577],[10000,0.095163]],"c":"force3","w":2.6},{"t":"text","p":[606,233.1],"s":"μ = 10⁻⁵","c":"force3","size":11,"a":"start"}]}
---
Probability that a copy contains at least one error as a function of the number of sites copied, for three values of the error probability per site. Every curve exceeds $63\%$ when $n\mu=1$, that is, for $n=1/\mu$.
:::

## The error threshold {#soglia}

The model becomes an evolutionary tool when selection is added. Consider a population of replicators in which one sequence, the **master sequence**, multiplies faster than the others, for example because it is a functional ribozyme: every copy of it produces on average $\sigma$ times more copies than the defective variants, with $\sigma>1$. A copy of the master sequence is itself a master sequence only if it is perfect, which happens with probability $Q=(1-\mu)^L\simeq\mathrm e^{-\mu L}$, where $L$ is the length of the sequence. The copies with errors become defective variants, and the defective variants hardly ever return by chance to the master sequence.

The master sequence is maintained in the population if the advantage compensates for the losses by error, that is, if $\sigma Q>1$. Taking logarithms we obtain Eigen’s condition.

::: legge Eigen’s error threshold
A sequence of length $L$, copied with error probability $\mu$ per site and with selective advantage $\sigma$, is preserved if

$$\mu L<\ln\sigma,\qquad\text{that is}\qquad L<\frac{\ln\sigma}{\mu}.$$

Beyond this length the master sequence is lost and the population becomes a cloud of random variants: this is the **error catastrophe**.
:::

In the simplest model, which neglects back mutations, the fraction of master sequences at equilibrium is

$$x=\frac{\sigma Q-1}{\sigma-1},$$

and it vanishes precisely when $\sigma Q=1$ (figure 4). Eigen called **quasispecies** the population in equilibrium between mutation and selection: a master sequence surrounded by a cloud of neighbouring variants, which selection holds together as long as the number of errors per copy stays below the threshold.

::: figura quasispecie
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[690,"average errors per copy μL"],"y":[240,"fraction of master sequences"],"sx":160,"sy":220,"xt":[[0,"0"],[0.5,"0.5"],[1,"1"],[1.5,"1.5"],[2,"2"],[2.5,"2.5"],[3,"3"]],"yt":[[0,"0"],[0.2,"0.2"],[0.4,"0.4"],[0.6,"0.6"],[0.8,"0.8"],[1,"1.0"]]},{"t":"plot","o":[80,250],"sx":160,"sy":220,"pts":[[0,1],[0.01,0.9889443],[0.02,0.9779985],[0.03,0.9671617],[0.04,0.9564327],[0.05,0.9458105],[0.06,0.9352939],[0.07,0.924882],[0.08,0.9145737],[0.09,0.904368],[0.1,0.8942638],[0.11,0.8842602],[0.12,0.874356],[0.13,0.8645505],[0.14,0.8548425],[0.15,0.8452311],[0.16,0.8357153],[0.17,0.8262942],[0.18,0.8169669],[0.19,0.8077324],[0.2,0.7985897],[0.21,0.7895381],[0.22,0.7805764],[0.23,0.771704],[0.24,0.7629198],[0.25,0.7542231],[0.26,0.7456129],[0.27,0.7370883],[0.28,0.7286486],[0.29,0.7202929],[0.3,0.7120202],[0.31,0.70383],[0.32,0.6957212],[0.33,0.687693],[0.34,0.6797448],[0.35,0.6718757],[0.36,0.6640848],[0.37,0.6563715],[0.38,0.6487349],[0.39,0.6411743],[0.4,0.6336889],[0.41,0.6262781],[0.42,0.6189409],[0.43,0.6116768],[0.44,0.6044849],[0.45,0.5973646],[0.46,0.5903152],[0.47,0.5833359],[0.48,0.576426],[0.49,0.5695849],[0.5,0.5628118],[0.51,0.5561062],[0.52,0.5494673],[0.53,0.5428944],[0.54,0.5363869],[0.55,0.5299442],[0.56,0.5235656],[0.57,0.5172505],[0.58,0.5109982],[0.59,0.5048081],[0.6,0.4986796],[0.61,0.4926121],[0.62,0.4866049],[0.63,0.4806576],[0.64,0.4747694],[0.65,0.4689398],[0.66,0.4631681],[0.67,0.457454],[0.68,0.4517967],[0.69,0.4461956],[0.7,0.4406503],[0.71,0.4351602],[0.72,0.4297247],[0.73,0.4243433],[0.74,0.4190155],[0.75,0.4137406],[0.76,0.4085183],[0.77,0.4033479],[0.78,0.3982289],[0.79,0.3931609],[0.8,0.3881433],[0.81,0.3831756],[0.82,0.3782574],[0.83,0.3733881],[0.84,0.3685672],[0.85,0.3637944],[0.86,0.359069],[0.87,0.3543906],[0.88,0.3497588],[0.89,0.3451731],[0.9,0.340633],[0.91,0.336138],[0.92,0.3316878],[0.93,0.3272819],[0.94,0.3229198],[0.95,0.3186011],[0.96,0.3143254],[0.97,0.3100923],[0.98,0.3059012],[0.99,0.3017519],[1,0.2976438],[1.01,0.2935766],[1.02,0.2895499],[1.03,0.2855633],[1.04,0.2816163],[1.05,0.2777086],[1.06,0.2738398],[1.07,0.2700095],[1.08,0.2662173],[1.09,0.2624628],[1.1,0.2587456],[1.11,0.2550655],[1.12,0.251422],[1.13,0.2478147],[1.14,0.2442434],[1.15,0.2407075],[1.16,0.2372069],[1.17,0.233741],[1.18,0.2303097],[1.19,0.2269125],[1.2,0.2235491],[1.21,0.2202192],[1.22,0.2169224],[1.23,0.2136584],[1.24,0.2104269],[1.25,0.2072276],[1.26,0.20406],[1.27,0.200924],[1.28,0.1978192],[1.29,0.1947453],[1.3,0.191702],[1.31,0.188689],[1.32,0.1857059],[1.33,0.1827525],[1.34,0.1798285],[1.35,0.1769336],[1.36,0.1740675],[1.37,0.17123],[1.38,0.1684206],[1.39,0.1656392],[1.4,0.1628855],[1.41,0.1601592],[1.42,0.15746],[1.43,0.1547877],[1.44,0.152142],[1.45,0.1495225],[1.46,0.1469292],[1.47,0.1443617],[1.48,0.1418197],[1.49,0.139303],[1.5,0.1368113],[1.51,0.1343444],[1.52,0.1319021],[1.53,0.1294841],[1.54,0.1270901],[1.55,0.12472],[1.56,0.1223734],[1.57,0.1200502],[1.58,0.1177501],[1.59,0.1154729],[1.6,0.1132184],[1.61,0.1109862],[1.62,0.1087763],[1.63,0.1065884],[1.64,0.1044223],[1.65,0.1022777],[1.66,0.1001544],[1.67,0.0980523],[1.68,0.0959711],[1.69,0.0939106],[1.7,0.0918706],[1.71,0.0898509],[1.72,0.0878513],[1.73,0.0858716],[1.74,0.0839116],[1.75,0.081971],[1.76,0.0800498],[1.77,0.0781478],[1.78,0.0762646],[1.79,0.0744002],[1.8,0.0725543],[1.81,0.0707268],[1.82,0.0689175],[1.83,0.0671262],[1.84,0.0653527],[1.85,0.0635969],[1.86,0.0618585],[1.87,0.0601374],[1.88,0.0584335],[1.89,0.0567465],[1.9,0.0550762],[1.91,0.0534227],[1.92,0.0517855],[1.93,0.0501647],[1.94,0.0485599],[1.95,0.0469712],[1.96,0.0453982],[1.97,0.043841],[1.98,0.0422992],[1.99,0.0407727],[2,0.0392614],[2.01,0.0377652],[2.02,0.0362839],[2.03,0.0348172],[2.04,0.0333652],[2.05,0.0319277],[2.06,0.0305044],[2.07,0.0290953],[2.08,0.0277002],[2.09,0.026319],[2.1,0.0249516],[2.11,0.0235977],[2.12,0.0222574],[2.13,0.0209303],[2.14,0.0196165],[2.15,0.0183157],[2.16,0.0170279],[2.17,0.0157529],[2.18,0.0144906],[2.19,0.0132408],[2.2,0.0120035],[2.21,0.0107785],[2.22,0.0095657],[2.23,0.0083649],[2.24,0.0071761],[2.25,0.0059991],[2.26,0.0048339],[2.27,0.0036802],[2.28,0.002538],[2.29,0.0014072],[2.3,0.0002876],[2.31,0],[2.32,0],[2.33,0],[2.34,0],[2.35,0],[2.36,0],[2.37,0],[2.38,0],[2.39,0],[2.4,0],[2.41,0],[2.42,0],[2.43,0],[2.44,0],[2.45,0],[2.46,0],[2.47,0],[2.48,0],[2.49,0],[2.5,0],[2.51,0],[2.52,0],[2.53,0],[2.54,0],[2.55,0],[2.56,0],[2.57,0],[2.58,0],[2.59,0],[2.6,0],[2.61,0],[2.62,0],[2.63,0],[2.64,0],[2.65,0],[2.66,0],[2.67,0],[2.68,0],[2.69,0],[2.7,0],[2.71,0],[2.72,0],[2.73,0],[2.74,0],[2.75,0],[2.76,0],[2.77,0],[2.78,0],[2.79,0],[2.8,0],[2.81,0],[2.82,0],[2.83,0],[2.84,0],[2.85,0],[2.86,0],[2.87,0],[2.88,0],[2.89,0],[2.9,0],[2.91,0],[2.92,0],[2.93,0],[2.94,0],[2.95,0],[2.96,0],[2.97,0],[2.98,0],[2.99,0],[3,0]],"c":"force2","w":2.6},{"t":"circle","p":[448.4,250,5],"c":"force2"},{"t":"text","p":[454.4,240],"s":"σ = 10","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":160,"sy":220,"pts":[[0,1],[0.01,0.9850748],[0.02,0.970298],[0.03,0.9556683],[0.04,0.9411842],[0.05,0.9268441],[0.06,0.9126468],[0.07,0.8985907],[0.08,0.8846745],[0.09,0.8708968],[0.1,0.8572561],[0.11,0.8437512],[0.12,0.8303807],[0.13,0.8171431],[0.14,0.8040374],[0.15,0.791062],[0.16,0.7782157],[0.17,0.7654972],[0.18,0.7529053],[0.19,0.7404387],[0.2,0.7280961],[0.21,0.7158764],[0.22,0.7037782],[0.23,0.6918004],[0.24,0.6799418],[0.25,0.6682012],[0.26,0.6565774],[0.27,0.6450692],[0.28,0.6336756],[0.29,0.6223954],[0.3,0.6112273],[0.31,0.6001704],[0.32,0.5892236],[0.33,0.5783856],[0.34,0.5676555],[0.35,0.5570321],[0.36,0.5465145],[0.37,0.5361015],[0.38,0.5257921],[0.39,0.5155853],[0.4,0.5054801],[0.41,0.4954754],[0.42,0.4855702],[0.43,0.4757636],[0.44,0.4660546],[0.45,0.4564422],[0.46,0.4469255],[0.47,0.4375034],[0.48,0.4281751],[0.49,0.4189396],[0.5,0.409796],[0.51,0.4007434],[0.52,0.3917808],[0.53,0.3829075],[0.54,0.3741224],[0.55,0.3654247],[0.56,0.3568136],[0.57,0.3482882],[0.58,0.3398475],[0.59,0.3314909],[0.6,0.3232175],[0.61,0.3150263],[0.62,0.3069167],[0.63,0.2988877],[0.64,0.2909386],[0.65,0.2830687],[0.66,0.275277],[0.67,0.2675629],[0.68,0.2599255],[0.69,0.2523641],[0.7,0.244878],[0.71,0.2374663],[0.72,0.2301284],[0.73,0.2228635],[0.74,0.2156709],[0.75,0.2085498],[0.76,0.2014996],[0.77,0.1945196],[0.78,0.187609],[0.79,0.1807672],[0.8,0.1739934],[0.81,0.1672871],[0.82,0.1606475],[0.83,0.1540739],[0.84,0.1475658],[0.85,0.1411224],[0.86,0.1347431],[0.87,0.1284273],[0.88,0.1221744],[0.89,0.1159836],[0.9,0.1098545],[0.91,0.1037863],[0.92,0.0977786],[0.93,0.0918306],[0.94,0.0859418],[0.95,0.0801115],[0.96,0.0743393],[0.97,0.0686246],[0.98,0.0629666],[0.99,0.057365],[1,0.0518192],[1.01,0.0463285],[1.02,0.0408924],[1.03,0.0355104],[1.04,0.030182],[1.05,0.0249066],[1.06,0.0196837],[1.07,0.0145128],[1.08,0.0093933],[1.09,0.0043247],[1.1,0],[1.11,0],[1.12,0],[1.13,0],[1.14,0],[1.15,0],[1.16,0],[1.17,0],[1.18,0],[1.19,0],[1.2,0],[1.21,0],[1.22,0],[1.23,0],[1.24,0],[1.25,0],[1.26,0],[1.27,0],[1.28,0],[1.29,0],[1.3,0],[1.31,0],[1.32,0],[1.33,0],[1.34,0],[1.35,0],[1.36,0],[1.37,0],[1.38,0],[1.39,0],[1.4,0],[1.41,0],[1.42,0],[1.43,0],[1.44,0],[1.45,0],[1.46,0],[1.47,0],[1.48,0],[1.49,0],[1.5,0],[1.51,0],[1.52,0],[1.53,0],[1.54,0],[1.55,0],[1.56,0],[1.57,0],[1.58,0],[1.59,0],[1.6,0],[1.61,0],[1.62,0],[1.63,0],[1.64,0],[1.65,0],[1.66,0],[1.67,0],[1.68,0],[1.69,0],[1.7,0],[1.71,0],[1.72,0],[1.73,0],[1.74,0],[1.75,0],[1.76,0],[1.77,0],[1.78,0],[1.79,0],[1.8,0],[1.81,0],[1.82,0],[1.83,0],[1.84,0],[1.85,0],[1.86,0],[1.87,0],[1.88,0],[1.89,0],[1.9,0],[1.91,0],[1.92,0],[1.93,0],[1.94,0],[1.95,0],[1.96,0],[1.97,0],[1.98,0],[1.99,0],[2,0],[2.01,0],[2.02,0],[2.03,0],[2.04,0],[2.05,0],[2.06,0],[2.07,0],[2.08,0],[2.09,0],[2.1,0],[2.11,0],[2.12,0],[2.13,0],[2.14,0],[2.15,0],[2.16,0],[2.17,0],[2.18,0],[2.19,0],[2.2,0],[2.21,0],[2.22,0],[2.23,0],[2.24,0],[2.25,0],[2.26,0],[2.27,0],[2.28,0],[2.29,0],[2.3,0],[2.31,0],[2.32,0],[2.33,0],[2.34,0],[2.35,0],[2.36,0],[2.37,0],[2.38,0],[2.39,0],[2.4,0],[2.41,0],[2.42,0],[2.43,0],[2.44,0],[2.45,0],[2.46,0],[2.47,0],[2.48,0],[2.49,0],[2.5,0],[2.51,0],[2.52,0],[2.53,0],[2.54,0],[2.55,0],[2.56,0],[2.57,0],[2.58,0],[2.59,0],[2.6,0],[2.61,0],[2.62,0],[2.63,0],[2.64,0],[2.65,0],[2.66,0],[2.67,0],[2.68,0],[2.69,0],[2.7,0],[2.71,0],[2.72,0],[2.73,0],[2.74,0],[2.75,0],[2.76,0],[2.77,0],[2.78,0],[2.79,0],[2.8,0],[2.81,0],[2.82,0],[2.83,0],[2.84,0],[2.85,0],[2.86,0],[2.87,0],[2.88,0],[2.89,0],[2.9,0],[2.91,0],[2.92,0],[2.93,0],[2.94,0],[2.95,0],[2.96,0],[2.97,0],[2.98,0],[2.99,0],[3,0]],"c":"force","w":2.6},{"t":"circle","p":[255.8,250,5],"c":"force"},{"t":"text","p":[261.8,240],"s":"σ = 3","c":"force","size":11,"a":"start"}]}
---
Fraction of master sequences in a quasispecies at equilibrium, as a function of the average number of errors per copy, for two values of the selective advantage. The fraction falls as the errors grow and vanishes at the threshold $\mu L=\ln\sigma$: for $\sigma=10$ at $2.3$ errors per copy, for $\sigma=3$ at $1.1$.
:::

The threshold depends on the advantage only through a logarithm: even an enormous advantage moves the limit only a little. With $\sigma=10$ the maximum number of errors per copy is $\ln10\simeq2.3$; with $\sigma=1000$ it is $\ln1000\simeq6.9$. In practice a population can preserve a genome only if the number of errors per copy is of the order of one or less. From this follow the maximum lengths of figure 5.

::: figura soglia
{"w":800,"h":295,"items":[{"t":"axes","o":[90,260],"x":[660,"errors per site μ"],"y":[245,"maximum length (nucleotides)"],"sx":58,"sy":24,"xt":[[1,"10⁻¹⁰"],[3,"10⁻⁸"],[5,"10⁻⁶"],[7,"10⁻⁴"],[9,"10⁻²"]],"yt":[[1,"10²"],[3,"10⁴"],[5,"10⁶"],[7,"10⁸"],[9,"10¹⁰"]]},{"t":"plot","o":[90,260],"sx":58,"sy":24,"pts":[[1.4,8.9622157],[1.5,8.8622157],[1.6,8.7622157],[1.7,8.6622157],[1.8,8.5622157],[1.9,8.4622157],[2,8.3622157],[2.1,8.2622157],[2.2,8.1622157],[2.3,8.0622157],[2.4,7.9622157],[2.5,7.8622157],[2.6,7.7622157],[2.7,7.6622157],[2.8,7.5622157],[2.9,7.4622157],[3,7.3622157],[3.1,7.2622157],[3.2,7.1622157],[3.3,7.0622157],[3.4,6.9622157],[3.5,6.8622157],[3.6,6.7622157],[3.7,6.6622157],[3.8,6.5622157],[3.9,6.4622157],[4,6.3622157],[4.1,6.2622157],[4.2,6.1622157],[4.3,6.0622157],[4.4,5.9622157],[4.5,5.8622157],[4.6,5.7622157],[4.7,5.6622157],[4.8,5.5622157],[4.9,5.4622157],[5,5.3622157],[5.1,5.2622157],[5.2,5.1622157],[5.3,5.0622157],[5.4,4.9622157],[5.5,4.8622157],[5.6,4.7622157],[5.7,4.6622157],[5.8,4.5622157],[5.9,4.4622157],[6,4.3622157],[6.1,4.2622157],[6.2,4.1622157],[6.3,4.0622157],[6.4,3.9622157],[6.5,3.8622157],[6.6,3.7622157],[6.7,3.6622157],[6.8,3.5622157],[6.9,3.4622157],[7,3.3622157],[7.1,3.2622157],[7.2,3.1622157],[7.3,3.0622157],[7.4,2.9622157],[7.5,2.8622157],[7.6,2.7622157],[7.7,2.6622157],[7.8,2.5622157],[7.9,2.4622157],[8,2.3622157],[8.1,2.2622157],[8.2,2.1622157],[8.3,2.0622157],[8.4,1.9622157],[8.5,1.8622157],[8.6,1.7622157],[8.7,1.6622157],[8.8,1.5622157],[8.9,1.4622157],[9,1.3622157],[9.1,1.2622157],[9.2,1.1622157],[9.3,1.0622157],[9.4,0.9622157],[9.5,0.8622157]],"c":"force2","w":2.4},{"t":"text","p":[274,77.3],"s":"L = ln σ / μ, σ = 10","c":"force2","size":11,"a":"start"},{"t":"circle","p":[577.1,221.6,5],"c":"force"},{"t":"text","p":[585.1,225.6],"s":"viroid","c":"force","size":11,"a":"start"},{"t":"circle","p":[496,188,5],"c":"force4"},{"t":"text","p":[504,192],"s":"RNA virus","c":"force4","size":11,"a":"start"},{"t":"circle","p":[167.9,124.1,5],"c":"force3"},{"t":"text","p":[175.9,128.1],"s":"E. coli","c":"force3","size":11,"a":"start"}]}
---
Maximum length of a genome as a function of the error probability per site, according to Eigen’s threshold with $\sigma=10$, on a logarithmic scale on both axes. The points mark a viroid, a typical RNA virus and the bacterium *E. coli*: the first two live close to the threshold, the bacterium far below it.
:::

The data confirm the prediction. The chrysanthemum chlorotic mottle viroid, an RNA of about four hundred nucleotides copied by the enzymes of the plant without proofreading, has the highest mutation frequency measured in a biological system, about one in every four hundred nucleotides: one error per copy, precisely at the limit. RNA viruses, with rates between $10^{-6}$ and $10^{-4}$, have genomes between a few thousand and a few tens of thousands of nucleotides. The longest, the coronaviruses, with about thirty thousand nucleotides, have a proofreading enzyme that the other RNA viruses lack, and that lowers their error rate.

## The error catastrophe as a therapy {#mutagenesi}

If RNA viruses live close to the threshold, a small push is enough to take them beyond it. This is the idea of **lethal mutagenesis**: a drug that increases the error rate of the viral polymerase can make the population fall into the error catastrophe. In 2001 Shane Crotty, Craig Cameron and Raul Andino showed that ribavirin, a nucleoside analogue used for years against some viruses, acts on poliovirus mainly in this way: it is incorporated into the viral RNA and pairs indifferently with two different bases, and an increase of about ten times in the mutation rate was enough to reduce the infectivity of the progeny by over $99\%$. Molnupiravir, approved in 2021 against the coronavirus of COVID-19, exploits the same principle. The error threshold, born as a theory of the origin of life, has become a pharmacological strategy.

## Eigen’s paradox {#paradosso}

Applied to the origin of life, the error threshold produces a paradox. A polymerase ribozyme without proofreading gets about one nucleotide in a hundred wrong; with $\mu=10^{-2}$ and $\sigma=10$ the maximum length is about $230$ nucleotides. The polymerase ribozymes obtained in the laboratory are about two hundred nucleotides long, and a minimal genetic system would have to contain at least the polymerase and a few other functions. To copy with greater accuracy, however, a larger and more complex polymerase would be needed, which in turn would require a longer genome. Without a long genome there is no accurate polymerase, and without an accurate polymerase there is no long genome.

Several ways out have been proposed, which can act together.

- **Many short replicators.** The information can be divided among short molecules, each below the threshold. In 1977 Eigen and Peter Schuster proposed the **hypercycle**, a cycle of replicators in which each favours the copying of the next, so that the whole set cooperates without any of them having to be long.
- **Compartments.** A hypercycle free in solution is vulnerable to parasites, molecules that have themselves copied without helping anyone. Enclosed in vesicles, the replicators of a primitive cell share the same fate: vesicles with more parasites grow less, and selection acts on the vesicles. In 1987 Eörs Szathmáry and László Demeter called this mechanism the stochastic corrector.
- **Less harmful errors.** Many mutations are neutral: a substitution in a loop of a ribozyme often does not change its function. If a fraction $\nu$ of the sites tolerates any base, only the error on the others counts, and the threshold moves from $\ln\sigma/\mu$ to about $\ln\sigma/[(1-\nu)\mu]$.
- **More accurate copying at low cost.** Environmental conditions, such as the cold and the concentration in ice, and chemical modifications of the nucleotides can increase the accuracy of copying without larger enzymes.

The 2024 experiment by Nikolaos Papastavrou, David Horning and Gerald Joyce, described in the chapter [The RNA world](unit:biology-10), showed the threshold in action: copied by an inaccurate RNA polymerase, a small ribozyme lost its function in a few cycles; copied by a more accurate polymerase, it kept it and improved.

## Useful mutations {#utili}

Are mutations random with respect to the needs of the organism? In 1943 Salvador Luria and Max Delbrück answered with an elegant experiment. They grew many independent cultures of *E. coli*, each from a few cells, and then exposed them to a bacteriophage that kills sensitive bacteria, counting the surviving resistant colonies. If resistance had appeared in response to the virus, every cell would have had the same small probability of becoming resistant, and the number of resistant colonies would have been similar in all the cultures. If instead mutations appear at random during growth, before contact with the virus, a mutation that happens early in a culture produces a whole line of resistant cells, and the number of resistant cells varies greatly from culture to culture (figure 6).

::: figura luria
{"w":720,"h":298,"items":[{"t":"text","p":[170,22],"s":"early mutation","c":"ax","size":12},{"t":"line","p":[170,50,100,100],"c":"force","w":2},{"t":"line","p":[170,50,240,100],"c":"muted","w":1.2},{"t":"line","p":[100,100,65,150],"c":"force","w":2},{"t":"line","p":[100,100,135,150],"c":"force","w":2},{"t":"line","p":[240,100,205,150],"c":"muted","w":1.2},{"t":"line","p":[240,100,275,150],"c":"muted","w":1.2},{"t":"line","p":[65,150,47.5,200],"c":"force","w":2},{"t":"line","p":[65,150,82.5,200],"c":"force","w":2},{"t":"line","p":[135,150,117.5,200],"c":"force","w":2},{"t":"line","p":[135,150,152.5,200],"c":"force","w":2},{"t":"line","p":[205,150,187.5,200],"c":"muted","w":1.2},{"t":"line","p":[205,150,222.5,200],"c":"muted","w":1.2},{"t":"line","p":[275,150,257.5,200],"c":"muted","w":1.2},{"t":"line","p":[275,150,292.5,200],"c":"muted","w":1.2},{"t":"line","p":[47.5,200,38.8,250],"c":"force","w":2},{"t":"line","p":[47.5,200,56.2,250],"c":"force","w":2},{"t":"line","p":[82.5,200,73.8,250],"c":"force","w":2},{"t":"line","p":[82.5,200,91.2,250],"c":"force","w":2},{"t":"line","p":[117.5,200,108.8,250],"c":"force","w":2},{"t":"line","p":[117.5,200,126.2,250],"c":"force","w":2},{"t":"line","p":[152.5,200,143.8,250],"c":"force","w":2},{"t":"line","p":[152.5,200,161.2,250],"c":"force","w":2},{"t":"line","p":[187.5,200,178.8,250],"c":"muted","w":1.2},{"t":"line","p":[187.5,200,196.2,250],"c":"muted","w":1.2},{"t":"line","p":[222.5,200,213.8,250],"c":"muted","w":1.2},{"t":"line","p":[222.5,200,231.2,250],"c":"muted","w":1.2},{"t":"line","p":[257.5,200,248.8,250],"c":"muted","w":1.2},{"t":"line","p":[257.5,200,266.2,250],"c":"muted","w":1.2},{"t":"line","p":[292.5,200,283.8,250],"c":"muted","w":1.2},{"t":"line","p":[292.5,200,301.2,250],"c":"muted","w":1.2},{"t":"circle","p":[170,50,6],"c":"force2"},{"t":"circle","p":[100,100,6],"c":"force"},{"t":"circle","p":[240,100,6],"c":"force2"},{"t":"circle","p":[65,150,6],"c":"force"},{"t":"circle","p":[135,150,6],"c":"force"},{"t":"circle","p":[205,150,6],"c":"force2"},{"t":"circle","p":[275,150,6],"c":"force2"},{"t":"circle","p":[47.5,200,6],"c":"force"},{"t":"circle","p":[82.5,200,6],"c":"force"},{"t":"circle","p":[117.5,200,6],"c":"force"},{"t":"circle","p":[152.5,200,6],"c":"force"},{"t":"circle","p":[187.5,200,6],"c":"force2"},{"t":"circle","p":[222.5,200,6],"c":"force2"},{"t":"circle","p":[257.5,200,6],"c":"force2"},{"t":"circle","p":[292.5,200,6],"c":"force2"},{"t":"circle","p":[38.8,250,6],"c":"force"},{"t":"circle","p":[56.2,250,6],"c":"force"},{"t":"circle","p":[73.8,250,6],"c":"force"},{"t":"circle","p":[91.2,250,6],"c":"force"},{"t":"circle","p":[108.8,250,6],"c":"force"},{"t":"circle","p":[126.2,250,6],"c":"force"},{"t":"circle","p":[143.8,250,6],"c":"force"},{"t":"circle","p":[161.2,250,6],"c":"force"},{"t":"circle","p":[178.8,250,6],"c":"force2"},{"t":"circle","p":[196.2,250,6],"c":"force2"},{"t":"circle","p":[213.8,250,6],"c":"force2"},{"t":"circle","p":[231.2,250,6],"c":"force2"},{"t":"circle","p":[248.8,250,6],"c":"force2"},{"t":"circle","p":[266.2,250,6],"c":"force2"},{"t":"circle","p":[283.8,250,6],"c":"force2"},{"t":"circle","p":[301.2,250,6],"c":"force2"},{"t":"text","p":[550,22],"s":"late mutation","c":"ax","size":12},{"t":"line","p":[550,50,480,100],"c":"muted","w":1.2},{"t":"line","p":[550,50,620,100],"c":"muted","w":1.2},{"t":"line","p":[480,100,445,150],"c":"muted","w":1.2},{"t":"line","p":[480,100,515,150],"c":"muted","w":1.2},{"t":"line","p":[620,100,585,150],"c":"muted","w":1.2},{"t":"line","p":[620,100,655,150],"c":"muted","w":1.2},{"t":"line","p":[445,150,427.5,200],"c":"muted","w":1.2},{"t":"line","p":[445,150,462.5,200],"c":"muted","w":1.2},{"t":"line","p":[515,150,497.5,200],"c":"muted","w":1.2},{"t":"line","p":[515,150,532.5,200],"c":"muted","w":1.2},{"t":"line","p":[585,150,567.5,200],"c":"muted","w":1.2},{"t":"line","p":[585,150,602.5,200],"c":"muted","w":1.2},{"t":"line","p":[655,150,637.5,200],"c":"muted","w":1.2},{"t":"line","p":[655,150,672.5,200],"c":"muted","w":1.2},{"t":"line","p":[427.5,200,418.8,250],"c":"force","w":2},{"t":"line","p":[427.5,200,436.2,250],"c":"muted","w":1.2},{"t":"line","p":[462.5,200,453.8,250],"c":"muted","w":1.2},{"t":"line","p":[462.5,200,471.2,250],"c":"muted","w":1.2},{"t":"line","p":[497.5,200,488.8,250],"c":"muted","w":1.2},{"t":"line","p":[497.5,200,506.2,250],"c":"muted","w":1.2},{"t":"line","p":[532.5,200,523.8,250],"c":"muted","w":1.2},{"t":"line","p":[532.5,200,541.2,250],"c":"muted","w":1.2},{"t":"line","p":[567.5,200,558.8,250],"c":"muted","w":1.2},{"t":"line","p":[567.5,200,576.2,250],"c":"muted","w":1.2},{"t":"line","p":[602.5,200,593.8,250],"c":"muted","w":1.2},{"t":"line","p":[602.5,200,611.2,250],"c":"muted","w":1.2},{"t":"line","p":[637.5,200,628.8,250],"c":"muted","w":1.2},{"t":"line","p":[637.5,200,646.2,250],"c":"muted","w":1.2},{"t":"line","p":[672.5,200,663.8,250],"c":"muted","w":1.2},{"t":"line","p":[672.5,200,681.2,250],"c":"muted","w":1.2},{"t":"circle","p":[550,50,6],"c":"force2"},{"t":"circle","p":[480,100,6],"c":"force2"},{"t":"circle","p":[620,100,6],"c":"force2"},{"t":"circle","p":[445,150,6],"c":"force2"},{"t":"circle","p":[515,150,6],"c":"force2"},{"t":"circle","p":[585,150,6],"c":"force2"},{"t":"circle","p":[655,150,6],"c":"force2"},{"t":"circle","p":[427.5,200,6],"c":"force2"},{"t":"circle","p":[462.5,200,6],"c":"force2"},{"t":"circle","p":[497.5,200,6],"c":"force2"},{"t":"circle","p":[532.5,200,6],"c":"force2"},{"t":"circle","p":[567.5,200,6],"c":"force2"},{"t":"circle","p":[602.5,200,6],"c":"force2"},{"t":"circle","p":[637.5,200,6],"c":"force2"},{"t":"circle","p":[672.5,200,6],"c":"force2"},{"t":"circle","p":[418.8,250,6],"c":"force"},{"t":"circle","p":[436.2,250,6],"c":"force2"},{"t":"circle","p":[453.8,250,6],"c":"force2"},{"t":"circle","p":[471.2,250,6],"c":"force2"},{"t":"circle","p":[488.8,250,6],"c":"force2"},{"t":"circle","p":[506.2,250,6],"c":"force2"},{"t":"circle","p":[523.8,250,6],"c":"force2"},{"t":"circle","p":[541.2,250,6],"c":"force2"},{"t":"circle","p":[558.8,250,6],"c":"force2"},{"t":"circle","p":[576.2,250,6],"c":"force2"},{"t":"circle","p":[593.8,250,6],"c":"force2"},{"t":"circle","p":[611.2,250,6],"c":"force2"},{"t":"circle","p":[628.8,250,6],"c":"force2"},{"t":"circle","p":[646.2,250,6],"c":"force2"},{"t":"circle","p":[663.8,250,6],"c":"force2"},{"t":"circle","p":[681.2,250,6],"c":"force2"},{"t":"text","p":[170,282],"s":"8 resistant out of 16","c":"force","size":12},{"t":"text","p":[550,282],"s":"1 resistant out of 16","c":"force","size":12}]}
---
The idea of the experiment of Luria and Delbrück. If a mutation appears early in the growth of a culture, all the descendants of the mutated cell are resistant; if it appears late, the resistant cells are few. Random mutations therefore produce cultures with very different numbers of resistant cells, some with an exceptionally high number.
:::

Luria and Delbrück observed precisely this great variability, with some cultures very rich in resistant cells: mutations happen independently of their usefulness, and selection does no more than make the useful ones prevail. The result, together with their studies on bacteriophages, earned them the Nobel Prize in 1969, shared with Alfred Hershey.

Most of the mutations that are not harmful are neutral, and spread or disappear by chance, as Motoo Kimura showed in the 1960s; we shall see this in the chapter [Genetic drift](unit:biology-14). A small part is advantageous. Since 1988 the group of Richard Lenski has been growing twelve populations of *E. coli* in the same conditions, transferring them every day to a fresh medium, and keeps frozen samples of them; the populations have passed seventy-five thousand generations. In all of them the growth rate has increased, and in one population, after about thirty-one thousand generations, the ability to use the citrate of the medium in the presence of oxygen appeared, a novelty that required a series of successive mutations. The resistance of pathogenic bacteria to antibiotics is the less welcome version of the same process.

## An experiment: the copied message {#esperienza}

The model of errors can be tested with a written message and two dice, simulating the repeated copying of a genome.

::: metodo Copies of copies
**Materials.** A sheet of squared paper, two dice, a pencil. Write in one row a sequence of $60$ letters chosen from A, C, G and T, the original “genome”.

**Procedure.** Copy the sequence into the next row one letter at a time. For every letter throw the two dice: if two sixes come up, the copy of that letter is wrong, and the letter is replaced with another of the three, chosen by throwing a die. The error probability per letter is therefore $\mu=1/36$. Repeat the copying for ten generations, copying the last row every time, and count after every generation the number of letters different from the original.

**Analysis.** Calculate the expected average number of errors per copy, $n\mu=60/36\simeq1.7$, and the probability that a copy is perfect, $\mathrm e^{-1.7}\simeq0.19$. Compare with the results of the whole class. Discuss why, after many generations, the number of differences from the original grows more slowly than the number of errors made, and what would be needed to preserve the message, remembering that in this game there is no selection.
:::

After ten generations about seventeen errors have been made on average, while the differences from the original are slightly fewer, because some errors fall on a letter that has already changed and sometimes bring it back to the original value. Without selection the message degrades slowly and irreversibly: it is the error catastrophe in miniature. A selection rule, for example keeping at every generation the best of several copies, allows it to be maintained, provided that the number of errors per copy stays small.

## Common mistakes {#errori}

::: errore Thinking that all mutations are harmful
Many mutations are neutral, such as synonymous substitutions, and some are advantageous. Without mutations there would be no variability on which selection could act.
:::

::: errore Believing that mutations appear when they are needed
The experiment of Luria and Delbrück shows that mutations appear at random, before the selective pressure appears; selection makes the useful ones prevail.
:::

::: errore Adding the probabilities of error instead of multiplying those of success
The probability of at least one error in $n$ sites is $1-(1-\mu)^n$. The sum $n\mu$ is the average number of errors and coincides with the probability only when it is much smaller than $1$.
:::

::: errore Thinking that the error threshold depends strongly on the selective advantage
The maximum length is $\ln\sigma/\mu$: a hundred times greater advantage raises the limit by a few times. It is the accuracy $\mu$ that fixes the order of magnitude.
:::

::: errore Confusing the rate per replication with the rate per generation
In a bacterium a generation is one replication; in humans a generation includes tens or hundreds of divisions in the germ line, and the rate per generation is much higher than that per division.
:::

## Summary {#sintesi}

::: sintesi In short
- Mutations are heritable changes in the sequence: substitutions, synonymous, missense or nonsense, insertions and deletions that can shift the reading frame, and large-scale rearrangements.
- The causes are replication errors, spontaneous chemical damage, such as the loss of purines and the deamination of cytosine, ultraviolet light and ionising radiation.
- Selection of the nucleotide, proofreading and mismatch repair bring the error frequency from $10^{-4}$–$10^{-5}$ to $10^{-9}$–$10^{-10}$ per nucleotide; other systems repair damaged bases, dimers and breaks.
- Mutation rates go from $10^{-4}$ per nucleotide in RNA viruses to about $10^{-10}$ in bacteria; in DNA microorganisms the number of mutations per genome per replication is almost constant, about $0.003$.
- The probability of at least one error in a copy of $n$ sites is $1-(1-\mu)^n\simeq1-\mathrm e^{-n\mu}$; the average number of errors is $n\mu$.
- A sequence with advantage $\sigma$ is preserved only if $\mu L<\ln\sigma$: this is Eigen’s error threshold, beyond which the error catastrophe takes place. Viroids and RNA viruses live close to the threshold, and lethal mutagenesis exploits it as a therapy.
- Eigen’s paradox, no long genome without an accurate polymerase and vice versa, is eased by short cooperating replicators, compartments, neutral sites and conditions that improve copying.
- Mutations appear at random with respect to their usefulness, as Luria and Delbrück showed, and supply the variability on which selection acts.
:::

## Glossary {#glossario}

- **Error catastrophe**: loss of the genetic information of a population when the number of errors per copy exceeds the threshold.
- **Deletion**: loss of one or more bases from a sequence.
- **Insertion**: addition of one or more bases to a sequence.
- **Lethal mutagenesis**: antiviral strategy that increases the mutation rate of a virus up to the error catastrophe.
- **Missense mutation**: substitution that changes an amino acid of the protein.
- **Nonsense mutation**: substitution that turns a codon of an amino acid into a stop codon.
- **Synonymous mutation**: substitution that changes a codon without changing the amino acid.
- **Quasispecies**: population of replicators formed of a master sequence and a cloud of variants, in equilibrium between mutation and selection.
- **Error threshold**: maximum length of a sequence that a population can preserve with a given error probability per site.
- **Mutation rate**: number of mutations per nucleotide per replication or per generation.
- **Transition**: substitution of a purine with another purine or of a pyrimidine with another pyrimidine.
- **Transposon**: DNA sequence able to move from one point of the genome to another.
- **Transversion**: substitution of a purine with a pyrimidine or vice versa.

## Exercises {#esercizi}

::: esercizio Three mutations of a codon [base]
The codon GAG of the mRNA indicates glutamic acid. Classify the mutations that turn it into GAA, into GUG and into UAG.
>>> soluzione
GAA still indicates glutamic acid: the mutation is synonymous. GUG indicates valine: it is a missense mutation, the same as that of sickle-cell anaemia. UAG is a stop codon: it is a nonsense mutation, which truncates the protein.
:::

::: esercizio Transitions and transversions [base]
Classify the substitutions A→G, C→A, T→C and G→T.
>>> soluzione
A and G are purines, T and C pyrimidines. A→G and T→C are transitions; C→A and G→T are transversions.
:::

::: esercizio At least one error [base]
With error probability $10^{-4}$ per site, calculate the probability that a copy of $1000$ sites and one of $10{,}000$ sites contain at least one error.
>>> soluzione
With $1000$ sites

$$\begin{aligned}P&=1-0.9999^{1000}\\&\simeq1-\mathrm e^{-0.1}\simeq0.095;\end{aligned}$$

with $10{,}000$ sites $P\simeq1-\mathrm e^{-1}\simeq0.63$.
:::

::: esercizio One error per copy [base]
With error probability $10^{-3}$ per site, how long is a genome that receives on average one error per copy? What fraction of the copies is perfect?
>>> soluzione
The average number of errors is $n\mu=1$ for $n=1000$ sites. The fraction of perfect copies is about $\mathrm e^{-1}\simeq0.37$.
:::

::: esercizio The mutations of a child [base]
With a rate of $1.2\times10^{-8}$ mutations per nucleotide per generation and two sets of $3.1\times10^9$ base pairs, how many new mutations does a child carry on average?
>>> soluzione
On average

$$1.2\times10^{-8}\cdot2\cdot3.1\times10^9\simeq74,$$

about seventy new mutations, almost all in regions of the genome where they have no visible effects.
:::

::: esercizio Drake’s rule [base]
The genome of *E. coli* has $4.6\times10^6$ base pairs and a rate of $2.2\times10^{-10}$ per nucleotide. How many mutations appear per genome at every replication? What rate per nucleotide would give $0.003$ mutations per genome to a bacteriophage of $1.7\times10^5$ base pairs?
>>> soluzione
For *E. coli* $4.6\times10^6\cdot2.2\times10^{-10}\simeq0.001$ mutations per genome. For the bacteriophage $0.003/1.7\times10^5\simeq1.8\times10^{-8}$ per nucleotide would be needed, a rate almost a hundred times higher.
:::

::: esercizio Zero, one, two errors [medio]
With $\mu=10^{-4}$ and $n=5000$, use the Poisson distribution to calculate the probability that a copy has zero errors, just one, two or more.
>>> soluzione
The mean is $n\mu=0.5$. Zero errors: $\mathrm e^{-0.5}\simeq0.607$; one error: $0.5\,\mathrm e^{-0.5}\simeq0.303$; two or more: $1-0.607-0.303\simeq0.090$.
:::

::: esercizio Maximum lengths [medio]
With a selective advantage $\sigma=10$, calculate the maximum length of a genome copied with $\mu=10^{-2}$, as by a primitive polymerase ribozyme, and with $\mu=10^{-4}$, as by a viral polymerase without proofreading.
>>> soluzione
The threshold is $L<\ln10/\mu$: about $230$ nucleotides with $\mu=10^{-2}$ and about $23{,}000$ with $\mu=10^{-4}$. The second value is close to the length of the largest genomes among the RNA viruses without proofreading, which reach about twenty thousand nucleotides.
:::

::: esercizio The viroid at the limit [medio]
A viroid of $399$ nucleotides is copied with one error every $400$ nucleotides. What is the fraction of perfect copies? What minimum selective advantage is needed for the master sequence to be preserved?
>>> soluzione
The fraction of perfect copies is

$$Q\simeq\mathrm e^{-399/400}\simeq0.37.$$

The master sequence is preserved if $\sigma Q>1$, that is, if $\sigma>1/0.37\simeq2.7$: every correct copy must produce almost three times more descendants than a defective variant.
:::

::: esercizio A quasispecies [medio]
In a quasispecies with $\sigma=10$ the average number of errors per copy is $\mu L=1$. What fraction of the population is formed of the master sequence? And if $\mu L=2$?
>>> soluzione
With $\mu L=1$, $Q=\mathrm e^{-1}\simeq0.368$ and

$$x=\frac{10\cdot0.368-1}{9}\simeq0.30.$$

With $\mu L=2$, $Q=\mathrm e^{-2}\simeq0.135$ and $x=(1.35-1)/9\simeq0.04$: the population is by now close to the threshold, $\mu L=\ln10\simeq2.3$.
:::

::: esercizio Radiation on Mars [medio]
On the surface of Mars the absorbed dose is about $0.21\un{mGy}$ a day. In how many years does a dormant organism accumulate $5000\un{Gy}$, a dose that *Deinococcus radiodurans* survives?
>>> soluzione
In a year the dose is $0.21\times10^{-3}\cdot365.25\simeq0.077\un{Gy}$. For $5000\un{Gy}$ we need

$$\frac{5000}{0.077}\simeq6.5\times10^4$$

years: a short time compared with the hundreds of millions of years that have passed since Mars became arid, for an organism that stays at the surface without repairing its DNA.
:::

::: esercizio How accurate? [medio]
An organism with a genome of a million nucleotides must receive on average at most $0.1$ mutations per copy. What error rate per nucleotide is needed? By how much must a polymerase that is wrong once every $10^4$ nucleotides improve?
>>> soluzione
We need $\mu\le0.1/10^6=10^{-7}$. Compared with $10^{-4}$ the accuracy must improve by a thousand times, the combined result of proofreading and mismatch repair.
:::

::: esercizio Neutral sites [avanzato]
In a ribozyme of $200$ nucleotides $40\%$ of the sites tolerate any base without losing the function. With $\sigma=10$ and $\mu=10^{-2}$, is the ribozyme below or above the threshold? And if all the sites were essential?
>>> soluzione
Only the errors in the essential sites count, $60\%$: the maximum length becomes

$$L<\frac{\ln10}{0.6\cdot10^{-2}}\simeq384,$$

and the ribozyme of $200$ nucleotides is below the threshold. With all the sites essential the limit would be about $230$, and the ribozyme would be close to the threshold, with $\mu L=2$ against $\ln10\simeq2.3$.
:::

::: esercizio The weight of the advantage [avanzato]
By how much does the maximum length of a genome increase if the selective advantage goes from $\sigma=10$ to $\sigma=1000$, for the same $\mu$? And if instead $\mu$ is reduced ten times?
>>> soluzione
The maximum length is proportional to $\ln\sigma$: it goes from $\ln10$ to $\ln1000=3\ln10$, that is, it triples. If $\mu$ is reduced ten times the maximum length is multiplied by ten. Accuracy counts much more than the advantage.
:::

::: esercizio Lucky cultures [avanzato]
A culture grows from one cell to $2^{20}\simeq10^6$ cells in twenty generations. The probability of mutation to resistance is $10^{-7}$ per division. How many mutation events are expected on average in a culture? How many resistant cells does a mutation at the fifth generation produce, and one at the nineteenth?
>>> soluzione
The divisions are about $10^6$, and the expected events $10^6\cdot10^{-7}=0.1$: about one culture in ten contains one, because $1-\mathrm e^{-0.1}\simeq0.095$. A cell mutated at the fifth generation divides another fifteen times and produces $2^{15}=32{,}768$ resistant cells; one mutated at the nineteenth produces $2$. This enormous variability is the signature of random mutations observed by Luria and Delbrück.
:::

::: esercizio Pushing a virus beyond the threshold [avanzato]
An RNA virus of $10^4$ nucleotides has $\mu=10^{-4}$, and a coronavirus of $3\times10^4$ nucleotides, thanks to proofreading, $\mu=10^{-6}$. With $\sigma=10$, by what factor must the mutation rate increase to take each to the threshold?
>>> soluzione
The threshold is $\mu L=\ln10\simeq2.3$. For the first virus $\mu L=1$, and an increase of about $2.3$ times is enough. For the coronavirus $\mu L=0.03$, and an increase is needed of about

$$\frac{2.3}{0.03}\simeq77$$

times. Proofreading protects coronaviruses, and a mutagenic drug must escape it or saturate it.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §1.3 (copying errors and evolution) and §8.9 (propagation of information in the RNA world), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §12.1 (proofreading), §14.1 (rate and nature of mutations), §14.2 (point mutations), §14.3 (chromosomal mutations), §14.4 (DNA damage and repair) and §21.1 (genetic variability). Data and experiments come from the following primary sources.

1. M. Eigen, *Die Naturwissenschaften* 58, 465 (1971); M. Eigen, P. Schuster, *Die Naturwissenschaften* 64, 541 (1977): error threshold, quasispecies, hypercycle.
2. T. Lindahl, *Nature* 362, 709 (1993): chemical instability of DNA.
3. T. A. Kunkel, *Journal of Biological Chemistry* 279, 16895 (2004): accuracy of replication.
4. V. M. Ingram, *Nature* 180, 326 (1957): the substitution in sickle-cell haemoglobin.
5. D. M. Hassler and co-workers, *Science* 343, 1244797 (2014): radiation at the surface of Mars.
6. K. Zahradka and co-workers, *Nature* 443, 569 (2006): repair of the genome of *Deinococcus radiodurans*.
7. J. W. Drake, *PNAS* 88, 7160 (1991); J. W. Drake, B. Charlesworth, D. Charlesworth, J. F. Crow, *Genetics* 148, 1667 (1998): mutation rates and Drake’s rule.
8. R. Sanjuán and co-workers, *Journal of Virology* 84, 9733 (2010): mutation rates of viruses.
9. H. Lee, E. Popodi, H. Tang, P. L. Foster, *PNAS* 109, E2774 (2012); A. Kong and co-workers, *Nature* 488, 471 (2012): mutation rates of *E. coli* and of humans.
10. S. Gago and co-workers, *Science* 323, 1308 (2009): mutation frequency of a viroid.
11. L. D. Eckerle and co-workers, *PLoS Pathogens* 6, e1000896 (2010): the proofreading of coronaviruses.
12. S. Crotty, C. E. Cameron, R. Andino, *PNAS* 98, 6895 (2001); F. Kabinger and co-workers, *Nature Structural & Molecular Biology* 28, 740 (2021): lethal mutagenesis with ribavirin and molnupiravir.
13. E. Szathmáry, L. Demeter, *Journal of Theoretical Biology* 128, 463 (1987): the stochastic corrector.
14. N. Papastavrou, D. P. Horning, G. F. Joyce, *PNAS* 121, e2321592121 (2024): the error threshold in an RNA system.
15. S. E. Luria, M. Delbrück, *Genetics* 28, 491 (1943): random mutations.
16. M. Kimura, *Nature* 217, 624 (1968): the neutral theory.
17. R. E. Lenski and co-workers, *American Naturalist* 138, 1315 (1991); Z. D. Blount, C. Z. Borland, R. E. Lenski, *PNAS* 105, 7899 (2008): long-term evolution of *E. coli*.
