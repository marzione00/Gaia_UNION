---
id: m02
titolo: Weighing atoms one by one
sottotitolo: The atomic mass unit, the principle of the mass spectrometer, isotopic abundances and the average atomic mass of an element
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:osservatorio
concetti: atomic mass unit; mass spectrometry; isotopic abundance; average atomic mass; isotopes; ions
fonti: T. Prohaska et al., Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; J. Meija et al., Isotopic compositions of the elements 2013 (IUPAC Technical Report), Pure and Applied Chemistry 88 (2016) 293-306; M. Wang et al., The AME 2020 atomic mass evaluation, Chinese Physics C 45 (2021) 030003; Book of the galaxy, chapter “Atoms, isotopes and average mass”, paragraphs “The mass spectrometer” and “The average atomic mass”
c-m24: 24*1.66054e-27
c-v: 3000
c-b: 0.5
c-r24: sqrt(2*m24*v/1.602176634e-19)/b*100
c-r26: r24*sqrt(26/24)
c-dr: (r26-r24)*10
c-amg: 0.7899*23.985042+0.1000*24.985837+0.1101*25.982593
c-acl: 0.7576*34.968853+0.2424*36.965903
c-ab: 0.199*10.012937+0.801*11.009305
c-ane: 0.9048*19.992440+0.0027*20.993847+0.0925*21.991385
---
## The problem of the balance {#bilancia}

A silicon atom has a mass of about $4.7\cdot10^{-26}$ kilograms. No balance can weigh it directly, and even if one could, chemists would need something different: to compare the masses of the atoms of the various elements with one another, in order to understand in what proportions they combine. For two centuries atomic masses were obtained indirectly, from the proportions by mass of compounds. Today they are measured atom by atom with the mass spectrometer, the instrument that Ingrid Solheim uses in the laboratory of {{colonia}}.

## The atomic mass unit {#unita}

For the masses of atoms a convenient unit is used, the atomic mass unit, symbol $u$, defined as one twelfth of the mass of a neutral carbon-12 atom in its ground state:

$$1\,u = \frac{m(^{12}\mathrm{C})}{12} \approx 1.66054\cdot10^{-27}\un{kg} .$$

With this definition carbon-12 has by construction a mass of exactly 12 units, and the other nuclides have masses close to their mass number, without coinciding with it. Neon-20 has a mass of 19.99244 units, magnesium-24 of 23.98504, chlorine-35 of 34.96885. The small differences have two origins. The first is that protons and neutrons have masses slightly greater than one unit. The second, more interesting, is that a nucleus weighs a little less than the sum of its separate nucleons: part of the mass corresponds to the energy that holds them together. This planet’s in-depth chapter explains how to calculate it.

## From the masses of compounds to the masses of atoms {#storia}

At the beginning of the nineteenth century John Dalton proposed assigning to every element a relative weight of its atoms, taking as the unit hydrogen, the lightest atom. The weights were derived from the proportions by mass of compounds, provided their formula was known, and here lay the difficulty: Dalton assumed that water had one hydrogen atom for one of oxygen, and derived from this for oxygen a weight of about 7, later corrected to 8, instead of 16. In the following decades Jöns Jacob Berzelius and then Jean Servais Stas measured atomic weights with ever more accurate analyses, and chemists adopted oxygen as a reference, assigning it the value 16.

The discovery of isotopes complicated matters. Physicists, who with the mass spectrometer measured single isotopes, took oxygen-16 as a reference; chemists went on using natural oxygen, which also contains small quantities of oxygen-17 and 18. The two scales differed by about three parts in ten thousand, enough to create confusion in the tables. In 1960 and 1961 the international unions of physicists and chemists adopted a common scale, based on carbon-12, which is the one still in use today.

## How a mass spectrometer works {#spettrometro}

A mass spectrometer turns a difference in mass into a difference in position. The principle, in its simplest form, requires three stages.

In the first stage the sample is vaporised and its atoms are ionised, usually by bombarding them with electrons that tear an electron from them. One obtains positive ions with charge $+e$. In the second stage the ions are accelerated by a potential difference $V$: each acquires a kinetic energy equal to $eV$, the same for all, and hence a velocity that depends on its mass,

