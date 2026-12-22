---
unit: biology-02
titolo: Cells, scale and surface
sottotitolo: From the minimal cell to giant cells, and the lower limit of life
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §6.7, 9.2; J. R. Morris et al., Biology: How Life Works, 2nd ed., §1.3, 5.2, 5.3, 26.1
---

## Before you start {#apertura}

On 7 August 1996 NASA announced at a press conference that a group of researchers led by David McKay had found possible traces of life in a meteorite that had come from Mars. The meteorite, called ALH84001 because it was collected in 1984 in the Allan Hills, in Antarctica, contained small globules of carbonates, crystals of magnetite, organic molecules and, seen under the electron microscope, elongated structures that recalled bacteria. Those structures measured between twenty and a hundred nanometres: ten to fifty times less than the width of a bacterium on Earth.

The discussion that followed touched on many aspects, from the chemistry of the carbonates to the contamination of the sample. One of the strongest arguments, however, was simple and geometrical: in a sphere of fifty nanometres there is no room for what a cell needs. To understand why, we need to know what a cell contains, how much space each component occupies and how size affects exchanges with the environment.

This chapter follows life along a scale of sizes that goes from molecules to the largest known cells. It shows why almost all cells are microscopic, how the geometry of surface and volume decides how fast a cell can feed, what tricks large cells use, and how small, at the least, a living cell can be.

::: obiettivi
- state the cell theory and describe the components present in every cell;
- distinguish prokaryotes and eukaryotes by internal organisation and size;
- place molecules, viruses, cells and organisms on a logarithmic scale of sizes;
- derive the surface-to-volume ratio of a sphere and use it to compare different cells;
- estimate with diffusion the transport times inside a cell and the maximum size of an organism without circulation;
- discuss the lower limit of the size of a cell and apply it to the case of the meteorite ALH84001.
:::

The chapter takes up the discussion of the definition of life from the chapter [What life is](unit:biology-01) and prepares the one on the boundaries of cells, [Membranes and protocells](unit:biology-03). The properties of powers and logarithms used for the scales of size are treated in the mathematics chapter [Exponentials and logarithms](unit:math-c06).

## From Hooke’s lens to the cell theory {#teoria}

In 1665 Robert Hooke published *Micrographia*, a collection of observations made with a microscope he had built. Looking at a thin slice of cork he saw a pattern of small cavities separated by walls, which reminded him of the cells of a monastery, and he called them *cells*. Hooke was seeing the walls of dead plant cells; the living content had long since disappeared. A few years later the Dutchman Antoni van Leeuwenhoek, with single lenses of extraordinary quality, observed in drops of stagnant water, in saliva and in the deposits on teeth a crowd of “little animals” in motion. In a letter of 1676 he described for the first time organisms that today we recognise as bacteria.

More than a hundred and fifty years passed before these observations became a theory. In 1838 the botanist Matthias Schleiden concluded that all plants are made of cells, and in 1839 the zoologist Theodor Schwann extended the conclusion to animals. In the 1850s Robert Remak and Rudolf Virchow added the third point: every cell arises from a pre-existing cell, *omnis cellula e cellula*. In the same years Louis Pasteur showed with his swan-neck flasks that a sterilised broth stays sterile if the microorganisms of the air cannot reach it, closing the long debate on the spontaneous generation of microbes.

::: definizione Cell theory
All living organisms are formed of one or more cells; the cell is the smallest unit that has the properties of life; every cell arises from the division of a pre-existing cell.
:::

The third point puts an unavoidable question to astrobiology. If every cell comes from another cell, the first cell must have arisen in another way, starting from non-living molecules. The cell theory describes the life of today; the origin of the first cell, the subject of the chapters [Membranes and protocells](unit:biology-03) and [The RNA world](unit:biology-10), remains an open problem. Pasteur showed that spontaneous generation does not happen in a broth in a few weeks; he could not rule out that it happened once, in very different conditions, in hundreds of millions of years.

## What is in every cell {#componenti}

The cells of the Earth vary greatly in shape and size, while sharing some essential components, inherited from their common ancestor.

- A **plasma membrane**, a double layer of lipids with proteins embedded in it, which separates the inside from the environment and controls the passage of substances.
- The **cytoplasm**, an extremely dense aqueous solution of proteins, nucleic acids, metabolites and ions. About $70\%$ of the mass of a bacterial cell is water; of the remaining molecules, more than half by mass are proteins.
- A **genome** of DNA, which contains the instructions for building the proteins and the RNA molecules of the cell.
- The **ribosomes**, the machines that read the instructions copied into messenger RNA and build the proteins. A bacterial ribosome has a diameter of about $20\un{nm}$ and is about two thirds RNA.
- A system for obtaining **energy** from the environment and storing it in molecules such as ATP.

These components correspond exactly to what is needed to satisfy the definition of life discussed in the previous chapter. The membrane separates the system from the environment, metabolism makes it self-sustaining, the genome and the ribosomes allow the information on which evolution acts to be stored, copied and expressed. Each occupies space, and this is why there is a minimum size below which a cell cannot work.

## Prokaryotes and eukaryotes {#domini}

Under the electron microscope cells divide into two types of organisation (figure 1). In the cells of **prokaryotes** the DNA lies directly in the cytoplasm, gathered in a region called the nucleoid, and there are no large internal compartments surrounded by membranes. In the cells of **eukaryotes** the DNA is enclosed in a **nucleus** bounded by a double membrane, and the cytoplasm is divided into specialised compartments: the endoplasmic reticulum and the Golgi apparatus, which build and sort proteins and lipids; the lysosomes, which digest molecules; the mitochondria, which produce most of the ATP; in plants and algae the chloroplasts, which carry out photosynthesis. A scaffold of protein filaments, the cytoskeleton, gives the cell its shape and transports materials inside it.

