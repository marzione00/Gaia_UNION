---
unit: biology-11
titolo: DNA, genetic code and expression
sottotitolo: Structure and replication of DNA, transcription, translation, the genetic code and its origin
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §1.3, 9.2; J. R. Morris et al., Biology: How Life Works, 2nd ed., §3.1–3.4, 4.1, 4.2, 12.1, 19.2, 19.3
---

## Before you start {#apertura}

A cell of *Escherichia coli*, the intestinal bacterium most studied by biologists, is about two micrometres long. Folded inside it is a molecule of DNA more than a millimetre and a half long, with four and a half million base pairs. In about forty minutes the cell copies this molecule making on average less than one error, reads thousands of genes, produces the proteins it needs in the right amounts and, when the environment changes, switches some of them on or off within a few minutes.

All the organisms on Earth carry out the same operations with the same tools. They store information in DNA, transcribe it into RNA and translate it into proteins with a ribosome, using the same **genetic code**, the table that associates an amino acid with every triplet of bases. This chemical unity is the strongest evidence that all life on Earth descends from a common ancestor. It is also the reason why astrobiologists consider the genetic code a signature: an organism born independently, on Mars or in an ocean under the ice, would almost certainly use a different code, and perhaps different molecules.

The chapter describes the structure of DNA and its replication, transcription and translation, and the genetic code with its exceptions. It introduces a simple model for the number of messenger RNA molecules in a cell, which depends on the balance between production and degradation and explains how fast a cell responds to a signal. Finally it discusses the hypotheses on the origin of the code and its meaning for the search for life elsewhere.

::: obiettivi
- describe the double-helix structure of DNA and the rules of base pairing;
- explain semiconservative replication, the role of polymerases and the accuracy of copying;
- describe transcription, the maturation of RNA and translation;
- use the table of the genetic code and explain why codons are triplets;
- use the model $m(t)=(\alpha/\delta)(1-\mathrm e^{-\delta t})$ for the level of a messenger RNA and its response time;
- describe the regulation of a bacterial gene with the example of the lactose operon;
- discuss the variants of the code and the hypotheses on its origin, and their astrobiological meaning.
:::

The chapter takes up the RNA and the ribozymes of the chapter [The RNA world](unit:biology-10) and uses the exponential function of the chapter [Exponentials and logarithms](unit:math-c06). The first-order kinetics is that of the chapter [Reaction rate](unit:chemistry-17).

## The double helix {#elica}

DNA is a polymer of nucleotides formed of the sugar deoxyribose, a phosphate group and one of four bases: adenine (A), thymine (T), guanine (G) and cytosine (C). In 1950 Erwin Chargaff noticed that in the DNA of any organism the amount of adenine is equal to that of thymine, and that of guanine to that of cytosine, while the ratio between the two pairs changes from one species to another. In 1953 James Watson and Francis Crick, in Cambridge, used these rules and the X-ray diffraction images obtained by Rosalind Franklin and Raymond Gosling, at King’s College London, to propose the **double helix** structure.

In the model two chains wind around a common axis, with the bases inside and the backbones of sugar and phosphate outside. The chains are **antiparallel**: one runs from the $5'$ end to the $3'$ end, the other in the opposite direction. Every base of one chain is joined by hydrogen bonds to a base of the other, adenine always to thymine, with two bonds, and guanine always to cytosine, with three: Chargaff’s rules become a geometrical consequence, because only these pairs have the same width and fit into a regular helix. In the most common form, the B form, the helix has a diameter of about $2\un{nm}$, the base pairs are $0.34\un{nm}$ apart and every complete turn contains about ten of them (figure 1). The winding leaves on the surface two grooves of different width, the major groove and the minor groove, through which proteins read the sequence without opening the helix.

::: figura elica
{"w":700,"h":230,"items":[{"t":"line","p":[74,144.2,74,150.9],"c":"force2","w":1.6},{"t":"line","p":[102,167.2,102,122.8],"c":"force2","w":1.6},{"t":"line","p":[130,176,130,97.5],"c":"force","w":2.2},{"t":"line","p":[158,167.2,158,84.6],"c":"force","w":2.2},{"t":"line","p":[186,144.2,186,89],"c":"force","w":2.2},{"t":"line","p":[214,115.8,214,109.1],"c":"force","w":2.2},{"t":"line","p":[242,92.8,242,137.2],"c":"force2","w":1.6},{"t":"line","p":[270,84,270,162.5],"c":"force2","w":1.6},{"t":"line","p":[298,92.8,298,175.4],"c":"force","w":2.2},{"t":"line","p":[326,115.8,326,171],"c":"force","w":2.2},{"t":"line","p":[354,144.2,354,150.9],"c":"force2","w":1.6},{"t":"line","p":[382,167.2,382,122.8],"c":"force2","w":1.6},{"t":"line","p":[410,176,410,97.5],"c":"force","w":2.2},{"t":"line","p":[438,167.2,438,84.6],"c":"force","w":2.2},{"t":"line","p":[466,144.2,466,89],"c":"force","w":2.2},{"t":"line","p":[494,115.8,494,109.1],"c":"force","w":2.2},{"t":"line","p":[522,92.8,522,137.2],"c":"force2","w":1.6},{"t":"line","p":[550,84,550,162.5],"c":"force2","w":1.6},{"t":"line","p":[578,92.8,578,175.4],"c":"force2","w":1.6},{"t":"line","p":[606,115.8,606,171],"c":"force2","w":1.6},{"t":"poly","pts":[[60,130],[64,134.1],[68,138.2],[72,142.2],[76,146.2],[80,150],[84,153.6],[88,157],[92,160.3],[96,163.2],[100,166],[104,168.4],[108,170.5],[112,172.3],[116,173.7],[120,174.8],[124,175.6],[128,176],[132,176],[136,175.6],[140,174.8],[144,173.7],[148,172.3],[152,170.5],[156,168.4],[160,166],[164,163.2],[168,160.3],[172,157],[176,153.6],[180,150],[184,146.2],[188,142.2],[192,138.2],[196,134.1],[200,130],[204,125.9],[208,121.8],[212,117.8],[216,113.8],[220,110],[224,106.4],[228,103],[232,99.7],[236,96.8],[240,94],[244,91.6],[248,89.5],[252,87.7],[256,86.3],[260,85.2],[264,84.4],[268,84],[272,84],[276,84.4],[280,85.2],[284,86.3],[288,87.7],[292,89.5],[296,91.6],[300,94],[304,96.8],[308,99.7],[312,103],[316,106.4],[320,110],[324,113.8],[328,117.8],[332,121.8],[336,125.9],[340,130],[344,134.1],[348,138.2],[352,142.2],[356,146.2],[360,150],[364,153.6],[368,157],[372,160.3],[376,163.2],[380,166],[384,168.4],[388,170.5],[392,172.3],[396,173.7],[400,174.8],[404,175.6],[408,176],[412,176],[416,175.6],[420,174.8],[424,173.7],[428,172.3],[432,170.5],[436,168.4],[440,166],[444,163.2],[448,160.3],[452,157],[456,153.6],[460,150],[464,146.2],[468,142.2],[472,138.2],[476,134.1],[480,130],[484,125.9],[488,121.8],[492,117.8],[496,113.8],[500,110],[504,106.4],[508,103],[512,99.7],[516,96.8],[520,94],[524,91.6],[528,89.5],[532,87.7],[536,86.3],[540,85.2],[544,84.4],[548,84],[552,84],[556,84.4],[560,85.2],[564,86.3],[568,87.7],[572,89.5],[576,91.6],[580,94],[584,96.8],[588,99.7],[592,103],[596,106.4],[600,110],[604,113.8],[608,117.8],[612,121.8],[616,125.9],[620,130]],"c":"force3","w":3},{"t":"poly","pts":[[60,162.5],[64,159.5],[68,156.2],[72,152.7],[76,149],[80,145.2],[84,141.2],[88,137.2],[92,133.1],[96,129],[100,124.8],[104,120.8],[108,116.8],[112,112.9],[116,109.1],[120,105.5],[124,102.1],[128,99],[132,96],[136,93.4],[140,91.1],[144,89],[148,87.3],[152,85.9],[156,84.9],[160,84.3],[164,84],[168,84.1],[172,84.6],[176,85.4],[180,86.6],[184,88.1],[188,90],[192,92.2],[196,94.7],[200,97.5],[204,100.5],[208,103.8],[212,107.3],[216,111],[220,114.8],[224,118.8],[228,122.8],[232,126.9],[236,131],[240,135.2],[244,139.2],[248,143.2],[252,147.1],[256,150.9],[260,154.5],[264,157.9],[268,161],[272,164],[276,166.6],[280,168.9],[284,171],[288,172.7],[292,174.1],[296,175.1],[300,175.7],[304,176],[308,175.9],[312,175.4],[316,174.6],[320,173.4],[324,171.9],[328,170],[332,167.8],[336,165.3],[340,162.5],[344,159.5],[348,156.2],[352,152.7],[356,149],[360,145.2],[364,141.2],[368,137.2],[372,133.1],[376,129],[380,124.8],[384,120.8],[388,116.8],[392,112.9],[396,109.1],[400,105.5],[404,102.1],[408,99],[412,96],[416,93.4],[420,91.1],[424,89],[428,87.3],[432,85.9],[436,84.9],[440,84.3],[444,84],[448,84.1],[452,84.6],[456,85.4],[460,86.6],[464,88.1],[468,90],[472,92.2],[476,94.7],[480,97.5],[484,100.5],[488,103.8],[492,107.3],[496,111],[500,114.8],[504,118.8],[508,122.8],[512,126.9],[516,131],[520,135.2],[524,139.2],[528,143.2],[532,147.1],[536,150.9],[540,154.5],[544,157.9],[548,161],[552,164],[556,166.6],[560,168.9],[564,171],[568,172.7],[572,174.1],[576,175.1],[580,175.7],[584,176],[588,175.9],[592,175.4],[596,174.6],[600,173.4],[604,171.9],[608,170],[612,167.8],[616,165.3],[620,162.5]],"c":"force4","w":3},{"t":"line","p":[60,198,340,198],"c":"muted","w":1},{"t":"line","p":[60,192,60,204],"c":"muted","w":1},{"t":"line","p":[340,192,340,204],"c":"muted","w":1},{"t":"text","p":[200,218],"s":"one turn: about 10 pairs, 3.4 nm","c":"ax","size":11},{"t":"line","p":[638,84,638,176],"c":"muted","w":1},{"t":"line","p":[632,84,644,84],"c":"muted","w":1},{"t":"line","p":[632,176,644,176],"c":"muted","w":1},{"t":"text","p":[650,134],"s":"2 nm","c":"ax","size":11,"a":"start"},{"t":"text","p":[480,218],"s":"0.34 nm between two pairs","c":"ax","size":11},{"t":"line","p":[40,24,70,24],"c":"force","w":2.2},{"t":"text","p":[76,28],"s":"G–C","c":"force","size":11,"a":"start"},{"t":"line","p":[120,24,150,24],"c":"force2","w":1.6},{"t":"text","p":[156,28],"s":"A–T","c":"force2","size":11,"a":"start"},{"t":"text","p":[54,134],"s":"5′","c":"force3","size":11,"a":"end"}]}
---
Diagram of the DNA double helix in the B form. Two backbones of sugar and phosphate wind in opposite directions; the base pairs, A–T and G–C, link them like the steps of a spiral staircase. The measurements are the average ones of the B form.
:::

