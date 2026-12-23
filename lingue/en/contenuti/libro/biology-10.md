---
unit: biology-10
titolo: The RNA world
sottotitolo: A molecule that carries information and catalyses reactions, from ribozymes to replicators in a test tube
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §8.9; J. R. Morris et al., Biology: How Life Works, 2nd ed., Case 1, §3.3, 4.2, 4.3
---

## Before you start {#apertura}

In the cells of today hereditary information is in DNA, and the chemical work is done by proteins. The two classes of molecules depend on each other. To copy DNA and to transcribe it enzymes are needed, which are proteins; to build proteins the instructions written in DNA are needed. Which came first? The question recalls that of the chicken and the egg, and for decades it seemed just as unanswerable.

A way out emerged from a third molecule, RNA. RNA is a nucleic acid like DNA, and carries information in the sequence of its bases. A single chain of RNA, however, can fold on itself and take on complex three-dimensional shapes, like a protein, and some of these shapes catalyse chemical reactions. A molecule able to do both things could have started a Darwinian evolution before DNA and proteins existed. This is the **RNA world hypothesis**: in an ancient phase of the history of life, RNA would have been at the same time the gene and the enzyme.

This chapter presents the evidence in favour of the hypothesis, from the RNA molecules that catalyse reactions in present-day cells to the ribosome, the factory of proteins, whose catalytic heart is made of RNA. It describes the laboratory experiments that try to reconstruct an RNA world: the copying of RNA without enzymes, the evolution of new molecules in a test tube, the ribozymes that copy other RNAs. It uses a simple model of growth to understand how a population of molecules that copy themselves multiplies, and why copying errors and the scarcity of resources limit its growth. Finally it discusses the open problems, beginning with the origin of RNA itself.

::: obiettivi
- describe the structure of RNA and the differences from DNA, and explain how a chain of RNA folds;
- list the evidence in favour of the RNA world hypothesis, from natural ribozymes to the ribosome;
- describe the template copying of an RNA without enzymes and its limits;
- use the model of geometric growth $N_n=N_0(1+f)^n$ and compare it with parabolic growth;
- explain evolution in a test tube and the results obtained with polymerase ribozymes;
- estimate the effect of copying errors on the maximum length of a replicator;
- discuss the unsolved problems of the hypothesis and the passage from RNA to proteins and DNA.
:::

The chapter uses the structure of nucleotides and the prebiotic synthesis of the chapter [Miller-Urey and prebiotic synthesis](unit:biology-07), the homochirality of the chapter [Chirality and homochirality](unit:biology-06) and the catalysis of the chapter [Energy, enzymes and catalysis](unit:biology-08). Geometric growth is a progression with a constant ratio, studied in the chapter [Exponentials and logarithms](unit:math-c06).

## RNA, a molecule with two trades {#struttura}

RNA, ribonucleic acid, is a polymer of **nucleotides**. Every nucleotide is formed of a sugar with five carbon atoms, ribose, of a phosphate group and of a nitrogenous base. RNA has four bases: the purines adenine (A) and guanine (G), and the pyrimidines cytosine (C) and uracil (U). Nucleotides are joined by **phosphodiester bonds** between the phosphate attached to the $5'$ carbon of one sugar and the hydroxyl of the $3'$ carbon of the next sugar. The chain therefore has a direction, from the $5'$ end to the $3'$ end, and the sequence of the bases along the chain is the information that the molecule carries.

DNA differs from RNA in two chemical details with great consequences. Its sugar, deoxyribose, has no hydroxyl group at the $2'$ position; and in place of uracil it has thymine, which carries an extra methyl group. The $2'$ hydroxyl makes RNA more reactive and less stable: it can attack the neighbouring phosphate and break the chain, a reaction sped up by bases and by some metal ions. DNA, without that hydroxyl, lasts much longer, and this is why it is the molecule suited to a permanent archive. In cells DNA is almost always double-stranded, RNA almost always single-stranded.

The bases of two chains can pair by hydrogen bonds: guanine with cytosine, with three bonds, and adenine with uracil, with two. In RNA the pair between guanine and uracil, less regular, is also frequent. Two chains with **complementary** sequences, in which every base of one faces its partner in the other, arranged in opposite directions, form a double helix. A single chain of RNA can pair different stretches of itself. If two nearby segments are complementary, the chain folds and forms a **hairpin**, with a double-helix stretch, the stem, and a loop of unpaired bases at the top (figure 1). Several hairpins, loops and interactions between distant regions give compact three-dimensional structures, with pockets and surfaces able to bind other molecules.

::: figura forcina
{"w":520,"h":320,"items":[{"t":"line","p":[220,290,220,140],"c":"muted","w":1.6},{"t":"line","p":[300,140,300,290],"c":"muted","w":1.6},{"t":"poly","pts":[[220.1,139.9],[216,135],[212.5,129.6],[209.6,123.9],[207.4,117.9],[205.9,111.7],[205.1,105.3],[205.1,98.9],[205.8,92.6],[207.3,86.3],[209.5,80.3],[212.3,74.6],[215.8,69.2],[219.9,64.3],[224.6,59.9],[229.7,56.1],[235.3,52.9],[241.2,50.3],[247.3,48.5],[253.6,47.4],[260,47],[266.4,47.4],[272.7,48.5],[278.8,50.3],[284.7,52.9],[290.3,56.1],[295.4,59.9],[300.1,64.3],[304.2,69.2],[307.7,74.6],[310.5,80.3],[312.7,86.3],[314.2,92.6],[314.9,98.9],[314.9,105.3],[314.1,111.7],[312.6,117.9],[310.4,123.9],[307.5,129.6],[304,135],[299.9,139.9]],"c":"muted","w":1.6},{"t":"circle","p":[220,290,12],"c":"body"},{"t":"poly","pts":[[232,290],[230.4,296],[226,300.4],[220,302],[214,300.4],[209.6,296],[208,290],[209.6,284],[214,279.6],[220,278],[226,279.6],[230.4,284],[232,290]],"c":"ax","w":1.4},{"t":"text","p":[220,294],"s":"G","c":"ax","size":11},{"t":"circle","p":[220,260,12],"c":"body"},{"t":"poly","pts":[[232,260],[230.4,266],[226,270.4],[220,272],[214,270.4],[209.6,266],[208,260],[209.6,254],[214,249.6],[220,248],[226,249.6],[230.4,254],[232,260]],"c":"ax","w":1.4},{"t":"text","p":[220,264],"s":"G","c":"ax","size":11},{"t":"circle","p":[220,230,12],"c":"body"},{"t":"poly","pts":[[232,230],[230.4,236],[226,240.4],[220,242],[214,240.4],[209.6,236],[208,230],[209.6,224],[214,219.6],[220,218],[226,219.6],[230.4,224],[232,230]],"c":"ax","w":1.4},{"t":"text","p":[220,234],"s":"A","c":"ax","size":11},{"t":"circle","p":[220,200,12],"c":"body"},{"t":"poly","pts":[[232,200],[230.4,206],[226,210.4],[220,212],[214,210.4],[209.6,206],[208,200],[209.6,194],[214,189.6],[220,188],[226,189.6],[230.4,194],[232,200]],"c":"ax","w":1.4},{"t":"text","p":[220,204],"s":"C","c":"ax","size":11},{"t":"circle","p":[220,170,12],"c":"body"},{"t":"poly","pts":[[232,170],[230.4,176],[226,180.4],[220,182],[214,180.4],[209.6,176],[208,170],[209.6,164],[214,159.6],[220,158],[226,159.6],[230.4,164],[232,170]],"c":"ax","w":1.4},{"t":"text","p":[220,174],"s":"U","c":"ax","size":11},{"t":"circle","p":[220,140,12],"c":"body"},{"t":"poly","pts":[[232,140],[230.4,146],[226,150.4],[220,152],[214,150.4],[209.6,146],[208,140],[209.6,134],[214,129.6],[220,128],[226,129.6],[230.4,134],[232,140]],"c":"ax","w":1.4},{"t":"text","p":[220,144],"s":"C","c":"ax","size":11},{"t":"circle","p":[300,140,12],"c":"body"},{"t":"poly","pts":[[312,140],[310.4,146],[306,150.4],[300,152],[294,150.4],[289.6,146],[288,140],[289.6,134],[294,129.6],[300,128],[306,129.6],[310.4,134],[312,140]],"c":"ax","w":1.4},{"t":"text","p":[300,144],"s":"G","c":"ax","size":11},{"t":"circle","p":[300,170,12],"c":"body"},{"t":"poly","pts":[[312,170],[310.4,176],[306,180.4],[300,182],[294,180.4],[289.6,176],[288,170],[289.6,164],[294,159.6],[300,158],[306,159.6],[310.4,164],[312,170]],"c":"ax","w":1.4},{"t":"text","p":[300,174],"s":"A","c":"ax","size":11},{"t":"circle","p":[300,200,12],"c":"body"},{"t":"poly","pts":[[312,200],[310.4,206],[306,210.4],[300,212],[294,210.4],[289.6,206],[288,200],[289.6,194],[294,189.6],[300,188],[306,189.6],[310.4,194],[312,200]],"c":"ax","w":1.4},{"t":"text","p":[300,204],"s":"G","c":"ax","size":11},{"t":"circle","p":[300,230,12],"c":"body"},{"t":"poly","pts":[[312,230],[310.4,236],[306,240.4],[300,242],[294,240.4],[289.6,236],[288,230],[289.6,224],[294,219.6],[300,218],[306,219.6],[310.4,224],[312,230]],"c":"ax","w":1.4},{"t":"text","p":[300,234],"s":"U","c":"ax","size":11},{"t":"circle","p":[300,260,12],"c":"body"},{"t":"poly","pts":[[312,260],[310.4,266],[306,270.4],[300,272],[294,270.4],[289.6,266],[288,260],[289.6,254],[294,249.6],[300,248],[306,249.6],[310.4,254],[312,260]],"c":"ax","w":1.4},{"t":"text","p":[300,264],"s":"C","c":"ax","size":11},{"t":"circle","p":[300,290,12],"c":"body"},{"t":"poly","pts":[[312,290],[310.4,296],[306,300.4],[300,302],[294,300.4],[289.6,296],[288,290],[289.6,284],[294,279.6],[300,278],[306,279.6],[310.4,284],[312,290]],"c":"ax","w":1.4},{"t":"text","p":[300,294],"s":"C","c":"ax","size":11},{"t":"line","p":[233,290,287,290],"c":"force","w":2.4},{"t":"line","p":[233,260,287,260],"c":"force","w":2.4},{"t":"line","p":[233,230,287,230],"c":"force2","w":1.6},{"t":"line","p":[233,200,287,200],"c":"force","w":2.4},{"t":"line","p":[233,170,287,170],"c":"force2","w":1.6},{"t":"line","p":[233,140,287,140],"c":"force","w":2.4},{"t":"circle","p":[205.2,107.2,12],"c":"body"},{"t":"poly","pts":[[217.2,107.2],[215.6,113.2],[211.2,117.5],[205.2,119.2],[199.2,117.5],[194.8,113.2],[193.2,107.2],[194.8,101.2],[199.2,96.8],[205.2,95.2],[211.2,96.8],[215.6,101.2],[217.2,107.2]],"c":"force3","w":1.4},{"t":"text","p":[205.2,111.2],"s":"A","c":"force3","size":11},{"t":"circle","p":[213.8,72.2,12],"c":"body"},{"t":"poly","pts":[[225.8,72.2],[224.1,78.2],[219.8,82.6],[213.8,84.2],[207.8,82.6],[203.4,78.2],[201.8,72.2],[203.4,66.2],[207.8,61.8],[213.8,60.2],[219.8,61.8],[224.1,66.2],[225.8,72.2]],"c":"force3","w":1.4},{"t":"text","p":[213.8,76.2],"s":"U","c":"force3","size":11},{"t":"circle","p":[242,50,12],"c":"body"},{"t":"poly","pts":[[254,50],[252.4,56],[248,60.4],[242,62],[236,60.4],[231.6,56],[230,50],[231.6,44],[236,39.6],[242,38],[248,39.6],[252.4,44],[254,50]],"c":"force3","w":1.4},{"t":"text","p":[242,54],"s":"U","c":"force3","size":11},{"t":"circle","p":[278,50,12],"c":"body"},{"t":"poly","pts":[[290,50],[288.4,56],[284,60.4],[278,62],[272,60.4],[267.6,56],[266,50],[267.6,44],[272,39.6],[278,38],[284,39.6],[288.4,44],[290,50]],"c":"force3","w":1.4},{"t":"text","p":[278,54],"s":"G","c":"force3","size":11},{"t":"circle","p":[306.2,72.2,12],"c":"body"},{"t":"poly","pts":[[318.2,72.2],[316.6,78.2],[312.2,82.6],[306.2,84.2],[300.2,82.6],[295.9,78.2],[294.2,72.2],[295.9,66.2],[300.2,61.8],[306.2,60.2],[312.2,61.8],[316.6,66.2],[318.2,72.2]],"c":"force3","w":1.4},{"t":"text","p":[306.2,76.2],"s":"C","c":"force3","size":11},{"t":"circle","p":[314.8,107.2,12],"c":"body"},{"t":"poly","pts":[[326.8,107.2],[325.2,113.2],[320.8,117.5],[314.8,119.2],[308.8,117.5],[304.4,113.2],[302.8,107.2],[304.4,101.2],[308.8,96.8],[314.8,95.2],[320.8,96.8],[325.2,101.2],[326.8,107.2]],"c":"force3","w":1.4},{"t":"text","p":[314.8,111.2],"s":"A","c":"force3","size":11},{"t":"text","p":[190,300],"s":"5′","c":"muted","size":12,"a":"end"},{"t":"text","p":[330,300],"s":"3′","c":"muted","size":12,"a":"start"},{"t":"text","p":[400,220],"s":"stem","c":"ax","size":12,"a":"start"},{"t":"line","p":[396,216,316,216],"c":"muted","w":0.8},{"t":"text","p":[400,60],"s":"loop","c":"force3","size":12,"a":"start"},{"t":"line","p":[396,56,322,74],"c":"muted","w":0.8},{"t":"line","p":[40,40,70,40],"c":"force","w":2.4},{"t":"text","p":[76,44],"s":"G–C: 3 bonds","c":"force","size":11,"a":"start"},{"t":"line","p":[40,62,70,62],"c":"force2","w":1.6},{"t":"text","p":[76,66],"s":"A–U: 2 bonds","c":"force2","size":11,"a":"start"}]}
---
A chain of RNA that folds on itself. The two complementary stretches of the stem form a short double helix, with G–C pairs, with three hydrogen bonds, and A–U pairs, with two; the bases of the loop stay free and can bind other molecules. Structures like this are the building blocks of the three-dimensional shape of catalytic RNAs.
:::