::: figura cellule
{"w":600,"h":285,"items":[{"t":"poly","pts":[[70,160],[63.7,159.5],[57.6,158],[51.8,155.6],[46.5,152.4],[41.7,148.3],[37.6,143.5],[34.4,138.2],[32,132.4],[30.5,126.3],[30,120],[30.5,113.7],[32,107.6],[34.4,101.8],[37.6,96.5],[41.7,91.7],[46.5,87.6],[51.8,84.4],[57.6,82],[63.7,80.5],[70,80],[170,80],[176.3,80.5],[182.4,82],[188.2,84.4],[193.5,87.6],[198.3,91.7],[202.4,96.5],[205.6,101.8],[208,107.6],[209.5,113.7],[210,120],[209.5,126.3],[208,132.4],[205.6,138.2],[202.4,143.5],[198.3,148.3],[193.5,152.4],[188.2,155.6],[182.4,158],[176.3,159.5],[170,160]],"c":"muted","w":5,"close":true},{"t":"poly","pts":[[70,160],[63.7,159.5],[57.6,158],[51.8,155.6],[46.5,152.4],[41.7,148.3],[37.6,143.5],[34.4,138.2],[32,132.4],[30.5,126.3],[30,120],[30.5,113.7],[32,107.6],[34.4,101.8],[37.6,96.5],[41.7,91.7],[46.5,87.6],[51.8,84.4],[57.6,82],[63.7,80.5],[70,80],[170,80],[176.3,80.5],[182.4,82],[188.2,84.4],[193.5,87.6],[198.3,91.7],[202.4,96.5],[205.6,101.8],[208,107.6],[209.5,113.7],[210,120],[209.5,126.3],[208,132.4],[205.6,138.2],[202.4,143.5],[198.3,148.3],[193.5,152.4],[188.2,155.6],[182.4,158],[176.3,159.5],[170,160]],"c":"force2","w":2.4,"close":true},{"t":"poly","pts":[[95,120],[99,130],[103,133.8],[107,129.6],[111,121.6],[115,116],[119,117.1],[123,123.3],[127,129],[131,128.6],[135,120.9],[139,110.6],[143,104.4],[147,106.4]],"c":"force3","w":2},{"t":"circle","p":[80,100,3],"c":"force4"},{"t":"circle","p":[90,140,3],"c":"force4"},{"t":"circle","p":[150,100,3],"c":"force4"},{"t":"circle","p":[160,138,3],"c":"force4"},{"t":"circle","p":[175,118,3],"c":"force4"},{"t":"circle","p":[135,145,3],"c":"force4"},{"t":"circle","p":[120,98,3],"c":"force4"},{"t":"circle","p":[62,122,3],"c":"force4"},{"t":"poly","pts":[[210,120],[225,110],[240,128],[255,112],[268,124]],"c":"ax","w":1.6},{"t":"text","p":[120,190],"s":"prokaryote","c":"ax","size":13},{"t":"text","p":[120,208],"s":"1–2 µm","c":"muted","size":11},{"t":"text","p":[120,64],"s":"membrane and wall","c":"muted","size":10},{"t":"line","p":[120,68,120,80],"c":"muted","w":1},{"t":"text","p":[232,90],"s":"nucleoid","c":"force3","size":10,"a":"start"},{"t":"line","p":[230,94,150,118],"c":"muted","w":0.8},{"t":"poly","pts":[[580,130],[578.3,144.9],[573.1,159.4],[564.7,173.1],[553.3,185.8],[539,197.2],[522.3,206.9],[503.6,214.6],[483.3,220.4],[461.9,223.8],[440,225],[418.1,223.8],[396.7,220.4],[376.4,214.6],[357.7,206.9],[341,197.2],[326.7,185.8],[315.3,173.1],[306.9,159.4],[301.7,144.9],[300,130],[301.7,115.1],[306.9,100.6],[315.3,86.9],[326.7,74.2],[341,62.8],[357.7,53.1],[376.4,45.4],[396.7,39.6],[418.1,36.2],[440,35],[461.9,36.2],[483.3,39.6],[503.6,45.4],[522.3,53.1],[539,62.8],[553.3,74.2],[564.7,86.9],[573.1,100.6],[578.3,115.1]],"c":"force2","w":2.4,"close":true},{"t":"poly","pts":[[460,125],[459.5,130.3],[458,135.5],[455.6,140.4],[452.4,145],[448.3,149],[443.5,152.5],[438.2,155.3],[432.4,157.3],[426.3,158.6],[420,159],[413.7,158.6],[407.6,157.3],[401.8,155.3],[396.5,152.5],[391.7,149],[387.6,145],[384.4,140.4],[382,135.5],[380.5,130.3],[380,125],[380.5,119.7],[382,114.5],[384.4,109.6],[387.6,105],[391.7,101],[396.5,97.5],[401.8,94.7],[407.6,92.7],[413.7,91.4],[420,91],[426.3,91.4],[432.4,92.7],[438.2,94.7],[443.5,97.5],[448.3,101],[452.4,105],[455.6,109.6],[458,114.5],[459.5,119.7]],"c":"force3","w":2.4,"close":true},{"t":"poly","pts":[[434,125],[433.8,126.9],[433.3,128.7],[432.5,130.4],[431.3,132.1],[429.9,133.5],[428.2,134.7],[426.4,135.7],[424.3,136.4],[422.2,136.9],[420,137],[417.8,136.9],[415.7,136.4],[413.6,135.7],[411.8,134.7],[410.1,133.5],[408.7,132.1],[407.5,130.4],[406.7,128.7],[406.2,126.9],[406,125],[406.2,123.1],[406.7,121.3],[407.5,119.6],[408.7,117.9],[410.1,116.5],[411.8,115.3],[413.6,114.3],[415.7,113.6],[417.8,113.1],[420,113],[422.2,113.1],[424.3,113.6],[426.4,114.3],[428.2,115.3],[429.9,116.5],[431.3,117.9],[432.5,119.6],[433.3,121.3],[433.8,123.1]],"c":"force3","w":1.6,"close":true},{"t":"poly","pts":[[532.9,97.1],[531.8,99.1],[529.6,100.8],[526.6,101.9],[522.9,102.6],[518.6,102.6],[514,102.2],[509.2,101.2],[504.4,99.7],[499.8,97.8],[495.7,95.6],[492.2,93.1],[489.5,90.4],[487.7,87.8],[486.9,85.2],[487.1,82.9],[488.2,80.9],[490.4,79.2],[493.4,78.1],[497.1,77.4],[501.4,77.4],[506,77.8],[510.8,78.8],[515.6,80.3],[520.2,82.2],[524.3,84.4],[527.8,86.9],[530.5,89.6],[532.3,92.2],[533.1,94.8]],"c":"force","w":2,"close":true},{"t":"poly","pts":[[496,90],[503,84],[510,95],[517,84],[524,90]],"c":"force","w":1.2},{"t":"poly","pts":[[546.1,153.5],[546.7,155.8],[546.4,158.4],[545.1,161.4],[543,164.5],[540.1,167.6],[536.5,170.6],[532.4,173.4],[528,175.8],[523.5,177.7],[519,179.1],[514.8,179.9],[511.1,180],[507.9,179.4],[505.5,178.3],[503.9,176.5],[503.3,174.2],[503.6,171.6],[504.9,168.6],[507,165.5],[509.9,162.4],[513.5,159.4],[517.6,156.6],[522,154.2],[526.5,152.3],[531,150.9],[535.2,150.1],[538.9,150],[542.1,150.6],[544.5,151.7]],"c":"force","w":2,"close":true},{"t":"poly","pts":[[511,165],[518,159],[525,170],[532,159],[539,165]],"c":"force","w":1.2},{"t":"poly","pts":[[368.5,179.8],[367.6,181.9],[365.6,183.7],[362.7,185.2],[359.1,186.2],[354.9,186.7],[350.2,186.7],[345.3,186.2],[340.4,185.2],[335.7,183.8],[331.3,182],[327.6,179.8],[324.7,177.5],[322.6,175],[321.5,172.6],[321.5,170.2],[322.4,168.1],[324.4,166.3],[327.3,164.8],[330.9,163.8],[335.1,163.3],[339.8,163.3],[344.7,163.8],[349.6,164.8],[354.3,166.2],[358.7,168],[362.4,170.2],[365.3,172.5],[367.4,175],[368.5,177.4]],"c":"force","w":2,"close":true},{"t":"poly","pts":[[331,175],[338,169],[345,180],[352,169],[359,175]],"c":"force","w":1.2},{"t":"poly","pts":[[471,116.2],[471.8,120.9],[472,125.6],[471.6,130.4],[470.6,135],[469.1,139.6],[467,143.9],[464.3,148.1],[461.2,152],[457.5,155.6],[453.5,158.8],[449,161.7],[444.2,164.1],[439.2,166.1],[433.9,167.6]],"c":"force4","w":1.4},{"t":"poly","pts":[[479.8,114.7],[480.7,120.2],[481,125.7],[480.6,131.3],[479.4,136.7],[477.6,142.1],[475.1,147.2],[472,152.1],[468.3,156.7],[464,160.9],[459.3,164.7],[454.1,168],[448.4,170.9],[442.5,173.2],[436.3,175]],"c":"force4","w":1.4},{"t":"poly","pts":[[488.6,113.2],[489.7,119.5],[490,125.8],[489.5,132.2],[488.2,138.5],[486.1,144.6],[483.2,150.5],[479.7,156.1],[475.4,161.3],[470.5,166.2],[465.1,170.5],[459.1,174.4],[452.6,177.6],[445.8,180.3],[438.7,182.3]],"c":"force4","w":1.4},{"t":"poly","pts":[[497.4,111.7],[498.7,118.8],[499,126],[498.4,133.1],[496.9,140.2],[494.6,147.1],[491.4,153.8],[487.3,160.1],[482.5,166],[477,171.5],[470.9,176.4],[464.1,180.7],[456.8,184.4],[449.2,187.4],[441.1,189.7]],"c":"force4","w":1.4},{"t":"circle","p":[470,60,2.5],"c":"force4"},{"t":"circle","p":[360,85,2.5],"c":"force4"},{"t":"circle","p":[550,130,2.5],"c":"force4"},{"t":"circle","p":[380,200,2.5],"c":"force4"},{"t":"circle","p":[470,200,2.5],"c":"force4"},{"t":"text","p":[440,252],"s":"eukaryote","c":"ax","size":13},{"t":"text","p":[440,270],"s":"10–100 µm","c":"muted","size":11},{"t":"text","p":[420,82],"s":"core","c":"force3","size":10},{"t":"text","p":[535,68],"s":"mitochondrion","c":"force","size":10},{"t":"text","p":[460,210],"s":"reticulum","c":"force4","size":10}]}
---
Diagram of a prokaryotic cell and of a eukaryotic cell, drawn on different scales. The typical eukaryotic cell has a volume hundreds to tens of thousands of times greater. The DNA of the prokaryote is free in the cytoplasm; that of the eukaryote is enclosed in the nucleus.
:::

Prokaryotes include two of the three great groups into which life is divided, the **bacteria** and the **archaea**. They look alike, and yet they differ deeply in the chemistry of their membranes, in the cell wall and in the molecular machines that copy and read DNA, as we see in the chapters [Membranes and protocells](unit:biology-03) and [The universal tree and LUCA](unit:biology-15). Eukaryotes form the third group and include animals, plants, fungi and a great variety of single-celled organisms. Their complex cell arose, probably more than one and a half billion years ago, from an association between an archaeon and a bacterium that became the mitochondrion, as told in the chapter [Oxygen, endosymbiosis and complex cells](unit:biology-17).

Typical sizes are very different. The bacterium *Escherichia coli*, the organism most studied by molecular biology, is a small rod about $2\un{\mu m}$ long and about $1\un{\mu m}$ wide, with a volume of about $1\un{\mu m^3}$. A typical animal cell has a diameter from $10$ to $30\un{\mu m}$, and therefore a volume from five hundred to fifteen thousand times greater. The human body contains about thirty trillion cells of its own, $3\times10^{13}$, and a similar number of bacterial cells that live mainly in the intestine.

::: nota Life is mostly microscopic
Plants and animals are the most visible organisms, yet the history of life on Earth has been for the most part a history of prokaryotes. For about three billion years after the appearance of life, the planet was inhabited almost solely by microorganisms, and even today prokaryotes are the most numerous organisms and those with the most varied metabolism. If there is life on other worlds of the solar system, it is much more likely to resemble a bacterium than an animal.
:::

## A scale of sizes {#scala}

Sizes in biology cover an enormous range. A water molecule measures about three tenths of a nanometre, a typical protein a few nanometres, a ribosome about twenty; viruses go from about twenty nanometres to more than a micrometre; bacteria generally measure from a few tenths of a micrometre to a few micrometres; eukaryotic cells from a few micrometres to a few tens. To show such different sizes in the same drawing a **logarithmic scale** is used, in which every tick corresponds to a factor of ten (figure 2).

