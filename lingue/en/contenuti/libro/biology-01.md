---
unit: biology-01
titolo: What life is
sottotitolo: Definitions, borderline cases, carbon and liquid water
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §1.3, 1.5, 8.1; J. R. Morris et al., Biology: How Life Works, 2nd ed., §1.2, 1.3, 2.3, 2.4
---

## Before you start {#apertura}

In 1976 two Viking landers came down on Mars with a small biology laboratory on board. They collected soil with a mechanical arm, wetted it with a solution of nutrients labelled with radioactive carbon and measured the gases that came out. In one of the experiments the radioactive gas appeared at once, as if there were microorganisms feeding in the soil, and it was absent when the sample had first been heated to $160\,^\circ\mathrm C$, as is expected if heat kills the organisms. The other experiments gave signals that were weak or difficult to interpret, and the instrument that looked for organic molecules found none. The debate on how to interpret those results is still going on today. The underlying reason is simple to state: to decide whether an experiment has found life we need to know what we are looking for.

This chapter deals with the question from which the whole of astrobiology starts. What distinguishes a living being from a complicated chemical system? Which properties are essential and which are just habits of life on Earth? Why are all known organisms built with carbon, and why do they work in liquid water? And in what conditions of temperature and pressure does water stay liquid on another planet?

::: obiettivi
- list the properties that are usually attributed to living things and recognise the cases that escape each of them;
- compare NASA’s working definition with the definitions based on metabolism, thermodynamics and organisation;
- discuss why viruses, viroids, spores and flames are borderline cases;
- explain with quantitative data why carbon and water are suited to life, and which alternatives are discussed;
- use the phase diagram of water and the Clausius-Clapeyron relation to establish where water can stay liquid;
- list the requirements of a habitable environment.
:::

The chapter uses the ideas of bond and bond energy from the chapter [Covalent bonding and bond energy](unit:chemistry-07), the intermolecular forces from the chapter [Intermolecular forces](unit:chemistry-09) and the changes of state from the chapter [States of matter and transitions](unit:chemistry-11). The sizes of cells are the subject of [Cells, scale and surface](unit:biology-02); the boundary that separates an organism from its environment is treated in [Membranes and protocells](unit:biology-03).

## A difficult and necessary question {#domanda}

In everyday life it seems easy to tell a living being from an inanimate object. A cat is alive, a stone is not; a tree is alive, a wooden table is not. The difficulties begin when we try to say precisely what the judgement is based on. The cat moves, and so does a river. The tree grows, and so does a salt crystal in an evaporating solution. The cat eats and breathes, while a flame also consumes fuel and oxygen and releases waste products.

For the biology of the Earth this difficulty has few practical consequences, because all known organisms share the same chemistry and descend from a common ancestor: it is enough to recognise cells, DNA and proteins. For astrobiology, which looks for life beyond the Earth, the question is central. An organism born on another planet might use molecules different from ours, and a criterion tied too closely to life on Earth might fail to recognise it. A criterion that is too broad, at the other extreme, might mistake a purely chemical process for life, as perhaps happened with one of the Viking experiments.

Three strategies are used to get out of this difficulty. The first consists in listing properties shared by all known living things. The second consists in looking for a short, general definition that captures the essential. The third, more recent, gives up on a definition and looks instead for a general theory of living systems, in the same way as chemistry stopped defining water by its properties when it understood that it is made of molecules of $\mathrm{H_2O}$.

## The properties of living things {#proprieta}

Biology textbooks describe living beings through a set of properties. They are organised into **cells**, bounded by membranes. They have a **metabolism**, that is, a network of chemical reactions with which they transform the energy and the matter taken from the environment. They keep some internal conditions constant, an ability called **homeostasis**. They **grow** and **reproduce**, passing on to their descendants an **information** written in the nucleic acids. They **respond** to stimuli from the environment. Finally, over the generations, populations **evolve**: the fittest variants spread, and new forms arise.

Each property, taken on its own, leaves something out or lets something extra in (figure 1). A flame has a kind of metabolism and grows, and when a spark lights a new fire it seems to reproduce. A crystal grows and, if it breaks, each fragment goes on growing. A mule is certainly alive, and yet it is sterile: it does not reproduce. A bacterial spore can remain for years without any measurable metabolism and then become active again. A virus reproduces and evolves, though only inside a host cell.

::: figura proprieta
{"w":600,"h":305,"items":[{"t":"text","p":[250,34],"s":"metabolism","c":"ax","size":12},{"t":"text","p":[340,34],"s":"growth","c":"ax","size":12},{"t":"text","p":[430,34],"s":"reproduction","c":"ax","size":12},{"t":"text","p":[520,34],"s":"evolution","c":"ax","size":12},{"t":"text","p":[60,76],"s":"bacterium","c":"ax","size":13,"a":"start"},{"t":"line","p":[50,89,570,89],"c":"muted","w":0.6},{"t":"circle","p":[250,72,8],"c":"force2"},{"t":"circle","p":[340,72,8],"c":"force2"},{"t":"circle","p":[430,72,8],"c":"force2"},{"t":"circle","p":[520,72,8],"c":"force2"},{"t":"text","p":[60,110],"s":"flame","c":"ax","size":13,"a":"start"},{"t":"line","p":[50,123,570,123],"c":"muted","w":0.6},{"t":"poly","pts":[[258,106],[257.8,107.6],[257.4,109.1],[256.7,110.4],[255.7,111.7],[254.4,112.7],[253.1,113.4],[251.6,113.8],[250,114],[248.4,113.8],[246.9,113.4],[245.6,112.7],[244.3,111.7],[243.3,110.4],[242.6,109.1],[242.2,107.6],[242,106],[242.2,104.4],[242.6,102.9],[243.3,101.6],[244.3,100.3],[245.6,99.3],[246.9,98.6],[248.4,98.2],[250,98],[251.6,98.2],[253.1,98.6],[254.4,99.3],[255.7,100.3],[256.7,101.6],[257.4,102.9],[257.8,104.4]],"c":"force2","w":2,"close":true},{"t":"circle","p":[340,106,8],"c":"force2"},{"t":"poly","pts":[[438,106],[437.8,107.6],[437.4,109.1],[436.7,110.4],[435.7,111.7],[434.4,112.7],[433.1,113.4],[431.6,113.8],[430,114],[428.4,113.8],[426.9,113.4],[425.6,112.7],[424.3,111.7],[423.3,110.4],[422.6,109.1],[422.2,107.6],[422,106],[422.2,104.4],[422.6,102.9],[423.3,101.6],[424.3,100.3],[425.6,99.3],[426.9,98.6],[428.4,98.2],[430,98],[431.6,98.2],[433.1,98.6],[434.4,99.3],[435.7,100.3],[436.7,101.6],[437.4,102.9],[437.8,104.4]],"c":"force2","w":2,"close":true},{"t":"line","p":[513,106,527,106],"c":"muted","w":2},{"t":"text","p":[60,144],"s":"crystal","c":"ax","size":13,"a":"start"},{"t":"line","p":[50,157,570,157],"c":"muted","w":0.6},{"t":"line","p":[243,140,257,140],"c":"muted","w":2},{"t":"circle","p":[340,140,8],"c":"force2"},{"t":"poly","pts":[[438,140],[437.8,141.6],[437.4,143.1],[436.7,144.4],[435.7,145.7],[434.4,146.7],[433.1,147.4],[431.6,147.8],[430,148],[428.4,147.8],[426.9,147.4],[425.6,146.7],[424.3,145.7],[423.3,144.4],[422.6,143.1],[422.2,141.6],[422,140],[422.2,138.4],[422.6,136.9],[423.3,135.6],[424.3,134.3],[425.6,133.3],[426.9,132.6],[428.4,132.2],[430,132],[431.6,132.2],[433.1,132.6],[434.4,133.3],[435.7,134.3],[436.7,135.6],[437.4,136.9],[437.8,138.4]],"c":"force2","w":2,"close":true},{"t":"line","p":[513,140,527,140],"c":"muted","w":2},{"t":"text","p":[60,178],"s":"virus","c":"ax","size":13,"a":"start"},{"t":"line","p":[50,191,570,191],"c":"muted","w":0.6},{"t":"line","p":[243,174,257,174],"c":"muted","w":2},{"t":"line","p":[333,174,347,174],"c":"muted","w":2},{"t":"poly","pts":[[438,174],[437.8,175.6],[437.4,177.1],[436.7,178.4],[435.7,179.7],[434.4,180.7],[433.1,181.4],[431.6,181.8],[430,182],[428.4,181.8],[426.9,181.4],[425.6,180.7],[424.3,179.7],[423.3,178.4],[422.6,177.1],[422.2,175.6],[422,174],[422.2,172.4],[422.6,170.9],[423.3,169.6],[424.3,168.3],[425.6,167.3],[426.9,166.6],[428.4,166.2],[430,166],[431.6,166.2],[433.1,166.6],[434.4,167.3],[435.7,168.3],[436.7,169.6],[437.4,170.9],[437.8,172.4]],"c":"force2","w":2,"close":true},{"t":"circle","p":[520,174,8],"c":"force2"},{"t":"text","p":[60,212],"s":"mule","c":"ax","size":13,"a":"start"},{"t":"line","p":[50,225,570,225],"c":"muted","w":0.6},{"t":"circle","p":[250,208,8],"c":"force2"},{"t":"circle","p":[340,208,8],"c":"force2"},{"t":"line","p":[423,208,437,208],"c":"muted","w":2},{"t":"line","p":[513,208,527,208],"c":"muted","w":2},{"t":"text","p":[60,246],"s":"spore","c":"ax","size":13,"a":"start"},{"t":"line","p":[50,259,570,259],"c":"muted","w":0.6},{"t":"line","p":[243,242,257,242],"c":"muted","w":2},{"t":"line","p":[333,242,347,242],"c":"muted","w":2},{"t":"poly","pts":[[438,242],[437.8,243.6],[437.4,245.1],[436.7,246.4],[435.7,247.7],[434.4,248.7],[433.1,249.4],[431.6,249.8],[430,250],[428.4,249.8],[426.9,249.4],[425.6,248.7],[424.3,247.7],[423.3,246.4],[422.6,245.1],[422.2,243.6],[422,242],[422.2,240.4],[422.6,238.9],[423.3,237.6],[424.3,236.3],[425.6,235.3],[426.9,234.6],[428.4,234.2],[430,234],[431.6,234.2],[433.1,234.6],[434.4,235.3],[435.7,236.3],[436.7,237.6],[437.4,238.9],[437.8,240.4]],"c":"force2","w":2,"close":true},{"t":"poly","pts":[[528,242],[527.8,243.6],[527.4,245.1],[526.7,246.4],[525.7,247.7],[524.4,248.7],[523.1,249.4],[521.6,249.8],[520,250],[518.4,249.8],[516.9,249.4],[515.6,248.7],[514.3,247.7],[513.3,246.4],[512.6,245.1],[512.2,243.6],[512,242],[512.2,240.4],[512.6,238.9],[513.3,237.6],[514.3,236.3],[515.6,235.3],[516.9,234.6],[518.4,234.2],[520,234],[521.6,234.2],[523.1,234.6],[524.4,235.3],[525.7,236.3],[526.7,237.6],[527.4,238.9],[527.8,240.4]],"c":"force2","w":2,"close":true},{"t":"circle","p":[120,288,6],"c":"force2"},{"t":"text","p":[132,292],"s":"yes","c":"ax","size":11,"a":"start"},{"t":"poly","pts":[[196,288],[195.9,289.2],[195.5,290.3],[195,291.3],[194.2,292.2],[193.3,293],[192.3,293.5],[191.2,293.9],[190,294],[188.8,293.9],[187.7,293.5],[186.7,293],[185.8,292.2],[185,291.3],[184.5,290.3],[184.1,289.2],[184,288],[184.1,286.8],[184.5,285.7],[185,284.7],[185.8,283.8],[186.7,283],[187.7,282.5],[188.8,282.1],[190,282],[191.2,282.1],[192.3,282.5],[193.3,283],[194.2,283.8],[195,284.7],[195.5,285.7],[195.9,286.8]],"c":"force2","w":2,"close":true},{"t":"text","p":[202,292],"s":"only in certain conditions or in a broad sense","c":"ax","size":11,"a":"start"},{"t":"line","p":[450,288,462,288],"c":"muted","w":2},{"t":"text","p":[470,292],"s":"no","c":"ax","size":11,"a":"start"}]}
---
Some properties of living things applied to six cases. The bacterium has them all; every other case has only some of them. No single property separates with certainty what is alive from what is not.
:::