RNA therefore has two trades. Like DNA, it carries information in a sequence that can be copied by complementarity. Like a protein, it folds into shapes that depend on the sequence and that can bind and transform other molecules. Proteins are more versatile catalysts, because their twenty amino acids offer a chemical variety that the four bases of RNA do not have; DNA is a more stable archive. Yet neither of the two molecules can do the work of the other, and RNA can do both, less efficiently.

## The discovery of ribozymes {#ribozimi}

The idea that RNA might have come before DNA and proteins was put forward at the end of the 1960s, almost at the same time, by Carl Woese, Francis Crick and Leslie Orgel. There was no proof, however, that RNA could catalyse reactions, and for over a decade the idea remained a speculation.

The proof came by chance. At the beginning of the 1980s Thomas Cech, at the University of Colorado, was studying how the protozoan *Tetrahymena thermophila* removes a non-coding stretch, an intron, from one of its ribosomal RNAs. He expected to find the protein responsible for the cutting and splicing. He discovered instead, in 1982, that the RNA cuts and splices itself, even in a test tube and in the absence of any protein: the intron is a catalyst. A year later Sidney Altman, at Yale, showed that ribonuclease P, a complex of RNA and protein that matures the precursors of transfer RNAs in bacteria, owes its catalytic activity to the RNA part. RNA molecules with catalytic activity were called **ribozymes**, and Cech and Altman received the Nobel Prize in Chemistry in 1989.

Since then many natural ribozymes have been discovered. The smallest and most studied is the **hammerhead** ribozyme, a structure of about thirty nucleotides in the form of three joined hairpins, present in some infectious RNAs of plants, which cuts its own chain at a precise point. Similar ribozymes are found in the genomes of bacteria, of animals and of humans. In 1986 Walter Gilbert, commenting on the discovery of ribozymes, coined the expression “RNA world”, by which the hypothesis has been known since then.

::: storia A molecule that cuts itself
In Cech’s first experiments the RNA with the intron was extracted together with the proteins of the nucleus, and the cutting reaction could be attributed to a contaminating protein. To rule out this possibility the group produced the RNA in a test tube, with a bacterial enzyme, from a cloned DNA: an RNA that had never been in contact with the proteins of *Tetrahymena*. Even so the intron came off. A well-designed control turned a curious observation into a discovery.
:::

## The ribosome is a ribozyme {#ribosoma}

The strongest evidence in favour of the RNA world comes from the machine that builds all the proteins of all living things, the **ribosome**. The ribosome is made of two subunits that contain in all three or four molecules of ribosomal RNA, up to a few thousand nucleotides long, and some tens of proteins. RNA makes up about two thirds of the mass of the bacterial ribosome. For decades it was thought that the proteins of the ribosome did the chemical work and that RNA served as a scaffold.

In 2000 the group of Thomas Steitz and Peter Moore, at Yale, determined the atomic structure of the large subunit of the ribosome of an archaeon and located in it the **peptidyl transferase centre**, the site where the bond forms between one amino acid and the next in the protein chain. The site is surrounded only by RNA: no protein comes closer than about $1.8\un{nm}$ to the point where the reaction takes place. The peptide bond, the reaction on which all proteins depend, is catalysed by RNA. The ribosome is a ribozyme. The 2009 Nobel Prize in Chemistry went to Venkatraman Ramakrishnan, Thomas Steitz and Ada Yonath for the studies on the structure of the ribosome.

The result carries weight for the RNA world hypothesis because the ribosome is as ancient as cellular life: it is present in all bacteria, archaea and eukaryotes, and its catalytic core is among the most conserved structures of biology. It is natural to interpret it as an inheritance from an age in which proteins did not yet exist and RNA took by itself the first step towards them. Transfer RNAs too, which carry amino acids to the ribosome and read the genetic code, are molecules of RNA; the genetic code is the subject of the chapter [DNA, genetic code and expression](unit:biology-11).

## Molecular fossils {#fossili}

Other traces of an RNA world are found in the metabolism of present-day cells, and are called molecular fossils: features that are hard to explain by today’s needs and easy to explain as remains of the past.

The first concerns cofactors. As we saw in the chapter [Energy, enzymes and catalysis](unit:biology-08), many enzyme cofactors, such as NAD, FAD and coenzyme A, contain a nucleotide that often does not take part in the reaction. The energy currency of the cell, ATP, is a ribonucleotide, and so is GTP, which supplies energy to protein synthesis. This is what we expect if the first metabolic pathways were catalysed by RNA and the cofactors were parts of ribozymes.

The second concerns the synthesis of DNA. Cells obtain deoxyribonucleotides from ribonucleotides, with an enzyme, ribonucleotide reductase, which removes the oxygen at the $2'$ position. The thymine of DNA, in turn, is produced by adding a methyl group to uracil, the base of RNA. And the replication of DNA always begins from a short stretch of RNA, the **primer**, because DNA polymerases can lengthen a chain and cannot start one. In all these cases DNA appears as a derivative of RNA, added at a later time.

The third concerns the smallest natural replicators. **Viroids**, discovered in 1971 by Theodor Diener, are circular RNAs of a few hundred nucleotides that infect plants; they encode no protein and have themselves copied by the enzymes of the host cell, and some contain hammerhead ribozymes that cut the copies to the right length. Diener himself proposed them as relics of a precellular age.

::: sintesi The evidence in favour of the RNA world
- RNA carries information and, by folding, catalyses reactions.
- There are natural ribozymes, such as self-splicing introns and ribonuclease P.
- The peptide bond is catalysed by the RNA of the ribosome.
- Many cofactors and the energy currency of the cell are nucleotides.
- Deoxyribonucleotides and thymine are produced from RNA, and the replication of DNA begins with an RNA primer.
- Molecules of RNA can evolve in a test tube, acquiring new catalytic functions.
:::

