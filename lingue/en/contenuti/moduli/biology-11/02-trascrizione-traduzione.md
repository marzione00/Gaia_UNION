---
id: m02
titolo: From the sequence to the protein
sottotitolo: Transcription, maturation and translation
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: transcription; messenger RNA; RNA maturation; translation; codon; transfer RNA; genetic code
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §3.3-3.4, 4.1; Book of the galaxy, chapter “DNA, genetic code and expression”, sections “Transcription” and “Translation”
c-gr: g/9.81
---

The advanced base on the serac front keeps a reduced copy of the laboratory, and the wall of the analysis room carries the scheme that Nereo Lualdi uses to explain the path from information to protein.

## Transcription {#trascrizione}

RNA polymerase recognises a sequence called the promoter, opens a stretch of helix of about fourteen pairs and synthesises RNA using only one of the two chains as a template.

| Quantity in bacteria | Value |
|---|---|
| speed of transcription | 40-80 nucleotides per second |
| open transcription bubble | 14 pairs |
| length of an average gene | 1,000 pairs |
| duration of the transcription of a gene | 15-25 s |
| active polymerases per expressed gene | up to 30 |

The last row explains how a cell produces many copies of a messenger in a short time: the polymerases follow one another on the same gene a few seconds apart, like carriages on a track.

The RNA chain produced is complementary to the template and identical to the other chain of the DNA, except for uracil in place of thymine, so the chain that is not used as a template is called the coding chain.