Watson and Crick closed their article with a sentence that has remained famous: the specific pairing of the bases immediately suggests a possible mechanism for copying the genetic material. If the two chains separate, each contains the information to rebuild the other.

The length of DNA is impressive. The genome of *E. coli* has about $4.64$ million base pairs, and its circular molecule is $4.64\times10^6\cdot0.34\un{nm}\simeq1.6\un{mm}$ long, almost a thousand times the cell. The human genome has about $3.1$ billion base pairs in every set, and a cell has two sets: the DNA of a human cell, stretched out, measures about two metres. In bacteria the DNA is compacted by proteins and by a further winding of the helix on itself; in eukaryotes it is wound around proteins called histones, like thread around spools, and the spools are in turn packed into chromosomes.

## Replication {#replicazione}

In 1958 Matthew Meselson and Franklin Stahl tested the hypothesis of Watson and Crick with a celebrated experiment. They grew bacteria in a medium with heavy nitrogen, $^{15}\mathrm N$, and then transferred them to a medium with normal nitrogen, $^{14}\mathrm N$. Separating the DNA by density with a centrifuge, they found after one generation only DNA of intermediate density, and after two generations half intermediate and half light DNA. This is the result expected if every daughter double helix contains one old chain and one new one: replication is **semiconservative**.

Replication begins at precise points, the origins; *E. coli* has just one. From every origin start two **replication forks**, which move away in opposite directions opening the helix (figure 2). The enzymes that build the new chains, the **DNA polymerases**, add nucleotides only at the $3'$ end of an existing chain and are unable to start one from scratch; for this reason another enzyme, primase, synthesises a short RNA primer from which the polymerase starts. Since the two template chains are antiparallel, one of the new chains, the leading strand, grows continuously in the direction in which the fork advances; the other, the lagging strand, is built in stretches of a few hundred or a few thousand nucleotides, the Okazaki fragments, each with its own primer, which are then joined.

::: figura forcella
{"w":700,"h":225,"items":[{"t":"line","p":[30,120,250,120],"c":"force2","w":3},{"t":"line","p":[30,132,250,132],"c":"force4","w":3},{"t":"text","p":[130,108],"s":"parental DNA","c":"ax","size":11},{"t":"poly","pts":[[250,120],[320,90],[660,90]],"c":"force2","w":3},{"t":"poly","pts":[[250,132],[320,162],[660,162]],"c":"force4","w":3},{"t":"arrow","p":[640,104,330,104],"c":"force3","w":2.4,"head":9},{"t":"text","p":[490,82],"s":"leading strand, continuous","c":"force3","size":11},{"t":"rect","p":[340,146,14,8],"c":"force","r":1},{"t":"arrow","p":[354,150,432,150],"c":"force3","w":2.2,"head":8},{"t":"rect","p":[450,146,14,8],"c":"force","r":1},{"t":"arrow","p":[464,150,542,150],"c":"force3","w":2.2,"head":8},{"t":"rect","p":[560,146,14,8],"c":"force","r":1},{"t":"arrow","p":[574,150,652,150],"c":"force3","w":2.2,"head":8},{"t":"text","p":[490,194],"s":"lagging strand: Okazaki fragments","c":"force3","size":11},{"t":"rect","p":[40,200,14,8],"c":"force","r":1},{"t":"text","p":[60,208],"s":"RNA primer","c":"force","size":11,"a":"start"},{"t":"arrow","p":[300,60,240,60],"c":"ax","w":1.6,"head":8},{"t":"text","p":[310,64],"s":"the fork advances","c":"muted","size":11,"a":"start"},{"t":"text","p":[668,94],"s":"3′","c":"muted","size":10,"a":"start"},{"t":"text","p":[668,166],"s":"5′","c":"muted","size":10,"a":"start"}]}
---
A replication fork. The parental helix opens; on the leading strand the polymerase proceeds without interruptions, on the lagging strand it builds short fragments, each starting from an RNA primer, which are then joined by ligase.
:::

In *E. coli* every fork advances by about a thousand nucleotides per second. With two forks that start from the single origin and meet on the opposite side of the circular chromosome, copying requires about

$$\frac{4.64\times10^6}{2\cdot1000}\un{s}\simeq2300\un{s},$$

a little less than forty minutes. The accuracy is extraordinary and comes from three successive checks. The polymerase inserts the wrong nucleotide about once in every hundred thousand; one of its parts, which works like a proofreader, removes most of the errors just made; and a mismatch repair system checks the new chain after the passage of the fork. Direct measurements, obtained by sequencing the genomes of lines of *E. coli* cultured for thousands of generations, give about $2\times10^{-10}$ mutations per nucleotide per generation: on average one mutation every thousand divisions, for the whole genome.

## Transcription {#trascrizione}

The information of DNA is used through copies of RNA. **Transcription** is the synthesis of an RNA molecule complementary to a stretch of DNA, carried out by an enzyme, **RNA polymerase**. The polymerase recognises on the DNA a starting sequence, the **promoter**, opens the helix locally and uses one of the two chains, the template strand, to build an RNA that grows in the $5'\to3'$ direction, adding nucleotide triphosphates at the $3'$ end. The RNA therefore has the same sequence as the other chain of the DNA, called the coding strand, with uracil in place of thymine. When it meets a stop sequence, the terminator, the polymerase detaches and releases the RNA. In bacteria the polymerase adds some tens of nucleotides per second.

The RNAs produced are of several types. **Messenger RNAs**, or mRNA, carry the instructions for building a protein; ribosomal RNAs form the ribosome; transfer RNAs, or tRNA, carry amino acids; and many other short RNAs regulate the expression of genes. In eukaryotes the primary transcript of an mRNA is modified before leaving the nucleus: it receives a chemical “cap” at the $5'$ end and a tail of adenines at the $3'$ end, and loses its **introns**, stretches that contain no instructions for the protein, in a process of cutting and rejoining called splicing. The stretches that remain, the exons, can be put together in different ways, so that a single gene can produce several proteins.