The problem goes beyond philosophy. In his astrochemistry textbook Shaw discusses precisely the case of a candle flame, which on board a spacecraft in weightlessness changes shape and becomes spherical, because without gravity the hot gas does not rise and oxygen arrives only by diffusion. The flame adapts to its environment. Yet nobody considers it alive: it lacks something that the bacterium has, and that the properties in the list describe only indirectly.

## Definitions compared {#definizioni}

### NASA’s working definition {#nasa}

At the beginning of the 1990s a NASA working group on exobiology discussed which criterion to use to recognise life in future missions. The formula that came out of it, quoted by Gerald Joyce in the foreword to a 1994 book on the origins of life, has become the best known in the field.

::: definizione NASA’s working definition
Life is a self-sustaining chemical system capable of Darwinian evolution.
:::

Every word carries weight. *Chemical system* excludes computer programs and any non-material entity. *Self-sustaining* means that the system maintains its own operation, taking energy and matter from the environment without depending on another living system to make it work. *Capable of Darwinian evolution* means that the system stores hereditary information, copies it with small errors and passes it on, so that natural selection can act on the variants. Joyce summed up the idea in one sentence: biology is chemistry with a history.

The definition has two merits. It is short, and it puts evolution at the centre, the property that explains all the others: cells, metabolism and homeostasis are solutions that evolution has found. It also has evident limits. A single individual, a mule or an isolated bacterium, stays the same throughout its life; it is populations that evolve. Moreover the definition is hard to apply to a sample: to check that a system is capable of evolution we would have to observe it for many generations, which is impossible with a lander on another planet.

### Other definitions {#altre}

In 1944 the physicist Erwin Schrödinger, in a book entitled *What Is Life?*, proposed looking at living things from the point of view of thermodynamics. An organism maintains a high degree of internal order in a universe in which entropy tends to increase; it can do so because it is an open system, which imports high-quality energy, for example light or the molecules of food, and exports heat and entropy. The description is correct, although it also holds for a hurricane or a flame.

In 1971 the Hungarian chemist Tibor Gánti described the **chemoton**, an abstract model of a minimal living system formed of three coupled chemical subsystems: an autocatalytic metabolism, which produces its own molecules; a system of templates, which carries the information and copies it; a membrane, which encloses everything and grows with it. The model anticipates very closely the protocells studied in the laboratory today.

In 1973 the Chilean biologists Humberto Maturana and Francisco Varela proposed the notion of **autopoiesis**: a living system is a network of processes that continuously produces its own components, including the boundary that separates it from the environment. The definition puts organisation and metabolism in the foreground, and leaves evolution in the background.

Many definitions are available. In his book *Genesis* the mineralogist Robert Hazen recalls a text on the origins of life whose appendix collected forty-eight of them, by as many scholars, all different. The philosopher Carol Cleland and the astrobiologist Christopher Chyba argued in 2002 that this abundance is a symptom. Before atomic theory, they observe, water was defined by its properties: liquid, transparent, able to dissolve many substances. No list of properties could say what it really was; it was molecular theory that established that water is $\mathrm{H_2O}$. In the same way, a definition of life based on a single example, life on Earth, would in any case be provisional. A general theory of living systems would be needed, and to build it we would need a second example of life, independent of ours.

::: storia The stages of an ancient question
The modern definitions of life are less than a century old, though they rest on older discoveries: the cell theory of the nineteenth century, the discovery of viruses at the end of the same century, the structure of DNA in 1953. Figure 2 summarises the main stages of the debate, up to the giant viruses and the minimal synthetic cell.
:::

::: figura definizioni
{"w":660,"h":200,"items":[{"t":"line","p":[30,120,630,120],"c":"ax","w":2},{"t":"line","p":[70,113,70,127],"c":"ax","w":2},{"t":"text","p":[70,100],"s":"1839","c":"force","size":12},{"t":"text","p":[70,82],"s":"Schwann","c":"ax","size":11},{"t":"text","p":[70,66],"s":"cell theory","c":"muted","size":10},{"t":"line","p":[122,113,122,127],"c":"ax","w":2},{"t":"text","p":[122,146],"s":"1898","c":"force","size":12},{"t":"text","p":[122,164],"s":"Beijerinck","c":"ax","size":11},{"t":"text","p":[122,180],"s":"virus","c":"muted","size":10},{"t":"line","p":[174,113,174,127],"c":"ax","w":2},{"t":"text","p":[174,100],"s":"1944","c":"force","size":12},{"t":"text","p":[174,82],"s":"Schrödinger","c":"ax","size":11},{"t":"text","p":[174,66],"s":"entropy","c":"muted","size":10},{"t":"line","p":[226,113,226,127],"c":"ax","w":2},{"t":"text","p":[226,146],"s":"1953","c":"force","size":12},{"t":"text","p":[226,164],"s":"Watson and Crick","c":"ax","size":11},{"t":"text","p":[226,180],"s":"DNA","c":"muted","size":10},{"t":"line","p":[278,113,278,127],"c":"ax","w":2},{"t":"text","p":[278,100],"s":"1971","c":"force","size":12},{"t":"text","p":[278,82],"s":"Gánti","c":"ax","size":11},{"t":"text","p":[278,66],"s":"chemoton","c":"muted","size":10},{"t":"line","p":[330,113,330,127],"c":"ax","w":2},{"t":"text","p":[330,146],"s":"1973","c":"force","size":12},{"t":"text","p":[330,164],"s":"Maturana and Varela","c":"ax","size":11},{"t":"text","p":[330,180],"s":"autopoiesis","c":"muted","size":10},{"t":"line","p":[382,113,382,127],"c":"ax","w":2},{"t":"text","p":[382,100],"s":"1976","c":"force","size":12},{"t":"text","p":[382,82],"s":"Viking","c":"ax","size":11},{"t":"text","p":[382,66],"s":"tests on Mars","c":"muted","size":10},{"t":"line","p":[434,113,434,127],"c":"ax","w":2},{"t":"text","p":[434,146],"s":"1994","c":"force","size":12},{"t":"text","p":[434,164],"s":"Joyce","c":"ax","size":11},{"t":"text","p":[434,180],"s":"NASA definition","c":"muted","size":10},{"t":"line","p":[486,113,486,127],"c":"ax","w":2},{"t":"text","p":[486,100],"s":"2002","c":"force","size":12},{"t":"text","p":[486,82],"s":"Cleland and Chyba","c":"ax","size":11},{"t":"text","p":[486,66],"s":"theory of life","c":"muted","size":10},{"t":"line","p":[538,113,538,127],"c":"ax","w":2},{"t":"text","p":[538,146],"s":"2003","c":"force","size":12},{"t":"text","p":[538,164],"s":"La Scola","c":"ax","size":11},{"t":"text","p":[538,180],"s":"mimivirus","c":"muted","size":10},{"t":"line","p":[590,113,590,127],"c":"ax","w":2},{"t":"text","p":[590,100],"s":"2016","c":"force","size":12},{"t":"text","p":[590,82],"s":"JCVI-syn3.0","c":"ax","size":11},{"t":"text","p":[590,66],"s":"minimal cell","c":"muted","size":10}]}
---
Some stages in the search for a definition of life. The dates are laid out in order, without respecting the scale of times.
:::

## Borderline cases {#limiti}

Borderline cases are valuable because they put definitions to the test. Four are discussed most often.

**Viruses** are formed of a nucleic acid, DNA or RNA, enclosed in a protein coat and sometimes in a membrane. Outside a cell they have no metabolism; they produce no energy and build no molecules. Inside a host cell they use its ribosomes and enzymes to make thousands of copies of themselves, with errors that allow evolution. By NASA’s definition a virus is not self-sustaining, and is therefore not alive; by other definitions, centred on information and evolution, it is. The discovery of **giant viruses** has blurred the boundary still further. The mimivirus, described in 2003 in an amoeba, has particles almost as large as a small bacterium and a genome of $1{,}181{,}404$ base pairs, more than double that of the minimal synthetic cell JCVI-syn3.0, with genes for some components of protein translation. It has no ribosomes, however, and without a host cell it stays inert.

**Viroids** are even simpler: small rings of RNA of a few hundred nucleotides, without any coat and without genes for proteins, which infect plants and have themselves copied by the enzymes of the cell. **Prions** are misfolded proteins that induce other copies of the same protein to take on the wrong shape: they propagate a shape, without a nucleic acid.

**Spores** and organisms in **cryptobiosis** are the opposite case: certainly alive, while for long periods they lack any measurable activity. The spores of many bacteria survive years of drying, heat and even the vacuum of space; tardigrades, small animals usually less than a millimetre long, dry out almost completely and come back to life when they return to water. In these states life is a possibility preserved in the structure, more than a process in progress.

::: nota Alive, dead, never lived
A dead organism and an object that has never been alive are different things. A bacterium just killed by heat still has its membrane, DNA and proteins, although it has lost the dynamic organisation that kept them working. For an astrobiologist the distinction is important: traces of past life, such as fossils or molecules produced only by organisms, can bear witness to life even in a place where nothing lives any more today.
:::

## The elements of life {#elementi}

Of the ninety and more kinds of atoms present in nature, life regularly uses little more than twenty. Six are the main constituents of biological molecules: carbon, hydrogen, oxygen, nitrogen, phosphorus and sulfur, often remembered with the abbreviation CHNOPS. Carbon forms the skeleton of organic molecules; hydrogen and oxygen are found everywhere, including the water that fills cells; nitrogen is in the amino acids and in the bases of the nucleic acids; phosphorus in the nucleotides, in ATP and in the phospholipids of membranes; sulfur in two amino acids and in many cofactors. Other elements are needed in smaller quantities: sodium, potassium, calcium, magnesium and chlorine as dissolved ions; iron, copper, zinc, manganese, molybdenum and a few others at the centre of many enzymes.

Morris and co-workers point out that, if the water is removed from a human cell, just four elements, carbon, oxygen, hydrogen and nitrogen, make up $94\%$ of its mass, and the most abundant is carbon. With the water included, the human body contains by mass about $65\%$ oxygen, $18.5\%$ carbon, $9.5\%$ hydrogen, $3.2\%$ nitrogen, $1.5\%$ calcium and $1.0\%$ phosphorus.

The comparison with the Earth’s crust is instructive (figure 3). The rocks on which we live are made above all of oxygen ($46.1\%$ by mass) and silicon ($28.2\%$), followed by aluminium, iron, calcium, sodium, magnesium and potassium. Carbon is barely $0.02\%$ of the crust, nitrogen $0.0019\%$. In the human body carbon is therefore concentrated by a factor of about

$$\frac{18.5\%}{0.02\%}\simeq925$$

with respect to the rocks, and nitrogen by almost two thousand. Silicon, the second element of the crust, appears in organisms only in traces, with exceptions such as the silica shells of diatoms or the spicules of some sponges, where it plays a mineral role.

::: figura elementi
{"w":600,"h":295,"items":[{"t":"axes","o":[90,260],"x":[500,""],"y":[225,"log₁₀(% by mass)"],"sx":66,"sy":44,"xt":[],"yt":[[0,"−3"],[1,"−2"],[2,"−1"],[3,"0"],[4,"1"],[5,"2"]]},{"t":"rect","p":[108.5,54.8,19.8,205.2],"c":"muted","r":2},{"t":"rect","p":[130.9,48.2,19.8,211.8],"c":"force2","r":2},{"t":"text","p":[129.6,280],"s":"O","c":"ax","size":13},{"t":"rect","p":[174.5,64.2,19.8,195.8],"c":"muted","r":2},{"t":"text","p":[206.8,252],"s":"traces","c":"force2","size":10},{"t":"text","p":[195.6,280],"s":"Si","c":"ax","size":13},{"t":"rect","p":[240.5,202.8,19.8,57.2],"c":"muted","r":2},{"t":"rect","p":[262.9,72.2,19.8,187.8],"c":"force2","r":2},{"t":"text","p":[261.6,280],"s":"C","c":"ax","size":13},{"t":"rect","p":[306.5,165.6,19.8,94.4],"c":"muted","r":2},{"t":"rect","p":[328.9,85,19.8,175],"c":"force2","r":2},{"t":"text","p":[327.6,280],"s":"H","c":"ax","size":13},{"t":"rect","p":[372.5,247.7,19.8,12.3],"c":"muted","r":2},{"t":"rect","p":[394.9,105.8,19.8,154.2],"c":"force2","r":2},{"t":"text","p":[393.6,280],"s":"N","c":"ax","size":13},{"t":"rect","p":[438.5,100.8,19.8,159.2],"c":"muted","r":2},{"t":"rect","p":[460.9,120.3,19.8,139.7],"c":"force2","r":2},{"t":"text","p":[459.6,280],"s":"Ca","c":"ax","size":13},{"t":"rect","p":[504.5,171.1,19.8,88.9],"c":"muted","r":2},{"t":"rect","p":[526.9,128,19.8,132],"c":"force2","r":2},{"t":"text","p":[525.6,280],"s":"P","c":"ax","size":13},{"t":"rect","p":[380,24,14,12],"c":"muted","r":2},{"t":"text","p":[400,34],"s":"Earth’s crust","c":"ax","size":11,"a":"start"},{"t":"rect","p":[380,44,14,12],"c":"force2","r":2},{"t":"text","p":[400,54],"s":"human body","c":"ax","size":11,"a":"start"}]}
---
Abundance by mass of some elements in the Earth’s crust and in the human body, on a logarithmic scale. Carbon and nitrogen, rare in the rocks, are among the main constituents of living things; silicon, extremely abundant in the crust, is present in living things only in traces.
:::