::: figura scala
{"w":640,"h":275,"items":[{"t":"arrow","p":[30,150,610,150],"c":"ax","w":1.6,"head":9},{"t":"line","p":[40,145,40,155],"c":"ax","w":1.6},{"t":"line","p":[102,145,102,155],"c":"ax","w":1.6},{"t":"line","p":[164,145,164,155],"c":"ax","w":1.6},{"t":"line","p":[226,145,226,155],"c":"ax","w":1.6},{"t":"line","p":[288,145,288,155],"c":"ax","w":1.6},{"t":"line","p":[350,145,350,155],"c":"ax","w":1.6},{"t":"line","p":[412,145,412,155],"c":"ax","w":1.6},{"t":"line","p":[474,145,474,155],"c":"ax","w":1.6},{"t":"line","p":[536,145,536,155],"c":"ax","w":1.6},{"t":"line","p":[598,145,598,155],"c":"ax","w":1.6},{"t":"text","p":[40,172],"s":"0.1 nm","c":"muted","size":10},{"t":"text","p":[102,172],"s":"1 nm","c":"muted","size":10},{"t":"text","p":[164,172],"s":"10 nm","c":"muted","size":10},{"t":"text","p":[226,172],"s":"100 nm","c":"muted","size":10},{"t":"text","p":[288,172],"s":"1 µm","c":"muted","size":10},{"t":"text","p":[350,172],"s":"10 µm","c":"muted","size":10},{"t":"text","p":[412,172],"s":"100 µm","c":"muted","size":10},{"t":"text","p":[474,172],"s":"1 mm","c":"muted","size":10},{"t":"text","p":[536,172],"s":"1 cm","c":"muted","size":10},{"t":"text","p":[598,172],"s":"10 cm","c":"muted","size":10},{"t":"circle","p":[69.6,150,4],"c":"force2"},{"t":"line","p":[69.6,146,69.6,118],"c":"muted","w":0.8},{"t":"text","p":[69.6,110],"s":"water","c":"ax","size":11},{"t":"circle","p":[145.3,150,4],"c":"force2"},{"t":"line","p":[145.3,154,145.3,190],"c":"muted","w":0.8},{"t":"text","p":[145.3,204],"s":"protein","c":"ax","size":11},{"t":"circle","p":[182.7,150,4],"c":"force2"},{"t":"line","p":[182.7,146,182.7,118],"c":"muted","w":0.8},{"t":"text","p":[182.7,110],"s":"ribosome","c":"ax","size":11},{"t":"circle","p":[226,150,4],"c":"force2"},{"t":"line","p":[226,154,226,190],"c":"muted","w":0.8},{"t":"text","p":[226,204],"s":"virus","c":"ax","size":11},{"t":"circle","p":[274.2,150,4],"c":"force2"},{"t":"line","p":[274.2,146,274.2,118],"c":"muted","w":0.8},{"t":"text","p":[274.2,110],"s":"Pelagibacter","c":"ax","size":11},{"t":"circle","p":[306.7,150,4],"c":"force2"},{"t":"line","p":[306.7,154,306.7,190],"c":"muted","w":0.8},{"t":"text","p":[306.7,204],"s":"E. coli","c":"ax","size":11},{"t":"circle","p":[344,150,4],"c":"force2"},{"t":"line","p":[344,146,344,92],"c":"muted","w":0.8},{"t":"text","p":[344,84],"s":"red blood cell","c":"ax","size":11},{"t":"circle","p":[368.7,150,4],"c":"force2"},{"t":"line","p":[368.7,154,368.7,190],"c":"muted","w":0.8},{"t":"text","p":[368.7,204],"s":"human cell","c":"ax","size":11},{"t":"circle","p":[416.9,150,4],"c":"force2"},{"t":"line","p":[416.9,146,416.9,118],"c":"muted","w":0.8},{"t":"text","p":[416.9,110],"s":"human egg cell","c":"ax","size":11},{"t":"circle","p":[535.2,150,4],"c":"force2"},{"t":"line","p":[535.2,154,535.2,190],"c":"muted","w":0.8},{"t":"text","p":[535.2,204],"s":"T. magnifica","c":"ax","size":11},{"t":"line","p":[58.7,156,58.7,218],"c":"accent","w":1.2,"dash":true},{"t":"text","p":[58.7,232],"s":"electron","c":"accent","size":10},{"t":"line","p":[244.7,156,244.7,218],"c":"accent","w":1.2,"dash":true},{"t":"text","p":[244.7,232],"s":"light microscope","c":"accent","size":10},{"t":"line","p":[412,156,412,218],"c":"accent","w":1.2,"dash":true},{"t":"text","p":[412,232],"s":"eye","c":"accent","size":10},{"t":"text","p":[325,262],"s":"size (logarithmic scale)","c":"ax","size":12}]}
---
Typical sizes of molecules, viruses, cells and organisms on a logarithmic scale. Every tick corresponds to a factor of ten. The dashed lines below the axis show the limits of resolution of the electron microscope, of the light microscope and of the eye.
:::

On the logarithmic scale the distance between two objects measures the ratio of their sizes. Between a ribosome ($20\un{nm}$) and *E. coli* ($2\un{\mu m}$) there are two ticks, a factor of a hundred; between *E. coli* and a human cell of $20\un{\mu m}$ there is one tick. Since volume grows with the cube of the linear size, one tick on the scale of lengths corresponds to a factor of a thousand in volumes: a few thousand bacteria such as *E. coli* fit into the volume of a human cell of that diameter.

At the ends of the scale there are surprising cases. The marine bacterium *Pelagibacter ubique*, perhaps the most abundant organism in the oceans, is a small rod from $0.12$ to $0.20\un{\mu m}$ wide and less than a micrometre long. At the other extreme, the bacterium *Thiomargarita magnifica*, described in 2022 in the mangroves of the Caribbean, forms filamentous cells almost a centimetre long on average, visible to the naked eye. Among eukaryotes, the egg of a bird before fertilisation is a single cell, and that of the ostrich, with a yolk of several centimetres, is the largest single cell known; it is, however, a special cell, almost entirely filled with food reserves.

### Seeing cells {#microscopi}

The human eye distinguishes two points separated by about a tenth of a millimetre. To see cells we need microscopes. The resolving power of a light microscope is limited by the diffraction of light: according to Abbe’s criterion two details can be told apart if they are separated by at least

$$d=\frac{\lambda}{2\,\mathrm{NA}},$$

where $\lambda$ is the wavelength of the light and NA the numerical aperture of the objective, which in oil-immersion objectives reaches about $1.4$. With green light, $\lambda=550\un{nm}$, we obtain $d\simeq0.2\un{\mu m}$. A bacterium can be seen under the light microscope, its internal details cannot; a virus or a ribosome is invisible. The electron microscope uses electrons with wavelengths of thousandths of a nanometre and resolves details of a few tenths of a nanometre, enough to see single large molecules.

This difference has concrete consequences for astrobiology. The structures of the meteorite ALH84001, less than a hundred nanometres long, could be observed only with the electron microscope, which shows the shape and the surface of objects and very little of their chemistry. A shape, on its own, is a weak clue: minerals too can grow in rounded or elongated forms that recall cells.

## Surface and volume {#superficie}

A cell exchanges matter and energy with the environment through the surface of its membrane: there the nutrients and the oxygen enter, from there the waste products and the heat leave. The reactions of metabolism, instead, take place in the whole volume. The ratio between the surface available for the exchanges and the volume that requires them is therefore a fundamental quantity for every cell.

For a sphere of radius $r$ and diameter $d=2r$ the surface area is $S=4\pi r^2$ and the volume is $V=\frac43\pi r^3$, so

::: legge Surface-to-volume ratio of a sphere
$$\frac SV=\frac{4\pi r^2}{\frac43\pi r^3}=\frac3r=\frac6d$$
The ratio is inversely proportional to the diameter: halving the diameter doubles it.
:::

The ratio has the dimensions of the inverse of a length, and is measured for example in $\mathrm{\mu m^{-1}}$. A spherical cell of $1\un{\mu m}$ has $S/V=6\un{\mu m^{-1}}$: every cubic micrometre of cytoplasm is served by six square micrometres of membrane. A cell of $10\un{\mu m}$ has $S/V=0.6\un{\mu m^{-1}}$, one of $100\un{\mu m}$ just $0.06\un{\mu m^{-1}}$ (figure 3). The minimal synthetic cell JCVI-syn3A, a sphere of about $400\un{nm}$, has $S/V=15\un{\mu m^{-1}}$.

::: figura sv
{"w":600,"h":300,"items":[{"t":"axes","o":[90,270],"x":[440,"diameter (µm)"],"y":[235,"S/V (µm⁻¹)"],"sx":70,"sy":52,"xt":[[0,"0.1"],[1,"1"],[2,"10"],[3,"100"],[4,"1000"]],"yt":[[0.5,"0.01"],[1.5,"0.1"],[2.5,"1"],[3.5,"10"]]},{"t":"plot","o":[90,270],"sx":70,"sy":52,"pts":[[0,4.2781513],[0.04,4.2381513],[0.08,4.1981513],[0.12,4.1581513],[0.16,4.1181513],[0.2,4.0781513],[0.24,4.0381513],[0.28,3.9981513],[0.32,3.9581513],[0.36,3.9181513],[0.4,3.8781513],[0.44,3.8381513],[0.48,3.7981513],[0.52,3.7581513],[0.56,3.7181513],[0.6,3.6781513],[0.64,3.6381513],[0.68,3.5981513],[0.72,3.5581513],[0.76,3.5181513],[0.8,3.4781513],[0.84,3.4381513],[0.88,3.3981513],[0.92,3.3581513],[0.96,3.3181513],[1,3.2781513],[1.04,3.2381513],[1.08,3.1981513],[1.12,3.1581513],[1.16,3.1181513],[1.2,3.0781513],[1.24,3.0381513],[1.28,2.9981513],[1.32,2.9581513],[1.36,2.9181513],[1.4,2.8781513],[1.44,2.8381513],[1.48,2.7981513],[1.52,2.7581513],[1.56,2.7181513],[1.6,2.6781513],[1.64,2.6381513],[1.68,2.5981513],[1.72,2.5581513],[1.76,2.5181513],[1.8,2.4781513],[1.84,2.4381513],[1.88,2.3981513],[1.92,2.3581513],[1.96,2.3181513],[2,2.2781513],[2.04,2.2381513],[2.08,2.1981513],[2.12,2.1581513],[2.16,2.1181513],[2.2,2.0781513],[2.24,2.0381513],[2.28,1.9981513],[2.32,1.9581513],[2.36,1.9181513],[2.4,1.8781513],[2.44,1.8381513],[2.48,1.7981513],[2.52,1.7581513],[2.56,1.7181513],[2.6,1.6781513],[2.64,1.6381513],[2.68,1.5981513],[2.72,1.5581513],[2.76,1.5181513],[2.8,1.4781513],[2.84,1.4381513],[2.88,1.3981513],[2.92,1.3581513],[2.96,1.3181513],[3,1.2781513],[3.04,1.2381513],[3.08,1.1981513],[3.12,1.1581513],[3.16,1.1181513],[3.2,1.0781513],[3.24,1.0381513],[3.28,0.9981513],[3.32,0.9581513],[3.36,0.9181513],[3.4,0.8781513],[3.44,0.8381513],[3.48,0.7981513],[3.52,0.7581513],[3.56,0.7181513],[3.6,0.6781513],[3.64,0.6381513],[3.68,0.5981513],[3.72,0.5581513],[3.76,0.5181513],[3.8,0.4781513],[3.84,0.4381513],[3.88,0.3981513],[3.92,0.3581513],[3.96,0.3181513],[4,0.2781513]],"c":"force2","w":2.4},{"t":"circle","p":[132.1,78.8,5],"c":"force"},{"t":"text","p":[138.1,68.8],"s":"JCVI-syn3A","c":"force","size":11,"a":"start"},{"t":"circle","p":[169.3,106.5,5],"c":"force"},{"t":"text","p":[175.3,96.5],"s":"E. coli","c":"force","size":11,"a":"start"},{"t":"circle","p":[251.1,167.2,5],"c":"force"},{"t":"text","p":[257.1,157.2],"s":"human cell","c":"force","size":11,"a":"start"},{"t":"circle","p":[305.5,207.7,5],"c":"force"},{"t":"text","p":[311.5,197.7],"s":"human egg cell","c":"force","size":11,"a":"start"},{"t":"circle","p":[361.3,249,5],"c":"force"},{"t":"text","p":[367.3,239],"s":"T. namibiensis","c":"force","size":11,"a":"start"}]}
---
Surface-to-volume ratio of a sphere as a function of diameter, with both axes on a logarithmic scale. The straight line has slope $-1$. The points show some real cells, approximated as spheres.
:::