$$\tfrac{1}{2} m v^2 = eV \quad\Rightarrow\quad v = \sqrt{\frac{2eV}{m}} .$$

In the third stage the ions enter a magnetic field $B$ perpendicular to their velocity. The magnetic force constrains them to a circular trajectory of radius $r = mv/(eB)$. Substituting the velocity one obtains

$$r = \frac{1}{B}\sqrt{\frac{2mV}{e}} .$$

The radius grows with the square root of the mass. Ions of different masses travel along different arcs and arrive at different points of a detector. With a voltage of {{v|0}} volts and a field of {{b|1}} teslas, a magnesium-24 ion travels along an arc of radius {{r24|2}} centimetres, one of magnesium-26 of {{r26|2}} centimetres: two beams about {{dr|1}} millimetres apart, which a detector distinguishes without difficulty. The intensity of each beam, that is the number of ions arriving per second, is proportional to the abundance of the isotope in the sample.

Modern instruments also use other methods of separation, such as time of flight, in which the lighter ions reach the detector first, or oscillating electric fields, in which only ions of a certain mass get through the filter. The result is always a mass spectrum: a graph of the intensity against the ratio of mass to charge.

::: figura libro-spettrometro
{"w":640,"h":295,"items":[{"t":"rect","p":[30,100,90,60],"c":"muted","r":4,"s":"ionisation"},{"t":"line","p":[140,95,140,165],"c":"force4","w":2.4},{"t":"line","p":[160,95,160,165],"c":"force2","w":2.4},{"t":"text","p":[150,85],"s":"acceleration","c":"ax","size":11},{"t":"arrow","p":[120,130,260,130],"c":"force","w":2,"head":8},{"t":"poly","pts":[[260,60],[500,60],[500,250],[260,250]],"c":"muted","w":1.2,"close":true,"dash":true},{"t":"text","p":[380,50],"s":"magnetic field","c":"muted","size":12},{"t":"poly","pts":[[260,130],[261.9,130],[263.8,130.1],[265.8,130.2],[267.7,130.3],[269.6,130.4],[271.5,130.6],[273.4,130.8],[275.3,131.1],[277.2,131.4],[279.1,131.7],[281,132],[282.9,132.4],[284.7,132.8],[286.6,133.3],[288.5,133.7],[290.3,134.3],[292.2,134.8],[294,135.4],[295.8,136],[297.6,136.6],[299.4,137.3],[301.2,138],[303,138.7],[304.7,139.5],[306.5,140.3],[308.2,141.1],[309.9,142],[311.6,142.9],[313.3,143.8],[315,144.7],[316.7,145.7],[318.3,146.7],[319.9,147.7],[321.5,148.8],[323.1,149.9],[324.7,151],[326.2,152.2],[327.7,153.3],[329.2,154.5],[330.7,155.7],[332.2,157],[333.6,158.3],[335,159.6],[336.4,160.9],[337.8,162.2],[339.1,163.6],[340.4,165],[341.7,166.4],[343,167.8],[344.3,169.3],[345.5,170.8],[346.7,172.3],[347.8,173.8],[349,175.3],[350.1,176.9],[351.2,178.5],[352.3,180.1],[353.3,181.7],[354.3,183.3],[355.3,185],[356.2,186.7],[357.1,188.4],[358,190.1],[358.9,191.8],[359.7,193.5],[360.5,195.3],[361.3,197],[362,198.8],[362.7,200.6],[363.4,202.4],[364,204.2],[364.6,206],[365.2,207.8],[365.7,209.7],[366.3,211.5],[366.7,213.4],[367.2,215.3],[367.6,217.1],[368,219],[368.3,220.9],[368.6,222.8],[368.9,224.7],[369.2,226.6],[369.4,228.5]],"c":"force4","w":2},{"t":"text","p":[365.4,248],"s":"light","c":"force4","size":11,"a":"end"},{"t":"poly","pts":[[260,130],[262.4,130],[264.9,130.1],[267.3,130.2],[269.8,130.3],[272.2,130.5],[274.6,130.8],[277.1,131],[279.5,131.4],[281.9,131.7],[284.3,132.1],[286.7,132.6],[289.1,133.1],[291.5,133.6],[293.9,134.2],[296.2,134.8],[298.6,135.4],[300.9,136.1],[303.3,136.9],[305.6,137.6],[307.9,138.4],[310.2,139.3],[312.4,140.2],[314.7,141.1],[316.9,142.1],[319.2,143.1],[321.4,144.2],[323.6,145.3],[325.7,146.4],[327.9,147.6],[330,148.8],[332.1,150],[334.2,151.3],[336.2,152.6],[338.3,153.9],[340.3,155.3],[342.3,156.7],[344.3,158.2],[346.2,159.7],[348.1,161.2],[350,162.8],[351.8,164.3],[353.7,166],[355.5,167.6],[357.3,169.3],[359,171],[360.7,172.7],[362.4,174.5],[364,176.3],[365.7,178.2],[367.2,180],[368.8,181.9],[370.3,183.8],[371.8,185.7],[373.3,187.7],[374.7,189.7],[376.1,191.7],[377.4,193.8],[378.7,195.8],[380,197.9],[381.2,200],[382.4,202.1],[383.6,204.3],[384.7,206.4],[385.8,208.6],[386.9,210.8],[387.9,213.1],[388.9,215.3],[389.8,217.6],[390.7,219.8],[391.6,222.1],[392.4,224.4],[393.1,226.7],[393.9,229.1]],"c":"force","w":2},{"t":"text","p":[393.9,264],"s":"intermediate","c":"force","size":11},{"t":"poly","pts":[[260,130],[263,130],[265.9,130.1],[268.9,130.2],[271.9,130.4],[274.8,130.6],[277.8,130.9],[280.7,131.3],[283.7,131.7],[286.6,132.1],[289.5,132.6],[292.4,133.1],[295.3,133.7],[298.2,134.4],[301.1,135],[304,135.8],[306.9,136.6],[309.7,137.4],[312.5,138.3],[315.3,139.3],[318.1,140.3],[320.9,141.3],[323.7,142.4],[326.4,143.5],[329.1,144.7],[331.8,145.9],[334.5,147.2],[337.2,148.5],[339.8,149.9],[342.4,151.3],[345,152.8],[347.6,154.3],[350.1,155.8],[352.6,157.4],[355.1,159.1],[357.5,160.7],[359.9,162.5],[362.3,164.2],[364.7,166],[367,167.9],[369.3,169.8],[371.5,171.7],[373.8,173.7],[375.9,175.7],[378.1,177.7],[380.2,179.8],[382.3,181.9],[384.3,184.1],[386.3,186.2],[388.3,188.5],[390.2,190.7],[392.1,193],[394,195.3],[395.8,197.7],[397.5,200.1],[399.3,202.5],[400.9,204.9],[402.6,207.4],[404.2,209.9],[405.7,212.4],[407.2,215],[408.7,217.6],[410.1,220.2],[411.5,222.8],[412.8,225.5],[414.1,228.2]],"c":"force3","w":2},{"t":"text","p":[418.1,280],"s":"heavy","c":"force3","size":11,"a":"start"},{"t":"line","p":[250,230,580,230],"c":"ax","w":3},{"t":"text","p":[560,220],"s":"detector","c":"ax","size":12,"a":"end"}]}
---
Diagram of a magnetic sector mass spectrometer. The ions, produced and accelerated on the left, enter the magnetic field and describe arcs of a circle whose radius grows with the mass; the detector counts them separately.
:::