Splicing is catalysed by a large complex of RNA and proteins, the spliceosome, whose catalytic centre is formed of RNA, like that of the ribosome: another trace, alongside the self-splicing introns of *Tetrahymena*, of the ancient role of RNA as a catalyst.

::: figura dogma
{"w":720,"h":175,"items":[{"t":"rect","p":[40,90,150,50],"c":"body","r":4},{"t":"poly","pts":[[40,90],[190,90],[190,140],[40,140]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[115,119],"s":"DNA","c":"force2","size":14},{"t":"rect","p":[285,90,150,50],"c":"body","r":4},{"t":"poly","pts":[[285,90],[435,90],[435,140],[285,140]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[360,119],"s":"RNA","c":"force3","size":14},{"t":"rect","p":[530,90,150,50],"c":"body","r":4},{"t":"poly","pts":[[530,90],[680,90],[680,140],[530,140]],"close":true,"c":"force","w":1.6},{"t":"text","p":[605,119],"s":"protein","c":"force","size":14},{"t":"arrow","p":[192,108,283,108],"c":"ax","w":2,"head":9},{"t":"text","p":[237,98],"s":"transcription","c":"ax","size":11},{"t":"arrow","p":[437,115,528,115],"c":"ax","w":2,"head":9},{"t":"text","p":[482,105],"s":"translation","c":"ax","size":11},{"t":"arrow","p":[283,128,192,128],"c":"force4","w":1.4,"head":8},{"t":"poly","pts":[[283,128],[192,128]],"c":"force4","w":1.4,"dash":true},{"t":"text","p":[237,150],"s":"reverse transcription","c":"force4","size":10},{"t":"poly","pts":[[85,88],[85,50],[145,50],[145,84]],"c":"ax","w":1.6},{"t":"arrow","p":[145,70,145,88],"c":"ax","w":1.6,"head":8},{"t":"text","p":[115,42],"s":"replication","c":"ax","size":11},{"t":"poly","pts":[[330,88],[330,50],[390,50],[390,84]],"c":"force4","w":1.4,"dash":true},{"t":"arrow","p":[390,70,390,88],"c":"force4","w":1.4,"head":8},{"t":"text","p":[360,42],"s":"copying of RNA","c":"force4","size":10}]}
---
The flow of genetic information. DNA is replicated and transcribed into RNA; messenger RNA is translated into proteins. The dashed arrows show the steps carried out by some viruses: reverse transcription from RNA to DNA and the copying of RNA on an RNA template.
:::

Crick called **central dogma** the principle by which information passes from nucleic acids to proteins and never in the opposite direction (figure 3). The passage from RNA to DNA, **reverse transcription**, was discovered in 1970 in retroviruses and does not contradict the principle, which concerns the impossibility of reconstructing a nucleic acid sequence from a protein.

## The genetic code {#codice}

Proteins are chains of twenty types of amino acids, and the instructions for building them are written with the four bases of mRNA. A code that associated one amino acid with every base would indicate only four of them, one with pairs of bases $4^2=16$; at least triplets are needed, which offer $4^3=64$ combinations. In 1961 Francis Crick, Sydney Brenner and co-workers showed with mutations of the bacteriophage T4 that the code is read in groups of three bases, the **codons**, starting from a fixed point and without interruptions: inserting or removing one base shifts the **reading frame** and alters all the following codons, while three nearby insertions restore it. In the same year Marshall Nirenberg and Heinrich Matthaei put into a cell extract an artificial RNA made of uracils alone and obtained a chain of phenylalanine alone: UUU was the first codon to be deciphered. In a few years, with the work of Nirenberg, of Har Gobind Khorana and of others, the whole table was completed.

| Amino acid | Symbol | Codons |
|---|---|---|
| phenylalanine | Phe | UUU, UUC |
| leucine | Leu | UUA, UUG, CUU, CUC, CUA, CUG |
| isoleucine | Ile | AUU, AUC, AUA |
| methionine, start | Met | AUG |
| valine | Val | GUU, GUC, GUA, GUG |
| serine | Ser | UCU, UCC, UCA, UCG, AGU, AGC |
| proline | Pro | CCU, CCC, CCA, CCG |
| threonine | Thr | ACU, ACC, ACA, ACG |
| alanine | Ala | GCU, GCC, GCA, GCG |
| tyrosine | Tyr | UAU, UAC |
| histidine | His | CAU, CAC |
| glutamine | Gln | CAA, CAG |
| asparagine | Asn | AAU, AAC |
| lysine | Lys | AAA, AAG |
| aspartic acid | Asp | GAU, GAC |
| glutamic acid | Glu | GAA, GAG |
| cysteine | Cys | UGU, UGC |
| tryptophan | Trp | UGG |
| arginine | Arg | CGU, CGC, CGA, CGG, AGA, AGG |
| glycine | Gly | GGU, GGC, GGA, GGG |
| stop | Stop | UAA, UAG, UGA |

Sixty-one codons indicate amino acids and three indicate the end of the protein. The codon AUG has two roles: it indicates methionine and, at the beginning of a gene, the point from which reading starts. The code is **degenerate**, or redundant: almost all amino acids have more than one codon, from one to six (figure 4). The redundancy is orderly. The codons of the same amino acid almost always differ in the third base, and many changes of the third base do not change the amino acid; codons with a pyrimidine, U or C, in second position mostly indicate hydrophobic amino acids. A reading error or a point mutation therefore tends to leave the protein unchanged or to replace an amino acid with a similar one.

::: figura ridondanza
{"w":560,"h":385,"items":[{"t":"text","p":[70,30],"s":"Leu","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,20,420,11],"c":"force2","r":2},{"t":"text","p":[506,30],"s":"6","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,45],"s":"Ser","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,35,420,11],"c":"force2","r":2},{"t":"text","p":[506,45],"s":"6","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,60],"s":"Arg","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,50,420,11],"c":"force2","r":2},{"t":"text","p":[506,60],"s":"6","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,75],"s":"Val","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,65,280,11],"c":"force2","r":2},{"t":"text","p":[366,75],"s":"4","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,90],"s":"Pro","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,80,280,11],"c":"force2","r":2},{"t":"text","p":[366,90],"s":"4","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,105],"s":"Thr","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,95,280,11],"c":"force2","r":2},{"t":"text","p":[366,105],"s":"4","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,120],"s":"Ala","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,110,280,11],"c":"force2","r":2},{"t":"text","p":[366,120],"s":"4","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,135],"s":"Gly","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,125,280,11],"c":"force2","r":2},{"t":"text","p":[366,135],"s":"4","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,150],"s":"Ile","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,140,210,11],"c":"force2","r":2},{"t":"text","p":[296,150],"s":"3","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,165],"s":"Stop","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,155,210,11],"c":"force4","r":2},{"t":"text","p":[296,165],"s":"3","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,180],"s":"Phe","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,170,140,11],"c":"force2","r":2},{"t":"text","p":[226,180],"s":"2","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,195],"s":"Tyr","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,185,140,11],"c":"force2","r":2},{"t":"text","p":[226,195],"s":"2","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,210],"s":"His","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,200,140,11],"c":"force2","r":2},{"t":"text","p":[226,210],"s":"2","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,225],"s":"Gln","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,215,140,11],"c":"force2","r":2},{"t":"text","p":[226,225],"s":"2","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,240],"s":"Asn","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,230,140,11],"c":"force2","r":2},{"t":"text","p":[226,240],"s":"2","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,255],"s":"Lys","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,245,140,11],"c":"force2","r":2},{"t":"text","p":[226,255],"s":"2","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,270],"s":"Asp","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,260,140,11],"c":"force2","r":2},{"t":"text","p":[226,270],"s":"2","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,285],"s":"Glu","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,275,140,11],"c":"force2","r":2},{"t":"text","p":[226,285],"s":"2","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,300],"s":"Cys","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,290,140,11],"c":"force2","r":2},{"t":"text","p":[226,300],"s":"2","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,315],"s":"Met","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,305,70,11],"c":"force2","r":2},{"t":"text","p":[156,315],"s":"1","c":"muted","size":10,"a":"start"},{"t":"text","p":[70,330],"s":"Trp","c":"ax","size":11,"a":"end"},{"t":"rect","p":[80,320,70,11],"c":"force2","r":2},{"t":"text","p":[156,330],"s":"1","c":"muted","size":10,"a":"start"},{"t":"line","p":[80,338,80,343],"c":"ax","w":1},{"t":"text","p":[80,356],"s":"0","c":"muted","size":10},{"t":"line","p":[150,338,150,343],"c":"ax","w":1},{"t":"text","p":[150,356],"s":"1","c":"muted","size":10},{"t":"line","p":[220,338,220,343],"c":"ax","w":1},{"t":"text","p":[220,356],"s":"2","c":"muted","size":10},{"t":"line","p":[290,338,290,343],"c":"ax","w":1},{"t":"text","p":[290,356],"s":"3","c":"muted","size":10},{"t":"line","p":[360,338,360,343],"c":"ax","w":1},{"t":"text","p":[360,356],"s":"4","c":"muted","size":10},{"t":"line","p":[430,338,430,343],"c":"ax","w":1},{"t":"text","p":[430,356],"s":"5","c":"muted","size":10},{"t":"line","p":[500,338,500,343],"c":"ax","w":1},{"t":"text","p":[500,356],"s":"6","c":"muted","size":10},{"t":"line","p":[80,338,530,338],"c":"ax","w":1.2},{"t":"text","p":[530,374],"s":"number of codons","c":"ax","size":11,"a":"end"}]}
---
Number of codons for each amino acid and for the stop signal in the standard genetic code. Leucine, serine and arginine have six codons; methionine and tryptophan just one.
:::