The same effect can be seen by cutting an object into smaller pieces (figure 4). A cube of side $2\un{cm}$ has surface area $24\un{cm^2}$ and volume $8\un{cm^3}$, so $S/V=3\un{cm^{-1}}$. Cut into eight small cubes of side $1\un{cm}$, the total volume stays the same, while the total surface area doubles, $48\un{cm^2}$, and the ratio becomes $6\un{cm^{-1}}$. This is why icing sugar dissolves faster than sugar cubes, and why the tissue of a large organism is divided into many small cells instead of forming a single cell.

::: figura cubi
{"w":600,"h":268,"items":[{"t":"poly","pts":[[60,200],[180,200],[180,80],[60,80]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[60,80],[120,44],[240,44],[180,80]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[180,200],[240,164],[240,44],[180,80]],"c":"force2","w":1.8,"close":true},{"t":"text","p":[130,236],"s":"side 2 cm","c":"ax","size":12},{"t":"text","p":[130,254],"s":"S = 24 cm², V = 8 cm³","c":"muted","size":11},{"t":"arrow","p":[250,140,300,140],"c":"ax","w":2,"head":9},{"t":"text","p":[275,126],"s":"cut","c":"muted","size":11},{"t":"poly","pts":[[375,180],[431,180],[431,124],[375,124]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[375,124],[403,107.2],[459,107.2],[431,124]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[431,180],[459,163.2],[459,107.2],[431,124]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[470,180],[526,180],[526,124],[470,124]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[470,124],[498,107.2],[554,107.2],[526,124]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[526,180],[554,163.2],[554,107.2],[526,124]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[330,210],[386,210],[386,154],[330,154]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[330,154],[358,137.2],[414,137.2],[386,154]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[386,210],[414,193.2],[414,137.2],[386,154]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[425,210],[481,210],[481,154],[425,154]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[425,154],[453,137.2],[509,137.2],[481,154]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[481,210],[509,193.2],[509,137.2],[481,154]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[375,90],[431,90],[431,34],[375,34]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[375,34],[403,17.2],[459,17.2],[431,34]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[431,90],[459,73.2],[459,17.2],[431,34]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[470,90],[526,90],[526,34],[470,34]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[470,34],[498,17.2],[554,17.2],[526,34]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[526,90],[554,73.2],[554,17.2],[526,34]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[330,120],[386,120],[386,64],[330,64]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[330,64],[358,47.2],[414,47.2],[386,64]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[386,120],[414,103.2],[414,47.2],[386,64]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[425,120],[481,120],[481,64],[425,64]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[425,64],[453,47.2],[509,47.2],[481,64]],"c":"force3","w":1.8,"close":true},{"t":"poly","pts":[[481,120],[509,103.2],[509,47.2],[481,64]],"c":"force3","w":1.8,"close":true},{"t":"text","p":[470,236],"s":"8 small cubes of side 1 cm","c":"ax","size":12},{"t":"text","p":[470,254],"s":"S = 48 cm², V = 8 cm³","c":"muted","size":11}]}
---
A cube of side $2\un{cm}$ and the eight small cubes of side $1\un{cm}$ obtained by cutting it. The total volume is the same, the total surface area doubles.
:::

::: esempio Surface and volume of *E. coli*
*E. coli* is approximately a cylinder of diameter $1\un{\mu m}$ closed by two hemispheres, $2\un{\mu m}$ long in all. The volume is that of a cylinder $1\un{\mu m}$ long plus that of a sphere of radius $0.5\un{\mu m}$:

$$\begin{aligned}V&=\pi\cdot0.5^2\cdot1+\tfrac43\pi\cdot0.5^3\\&\simeq0.785+0.524=1.31\un{\mu m^3}.\end{aligned}$$

The surface area is the lateral area of the cylinder plus that of the sphere:

$$\begin{aligned}S&=2\pi\cdot0.5\cdot1+4\pi\cdot0.5^2\\&\simeq3.14+3.14=6.28\un{\mu m^2}.\end{aligned}$$

The ratio is $S/V\simeq4.8\un{\mu m^{-1}}$. A sphere with the same volume would have radius $0.68\un{\mu m}$ and $S/V\simeq4.4\un{\mu m^{-1}}$: the elongated shape gains about $9\%$ of surface area for the same volume.
:::

### The model of the laboratory {#modello}

The interactive model of this unit calculates $S/V=6/d$ for a spherical cell whose diameter is a multiple of a reference diameter: $d=a\cdot f$, where $a$ is the reference diameter, adjustable from $1$ to $20\un{\mu m}$, and $f$ is a dimensionless scale factor, from $0.5$ to $10$, on the horizontal axis. With $a=10\un{\mu m}$ and $f=2$ the diameter is $20\un{\mu m}$ and $S/V=0.3\un{\mu m^{-1}}$. The graph shows a hyperbola: doubling the factor halves the ratio, whatever the starting diameter.

## Diffusion: why cells are small {#diffusione}

Inside a small cell molecules move mainly by **diffusion**, that is, through the random motion due to thermal agitation. A diffusing molecule follows a zigzag path, and after a time $t$ it has moved away on average by a distance that grows with the square root of time. In three dimensions the mean square displacement is

$$\langle r^2\rangle=6Dt,$$

where $D$ is the **diffusion coefficient**, which depends on the molecule and on the medium. The time needed to cover a distance $x$ is therefore about $t\simeq x^2/(6D)$, and it grows with the square of the distance: to go ten times farther takes a hundred times longer.

The values of $D$ vary a great deal. A small molecule such as oxygen dissolved in water has $D\simeq2\times10^{-9}\un{m^2/s}$, that is, $2000\un{\mu m^2/s}$. A medium-sized protein in the crowded cytoplasm of a bacterium is much slower: for the green fluorescent protein in *E. coli* the measured value is $D\simeq8\un{\mu m^2/s}$. With these values a protein crosses a bacterium, one micrometre, in about two hundredths of a second; a cell of a hundred micrometres in about three and a half minutes; a distance of one centimetre in more than three weeks (figure 5).