Life, then, is far from an ordinary sample of the matter of the planet. Its proportions are more like those of the cosmos. In the Sun, and in the universe in general, after hydrogen and helium the most abundant elements are oxygen, carbon, neon and nitrogen; by number of atoms carbon is about eight times more common than silicon. Carbon and nitrogen are scarce in the rocks of the Earth because, in the nebula from which the inner planets formed, they were found mainly in volatile molecules such as carbon monoxide, methane, molecular nitrogen and ammonia, which did not condense into the solids near the Sun. Where these elements come from and how the first organic molecules formed in space is the subject of the chapter [Elements and molecules of life in space](unit:biology-04).

## Why carbon {#carbonio}

Carbon has four valence electrons and forms four covalent bonds, arranged in space towards the vertices of a tetrahedron with angles of about $109.5^\circ$. It can bond to itself forming chains that are long, branched or closed into rings, and it can form double and triple bonds. It bonds with comparable strength to hydrogen, oxygen, nitrogen and sulfur. From these properties comes a variety of compounds without equal in the chemistry of the other elements. The great majority of known substances contain carbon, and with the same atoms different molecules can be built, the isomers, which differ in the arrangement of the atoms. A particular type of isomerism, that of molecules which are mirror images of each other, has deep consequences for life and is treated in the chapter [Chirality and homochirality](unit:biology-06).

Bond energies help us to understand why carbon lends itself so well (figure 4). The carbon-carbon bond, about $348\un{kJ/mol}$, is almost as strong as the carbon-oxygen bond, about $358\un{kJ/mol}$, and comparable with the carbon-hydrogen bond, about $413\un{kJ/mol}$. A chain of carbon atoms, therefore, has no enormous drive to turn into bonds with oxygen or with water; the reactions that break or form carbon bonds are slow in the absence of catalysts and can be controlled by enzymes. In the presence of oxygen organic molecules are in any case thermodynamically unstable, and in burning they release energy: the fact that they last depends on the slowness of the reactions, and it is precisely this slowness that life exploits.

::: figura legami
{"w":600,"h":285,"items":[{"t":"axes","o":[90,250],"x":[470,""],"y":[225,"energy (kJ/mol)"],"sx":1,"sy":0.42,"xt":[],"yt":[[0,"0"],[100,"100"],[200,"200"],[300,"300"],[400,"400"],[500,"500"]]},{"t":"rect","p":[132,103.8,44,146.2],"c":"force2","r":2},{"t":"text","p":[154,95.8],"s":"348","c":"force2","size":12},{"t":"rect","p":[184,155.1,44,94.9],"c":"force4","r":2},{"t":"text","p":[206,147.1],"s":"226","c":"force4","size":12},{"t":"text","p":[180,270],"s":"X–X","c":"ax","size":13},{"t":"rect","p":[282,76.5,44,173.5],"c":"force2","r":2},{"t":"text","p":[304,68.5],"s":"413","c":"force2","size":12},{"t":"rect","p":[334,114.3,44,135.7],"c":"force4","r":2},{"t":"text","p":[356,106.3],"s":"323","c":"force4","size":12},{"t":"text","p":[330,270],"s":"X–H","c":"ax","size":13},{"t":"rect","p":[432,99.6,44,150.4],"c":"force2","r":2},{"t":"text","p":[454,91.6],"s":"358","c":"force2","size":12},{"t":"rect","p":[484,95.4,44,154.6],"c":"force4","r":2},{"t":"text","p":[506,87.4],"s":"368","c":"force4","size":12},{"t":"text","p":[480,270],"s":"X–O","c":"ax","size":13},{"t":"rect","p":[420,24,14,12],"c":"force2","r":2},{"t":"text","p":[440,34],"s":"X = carbon","c":"ax","size":11,"a":"start"},{"t":"rect","p":[420,44,14,12],"c":"force4","r":2},{"t":"text","p":[440,54],"s":"X = silicon","c":"ax","size":11,"a":"start"}]}
---
Average bond energies for carbon and for silicon, in kJ/mol. For carbon the bonds with itself, with hydrogen and with oxygen have similar strengths; for silicon the bond with oxygen is much stronger than the bond with itself.
:::

There is then a decisive difference in the products of oxidation. Fully oxidised carbon is carbon dioxide, a gas that dissolves in water, enters cells and can be reduced again by photosynthesis: carbon circulates among the atmosphere, the oceans and living things. Fully oxidised silicon is silica, $\mathrm{SiO_2}$, a solid in which every silicon atom is bonded to four oxygen atoms in a three-dimensional lattice: silica melts above $1700\,^\circ\mathrm C$. Oxidised silicon leaves the cycle and remains locked in the rocks.

### Silicon, an alternative? {#silicio}

Silicon lies below carbon in the periodic table, also has four valence electrons and forms four bonds. For this reason it is the most quoted candidate for an alternative biochemistry. The data, however, count against it. The silicon-silicon bond, about $226\un{kJ/mol}$, is much weaker than the silicon-oxygen bond, which in tables ranges from about $370$ to about $450\un{kJ/mol}$ depending on the compound. Chains of silicon and hydrogen, the silanes, react with water and with oxygen: the simplest, $\mathrm{SiH_4}$, ignites spontaneously in air. Silicon forms double bonds with difficulty: the first stable compound with a silicon-silicon double bond was prepared only in 1981, and it requires bulky groups that protect the bond. Finally the silicon atom, which is larger, binds up to six atoms, and its compounds tend to form solid lattices rather than discrete molecules.

Chains in which silicon and oxygen alternate, the silicones, are stable and versatile, though they are industrial synthetic materials; in nature silicon bonded to oxygen forms minerals. A systematic analysis published in 2020 by Petkowski, Bains and Seager concludes that in no environment is a life based mainly on silicon chemistry a plausible hypothesis: in the presence of water silicon almost always ends up as silica, and only in very cold, water-free solvents could it have, at most, a role alongside carbon. Life on Earth, after all, has had at its disposal for four billion years a crust extremely rich in silicon and has never used it to build molecules; no known natural organism forms bonds between carbon and silicon, even though in 2016 an enzyme modified in the laboratory by directed evolution learned to form them.

::: nota Carbon and information
A less evident property of carbon is its ability to form long, stable polymers in which the order of the units carries information, as in nucleic acids and proteins. NASA’s definition asks for a system capable of Darwinian evolution, and unlimited evolution requires a way of writing and copying an enormous number of variants. With carbon this is possible; no other known element offers the same combination of variety and stability.
:::

## Water, the solvent of life {#acqua}

A bacterial cell is about $70\%$ water. All known organisms need liquid water to be active, and the search for life in the solar system is guided, first of all, by the search for liquid water. What makes it so suitable?

The water molecule is bent, with an angle of about $104.5^\circ$ between the two O–H bonds, and oxygen attracts electrons more than hydrogen does. The molecule is therefore **polar**: it has a partial negative charge on the oxygen and partial positive charges on the hydrogens. Between neighbouring molecules **hydrogen bonds** form, attractions between the hydrogen of one molecule and the oxygen of another, strong enough to hold the liquid together and weak enough to break and form again continuously.

From here come the properties that matter for life.

- Water dissolves ions and polar molecules well. Its dielectric constant, about $78$ at $25\,^\circ\mathrm C$, reduces the attraction between opposite charges by almost eighty times, and salts separate into ions surrounded by water molecules.
- Non-polar substances, by contrast, are excluded from water and tend to gather together. This **hydrophobic effect** makes proteins fold and makes membranes assemble spontaneously, as we see in the chapter [Membranes and protocells](unit:biology-03).
- Water has a high specific heat, $4.18\un{J/(g\,K)}$: heating a gram of water by one kelvin takes more energy than for almost any other common liquid. Oceans, lakes and cells change temperature slowly.
- The enthalpy of vaporisation is large: $40.7\un{kJ/mol}$ at $100\,^\circ\mathrm C$ and $44.0\un{kJ/mol}$ at $25\,^\circ\mathrm C$, that is, about $2.44\un{kJ}$ per gram at room temperature. The evaporation of sweat or the transpiration of leaves removes a great deal of heat with little water.
- At the Earth’s atmospheric pressure water is liquid over a range of a hundred kelvin, from $0$ to $100\,^\circ\mathrm C$, a range that is wide and lies exactly where the Earth finds itself thanks to its distance from the Sun.
- Water takes part in the reactions of life. Many biological polymers form by condensation, that is, by releasing a water molecule, and are broken by hydrolysis, that is, by consuming one.

The last property also has a downside. In water hydrolysis reactions are favoured, and a polymer such as RNA tends to break. For the chemistry of the origins this is a serious problem, sometimes called the water paradox: life needs water, and yet water hinders the formation of the polymers on which life depends. Many hypotheses on the origins, discussed in the chapters [Miller-Urey and prebiotic synthesis](unit:biology-07) and [The RNA world](unit:biology-10), propose environments in which water comes and goes, such as pools that dry up and fill again.

### Ice floats {#ghiaccio}

Almost all substances are denser in the solid state than in the liquid state. Water is an exception. In ice every molecule forms four hydrogen bonds arranged in a tetrahedron, in an open lattice full of empty spaces; the density of ice at $0\,^\circ\mathrm C$ is $0.9167\un{g/cm^3}$, about $8\%$ less than that of liquid water, and water that freezes increases in volume by about $9\%$. The liquid also behaves in an unusual way: cooled below about $4\,^\circ\mathrm C$, it expands instead of contracting (figure 5).