## Translation {#traduzione}

**Translation** turns the sequence of codons of an mRNA into the sequence of amino acids of a protein. It is carried out by ribosomes, with the help of tRNAs. Every tRNA is a molecule of about seventy-five nucleotides folded into an L shape; at one end it carries an amino acid, at the other a triplet of bases, the **anticodon**, which pairs with a codon of the mRNA. The real translation takes place before the tRNA reaches the ribosome: the enzymes called aminoacyl-tRNA synthetases, usually twenty, one per amino acid, each recognise their own tRNAs and attach the right amino acid to them. It is these enzymes that establish, molecule by molecule, the correspondence of the code.

The ribosome binds to the mRNA near the start codon, receives the first tRNA with methionine and then, one codon at a time, the tRNAs whose anticodons pair with the following codons (figure 5). At every step the peptidyl transferase centre, made of RNA, joins the growing chain to the new amino acid, and the ribosome advances by three nucleotides. When it reaches a stop codon, to which no tRNA corresponds, a release protein frees the chain. A bacterial ribosome adds about fifteen to twenty amino acids per second, and gets one amino acid wrong in every thousand to ten thousand. The chain of amino acids then folds into its three-dimensional shape, often with the help of chaperone proteins, and the shape determines its function.

::: figura traduzione
{"w":700,"h":215,"items":[{"t":"rect","p":[40,40,90,30],"c":"body","r":4},{"t":"poly","pts":[[40,40],[130,40],[130,70],[40,70]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[85,59],"s":"AUG","c":"force2","size":13},{"t":"text","p":[85,92],"s":"Met","c":"force3","size":12},{"t":"rect","p":[140,40,90,30],"c":"body","r":4},{"t":"poly","pts":[[140,40],[230,40],[230,70],[140,70]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[185,59],"s":"GCU","c":"force2","size":13},{"t":"text","p":[185,92],"s":"Ala","c":"force3","size":12},{"t":"rect","p":[240,40,90,30],"c":"body","r":4},{"t":"poly","pts":[[240,40],[330,40],[330,70],[240,70]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[285,59],"s":"UUC","c":"force2","size":13},{"t":"text","p":[285,92],"s":"Phe","c":"force3","size":12},{"t":"rect","p":[340,40,90,30],"c":"body","r":4},{"t":"poly","pts":[[340,40],[430,40],[430,70],[340,70]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[385,59],"s":"AAA","c":"force2","size":13},{"t":"text","p":[385,92],"s":"Lys","c":"force3","size":12},{"t":"rect","p":[440,40,90,30],"c":"body","r":4},{"t":"poly","pts":[[440,40],[530,40],[530,70],[440,70]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[485,59],"s":"UGG","c":"force2","size":13},{"t":"text","p":[485,92],"s":"Trp","c":"force3","size":12},{"t":"rect","p":[540,40,90,30],"c":"body","r":4},{"t":"poly","pts":[[540,40],[630,40],[630,70],[540,70]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[585,59],"s":"UAA","c":"force2","size":13},{"t":"text","p":[585,92],"s":"Stop","c":"force4","size":12},{"t":"text","p":[370,128],"s":"the same sequence read from the second base","c":"muted","size":11},{"t":"rect","p":[73,144,90,30],"c":"body","r":4},{"t":"poly","pts":[[73,144],[163,144],[163,174],[73,174]],"close":true,"c":"force","w":1.6},{"t":"text","p":[118,163],"s":"UGG","c":"force","size":13},{"t":"text","p":[118,196],"s":"Trp","c":"force","size":12},{"t":"rect","p":[173,144,90,30],"c":"body","r":4},{"t":"poly","pts":[[173,144],[263,144],[263,174],[173,174]],"close":true,"c":"force","w":1.6},{"t":"text","p":[218,163],"s":"CUU","c":"force","size":13},{"t":"text","p":[218,196],"s":"Leu","c":"force","size":12},{"t":"rect","p":[273,144,90,30],"c":"body","r":4},{"t":"poly","pts":[[273,144],[363,144],[363,174],[273,174]],"close":true,"c":"force","w":1.6},{"t":"text","p":[318,163],"s":"UCA","c":"force","size":13},{"t":"text","p":[318,196],"s":"Ser","c":"force","size":12},{"t":"rect","p":[373,144,90,30],"c":"body","r":4},{"t":"poly","pts":[[373,144],[463,144],[463,174],[373,174]],"close":true,"c":"force","w":1.6},{"t":"text","p":[418,163],"s":"AAU","c":"force","size":13},{"t":"text","p":[418,196],"s":"Asn","c":"force","size":12},{"t":"rect","p":[473,144,90,30],"c":"body","r":4},{"t":"poly","pts":[[473,144],[563,144],[563,174],[473,174]],"close":true,"c":"force","w":1.6},{"t":"text","p":[518,163],"s":"GGU","c":"force","size":13},{"t":"text","p":[518,196],"s":"Gly","c":"force","size":12},{"t":"text","p":[30,60],"s":"5′","c":"muted","size":11,"a":"end"},{"t":"text","p":[645,60],"s":"3′","c":"muted","size":11,"a":"start"}]}
---
Reading an mRNA in triplets. In the correct frame, which begins with the codon AUG, the sequence gives methionine, alanine, phenylalanine, lysine, tryptophan and the stop signal. If the start is shifted by one base the same sequence gives a completely different series of amino acids: the insertion or the loss of a base in a gene alters everything that follows.
:::

A tRNA can recognise more than one codon, because the pairing between the third base of the codon and the first of the anticodon is less rigid than the others: Crick called this tolerance **wobble**. To read the sixty-one sense codons, therefore, fewer than sixty-one types of tRNA are enough.

## How much messenger RNA? {#modello}

A cell does not produce all the proteins it is capable of at the same time and in the same amount: it continually regulates their production. The first level of regulation is the number of mRNA molecules of each gene present in the cell. This number depends on two opposite processes: transcription, which produces new molecules, and degradation, with which enzymes called ribonucleases destroy them.

The simplest model assumes that new molecules are produced at a constant rate $\alpha$, in molecules per minute, and that every molecule present has the same probability of being degraded in every interval of time, that is, that degradation is first-order with constant $\delta$, in $\mathrm{min^{-1}}$. It is the same scheme as the production and decomposition of prebiotic molecules in the chapter [Miller-Urey and prebiotic synthesis](unit:biology-07).

::: legge Production and degradation of mRNA
The average number $m$ of mRNA molecules follows the equation

$$\frac{\mathrm dm}{\mathrm dt}=\alpha-\delta m.$$

If the gene is switched on at the instant $t=0$, with $m(0)=0$,

$$m(t)=\frac{\alpha}{\delta}\left(1-\mathrm e^{-\delta t}\right).$$

The number tends to the steady-state value $m_\infty=\alpha/\delta$, with characteristic time $1/\delta$; the half-life of a molecule is $t_{1/2}=\ln2/\delta$.
:::

The solution can be checked by differentiating: $\mathrm dm/\mathrm dt=\alpha\,\mathrm e^{-\delta t}$, and $\alpha-\delta m=\alpha-\alpha(1-\mathrm e^{-\delta t})$ gives the same result. The steady-state value is also obtained without solving the equation, by setting $\mathrm dm/\mathrm dt=0$: production and degradation balance when $\alpha=\delta m$.

::: esempio A gene switched on
With $\alpha=5$ molecules per minute and $\delta=0.2\un{min^{-1}}$ the steady-state value is $25$ molecules and the half-life of an mRNA is $\ln2/0.2\simeq3.5\un{min}$. Five minutes after switching on the molecules are

$$m(5)=25\,(1-\mathrm e^{-1})\simeq15.8,$$

after ten minutes about $21.6$. $90\%$ of the steady-state value is reached when $\mathrm e^{-\delta t}=0.1$, that is, after $\ln10/\delta\simeq11.5\un{min}$.
:::

The model contains an important observation: the time needed to reach the new level depends only on degradation. Two genes with the same steady-state value, one with $\alpha=5$ and $\delta=0.2$, the other with $\alpha=10$ and $\delta=0.4$, reach the same number of molecules, and the second gets there in half the time (figure 6). An unstable mRNA allows rapid responses, at the price of producing and destroying twice as many molecules. The same holds when the gene is switched off: the molecules present decrease as $m_\infty\mathrm e^{-\delta t}$, and disappear the faster the larger $\delta$ is.

::: figura mrna
{"w":780,"h":285,"items":[{"t":"axes","o":[80,250],"x":[660,"time (min)"],"y":[240,"mRNA molecules"],"sx":28,"sy":8,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"]],"yt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"]]},{"t":"line","p":[80,50,640,50],"c":"muted","w":1.2,"dash":true},{"t":"plot","o":[80,250],"sx":28,"sy":8,"pts":[[0,0],[0.1,0.4950332],[0.2,0.980264],[0.3,1.4558867],[0.4,1.9220913],[0.5,2.3790645],[0.6,2.8269891],[0.7,3.2660441],[0.8,3.6964053],[0.9,4.1182447],[1,4.5317312],[1.1,4.9370301],[1.2,5.3343035],[1.3,5.7237104],[1.4,6.1054065],[1.5,6.4795445],[1.6,6.8462741],[1.7,7.2057419],[1.8,7.5580918],[1.9,7.9034648],[2,8.2419988],[2.1,8.5738295],[2.2,8.8990895],[2.3,9.2179089],[2.4,9.5304152],[2.5,9.8367335],[2.6,10.1369863],[2.7,10.4312937],[2.8,10.7197734],[2.9,11.0025408],[3,11.2797091],[3.1,11.5513891],[3.2,11.8176894],[3.3,12.0787166],[3.4,12.3345752],[3.5,12.5853674],[3.6,12.8311936],[3.7,13.0721521],[3.8,13.3083393],[3.9,13.5398497],[4,13.7667759],[4.1,13.9892086],[4.2,14.2072369],[4.3,14.4209479],[4.4,14.6304272],[4.5,14.8357585],[4.6,15.037024],[4.7,15.2343041],[4.8,15.4276779],[4.9,15.6172225],[5,15.803014],[5.1,15.9851265],[5.2,16.163633],[5.3,16.3386047],[5.4,16.5101119],[5.5,16.6782229],[5.6,16.8430051],[5.7,17.0045245],[5.8,17.1628455],[5.9,17.3180315],[6,17.4701447],[6.1,17.6192458],[6.2,17.7653946],[6.3,17.9086493],[6.4,18.0490675],[6.5,18.1867052],[6.6,18.3216175],[6.7,18.4538583],[6.8,18.5834806],[6.9,18.7105362],[7,18.8350759],[7.1,18.9571496],[7.2,19.076806],[7.3,19.1940931],[7.4,19.3090578],[7.5,19.421746],[7.6,19.5322028],[7.7,19.6404725],[7.8,19.7465982],[7.9,19.8506225],[8,19.9525871],[8.1,20.0525325],[8.2,20.1504989],[8.3,20.2465255],[8.4,20.3406506],[8.5,20.4329119],[8.6,20.5233463],[8.7,20.61199],[8.8,20.6988784],[8.9,20.7840463],[9,20.8675278],[9.1,20.9493562],[9.2,21.0295643],[9.3,21.1081842],[9.4,21.1852474],[9.5,21.2607845],[9.6,21.3348259],[9.7,21.4074013],[9.8,21.4785395],[9.9,21.5482691],[10,21.6166179],[10.1,21.6836134],[10.2,21.7492822],[10.3,21.8136508],[10.4,21.8767447],[10.5,21.9385893],[10.6,21.9992093],[10.7,22.0586289],[10.8,22.116872],[10.9,22.1739617],[11,22.229921],[11.1,22.2847723],[11.2,22.3385374],[11.3,22.3912379],[11.4,22.4428948],[11.5,22.4935289],[11.6,22.5431604],[11.7,22.591809],[11.8,22.6394944],[11.9,22.6862356],[12,22.7320512],[12.1,22.7769596],[12.2,22.8209787],[12.3,22.8641262],[12.4,22.9064194],[12.5,22.947875],[12.6,22.9885098],[12.7,23.02834],[12.8,23.0673815],[12.9,23.1056499],[13,23.1431605],[13.1,23.1799284],[13.2,23.2159683],[13.3,23.2512945],[13.4,23.2859211],[13.5,23.3198622],[13.6,23.3531311],[13.7,23.3857413],[13.8,23.4177058],[13.9,23.4490373],[14,23.4797484],[14.1,23.5098514],[14.2,23.5393584],[14.3,23.568281],[14.4,23.5966309],[14.5,23.6244195],[14.6,23.6516578],[14.7,23.6783568],[14.8,23.7045271],[14.9,23.7301792],[15,23.7553233],[15.1,23.7799695],[15.2,23.8041278],[15.3,23.8278076],[15.4,23.8510186],[15.5,23.8737699],[15.6,23.8960708],[15.7,23.9179301],[15.8,23.9393565],[15.9,23.9603586],[16,23.9809449],[16.1,24.0011235],[16.2,24.0209026],[16.3,24.04029],[16.4,24.0592936],[16.5,24.0779208],[16.6,24.0961792],[16.7,24.1140761],[16.8,24.1316185],[16.9,24.1488136],[17,24.1656683],[17.1,24.1821891],[17.2,24.1983829],[17.3,24.2142559],[17.4,24.2298147],[17.5,24.2450654],[17.6,24.2600141],[17.7,24.2746668],[17.8,24.2890294],[17.9,24.3031075],[18,24.3169069],[18.1,24.3304331],[18.2,24.3436914],[18.3,24.3566872],[18.4,24.3694256],[18.5,24.3819118],[18.6,24.3941508],[18.7,24.4061474],[18.8,24.4179065],[18.9,24.4294327],[19,24.4407307],[19.1,24.451805],[19.2,24.46266],[19.3,24.4733],[19.4,24.4837294],[19.5,24.4939522],[19.6,24.5039726],[19.7,24.5137946],[19.8,24.5234221],[19.9,24.532859],[20,24.542109]],"c":"force2","w":2.6},{"t":"circle","p":[402.4,70,5],"c":"force2"},{"t":"text","p":[648,67.7],"s":"α = 5, δ = 0.2","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":28,"sy":8,"pts":[[0,0],[0.1,0.980264],[0.2,1.9220913],[0.3,2.8269891],[0.4,3.6964053],[0.5,4.5317312],[0.6,5.3343035],[0.7,6.1054065],[0.8,6.8462741],[0.9,7.5580918],[1,8.2419988],[1.1,8.8990895],[1.2,9.5304152],[1.3,10.1369863],[1.4,10.7197734],[1.5,11.2797091],[1.6,11.8176894],[1.7,12.3345752],[1.8,12.8311936],[1.9,13.3083393],[2,13.7667759],[2.1,14.2072369],[2.2,14.6304272],[2.3,15.037024],[2.4,15.4276779],[2.5,15.803014],[2.6,16.163633],[2.7,16.5101119],[2.8,16.8430051],[2.9,17.1628455],[3,17.4701447],[3.1,17.7653946],[3.2,18.0490675],[3.3,18.3216175],[3.4,18.5834806],[3.5,18.8350759],[3.6,19.076806],[3.7,19.3090578],[3.8,19.5322028],[3.9,19.7465982],[4,19.9525871],[4.1,20.1504989],[4.2,20.3406506],[4.3,20.5233463],[4.4,20.6988784],[4.5,20.8675278],[4.6,21.0295643],[4.7,21.1852474],[4.8,21.3348259],[4.9,21.4785395],[5,21.6166179],[5.1,21.7492822],[5.2,21.8767447],[5.3,21.9992093],[5.4,22.116872],[5.5,22.229921],[5.6,22.3385374],[5.7,22.4428948],[5.8,22.5431604],[5.9,22.6394944],[6,22.7320512],[6.1,22.8209787],[6.2,22.9064194],[6.3,22.9885098],[6.4,23.0673815],[6.5,23.1431605],[6.6,23.2159683],[6.7,23.2859211],[6.8,23.3531311],[6.9,23.4177058],[7,23.4797484],[7.1,23.5393584],[7.2,23.5966309],[7.3,23.6516578],[7.4,23.7045271],[7.5,23.7553233],[7.6,23.8041278],[7.7,23.8510186],[7.8,23.8960708],[7.9,23.9393565],[8,23.9809449],[8.1,24.0209026],[8.2,24.0592936],[8.3,24.0961792],[8.4,24.1316185],[8.5,24.1656683],[8.6,24.1983829],[8.7,24.2298147],[8.8,24.2600141],[8.9,24.2890294],[9,24.3169069],[9.1,24.3436914],[9.2,24.3694256],[9.3,24.3941508],[9.4,24.4179065],[9.5,24.4407307],[9.6,24.46266],[9.7,24.4837294],[9.8,24.5039726],[9.9,24.5234221],[10,24.542109],[10.1,24.5600632],[10.2,24.5773134],[10.3,24.5938871],[10.4,24.6098111],[10.5,24.6251106],[10.6,24.6398102],[10.7,24.6539334],[10.8,24.6675029],[10.9,24.6805403],[11,24.6930665],[11.1,24.7051015],[11.2,24.7166647],[11.3,24.7277744],[11.4,24.7384485],[11.5,24.7487041],[11.6,24.7585576],[11.7,24.7680247],[11.8,24.7771205],[11.9,24.7858598],[12,24.7942563],[12.1,24.8023236],[12.2,24.8100746],[12.3,24.8175217],[12.4,24.8246768],[12.5,24.8315513],[12.6,24.8381563],[12.7,24.8445023],[12.8,24.8505994],[12.9,24.8564575],[13,24.8620859],[13.1,24.8674936],[13.2,24.8726892],[13.3,24.8776812],[13.4,24.8824773],[13.5,24.8870855],[13.6,24.8915129],[13.7,24.8957668],[13.8,24.8998538],[13.9,24.9037806],[14,24.9075534],[14.1,24.9111783],[14.2,24.914661],[14.3,24.9180072],[14.4,24.9212222],[14.5,24.9243111],[14.6,24.9272789],[14.7,24.9301304],[14.8,24.93287],[14.9,24.9355022],[15,24.9380312],[15.1,24.940461],[15.2,24.9427956],[15.3,24.9450386],[15.4,24.9471937],[15.5,24.9492642],[15.6,24.9512536],[15.7,24.953165],[15.8,24.9550014],[15.9,24.9567658],[16,24.9584611],[16.1,24.9600898],[16.2,24.9616547],[16.3,24.9631583],[16.4,24.9646029],[16.5,24.9659908],[16.6,24.9673243],[16.7,24.9686056],[16.8,24.9698365],[16.9,24.9710193],[17,24.9721556],[17.1,24.9732474],[17.2,24.9742964],[17.3,24.9753043],[17.4,24.9762726],[17.5,24.977203],[17.6,24.9780968],[17.7,24.9789557],[17.8,24.9797808],[17.9,24.9805736],[18,24.9813354],[18.1,24.9820672],[18.2,24.9827704],[18.3,24.9834459],[18.4,24.984095],[18.5,24.9847187],[18.6,24.9853179],[18.7,24.9858936],[18.8,24.9864467],[18.9,24.9869781],[19,24.9874887],[19.1,24.9879793],[19.2,24.9884506],[19.3,24.9889035],[19.4,24.9893386],[19.5,24.9897566],[19.6,24.9901583],[19.7,24.9905442],[19.8,24.9909149],[19.9,24.9912712],[20,24.9916134]],"c":"force","w":2.6},{"t":"circle","p":[241.2,70,5],"c":"force"},{"t":"text","p":[648,44.1],"s":"α = 10, δ = 0.4","c":"force","size":11,"a":"start"}]}
---
Number of mRNA molecules after a gene is switched on, for two genes with the same steady-state value of $25$ molecules and different degradation constants. The dashed line is the steady-state value; the points show when $90\%$ is reached, after about $11.5$ and $5.8$ minutes.
:::

Measurements confirm this logic. In bacteria most mRNAs have half-lives of a few minutes, between three and eight in *E. coli*, suited to an organism that has to respond quickly to a changing environment. In mammalian cells cultured in the laboratory the median half-life of mRNAs is about nine hours, and that of proteins about two days. The model neglects the fact that the molecules are few and are produced in bursts: in a single cell the number of mRNAs fluctuates greatly around the average value, and genetically identical cells in the same environment can have different amounts of the same protein.

## Switching genes on and off {#regolazione}

In 1961 François Jacob and Jacques Monod, at the Pasteur Institute in Paris, described the first mechanism of regulation of a gene, by studying how *E. coli* uses lactose. Three genes, two of which serve to import lactose and to split it, are close together on the chromosome and are transcribed together, into a single mRNA, from a single promoter: they form an **operon**. Next to the promoter there is a sequence, the operator, to which a protein binds, the **repressor**, which prevents the RNA polymerase from proceeding. When lactose enters the cell, a modified form of it binds to the repressor, changes its shape and detaches it from the DNA: the genes are transcribed and the cell produces the enzymes to use the sugar. When the lactose runs out, the repressor returns to the operator and production stops.

A second control gives precedence to glucose, the preferred sugar: when glucose is scarce, an activator protein binds near the promoter and greatly increases the transcription of the operon. The cell therefore uses lactose only when there is lactose and glucose is missing. In the model of the previous section, the repressor and the activator change the production rate $\alpha$; the rapid degradation of bacterial mRNAs lets the level adjust to the new $\alpha$ in a few minutes. In eukaryotes regulation is more elaborate and involves the structure of chromatin, many transcription factors acting together, the maturation and degradation of RNA and small regulatory RNAs.

## An almost universal code {#varianti}

The genetic code of the table is used by bacteria, archaea, plants, fungi and animals. It is not, however, perfectly universal. In the mitochondria of vertebrates UGA indicates tryptophan instead of stop, AUA indicates methionine, and AGA and AGG are stop codons. In mycoplasmas, bacteria with very small genomes, UGA indicates tryptophan; in some ciliates, such as *Tetrahymena*, UAA and UAG indicate glutamine. In many organisms, including humans, the codon UGA, in a particular context of the mRNA signalled by a hairpin structure, inserts a twenty-first amino acid, selenocysteine, which contains selenium. In some methanogenic archaea, relatives of those that populate the chimneys of Lost City described in the chapter [Hydrothermal vents and early metabolism](unit:biology-09), the codon UAG inserts a twenty-second amino acid, pyrrolysine, in the enzymes that consume methylamines.

The variants are rare, recent and derived: they are found in isolated branches of the tree of life, and almost always concern rarely used codons or small genomes, in which a change affects few genes. They show that the code can change, though with difficulty, because every change simultaneously alters all the proteins in which the codon appears. The substantial identity of the code in all living things is therefore the trace of a common origin: all present-day organisms inherited it from an ancestor that already used it, the last universal common ancestor.

## The origin of the code {#origine-codice}

Why is the code precisely this one? In 1968 Crick proposed that it was a **frozen accident**: a largely random correspondence, fixed at the beginning and then impossible to change without damage. Other hypotheses look instead for a reason in chemistry or in history.

The **stereochemical hypothesis** supposes a direct affinity between some amino acids and the triplets that indicate them. Michael Yarus and co-workers selected in a test tube RNA aptamers that bind amino acids such as arginine, and found in the binding sites the codons or the anticodons of those amino acids more often than chance would explain. The **coevolution hypothesis**, proposed by Tze-Fei Wong in 1975, notes that the amino acids produced by cells from another amino acid often have codons similar to those of their precursor: the code would have expanded together with the synthetic pathways, giving up to the new amino acids part of the codons of the old ones. In agreement with this idea, the simplest amino acids, those produced in Miller’s experiments and found in meteorites, such as glycine, alanine, aspartic acid and valine, have codons that begin with G and are considered among the first to have entered the code.

Finally the code seems optimised against errors. In 1998 Stephen Freeland and Laurence Hurst compared the real code with a million alternative codes generated at random, with the same block structure, measuring how much a point mutation or a reading error changed on average the chemical properties of the amino acid. Only about one random code in a million turned out to be better than the real one. Natural selection may have favoured, in a phase in which the code was still variable, the assignments that reduced the damage of errors. The three hypotheses may all be partly true together, and the textbook by Morris recalls the proposal, already discussed in the chapter [The RNA world](unit:biology-10), that amino acids entered the RNA world as cofactors carried by molecules similar to tRNAs.

## The code as a signature {#firma}

For astrobiology these conclusions have a practical consequence. If one day organisms were found on Mars or in an ocean of Enceladus, their genetic material would say a great deal about their origin. Organisms with DNA, with the same four bases, with proteins of twenty amino acids of the L form and with the code of the Earth would almost certainly be related to life on Earth: the result of contamination carried by probes, or of an exchange of material between planets through meteorites, a subject of the chapter [Panspermia and planetary protection](unit:biology-34). A second independent origin would in all probability use a different code, and perhaps different molecules.

The chemistry of life on Earth is not in fact the only one possible. Laboratories have built genetic polymers with sugars different from ribose and deoxyribose, called collectively XNA, able to store information, to be copied by modified polymerases and to evolve in a test tube; in 2019 a DNA with eight letters was built, with four artificial bases that pair with each other, able to form a regular double helix and to be transcribed into RNA. The code and the building blocks of life on Earth are one solution among many, and the choice of a different solution would be the signature of a different history.

## An experiment: the DNA of strawberries {#esperienza}

DNA can be extracted in the kitchen, and the strawberry is an ideal material: cultivated strawberries are octoploid, that is, they have eight copies of every chromosome, and their cells contain a great deal of it.

::: metodo White threads of DNA
**Materials.** Two or three strawberries, a press-seal plastic bag, $100\un{mL}$ of water, two teaspoons of washing-up liquid, a level teaspoon of table salt, a coffee filter or a piece of gauze, a narrow transparent glass, isopropyl alcohol or high-proof ethyl alcohol kept in the freezer for at least an hour, a wooden toothpick, safety goggles.

**Procedure.** Dissolve the washing-up liquid and the salt in the water: this is the extraction liquid. Remove the leaves from the strawberries, put them in the bag with three tablespoons of liquid, close it and squash with your hands for two minutes, until you obtain a purée without lumps. Filter the purée into the glass until you have about two centimetres of clear liquid. Tilt the glass and slowly pour along the side an equal volume of cold alcohol, so that it forms a layer above the liquid without mixing. Wait a few minutes and observe the boundary between the two layers; collect with the toothpick, turning it, the substance that forms there.

**Analysis.** Describe the appearance of the substance collected. Explain the role of each ingredient: the washing-up liquid dissolves the lipid membranes of the cell and of the nucleus; the salt neutralises the negative charges of the phosphate groups and allows the DNA molecules to aggregate; the alcohol, in which DNA is insoluble, makes it precipitate. A double helix is $2\un{nm}$ wide: estimate how many molecules side by side are needed to form a visible thread of a tenth of a millimetre, and discuss what the substance collected contains besides DNA.

**Safety.** Alcohol is flammable: work away from flames and lit cookers; alcohol is toxic if swallowed. Use the goggles and wash your hands at the end.
:::

The white threads are tangles of millions of DNA molecules, together with RNA, proteins and sugars of the cell wall. A thread a tenth of a millimetre wide corresponds to tens of thousands of double helices side by side, if they were perfectly aligned; in reality the molecules are entangled, and the mass is much larger.

## Common mistakes {#errori}

::: errore Confusing the double helix of DNA with the alpha helix of proteins
The alpha helix is a winding of a single chain of amino acids, held by hydrogen bonds between nearby amino acids. The double helix of DNA is formed of two antiparallel chains of nucleotides, joined by the hydrogen bonds between the paired bases.
:::

::: errore Confusing the promoter with the start codon
The promoter is a sequence of the DNA to which RNA polymerase binds to begin transcription; in many eukaryotic genes it contains a sequence rich in T and A, the TATA box. The start codon, AUG, belongs to the mRNA and indicates where translation begins.
:::

::: errore Believing that the level of an mRNA depends only on production
The steady-state value is $\alpha/\delta$: halving the degradation doubles the level as much as doubling the production. And the response time, $1/\delta$, depends only on degradation.
:::

::: errore Thinking that the genetic code is identical in all living things
The standard code is almost universal, with variants in mitochondria, in mycoplasmas, in some ciliates, and with two additional amino acids, selenocysteine and pyrrolysine, inserted by stop codons in particular contexts.
:::

::: errore Holding that a single protein corresponds to every gene
Alternative splicing allows a eukaryotic gene to produce several different proteins, and many genes produce RNAs that carry out their function without being translated.
:::

## Summary {#sintesi}

::: sintesi In short
- DNA is a double helix of two antiparallel chains, with the bases paired A–T and G–C; in the B form it has a diameter of about $2\un{nm}$ and $0.34\un{nm}$ between successive pairs.
- Replication is semiconservative; DNA polymerases lengthen the chains in the $5'\to3'$ direction starting from RNA primers, and thanks to proofreading and repair they are wrong about once in every $10^{10}$ nucleotides.
- Transcription produces RNA starting from a promoter; in eukaryotes mRNAs are matured and introns removed.
- The genetic code uses $64$ triplets: $61$ indicate amino acids and $3$ indicate stop; it is degenerate and ordered in such a way as to reduce the effect of errors.
- Ribosomes translate mRNA with the help of tRNAs; the correspondence of the code is established by the aminoacyl-tRNA synthetases.
- With constant production $\alpha$ and degradation $\delta$ the number of mRNAs is $m(t)=(\alpha/\delta)(1-\mathrm e^{-\delta t})$: the steady-state level is $\alpha/\delta$ and the response time $1/\delta$.
- Genes are regulated by repressors and activators, as in the lactose operon.
- The code is almost universal, a sign of a common ancestor; its origin perhaps combines chance, chemistry and selection against errors. A life born elsewhere would probably use a different code.
:::

## Glossary {#glossario}

- **Anticodon**: triplet of bases of a tRNA that pairs with a codon of the mRNA.
- **Codon**: triplet of bases of the mRNA that indicates an amino acid or the end of translation.
- **Reading frame**: division of a sequence into consecutive triplets from a starting point.
- **Degradation**: destruction of RNA molecules by enzymes, which limits their duration.
- **Double helix**: structure of DNA formed of two antiparallel chains wound together, joined by the paired bases.
- **Intron**: stretch of a gene transcribed into RNA and then removed before translation.
- **Operon**: group of bacterial genes transcribed together from a single promoter and regulated together.
- **Promoter**: DNA sequence to which RNA polymerase binds to begin transcription.
- **Semiconservative replication**: copying of DNA in which every daughter double helix contains one parental chain and one new one.
- **Repressor**: protein that binds to DNA and prevents the transcription of a gene.
- **Messenger RNA**: RNA that carries the sequence of a protein from the DNA to the ribosome.
- **Translation**: synthesis of a protein according to the sequence of codons of an mRNA.
- **Transcription**: synthesis of an RNA complementary to a stretch of DNA.
- **Wobble**: less rigid pairing between the third base of the codon and the first of the anticodon.

## Exercises {#esercizi}

::: esercizio From the gene to the mRNA [base]
The coding strand of a stretch of gene is $5'$-ATGGCTTTC-$3'$. Write the template strand, in the direction from $5'$ to $3'$, the transcribed mRNA and the corresponding amino acids.
>>> soluzione
The template strand, complementary and antiparallel, is $5'$-GAAAGCCAT-$3'$. The mRNA has the sequence of the coding strand with U in place of T: $5'$-AUGGCUUUC-$3'$. The codons AUG, GCU and UUC give methionine, alanine and phenylalanine.
:::

::: esercizio Chargaff’s rules [base]
In a sample of double-stranded DNA $30\%$ of the bases are adenine. What are the percentages of the other bases?
>>> soluzione
Thymine is equal to adenine, $30\%$. There remain $40\%$ of guanine and cytosine, which are equal to each other: $20\%$ each.
:::

::: esercizio Translating a sequence [base]
Translate the mRNA $5'$-AUGGCUUUCAAAUGGUAA-$3'$ starting from the first nucleotide. What happens if you begin from the second?
>>> soluzione
The codons AUG, GCU, UUC, AAA, UGG and UAA give methionine, alanine, phenylalanine, lysine, tryptophan and stop. Beginning from the second nucleotide the codons are UGG, CUU, UCA, AAU and GGU: tryptophan, leucine, serine, asparagine, glycine, an entirely different protein without a stop in the given sequence.
:::

::: esercizio Why triplets [base]
How many different combinations are obtained with words of one, two and three bases? Why does nature use triplets?
>>> soluzione
With four bases we have $4$, $4^2=16$ and $4^3=64$ combinations. At least twenty meanings are needed for the amino acids and one for the stop: pairs are not enough, triplets are, with an abundance that allows the redundancy of the code.
:::

::: esercizio Two metres of DNA [base]
The human genome has about $3.1\times10^9$ base pairs per set, and a cell has two sets. How long is the DNA of a cell, if the pairs are $0.34\un{nm}$ apart?
>>> soluzione
The length is

$$2\cdot3.1\times10^9\cdot0.34\times10^{-9}\un{m}\simeq2.1\un{m}.$$

In the nucleus, with a diameter of the order of ten micrometres, the DNA has to be compacted hundreds of thousands of times.
:::

::: esercizio The steady-state level [base]
A gene produces $5$ mRNA molecules per minute, and the degradation constant is $0.2\un{min^{-1}}$. Calculate the steady-state number of molecules and the half-life of an mRNA. What happens to the steady-state level if production doubles?
>>> soluzione
The steady-state value is $5/0.2=25$ molecules; the half-life is $\ln2/0.2\simeq3.5\un{min}$. If production doubles the steady-state level doubles, to $50$ molecules, and the time to reach it stays the same.
:::

::: esercizio Forty minutes [medio]
The circular chromosome of *E. coli* has $4.64\times10^6$ base pairs and is copied by two forks that start from a single origin and advance by about a thousand nucleotides per second. How long does replication last?
>>> soluzione
Each fork copies half of the chromosome, $2.32\times10^6$ base pairs, in $2320\un{s}$, that is, about $39\un{min}$.
:::

::: esercizio Mutations in a culture [medio]
With $2.2\times10^{-10}$ mutations per nucleotide per generation, how many mutations appear on average in a genome of *E. coli* at every division? And in a culture of a billion cells, in one generation?
>>> soluzione
Per genome

$$4.64\times10^6\cdot2.2\times10^{-10}\simeq1.0\times10^{-3},$$

about one mutation every thousand divisions. In a billion cells about a million new mutations appear at every generation: every possible point mutation of the genome is present somewhere in the culture.
:::

::: esercizio From the gene to the protein [medio]
The coding stretch of a bacterial gene is $900$ nucleotides long, including the stop codon. How many amino acids does the protein have? Estimate its mass, with $110\un{Da}$ per amino acid, and the translation time at $15$ amino acids per second.
>>> soluzione
The codons are $300$, one of which is a stop: the protein has $299$ amino acids and a mass of about $299\cdot110\simeq33{,}000\un{Da}$, that is, $33\un{kDa}$. Translation takes about $299/15\simeq20\un{s}$.
:::

::: esercizio Switching on a gene [medio]
With $\alpha=5$ molecules per minute and $\delta=0.2\un{min^{-1}}$, calculate the number of mRNAs $5$ and $10$ minutes after switching on and the time to reach $90\%$ of the steady-state value.
>>> soluzione
We have $m(5)=25(1-\mathrm e^{-1})\simeq15.8$ and $m(10)=25(1-\mathrm e^{-2})\simeq21.6$. $90\%$ is reached for $\mathrm e^{-0.2t}=0.1$, that is, $t=\ln10/0.2\simeq11.5\un{min}$.
:::

::: esercizio Two genes, a single response [medio]
Two genes have the same steady-state level of $25$ molecules: the first with $\alpha=5$ and $\delta=0.2$, the second with $\alpha=10$ and $\delta=0.4$, in the usual units. How many molecules does each have $2.5$ minutes after switching on? Which responds faster, and at what cost?
>>> soluzione
The first has

$$25(1-\mathrm e^{-0.5})\simeq9.8$$

molecules, the second $25(1-\mathrm e^{-1})\simeq15.8$. The second reaches $90\%$ in $\ln10/0.4\simeq5.8\un{min}$, the first in about $11.5$. Speed costs twice the transcription and degradation to maintain the same level.
:::

::: esercizio Switching off a gene [medio]
A gene with $25$ mRNA molecules and $\delta=0.2\un{min^{-1}}$ is switched off. How many molecules remain after $10$ minutes? After how long does the average number drop below one molecule?
>>> soluzione
There remain $25\,\mathrm e^{-2}\simeq3.4$ molecules. The average number drops below $1$ when $25\,\mathrm e^{-0.2t}<1$, that is, for $t>\ln25/0.2\simeq16\un{min}$.
:::

::: esercizio Proteins without errors [avanzato]
A ribosome gets an amino acid wrong with a probability between $10^{-4}$ and $10^{-3}$ per codon. What is the probability that a protein of $300$ amino acids is free of errors in the two cases? Compare with the probability of copying without errors the whole genome of *E. coli*, with $2.2\times10^{-10}$ errors per nucleotide.
>>> soluzione
With $10^{-4}$ the probability is $0.9999^{300}\simeq0.97$; with $10^{-3}$ it is $0.999^{300}\simeq0.74$. For the genome

$$\mathrm e^{-4.64\times10^6\cdot2.2\times10^{-10}}\simeq0.999.$$

The cell tolerates many errors in proteins, which are replaced, and very few in DNA, which is passed on.
:::

::: esercizio A stop by chance [avanzato]
After the insertion of a base, a ribosome reads a wrong frame. Assuming that the codons of the new frame are random, what is the probability that a codon is a stop, and after how many codons on average does the ribosome stop?
>>> soluzione
The stop codons are $3$ out of $64$: the probability is $3/64\simeq0.047$. The average number of codons read up to the first stop is the reciprocal, $64/3\simeq21$. The wrong protein ends early, which limits the damage of a frame shift.
:::

::: esercizio The information of a codon [avanzato]
How many bits of information does a triplet of bases carry? How many would be needed to distinguish $21$ meanings, that is, twenty amino acids and the stop? How much information does the genome of *E. coli* contain, at two bits per base pair?
>>> soluzione
A triplet carries $\log_264=6$ bits; for $21$ meanings $\log_221\simeq4.39$ are enough. About $27\%$ of the capacity of the code is therefore redundancy, used for tolerance to errors. The genome of *E. coli* contains about $4.64\times10^6\cdot2\simeq9.3\times10^6$ bits, that is, about $1.2$ million bytes.
:::

::: esercizio From mRNA to proteins [avanzato]
Every mRNA of the example with $25$ steady-state molecules is translated into one protein per minute, and the proteins have a half-life of $30$ minutes, due mainly to dilution by the growth of the cell. Applying to the proteins the same model of production and degradation, estimate the steady-state number of proteins.
>>> soluzione
The production of proteins is $25$ per minute and the degradation constant $\ln2/30\simeq0.0231\un{min^{-1}}$. The steady-state number is

$$\frac{25}{0.0231}\simeq1080$$

proteins. The response time of the proteins, about $43\un{min}$, is much longer than that of the mRNAs, and dominates the response of the cell.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §1.3 (origins of life, genetic information and code) and §9.2 (protocells and minimal set of genes), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §3.1–3.4 (DNA, transcription and maturation of RNA), §4.1 (structure of proteins), §4.2 (translation and genetic code, with the box on the origin of the code), §12.1 (replication of DNA), §19.2 (from mRNA to phenotype) and §19.3 (regulation of transcription in prokaryotes). Three statements of §1.3 of Shaw have been corrected: the structure of DNA is a double helix, distinct from the alpha helix of proteins; UGU indicates cysteine; translation begins from the codon AUG, while the TATA sequence belongs to the promoters of many eukaryotic genes. Data and experiments come from the following primary sources.

1. E. Chargaff, *Experientia* 6, 201 (1950): base composition of DNA.
2. J. D. Watson, F. H. C. Crick, *Nature* 171, 737 (1953); R. E. Franklin, R. G. Gosling, *Nature* 171, 740 (1953): the double helix.
3. M. Meselson, F. W. Stahl, *PNAS* 44, 671 (1958): semiconservative replication.
4. F. R. Blattner and co-workers, *Science* 277, 1453 (1997): the genome of *E. coli*; H. Lee, E. Popodi, H. Tang, P. L. Foster, *PNAS* 109, E2774 (2012): mutation rate of *E. coli*.
5. F. H. C. Crick, L. Barnett, S. Brenner, R. J. Watts-Tobin, *Nature* 192, 1227 (1961); M. W. Nirenberg, J. H. Matthaei, *PNAS* 47, 1588 (1961): nature of the code and first codon.
6. F. H. C. Crick, *Journal of Molecular Biology* 19, 548 (1966): wobble; *Journal of Molecular Biology* 38, 367 (1968): the frozen accident; *Nature* 227, 561 (1970): the central dogma.
7. H. M. Temin, S. Mizutani, *Nature* 226, 1211 (1970); D. Baltimore, *Nature* 226, 1209 (1970): reverse transcriptase.
8. F. Jacob, J. Monod, *Journal of Molecular Biology* 3, 318 (1961): the lactose operon.
9. J. A. Bernstein and co-workers, *PNAS* 99, 9697 (2002); B. Schwanhäusser and co-workers, *Nature* 473, 337 (2011): lifetime of mRNAs and proteins.
10. A. Böck and co-workers, *Molecular Microbiology* 5, 515 (1991): selenocysteine; G. Srinivasan, C. M. James, J. A. Krzycki, *Science* 296, 1459 (2002): pyrrolysine; tables of the genetic codes of the National Center for Biotechnology Information.
11. M. Yarus, J. J. Widmann, R. Knight, *Journal of Molecular Evolution* 69, 406 (2009); J. T.-F. Wong, *PNAS* 72, 1909 (1975); S. J. Freeland, L. D. Hurst, *Journal of Molecular Evolution* 47, 238 (1998): origin of the code.
12. V. B. Pinheiro and co-workers, *Science* 336, 341 (2012); S. Hoshika and co-workers, *Science* 363, 884 (2019): synthetic genetic polymers.
13. Speeds of replication, transcription and translation: R. Milo, R. Phillips, *Cell Biology by the Numbers*, Garland Science, 2016.