::: figura diffusione
{"w":620,"h":310,"items":[{"t":"axes","o":[90,280],"x":[460,"distance"],"y":[250,"time (s)"],"sx":52,"sy":17,"xt":[[0,"0.1 µm"],[1,"1 µm"],[2,"10 µm"],[3,"100 µm"],[4,"1 mm"],[5,"1 cm"]],"yt":[[0,"10⁻⁶"],[2,"10⁻⁴"],[4,"10⁻²"],[6,"10⁰"],[8,"10²"],[10,"10⁴"],[12,"10⁶"],[14,"10⁸"]]},{"t":"plot","o":[90,280],"sx":52,"sy":17,"pts":[[0.05,0.0208188],[0.1,0.1208188],[0.15,0.2208188],[0.2,0.3208188],[0.25,0.4208188],[0.3,0.5208188],[0.35,0.6208188],[0.4,0.7208188],[0.45,0.8208188],[0.5,0.9208188],[0.55,1.0208188],[0.6,1.1208188],[0.65,1.2208188],[0.7,1.3208188],[0.75,1.4208188],[0.8,1.5208188],[0.85,1.6208188],[0.9,1.7208188],[0.95,1.8208188],[1,1.9208188],[1.05,2.0208188],[1.1,2.1208188],[1.15,2.2208188],[1.2,2.3208188],[1.25,2.4208188],[1.3,2.5208188],[1.35,2.6208188],[1.4,2.7208188],[1.45,2.8208188],[1.5,2.9208188],[1.55,3.0208188],[1.6,3.1208188],[1.65,3.2208188],[1.7,3.3208188],[1.75,3.4208188],[1.8,3.5208188],[1.85,3.6208188],[1.9,3.7208188],[1.95,3.8208188],[2,3.9208188],[2.05,4.0208188],[2.1,4.1208188],[2.15,4.2208188],[2.2,4.3208188],[2.25,4.4208188],[2.3,4.5208188],[2.35,4.6208188],[2.4,4.7208188],[2.45,4.8208188],[2.5,4.9208188],[2.55,5.0208188],[2.6,5.1208188],[2.65,5.2208188],[2.7,5.3208188],[2.75,5.4208188],[2.8,5.5208188],[2.85,5.6208188],[2.9,5.7208188],[2.95,5.8208188],[3,5.9208188],[3.05,6.0208188],[3.1,6.1208188],[3.15,6.2208188],[3.2,6.3208188],[3.25,6.4208188],[3.3,6.5208188],[3.35,6.6208188],[3.4,6.7208188],[3.45,6.8208188],[3.5,6.9208188],[3.55,7.0208188],[3.6,7.1208188],[3.65,7.2208188],[3.7,7.3208188],[3.75,7.4208188],[3.8,7.5208188],[3.85,7.6208188],[3.9,7.7208188],[3.95,7.8208188],[4,7.9208188],[4.05,8.0208188],[4.1,8.1208188],[4.15,8.2208188],[4.2,8.3208188],[4.25,8.4208188],[4.3,8.5208188],[4.35,8.6208188],[4.4,8.7208188],[4.45,8.8208188],[4.5,8.9208188],[4.55,9.0208188],[4.6,9.1208188],[4.65,9.2208188],[4.7,9.3208188],[4.75,9.4208188],[4.8,9.5208188],[4.85,9.6208188],[4.9,9.7208188],[4.95,9.8208188],[5,9.9208188]],"c":"force2","w":2.4},{"t":"text","p":[344,103.3],"s":"oxygen in water","c":"force2","size":11,"a":"end"},{"t":"plot","o":[90,280],"sx":52,"sy":17,"pts":[[0,2.3187588],[0.05,2.4187588],[0.1,2.5187588],[0.15,2.6187588],[0.2,2.7187588],[0.25,2.8187588],[0.3,2.9187588],[0.35,3.0187588],[0.4,3.1187588],[0.45,3.2187588],[0.5,3.3187588],[0.55,3.4187588],[0.6,3.5187588],[0.65,3.6187588],[0.7,3.7187588],[0.75,3.8187588],[0.8,3.9187588],[0.85,4.0187588],[0.9,4.1187588],[0.95,4.2187588],[1,4.3187588],[1.05,4.4187588],[1.1,4.5187588],[1.15,4.6187588],[1.2,4.7187588],[1.25,4.8187588],[1.3,4.9187588],[1.35,5.0187588],[1.4,5.1187588],[1.45,5.2187588],[1.5,5.3187588],[1.55,5.4187588],[1.6,5.5187588],[1.65,5.6187588],[1.7,5.7187588],[1.75,5.8187588],[1.8,5.9187588],[1.85,6.0187588],[1.9,6.1187588],[1.95,6.2187588],[2,6.3187588],[2.05,6.4187588],[2.1,6.5187588],[2.15,6.6187588],[2.2,6.7187588],[2.25,6.8187588],[2.3,6.9187588],[2.35,7.0187588],[2.4,7.1187588],[2.45,7.2187588],[2.5,7.3187588],[2.55,7.4187588],[2.6,7.5187588],[2.65,7.6187588],[2.7,7.7187588],[2.75,7.8187588],[2.8,7.9187588],[2.85,8.0187588],[2.9,8.1187588],[2.95,8.2187588],[3,8.3187588],[3.05,8.4187588],[3.1,8.5187588],[3.15,8.6187588],[3.2,8.7187588],[3.25,8.8187588],[3.3,8.9187588],[3.35,9.0187588],[3.4,9.1187588],[3.45,9.2187588],[3.5,9.3187588],[3.55,9.4187588],[3.6,9.5187588],[3.65,9.6187588],[3.7,9.7187588],[3.75,9.8187588],[3.8,9.9187588],[3.85,10.0187588],[3.9,10.1187588],[3.95,10.2187588],[4,10.3187588],[4.05,10.4187588],[4.1,10.5187588],[4.15,10.6187588],[4.2,10.7187588],[4.25,10.8187588],[4.3,10.9187588],[4.35,11.0187588],[4.4,11.1187588],[4.45,11.2187588],[4.5,11.3187588],[4.55,11.4187588],[4.6,11.5187588],[4.65,11.6187588],[4.7,11.7187588],[4.75,11.8187588],[4.8,11.9187588],[4.85,12.0187588],[4.9,12.1187588],[4.95,12.2187588],[5,12.3187588]],"c":"force","w":2.4},{"t":"text","p":[344,62.6],"s":"protein in the cytoplasm","c":"force","size":11,"a":"end"},{"t":"line","p":[90,178,350,178],"c":"muted","w":1,"dash":true},{"t":"text","p":[356,182],"s":"1 s","c":"muted","size":10,"a":"start"},{"t":"line","p":[90,117.5,350,117.5],"c":"muted","w":1,"dash":true},{"t":"text","p":[356,121.5],"s":"1 hour","c":"muted","size":10,"a":"start"},{"t":"line","p":[90,94.1,350,94.1],"c":"muted","w":1,"dash":true},{"t":"text","p":[356,98.1],"s":"1 day","c":"muted","size":10,"a":"start"}]}
---
Diffusion time as a function of distance, $t=x^2/(6D)$, for oxygen in water and for a protein in the bacterial cytoplasm, on a logarithmic scale. The slope $2$ of the lines expresses the growth with the square of the distance.
:::

For a cell of the size of a bacterium diffusion is extremely fast: molecules explore the whole volume in fractions of a second, and the cell has no need of internal transport systems. For a cell a hundred times larger the times become ten thousand times longer. Eukaryotic cells compensate with the cytoskeleton, along which motor proteins carry vesicles and organelles at speeds of about one micrometre per second, regardless of distance; with internal compartments, which concentrate the reactions in small volumes; and with the movement of the cytoplasm, which in some large plant cells flows in currents visible under the microscope.

### The maximum size of an organism without circulation {#krogh}

Diffusion also sets a limit to the size of multicellular organisms. Consider a spherical organism of radius $R$ that consumes oxygen uniformly, with a consumption $q$ per unit volume, and that receives oxygen only by diffusion from the surface, where the concentration is $c_0$. Solving the diffusion equation shows that the concentration at the centre is $c_0-qR^2/(6D)$. For it not to vanish, the radius must satisfy

$$R\le R_\mathrm{max}=\sqrt{\frac{6Dc_0}{q}}.$$

The result is easy to read: the higher the consumption, the smaller the organism must be; the more oxygen there is in the environment, the larger it can become.

::: esempio An organism that breathes like us, without blood
The human body at rest consumes about $250\un{mL}$ of oxygen per minute, that is, about $1.86\times10^{-4}\un{mol/s}$; spread over a volume of about $0.07\un{m^3}$, this gives an average consumption $q\simeq2.7\times10^{-3}\un{mol/(m^3\,s)}$. Water in equilibrium with air at $25\,^\circ\mathrm C$ contains about $c_0=0.26\un{mol/m^3}$ of oxygen, and $D\simeq2\times10^{-9}\un{m^2/s}$. Then

$$\begin{aligned}R_\mathrm{max}&\simeq\sqrt{\frac{6\cdot2\times10^{-9}\cdot0.26}{2.7\times10^{-3}}}\un{m}\\&\simeq1\un{mm}.\end{aligned}$$

An organism with our metabolism, without a circulatory system, could not exceed a few millimetres. Larger animals solve the problem by carrying oxygen close to every cell with the blood; sponges and jellyfish, which have no blood, make water flow through their bodies or are made of thin tissues with little activity.
:::

## Shapes that increase the surface {#forme}

The sphere is the shape that encloses the maximum volume with the minimum surface. For a cell that has to exchange a great deal with its environment it is therefore the worst shape, and many cells depart from it. Rod-shaped bacteria, as we saw for *E. coli*, gain surface by lengthening; flat cells, such as red blood cells, gain it by flattening. The human red blood cell is a biconcave disc about $8\un{\mu m}$ in diameter and $2\un{\mu m}$ thick, with a surface area about $40\%$ larger than that of a sphere of the same volume: a shape suited to loading and unloading oxygen rapidly.

The cells of the small intestine that absorb food carry on the surface facing the inside of the intestine thousands of thin projections, the **microvilli**, which multiply the area of the membrane by about twenty. The cells of roots form long, thin root hairs. In mitochondria the inner membrane is folded into cristae that increase its area, and with it the number of machines that produce ATP.

For a cylinder of radius $r$ and length $L$ much greater than the radius, neglecting the bases, the lateral area is $2\pi rL$ and the volume $\pi r^2L$: the ratio is $2/r$ and depends only on the radius. A thin filament can therefore become very long without losing surface-to-volume ratio, and this is the strategy of many fungi, which grow in the form of filaments, the hyphae, a few micrometres wide and even metres long.

## Giant cells {#giganti}

If diffusion and the surface-to-volume ratio favour small cells, how can cells of a millimetre or a centimetre exist? The known giant cells get round the problem in ingenious ways, and precisely for this reason they confirm the rule.

The bacterium *Thiomargarita namibiensis*, discovered in 1999 in the sediments off Namibia, forms spherical cells up to three quarters of a millimetre in diameter. Almost all the volume is occupied by a large vacuole full of nitrate, a chemical reserve that the bacterium uses to oxidise the sulfide of the sediments. The active cytoplasm is a thin layer under the membrane, a few micrometres thick: for the molecules that diffuse in it the cell behaves like a thin film, and the distances to be covered remain those of an ordinary bacterium. *Thiomargarita magnifica*, almost a centimetre long on average, also has a large central vacuole and keeps its DNA in numerous small compartments surrounded by membrane, distributed along the whole cell, each close to the portion of cytoplasm it controls.

The bacterium *Epulopiscium*, which lives in the intestine of some surgeonfish and exceeds half a millimetre in length, solves the problem of information in another way: it contains tens of thousands of copies of its own genome, distributed near the membrane, so that every region of the cell has instructions within reach. Among eukaryotes, some green algae such as *Acetabularia*, several centimetres tall, or the bubble algae of the genus *Valonia*, are enormous single cells, with large vacuoles and a cytoplasm in continuous motion.

Giant cells show that large sizes are possible, provided that the active cytoplasm is kept thin, that the information is distributed or that materials are actively transported. None of these solutions removes the geometrical constraint: they get round it.

## How small a cell can be {#minima}

At the opposite end of the scale the question is subtler. A cell must contain at least its genome, the machines for copying it and reading it, the ribosomes, the enzymes of metabolism, and a membrane that encloses everything. Every component occupies a space that cannot be compressed beyond a certain limit. How small, then, can a cell that lives autonomously be?

In 1998 the national academies of sciences of the United States brought together biologists, chemists and planetary scientists in a workshop on the minimum size of microorganisms, called precisely after the case of the meteorite ALH84001. Among the estimates discussed, one of the most quoted gives a minimum diameter of about $0.25$–$0.30\un{\mu m}$ for a free-living cell, corresponding to a volume of about one hundredth of a cubic micrometre. Below this threshold there is no room for a genome that encodes several hundred proteins, for several hundred ribosomes and for the other molecules required.