::: figura densita
{"w":640,"h":300,"items":[{"t":"axes","o":[100,260],"x":[520,"temperature (°C)"],"y":[230,"density (g/cm³)"],"sx":18,"sy":100000,"xt":[[0,"0"],[4,"4"],[8,"8"],[12,"12"],[16,"16"],[20,"20"]],"yt":[[0,"0.9980"],[0.0005,"0.9985"],[0.001,"0.9990"],[0.0015,"0.9995"],[0.002,"1.0000"]]},{"t":"plot","o":[100,260],"sx":18,"sy":100000,"pts":[[0,0.0018395],[0.1,0.0018462],[0.2,0.0018528],[0.3,0.0018591],[0.4,0.0018653],[0.5,0.0018713],[0.6,0.0018771],[0.7,0.0018827],[0.8,0.0018882],[0.9,0.0018934],[1,0.0018985],[1.1,0.0019034],[1.2,0.0019082],[1.3,0.0019128],[1.4,0.0019172],[1.5,0.0019214],[1.6,0.0019254],[1.7,0.0019293],[1.8,0.001933],[1.9,0.0019365],[2,0.0019399],[2.1,0.0019431],[2.2,0.0019461],[2.3,0.0019489],[2.4,0.0019516],[2.5,0.0019541],[2.6,0.0019565],[2.7,0.0019587],[2.8,0.0019607],[2.9,0.0019625],[3,0.0019642],[3.1,0.0019657],[3.2,0.0019671],[3.3,0.0019682],[3.4,0.0019693],[3.5,0.0019701],[3.6,0.0019708],[3.7,0.0019714],[3.8,0.0019717],[3.9,0.0019719],[4,0.001972],[4.1,0.0019719],[4.2,0.0019716],[4.3,0.0019712],[4.4,0.0019706],[4.5,0.0019699],[4.6,0.001969],[4.7,0.0019679],[4.8,0.0019667],[4.9,0.0019653],[5,0.0019638],[5.1,0.0019621],[5.2,0.0019603],[5.3,0.0019583],[5.4,0.0019562],[5.5,0.0019539],[5.6,0.0019515],[5.7,0.0019489],[5.8,0.0019461],[5.9,0.0019432],[6,0.0019402],[6.1,0.001937],[6.2,0.0019336],[6.3,0.0019301],[6.4,0.0019265],[6.5,0.0019227],[6.6,0.0019187],[6.7,0.0019146],[6.8,0.0019104],[6.9,0.001906],[7,0.0019015],[7.1,0.0018968],[7.2,0.001892],[7.3,0.001887],[7.4,0.0018819],[7.5,0.0018767],[7.6,0.0018713],[7.7,0.0018657],[7.8,0.00186],[7.9,0.0018542],[8,0.0018482],[8.1,0.0018421],[8.2,0.0018359],[8.3,0.0018295],[8.4,0.0018229],[8.5,0.0018163],[8.6,0.0018095],[8.7,0.0018025],[8.8,0.0017954],[8.9,0.0017882],[9,0.0017808],[9.1,0.0017733],[9.2,0.0017657],[9.3,0.0017579],[9.4,0.00175],[9.5,0.0017419],[9.6,0.0017337],[9.7,0.0017254],[9.8,0.001717],[9.9,0.0017084],[10,0.0016996],[10.1,0.0016908],[10.2,0.0016818],[10.3,0.0016727],[10.4,0.0016634],[10.5,0.001654],[10.6,0.0016445],[10.7,0.0016348],[10.8,0.001625],[10.9,0.0016151],[11,0.0016051],[11.1,0.0015949],[11.2,0.0015846],[11.3,0.0015741],[11.4,0.0015636],[11.5,0.0015529],[11.6,0.001542],[11.7,0.0015311],[11.8,0.00152],[11.9,0.0015088],[12,0.0014974],[12.1,0.001486],[12.2,0.0014744],[12.3,0.0014627],[12.4,0.0014508],[12.5,0.0014388],[12.6,0.0014267],[12.7,0.0014145],[12.8,0.0014022],[12.9,0.0013897],[13,0.0013771],[13.1,0.0013644],[13.2,0.0013515],[13.3,0.0013386],[13.4,0.0013255],[13.5,0.0013123],[13.6,0.0012989],[13.7,0.0012855],[13.8,0.0012719],[13.9,0.0012582],[14,0.0012444],[14.1,0.0012305],[14.2,0.0012164],[14.3,0.0012022],[14.4,0.0011879],[14.5,0.0011735],[14.6,0.001159],[14.7,0.0011443],[14.8,0.0011295],[14.9,0.0011146],[15,0.0010996],[15.1,0.0010845],[15.2,0.0010692],[15.3,0.0010539],[15.4,0.0010384],[15.5,0.0010228],[15.6,0.0010071],[15.7,0.0009912],[15.8,0.0009753],[15.9,0.0009592],[16,0.000943],[16.1,0.0009267],[16.2,0.0009103],[16.3,0.0008938],[16.4,0.0008772],[16.5,0.0008604],[16.6,0.0008435],[16.7,0.0008266],[16.8,0.0008095],[16.9,0.0007923],[17,0.0007749],[17.1,0.0007575],[17.2,0.00074],[17.3,0.0007223],[17.4,0.0007045],[17.5,0.0006866],[17.6,0.0006687],[17.7,0.0006506],[17.8,0.0006323],[17.9,0.000614],[18,0.0005956],[18.1,0.000577],[18.2,0.0005584],[18.3,0.0005396],[18.4,0.0005208],[18.5,0.0005018],[18.6,0.0004827],[18.7,0.0004635],[18.8,0.0004442],[18.9,0.0004248],[19,0.0004052],[19.1,0.0003856],[19.2,0.0003659],[19.3,0.000346],[19.4,0.0003261],[19.5,0.000306],[19.6,0.0002859],[19.7,0.0002656],[19.8,0.0002452],[19.9,0.0002247],[20,0.0002041]],"c":"force2","w":2.6},{"t":"circle","p":[171.6,62.8,5],"c":"force"},{"t":"text","p":[181.6,54.8],"s":"maximum at 4 °C","c":"force","size":12,"a":"start"}]}
---
Density of liquid water between $0$ and $20\,^\circ\mathrm C$ at atmospheric pressure. The maximum, at about $4\,^\circ\mathrm C$, is $0.99997\un{g/cm^3}$. Ice, with $0.9167\un{g/cm^3}$, would be much lower, off the scale of the graph.
:::

The consequences for life are great. In winter the water of a lake cools at the surface and sinks until the whole lake is at about $4\,^\circ\mathrm C$; then the colder water stays at the top and freezes, and the layer of ice insulates the water below, which remains liquid. If ice sank, the lakes and seas of the cold regions would freeze from the bottom and could become blocks of ice. The same principle allows, on the icy moons of Jupiter and Saturn, the existence of liquid oceans under a crust of ice, as we see in [Europa and the oceans under the ice](unit:biology-28) and in [Enceladus and its plumes](unit:biology-29).

By Archimedes’ principle the fraction of a block of ice that stays submerged is equal to the ratio between the density of the ice and that of the liquid. In sea water, with density $1.025\un{g/cm^3}$,

$$\frac{0.9167}{1.025}\simeq0.894,$$

that is, about $89\%$ of an iceberg lies below the surface.

## Other possible solvents {#solventi}

Shaw observes that the solvent of life must probably be a liquid, because in a liquid molecules meet, react and move with a speed impossible in solids and with concentrations impossible in gases, while it need not necessarily be water. What other liquids could life find on other worlds?

**Ammonia**, $\mathrm{NH_3}$, is polar and forms hydrogen bonds, dissolves many salts and is abundant in the outer planets. At a pressure of one atmosphere it is liquid between $-77.7$ and $-33.3\,^\circ\mathrm C$, a range of $44.4\un{K}$; at higher pressures the range widens. Ammonia ice, however, sinks in the liquid, and in ammonia the solvophobic effect that in water makes membranes assemble is much weaker.

**Methane** and **ethane** are non-polar and dissolve neither ions nor polar molecules; on the other hand they dissolve other non-polar molecules well. At a pressure of one atmosphere methane is liquid over a range of just $21\un{K}$, between $90.7$ and $111.7\un{K}$, ethane over a range of $94.2\un{K}$, between $90.4$ and $184.6\un{K}$. On the surface of Titan, Saturn’s large moon, the temperature is about $94\un{K}$ and the pressure about $147\un{kPa}$: methane and ethane form lakes and seas, methane rains down and the rivers carve valleys in the water ice, as hard as rock at that temperature. Whether life is possible in a solvent like this is the question of the chapter [Titan, chemistry without water](unit:biology-30).

Other candidates discussed are **methanol** and other alcohols, liquid over very wide ranges, concentrated **sulfuric acid**, which forms the clouds of Venus, **liquid nitrogen**, at even lower temperatures, and **formamide**, which many scholars of prebiotic chemistry consider a solvent in which the bases of the nucleic acids form easily. Figure 6 compares the ranges in which some of these liquids exist at a pressure of one atmosphere.

::: figura solventi
{"w":600,"h":305,"items":[{"t":"arrow","p":[110,250,560,250],"c":"ax","w":1.6,"head":9},{"t":"text","p":[335,294],"s":"temperature (K)","c":"ax","size":14},{"t":"line","p":[110,250,110,255],"c":"ax","w":1.6},{"t":"text","p":[110,270],"s":"50","c":"muted","size":12},{"t":"line","p":[170,250,170,255],"c":"ax","w":1.6},{"t":"text","p":[170,270],"s":"100","c":"muted","size":12},{"t":"line","p":[230,250,230,255],"c":"ax","w":1.6},{"t":"text","p":[230,270],"s":"150","c":"muted","size":12},{"t":"line","p":[290,250,290,255],"c":"ax","w":1.6},{"t":"text","p":[290,270],"s":"200","c":"muted","size":12},{"t":"line","p":[350,250,350,255],"c":"ax","w":1.6},{"t":"text","p":[350,270],"s":"250","c":"muted","size":12},{"t":"line","p":[410,250,410,255],"c":"ax","w":1.6},{"t":"text","p":[410,270],"s":"300","c":"muted","size":12},{"t":"line","p":[470,250,470,255],"c":"ax","w":1.6},{"t":"text","p":[470,270],"s":"350","c":"muted","size":12},{"t":"line","p":[530,250,530,255],"c":"ax","w":1.6},{"t":"text","p":[530,270],"s":"400","c":"muted","size":12},{"t":"rect","p":[125.8,37,17.1,18],"c":"force3","r":3},{"t":"text","p":[102,50],"s":"nitrogen","c":"ax","size":12,"a":"end"},{"t":"text","p":[168.8,50],"s":"14.2 K","c":"muted","size":11,"a":"start"},{"t":"rect","p":[158.8,71,25.2,18],"c":"force3","r":3},{"t":"text","p":[102,84],"s":"methane","c":"ax","size":12,"a":"end"},{"t":"text","p":[190,84],"s":"21.0 K","c":"muted","size":11,"a":"start"},{"t":"rect","p":[158.4,105,113,18],"c":"force3","r":3},{"t":"text","p":[102,118],"s":"ethane","c":"ax","size":12,"a":"end"},{"t":"text","p":[277.5,118],"s":"94.2 K","c":"muted","size":11,"a":"start"},{"t":"rect","p":[284.5,139,53.3,18],"c":"force3","r":3},{"t":"text","p":[102,152],"s":"ammonia","c":"ax","size":12,"a":"end"},{"t":"text","p":[343.8,152],"s":"44.4 K","c":"muted","size":11,"a":"start"},{"t":"rect","p":[260.7,173,194.8,18],"c":"force3","r":3},{"t":"text","p":[102,186],"s":"methanol","c":"ax","size":12,"a":"end"},{"t":"text","p":[461.4,186],"s":"162.3 K","c":"muted","size":11,"a":"start"},{"t":"rect","p":[377.8,207,120,18],"c":"force2","r":3},{"t":"text","p":[102,220],"s":"water","c":"ax","size":12,"a":"end"},{"t":"text","p":[503.8,220],"s":"100.0 K","c":"muted","size":11,"a":"start"},{"t":"line","p":[162.8,30,162.8,250],"c":"accent","w":1.2,"dash":true},{"t":"text","p":[162.8,24],"s":"Titan","c":"accent","size":11},{"t":"line","p":[395.6,30,395.6,250],"c":"accent","w":1.2,"dash":true},{"t":"text","p":[395.6,24],"s":"Earth","c":"accent","size":11}]}
---
Temperature range in which some solvents are liquid at a pressure of $101.3\un{kPa}$. The dashed lines show the average temperature of the surface of Titan and that of the Earth.
:::

An important criterion for assessing a solvent is temperature itself. At $94\un{K}$ chemical reactions are much slower than at $300\un{K}$, because very few molecules have the energy to overcome the activation barriers. For a reaction with an activation energy of $50\un{kJ/mol}$, the Arrhenius law gives a slowing by a factor of about $10^{19}$ on going from $300$ to $94\un{K}$. A biochemistry in the cold would have to use reactions with much lower barriers, or be content with very long times.

## When water is liquid: the phase diagram {#fasi}

Whether water is liquid depends on temperature and pressure together. The **phase diagram** summarises this dependence (figure 7): every point of the plane represents a pair of values of temperature and pressure, and the lines separate the regions in which ice, liquid or vapour is stable. The diagram of water has three reference points.

- The **triple point**, at $273.16\un{K}$ ($0.01\,^\circ\mathrm C$) and $611.657\un{Pa}$, is the only condition in which ice, liquid and vapour coexist in equilibrium. Below this pressure liquid water is unstable at any temperature, and heated ice passes directly to vapour, that is, it sublimes.
- The **critical point**, at $647.096\un{K}$ ($373.946\,^\circ\mathrm C$) and $22.064\un{MPa}$, is the end of the line that separates liquid and vapour. Beyond this point the two phases can no longer be told apart and we speak of a supercritical fluid.
- The **boiling line**, which goes from the triple point to the critical point, gives for each temperature the vapour pressure of the liquid, that is, the pressure of the vapour in equilibrium with liquid water. Water boils when its vapour pressure equals the external pressure.