## Reading a real spectrum {#lettura}

A real spectrum contains more lines than the list of isotopes would predict, and Ingrid teaches Matteo to recognise them before trusting the numbers. Some atoms lose two electrons instead of one: a doubly charged ion behaves in the instrument like an ion of half the mass, and doubly ionised argon-40 appears close to mass 20, on top of neon-20. Other lines belong to ionised molecules, such as those of the residual water in the instrument, which appear at masses 17, 18 and 19 and can overlap with the isotopes of interest.

To separate two neighbouring lines one needs an adequate resolving power, that is a large enough ratio between the mass and the smallest difference in mass that the instrument distinguishes. Doubly charged argon-40 falls at 19.981 and neon-20 at 19.992: to separate them takes a resolving power of almost two thousand. An instrument with less resolution sees them as a single line, and anyone who does not know this attributes to neon a signal that belongs to argon. In the laboratory of {{colonia}} the problem is tackled in two ways: with a spectrometer of higher resolution, or by chemically separating the noble gases before the analysis, exploiting the fact that argon condenses on a cold surface at temperatures at which neon stays gaseous.

## Isotopic abundances {#abbondanze}

The spectrum of magnesium shows three lines, at masses 24, 25 and 26. Their relative intensities give the isotopic abundances, that is the fractions of the magnesium atoms that belong to each isotope. For the magnesium of materials on Earth the international commission in charge, within IUPAC, gives 78.99% of magnesium-24, 10.00% of magnesium-25 and 11.01% of magnesium-26. The abundances refer to the number of atoms. The mass fraction of each isotope is different: magnesium-24, the lightest, represents 78.99% of the atoms and about 77.95% of the mass, because each of its atoms weighs less than the average. Confusing the two fractions produces small errors for heavy elements and appreciable ones for light elements, such as hydrogen, where deuterium weighs twice as much as protium.