Later observations have confirmed the estimate. The smallest known cells that live autonomously, such as *Pelagibacter ubique*, have volumes of about one hundredth of a cubic micrometre. In 2015 a group at the University of California described groundwater bacteria, belonging to groups never cultured in the laboratory, with an average volume of just $0.009\un{\mu m^3}$, equal to that of a sphere about $0.26\un{\mu m}$ in diameter. These cells contain a few densely packed ribosomes, have reduced genomes and an incomplete metabolism, and probably depend on other microorganisms for many substances. The archaeon *Nanoarchaeum equitans*, with cells of about $0.4\un{\mu m}$ and a genome of less than five hundred thousand base pairs, lives attached to the surface of another archaeon, from which it receives lipids and other molecules. The smallest cells, then, reach the limit by partly giving up being self-sustaining.

The minimal synthetic cell JCVI-syn3A, derived from the reduced genome of a mycoplasma, has $493$ genes on a chromosome of $543{,}000$ base pairs, forms spherical cells of about $400\un{nm}$ and divides in about two hours in a medium extremely rich in nutrients, which supplies it with almost all the building blocks ready-made. It is a good reference for the minimum necessary to life as we know it: a few hundred genes, a few hundred ribosomes, a sphere of a few tenths of a micrometre (figure 6).

::: figura minima
{"w":700,"h":255,"items":[{"t":"circle","p":[32,196,4],"c":"force4"},{"t":"text","p":[32,222],"s":"ribosome","c":"ax","size":11},{"t":"text","p":[32,238],"s":"20 nm","c":"muted","size":10},{"t":"poly","pts":[[106,190],[105.9,191.3],[105.7,192.6],[105.2,193.8],[104.7,195],[103.9,196.1],[103.1,197.1],[102.1,197.9],[101,198.7],[99.8,199.2],[98.6,199.7],[97.3,199.9],[96,200],[94.7,199.9],[93.4,199.7],[92.2,199.2],[91,198.7],[89.9,197.9],[88.9,197.1],[88.1,196.1],[87.3,195],[86.8,193.8],[86.3,192.6],[86.1,191.3],[86,190],[86.1,188.7],[86.3,187.4],[86.8,186.2],[87.3,185],[88.1,183.9],[88.9,182.9],[89.9,182.1],[91,181.3],[92.2,180.8],[93.4,180.3],[94.7,180.1],[96,180],[97.3,180.1],[98.6,180.3],[99.8,180.8],[101,181.3],[102.1,182.1],[103.1,182.9],[103.9,183.9],[104.7,185],[105.2,186.2],[105.7,187.4],[105.9,188.7]],"c":"accent","w":2,"close":true},{"t":"text","p":[96,222],"s":"ALH84001","c":"ax","size":11},{"t":"text","p":[96,238],"s":"50 nm","c":"muted","size":10},{"t":"poly","pts":[[221.6,148.4],[221.2,155.1],[219.8,161.8],[217.7,168.1],[214.7,174.2],[210.9,179.8],[206.5,184.9],[201.4,189.3],[195.8,193.1],[189.7,196.1],[183.4,198.2],[176.7,199.6],[170,200],[163.3,199.6],[156.6,198.2],[150.3,196.1],[144.2,193.1],[138.6,189.3],[133.5,184.9],[129.1,179.8],[125.3,174.2],[122.3,168.1],[120.2,161.8],[118.8,155.1],[118.4,148.4],[118.8,141.7],[120.2,135],[122.3,128.7],[125.3,122.6],[129.1,117],[133.5,111.9],[138.6,107.5],[144.2,103.7],[150.3,100.7],[156.6,98.6],[163.3,97.2],[170,96.8],[176.7,97.2],[183.4,98.6],[189.7,100.7],[195.8,103.7],[201.4,107.5],[206.5,111.9],[210.9,117],[214.7,122.6],[217.7,128.7],[219.8,135],[221.2,141.7]],"c":"force3","w":2,"close":true},{"t":"text","p":[170,222],"s":"ultra-small","c":"ax","size":11},{"t":"text","p":[170,238],"s":"260 nm","c":"muted","size":10},{"t":"poly","pts":[[410,120],[409.3,130.4],[407.3,140.7],[403.9,150.6],[399.3,160],[393.5,168.7],[386.6,176.6],[378.7,183.5],[370,189.3],[360.6,193.9],[350.7,197.3],[340.4,199.3],[330,200],[319.6,199.3],[309.3,197.3],[299.4,193.9],[290,189.3],[281.3,183.5],[273.4,176.6],[266.5,168.7],[260.7,160],[256.1,150.6],[252.7,140.7],[250.7,130.4],[250,120],[250.7,109.6],[252.7,99.3],[256.1,89.4],[260.7,80],[266.5,71.3],[273.4,63.4],[281.3,56.5],[290,50.7],[299.4,46.1],[309.3,42.7],[319.6,40.7],[330,40],[340.4,40.7],[350.7,42.7],[360.6,46.1],[370,50.7],[378.7,56.5],[386.6,63.4],[393.5,71.3],[399.3,80],[403.9,89.4],[407.3,99.3],[409.3,109.6]],"c":"force2","w":2,"close":true},{"t":"text","p":[330,222],"s":"JCVI-syn3A","c":"ax","size":11},{"t":"text","p":[330,238],"s":"400 nm","c":"muted","size":10},{"t":"poly","pts":[[472,200],[467,199.6],[462.1,198.4],[457.5,196.5],[453.2,193.9],[449.4,190.6],[446.1,186.8],[443.5,182.5],[441.6,177.9],[440.4,173],[440,168],[440.4,163],[441.6,158.1],[443.5,153.5],[446.1,149.2],[449.4,145.4],[453.2,142.1],[457.5,139.5],[462.1,137.6],[467,136.4],[472,136],[648,136],[653,136.4],[657.9,137.6],[662.5,139.5],[666.8,142.1],[670.6,145.4],[673.9,149.2],[676.5,153.5],[678.4,158.1],[679.6,163],[680,168],[679.6,173],[678.4,177.9],[676.5,182.5],[673.9,186.8],[670.6,190.6],[666.8,193.9],[662.5,196.5],[657.9,198.4],[653,199.6],[648,200]],"c":"force","w":2,"close":true},{"t":"text","p":[560,222],"s":"Pelagibacter","c":"ax","size":11},{"t":"text","p":[560,238],"s":"160 × 600 nm","c":"muted","size":10},{"t":"line","p":[20,120,690,120],"c":"accent","w":1.2,"dash":true},{"t":"text","p":[690,114],"s":"limit of the light microscope, 200 nm","c":"accent","size":10,"a":"end"},{"t":"line","p":[20,200,690,200],"c":"muted","w":0.8}]}
---
Comparison to scale of some structures near the lower limit of size: a ribosome, one of the structures of the meteorite ALH84001, an ultra-small groundwater bacterium, the synthetic cell JCVI-syn3A and *Pelagibacter ubique*. The line shows the limit of resolution of the light microscope.
:::

::: approfondimento The genome takes up space
A base pair of DNA has a mass of about $650\un{g/mol}$. The genome of JCVI-syn3A, $543{,}000$ base pairs, therefore has a mass of about $5.9\times10^{-16}\un{g}$ and, with a density of about $1.7\un{g/cm^3}$, a volume of about $3.4\times10^{-4}\un{\mu m^3}$. A sphere $50\un{nm}$ in diameter has a volume of $6.5\times10^{-5}\un{\mu m^3}$: five times less. Even compressed to the utmost, the DNA of the simplest cell would not fit in it.
:::

## The case of ALH84001 {#alh84001}

The meteorite ALH84001 is an igneous rock of almost two kilograms, formed by the crystallisation of a magma about $4.09$ billion years ago, when Mars was young. About four billion years ago it was crossed by fluids that deposited small globules of carbonates in it; about sixteen million years ago an impact launched it into space, and about thirteen thousand years ago it fell in Antarctica, where it stayed in the ice until 1984. That it comes from Mars is shown by the isotopic composition of its oxygen, equal to that of the other Martian meteorites; some of these contain bubbles of gas with the same composition as the atmosphere of Mars measured by the Viking landers.

In 1996 McKay and co-workers proposed four clues of life, all linked to the carbonate globules. The first was the globules themselves, which according to the authors had formed in water at moderate temperatures. The second was polycyclic aromatic hydrocarbons, organic molecules present on the fracture surfaces near the globules. The third was crystals of magnetite, an iron oxide, similar in shape and size to those produced by some bacteria on Earth that use them to orient themselves in the magnetic field. The fourth was the ovoid and elongated structures of twenty to a hundred nanometres. The authors admitted that each clue, taken on its own, could be explained without life, while arguing that the whole set, in the same place, made the biological hypothesis the simplest.

In the following years every clue was re-examined.

- Carbonates can form without life, even at temperatures higher than those proposed, by simple precipitation from fluids rich in carbon dioxide.
- Part of the organic molecules turned out to be contamination from the Earth, absorbed during the millennia spent in the Antarctic ice; the molecules of Martian origin can be explained by chemical reactions among rocks, water and carbon dioxide, as was shown in 2022 by an analysis by Steele and co-workers.
- Similar crystals of magnetite form without life when iron carbonates are heated, for example by an impact.
- Some of the elongated structures were partly an effect of the metal coating used for electron microscopy, and in any case they were too small to contain what a cell needs.

Today the great majority of researchers think that ALH84001 contains no evidence of Martian life. Already in 2006 Shaw considered the biological origin of the nanostructures unlikely. The affair has nonetheless left an important legacy: it gave impetus to the birth of astrobiology as a discipline, it showed how difficult it is to recognise a trace of life in a rock, and it led to the definition of more rigorous criteria for **biosignatures**, discussed in the chapters [The first traces of life and geological time](unit:biology-16) and [Biosignatures and false positives](unit:biology-33).

::: storia Nanobacteria
In the same years some researchers claimed to have found in human blood and in kidney stones “nanobacteria” of a few tens of nanometres, able to multiply in culture. Later studies, published in 2008, showed that they were particles of calcium minerals coated with proteins, which grow and aggregate by simple chemical precipitation. Growth and shape, once again, were not enough to prove life.
:::

## An experiment: cubes of gelatine and red cabbage {#esperienza}

Red cabbage juice changes colour with acidity: it is purple in neutral water, green-blue in a basic environment and red in an acidic one. It can be used to see how a substance diffuses inside blocks of different sizes.