::: figura fasi
{"w":680,"h":330,"items":[{"t":"axes","o":[90,290],"x":[560,"temperature (K)"],"y":[265,"log₁₀(p / Pa)"],"sx":0.72,"sy":28,"xt":[[50,"200"],[150,"300"],[250,"400"],[350,"500"],[450,"600"],[550,"700"]],"yt":[[0,"−1"],[1,"0"],[3,"2"],[5,"4"],[7,"6"],[9,"8"]]},{"t":"plot","o":[90,290],"sx":0.72,"sy":28,"pts":[[47,0.0081707],[48.26933,0.0947875],[49.53867,0.1803135],[50.808,0.264769],[52.07733,0.3481739],[53.34667,0.4305473],[54.616,0.5119081],[55.88533,0.5922748],[57.15467,0.6716651],[58.424,0.7500967],[59.69333,0.8275865],[60.96267,0.9041512],[62.232,0.9798072],[63.50133,1.0545702],[64.77067,1.1284558],[66.04,1.2014791],[67.30933,1.273655],[68.57867,1.3449979],[69.848,1.4155219],[71.11733,1.4852409],[72.38667,1.5541683],[73.656,1.6223174],[74.92533,1.689701],[76.19467,1.7563318],[77.464,1.8222221],[78.73333,1.887384],[80.00267,1.9518292],[81.272,2.0155694],[82.54133,2.0786157],[83.81067,2.1409794],[85.08,2.2026711],[86.34933,2.2637015],[87.61867,2.3240809],[88.888,2.3838196],[90.15733,2.4429273],[91.42667,2.501414],[92.696,2.559289],[93.96533,2.6165617],[95.23467,2.6732413],[96.504,2.7293368],[97.77333,2.7848568],[99.04267,2.83981],[100.312,2.8942048],[101.58133,2.9480495],[102.85067,3.0013522],[104.12,3.0541208],[105.38933,3.1063631],[106.65867,3.1580867],[107.928,3.209299],[109.19733,3.2600075],[110.46667,3.3102193],[111.736,3.3599415],[113.00533,3.409181],[114.27467,3.4579446],[115.544,3.5062389],[116.81333,3.5540704],[118.08267,3.6014457],[119.352,3.648371],[120.62133,3.6948524],[121.89067,3.7408961],[123.16,3.786508]],"c":"force3","w":2.4},{"t":"plot","o":[90,290],"sx":0.72,"sy":28,"pts":[[123.16,3.786508],[126.27613,3.8835984],[129.39227,3.9782488],[132.5084,4.0705447],[135.62453,4.1605682],[138.74067,4.2483971],[141.8568,4.3341062],[144.97293,4.4177667],[148.08907,4.4994467],[151.2052,4.5792115],[154.32133,4.6571235],[157.43747,4.7332425],[160.5536,4.8076257],[163.66973,4.8803282],[166.78587,4.9514027],[169.902,5.0208999],[173.01813,5.0888684],[176.13427,5.155355],[179.2504,5.2204048],[182.36653,5.2840611],[185.48267,5.3463656],[188.5988,5.4073585],[191.71493,5.4670785],[194.83107,5.5255629],[197.9472,5.5828477],[201.06333,5.6389678],[204.17947,5.6939565],[207.2956,5.7478463],[210.41173,5.8006685],[213.52787,5.8524532],[216.644,5.9032295],[219.76013,5.9530257],[222.87627,6.001869],[225.9924,6.0497858],[229.10853,6.0968014],[232.22467,6.1429406],[235.3408,6.1882272],[238.45693,6.2326841],[241.57307,6.2763338],[244.6892,6.3191978],[247.80533,6.3612971],[250.92147,6.4026517],[254.0376,6.4432814],[257.15373,6.483205],[260.26987,6.522441],[263.386,6.5610072],[266.50213,6.5989208],[269.61827,6.6361984],[272.7344,6.6728563],[275.85053,6.7089103],[278.96667,6.7443753],[282.0828,6.7792663],[285.19893,6.8135976],[288.31507,6.8473829],[291.4312,6.8806358],[294.54733,6.9133692],[297.66347,6.9455959],[300.7796,6.9773282],[303.89573,7.0085779],[307.01187,7.0393566],[310.128,7.0696756],[313.24413,7.0995458],[316.36027,7.1289778],[319.4764,7.1579819],[322.59253,7.1865681],[325.70867,7.2147461],[328.8248,7.2425255],[331.94093,7.2699153],[335.05707,7.2969246],[338.1732,7.323562],[341.28933,7.3498361],[344.40547,7.375755],[347.5216,7.4013268],[350.63773,7.4265593],[353.75387,7.4514601],[356.87,7.4760368],[359.98613,7.5002964],[363.10227,7.524246],[366.2184,7.5478927],[369.33453,7.571243],[372.45067,7.5943035],[375.5668,7.6170808],[378.68293,7.639581],[381.79907,7.6618102],[384.9152,7.6837746],[388.03133,7.7054799],[391.14747,7.726932],[394.2636,7.7481365],[397.37973,7.769099],[400.49587,7.7898249],[403.612,7.8103196],[406.72813,7.8305884],[409.84427,7.8506364],[412.9604,7.8704689],[416.07653,7.890091],[419.19267,7.9095075],[422.3088,7.9287236],[425.42493,7.9477442],[428.54107,7.9665742],[431.6572,7.9852186],[434.77333,8.0036822],[437.88947,8.0219699],[441.0056,8.0400868],[444.12173,8.0580379],[447.23787,8.0758281],[450.354,8.0934626],[453.47013,8.1109467],[456.58627,8.1282857],[459.7024,8.1454851],[462.81853,8.1625506],[465.93467,8.1794882],[469.0508,8.1963041],[472.16693,8.2130049],[475.28307,8.2295978],[478.3992,8.2460902],[481.51533,8.2624908],[484.63147,8.2788091],[487.7476,8.2950572],[490.86373,8.3112515],[493.97987,8.3274228],[497.096,8.3436842]],"c":"force2","w":2.4},{"t":"plot","o":[90,290],"sx":0.72,"sy":28,"pts":[[123.16,3.786508],[123.01,7.3035928],[122.86,7.6027277],[122.71,7.7769934],[122.56,7.9001424],[122.41,7.9952913],[122.26,8.0727372],[122.11,8.1379728],[121.96,8.1942766],[121.81,8.2437632],[121.66,8.2878761],[121.51,8.327645],[121.36,8.3638299],[121.21,8.397008],[121.06,8.4276276],[120.91,8.4560443],[120.76,8.4825445],[120.61,8.5073624],[120.46,8.530692],[120.31,8.5526958],[120.16,8.5735111],[120.01,8.5932552],[119.86,8.6120287],[119.71,8.6299189],[119.56,8.6470022],[119.41,8.663345],[119.26,8.6790065],[119.11,8.6940386],[118.96,8.7084879],[118.81,8.7223959],[118.66,8.7357999],[118.51,8.7487335],[118.36,8.7612271],[118.21,8.7733083],[118.06,8.7850021],[117.91,8.7963314],[117.76,8.8073172],[117.61,8.8179786],[117.46,8.8283334],[117.31,8.8383977],[117.16,8.8481866],[117.01,8.857714],[116.86,8.8669929],[116.71,8.8760351],[116.56,8.8848518],[116.41,8.8934533],[116.26,8.9018495],[116.11,8.9100492],[115.96,8.9180611],[115.81,8.925893],[115.66,8.9335525],[115.51,8.9410465],[115.36,8.9483816],[115.21,8.9555641],[115.06,8.9625998],[114.91,8.9694943],[114.76,8.9762528],[114.61,8.9828803],[114.46,8.9893814],[114.31,8.9957606]],"c":"force4","w":2.4},{"t":"circle","p":[178.7,184,5],"c":"force"},{"t":"text","p":[170.7,176],"s":"triple point","c":"force","size":11,"a":"end"},{"t":"circle","p":[447.9,56.4,5],"c":"force"},{"t":"text","p":[441.9,78.4],"s":"critical point","c":"force","size":11,"a":"end"},{"t":"circle","p":[189.4,121.8,5],"c":"accent"},{"t":"text","p":[197.4,125.8],"s":"Earth","c":"accent","size":11,"a":"start"},{"t":"circle","p":[512.6,67,5],"c":"accent"},{"t":"text","p":[520.6,71],"s":"Venus","c":"accent","size":11,"a":"start"},{"t":"circle","p":[430.6,54.9,5],"c":"accent"},{"t":"text","p":[422.6,44.9],"s":"hydrothermal vent","c":"accent","size":11,"a":"end"},{"t":"line","p":[90,184.2,241.2,184.2],"c":"accent","w":1.4,"dash":true},{"t":"text","p":[247.2,188.2],"s":"Mars","c":"accent","size":11,"a":"start"},{"t":"text","p":[126,108],"s":"ice","c":"ax","size":13},{"t":"text","p":[255.6,77.2],"s":"liquid","c":"ax","size":13},{"t":"text","p":[356.4,206],"s":"vapour","c":"ax","size":13}]}
---
Phase diagram of water, with pressure on a logarithmic scale. The average conditions of the surface of the Earth, of Venus and of a deep hydrothermal vent are shown; the dashed line corresponds to the average pressure of the surface of Mars, just below that of the triple point.
:::

The line between ice and liquid is almost vertical and slightly inclined to the left: as pressure increases ice melts at slightly lower temperatures, a consequence of the fact that ice is less dense than the liquid. To lower the melting temperature by one kelvin, however, about $13.5\un{MPa}$ are needed, more than a hundred atmospheres. For life the boiling line matters much more, since it shifts by tens of degrees with modest variations in pressure.

The diagram immediately explains some differences among the planets. On the Earth, at about $101\un{kPa}$ and with an average temperature of about $15\,^\circ\mathrm C$, water is liquid and the seas cover more than two thirds of the surface. On Venus the surface temperature, about $737\un{K}$, is higher than that of the critical point, and water can exist only as vapour. On Mars the average pressure is about $0.6\un{kPa}$, just below that of the triple point: ice, when it warms, tends to sublime. At the bottom of the Earth’s oceans, finally, the pressure of tens of megapascals keeps the water of hydrothermal vents liquid even at $350\,^\circ\mathrm C$.

## The Clausius-Clapeyron relation {#clausius}

To calculate the boiling temperature at any pressure we need a relation between vapour pressure and temperature. Thermodynamics provides it exactly with the Clapeyron equation, which links the slope of the boiling line to the heat absorbed and to the change in volume in the change of state:

$$\frac{\mathrm dp}{\mathrm dT}=\frac{\Delta H_\mathrm{vap}}{T\,\Delta V}.$$

Two approximations make the relation easy to use. The volume of the liquid is negligible compared with that of the vapour, so $\Delta V$ is approximately the volume of one mole of vapour; the vapour behaves like an ideal gas, so this volume is $RT/p$. Substituting gives

$$\frac{1}{p}\frac{\mathrm dp}{\mathrm dT}=\frac{\Delta H_\mathrm{vap}}{RT^2}.$$

If finally the enthalpy of vaporisation is taken as constant, the equation can be integrated between a reference point $(T_0,p_0)$ and any point $(T,p)$ of the line:

::: legge Clausius-Clapeyron relation
$$\ln\frac{p}{p_0}=-\frac{\Delta H_\mathrm{vap}}{R}\left(\frac1T-\frac1{T_0}\right)$$
It holds between the triple point and the critical point, for a vapour that behaves like an ideal gas and an enthalpy of vaporisation that varies little over the range considered.
:::

Solving for $T$ gives the boiling temperature at pressure $p$:

$$\frac1{T_\mathrm{eb}}=\frac1{T_0}-\frac{R}{\Delta H_\mathrm{vap}}\ln\frac{p}{p_0}.$$

The reference is usually the normal boiling point, $T_0=373.15\un{K}$ at $p_0=101.325\un{kPa}$, with $\Delta H_\mathrm{vap}=40.7\un{kJ/mol}$. It is the interactive model of this unit: the graph shows the boiling temperature as a function of pressure, and a slider allows the enthalpy of vaporisation to be changed.

::: esempio Water boils on top of Everest
On the summit of Everest the atmospheric pressure is about $33.7\un{kPa}$. At what temperature does water boil?

The logarithm of the ratio of the pressures is $\ln(33.7/101.325)\simeq-1.101$, and $R/\Delta H_\mathrm{vap}=8.314/40{,}700$, that is, about $2.043\times10^{-4}\un{K^{-1}}$. So

$$\begin{aligned}\frac1{T_\mathrm{eb}}&=\frac1{373.15\un{K}}+2.249\times10^{-4}\un{K^{-1}}\\&\simeq2.905\times10^{-3}\un{K^{-1}},\end{aligned}$$

from which $T_\mathrm{eb}\simeq344.3\un{K}$, that is, about $71.1\,^\circ\mathrm C$. The steam tables give $71.8\,^\circ\mathrm C$: the model is wrong by less than one degree. Pasta cooked at $71\,^\circ\mathrm C$ stays raw for a long time, as mountaineers well know.
:::

::: quotidiano The pressure cooker
A pressure cooker closes in the steam with a gasket and a calibrated valve, which lets the steam out when the internal pressure reaches about twice atmospheric pressure. With $p=200\un{kPa}$ the Clausius-Clapeyron relation gives a boiling temperature of about $120.4\,^\circ\mathrm C$, against the $120.2\,^\circ\mathrm C$ of the tables. Twenty degrees more are enough to halve the cooking times, or better. The autoclaves of microbiology laboratories work in the same way: at $121\,^\circ\mathrm C$ for fifteen or twenty minutes they kill the bacterial spores used as a reference for sterilisation. Dry heat treatments, prolonged for many hours, serve to reduce the microorganisms on probes intended to search for life on other planets, as we see in the chapter [Panspermia and planetary protection](unit:biology-34).
:::