| Isotope | Mass (u) | Abundance |
|---|---:|---:|
| $^{24}\mathrm{Mg}$ | 23.98504 | 78.99% |
| $^{25}\mathrm{Mg}$ | 24.98584 | 10.00% |
| $^{26}\mathrm{Mg}$ | 25.98259 | 11.01% |

Some elements have a single stable isotope: fluorine, sodium, aluminium, phosphorus, gold. Others have many: tin has ten. The abundances are almost the same in all the samples of a planetary system, but small variations exist, and for some elements they are large enough to affect the third or fourth figure of the average mass.

## The average atomic mass {#media}

A sample of magnesium contains the three isotopes mixed together. The average mass of one of its atoms is the average of the masses of the three isotopes weighted by their abundances:

$$\bar m = \sum_i x_i\, m_i = 0.7899 \times 23.98504 + 0.1000 \times 24.98584 + 0.1101 \times 25.98259 \approx {{amg|3}}\, u .$$

It is the number that appears in the periodic table beneath the symbol of magnesium, and that chemists call atomic weight or relative atomic mass. For chlorine, with 75.76% of chlorine-35 and 24.24% of chlorine-37, the average is {{acl|2}}; for boron, with 19.9% of boron-10 and 80.1% of boron-11, it is {{ab|2}}. For the neon of the Earth’s atmosphere, with three isotopes, it comes out at {{ane|2}}.

No chlorine atom has a mass of {{acl|2}} units. The value is an average, useful because in any quantity of chlorine that can be weighed there are billions of billions of atoms, and the proportions between the isotopes are always the same. When a chemist weighs 35.45 grams of chlorine he knows he has a very precise number of atoms, even if none of them has the average mass.

Since 2009 IUPAC has given for some elements, such as hydrogen, boron, carbon and chlorine, an interval instead of a single value: for boron from 10.806 to 10.821. The interval reflects the natural variations of the abundances between materials of different origin on Earth. On {{pianeta}}, where the regolith has for millions of years accumulated the isotopes of the stellar wind, the average masses of some light elements can fall outside the Earth’s intervals, and the laboratory of {{colonia}} measures them instead of copying them from a table.

## Check questions {#controllo}

::: esercizio The radius of chlorine [medio]
In the spectrometer described, with the same voltage and magnetic field, what radius do chlorine-35 and chlorine-37 ions travel along?
>>> soluzione
The radius grows with the square root of the mass: $r_{35} = {{r24|2}} \times \sqrt{35/24} \approx 9.3$ centimetres and $r_{37} \approx 9.6$ centimetres. Doubling the mass does not double the radius, because the dependence is on the square root.
:::

::: esercizio An average that nobody possesses [base]
Why is the average atomic mass of chlorine a number far from a whole number, while that of fluorine is close to one?
>>> soluzione
Fluorine has a single stable isotope, with a mass of 18.998, close to 19. Chlorine has two abundant isotopes, with masses close to 35 and to 37, and the weighted average falls between the two, far from a whole number.
:::