## Copying without enzymes {#stampo}

If RNA was the first genetic material, at the beginning it had to be copied without the help of protein enzymes. The simplest idea exploits the complementarity of the bases. An existing chain of RNA acts as a **template**: the free nucleotides in solution pair with the bases of the template, guanine opposite cytosine and adenine opposite uracil, and if neighbouring nucleotides join to each other a complementary chain forms. Copying the copy in turn gives back the original sequence (figure 2).

::: figura stampo
{"w":700,"h":240,"items":[{"t":"line","p":[30,60,184,60],"c":"force2","w":2},{"t":"rect","p":[20,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[20,60],[40,60],[40,80],[20,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[30,75],"s":"A","c":"force2","size":11},{"t":"rect","p":[42,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[42,60],[62,60],[62,80],[42,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[52,75],"s":"U","c":"force2","size":11},{"t":"rect","p":[64,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[64,60],[84,60],[84,80],[64,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[74,75],"s":"G","c":"force2","size":11},{"t":"rect","p":[86,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[86,60],[106,60],[106,80],[86,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[96,75],"s":"C","c":"force2","size":11},{"t":"rect","p":[108,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[108,60],[128,60],[128,80],[108,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[118,75],"s":"G","c":"force2","size":11},{"t":"rect","p":[130,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[130,60],[150,60],[150,80],[130,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[140,75],"s":"C","c":"force2","size":11},{"t":"rect","p":[152,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[152,60],[172,60],[172,80],[152,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[162,75],"s":"A","c":"force2","size":11},{"t":"rect","p":[174,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[174,60],[194,60],[194,80],[174,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[184,75],"s":"U","c":"force2","size":11},{"t":"rect","p":[20,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[20,112],[40,112],[40,132],[20,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[30,127],"s":"U","c":"force3","size":11},{"t":"rect","p":[64,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[64,112],[84,112],[84,132],[64,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[74,127],"s":"C","c":"force3","size":11},{"t":"rect","p":[86,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[86,112],[106,112],[106,132],[86,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[96,127],"s":"G","c":"force3","size":11},{"t":"rect","p":[130,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[130,112],[150,112],[150,132],[130,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[140,127],"s":"G","c":"force3","size":11},{"t":"rect","p":[152,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[152,112],[172,112],[172,132],[152,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[162,127],"s":"U","c":"force3","size":11},{"t":"rect","p":[42,150,20,20],"c":"body","r":3},{"t":"poly","pts":[[42,150],[62,150],[62,170],[42,170]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[52,165],"s":"A","c":"force3","size":11},{"t":"rect","p":[108,150,20,20],"c":"body","r":3},{"t":"poly","pts":[[108,150],[128,150],[128,170],[108,170]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[118,165],"s":"C","c":"force3","size":11},{"t":"rect","p":[174,150,20,20],"c":"body","r":3},{"t":"poly","pts":[[174,150],[194,150],[194,170],[174,170]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[184,165],"s":"A","c":"force3","size":11},{"t":"text","p":[108,210],"s":"activated monomers","c":"force3","size":11},{"t":"text","p":[108,226],"s":"pair up","c":"force3","size":11},{"t":"line","p":[272,60,426,60],"c":"force2","w":2},{"t":"rect","p":[262,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[262,60],[282,60],[282,80],[262,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[272,75],"s":"A","c":"force2","size":11},{"t":"rect","p":[284,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[284,60],[304,60],[304,80],[284,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[294,75],"s":"U","c":"force2","size":11},{"t":"rect","p":[306,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[306,60],[326,60],[326,80],[306,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[316,75],"s":"G","c":"force2","size":11},{"t":"rect","p":[328,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[328,60],[348,60],[348,80],[328,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[338,75],"s":"C","c":"force2","size":11},{"t":"rect","p":[350,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[350,60],[370,60],[370,80],[350,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[360,75],"s":"G","c":"force2","size":11},{"t":"rect","p":[372,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[372,60],[392,60],[392,80],[372,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[382,75],"s":"C","c":"force2","size":11},{"t":"rect","p":[394,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[394,60],[414,60],[414,80],[394,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[404,75],"s":"A","c":"force2","size":11},{"t":"rect","p":[416,60,20,20],"c":"body","r":3},{"t":"poly","pts":[[416,60],[436,60],[436,80],[416,80]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[426,75],"s":"U","c":"force2","size":11},{"t":"line","p":[272,132,426,132],"c":"force3","w":2},{"t":"rect","p":[262,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[262,112],[282,112],[282,132],[262,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[272,127],"s":"U","c":"force3","size":11},{"t":"rect","p":[284,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[284,112],[304,112],[304,132],[284,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[294,127],"s":"A","c":"force3","size":11},{"t":"rect","p":[306,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[306,112],[326,112],[326,132],[306,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[316,127],"s":"C","c":"force3","size":11},{"t":"rect","p":[328,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[328,112],[348,112],[348,132],[328,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[338,127],"s":"G","c":"force3","size":11},{"t":"rect","p":[350,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[350,112],[370,112],[370,132],[350,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[360,127],"s":"C","c":"force3","size":11},{"t":"rect","p":[372,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[372,112],[392,112],[392,132],[372,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[382,127],"s":"G","c":"force3","size":11},{"t":"rect","p":[394,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[394,112],[414,112],[414,132],[394,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[404,127],"s":"U","c":"force3","size":11},{"t":"rect","p":[416,112,20,20],"c":"body","r":3},{"t":"poly","pts":[[416,112],[436,112],[436,132],[416,132]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[426,127],"s":"A","c":"force3","size":11},{"t":"line","p":[272,82,272,110],"c":"muted","w":0.8},{"t":"line","p":[294,82,294,110],"c":"muted","w":0.8},{"t":"line","p":[316,82,316,110],"c":"muted","w":0.8},{"t":"line","p":[338,82,338,110],"c":"muted","w":0.8},{"t":"line","p":[360,82,360,110],"c":"muted","w":0.8},{"t":"line","p":[382,82,382,110],"c":"muted","w":0.8},{"t":"line","p":[404,82,404,110],"c":"muted","w":0.8},{"t":"line","p":[426,82,426,110],"c":"muted","w":0.8},{"t":"text","p":[350,210],"s":"the monomers join:","c":"ax","size":11},{"t":"text","p":[350,226],"s":"double helix","c":"ax","size":11},{"t":"line","p":[514,40,668,40],"c":"force2","w":2},{"t":"rect","p":[504,40,20,20],"c":"body","r":3},{"t":"poly","pts":[[504,40],[524,40],[524,60],[504,60]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[514,55],"s":"A","c":"force2","size":11},{"t":"rect","p":[526,40,20,20],"c":"body","r":3},{"t":"poly","pts":[[526,40],[546,40],[546,60],[526,60]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[536,55],"s":"U","c":"force2","size":11},{"t":"rect","p":[548,40,20,20],"c":"body","r":3},{"t":"poly","pts":[[548,40],[568,40],[568,60],[548,60]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[558,55],"s":"G","c":"force2","size":11},{"t":"rect","p":[570,40,20,20],"c":"body","r":3},{"t":"poly","pts":[[570,40],[590,40],[590,60],[570,60]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[580,55],"s":"C","c":"force2","size":11},{"t":"rect","p":[592,40,20,20],"c":"body","r":3},{"t":"poly","pts":[[592,40],[612,40],[612,60],[592,60]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[602,55],"s":"G","c":"force2","size":11},{"t":"rect","p":[614,40,20,20],"c":"body","r":3},{"t":"poly","pts":[[614,40],[634,40],[634,60],[614,60]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[624,55],"s":"C","c":"force2","size":11},{"t":"rect","p":[636,40,20,20],"c":"body","r":3},{"t":"poly","pts":[[636,40],[656,40],[656,60],[636,60]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[646,55],"s":"A","c":"force2","size":11},{"t":"rect","p":[658,40,20,20],"c":"body","r":3},{"t":"poly","pts":[[658,40],[678,40],[678,60],[658,60]],"close":true,"c":"force2","w":1.3},{"t":"text","p":[668,55],"s":"U","c":"force2","size":11},{"t":"line","p":[514,152,668,152],"c":"force3","w":2},{"t":"rect","p":[504,132,20,20],"c":"body","r":3},{"t":"poly","pts":[[504,132],[524,132],[524,152],[504,152]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[514,147],"s":"A","c":"force3","size":11},{"t":"rect","p":[526,132,20,20],"c":"body","r":3},{"t":"poly","pts":[[526,132],[546,132],[546,152],[526,152]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[536,147],"s":"U","c":"force3","size":11},{"t":"rect","p":[548,132,20,20],"c":"body","r":3},{"t":"poly","pts":[[548,132],[568,132],[568,152],[548,152]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[558,147],"s":"G","c":"force3","size":11},{"t":"rect","p":[570,132,20,20],"c":"body","r":3},{"t":"poly","pts":[[570,132],[590,132],[590,152],[570,152]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[580,147],"s":"C","c":"force3","size":11},{"t":"rect","p":[592,132,20,20],"c":"body","r":3},{"t":"poly","pts":[[592,132],[612,132],[612,152],[592,152]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[602,147],"s":"G","c":"force3","size":11},{"t":"rect","p":[614,132,20,20],"c":"body","r":3},{"t":"poly","pts":[[614,132],[634,132],[634,152],[614,152]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[624,147],"s":"C","c":"force3","size":11},{"t":"rect","p":[636,132,20,20],"c":"body","r":3},{"t":"poly","pts":[[636,132],[656,132],[656,152],[636,152]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[646,147],"s":"A","c":"force3","size":11},{"t":"rect","p":[658,132,20,20],"c":"body","r":3},{"t":"poly","pts":[[658,132],[678,132],[678,152],[658,152]],"close":true,"c":"force3","w":1.3},{"t":"text","p":[668,147],"s":"U","c":"force3","size":11},{"t":"text","p":[592,210],"s":"separation: two templates","c":"ax","size":11},{"t":"text","p":[592,226],"s":"with the same sequence","c":"ax","size":11},{"t":"arrow","p":[204,100,250,100],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[446,100,492,100],"c":"ax","w":1.6,"head":8},{"t":"text","p":[16,74],"s":"5′","c":"muted","size":10,"a":"end"},{"t":"text","p":[200,74],"s":"3′","c":"muted","size":10,"a":"start"},{"t":"text","p":[258,74],"s":"5′","c":"muted","size":10,"a":"end"},{"t":"text","p":[442,74],"s":"3′","c":"muted","size":10,"a":"start"},{"t":"text","p":[16,126],"s":"3′","c":"muted","size":10,"a":"end"},{"t":"text","p":[200,126],"s":"5′","c":"muted","size":10,"a":"start"},{"t":"text","p":[258,126],"s":"3′","c":"muted","size":10,"a":"end"},{"t":"text","p":[442,126],"s":"5′","c":"muted","size":10,"a":"start"},{"t":"text","p":[500,54],"s":"5′","c":"muted","size":10,"a":"end"},{"t":"text","p":[684,54],"s":"3′","c":"muted","size":10,"a":"start"},{"t":"text","p":[500,146],"s":"5′","c":"muted","size":10,"a":"end"},{"t":"text","p":[684,146],"s":"3′","c":"muted","size":10,"a":"start"}]}
---
Template copying without enzymes. The activated nucleotides pair with the bases of the template and join into a complementary chain; the double helix must then separate so that the two chains can serve again as templates. If the template is self-complementary, as in the sequence shown, the copy is identical to the original.
:::

The first obstacle is energetic. In water the joining of two nucleotides by a phosphodiester bond is unfavourable, because it releases a water molecule; cells use nucleotide triphosphates, which carry the necessary energy with them. From the end of the 1960s Leslie Orgel and his group, at the Salk Institute, studied nucleotides **activated** with an imidazole group bonded to the phosphate, which react spontaneously with the hydroxyl of a neighbouring nucleotide. On a template made of cytosines alone, guanosines activated with 2-methylimidazole line up and join into chains of guanines some tens of nucleotides long, mostly with the correct bonds between the $3'$ and $5'$ positions.

The following obstacles have proved more difficult. Sequences rich in cytosine and guanine are copied well, those rich in adenine and uracil badly, because A–U pairs, with just two hydrogen bonds, hold the monomers less firmly on the template. Errors are frequent. Once formed, the double helix tends to stay together: on heating the chains separate, and on cooling they pair again much faster than a new strand is copied. And in a mixture with the two mirror forms of the nucleotides, the monomers of the wrong form stop the growth of the chain, as we saw in the chapter [Chirality and homochirality](unit:biology-06). In recent years the group of Jack Szostak has identified more reactive intermediates, pairs of nucleotides joined by an imidazolium bridge, which improve the speed and accuracy of the copying, and has shown that the copying can also take place inside fatty acid vesicles, models of the first cells described in the chapter [Membranes and protocells](unit:biology-03).

The simplest version of a system that copies itself is that of the three-step model presented by Shaw. A template $T$ binds two complementary fragments $A$ and $B$; the fragments, close together and correctly oriented, join; the double strand that results separates into two templates $T$, each ready to begin again:

$$T+A+B\rightleftharpoons M\longrightarrow D\rightleftharpoons2\,T.$$

In 1986 Günter von Kiedrowski realised this scheme with a self-complementary DNA hexanucleotide, obtained by the chemical joining of two trinucleotides. It was the first chemical replicator without enzymes. Its growth, however, was slow and of a particular type, which is worth examining with a model.

## Geometric growth {#crescita}

Imagine a population of molecules that copy themselves in cycles: in every cycle, for example a change in temperature that separates the double helices and allows a new copying, a fraction $f$ of the molecules present produces a copy. If at the beginning of a cycle there are $N$ molecules, at the end there are $N+fN=N(1+f)$.

::: legge Geometric growth of a replicator
Starting from $N_0$ molecules, after $n$ cycles

$$N_n=N_0\,(1+f)^n,$$

where $f$, between $0$ and $1$, is the fraction of molecules copied at every cycle. The number of cycles needed to double the population is

$$n_2=\frac{\ln2}{\ln(1+f)}.$$
:::

With $f=1$ every molecule copies itself at every cycle and the population doubles: $1$, $2$, $4$, $8$, and after ten cycles $1024$ molecules. With $f=0.5$ after ten cycles the molecules are $1.5^{10}\simeq58$, and doubling requires $\ln2/\ln1.5\simeq1.7$ cycles. With $f=0.3$ about $2.6$ cycles are needed to double and $27$ cycles to exceed a thousand molecules (figure 3). The model describes well the first phases of a polymerase chain reaction, the laboratory technique that multiplies DNA with a protein enzyme, in which $f$ is close to $1$; and it also describes the growth of an RNA replicator until the nucleotides run out.

::: figura crescita
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[700,"copying cycles n"],"y":[230,"number of molecules"],"sx":40,"sy":52,"xt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"]],"yt":[[0,"1"],[1,"10"],[2,"100"],[3,"1000"],[4,"10⁴"]]},{"t":"plot","o":[80,250],"sx":40,"sy":52,"pts":[[0,0],[1,0.30103],[2,0.60206],[3,0.90309],[4,1.20412],[5,1.50515],[6,1.80618],[7,2.10721],[8,2.40824],[9,2.70927],[10,3.0103],[11,3.31133],[12,3.6123599]],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[80,250,3.5],"c":"force"},{"t":"circle","p":[120,234.3,3.5],"c":"force"},{"t":"circle","p":[160,218.7,3.5],"c":"force"},{"t":"circle","p":[200,203,3.5],"c":"force"},{"t":"circle","p":[240,187.4,3.5],"c":"force"},{"t":"circle","p":[280,171.7,3.5],"c":"force"},{"t":"circle","p":[320,156.1,3.5],"c":"force"},{"t":"circle","p":[360,140.4,3.5],"c":"force"},{"t":"circle","p":[400,124.8,3.5],"c":"force"},{"t":"circle","p":[440,109.1,3.5],"c":"force"},{"t":"circle","p":[480,93.5,3.5],"c":"force"},{"t":"circle","p":[520,77.8,3.5],"c":"force"},{"t":"circle","p":[560,62.2,3.5],"c":"force"},{"t":"text","p":[570,66.2],"s":"f = 1","c":"force","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":40,"sy":52,"pts":[[0,0],[1,0.1760913],[2,0.3521825],[3,0.5282738],[4,0.704365],[5,0.8804563],[6,1.0565476],[7,1.2326388],[8,1.4087301],[9,1.5848213],[10,1.7609126],[11,1.9370038],[12,2.1130951]],"c":"force2","w":1.2,"dash":true},{"t":"circle","p":[80,250,3.5],"c":"force2"},{"t":"circle","p":[120,240.8,3.5],"c":"force2"},{"t":"circle","p":[160,231.7,3.5],"c":"force2"},{"t":"circle","p":[200,222.5,3.5],"c":"force2"},{"t":"circle","p":[240,213.4,3.5],"c":"force2"},{"t":"circle","p":[280,204.2,3.5],"c":"force2"},{"t":"circle","p":[320,195.1,3.5],"c":"force2"},{"t":"circle","p":[360,185.9,3.5],"c":"force2"},{"t":"circle","p":[400,176.7,3.5],"c":"force2"},{"t":"circle","p":[440,167.6,3.5],"c":"force2"},{"t":"circle","p":[480,158.4,3.5],"c":"force2"},{"t":"circle","p":[520,149.3,3.5],"c":"force2"},{"t":"circle","p":[560,140.1,3.5],"c":"force2"},{"t":"text","p":[570,144.1],"s":"f = 0.5","c":"force2","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":40,"sy":52,"pts":[[0,0],[1,0.1139434],[2,0.2278867],[3,0.3418301],[4,0.4557734],[5,0.5697168],[6,0.6836601],[7,0.7976035],[8,0.9115468],[9,1.0254902],[10,1.1394335],[11,1.2533769],[12,1.3673202]],"c":"force3","w":1.2,"dash":true},{"t":"circle","p":[80,250,3.5],"c":"force3"},{"t":"circle","p":[120,244.1,3.5],"c":"force3"},{"t":"circle","p":[160,238.1,3.5],"c":"force3"},{"t":"circle","p":[200,232.2,3.5],"c":"force3"},{"t":"circle","p":[240,226.3,3.5],"c":"force3"},{"t":"circle","p":[280,220.4,3.5],"c":"force3"},{"t":"circle","p":[320,214.4,3.5],"c":"force3"},{"t":"circle","p":[360,208.5,3.5],"c":"force3"},{"t":"circle","p":[400,202.6,3.5],"c":"force3"},{"t":"circle","p":[440,196.7,3.5],"c":"force3"},{"t":"circle","p":[480,190.7,3.5],"c":"force3"},{"t":"circle","p":[520,184.8,3.5],"c":"force3"},{"t":"circle","p":[560,178.9,3.5],"c":"force3"},{"t":"text","p":[570,182.9],"s":"f = 0.3","c":"force3","size":12,"a":"start"}]}
---
Number of molecules as a function of the number of copying cycles, starting from one molecule, for three values of the fraction copied. The vertical scale is logarithmic: geometric growth appears as a succession of aligned points, with a slope proportional to $\log_{10}(1+f)$.
:::

The model neglects two facts. The first is that resources run out: when the activated nucleotides are exhausted, growth slows down and stops, and the number of molecules tends to a maximum fixed by the amount of material available. The second is that copies contain errors. If every nucleotide is copied correctly with probability $q$, a molecule of $L$ nucleotides is copied without errors with probability

$$Q=q^L.$$

Exact copies then grow as $N_0(1+fQ)^n$, more slowly than the total population, and for long molecules $Q$ can become very small. This is the problem of the error threshold, which we meet again later.

::: esempio Correct copies and wrong copies
A replicator of $34$ nucleotides, the length of a small hammerhead ribozyme, is copied with accuracy $q=0.99$ per nucleotide. The probability of a copy without errors is $0.99^{34}\simeq0.71$. With $f=1$ and one initial molecule, after ten cycles the molecules are $1024$, while those identical to the original are about $1.71^{10}\simeq214$. For an RNA of $200$ nucleotides, $Q=0.99^{200}\simeq0.134$, and the exact copies after ten cycles are only about $1.134^{10}\simeq3.5$.
:::

## Exponential growth and parabolic growth {#parabolica}

In continuous time geometric growth becomes exponential. If the rate of production of new molecules is proportional to the number of molecules present, $\mathrm dN/\mathrm dt=kN$, the solution is $N=N_0\,\mathrm e^{kt}$. Von Kiedrowski’s replicator behaved differently. The product of the copying is a stable double helix, which separates with difficulty: most of the templates stay tied up in inactive pairs, and only the small fraction of free templates in equilibrium with the pairs, proportional to the square root of the total concentration, takes part in the reaction. The rate of growth becomes

$$\frac{\mathrm dN}{\mathrm dt}=k\sqrt N,$$

and the solution, which can be checked by differentiating, is

$$N(t)=\left(\sqrt{N_0}+\frac{kt}{2}\right)^2.$$

This is **parabolic growth**: the number of molecules grows as the square of time, much more slowly than an exponential (figure 4).

::: figura parabolica
{"w":780,"h":285,"items":[{"t":"axes","o":[80,250],"x":[660,"time"],"y":[230,"number of molecules"],"sx":55,"sy":90,"xt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]],"yt":[[0,"1"],[1,"10"],[2,"100"]]},{"t":"plot","o":[80,250],"sx":55,"sy":90,"pts":[[0,0],[0.1,0.0217147],[0.2,0.0434294],[0.3,0.0651442],[0.4,0.0868589],[0.5,0.1085736],[0.6,0.1302883],[0.7,0.1520031],[0.8,0.1737178],[0.9,0.1954325],[1,0.2171472],[1.1,0.238862],[1.2,0.2605767],[1.3,0.2822914],[1.4,0.3040061],[1.5,0.3257209],[1.6,0.3474356],[1.7,0.3691503],[1.8,0.390865],[1.9,0.4125798],[2,0.4342945],[2.1,0.4560092],[2.2,0.4777239],[2.3,0.4994387],[2.4,0.5211534],[2.5,0.5428681],[2.6,0.5645828],[2.7,0.5862976],[2.8,0.6080123],[2.9,0.629727],[3,0.6514417],[3.1,0.6731564],[3.2,0.6948712],[3.3,0.7165859],[3.4,0.7383006],[3.5,0.7600153],[3.6,0.7817301],[3.7,0.8034448],[3.8,0.8251595],[3.9,0.8468742],[4,0.868589],[4.1,0.8903037],[4.2,0.9120184],[4.3,0.9337331],[4.4,0.9554479],[4.5,0.9771626],[4.6,0.9988773],[4.7,1.020592],[4.8,1.0423068],[4.9,1.0640215],[5,1.0857362],[5.1,1.1074509],[5.2,1.1291657],[5.3,1.1508804],[5.4,1.1725951],[5.5,1.1943098],[5.6,1.2160245],[5.7,1.2377393],[5.8,1.259454],[5.9,1.2811687],[6,1.3028834],[6.1,1.3245982],[6.2,1.3463129],[6.3,1.3680276],[6.4,1.3897423],[6.5,1.4114571],[6.6,1.4331718],[6.7,1.4548865],[6.8,1.4766012],[6.9,1.498316],[7,1.5200307],[7.1,1.5417454],[7.2,1.5634601],[7.3,1.5851749],[7.4,1.6068896],[7.5,1.6286043],[7.6,1.650319],[7.7,1.6720338],[7.8,1.6937485],[7.9,1.7154632],[8,1.7371779],[8.1,1.7588927],[8.2,1.7806074],[8.3,1.8023221],[8.4,1.8240368],[8.5,1.8457515],[8.6,1.8674663],[8.7,1.889181],[8.8,1.9108957],[8.9,1.9326104],[9,1.9543252],[9.1,1.9760399],[9.2,1.9977546],[9.3,2.0194693],[9.4,2.0411841],[9.5,2.0628988],[9.6,2.0846135],[9.7,2.1063282],[9.8,2.128043],[9.9,2.1497577],[10,2.1714724]],"c":"force","w":2.4},{"t":"plot","o":[80,250],"sx":55,"sy":90,"pts":[[0,0],[0.1,0.0214477],[0.2,0.0423786],[0.3,0.0628169],[0.4,0.0827854],[0.5,0.102305],[0.6,0.1213957],[0.7,0.1400757],[0.8,0.1583625],[0.9,0.1762722],[1,0.19382],[1.1,0.2110204],[1.2,0.2278867],[1.3,0.2444318],[1.4,0.2606675],[1.5,0.2766054],[1.6,0.2922561],[1.7,0.3076297],[1.8,0.322736],[1.9,0.337584],[2,0.3521825],[2.1,0.3665397],[2.2,0.3806634],[2.3,0.3945611],[2.4,0.40824],[2.5,0.4217067],[2.6,0.4349679],[2.7,0.4480296],[2.8,0.4608978],[2.9,0.4735782],[3,0.4860761],[3.1,0.4983967],[3.2,0.510545],[3.3,0.5225257],[3.4,0.5343435],[3.5,0.5460025],[3.6,0.5575072],[3.7,0.5688615],[3.8,0.5800692],[3.9,0.5911342],[4,0.60206],[4.1,0.6128501],[4.2,0.6235077],[4.3,0.6340362],[4.4,0.6444386],[4.5,0.6547179],[4.6,0.6648769],[4.7,0.6749185],[4.8,0.6848454],[4.9,0.69466],[5,0.704365],[5.1,0.7139628],[5.2,0.7234557],[5.3,0.7328459],[5.4,0.7421357],[5.5,0.7513272],[5.6,0.7604225],[5.7,0.7694235],[5.8,0.7783322],[5.9,0.7871504],[6,0.79588],[6.1,0.8045228],[6.2,0.8130804],[6.3,0.8215545],[6.4,0.8299467],[6.5,0.8382586],[6.6,0.8464917],[6.7,0.8546476],[6.8,0.8627275],[6.9,0.870733],[7,0.8786654],[7.1,0.886526],[7.2,0.8943161],[7.3,0.9020369],[7.4,0.9096897],[7.5,0.9172757],[7.6,0.924796],[7.7,0.9322517],[7.8,0.939644],[7.9,0.9469739],[8,0.9542425],[8.1,0.9614508],[8.2,0.9685997],[8.3,0.9756902],[8.4,0.9827234],[8.5,0.9897],[8.6,0.9966211],[8.7,1.0034875],[8.8,1.0103],[8.9,1.0170594],[9,1.0237667],[9.1,1.0304226],[9.2,1.0370279],[9.3,1.0435833],[9.4,1.0500896],[9.5,1.0565476],[9.6,1.0629578],[9.7,1.0693212],[9.8,1.0756382],[9.9,1.0819096],[10,1.0881361]],"c":"force2","w":2.4},{"t":"text","p":[640,58.6],"s":"exponential","c":"force","size":12,"a":"start"},{"t":"text","p":[640,156.1],"s":"parabolic","c":"force2","size":12,"a":"start"}]}
---
Exponential growth and parabolic growth compared, with the same initial rate and a logarithmic vertical scale. Exponential growth doubles the population at every unit of time; parabolic growth, typical of replicators whose products stay paired, slows down continuously in relative terms.
:::

The difference has important evolutionary consequences. When two replicators with exponential growth compete for the same resources, the slightly faster one ends up eliminating the other, because the ratio of the two populations grows exponentially in time: it is natural selection in its simplest form. Eörs Szathmáry and Irina Gladkih showed in 1989 that with parabolic growth, instead, different replicators tend to coexist, and selection does not choose. A chemical system that copies itself without releasing its products cannot therefore evolve in a Darwinian way. For evolution we need replicators that separate from their copies and grow exponentially, like those obtained in 2009 by Tracey Lincoln and Gerald Joyce: two ribozymes of about seventy nucleotides that build each other by joining fragments, with a doubling time of about an hour, and that go on multiplying indefinitely if new fragments are supplied. When they are made to compete, different variants of these ribozymes give rise to recombined forms that take over the population.

## Evolution in a test tube {#selezione}

If RNA dominated a phase of the history of life, it must have been able to evolve: to produce variants by error, and to see those that worked better prevail. The first demonstration that Darwinian evolution can take place in a test tube, with molecules of RNA, goes back to 1967. Sol Spiegelman, at the University of Illinois, put the RNA of the bacteriophage Q$\beta$, more than four thousand nucleotides long, in a solution with the enzyme that copies it, the replicase of the virus, and the nucleotides. After a short interval he transferred a drop of the solution to a fresh test tube, and so on. In these conditions only the speed of copying counts: at the seventy-fourth transfer the dominant molecule had lost about $83\%$ of the original sequence, kept the parts recognised by the enzyme and produced new copies about fifteen times faster than the complete RNA. In later experiments the selected molecules shrank to little more than two hundred nucleotides. “Spiegelman’s monster” showed that selection acts on molecules as on organisms, and that it selects what the environment rewards, even at the cost of losing information.

In the 1990s the idea became a laboratory technique, **evolution in a test tube** or in vitro selection (figure 5). It starts from an enormous mixture of RNA molecules with random sequences, produced by the chemical synthesis of DNA and by transcription. The mixture is subjected to a test, for example the ability to bind to a target molecule fixed on a column or to join chemically to another chain, and the few molecules that pass it are kept. These molecules are multiplied, deliberately introducing a few copying errors, and the test is repeated. After some tens of cycles the mixture is dominated by molecules efficient in the function required. In 1990 the groups of Larry Gold and Jack Szostak obtained in this way the first **aptamers**, RNAs that specifically bind small molecules or proteins.

::: figura selezione
{"w":680,"h":240,"items":[{"t":"rect","p":[30,30,220,46],"c":"body","r":4},{"t":"poly","pts":[[30,30],[250,30],[250,76],[30,76]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[140,50],"s":"mixture of 10¹⁵","c":"force2","size":11},{"t":"text","p":[140,64],"s":"random sequences","c":"force2","size":11},{"t":"rect","p":[430,30,220,46],"c":"body","r":4},{"t":"poly","pts":[[430,30],[650,30],[650,76],[430,76]],"close":true,"c":"force","w":1.6},{"t":"text","p":[540,50],"s":"functional test:","c":"force","size":11},{"t":"text","p":[540,64],"s":"binding or reaction","c":"force","size":11},{"t":"rect","p":[430,170,220,46],"c":"body","r":4},{"t":"poly","pts":[[430,170],[650,170],[650,216],[430,216]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[540,190],"s":"the successful","c":"force4","size":11},{"t":"text","p":[540,204],"s":"molecules are kept","c":"force4","size":11},{"t":"rect","p":[30,170,220,46],"c":"body","r":4},{"t":"poly","pts":[[30,170],[250,170],[250,216],[30,216]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[140,190],"s":"multiplication","c":"force3","size":11},{"t":"text","p":[140,204],"s":"with a few errors","c":"force3","size":11},{"t":"arrow","p":[252,53,428,53],"c":"ax","w":1.8,"head":9},{"t":"arrow","p":[540,78,540,168],"c":"ax","w":1.8,"head":9},{"t":"arrow","p":[428,193,252,193],"c":"ax","w":1.8,"head":9},{"t":"arrow","p":[140,168,140,78],"c":"ax","w":1.8,"head":9},{"t":"text","p":[340,118],"s":"repeated for","c":"muted","size":11},{"t":"text","p":[340,134],"s":"about ten cycles","c":"muted","size":11}]}
---
The cycle of evolution in a test tube. A mixture of random sequences is subjected to a functional test; the molecules that pass it are multiplied with a few errors, which introduce new variants, and the enriched mixture is tested again. Variation, selection and heredity are the same ingredients as in natural evolution.
:::

In 1993 David Bartel and Jack Szostak searched a mixture of about $10^{15}$ different molecules, each with $220$ random nucleotides, for RNAs able to join two chains of RNA with a phosphodiester bond, the fundamental reaction of copying. They found several families. The most active, the class I ligase, speeds up the reaction by millions of times with respect to the reaction on a template without a catalyst, and its catalytic core has about ninety nucleotides: a complex structure, which emerged from random sequences in about ten cycles of selection. The number of possible sequences of $220$ nucleotides is $4^{220}\simeq3\times10^{132}$, and the initial mixture contained an insignificant fraction of them: the molecules with a given function must therefore be relatively frequent in the space of sequences.

## Ribozymes that copy RNA {#polimerasi}

The heart of the RNA world hypothesis is a molecule never found in nature, a ribozyme able to copy any RNA, including itself: an **RNA polymerase made of RNA**. Almost all the attempts to build it derive from the class I ligase.

In 2001 the group of David Bartel added to the ligase a domain obtained by selection and obtained a ribozyme that lengthens a primer paired with an RNA template by adding one after the other up to $14$ nucleotide triphosphates, chosen by complementarity. The accuracy was high: of the $1100$ nucleotides added and sequenced in one experiment, $1088$ matched the template. The ribozyme, however, was about two hundred nucleotides long, and copied fourteen of them. Since then progress has been continuous. In 2011 the group of Philipp Holliger, in Cambridge, obtained a polymerase able to synthesise chains of up to $95$ nucleotides and to produce an active hammerhead ribozyme; in 2013 the same group, by evolving the polymerase in ice, reached chains of $206$ nucleotides. In ice the freezing water concentrates the solutes in the thin veins of liquid between the crystals, and this favours reactions between different molecules.

In 2016 Gerald Joyce and David Horning obtained a polymerase that amplifies an RNA by copying its two strands alternately, like a polymerase chain reaction made entirely of RNA, and in 2024, with Nikolaos Papastavrou, they showed a decisive step. An RNA polymerase with improved accuracy repeatedly copied a hammerhead ribozyme and its complement; the copies were selected for their ability to cut a target RNA, and in eight cycles of evolution catalysed only by RNA variants appeared that were easier to copy and still active. With a less accurate polymerase, in the same experiment, the sequences accumulated errors and lost their function. No known ribozyme, so far, copies in full a molecule as long as itself: the RNA world remains a well-supported hypothesis, and its reconstruction in the laboratory is work in progress. The main stages of this research are summarised in figure 6.

::: figura tappe
{"w":760,"h":340,"items":[{"t":"arrow","p":[40,170,735,170],"c":"ax","w":1.6,"head":8},{"t":"line","p":[112,166,112,174],"c":"muted","w":1.2},{"t":"line","p":[216,166,216,174],"c":"muted","w":1.2},{"t":"line","p":[320,166,320,174],"c":"muted","w":1.2},{"t":"line","p":[424,166,424,174],"c":"muted","w":1.2},{"t":"line","p":[528,166,528,174],"c":"muted","w":1.2},{"t":"line","p":[632,166,632,174],"c":"muted","w":1.2},{"t":"line","p":[80.8,170,80.8,130],"c":"force2","w":1.2},{"t":"circle","p":[80.8,170,4],"c":"force2"},{"t":"text","p":[80.8,94],"s":"1967","c":"force2","size":11},{"t":"text","p":[80.8,108],"s":"Spiegelman:","c":"ax","size":10},{"t":"text","p":[80.8,122],"s":"evolution in a test tube","c":"ax","size":10},{"t":"line","p":[91.2,170,91.2,210],"c":"force2","w":1.2},{"t":"circle","p":[91.2,170,4],"c":"force2"},{"t":"text","p":[91.2,226],"s":"1968","c":"force2","size":11},{"t":"text","p":[91.2,240],"s":"Crick and Orgel:","c":"ax","size":10},{"t":"text","p":[91.2,254],"s":"RNA first","c":"ax","size":10},{"t":"line","p":[236.8,170,236.8,130],"c":"force","w":1.2},{"t":"circle","p":[236.8,170,4],"c":"force"},{"t":"text","p":[236.8,94],"s":"1982","c":"force","size":11},{"t":"text","p":[236.8,108],"s":"Cech and Altman:","c":"ax","size":10},{"t":"text","p":[236.8,122],"s":"ribozymes","c":"ax","size":10},{"t":"line","p":[278.4,170,278.4,210],"c":"force","w":1.2},{"t":"circle","p":[278.4,170,4],"c":"force"},{"t":"text","p":[278.4,226],"s":"1986","c":"force","size":11},{"t":"text","p":[278.4,240],"s":"Gilbert: “RNA","c":"ax","size":10},{"t":"text","p":[278.4,254],"s":"world”","c":"ax","size":10},{"t":"line","p":[351.2,170,351.2,78],"c":"force2","w":1.2},{"t":"circle","p":[351.2,170,4],"c":"force2"},{"t":"text","p":[351.2,42],"s":"1993","c":"force2","size":11},{"t":"text","p":[351.2,56],"s":"ligases from random","c":"ax","size":10},{"t":"text","p":[351.2,70],"s":"sequences","c":"ax","size":10},{"t":"line","p":[424,170,424,262],"c":"force","w":1.2},{"t":"circle","p":[424,170,4],"c":"force"},{"t":"text","p":[424,278],"s":"2000","c":"force","size":11},{"t":"text","p":[424,292],"s":"the ribosome","c":"ax","size":10},{"t":"text","p":[424,306],"s":"is a ribozyme","c":"ax","size":10},{"t":"line","p":[434.4,170,434.4,130],"c":"force3","w":1.2},{"t":"circle","p":[434.4,170,4],"c":"force3"},{"t":"text","p":[434.4,94],"s":"2001","c":"force3","size":11},{"t":"text","p":[434.4,108],"s":"polymerases:","c":"ax","size":10},{"t":"text","p":[434.4,122],"s":"14 nucleotides","c":"ax","size":10},{"t":"line","p":[517.6,170,517.6,210],"c":"force4","w":1.2},{"t":"circle","p":[517.6,170,4],"c":"force4"},{"t":"text","p":[517.6,226],"s":"2009","c":"force4","size":11},{"t":"text","p":[517.6,240],"s":"self-sustained","c":"ax","size":10},{"t":"text","p":[517.6,254],"s":"replication","c":"ax","size":10},{"t":"line","p":[559.2,170,559.2,78],"c":"force3","w":1.2},{"t":"circle","p":[559.2,170,4],"c":"force3"},{"t":"text","p":[559.2,42],"s":"2013","c":"force3","size":11},{"t":"text","p":[559.2,56],"s":"in ice:","c":"ax","size":10},{"t":"text","p":[559.2,70],"s":"206 nucleotides","c":"ax","size":10},{"t":"line","p":[673.6,170,673.6,262],"c":"force4","w":1.2},{"t":"circle","p":[673.6,170,4],"c":"force4"},{"t":"text","p":[673.6,278],"s":"2024","c":"force4","size":11},{"t":"text","p":[673.6,292],"s":"evolution","c":"ax","size":10},{"t":"text","p":[673.6,306],"s":"catalysed by RNA","c":"ax","size":10}]}
---
Some stages of the research on the RNA world, from the first evolution in a test tube of 1967 to the evolution of a ribozyme catalysed only by RNA, in 2024. The dates refer to the publication of the results.
:::

::: approfondimento The error threshold
Why is accuracy so important? Suppose that the correct copies of a functional ribozyme are favoured: every exact copy of it has an advantage $s$ in multiplication over the defective variants. The functional sequence is maintained in the population if the advantage compensates for the losses by error, that is, if $sQ>1$, with $Q=q^L$. Taking logarithms we obtain a maximum length,

$$L<\frac{\ln s}{-\ln q}\simeq\frac{\ln s}{1-q},$$

valid for $q$ close to $1$. With $s=10$ and an accuracy of $0.99$ per nucleotide, the maximum length is about $230$ nucleotides. In 1971 Manfred Eigen formulated this **error threshold**, which links the accuracy of copying to the amount of information that a replicator can preserve. The subject is developed in the chapter [Mutations and the error threshold](unit:biology-12).
:::

## Where does RNA come from? {#origine}

The RNA world hypothesis moves the problem of the origin of life further back, without solving it: how did the first RNA form? The difficulties have been described in the previous chapters. Ribose forms in the formose reaction together with dozens of other sugars and decomposes quickly; nucleotides require base, sugar and phosphate to join in the right way, something that classical prebiotic chemistry could not obtain; nucleotides all of the same mirror form are needed; and the polymers must be long enough to fold into catalytic shapes, some tens of nucleotides at least. Gerald Joyce and Leslie Orgel called the primordial polymerase ribozyme “the molecular biologist’s dream”, to stress how improbable it was that it would emerge from a prebiotic mixture.

In the last fifteen years some of these difficulties have eased. In 2009 the group of John Sutherland obtained activated pyrimidine nucleotides from simple precursors without passing through free ribose, and then placed this synthesis in a network of reactions plausible on a young planet, as we saw in the chapter [Miller-Urey and prebiotic synthesis](unit:biology-07). The surfaces of clays such as montmorillonite favour the joining of activated nucleotides into chains of some tens of units, and cycles of dry and wet and freezing concentrate the monomers.

Another possibility is that RNA was preceded by a simpler polymer, able to pair with RNA and to pass information on to it. Several candidates have been synthesised: **TNA**, in which ribose is replaced by a threose, a sugar with four carbon atoms, easier to form; **PNA**, in which the backbone of sugars and phosphates is replaced by a chain similar to that of proteins. Both form double helices with RNA, and TNA can evolve aptamers in a test tube. No trace of these polymers survives in cells, and their existence in the past remains a hypothesis.

## From RNA to proteins and DNA {#transizione}

If the RNA world existed, it was superseded. Proteins took the place of ribozymes in almost all reactions and DNA that of RNA as an archive. The passage would have left two traces: the ribosome, still made largely of RNA, and the genetic code, which uses transfer RNAs to associate triplets of bases with amino acids.

One proposal, taken up in the textbook by Morris, is that amino acids entered the RNA world as cofactors. Molecules similar to transfer RNAs, loaded with an amino acid, would have helped ribozymes to copy RNA, and two amino acids held close together on a template could have joined with a peptide bond. Short peptides able to stabilise ribozymes or to speed up their reactions would have been favoured by selection; in time the chains of amino acids, chemically more versatile, would have replaced RNA as a catalyst. Experiments on selection in a test tube have produced ribozymes that bind amino acids to RNA, or that form peptide bonds, compatible with this scenario.

The passage to DNA has evident advantages. Without the $2'$ hydroxyl the chain is much more stable, and long genomes become possible. Thymine in place of uracil allows a frequent kind of damage to be repaired: cytosine spontaneously loses an amino group and turns into uracil, and in a DNA genome every uracil can therefore be recognised as an error to be corrected, which is impossible in an RNA genome. The enzymes that produce DNA from RNA, such as the reverse transcriptase of retroviruses, show that the passage is chemically possible, and the synthesis of deoxyribonucleotides from ribonucleotides is probably the memory of it.

## An experiment: copies with coins and dice {#esperienza}

The growth of a population of replicators and the effect of errors can be simulated with simple objects, and compared with the model $N_n=N_0(1+f)^n$.

::: metodo Paper replicators
**Materials.** About a hundred counters or small paper squares, a coin, a die, a table with the columns “cycle”, “total molecules” and “correct molecules”.

**Procedure.** Start with four counters, which represent correct molecules of RNA. At every cycle, for every counter present, toss the coin: with heads the counter is copied, and a new counter is added; the fraction copied is therefore $f=0.5$. For every copy throw the die as well: if $1$ comes up the copy contains an error and the new counter is marked with a cross. A copy of a marked counter is marked too. Repeat for six cycles, recording after every cycle the total number of counters and that of the counters without a cross.

**Analysis.** Compare the total with $4\cdot1.5^n$ and the correct counters with $4\cdot(1+0.5\cdot5/6)^n$. Combine the results of several groups to reduce the fluctuations, and explain why the results of a single group depart from the model more than the averages do. Repeat with a different rule for the errors, for example $1$ or $2$ on the die, and discuss what happens to the fraction of correct counters.
:::

After six cycles the model predicts about $45.6$ counters in all and about $32.3$ correct counters: the correct fraction drops to about $71\%$. With more frequent errors the fraction drops faster, and with many cycles the correct counters become a minority. In this game, unlike a real population, the correct counters have no advantage, and it is precisely the selective advantage $s$ of the box on the error threshold that allows a functional sequence to withstand the errors.

## Common mistakes {#errori}

::: errore Believing that the RNA world has been reproduced in the laboratory
No known ribozyme efficiently copies an RNA as long as itself. Present-day polymerase ribozymes synthesise chains of a few hundred nucleotides on favourable templates and have made small ribozymes evolve, while the autonomous replication of a whole RNA system remains a goal.
:::

::: errore Thinking that ribozymes are laboratory curiosities
Natural ribozymes cut and splice RNA in the cells of today, and the peptide bond of all proteins is catalysed by the RNA of the ribosome.
:::

::: errore Confusing exponential growth and parabolic growth
A population that grows by $50\%$ at every cycle grows exponentially; a replicator whose products stay paired grows as the square of time. Only the former leads to the selection of one variant over the others.
:::

::: errore Forgetting copying errors
The probability of copying a molecule of $L$ nucleotides without errors is $q^L$, which decreases rapidly with length: with $q=0.99$ it is about $0.37$ for $100$ nucleotides and $0.13$ for $200$. Accuracy limits the length of the genes that a population can preserve.
:::

::: errore Considering the RNA world the absolute beginning of life
The hypothesis describes a phase in which RNA was gene and enzyme together. The origin of nucleotides, their homochirality and the formation of the first chains remain separate problems, and an earlier genetic polymer may have existed.
:::

## Summary {#sintesi}

::: sintesi In short
- RNA carries information in the sequence of its bases and folds into structures able to catalyse reactions; the RNA world hypothesis proposes that it was gene and enzyme together before DNA and proteins.
- The $2'$ hydroxyl of ribose makes RNA less stable than DNA; the bases pair G–C, A–U and sometimes G–U.
- Natural ribozymes, discovered by Cech and Altman, and the ribosome, whose catalytic site is made of RNA, are the main evidence for the hypothesis; nucleotide cofactors, the synthesis of DNA from RNA and viroids are considered molecular fossils.
- Template copying without enzymes works with activated nucleotides, while it is slow, inaccurate and hindered by the stability of the double helices.
- A population that copies at every cycle a fraction $f$ of its molecules grows as $N_n=N_0(1+f)^n$; a replicator whose products stay paired grows parabolically, and in that case selection does not choose.
- Evolution in a test tube has produced aptamers, ligases and polymerase ribozymes that synthesise chains of hundreds of nucleotides and that, in 2024, made a small ribozyme evolve.
- The probability of an exact copy is $q^L$: the accuracy of copying limits the length of the information that can be preserved.
- The origin of RNA remains an open problem, and a simpler genetic polymer may have preceded it; the ribosome and the genetic code are the traces of the passage to proteins.
:::

## Glossary {#glossario}

- **Aptamer**: nucleic acid molecule obtained by selection in a test tube, able to bind a target molecule specifically.
- **Parabolic growth**: growth in which the rate is proportional to the square root of the number of molecules, typical of replicators whose products stay paired.
- **Evolution in a test tube**: repeated cycles of selection, multiplication and mutation of molecules, carried out in the laboratory.
- **Hairpin**: structure in which a chain of RNA folds by pairing two of its complementary stretches, with a loop of free bases at the top.
- **Primer**: short stretch of nucleic acid paired with the template, from which a polymerase begins to lengthen the chain.
- **Ligase**: catalyst that joins two nucleic acid chains with a phosphodiester bond.
- **RNA world**: hypothetical phase of the history of life in which RNA was genetic material and catalyst together.
- **Activated nucleotide**: nucleotide with a leaving group bonded to the phosphate, able to join spontaneously to another nucleotide.
- **Ribosome**: complex of RNA and proteins that synthesises proteins; its catalytic site is made of RNA.
- **Ribozyme**: molecule of RNA with catalytic activity.
- **Error threshold**: maximum length of a sequence that a population of replicators can preserve with a given copying accuracy.
- **Template**: nucleic acid chain whose sequence guides, by complementarity, the synthesis of a new chain.
- **Viroid**: circular RNA of a few hundred nucleotides that infects plants without encoding proteins.

## Exercises {#esercizi}

::: esercizio RNA and DNA [base]
Indicate three differences between RNA and DNA and, for each, a consequence for the role of the two molecules in cells.
>>> soluzione
The sugar of RNA has a hydroxyl at the $2'$ position, which makes the chain easier to break: RNA is suited to temporary messages and to catalytic functions, DNA to a stable archive. RNA contains uracil in place of thymine: in DNA a uracil, produced by the loss of an amino group from cytosine, can be recognised as damage to be repaired. RNA is usually single-stranded and folds into three-dimensional shapes, which allow it to bind molecules and catalyse reactions; DNA is a regular double helix, suited to storing and copying information.
:::

::: esercizio Complementary sequences [base]
Write, in the direction from $5'$ to $3'$, the sequence complementary to $5'$-GGACU-$3'$ and to $5'$-AUGCGCAU-$3'$. Which of the two sequences is self-complementary, and what does this mean for its copying?
>>> soluzione
The complement of GGACU is AGUCC; that of AUGCGCAU is again AUGCGCAU. The second is self-complementary: its copy coincides with the original, and the molecule can act as a template for itself without passing through a different complementary form.
:::

::: esercizio Successive doublings [base]
A molecule copies itself at every cycle with $f=1$. How many molecules are there after $4$, $10$ and $20$ cycles, in the absence of limits?
>>> soluzione
After $4$ cycles $2^4=16$, after $10$ cycles $2^{10}=1024$, after $20$ cycles $2^{20}=1{,}048{,}576$, more than a million.
:::

::: esercizio Half of the molecules at every cycle [base]
With $f=0.5$ and one initial molecule, how many molecules are there after $10$ cycles? How many cycles are needed to double the population?
>>> soluzione
$N_{10}=1.5^{10}\simeq57.7$, that is, about $58$ molecules. The doubling time is $n_2=\ln2/\ln1.5\simeq1.71$ cycles.
:::

::: esercizio How many sequences? [base]
How many different RNA sequences $20$ nucleotides long are there? And $220$ nucleotides long? Compare with the $10^{15}$ molecules of the mixture of Bartel and Szostak.
>>> soluzione
With four bases per position, $4^{20}\simeq1.1\times10^{12}$ sequences of $20$ nucleotides: a mixture of $10^{15}$ molecules contains them all, on average about a thousand times each. The sequences of $220$ nucleotides are $4^{220}=10^{220\log_{10}4}\simeq3\times10^{132}$: the mixture contains a fraction of about $10^{-118}$ of them.
:::

::: esercizio The stem of a hairpin [base]
The stem of a hairpin contains four G–C pairs and two A–U pairs. How many hydrogen bonds hold the stem together? Why are templates rich in G and C copied better than those rich in A and U in copying without enzymes?
>>> soluzione
The bonds are $4\cdot3+2\cdot2=16$. The monomers that pair with three bonds stay longer on the template, and have more time to join their neighbours; those that pair with two bonds detach more often before reacting.
:::

::: esercizio A thousand copies [medio]
How many cycles are needed, starting from one molecule, to exceed a thousand molecules with $f=1$ and with $f=0.3$?
>>> soluzione
We need $(1+f)^n>1000$, that is, $n>\ln1000/\ln(1+f)$. With $f=1$: $n>9.97$, so $10$ cycles. With $f=0.3$: $n>26.3$, so $27$ cycles.
:::

::: esercizio The accuracy of a polymerase [medio]
In the 2001 experiment, $1088$ of the $1100$ nucleotides added by a polymerase ribozyme matched the template. Estimate the accuracy per nucleotide and the probability of copying without errors RNAs of $34$, $95$ and $200$ nucleotides.
>>> soluzione
The accuracy is $q=1088/1100\simeq0.989$, with one error about every ninety nucleotides. The probabilities of an exact copy are

$$\begin{aligned}q^{34}&\simeq0.69,\\q^{95}&\simeq0.35,\\q^{200}&\simeq0.11.\end{aligned}$$

Copying without errors a molecule as long as the ribozyme itself, about two hundred nucleotides, succeeds in one case out of nine.
:::

::: esercizio A day of replication [medio]
The ribozymes of Lincoln and Joyce double in about an hour. By how much do they multiply in a day, if the fragments to be joined do not run out?
>>> soluzione
In $24$ hours there are $24$ doublings, and the population is multiplied by $2^{24}\simeq1.7\times10^7$, almost seventeen million times.
:::

::: esercizio The mass of a mixture [medio]
A mixture contains $10^{15}$ molecules of RNA $250$ nucleotides long, with an average molar mass of $330\un{g/mol}$ per nucleotide. What is its mass?
>>> soluzione
The amount of substance is $10^{15}/(6.02\times10^{23})\simeq1.66\times10^{-9}\un{mol}$, and the molar mass of a molecule is $250\cdot330=82{,}500\un{g/mol}$. The mass is

$$1.66\times10^{-9}\cdot82{,}500\un{g}\simeq1.4\times10^{-4}\un{g},$$

about a tenth of a milligram: a mixture of a million billion different sequences fits in a drop.
:::

::: esercizio Parabola against exponential [medio]
A parabolic replicator starts from $N_0=1$ with $k=0.5$ per unit of time. Calculate $N$ after $10$ units of time and compare it with an exponential replicator with the same initial rate.
>>> soluzione
In the parabolic case

$$N=\left(1+\frac{0.5\cdot10}{2}\right)^2=3.5^2=12.25.$$

The initial rate is $k\sqrt{N_0}=0.5$, and an exponential replicator with the same initial rate grows as $\mathrm e^{0.5t}$: after $10$ units of time $\mathrm e^5\simeq148$, twelve times more.
:::

::: esercizio Exact copies in a population [medio]
A ribozyme of $34$ nucleotides is copied with $f=1$ and probability of an exact copy $Q=0.69$. Starting from one molecule, how many molecules in all and how many exact copies are there after $10$ cycles?
>>> soluzione
In all $2^{10}=1024$ molecules. The exact copies grow as $(1+fQ)^n=1.69^{10}\simeq190$: less than one molecule in five is identical to the original.
:::

::: esercizio The error threshold of a polymerase [avanzato]
With the accuracy $q=0.989$ of the exercise on the polymerase and a selective advantage $s=10$ of the exact copies, estimate the maximum length of a ribozyme that the population can preserve. What accuracy would be needed to preserve a ribozyme of $200$ nucleotides?
>>> soluzione
The maximum length is

$$L<\frac{\ln10}{-\ln0.989}\simeq\frac{2.303}{0.01106}\simeq208$$

nucleotides, just above the length of the ribozyme. For $L=200$ we need $-\ln q<\ln10/200\simeq0.0115$, that is, $q>0.9886$: a polymerase of this type is at the limit, and every improvement in accuracy greatly widens the amount of information that can be preserved.
:::

::: esercizio The advantage of ice [avanzato]
When $95\%$ of the water of a solution freezes, the solutes become concentrated in the remaining liquid. By how much does the concentration increase? If a reaction between two molecules has a rate proportional to the product of their concentrations, by how much does the rate per unit volume of the liquid increase, and by how much the amount of product formed per unit time in the whole sample?
>>> soluzione
The remaining liquid is $5\%$ of the volume, and the concentrations increase by $1/0.05=20$ times. The rate per unit volume increases by $20^2=400$ times. The liquid, however, occupies only a twentieth of the volume, and the overall production increases by $400\cdot0.05=20$ times, still a considerable advantage, to which the greater stability of RNA in the cold is added.
:::

::: esercizio Growth with limited resources [avanzato]
When nucleotides are scarce, a more realistic model is $N_{n+1}=N_n+fN_n(1-N_n/K)$, where $K$ is the maximum number of molecules that the resources allow. With $f=1$, $K=1000$ and $N_8\simeq226$, calculate $N_9$, $N_{10}$ and $N_{11}$ and compare them with geometric growth. For what value of $N$ is the increase in one cycle greatest?
>>> soluzione
We have

$$\begin{aligned}N_9&\simeq226+226\cdot0.774\simeq401,\\N_{10}&\simeq401+401\cdot0.599\simeq641,\\N_{11}&\simeq641+641\cdot0.359\simeq871.\end{aligned}$$

Geometric growth would give $512$, $1024$ and $2048$. The increase in one cycle, $fN(1-N/K)$, is a parabola in $N$ with its maximum at $N=K/2=500$, where it is $fK/4=250$ molecules.
:::

::: esercizio The selection of speed [avanzato]
In Spiegelman’s experiment a short variant produced new copies about fifteen times faster than the complete RNA. Suppose that at every transfer the ratio of variants to complete molecules increases fifteen times. Starting from one variant in every million molecules, after how many transfers does the variant become the majority?
>>> soluzione
We need $10^{-6}\cdot15^n>1$, that is,

$$n>\frac{6}{\log_{10}15}\simeq5.1,$$

so six transfers. Selection for speed is extremely rapid, and in a few tens of transfers it can replace the dominant variant several times.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §8.9 (RNA world hypothesis, three-step model of self-replication, chemical ligation), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, Case 1 (the first cell), §3.3 (RNA and transcription; the first nucleic acid), §4.2 (translation and the origin of the genetic code) and §4.3 (structure of proteins). Data and experiments come from the following primary sources.

1. C. R. Woese, *The Genetic Code*, Harper & Row, 1967; F. H. C. Crick, *Journal of Molecular Biology* 38, 367 (1968); L. E. Orgel, *Journal of Molecular Biology* 38, 381 (1968).
2. K. Kruger and co-workers, *Cell* 31, 147 (1982); C. Guerrier-Takada and co-workers, *Cell* 35, 849 (1983): the first ribozymes.
3. W. Gilbert, *Nature* 319, 618 (1986): the expression “RNA world”.
4. N. Ban and co-workers, *Science* 289, 905 (2000); P. Nissen and co-workers, *Science* 289, 920 (2000): the ribosome as a ribozyme.
5. T. O. Diener, *Virology* 45, 411 (1971); T. O. Diener, *PNAS* 86, 9370 (1989): viroids.
6. T. Inoue, L. E. Orgel, *Science* 219, 859 (1983): template copying with activated nucleotides; G. F. Joyce and co-workers, *Nature* 310, 602 (1984): inhibition by monomers of the opposite mirror form.
7. G. von Kiedrowski, *Angewandte Chemie International Edition* 25, 932 (1986): the first chemical replicator.
8. E. Szathmáry, I. Gladkih, *Journal of Theoretical Biology* 138, 55 (1989): parabolic growth and coexistence.
9. T. A. Lincoln, G. F. Joyce, *Science* 323, 1229 (2009): self-sustained replication of ribozymes.
10. D. R. Mills, R. L. Peterson, S. Spiegelman, *PNAS* 58, 217 (1967): Darwinian evolution in a test tube.
11. C. Tuerk, L. Gold, *Science* 249, 505 (1990); A. D. Ellington, J. W. Szostak, *Nature* 346, 818 (1990): in vitro selection and aptamers.
12. D. P. Bartel, J. W. Szostak, *Science* 261, 1411 (1993): ligase ribozymes from random sequences.
13. W. K. Johnston and co-workers, *Science* 292, 1319 (2001); A. Wochner and co-workers, *Science* 332, 209 (2011); J. Attwater and co-workers, *Nature Chemistry* 5, 1011 (2013): polymerase ribozymes.
14. D. P. Horning, G. F. Joyce, *PNAS* 113, 9786 (2016); N. Papastavrou, D. P. Horning, G. F. Joyce, *PNAS* 121, e2321592121 (2024): amplification and evolution catalysed by RNA.
15. M. Eigen, *Die Naturwissenschaften* 58, 465 (1971): the error threshold.
16. G. F. Joyce, L. E. Orgel, in R. F. Gesteland, J. F. Atkins (eds.), *The RNA World*, Cold Spring Harbor Laboratory Press, 1993.
17. M. W. Powner, B. Gerland, J. D. Sutherland, *Nature* 459, 239 (2009); J. P. Ferris and co-workers, *Nature* 381, 59 (1996): prebiotic nucleotides and chains on clays.
18. K. Schöning and co-workers, *Science* 290, 1347 (2000); P. E. Nielsen and co-workers, *Science* 254, 1497 (1991): TNA and PNA.
19. K. Adamala, J. W. Szostak, *Science* 342, 1098 (2013); T. Walton, J. W. Szostak, *Journal of the American Chemical Society* 138, 11996 (2016): copying in protocells and intermediates with an imidazolium bridge.
20. M. Illangasekare and co-workers, *Science* 267, 643 (1995); B. Zhang, T. R. Cech, *Nature* 390, 96 (1997): ribozymes that load amino acids and form peptide bonds.
21. Constants: Avogadro’s number from the CODATA 2022 value.