Figure 8 compares the model with the measured values, over a range of pressures that goes from less than a kilopascal to more than twenty megapascals.

::: figura ebollizione
{"w":670,"h":320,"items":[{"t":"axes","o":[90,280],"x":[560,"pressure (kPa)"],"y":[262,"temperature (°C)"],"sx":88,"sy":0.6,"xt":[[0.5,"1"],[1.5,"10"],[2.5,"100"],[3.5,"1000"],[4.5,"10⁴"]],"yt":[[40,"0"],[140,"100"],[240,"200"],[340,"300"],[420,"380"]]},{"t":"plot","o":[90,280],"sx":88,"sy":0.6,"pts":[[0.28651,35.3947094],[0.33208,36.9495712],[0.37765,38.522543],[0.42322,40.1139431],[0.4688,41.7240972],[0.51437,43.3533388],[0.55994,45.0020093],[0.60551,46.6704584],[0.65108,48.3590441],[0.69665,50.0681332],[0.74223,51.7981014],[0.7878,53.5493337],[0.83337,55.3222244],[0.87894,57.117178],[0.92451,58.9346089],[0.97008,60.7749419],[1.01566,62.6386126],[1.06123,64.5260679],[1.1068,66.4377659],[1.15237,68.3741767],[1.19794,70.3357828],[1.24351,72.3230789],[1.28909,74.3365731],[1.33466,76.376787],[1.38023,78.4442559],[1.4258,80.5395295],[1.47137,82.6631728],[1.51695,84.8157657],[1.56252,86.9979042],[1.60809,89.2102009],[1.65366,91.4532854],[1.69923,93.7278047],[1.7448,96.0344245],[1.79038,98.373829],[1.83595,100.7467222],[1.88152,103.1538285],[1.92709,105.5958931],[1.97266,108.0736831],[2.01823,110.5879883],[2.06381,113.1396218],[2.10938,115.7294212],[2.15495,118.3582492],[2.20052,121.0269947],[2.24609,123.7365739],[2.29167,126.4879312],[2.33724,129.2820404],[2.38281,132.1199057],[2.42838,135.002563],[2.47395,137.9310812],[2.51952,140.9065636],[2.5651,143.9301491],[2.61067,147.0030135],[2.65624,150.1263716],[2.70181,153.3014782],[2.74738,156.5296302],[2.79295,159.812168],[2.83853,163.1504778],[2.8841,166.545993],[2.92967,170.0001969],[2.97524,173.5146242],[3.02081,177.0908638],[3.06639,180.7305609],[3.11196,184.4354196],[3.15753,188.2072056],[3.2031,192.047749],[3.24867,195.9589472],[3.29424,199.942768],[3.33982,204.0012531],[3.38539,208.1365213],[3.43096,212.3507725],[3.47653,216.6462913],[3.5221,221.0254514],[3.56767,225.4907197],[3.61325,230.0446612],[3.65882,234.6899438],[3.70439,239.4293434],[3.74996,244.2657496],[3.79553,249.2021716],[3.84111,254.2417441],[3.88668,259.3877345],[3.93225,264.6435495],[3.97782,270.0127428],[4.02339,275.499023],[4.06896,281.1062624],[4.11454,286.8385058],[4.16011,292.6999806],[4.20568,298.6951067],[4.25125,304.8285081],[4.29682,311.1050245],[4.34239,317.5297241],[4.38797,324.1079174],[4.43354,330.8451715],[4.47911,337.7473262],[4.52468,344.8205107],[4.57025,352.0711616],[4.61583,359.5060428],[4.6614,367.1322662],[4.70697,374.9573147],[4.75254,382.9890663],[4.79811,391.2358209],[4.84368,399.7063288]],"c":"force2","w":2.4},{"t":"circle","p":[115.2,256,4],"c":"force"},{"t":"circle","p":[141,250.2,4],"c":"force"},{"t":"circle","p":[178.1,241,4],"c":"force"},{"t":"circle","p":[222,228.5,4],"c":"force"},{"t":"circle","p":[268.4,212.9,4],"c":"force"},{"t":"circle","p":[310.5,196,4],"c":"force"},{"t":"circle","p":[336.5,183.9,4],"c":"force"},{"t":"circle","p":[398,148.1,4],"c":"force"},{"t":"circle","p":[451,105.8,4],"c":"force"},{"t":"circle","p":[505.2,46,4],"c":"force"},{"t":"circle","p":[516.2,31.6,4],"c":"force"},{"t":"text","p":[123.2,272],"s":"triple point","c":"force","size":11,"a":"start"},{"t":"text","p":[508.2,23.6],"s":"critical point","c":"force","size":11,"a":"end"},{"t":"text","p":[260.4,204.9],"s":"Everest","c":"muted","size":11,"a":"end"},{"t":"text","p":[130,48],"s":"curve: Clausius-Clapeyron, 40.7 kJ/mol","c":"force2","size":11,"a":"start"},{"t":"text","p":[130,66],"s":"points: steam tables","c":"force","size":11,"a":"start"}]}
---
Boiling temperature of water as a function of pressure, on a logarithmic scale. The solid curve is the Clausius-Clapeyron model with $\Delta H_\mathrm{vap}=40.7\un{kJ/mol}$; the points are the values of the steam tables. The agreement is excellent near $100\,^\circ\mathrm C$ and gets worse at the two ends.
:::

### The limits of the model {#limiti-modello}

The agreement is excellent between a few tens of kilopascals and a few megapascals, that is, between about $70$ and $200\,^\circ\mathrm C$, and it deteriorates at the extremes. At the pressure of the triple point the model predicts that water boils at $-4.6\,^\circ\mathrm C$, five degrees below the true value; at $16.5\un{MPa}$ it predicts $337\,^\circ\mathrm C$ instead of $350\,^\circ\mathrm C$. The main cause is the assumption of constant enthalpy. The heat needed to vaporise one mole of water decreases as temperature rises: it is $45.1\un{kJ/mol}$ at the triple point, $44.0\un{kJ/mol}$ at $25\,^\circ\mathrm C$, $40.7\un{kJ/mol}$ at $100\,^\circ\mathrm C$, about $25.3\un{kJ/mol}$ at $300\,^\circ\mathrm C$, and it vanishes at the critical point, where liquid and vapour become indistinguishable. At high pressure, moreover, the vapour is far from ideal behaviour and the volume of the liquid is no longer negligible.

A simple remedy consists in choosing the reference point near the region of interest and using the enthalpy of vaporisation of that region. To study liquid water on Mars, at pressures slightly higher than that of the triple point, it is best to use the triple point itself as a reference and an enthalpy of about $45\un{kJ/mol}$: the errors drop to a few hundredths of a degree.

::: approfondimento Why vapour pressure grows so fast
The Clausius-Clapeyron relation can be read as a consequence of the Boltzmann distribution. To pass into the vapour a molecule must break the hydrogen bonds that hold it in the liquid, and the energy needed per mole is about $\Delta H_\mathrm{vap}$. The fraction of molecules with enough energy is proportional to $\mathrm e^{-\Delta H_\mathrm{vap}/RT}$, and the same factor appears in the vapour pressure. With $\Delta H_\mathrm{vap}=44\un{kJ/mol}$, around room temperature the vapour pressure of water doubles about every twelve kelvin; this is why warm air can contain much more vapour than cold air, and the greenhouse effect of water vapour grows rapidly with temperature, as we see in the chapter [Atmospheres, greenhouse effect and climate](unit:biology-23).
:::

## Liquid water at depth {#profondita}

Pressure grows with depth, and with it the temperature at which water boils. In a liquid of density $\rho$ the pressure at depth $h$ is $p=p_\mathrm{atm}+\rho gh$; in the ocean, with $\rho\simeq1025\un{kg/m^3}$, it grows by about $1\un{MPa}$ every hundred metres. The hydrothermal vents of the mid-ocean ridges are usually found between two and four kilometres deep, at pressures of $20$–$40\un{MPa}$, and they emit fluids at $350$–$400\,^\circ\mathrm C$ that stay liquid or become supercritical without ever boiling. To keep water liquid at $350\,^\circ\mathrm C$ the pressure must exceed $16.53\un{MPa}$, which is found at a depth of about $1.6\un{km}$.

The depths are also a refuge for life. The archaeon *Methanopyrus kandleri* strain 116, isolated from a hydrothermal vent in the Indian Ocean, was cultured in 2008 at $122\,^\circ\mathrm C$ under a pressure of $20\un{MPa}$, the highest temperature observed so far for the growth of an organism. At atmospheric pressure, at that temperature, the water would be vapour. The organisms that live in these conditions are the subject of the chapter [Extremophiles](unit:biology-18), and the role of hydrothermal vents in the origins of life is discussed in [Hydrothermal vents and early metabolism](unit:biology-09).

The same reasoning holds for the oceans under the ice of the moons of the giant planets. Under a crust of ice tens of kilometres thick the pressure is many megapascals; the melting temperature of the ice is slightly lowered, and the presence of salts or dissolved ammonia lowers it even more, while the boiling temperature rises a great deal. For the water of these oceans the danger is freezing, and the problem is to keep it warm enough; on Europa and Enceladus this is done by the heat produced by the tides.

## Liquid water on other worlds {#mondi}

The case of Mars shows how much the details matter. The average surface pressure, about $0.6\un{kPa}$, is extremely close to that of the triple point, and varies with altitude and with the seasons. In the lowest regions, such as the floor of the Hellas basin, the pressure reaches about $1.2\un{kPa}$, and pure water could be liquid between $0$ and about $10\,^\circ\mathrm C$, a narrow window that opens only in the warmest hours of summer days. Even in that window water would evaporate rapidly into the dry atmosphere. Salts widen the window: in 2008 the Phoenix probe found perchlorates in the Martian arctic soil, and their concentrated solutions freeze at temperatures tens of degrees below zero. The evidence that Mars had rivers and lakes in the past is discussed in [Mars: water and past habitability](unit:biology-26).

In the solar system of today stable liquid water is found mainly under ice. Europa, the moon of Jupiter, very probably has a salty ocean about a hundred kilometres deep; Enceladus, a small moon of Saturn, emits samples of its own in plumes of vapour and ice that the Cassini probe flew through; Ganymede probably has an internal ocean under a thick layer of ice, while for Titan the Cassini measurements, long interpreted as evidence of an ocean, are under discussion today. In 2006 Shaw could still name Europa as perhaps the only other place in the solar system with liquid water: the discoveries of the following two decades have multiplied the candidates.

For the planets of other stars the question becomes what distance from the star allows liquid water at the surface, and it is addressed in the chapter [The habitable zone](unit:biology-22). The answer depends on the luminosity of the star, and also on the pressure and composition of the atmosphere, which, as we have seen, fix the boiling temperature.

## What makes an environment habitable {#abitabilita}

From the properties of life on Earth we can derive a list of requirements for a **habitable** environment, that is, one suited to hosting organisms similar to those we know. It includes four conditions.

1. **A liquid solvent**, water for the life we know, present continuously for long times.
2. **A usable source of energy**: the light of a star, or a chemical disequilibrium, for example between oxidising and reducing substances, such as the hydrogen that comes out of rocks and the carbon dioxide dissolved in an ocean.
3. **The elements of life**, carbon, hydrogen, nitrogen, oxygen, phosphorus and sulfur, together with the metals that enzymes need, in accessible chemical forms.
4. **Conditions compatible with the molecules of life**: temperatures, acidity, salinity and radiation that do not destroy the molecules faster than organisms can repair or replace them.

Habitable does not mean inhabited. An environment can have all the requirements and stay sterile, because life never arose there or never reached it; conversely, some organisms on Earth live in conditions that only a few decades ago would have been judged impossible. The list, moreover, describes the life we know. A life in a solvent other than water, like the one hypothesised for the methane lakes of Titan, would have different requirements. This is why space missions look first for habitable environments, then for the chemical or physical traces of life, the **biosignatures**, discussed in the chapter [Biosignatures and false positives](unit:biology-33), and finally, if possible, for the organisms themselves.

::: sintesi The four requirements of a habitable environment
Liquid solvent, source of energy, elements of life in accessible form, conditions that allow the molecules to last. The first requirement is the one that can be checked most easily from a distance, and this is why for decades NASA’s strategy in the solar system was summed up in the motto “follow the water”.
:::

## An experiment: boiling lukewarm water {#esperienza}

A syringe is enough to see that boiling depends on pressure.

::: metodo Water that boils in a syringe
**Materials.** A $50$ or $60\un{mL}$ plastic syringe without a needle, with a cap for the nozzle or a clean finger; hot water from the tap or heated, around $45$–$50\,^\circ\mathrm C$; a kitchen thermometer.