::: metodo Diffusion in cubes of gelatine
**Materials.** Half a red cabbage, water, a teaspoon of sodium bicarbonate, sheet or powdered gelatine for about half a litre of liquid, white vinegar, a flat dish, a knife, a ruler, a stopwatch.

**Procedure.** Cut the cabbage into pieces, boil it for ten minutes in half a litre of water and strain the juice. Dissolve the gelatine in the hot juice, add the bicarbonate until the colour becomes green-blue, pour into the dish in a layer of about $3\un{cm}$ and leave to set in the refrigerator. Cut cubes of side $0.5$, $1$ and $2\un{cm}$ and immerse them together in the vinegar. After ten minutes take them out, dry them, cut them in half and measure with the ruler the thickness of the layer that has turned red.

**Analysis.** The thickness of the coloured layer should be the same for all the cubes. Calculate for each cube the fraction of the volume reached by the acid: if the layer has thickness $\delta$ and the cube side $L$, the core that has stayed green is a cube of side $L-2\delta$. Repeat with a time twice as long and check that the thickness grows by about $\sqrt2$, as expected for diffusion.

**Safety.** Take care with the boiling water and the knife. The cubes must not be eaten.
:::

The experiment shows to the naked eye what a cell goes through on a small scale: in the same time a small cube is reached almost completely, a large one only at the surface. A cell as large as the two-centimetre cube, depending only on diffusion, would have a centre always short of nutrients.

## Common mistakes {#errori}

::: errore Believing that the surface-to-volume ratio is a pure number
The ratio has the dimensions of the inverse of a length. The numerical value depends on the unit used: $6\un{\mu m^{-1}}$ are equivalent to $6\times10^{6}\un{m^{-1}}$. To compare two cells the same unit must be used.
:::

::: errore Thinking that diffusion times grow like distance
Diffusion time grows with the square of the distance. A molecule that crosses a bacterium in one hundredth of a second takes almost three hours to cover a millimetre in the same conditions.
:::

::: errore Holding that prokaryotes are always smaller than eukaryotes
Usually it is so, and yet there are bacteria a centimetre long and single-celled eukaryotes smaller than a micrometre, such as the marine alga *Ostreococcus tauri*.
:::

::: errore Considering viruses very small cells
Viruses have no ribosomes or metabolism of their own and multiply only inside a cell. Many are smaller than the smallest cells, while some giant viruses are larger than certain bacteria.
:::

::: errore Recognising life by its shape
Rounded or elongated structures of cellular size also form in minerals. A convincing biosignature requires several independent clues, including the chemistry, the distribution of isotopes and the compatibility of the size with the contents of a cell.
:::

::: errore Forgetting that volume grows with the cube
Doubling the diameter of a cell multiplies its volume by eight and its surface by four. This is why growing without changing shape reduces the surface-to-volume ratio.
:::

## Summary {#sintesi}

::: sintesi In short
- All organisms are made of cells, the cell is the smallest living unit and every cell arises from another cell. The origin of the first cell stays outside the cell theory and is an open problem.
- Every cell has a membrane, an aqueous cytoplasm, a genome of DNA, ribosomes and a system for obtaining energy.
- Prokaryotes, bacteria and archaea, have no nucleus and no large internal compartments and usually measure from a few tenths of a micrometre to a few micrometres; eukaryotes have a nucleus and organelles and usually measure from a few micrometres to a few tens.
- For a sphere $S/V=6/d$: the ratio of surface to volume is inversely proportional to the diameter.
- Diffusion time grows with the square of the distance, $t\simeq x^2/(6D)$. Small cells are supplied by diffusion in fractions of a second; large ones need active transport and compartments.
- An organism that receives oxygen only by diffusion cannot exceed a radius $R_\mathrm{max}=\sqrt{6Dc_0/q}$, about a millimetre with the metabolism of an animal.
- Elongated, flattened or folded shapes increase the surface for the same volume. Giant cells reduce the thickness of the active cytoplasm or multiply the copies of the genome.
- The minimum diameter of a free-living cell is about $0.25$–$0.30\un{\mu m}$. The smallest known cells depend partly on other organisms.
- The structures of twenty to a hundred nanometres in the meteorite ALH84001 are too small to be cells, and the other clues proposed in 1996 can be explained without life.
:::

## Glossary {#glossario}

- **Cytoplasm**: contents of the cell enclosed by the plasma membrane, excluding the nucleus in eukaryotes.
- **Cytoskeleton**: network of protein filaments that gives the eukaryotic cell its shape and along which the motor proteins move.
- **Diffusion coefficient**: constant $D$ that links the mean square displacement of a molecule to time, $\langle r^2\rangle=6Dt$ in three dimensions.
- **Diffusion**: net movement of molecules due to their random motion, from where they are more concentrated to where they are less so.
- **Eukaryote**: organism whose cells have a nucleus and internal compartments bounded by membranes.
- **Microvilli**: thin projections of the membrane that increase the absorbing surface of a cell.
- **Nucleoid**: region of the cytoplasm of a prokaryote in which the DNA is found.
- **Organelle**: compartment of the eukaryotic cell with a specific function, such as the mitochondrion or the chloroplast.
- **Resolving power**: minimum distance between two points that an optical instrument manages to tell apart.
- **Prokaryote**: single-celled organism without a nucleus; includes bacteria and archaea.
- **Surface-to-volume ratio**: surface area of a body divided by its volume; for a sphere it is $6/d$.
- **Ribosome**: complex of RNA and proteins that builds proteins by reading messenger RNA.
- **Cell theory**: principle by which all organisms are made of cells and every cell derives from another cell.
- **Vacuole**: large compartment bounded by a membrane, full of liquid, typical of plant cells and of some giant bacteria.

## Exercises {#esercizi}

::: esercizio Two cells compared [base]
Calculate the surface-to-volume ratio of two spherical cells of diameter $2\un{\mu m}$ and $20\un{\mu m}$. By how much do the two ratios differ?
>>> soluzione
With $S/V=6/d$: for $d=2\un{\mu m}$ we have $3\un{\mu m^{-1}}$, for $d=20\un{\mu m}$ we have $0.3\un{\mu m^{-1}}$. The diameter is ten times larger and the ratio ten times smaller.
:::

::: esercizio Cutting a cube [base]
A cube of side $3\un{cm}$ is cut into small cubes of side $1\un{cm}$. How many small cubes are obtained? How do the total surface area and the surface-to-volume ratio change?
>>> soluzione
We obtain $3^3=27$ small cubes. The volume stays $27\un{cm^3}$. The surface area goes from $6\cdot9=54\un{cm^2}$ to $27\cdot6=162\un{cm^2}$, that is, it triples. The ratio goes from $54/27=2\un{cm^{-1}}$ to $162/27=6\un{cm^{-1}}$.
:::

::: esercizio Blue light under the microscope [base]
What is the resolving power of a light microscope with an objective of numerical aperture $1.4$ and blue light of wavelength $450\un{nm}$? Can the width of *Pelagibacter ubique*, from $0.12$ to $0.20\un{\mu m}$, be measured?
>>> soluzione
$d=\lambda/(2\,\mathrm{NA})=450/2.8\un{nm}$, that is, about $0.16\un{\mu m}$. The width of the cell is close to the limit: the wider cells appear as barely resolved objects, the thinner ones as points without details. To measure the width the electron microscope is needed.
:::

::: esercizio Bacteria in a human cell [base]
How many bacteria such as *E. coli*, with volume $1.31\un{\mu m^3}$, would fit by volume into a spherical human cell of diameter $20\un{\mu m}$?
>>> soluzione
The volume of the human cell is $\frac{\pi}{6}\cdot20^3\simeq4190\un{\mu m^3}$. The ratio of the volumes is $4190/1.31\simeq3200$: about three thousand bacteria.
:::

::: esercizio The water of a bacterium [base]
The volume of *E. coli* is about $1\un{\mu m^3}$ and $70\%$ of the cell is water. How many water molecules does it contain, if the density of water is $1\un{g/cm^3}$?
>>> soluzione
The volume of water is $0.7\un{\mu m^3}=0.7\times10^{-12}\un{cm^3}$, that is, $0.7\times10^{-12}\un{g}$. Divided by $18\un{g/mol}$ and multiplied by Avogadro’s number it gives about $2.3\times10^{10}$ molecules.
:::

::: esercizio True or false on the cell theory [base]
Say whether each statement is true or false: (a) every organism is made of cells; (b) a virus is a very small cell; (c) the cell theory explains how the first cell arose; (d) Pasteur’s experiments ruled out the spontaneous generation of microbes in a sterilised broth.
>>> soluzione
(a) True. (b) False: a virus has no ribosomes or metabolism and multiplies only inside a cell. (c) False: the theory states that every cell derives from another cell and leaves the origin of the first one open. (d) True, in the conditions of the experiment.
:::

::: esercizio Diffusion times [medio]
Estimate with $t\simeq x^2/(6D)$ the time that dissolved oxygen, with $D=2\times10^{-9}\un{m^2/s}$, takes to cover $1\un{mm}$, and the time that a protein, with $D=8\un{\mu m^2/s}$, takes to cover $10\un{\mu m}$.
>>> soluzione
For oxygen: $t\simeq(10^{-3})^2/(6\cdot2\times10^{-9})\un{s}\simeq83\un{s}$. For the protein: $t\simeq100/48\un{s}\simeq2.1\un{s}$. The protein is more than two hundred times slower, because it is large and moves in a crowded cytoplasm.
:::

::: esercizio The shape of the red blood cell [medio]
A human red blood cell has a volume of about $90\un{\mu m^3}$ and a surface area of about $136\un{\mu m^2}$. Calculate the surface area of a sphere with the same volume and the gain in surface due to the disc shape.
>>> soluzione
The radius of the sphere is $r=(3V/4\pi)^{1/3}\simeq2.78\un{\mu m}$, and its surface area $4\pi r^2\simeq97\un{\mu m^2}$. The red blood cell has $136/97\simeq1.40$ times the surface area of the sphere, that is, about $40\%$ more.
:::