::: figura libro-dogma
{"w":720,"h":175,"items":[{"t":"rect","p":[40,90,150,50],"c":"body","r":4},{"t":"poly","pts":[[40,90],[190,90],[190,140],[40,140]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[115,119],"s":"DNA","c":"force2","size":14},{"t":"rect","p":[285,90,150,50],"c":"body","r":4},{"t":"poly","pts":[[285,90],[435,90],[435,140],[285,140]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[360,119],"s":"RNA","c":"force3","size":14},{"t":"rect","p":[530,90,150,50],"c":"body","r":4},{"t":"poly","pts":[[530,90],[680,90],[680,140],[530,140]],"close":true,"c":"force","w":1.6},{"t":"text","p":[605,119],"s":"protein","c":"force","size":14},{"t":"arrow","p":[192,108,283,108],"c":"ax","w":2,"head":9},{"t":"text","p":[237,98],"s":"transcription","c":"ax","size":11},{"t":"arrow","p":[437,115,528,115],"c":"ax","w":2,"head":9},{"t":"text","p":[482,105],"s":"translation","c":"ax","size":11},{"t":"arrow","p":[283,128,192,128],"c":"force4","w":1.4,"head":8},{"t":"poly","pts":[[283,128],[192,128]],"c":"force4","w":1.4,"dash":true},{"t":"text","p":[237,150],"s":"reverse transcription","c":"force4","size":10},{"t":"poly","pts":[[85,88],[85,50],[145,50],[145,84]],"c":"ax","w":1.6},{"t":"arrow","p":[145,70,145,88],"c":"ax","w":1.6,"head":8},{"t":"text","p":[115,42],"s":"self-sustained","c":"ax","size":11},{"t":"poly","pts":[[330,88],[330,50],[390,50],[390,84]],"c":"force4","w":1.4,"dash":true},{"t":"arrow","p":[390,70,390,88],"c":"force4","w":1.4,"head":8},{"t":"text","p":[360,42],"s":"copying of RNA","c":"force4","size":10}]}
---
The flow of genetic information. DNA is replicated and transcribed into RNA; messenger RNA is translated into proteins. The dashed arrows show the steps carried out by some viruses: reverse transcription from RNA to DNA and the copying of RNA on an RNA template.
:::

## Maturation {#maturazione}

In eukaryotes the transcript undergoes three modifications before leaving the nucleus.

| Modification | Where | What it is for |
|---|---|---|
| cap at the five prime end | as soon as transcription has begun | protects and is needed by the ribosome |
| removal of the introns | during and after transcription | eliminates the non-coding stretches |
| tail of adenines at the three prime end | at the end of transcription | stabilises and regulates the export |

The second row is the heaviest in quantitative terms: in an average human gene the introns occupy a dominant fraction of the sequence.

| Quantity in an average human gene | Value |
|---|---|
| length of the gene | 27,000 pairs |
| length of the mature messenger | 2,600 nucleotides |
| fraction removed | 90% |
| number of introns | 8 |
| mean length of an intron | 3,000 nucleotides |

The removal is carried out by the spliceosome, a machine whose catalytic core is made of RNA, that is, a ribozyme: the previous chapter lists it among the molecular fossils of the RNA world.

In bacteria maturation is absent, and transcription and translation take place simultaneously on the same strand.

## Translation {#traduzione}

The ribosome reads the messenger in groups of three nucleotides and builds the corresponding protein chain.

| Component | Role |
|---|---|
| small subunit | binds the messenger and checks the pairing of the codon |
| large subunit | contains the catalytic centre, made of RNA |
| transfer RNA | carries the amino acid and pairs the anticodon |
| elongation factors | carry the transfer RNAs and check the reading |
| charging enzymes | attach the right amino acid to each transfer RNA |

The last row contains the point at which the genetic code is actually established: a charging enzyme recognises a transfer RNA and attaches a specific amino acid to it, so the correspondence between triplet and amino acid is decided by twenty enzymes and the ribosome merely applies it.

| Quantity in bacteria | Value |
|---|---|
| speed of translation | 15-20 amino acids per second |
| error per amino acid inserted | 10⁻⁴ |
| ribosomes on an active messenger | 5-20 |
| duration of the translation of 300 amino acids | 15-20 s |
| ribosomes in a growing cell | 20,000 |

The second row deserves a comparison: translation makes one error every ten thousand amino acids, that is, a hundred thousand times more often than the replication of DNA.

The difference is justified by the function: a wrong protein is degraded and replaced, while an error in the DNA is passed on to all the daughter cells.

## The complete path {#percorso}

| Step | Molecule produced | Accuracy |
|---|---|---|
| replication | DNA | 10⁻⁹ |
| transcription | messenger RNA | 10⁻⁵ |
| maturation | mature messenger | variable |
| translation | protein | 10⁻⁴ |

The accuracy decreases along the path, and the reason is always the same: the more reversible an error is, the less it pays to invest energy in avoiding it.

Aditi Venkataraman uses this table to introduce the work of the laboratory: the sequences that the laboratory reads come from the DNA, that is, from the most accurate stage, and the differences found in them are inheritance rather than reading noise.

## How many copies of a messenger {#modello}

The number of molecules of a given messenger RNA present in a cell depends on two opposite processes: production, which proceeds at a constant rate, and degradation, which is proportional to the quantity present.

Calling $\alpha$ the number of transcripts produced per minute and $\delta$ the degradation constant, the quantity follows

$$m(t) = \frac{\alpha}{\delta}\left(1 - \mathrm e^{-\delta t}\right)$$

::: legge Steady-state level of a messenger
The equilibrium value is $\alpha/\delta$ and the time needed to reach half of it is $\ln 2/\delta$, that is, the half-life of the messenger.
:::

The remarkable result is that the response time depends only on the degradation: speeding up the production raises the final level and leaves unchanged the pace at which it is reached.

| Messenger | Half-life | Production | Steady-state level |
|---|---|---|---|
| bacterial, lactose gene | 3 min | 10 per minute | 43 copies |
| bacterial, ribosomal gene | 5 min | 10 per minute | 72 copies |
| eukaryotic, regulatory gene | 20 min | 2 per minute | 58 copies |
| eukaryotic, structural gene | 10 h | 0.1 per minute | 87 copies |

The four rows have similar levels and very different response times, and this is the reason why the genes that must respond quickly to a signal have short-lived messengers.

| Time from switching on | Copies present, bacterial case |
|---|---|
| 1 min | 8.9 |
| 3 min | 21.6 |
| 6 min | 32.5 |
| 10 min | 39.0 |
| 20 min | 42.9 |

The curve approaches the steady-state value of forty-three copies, reaching ninety per cent of it in ten minutes.

::: figura libro-mrna
{"w":780,"h":285,"items":[{"t":"axes","o":[80,250],"x":[660,"time (min)"],"y":[240,"mRNA molecules"],"sx":28,"sy":8,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"]],"yt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"]]},{"t":"line","p":[80,50,640,50],"c":"muted","w":1.2,"dash":true},{"t":"plot","o":[80,250],"sx":28,"sy":8,"pts":[[0,0],[0.1,0.4950332],[0.2,0.980264],[0.3,1.4558867],[0.4,1.9220913],[0.5,2.3790645],[0.6,2.8269891],[0.7,3.2660441],[0.8,3.6964053],[0.9,4.1182447],[1,4.5317312],[1.1,4.9370301],[1.2,5.3343035],[1.3,5.7237104],[1.4,6.1054065],[1.5,6.4795445],[1.6,6.8462741],[1.7,7.2057419],[1.8,7.5580918],[1.9,7.9034648],[2,8.2419988],[2.1,8.5738295],[2.2,8.8990895],[2.3,9.2179089],[2.4,9.5304152],[2.5,9.8367335],[2.6,10.1369863],[2.7,10.4312937],[2.8,10.7197734],[2.9,11.0025408],[3,11.2797091],[3.1,11.5513891],[3.2,11.8176894],[3.3,12.0787166],[3.4,12.3345752],[3.5,12.5853674],[3.6,12.8311936],[3.7,13.0721521],[3.8,13.3083393],[3.9,13.5398497],[4,13.7667759],[4.1,13.9892086],[4.2,14.2072369],[4.3,14.4209479],[4.4,14.6304272],[4.5,14.8357585],[4.6,15.037024],[4.7,15.2343041],[4.8,15.4276779],[4.9,15.6172225],[5,15.803014],[5.1,15.9851265],[5.2,16.163633],[5.3,16.3386047],[5.4,16.5101119],[5.5,16.6782229],[5.6,16.8430051],[5.7,17.0045245],[5.8,17.1628455],[5.9,17.3180315],[6,17.4701447],[6.1,17.6192458],[6.2,17.7653946],[6.3,17.9086493],[6.4,18.0490675],[6.5,18.1867052],[6.6,18.3216175],[6.7,18.4538583],[6.8,18.5834806],[6.9,18.7105362],[7,18.8350759],[7.1,18.9571496],[7.2,19.076806],[7.3,19.1940931],[7.4,19.3090578],[7.5,19.421746],[7.6,19.5322028],[7.7,19.6404725],[7.8,19.7465982],[7.9,19.8506225],[8,19.9525871],[8.1,20.0525325],[8.2,20.1504989],[8.3,20.2465255],[8.4,20.3406506],[8.5,20.4329119],[8.6,20.5233463],[8.7,20.61199],[8.8,20.6988784],[8.9,20.7840463],[9,20.8675278],[9.1,20.9493562],[9.2,21.0295643],[9.3,21.1081842],[9.4,21.1852474],[9.5,21.2607845],[9.6,21.3348259],[9.7,21.4074013],[9.8,21.4785395],[9.9,21.5482691],[10,21.6166179],[10.1,21.6836134],[10.2,21.7492822],[10.3,21.8136508],[10.4,21.8767447],[10.5,21.9385893],[10.6,21.9992093],[10.7,22.0586289],[10.8,22.116872],[10.9,22.1739617],[11,22.229921],[11.1,22.2847723],[11.2,22.3385374],[11.3,22.3912379],[11.4,22.4428948],[11.5,22.4935289],[11.6,22.5431604],[11.7,22.591809],[11.8,22.6394944],[11.9,22.6862356],[12,22.7320512],[12.1,22.7769596],[12.2,22.8209787],[12.3,22.8641262],[12.4,22.9064194],[12.5,22.947875],[12.6,22.9885098],[12.7,23.02834],[12.8,23.0673815],[12.9,23.1056499],[13,23.1431605],[13.1,23.1799284],[13.2,23.2159683],[13.3,23.2512945],[13.4,23.2859211],[13.5,23.3198622],[13.6,23.3531311],[13.7,23.3857413],[13.8,23.4177058],[13.9,23.4490373],[14,23.4797484],[14.1,23.5098514],[14.2,23.5393584],[14.3,23.568281],[14.4,23.5966309],[14.5,23.6244195],[14.6,23.6516578],[14.7,23.6783568],[14.8,23.7045271],[14.9,23.7301792],[15,23.7553233],[15.1,23.7799695],[15.2,23.8041278],[15.3,23.8278076],[15.4,23.8510186],[15.5,23.8737699],[15.6,23.8960708],[15.7,23.9179301],[15.8,23.9393565],[15.9,23.9603586],[16,23.9809449],[16.1,24.0011235],[16.2,24.0209026],[16.3,24.04029],[16.4,24.0592936],[16.5,24.0779208],[16.6,24.0961792],[16.7,24.1140761],[16.8,24.1316185],[16.9,24.1488136],[17,24.1656683],[17.1,24.1821891],[17.2,24.1983829],[17.3,24.2142559],[17.4,24.2298147],[17.5,24.2450654],[17.6,24.2600141],[17.7,24.2746668],[17.8,24.2890294],[17.9,24.3031075],[18,24.3169069],[18.1,24.3304331],[18.2,24.3436914],[18.3,24.3566872],[18.4,24.3694256],[18.5,24.3819118],[18.6,24.3941508],[18.7,24.4061474],[18.8,24.4179065],[18.9,24.4294327],[19,24.4407307],[19.1,24.451805],[19.2,24.46266],[19.3,24.4733],[19.4,24.4837294],[19.5,24.4939522],[19.6,24.5039726],[19.7,24.5137946],[19.8,24.5234221],[19.9,24.532859],[20,24.542109]],"c":"force2","w":2.6},{"t":"circle","p":[402.4,70,5],"c":"force2"},{"t":"text","p":[648,67.7],"s":"α = 5, δ = 0.2","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":28,"sy":8,"pts":[[0,0],[0.1,0.980264],[0.2,1.9220913],[0.3,2.8269891],[0.4,3.6964053],[0.5,4.5317312],[0.6,5.3343035],[0.7,6.1054065],[0.8,6.8462741],[0.9,7.5580918],[1,8.2419988],[1.1,8.8990895],[1.2,9.5304152],[1.3,10.1369863],[1.4,10.7197734],[1.5,11.2797091],[1.6,11.8176894],[1.7,12.3345752],[1.8,12.8311936],[1.9,13.3083393],[2,13.7667759],[2.1,14.2072369],[2.2,14.6304272],[2.3,15.037024],[2.4,15.4276779],[2.5,15.803014],[2.6,16.163633],[2.7,16.5101119],[2.8,16.8430051],[2.9,17.1628455],[3,17.4701447],[3.1,17.7653946],[3.2,18.0490675],[3.3,18.3216175],[3.4,18.5834806],[3.5,18.8350759],[3.6,19.076806],[3.7,19.3090578],[3.8,19.5322028],[3.9,19.7465982],[4,19.9525871],[4.1,20.1504989],[4.2,20.3406506],[4.3,20.5233463],[4.4,20.6988784],[4.5,20.8675278],[4.6,21.0295643],[4.7,21.1852474],[4.8,21.3348259],[4.9,21.4785395],[5,21.6166179],[5.1,21.7492822],[5.2,21.8767447],[5.3,21.9992093],[5.4,22.116872],[5.5,22.229921],[5.6,22.3385374],[5.7,22.4428948],[5.8,22.5431604],[5.9,22.6394944],[6,22.7320512],[6.1,22.8209787],[6.2,22.9064194],[6.3,22.9885098],[6.4,23.0673815],[6.5,23.1431605],[6.6,23.2159683],[6.7,23.2859211],[6.8,23.3531311],[6.9,23.4177058],[7,23.4797484],[7.1,23.5393584],[7.2,23.5966309],[7.3,23.6516578],[7.4,23.7045271],[7.5,23.7553233],[7.6,23.8041278],[7.7,23.8510186],[7.8,23.8960708],[7.9,23.9393565],[8,23.9809449],[8.1,24.0209026],[8.2,24.0592936],[8.3,24.0961792],[8.4,24.1316185],[8.5,24.1656683],[8.6,24.1983829],[8.7,24.2298147],[8.8,24.2600141],[8.9,24.2890294],[9,24.3169069],[9.1,24.3436914],[9.2,24.3694256],[9.3,24.3941508],[9.4,24.4179065],[9.5,24.4407307],[9.6,24.46266],[9.7,24.4837294],[9.8,24.5039726],[9.9,24.5234221],[10,24.542109],[10.1,24.5600632],[10.2,24.5773134],[10.3,24.5938871],[10.4,24.6098111],[10.5,24.6251106],[10.6,24.6398102],[10.7,24.6539334],[10.8,24.6675029],[10.9,24.6805403],[11,24.6930665],[11.1,24.7051015],[11.2,24.7166647],[11.3,24.7277744],[11.4,24.7384485],[11.5,24.7487041],[11.6,24.7585576],[11.7,24.7680247],[11.8,24.7771205],[11.9,24.7858598],[12,24.7942563],[12.1,24.8023236],[12.2,24.8100746],[12.3,24.8175217],[12.4,24.8246768],[12.5,24.8315513],[12.6,24.8381563],[12.7,24.8445023],[12.8,24.8505994],[12.9,24.8564575],[13,24.8620859],[13.1,24.8674936],[13.2,24.8726892],[13.3,24.8776812],[13.4,24.8824773],[13.5,24.8870855],[13.6,24.8915129],[13.7,24.8957668],[13.8,24.8998538],[13.9,24.9037806],[14,24.9075534],[14.1,24.9111783],[14.2,24.914661],[14.3,24.9180072],[14.4,24.9212222],[14.5,24.9243111],[14.6,24.9272789],[14.7,24.9301304],[14.8,24.93287],[14.9,24.9355022],[15,24.9380312],[15.1,24.940461],[15.2,24.9427956],[15.3,24.9450386],[15.4,24.9471937],[15.5,24.9492642],[15.6,24.9512536],[15.7,24.953165],[15.8,24.9550014],[15.9,24.9567658],[16,24.9584611],[16.1,24.9600898],[16.2,24.9616547],[16.3,24.9631583],[16.4,24.9646029],[16.5,24.9659908],[16.6,24.9673243],[16.7,24.9686056],[16.8,24.9698365],[16.9,24.9710193],[17,24.9721556],[17.1,24.9732474],[17.2,24.9742964],[17.3,24.9753043],[17.4,24.9762726],[17.5,24.977203],[17.6,24.9780968],[17.7,24.9789557],[17.8,24.9797808],[17.9,24.9805736],[18,24.9813354],[18.1,24.9820672],[18.2,24.9827704],[18.3,24.9834459],[18.4,24.984095],[18.5,24.9847187],[18.6,24.9853179],[18.7,24.9858936],[18.8,24.9864467],[18.9,24.9869781],[19,24.9874887],[19.1,24.9879793],[19.2,24.9884506],[19.3,24.9889035],[19.4,24.9893386],[19.5,24.9897566],[19.6,24.9901583],[19.7,24.9905442],[19.8,24.9909149],[19.9,24.9912712],[20,24.9916134]],"c":"force","w":2.6},{"t":"circle","p":[241.2,70,5],"c":"force"},{"t":"text","p":[648,44.1],"s":"α = 10, δ = 0.4","c":"force","size":11,"a":"start"}]}
---
Number of mRNA molecules after a gene is switched on, for two genes with the same steady-state value of $25$ molecules and different degradation constants. The dashed line is the steady-state value; the points show when $90\%$ is reached, after about $11.5$ and $5.8$ minutes.
:::

## Switching a gene on and off {#regolazione}

The classic example of bacterial regulation concerns the genes for the use of lactose.

| Condition | State of the genes | Mechanism |
|---|---|---|
| lactose absent | off | a repressor occupies the promoter |
| lactose present | on | a derivative of lactose detaches the repressor |
| glucose present | barely active | the activator that enhances transcription is missing |
| glucose absent and lactose present | very active | repressor detached and activator present |

The fourth row describes the condition of maximum expression, and the system carries out a two-input logic using two proteins.

| Quantity of the system | Value |
|---|---|
| ratio between the on and off states | 1,000 |
| time for complete switching on | 5-10 min |
| repressor molecules per cell | 10 |
| affinity of the repressor for the promoter | 10⁻¹² mol/L |

The third row is surprising: ten molecules are enough to keep a gene off, because their affinity for the promoter is so high that the probability of finding it free remains minimal.

The laboratory of {{colonia}} uses this system as a positive control: a bacterial strain with working lactose genes is exposed to the sugar and the level of the messenger is measured over time, to check that the chain of analysis works before applying it to the ice samples.

## What it costs to express a gene {#costo}

The energy balance of gene expression is measured in high-energy bonds consumed.

| Process | Bonds consumed |
|---|---|
| addition of a nucleotide to DNA | 2 |
| addition of a nucleotide to RNA | 2 |
| charging of an amino acid on its transfer RNA | 2 |
| addition of an amino acid to the protein chain | 2 |
| checking and correction, on average | 0.5 |

A protein of three hundred amino acids therefore costs about one thousand three hundred and fifty bonds for translation alone, to which are added the two thousand for the transcription of the messenger that encodes it.

| Item in the budget of a growing cell | Fraction of the total energy |
|---|---|
| protein synthesis | 50-60% |
| RNA synthesis | 10-15% |
| DNA replication | 2-3% |
| transport across the membrane | 20% |

The third row surprises those who expect copying the chromosome to be the most expensive operation: the DNA is copied once per division, while proteins are produced continuously and in millions of copies.

The register of the letters uses this table to justify regulation: in a budget where protein synthesis absorbs more than half of the energy, switching off useless genes is the greatest saving that a cell can make.

## Where the path breaks {#interruzioni}

Every stage can fail, and the ways of failing differ from one another.

| Stage | Way of failing | Outcome |
|---|---|---|
| transcription | the polymerase meets a damaged spot in the DNA | incomplete transcript, degraded |
| maturation | an intron stays in the messenger | protein with a foreign stretch |
| export from the nucleus | the messenger is held back | no protein |
| translation | the ribosome stops on a truncated messenger | incomplete chain, blocked ribosome |
| folding | the protein does not reach its active shape | degradation, or an aggregate |

The fourth row describes a failure that requires a dedicated rescue system, because a blocked ribosome is a resource taken away from the cell: in bacteria a hybrid RNA recognises the truncated messengers, frees the ribosome and marks the incomplete chain for degradation.

| Quantity of the rescue system | Value in bacteria |
|---|---|
| truncated messengers per cell cycle | 2-4% of the transcripts |
| ribosomes freed per minute | up to 100 |
| duration of the block without rescue | over one minute |

The existence of a system dedicated to a failure that concerns a few per cent of the transcripts is a clue to how costly the block is.

Aditi Venkataraman concludes the scheme on the wall with the observation that the laboratory uses as a quality criterion: in a degraded sample, the sequences recovered are the short ones, so the distribution of the lengths tells how well the material is preserved even before a single base is read.

## Questions {#esercizi}

::: esercizio The coding chain [base]
A template has the sequence TACGGA. What sequence does the RNA produced have?
>>> soluzione
AUGCCU, that is, the complement of the template with uracil in place of thymine.
:::

::: esercizio The weight of the introns [medio]
A gene of 27,000 pairs gives a mature messenger of 2,600 nucleotides. What fraction is removed?
>>> soluzione
$(27{,}000 - 2600)/27{,}000 = 0.904$, that is, ninety per cent.
:::

::: esercizio The different accuracies [avanzato]
Why does translation tolerate one error every 10⁴ amino acids while replication tolerates one every 10⁹ pairs?
>>> soluzione
Because the consequences of an error are different in nature. A badly translated protein is one molecule among millions of copies of the same protein, it is recognised as defective by the control systems and degraded, so the damage ends with it.
:::