**Procedure.** Measure the temperature of the water. Draw in about $10\un{mL}$ of water, point the syringe upwards and expel all the air. Close the nozzle with the cap and pull the plunger hard, holding it still for a few seconds. Observe the bubbles that form, then let the plunger return. Repeat with water at different temperatures, down to that of the cold tap.

**Analysis.** When the plunger is pulled the pressure inside drops. At the first attempt the bubbles are partly air that was dissolved in the water: when the plunger goes back these bubbles remain. The vapour bubbles, instead, disappear at once, because the vapour condenses again as soon as the pressure rises. Using the Clausius-Clapeyron relation, estimate the pressure that must be reached in the syringe for the water to boil at the measured temperature: at $45\,^\circ\mathrm C$ the model gives about $10.5\un{kPa}$, the tables $9.6\un{kPa}$. Explain why with cold water it is difficult to obtain boiling.

**Safety.** Do not use boiling water or syringes with needles. Keep the nozzle pointed away from the face and from other people, because the cap can come off.
:::

The syringe reproduces on a small scale what would happen to an astronaut exposed to the vacuum without a suit. At about $6.3\un{kPa}$, the pressure found at an altitude of about nineteen kilometres, water boils at $37\,^\circ\mathrm C$, the temperature of the human body; above that altitude saliva and tears begin to boil. It is the so-called Armstrong limit, which makes pressure suits compulsory for high-altitude flights.

## Common mistakes {#errori}

::: errore Believing that there is a definition of life accepted by everyone
NASA’s working definition is the most quoted, and it remains a working convention. Dozens of definitions have been proposed, each with its borderline cases, and many scholars think that a satisfactory definition requires a general theory of living systems.
:::

::: errore Treating viruses as very small bacteria
A bacterium has its own ribosomes, metabolism and membrane and divides by itself. A virus is a nucleic acid in a coat, without metabolism, which multiplies only inside a host cell. Whether it is considered alive or not depends on the definition adopted.
:::

::: errore Thinking that water always boils at one hundred degrees
One hundred degrees is the boiling temperature at a pressure of $101.325\un{kPa}$. At lower pressure water boils at lower temperatures, at higher pressure at higher temperatures.
:::

::: errore Confusing boiling with high temperature
Water boils when its vapour pressure equals the external pressure, at any temperature between the triple point and the critical point. In a syringe lukewarm water can be made to boil.
:::

::: errore Considering silicon a natural substitute for carbon
Silicon has the same valence, yet it forms weak bonds with itself, very strong bonds with oxygen and a solid oxide. In an environment with water its chains turn into silica.
:::

::: errore Confusing habitable with inhabited
A habitable environment satisfies the requirements for life as we know it. Whether life is really there is a separate question, which only observations can answer.
:::

::: errore Forgetting the assumptions of the Clausius-Clapeyron relation
The integrated form holds for an ideal vapour and a constant enthalpy. Over wide ranges of temperature it is best to choose a reference point near the region of interest.
:::

## Summary {#sintesi}

::: sintesi In short
- There is no definition of life accepted by everyone. Lists of properties (cells, metabolism, homeostasis, growth, reproduction, heredity, response to stimuli, evolution) describe life on Earth well, while each property taken on its own leaves out some living things or includes some non-living systems.
- NASA’s working definition describes life as a self-sustaining chemical system capable of Darwinian evolution. Other definitions centre on the thermodynamics of open systems, on the autocatalytic metabolism with templates and membrane of the chemoton, or on the self-production of components of autopoiesis.
- Viruses, viroids and prions propagate only thanks to cells; spores and organisms in cryptobiosis are alive without measurable activity. A general theory of life would probably require a second example, independent of the one on Earth.
- Life uses above all carbon, hydrogen, oxygen, nitrogen, phosphorus and sulfur. Its proportions are far from those of the rocks and closer to the cosmic ones.
- Carbon forms four bonds, chains, rings and multiple bonds, with similar energies towards itself, hydrogen and oxygen; its oxide is a soluble gas that circulates. Silicon forms weak bonds with itself and extremely strong ones with oxygen, and in water it ends up as silica.
- Water is polar, forms hydrogen bonds, dissolves ions and polar molecules, excludes non-polar substances, has high specific heat and enthalpy of vaporisation, and its ice floats.
- Water is liquid between the triple point ($273.16\un{K}$, $611.657\un{Pa}$) and the critical point ($647.096\un{K}$, $22.064\un{MPa}$). The boiling temperature depends on pressure according to the Clausius-Clapeyron relation, so that $\ln p$ varies linearly with $1/T$ with slope $-\Delta H_\mathrm{vap}/R$.
- A habitable environment has a liquid solvent, a source of energy, the elements of life in accessible form and conditions that allow the molecules to last.
:::

## Glossary {#glossario}

- **Habitability**: the set of conditions that make an environment suited to hosting life as we know it.
- **Autopoiesis**: organisation of a system that continuously produces its own components, including the boundary that separates it from the environment.
- **Biosignature**: a chemical or physical trace that can be attributed with good confidence to the activity of living organisms.
- **Chemoton**: model of a minimal living system formed of an autocatalytic metabolism, a system of templates and a membrane.
- **Cryptobiosis**: state in which an organism suspends all measurable metabolic activity and can resume it when conditions improve.
- **Phase diagram**: representation of the stable phases of a substance as a function of temperature and pressure.
- **Hydrophobic effect**: tendency of non-polar substances to gather away from water.
- **Enthalpy of vaporisation**: heat needed to vaporise one mole of liquid at constant pressure.
- **Hydrogen bond**: attraction between a hydrogen atom bonded to a very electronegative atom and another electronegative atom nearby.
- **Metabolism**: the set of chemical reactions with which an organism transforms energy and matter.
- **Homeostasis**: ability to keep some internal conditions constant as the environment varies.
- **Vapour pressure**: pressure of the vapour in equilibrium with its liquid at a given temperature.
- **Prion**: misfolded protein that induces the same folding in other copies of the protein.
- **Critical point**: condition beyond which liquid and vapour can no longer be told apart.
- **Triple point**: the only condition in which solid, liquid and vapour coexist in equilibrium.
- **Viroid**: small ring of RNA without a coat and without genes for proteins, which replicates in the cells of plants.
- **Virus**: nucleic acid enclosed in a protein coat that multiplies only inside a host cell.

## Exercises {#esercizi}

::: esercizio A growing crystal [base]
A salt crystal grows in an evaporating solution, and if it breaks each fragment goes on growing. Which properties of living things does it have? Which does it lack with respect to NASA’s definition?
>>> soluzione
The crystal grows and, in a very broad sense, multiplies by fragmentation. It lacks a metabolism: it grows because the solution is supersaturated, without transforming energy to build its own components. Above all it lacks a hereditary information that varies and is selected: the fragments have the same structure as the starting crystal, and any imperfections they have are not copied reliably. The crystal is therefore not capable of Darwinian evolution.
:::

::: esercizio The genome of a giant virus [base]
The genome of the mimivirus contains $1{,}181{,}404$ base pairs, that of the minimal synthetic cell JCVI-syn3.0 contains $531{,}560$. How many times longer is the genome of the virus? Why is the virus, in spite of this, not self-sustaining?
>>> soluzione
The ratio is $1{,}181{,}404/531{,}560\simeq2.22$: the genome of the virus is more than double that of the minimal cell. The length of the genome is irrelevant to being self-sustaining. The mimivirus has no ribosomes, produces no energy and does not build its own molecules by itself. It multiplies only inside an amoeba, using its metabolism and its translation machinery.
:::

::: esercizio Concentrated elements [base]
In the human body carbon is $18.5\%$ of the mass, nitrogen $3.2\%$ and hydrogen $9.5\%$; in the Earth’s crust the same elements are $0.02\%$, $0.0019\%$ and $0.14\%$. Calculate for each the enrichment factor in the body with respect to the crust.
>>> soluzione
Carbon: $18.5/0.02\simeq925$. Nitrogen: $3.2/0.0019\simeq1.7\times10^3$. Hydrogen: $9.5/0.14\simeq68$. Hydrogen is less enriched because in the crust it is present in the water bound to minerals, while carbon and nitrogen are rare in the rocks.
:::

::: esercizio Heating and evaporating [base]
How much energy is needed to heat one kilogram of water from $20$ to $100\,^\circ\mathrm C$? How much to vaporise it at $100\,^\circ\mathrm C$? Use $c=4.18\un{J/(g\,K)}$, $\Delta H_\mathrm{vap}=40.7\un{kJ/mol}$ and $M=18.015\un{g/mol}$.
>>> soluzione
To heat it: $Q_1=4.18\cdot1000\cdot80\un{J}\simeq334\un{kJ}$. One kilogram of water contains $1000/18.015\simeq55.5\un{mol}$, so to vaporise it we need

$$Q_2=55.5\cdot40.7\un{kJ}\simeq2.26\times10^3\un{kJ},$$

about $6.8$ times more than to heat it from $20$ to $100\,^\circ\mathrm C$. This is why a pan of water takes much longer to evaporate completely than to come to the boil.
:::

::: esercizio An iceberg in a lake [base]
The density of ice is $0.9167\un{g/cm^3}$, that of fresh water at $0\,^\circ\mathrm C$ is $0.99984\un{g/cm^3}$ and that of sea water $1.025\un{g/cm^3}$. What fraction of a floating block of ice stays submerged in the two cases?
>>> soluzione
The submerged fraction is the ratio of the densities. In fresh water $0.9167/0.99984\simeq0.917$, that is, about $92\%$; in sea water $0.9167/1.025\simeq0.894$, about $89\%$. In the sea ice floats slightly higher because salt water is denser.
:::

::: esercizio Liquids on Titan [base]
At a pressure of one atmosphere ammonia is liquid between $195.4$ and $239.8\un{K}$, methane between $90.7$ and $111.7\un{K}$, ethane between $90.4$ and $184.6\un{K}$. Calculate the width of the three ranges and say which substances can be liquid on the surface of Titan, at about $94\un{K}$.
>>> soluzione
The ranges are $239.8-195.4=44.4\un{K}$ for ammonia, $111.7-90.7=21.0\un{K}$ for methane and $184.6-90.4=94.2\un{K}$ for ethane. At $94\un{K}$ methane and ethane are liquid, because the temperature is above their melting point and below their boiling point; ammonia is solid. The pressure on Titan, slightly higher than one atmosphere, raises the boiling points slightly and does not change the conclusion.
:::

::: esercizio Boiling in the high mountains [medio]
On a mountain of about $5500\un{m}$ the atmospheric pressure is about $50\un{kPa}$. With the Clausius-Clapeyron relation and $\Delta H_\mathrm{vap}=40.7\un{kJ/mol}$, at what temperature does water boil?
>>> soluzione
$$\begin{aligned}\frac1{T_\mathrm{eb}}&=\frac1{373.15}-\frac{8.314}{40{,}700}\ln\frac{50}{101.325}\\&\simeq2.680\times10^{-3}+1.443\times10^{-4}\\&\simeq2.824\times10^{-3}\un{K^{-1}}.\end{aligned}$$

So $T_\mathrm{eb}\simeq354.1\un{K}$, about $80.9\,^\circ\mathrm C$. The steam tables give $81.3\,^\circ\mathrm C$.
:::

::: esercizio The pressure cooker [medio]
In a pressure cooker the absolute pressure reaches $200\un{kPa}$. Calculate the boiling temperature with the Clausius-Clapeyron relation and compare it with the value of the tables, $120.2\,^\circ\mathrm C$.
>>> soluzione
With $\ln(200/101.325)\simeq0.680$:

$$\begin{aligned}\frac1{T_\mathrm{eb}}&\simeq2.680\times10^{-3}-1.389\times10^{-4}\\&\simeq2.541\times10^{-3}\un{K^{-1}},\end{aligned}$$

from which $T_\mathrm{eb}\simeq393.5\un{K}$, about $120.4\,^\circ\mathrm C$. The difference from the value of the tables is two tenths of a degree.
:::

::: esercizio How much sweat [medio]
During a run on a hot day the body has to dissipate $1000\un{kJ}$ of heat by evaporation alone. How much water must evaporate, if the enthalpy of vaporisation at room temperature is about $2.44\un{kJ/g}$?
>>> soluzione
$1000/2.44\simeq410\un{g}$: a little less than half a litre of evaporated sweat. Water that drips off without evaporating does not cool the body.
:::

::: esercizio The depth of a hot vent [medio]
At $350\,^\circ\mathrm C$ the vapour pressure of water is $16.53\un{MPa}$. At what minimum depth, in the ocean, does the water of a hydrothermal vent at this temperature not boil? Use $\rho=1025\un{kg/m^3}$, $g=9.81\un{m/s^2}$ and an atmospheric pressure of $101.3\un{kPa}$.
>>> soluzione
We need $p_\mathrm{atm}+\rho gh\ge16.53\un{MPa}$, that is, $\rho gh\ge16.43\un{MPa}$. With $\rho g\simeq1.006\times10^4\un{Pa/m}$:

$$h\ge\frac{1.643\times10^7}{1.006\times10^4}\un{m}\simeq1.63\un{km}.$$

The vents of the mid-ocean ridges, between two and four kilometres deep, are amply below this limit.
:::

::: esercizio The vapour pressure at room temperature [medio]
Use the Clausius-Clapeyron relation, with the normal boiling point as reference, to estimate the vapour pressure of water at $25\,^\circ\mathrm C$, first with $\Delta H_\mathrm{vap}=40.7\un{kJ/mol}$, then with $44.0\un{kJ/mol}$. The measured value is $3.17\un{kPa}$. Comment.
>>> soluzione
The difference between the inverses of the two temperatures is $6.741\times10^{-4}\un{K^{-1}}$, so

$$p=101.325\un{kPa}\cdot\mathrm e^{-\Delta H_\mathrm{vap}\cdot6.741\times10^{-4}/R}.$$

With $40.7\un{kJ/mol}$ the exponent is $-3.300$ and $p\simeq3.74\un{kPa}$, $18\%$ more than the measured value. With $44.0\un{kJ/mol}$ the exponent is $-3.567$ and $p\simeq2.86\un{kPa}$, $10\%$ less. The first value of the enthalpy holds at $100\,^\circ\mathrm C$, the second at $25\,^\circ\mathrm C$: over the range between the two temperatures the enthalpy varies, and an intermediate value would give a better result than either.
:::

::: esercizio Reactions in the cold [medio]
A reaction has activation energy $E_a=50\un{kJ/mol}$. By how much does it slow down on going from $300\un{K}$ to $94\un{K}$, the temperature of Titan, according to the Arrhenius law? And if $E_a=20\un{kJ/mol}$?
>>> soluzione
The ratio of the rate constants is $\mathrm e^{(E_a/R)(1/94-1/300)}$, with $1/94-1/300\simeq7.305\times10^{-3}\un{K^{-1}}$. For $E_a=50\un{kJ/mol}$ the exponent is about $43.9$ and the slowing is by a factor of about $1.2\times10^{19}$; for $E_a=20\un{kJ/mol}$ the exponent is about $17.6$ and the slowing is by a factor of about $4\times10^{7}$. A biochemistry at low temperatures would have to use reactions with very low barriers.
:::

::: esercizio The enthalpy from two measurements [avanzato]
At $80\,^\circ\mathrm C$ the vapour pressure of water is $47.41\un{kPa}$, at $100\,^\circ\mathrm C$ it is $101.42\un{kPa}$. Find the average enthalpy of vaporisation over this range and compare it with the tabulated value at $90\,^\circ\mathrm C$, about $41.1\un{kJ/mol}$.
>>> soluzione
From the Clausius-Clapeyron relation

$$\Delta H_\mathrm{vap}=\frac{R\ln(p_2/p_1)}{1/T_1-1/T_2}.$$

With $\ln(101.42/47.41)\simeq0.760$ and with the difference between the inverses of the temperatures, $1.518\times10^{-4}\un{K^{-1}}$, we obtain $\Delta H_\mathrm{vap}\simeq41.7\un{kJ/mol}$. The value is about $1\%$ higher than the tabulated one: at these pressures the vapour deviates a little from the ideal gas, and the calculation absorbs this difference into the effective enthalpy.
:::

::: esercizio The predicted triple point [avanzato]
Calculate with the Clausius-Clapeyron relation, with $100\,^\circ\mathrm C$ and $101.325\un{kPa}$ as reference, the boiling temperature at the pressure of the triple point, $0.611657\un{kPa}$, using first $\Delta H_\mathrm{vap}=40.7\un{kJ/mol}$, then $45.05\un{kJ/mol}$, the value at the triple point. The exact result is $0.01\,^\circ\mathrm C$. Why does neither of the two values of enthalpy give the right result?
>>> soluzione
With $\ln(0.611657/101.325)\simeq-5.110$ we obtain $T\simeq268.5\un{K}$, that is, $-4.6\,^\circ\mathrm C$, with the first value, and $T\simeq276.0\un{K}$, that is, $2.9\,^\circ\mathrm C$, with the second. The first is too low, the second too high: the enthalpy of vaporisation varies from $40.7$ to $45.05\un{kJ/mol}$ along the range, and only an intermediate value, about $43.3\un{kJ/mol}$, would give the correct result. The relation integrated with constant enthalpy cannot reproduce so wide a range with the value of just one of the two ends.
:::

::: esercizio Water on the floor of Hellas [avanzato]
On the floor of the Martian Hellas basin the pressure reaches about $1.2\un{kPa}$. Using the triple point ($273.16\un{K}$, $0.611657\un{kPa}$) as reference and $\Delta H_\mathrm{vap}=45.0\un{kJ/mol}$, estimate the boiling temperature of pure water. In what temperature range can pure water be liquid? What happens at the average pressure of Mars, about $0.6\un{kPa}$?
>>> soluzione
With $\ln(1.2/0.611657)\simeq0.674$ and $R/\Delta H_\mathrm{vap}\simeq1.848\times10^{-4}\un{K^{-1}}$:

$$\begin{aligned}\frac1{T_\mathrm{eb}}&\simeq3.6609\times10^{-3}-1.245\times10^{-4}\\&\simeq3.536\times10^{-3}\un{K^{-1}},\end{aligned}$$

from which $T_\mathrm{eb}\simeq282.8\un{K}$, about $9.6\,^\circ\mathrm C$; the tables give $9.65\,^\circ\mathrm C$. Pure water can be liquid between $0$ and about $10\,^\circ\mathrm C$. At $0.6\un{kPa}$, below the pressure of the triple point, pure liquid water is unstable at any temperature, and ice sublimes.
:::

::: esercizio Methane that boils on Titan [avanzato]
Methane has a normal boiling point of $111.67\un{K}$ and an enthalpy of vaporisation of $8.19\un{kJ/mol}$. Estimate its boiling temperature at the pressure of the surface of Titan, $146.7\un{kPa}$. In what temperature range is pure methane liquid on Titan, if it melts at $90.7\un{K}$?
>>> soluzione
With $\ln(146.7/101.325)\simeq0.370$:

$$\begin{aligned}\frac1{T_\mathrm{eb}}&=\frac1{111.67}-\frac{8.314\cdot0.370}{8190}\\&\simeq8.955\times10^{-3}-3.76\times10^{-4},\end{aligned}$$

that is, $1/T_\mathrm{eb}\simeq8.579\times10^{-3}\un{K^{-1}}$ and $T_\mathrm{eb}\simeq116.6\un{K}$. Pure methane is liquid between $90.7$ and about $116.6\un{K}$; at $94\un{K}$ it is just above its melting point. In the lakes of Titan methane is mixed with ethane and with dissolved nitrogen, which lower its melting temperature.
:::

::: esercizio A molecule that copies itself in a test tube [avanzato]
In the 1960s Sol Spiegelman put the RNA of a virus in a test tube together with the enzyme that copies it and the nucleotides. By repeatedly transferring a small part of the mixture into new test tubes, he obtained molecules that were shorter and shorter and copied faster and faster. Was the system evolving? Was it alive, according to NASA’s definition?
>>> soluzione
The system was evolving in the Darwinian sense: the molecules were copied with errors, and the fastest variants multiplied more and took over at each transfer. It was not self-sustaining, however, because the enzyme and the nucleotides were supplied by the experimenter and the RNA did not produce them. By NASA’s definition, therefore, the system was not alive. The experiment shows that evolution can act on simple molecules, and that being self-sustaining is the hardest part to build.
:::

::: esercizio The Armstrong limit [avanzato]
At what pressure does water boil at $37\,^\circ\mathrm C$? Calculate it with the Clausius-Clapeyron relation and $\Delta H_\mathrm{vap}=40.7\un{kJ/mol}$, then compare it with the value of the tables, $6.28\un{kPa}$. Why must a pilot wear a pressure suit above about nineteen kilometres of altitude?
>>> soluzione
The difference between the inverses of the temperatures is $5.444\times10^{-4}\un{K^{-1}}$; multiplied by $\Delta H_\mathrm{vap}/R$ it gives an exponent of $-2.665$, and

$$p\simeq101.325\un{kPa}\cdot\mathrm e^{-2.665}\simeq7.05\un{kPa},$$

$12\%$ more than the value of the tables. Above about nineteen kilometres the atmospheric pressure drops below $6.3\un{kPa}$, and the body fluids exposed to the air, such as saliva and tears, begin to boil at body temperature. A pressure suit maintains a sufficient pressure around the body.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §1.3 (origins of life, properties of living things and the case of the flame), §1.5 (theories on the origin of life) and §8.1 (life based on carbon and water, properties of solvents), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §1.2 (what life is), §1.3 (the cell and viruses), §2.3 (water) and §2.4 (carbon and the elemental composition of cells). Data and experiments come from the following primary sources.

1. G. V. Levin, P. A. Straat, *Science* 194, 1322 (1976); K. Biemann and co-workers, *Journal of Geophysical Research* 82, 4641 (1977): biology experiments and analysis of organic molecules by the Viking landers.
2. G. F. Joyce, foreword to D. W. Deamer, G. R. Fleischaker (eds.), *Origins of Life: The Central Concepts*, Jones and Bartlett, 1994: NASA’s working definition.
3. E. Schrödinger, *What Is Life?*, Cambridge University Press, 1944; T. Gánti, *The Principles of Life*, Oxford University Press, 2003 (first Hungarian edition 1971); H. R. Maturana, F. J. Varela, *Autopoiesis and Cognition*, Reidel, 1980 (first edition 1973).
4. C. E. Cleland, C. F. Chyba, *Origins of Life and Evolution of the Biosphere* 32, 387 (2002): definitions of life and the analogy with water; R. M. Hazen, *Genesis: The Scientific Quest for Life’s Origin*, Joseph Henry Press, 2005, chapter 2: forty-eight definitions compared.
5. B. La Scola and co-workers, *Science* 299, 2033 (2003); D. Raoult and co-workers, *Science* 306, 1344 (2004): discovery and genome of the mimivirus; C. A. Hutchison III and co-workers, *Science* 351, aad6253 (2016): genome of JCVI-syn3.0.
6. D. R. Mills, R. L. Peterson, S. Spiegelman, *PNAS* 58, 217 (1967): evolution of an RNA replicated in a test tube.
7. W. M. Haynes (ed.), *CRC Handbook of Chemistry and Physics*, 97th edition, CRC Press, 2016: abundance of the elements in the crust, melting and boiling points of the solvents; OpenStax, *Anatomy and Physiology*, 2nd edition, 2022, table 2.1: elemental composition of the human body.
8. M. Asplund, N. Grevesse, A. J. Sauval, P. Scott, *Annual Review of Astronomy and Astrophysics* 47, 481 (2009): solar abundances of the elements.
9. Average bond energies: LibreTexts Chemistry, table of bond energies; R. West, M. J. Fink, J. Michl, *Science* 214, 1343 (1981): first stable disilene.
10. J. J. Petkowski, W. Bains, S. Seager, *Life* 10, 84 (2020): silicon as a structural element of life; S. B. J. Kan, R. D. Lewis, K. Chen, F. H. Arnold, *Science* 354, 1048 (2016): enzymatic formation of carbon-silicon bonds.
11. W. Wagner, A. Pruß, *Journal of Physical and Chemical Reference Data* 31, 387 (2002); IAPWS, *Revised Release on the IAPWS Industrial Formulation 1997*, 2007: triple point, critical point, vapour pressures and enthalpies of vaporisation of water; IAPWS, *Revised Release on the Pressure along the Melting and Sublimation Curves of Ordinary Water Substance*, 2011.
12. G. S. Kell, *Journal of Chemical and Engineering Data* 20, 97 (1975): density of liquid water between $0$ and $150\,^\circ\mathrm C$.
13. K. Takai and co-workers, *PNAS* 105, 10949 (2008): growth of *Methanopyrus kandleri* strain 116 at $122\,^\circ\mathrm C$ and $20\un{MPa}$.
14. M. H. Hecht and co-workers, *Science* 325, 64 (2009): perchlorates in the soil of the Phoenix site.
15. M. Fulchignoni and co-workers, *Nature* 438, 785 (2005): temperature and pressure at the surface of Titan measured by the Huygens probe; NASA, *Planetary Fact Sheet*: average temperature and pressure of the surface of Venus and Mars.
16. R. Saladino, C. Crestini, S. Pino, G. Costanzo, E. Di Mauro, *Physics of Life Reviews* 9, 84 (2012): formamide as a prebiotic solvent.
17. Constants: R from the CODATA 2022 value.