::: esercizio A fungal filament [medio]
A fungal hypha is a cylinder of radius $2.5\un{\mu m}$ and length $1\un{cm}$. Calculate its surface-to-volume ratio, neglecting the bases, and compare it with that of a sphere of the same volume.
>>> soluzione
For the cylinder $S/V=2/r=0.8\un{\mu m^{-1}}$. The volume is $\pi\cdot2.5^2\cdot10^4\simeq1.96\times10^5\un{\mu m^3}$; a sphere with this volume has a radius of about $36\un{\mu m}$ and $S/V=3/r\simeq0.083\un{\mu m^{-1}}$. The filament has a ratio almost ten times greater.
:::

::: esercizio More oxygen, larger animals [medio]
About three hundred million years ago, in the Carboniferous, the atmosphere perhaps contained $35\%$ oxygen instead of the present $21\%$, and there lived insects with a wingspan of seventy centimetres. By how much does the maximum radius $R_\mathrm{max}=\sqrt{6Dc_0/q}$ grow if the concentration $c_0$ grows in the same proportion as the oxygen in the air? And if the consumption $q$ doubles?
>>> soluzione
The radius grows as $\sqrt{c_0}$: $\sqrt{35/21}\simeq1.29$, about $29\%$ more. If $q$ doubles the radius shrinks by a factor of $\sqrt2$, that is, to about $71\%$. Insects breathe through small tubes, the tracheae, in which oxygen arrives by diffusion: more oxygen in the air allows longer tubes and larger bodies.
:::

::: esercizio How much membrane in a small sphere [medio]
A bilayer membrane is about $4.5\un{nm}$ thick. What fraction of the volume of a sphere of diameter $50\un{nm}$ is occupied by the membrane? And for a sphere of $400\un{nm}$?
>>> soluzione
The internal volume is that of a sphere with the diameter reduced by $2\cdot4.5=9\un{nm}$. For $d=50\un{nm}$ the internal fraction is $(41/50)^3\simeq0.551$, and the membrane occupies about $45\%$ of the volume. For $d=400\un{nm}$ the internal fraction is $(391/400)^3\simeq0.934$, and the membrane occupies about $7\%$.
:::

::: esercizio The ultra-small bacterium [medio]
The ultra-small groundwater bacteria have an average volume of $0.009\un{\mu m^3}$. What diameter would a sphere of this volume have? How many of them would fit into an *E. coli* of $1.31\un{\mu m^3}$?
>>> soluzione
From $V=\pi d^3/6$ we obtain $d=(6V/\pi)^{1/3}\simeq0.26\un{\mu m}$. The ratio of the volumes is $1.31/0.009\simeq146$: about a hundred and fifty.
:::

::: esercizio A genome in a sphere [avanzato]
The genome of JCVI-syn3A has $543{,}000$ base pairs; a base pair has a mass of about $650\un{g/mol}$ and DNA a density of about $1.7\un{g/cm^3}$. Calculate the volume of the genome and compare it with the volume of spheres of diameter $50$ and $100\un{nm}$.
>>> soluzione
The mass is

$$m=\frac{543{,}000\cdot650}{6.022\times10^{23}}\un{g}\simeq5.86\times10^{-16}\un{g}.$$

The volume is

$$\begin{aligned}V&=\frac{5.86\times10^{-16}}{1.7}\un{cm^3}\\&\simeq3.4\times10^{-4}\un{\mu m^3}.\end{aligned}$$

A sphere of $50\un{nm}$ has volume $6.5\times10^{-5}\un{\mu m^3}$, about five times less than the genome; a sphere of $100\un{nm}$ has volume $5.2\times10^{-4}\un{\mu m^3}$, and the DNA alone would fill about two thirds of it, leaving no room for ribosomes, proteins and water.
:::

::: esercizio Cubes of gelatine [avanzato]
In the experiment with the cubes of gelatine the acid penetrates by $\delta=2\un{mm}$ in ten minutes. What fraction of the volume is reached in cubes of side $0.5$, $1$ and $2\un{cm}$? How far does the acid penetrate in twenty minutes?
>>> soluzione
The core that is not reached is a cube of side $L-2\delta$, so the fraction reached is $1-(1-2\delta/L)^3$. For $L=0.5\un{cm}$: $1-0.2^3\simeq0.99$; for $L=1\un{cm}$: $1-0.6^3\simeq0.78$; for $L=2\un{cm}$: $1-0.8^3\simeq0.49$. Since the depth grows as $\sqrt t$, in twenty minutes the acid penetrates by about $2\sqrt2\simeq2.8\un{mm}$.
:::

::: esercizio The concentration in a sphere that breathes [avanzato]
Check that the function $c(r)=c_0-q(R^2-r^2)/(6D)$ satisfies the steady-state diffusion equation with uniform consumption in spherical symmetry, $\frac{D}{r^2}\frac{\mathrm d}{\mathrm dr}\!\left(r^2\frac{\mathrm dc}{\mathrm dr}\right)=q$, and the condition $c(R)=c_0$. Derive the condition for $c(0)\ge0$.
>>> soluzione
The derivative is $\mathrm dc/\mathrm dr=qr/(3D)$, so $r^2\,\mathrm dc/\mathrm dr=qr^3/(3D)$, whose derivative is $qr^2/D$. Dividing by $r^2$ and multiplying by $D$ gives $q$. For $r=R$ the term in brackets vanishes and $c=c_0$. At the centre $c(0)=c_0-qR^2/(6D)$, which is non-negative if $R\le\sqrt{6Dc_0/q}$.
:::

::: esercizio The cytoplasm of a giant bacterium [avanzato]
Suppose that a cell of *Thiomargarita namibiensis* $750\un{\mu m}$ in diameter has its cytoplasm in a layer of $2\un{\mu m}$ under the membrane, and the rest occupied by the vacuole. What fraction of the volume is cytoplasm? What is the maximum distance that molecules have to cover in the cytoplasm?
>>> soluzione
The vacuole fraction is $(373/375)^3\simeq0.984$, so the cytoplasm occupies about $1.6\%$ of the volume. The maximum distance to be covered in the cytoplasm is the thickness of the layer, $2\un{\mu m}$, as in an ordinary bacterium, instead of the $375\un{\mu m}$ of the radius.
:::

::: esercizio The advantage of being thin [avanzato]
*Pelagibacter ubique* lives in the open oceans, extremely poor in nutrients. Approximating the cell as a cylinder of radius $0.08\un{\mu m}$ closed by two hemispheres, $0.6\un{\mu m}$ long in all, calculate its volume, surface area and surface-to-volume ratio, and compare the ratio with that of *E. coli*, about $4.8\un{\mu m^{-1}}$.
>>> soluzione
The cylindrical part is $0.6-0.16=0.44\un{\mu m}$ long. The volume and the surface area are

$$\begin{aligned}V&=\pi\cdot0.08^2\cdot0.44+\tfrac43\pi\cdot0.08^3\\&\simeq0.0110\un{\mu m^3},\\S&=2\pi\cdot0.08\cdot0.44+4\pi\cdot0.08^2\\&\simeq0.302\un{\mu m^2}.\end{aligned}$$
The ratio is about $27\un{\mu m^{-1}}$, more than five times that of *E. coli*: every unit of volume has much more membrane with which to capture the rare molecules of nutrients.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §6.7 (the meteorite ALH84001 and the nanostructures) and §9.2 (protocells and minimal genome), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §1.3 (the cell as the unit of life), §5.2 (plasma membrane and wall), §5.3 (internal organisation of prokaryotes and eukaryotes) and §26.1 (the two prokaryotic domains). Data and experiments come from the following primary sources.

1. D. S. McKay and co-workers, *Science* 273, 924 (1996): possible traces of life in ALH84001; J. P. Bradley, R. P. Harvey, H. Y. McSween Jr., *Nature* 390, 454 (1997): preparation artefacts in the nanostructures; A. J. T. Jull and co-workers, *Science* 279, 366 (1998): organic contamination from the Earth.
2. T. J. Lapen and co-workers, *Science* 328, 347 (2010): crystallisation age of ALH84001; L. E. Borg and co-workers, *Science* 286, 90 (1999): age of the carbonates; A. Steele and co-workers, *Science* 375, 172 (2022): abiotic synthesis of the organic matter of ALH84001.
3. National Research Council, *Size Limits of Very Small Microorganisms: Proceedings of a Workshop*, National Academy Press, 1999.
4. B. Luef and co-workers, *Nature Communications* 6, 6372 (2015): ultra-small groundwater bacteria.
5. M. S. Rappé, S. A. Connon, K. L. Vergin, S. J. Giovannoni, *Nature* 418, 630 (2002): cultivation and size of *Pelagibacter ubique*.
6. H. Huber and co-workers, *Nature* 417, 63 (2002); E. Waters and co-workers, *PNAS* 100, 12984 (2003): *Nanoarchaeum equitans* and its genome.
7. C. A. Hutchison III and co-workers, *Science* 351, aad6253 (2016); M. Breuer and co-workers, *eLife* 8, e36842 (2019): the minimal cells JCVI-syn3.0 and JCVI-syn3A.
8. H. N. Schulz and co-workers, *Science* 284, 493 (1999): *Thiomargarita namibiensis*; J.-M. Volland and co-workers, *Science* 376, 1453 (2022): *Thiomargarita magnifica*; J. E. Mendell, K. D. Clements, J. H. Choat, E. R. Angert, *PNAS* 105, 6730 (2008): polyploidy of *Epulopiscium*.
9. M. B. Elowitz, M. G. Surette, P.-E. Wolf, J. B. Stock, S. Leibler, *Journal of Bacteriology* 181, 197 (1999): diffusion of the green fluorescent protein in the cytoplasm of *E. coli*.
10. A. Krogh, *Journal of Physiology* 52, 409 (1919): diffusion of oxygen in tissues; R. Sender, S. Fuchs, R. Milo, *PLoS Biology* 14, e1002533 (2016): number of human and bacterial cells in the body.
11. J. Martel, J. D.-E. Young, *PNAS* 105, 5549 (2008); D. Raoult and co-workers, *PLoS Pathogens* 4, e41 (2008): mineral nature of the supposed nanobacteria.
12. R. Hooke, *Micrographia*, London, 1665; T. Schwann, *Mikroskopische Untersuchungen*, Berlin, 1839; R. Virchow, *Archiv für pathologische Anatomie* 8, 1 (1855).
