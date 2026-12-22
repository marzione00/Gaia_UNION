---
unit: biology-27
titolo: Searching for life on Mars
sottotitolo: The Viking experiments, the meteorite ALH84001, methane, the organic molecules of the rovers and the samples of Jezero
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §6.7, §9.5
---

## Before you start {#apertura}

On 20 July 1976 the Viking 1 lander came to rest on the plain of Chryse, on Mars; on 3 September it was joined by its twin Viking 2, on the plain of Utopia, thousands of kilometres away. Each carried a small automatic laboratory with three experiments designed for a single question: are there living organisms in the Martian soil? It was the first and so far the only time that a space mission looked directly for active life on another planet.

The answers were ambiguous, and the discussion on their meaning is still going on. Since then the search has changed: what is sought is the traces left by ancient life in the rocks laid down when Mars had liquid water, as we saw in the chapter [Mars: water and past habitability](unit:biology-26), more than organisms active at the surface. A meteorite that fell in Antarctica, a gas measured in parts per billion, organic molecules extracted from a mudstone, dark spots on a rock of Jezero crater have fed hopes, announcements and refutations for fifty years.

This chapter follows that story to understand how life is sought on another planet, which signals can indicate it, which processes without life can imitate them and why none of the results obtained so far is considered a proof. At its centre are the scientific method applied to an extreme problem, the controls that separate biology from chemistry, and the price of errors in both directions.

::: obiettivi
- describe the biological experiments of the Vikings and explain why their results have been attributed to the chemistry of the soil;
- explain the role of perchlorates and oxidants in the chemistry of the surface of Mars;
- reconstruct the story of the meteorite ALH84001 and assess the arguments for and against a biological origin;
- describe how radiation destroys organic molecules and where it is best to look for them;
- interpret the measurements of methane with a model of exponential decay;
- describe the organic molecules found by Curiosity and the samples of Perseverance, and discuss what a potential biosignature is.
:::

The chapter uses the metabolism of the chapter [Respiration, fermentation and chemosynthesis](unit:biology-19), the limits of life of the chapter [Extremophiles](unit:biology-18) and the exponential decay of the chapter [Exponentials and logarithms](unit:math-c06).

## What to look for {#cosa}

A **biosignature** is an object, a substance or a configuration that requires a biological origin, or that life produces much more easily than processes without life. Biosignatures are divided into a few families. **Morphological** biosignatures are shapes: fossil cells, colonies, stromatolites, textures left by microbial mats. **Chemical** biosignatures are complex molecules such as lipids, porphyrins or polymers, or statistical configurations of molecules: the prevalence of a single chiral form, like the left-handed amino acids of the proteins of the Earth seen in the chapter [Chirality and homochirality](unit:biology-06), or the prevalence of chains with an even number of carbon atoms in fatty acids. **Isotopic** biosignatures exploit the fractionation of the isotopes of carbon, sulfur or nitrogen by enzymes. **Mineralogical** biosignatures are minerals that form above all through biological activity. **Atmospheric** biosignatures are gases in chemical disequilibrium, such as oxygen and methane together in the air of the Earth.

None of these families is certain on its own. Round and elongated shapes also form by crystallisation, many organic molecules are synthesised without life, isotopes are fractionated in non-biological reactions too, and almost every biological gas also has geological sources. This is why we speak of a **potential biosignature**: a signal compatible with life, whose biological origin requires further evidence.

The possible errors are two. A **false positive** is a signal attributed to life that instead has a chemical or geological origin or comes from contamination from the Earth; a **false negative** is life that is present and missed, because the instrument was looking for the wrong thing, in the wrong place, or with insufficient sensitivity. The history of the search on Mars offers examples of both risks, and contamination adds a third: molecules and microorganisms from the Earth carried by the probes or introduced into the samples can imitate a Martian signal.

::: nota Absence of evidence and evidence of absence
A negative result holds only for what the instrument was able to see. If an experiment looks for organisms that grow in a certain culture medium, their absence says little about the organisms that do not grow in that medium, as we saw in the chapter [Growth of microbial populations](unit:biology-21). Every experiment in search of life incorporates assumptions about what life is, and the results must be read in the light of those assumptions.
:::

## The biological experiments of the Vikings {#viking}

The biological experiments of the Vikings all started from the same idea: if there are organisms in the soil, their metabolism exchanges gases with the environment. A mechanical arm collected the soil, which was distributed into small incubation chambers; every experiment looked for a different sign of metabolism (figure 1).

::: figura viking
{"w":760,"h":300,"items":[{"t":"poly","pts":[[20,20],[370,20],[370,144],[20,144]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[34,44],"s":"Gas exchange","c":"force2","size":13,"a":"start"},{"t":"text","p":[356,44],"s":"Oyama","c":"muted","size":10,"a":"end"},{"t":"text","p":[34,70],"s":"added: water and nutrients","c":"ax","size":11,"a":"start"},{"t":"text","p":[34,88],"s":"measured: gases of the chamber","c":"ax","size":11,"a":"start"},{"t":"text","p":[34,106],"s":"result: oxygen at once,","c":"ax","size":11,"a":"start"},{"t":"text","p":[34,124],"s":"in the heated samples too","c":"ax","size":11,"a":"start"},{"t":"poly","pts":[[390,20],[740,20],[740,144],[390,144]],"close":true,"c":"force","w":1.8},{"t":"text","p":[404,44],"s":"Labelled release","c":"force","size":13,"a":"start"},{"t":"text","p":[726,44],"s":"Levin and Straat","c":"muted","size":10,"a":"end"},{"t":"text","p":[404,70],"s":"added: 7 nutrients with ¹⁴C","c":"ax","size":11,"a":"start"},{"t":"text","p":[404,88],"s":"measured: radioactive gas","c":"ax","size":11,"a":"start"},{"t":"text","p":[404,106],"s":"result: ¹⁴CO₂ at once; nothing","c":"ax","size":11,"a":"start"},{"t":"text","p":[404,124],"s":"after 3 hours at 160 °C","c":"ax","size":11,"a":"start"},{"t":"poly","pts":[[20,160],[370,160],[370,284],[20,284]],"close":true,"c":"force3","w":1.8},{"t":"text","p":[34,184],"s":"Pyrolytic release","c":"force3","size":13,"a":"start"},{"t":"text","p":[356,184],"s":"Horowitz","c":"muted","size":10,"a":"end"},{"t":"text","p":[34,210],"s":"added: ¹⁴CO and ¹⁴CO₂, light","c":"ax","size":11,"a":"start"},{"t":"text","p":[34,228],"s":"measured: ¹⁴C fixed, by pyrolysis","c":"ax","size":11,"a":"start"},{"t":"text","p":[34,246],"s":"result: weak signals,","c":"ax","size":11,"a":"start"},{"t":"text","p":[34,264],"s":"poorly reproducible","c":"ax","size":11,"a":"start"},{"t":"poly","pts":[[390,160],[740,160],[740,284],[390,284]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[404,184],"s":"Organic spectrometer","c":"force4","size":13,"a":"start"},{"t":"text","p":[726,184],"s":"Biemann","c":"muted","size":10,"a":"end"},{"t":"text","p":[404,210],"s":"treatment: heating up to 500 °C","c":"ax","size":11,"a":"start"},{"t":"text","p":[404,228],"s":"measured: molecules released","c":"ax","size":11,"a":"start"},{"t":"text","p":[404,246],"s":"result: only chloromethane","c":"ax","size":11,"a":"start"},{"t":"text","p":[404,264],"s":"and dichloromethane, in traces","c":"ax","size":11,"a":"start"}]}
---
The three biological experiments of the Viking landers and the spectrometer for organic molecules. For each the figure indicates what was added to the soil sample and what was measured, and the main result.
:::

The **gas exchange** experiment, led by Vance Oyama, incubated the soil with a rich nutrient solution, nicknamed “chicken soup”, and measured the gases of the chamber with a gas chromatograph. As soon as the soil was humidified, even before contact with the nutrients, the chamber quickly filled with oxygen; the release was not repeated and also took place in heated samples. The behaviour indicated a chemical reaction: oxidising compounds of the soil, such as peroxides and superoxides, which release oxygen in contact with water.

The **labelled release** experiment, devised by Gilbert Levin and Patricia Straat, added to the soil a dilute solution of seven simple organic compounds, such as formate, glycine, alanine and lactate, with the carbon replaced by the radioactive isotope carbon-14. If organisms had consumed the nutrients, they would have released radioactive carbon dioxide, measurable with a counter. The result was positive at both sites: after the injection about $25$ nanomoles of labelled gas were released, with a rapid increase and then a plateau. The control was heating: a sample kept for three hours at $160$ °C gave no response, and at $50$ °C the response was greatly reduced, as is expected of microorganisms killed by heat.

Other details, however, spoke of chemistry. A second injection of nutrients, days later, left the amount of gas unchanged or reduced it: part of the gas, about $22\%$, was in fact reabsorbed by the wet soil. A growing microbial population should respond again to a new meal; a chemical reaction that has consumed a limited oxidant is exhausted after the first time. A sample kept for months at about $10$ °C before the analysis lost almost all its activity.

The **pyrolytic release** experiment, led by Norman Horowitz, looked instead for photosynthetic or chemosynthetic organisms able to fix carbon. The soil was incubated under a lamp with labelled carbon monoxide and dioxide; then the gases were removed and the sample was heated to a high temperature, pyrolysis, to see whether part of the labelled carbon had been incorporated into organic matter. Weak and poorly reproducible signals were obtained, which Horowitz himself attributed to chemical reactions on the surface of the minerals.

The fourth decisive instrument was the **gas chromatograph-mass spectrometer**, led by Klaus Biemann, which heated the soil up to $500$ °C and analysed the molecules released. The instrument could reveal organic compounds at levels of parts per billion, and it found only chloromethane, about $15$ parts per billion at the Viking 1 site, and dichloromethane at the Viking 2 site, attributed to the solvents used to clean the instrument on the Earth. It was a surprising result, because even without life the soil should contain organic molecules carried by meteorites. Without organic molecules it seemed difficult to speak of organisms, and the majority of the scientific team concluded that the biological results were due to oxidants present in the soil. Levin instead maintained for decades the biological interpretation of the labelled release.

::: storia An experiment designed to give a yes or a no
The Viking experiments were designed in the 1960s, when little was known about Mars, and were based on the knowledge of the microbiology of the soil of the Earth. Each was meant to give a clear answer: a release of gas, or no release. What came out was an ambiguous result, which taught a lasting lesson: before looking for life we have to know the chemistry and the geology of the environment, because it is they that produce the background from which a biological signal must emerge. This is why the later missions studied first the environment, water and habitability, and only afterwards biosignatures.
:::

## Perchlorates and oxidants {#perclorati}

The key to rereading the Vikings came thirty-two years later. In 2008 the Phoenix lander, which had come down on the arctic plains of Mars, dissolved samples of soil in water and measured the dissolved ions. It found that the soil contained between $0.4$ and $0.6\%$ by mass of **perchlorates**, salts of the ion $\mathrm{ClO_4^-}$, in which chlorine has its highest oxidation number, $+7$. On the Earth natural perchlorates are rare and accumulate only in the driest deserts, such as the Atacama in Chile. On Mars they probably form by photochemical oxidation of chlorides in the atmosphere and stay in the soil because there is no water to wash them away. Curiosity later found oxidised compounds of chlorine in Gale crater too, thousands of kilometres from Phoenix: perchlorates are widespread over the whole planet.

At room temperature perchlorates are stable; heated to a few hundred degrees they decompose and release very reactive oxygen and chlorine. In 2010 Rafael Navarro-González, Christopher McKay and co-workers added $1\%$ of magnesium perchlorate to a soil from the Atacama desert, which contains small amounts of organic molecules, and heated it as in the Viking instruments. The organic molecules burned almost entirely, producing carbon dioxide, and a small part turned into chloromethane and dichloromethane, precisely the compounds found by the Vikings and attributed to contamination. The Viking soil may therefore have contained organic molecules, destroyed by the very heating used to look for them. The interpretation has been debated, because part of the chloromethane could still have come from the solvents, and yet it has changed the way Martian samples are analysed.

::: legge Decomposition of perchlorate
When heated, the perchlorate ion decomposes into chloride and oxygen:

$$\mathrm{ClO_4^-}\longrightarrow\mathrm{Cl^-}+2\,\mathrm{O_2}.$$

Every mole of perchlorate releases two moles of oxygen, which at high temperature oxidises organic molecules to carbon dioxide.
:::

Perchlorates are also a possible explanation of the biological experiments. Cosmic radiation and ultraviolet light turn them partly into compounds of chlorine that are less oxidised and more reactive, such as hypochlorite, and produce hydrogen peroxide and other oxidants. Compounds of this type can oxidise formate and the other nutrients of the labelled release, releasing carbon dioxide, and are destroyed or made inactive by heating, like an organism killed by heat. In 2025 McKay, Richard Quinn and Carol Stoker re-examined all the Viking results in the light of the chemistry of chlorine and concluded that the hypochlorite accumulated in the soil explains the reactivity observed.

Perchlorates also have a biological side. On the Earth some bacteria use them as electron acceptors in respiration, as we saw in the chapter [Respiration, fermentation and chemosynthesis](unit:biology-19); their brines stay liquid far below zero, as we saw in the chapter [Growth of microbial populations](unit:biology-21); under ultraviolet light, however, they become strongly bactericidal. The surface soil of Mars is therefore a chemically aggressive environment, where organic molecules and exposed organisms are destroyed.

## Martian meteorites and the case of ALH84001 {#meteoriti}

On the Earth there are a few hundred meteorites of Martian origin: rocks launched into space by large impacts on Mars, which travelled for millions of years before falling on our planet. They are the only samples of Mars available in laboratories on the Earth. Their origin is proved by the isotopic composition of their oxygen, different from that of the rocks of the Earth and of the other meteorites, and by the small bubbles of gas trapped in the glasses formed during the impact: in 1983 Donald Bogard and Pratt Johnson showed that the gas of the meteorite EETA79001 had the same chemical and isotopic composition as the atmosphere of Mars measured by the Vikings, an atmosphere different from all the others in the Solar System. The Nakhla meteorite, which fell in Egypt in 1911, contains minerals altered by water; the meteorite NWA 7034, nicknamed “Black Beauty”, is a water-rich breccia with fragments of zircons over $4.4$ billion years old.

The most famous is ALH84001, discussed in detail in the chapter [Cells, scale and surface](unit:biology-02). In 1996 David McKay and co-workers proposed that its carbonate globules, formed about four billion years ago, contained traces of life: polycyclic aromatic hydrocarbons, magnetite crystals similar to those of magnetotactic bacteria and elongated structures of twenty to a hundred nanometres. In the following years each of these clues found an explanation without life, and in 2022 Andrew Steele and co-workers showed that the organic matter of the carbonates formed together with nanometre-sized magnetite, during reactions between water and rock similar to serpentinisation and carbonation: abiotic organic chemistry, active on Mars about four billion years ago.

The case of ALH84001 has taught two things useful to later research. The first concerns method: a set of clues each of which is ambiguous stays ambiguous, if each has a plausible non-biological explanation; the strength of a conclusion depends on the weakest clue that supports it. The second concerns transport: in 2000 Benjamin Weiss and co-workers measured the magnetisation of thin slices of the meteorite and found that its interior had not been heated above about $40$ °C either during the ejection from Mars or during the journey and the fall. A rock can therefore pass from one planet to another without being sterilised, a central point of the chapter [Panspermia and planetary protection](unit:biology-34).

::: nota How long the journey lasts
The length of the journey of a meteorite is measured with the isotopes that cosmic particles produce in the rock while it is in space, shielded only by a few metres of material. For ALH84001 this exposure age is about sixteen million years, and the terrestrial age, measured with carbon-14, about thirteen thousand years. Dynamical calculations also predict journeys of a few years or of a few thousand years, for a tiny fraction of the fragments launched by an impact.
:::

## Radiation and the preservation of organic molecules {#radiazione}

Mars lost its global magnetic field about four billion years ago and its atmosphere is more than a hundred times thinner than that of the Earth. The charged particles of galactic cosmic radiation and of solar storms therefore reach the surface almost without a shield. The RAD instrument of the Curiosity rover has measured at the ground an average absorbed dose of about $0.21$ milligrays a day, with an equivalent dose of about $0.64$ millisieverts a day: in a year about $77$ milligrays and $230$ millisieverts, about a hundred times the dose that a person receives on average on the Earth from all natural sources.

For an astronaut this dose is a health risk to be managed; for organic molecules and for any dormant organisms, in the course of geological time, it is a factor of destruction. Cosmic particles break chemical bonds, fragment large molecules and produce radicals and oxidants; over millions of years the surface layers accumulate enormous doses (figure 2). With the decimal dose introduced in the chapter [Extremophiles](unit:biology-18), a dormant population of *Deinococcus radiodurans*, which has a $D_{10}$ of about $10$ kGy, is reduced tenfold about every $130{,}000$ years of exposure at the surface, if it does not repair the damage.

::: figura dose
{"w":760,"h":300,"items":[{"t":"axes","o":[90,250],"x":[640,"exposure time, years"],"y":[235,"accumulated dose, Gy"],"sx":45,"sy":22,"xt":[[0,"1"],[3,"10³"],[6,"10⁶"],[9,"10⁹"]],"yt":[[0,"0.01"],[2,"1"],[4,"100"],[6,"10⁴"],[8,"10⁶"],[10,"10⁸"]]},{"t":"line","p":[90,151.5,495,151.5],"c":"force3","w":1.3,"dash":true},{"t":"text","p":[94.5,147.5],"s":"E. coli, 0.3 kGy","c":"force3","size":10,"a":"start"},{"t":"line","p":[90,133.4,495,133.4],"c":"force2","w":1.3,"dash":true},{"t":"text","p":[94.5,129.4],"s":"spores, 2 kGy","c":"force2","size":10,"a":"start"},{"t":"line","p":[90,118,495,118],"c":"force4","w":1.3,"dash":true},{"t":"text","p":[94.5,114],"s":"D. radiodurans, 10 kGy","c":"force4","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":45,"sy":22,"pts":[[0,0.8848095],[0.1,0.9848095],[0.2,1.0848095],[0.3,1.1848095],[0.4,1.2848095],[0.5,1.3848095],[0.6,1.4848095],[0.7,1.5848095],[0.8,1.6848095],[0.9,1.7848095],[1,1.8848095],[1.1,1.9848095],[1.2,2.0848095],[1.3,2.1848095],[1.4,2.2848095],[1.5,2.3848095],[1.6,2.4848095],[1.7,2.5848095],[1.8,2.6848095],[1.9,2.7848095],[2,2.8848095],[2.1,2.9848095],[2.2,3.0848095],[2.3,3.1848095],[2.4,3.2848095],[2.5,3.3848095],[2.6,3.4848095],[2.7,3.5848095],[2.8,3.6848095],[2.9,3.7848095],[3,3.8848095],[3.1,3.9848095],[3.2,4.0848095],[3.3,4.1848095],[3.4,4.2848095],[3.5,4.3848095],[3.6,4.4848095],[3.7,4.5848095],[3.8,4.6848095],[3.9,4.7848095],[4,4.8848095],[4.1,4.9848095],[4.2,5.0848095],[4.3,5.1848095],[4.4,5.2848095],[4.5,5.3848095],[4.6,5.4848095],[4.7,5.5848095],[4.8,5.6848095],[4.9,5.7848095],[5,5.8848095],[5.1,5.9848095],[5.2,6.0848095],[5.3,6.1848095],[5.4,6.2848095],[5.5,6.3848095],[5.6,6.4848095],[5.7,6.5848095],[5.8,6.6848095],[5.9,6.7848095],[6,6.8848095],[6.1,6.9848095],[6.2,7.0848095],[6.3,7.1848095],[6.4,7.2848095],[6.5,7.3848095],[6.6,7.4848095],[6.7,7.5848095],[6.8,7.6848095],[6.9,7.7848095],[7,7.8848095],[7.1,7.9848095],[7.2,8.0848095],[7.3,8.1848095],[7.4,8.2848095],[7.5,8.3848095],[7.6,8.4848095],[7.7,8.5848095],[7.8,8.6848095],[7.9,8.7848095],[8,8.8848095],[8.1,8.9848095],[8.2,9.0848095],[8.3,9.1848095],[8.4,9.2848095],[8.5,9.3848095],[8.6,9.4848095],[8.7,9.5848095],[8.8,9.6848095],[8.9,9.7848095],[9,9.8848095]],"c":"force","w":2.6},{"t":"text","p":[215,187.3],"s":"0.21 mGy a day","c":"force","size":10,"a":"start"},{"t":"line","p":[445.1,250,445.1,30],"c":"muted","w":1.3,"dash":true},{"t":"text","p":[439.1,38.8],"s":"Cumberland, 78 million years","c":"muted","size":10,"a":"end"}]}
---
Absorbed dose accumulated at the surface of Mars as a function of the exposure time, on a logarithmic scale, with the value measured by RAD of $0.21$ milligrays a day. The horizontal lines indicate the decimal doses of a common bacterium, of bacterial spores and of *Deinococcus radiodurans*; the vertical line is the exposure age of the Cumberland rock in Gale crater, about $78$ million years.
:::

Cosmic radiation loses energy as it crosses matter: the dose decreases with depth and becomes much lower under a few metres of rock. This is why exploration looks for recently exposed rocks. In 2014 Kenneth Farley and co-workers measured with Curiosity the isotopes of helium, neon and argon produced by cosmic rays in the Cumberland mudstone, and obtained an exposure age of about $78$ million years: the rock, laid down more than three and a half billion years ago, had stayed buried and protected for almost its whole history, and had been uncovered by wind erosion only recently. The scarps that the wind makes retreat expose even fresher rocks, and that is where it is best to drill.

The European rover Rosalind Franklin of the ExoMars mission, with launch planned for the end of 2028 and arrival in 2030 in the region of Oxia Planum, will carry a drill able to take samples down to a depth of $2$ m, where the accumulated dose is much smaller and organic molecules should be better preserved.

## The organic molecules of Curiosity {#organiche}

The Curiosity rover carries the SAM laboratory, which combines a gas chromatograph, a mass spectrometer and a laser spectrometer for gases. Like the Vikings, SAM heats the samples in an oven and analyses the molecules released; unlike those of the Vikings, its designers knew about perchlorates and planned experiments to recognise their effects, including chemical reagents that extract and stabilise the molecules before heating.

The first result came from Cumberland, a mudstone of the lake of Yellowknife Bay drilled in 2013. In 2015 Caroline Freissinet and co-workers reported the presence of chlorobenzene, between $150$ and $300$ parts per billion by mass, and of dichloroalkanes with two to four carbon atoms. The amounts were too large to come from the reagents of the instrument, and the compounds were explained by Martian organic molecules transformed by the chlorine of the perchlorate during heating: it was the first secure detection of organic matter in the soil of Mars.

In 2018 Jennifer Eigenbrode and co-workers analysed mudstones about three billion years old from the Murray formation, at the base of Mount Sharp. They obtained thiophenes, that is, aromatic rings containing sulfur, benzene, toluene and small carbon chains, released only at temperatures of several hundred degrees: fragments of an insoluble macromolecular organic matter, similar to the kerogen of the sedimentary rocks of the Earth, preserved for billions of years thanks partly to the sulfur that links its molecules.

In 2025 Freissinet and co-workers returned to the Cumberland powder, kept in the rover for years, with a different procedure, and found decane, undecane and dodecane, linear alkanes of ten, eleven and twelve carbon atoms, of the order of tens of picomoles. They are the largest organic molecules found so far on Mars. The authors propose that they derive, during heating, from fatty acids of eleven, twelve and thirteen carbon atoms present in the rock, which lose their carboxyl group. On the Earth fatty acids are produced above all by life, and they also form without life, in reactions between hydrogen and carbon oxides on mineral surfaces, as in the hydrothermal vents of the chapter [Hydrothermal vents and early metabolism](unit:biology-09).

::: nota Even and odd
Organisms build fatty acids by adding two carbon atoms at a time, and this is why biological fatty acids mostly have an even number of carbon atoms, like those of sixteen and eighteen atoms of membranes. Abiotic processes instead produce chains of all lengths, with abundances that decrease regularly as the chain grows. A distribution of lengths with a prevalence of even ones would therefore be a chemical biosignature; three molecules alone, measured after a heating that transforms part of them, are too few to assess it.
:::

The isotopes of carbon too have given a curious result. In 2022 Christopher House and co-workers measured the $\delta^{13}\mathrm C$ of the methane released by heating samples from various localities of Gale crater and found in some of them strongly negative values, down to about $-137$ ‰, much more depleted in carbon-13 than the organic matter of meteorites. On the Earth strongly negative values are characteristic of the methane produced by microorganisms, as we saw in the chapter [The first traces of life and geological time](unit:biology-16). The authors proposed three explanations without choosing one: a biological methane cycle, the reduction of atmospheric carbon dioxide by ultraviolet light, or dust rich in light carbon collected by the Solar System during its passage through a molecular cloud.

## Methane {#metano}

On the Earth the atmosphere contains almost $2000$ parts per billion of methane, that is, about two molecules of methane for every million molecules of air, and most of it comes from methanogenic microorganisms that live in marshes, rice fields, landfills and in the gut of animals. Methane also has geological sources, however. The most studied is **serpentinisation**: water circulating in olivine-rich rocks turns them into serpentine and magnetite, releasing hydrogen, which can reduce carbon dioxide to methane on mineral catalysts, as we saw in the chapter [Hydrothermal vents and early metabolism](unit:biology-09).

In the atmosphere of Mars methane is destroyed by ultraviolet light and by reactions with oxidising radicals, with a lifetime estimated at about three hundred years. The lifetime $\tau$ is the time after which, in the absence of sources, the concentration falls by a factor of $\mathrm e\approx2.718$.

::: legge Decay of a gas without sources
If the rate of destruction is proportional to the concentration, $\mathrm dc/\mathrm dt=-c/\tau$, the concentration decreases exponentially:

$$c(t)=c_0\,\mathrm e^{-t/\tau}.$$

After a time $\tau$ about $37\%$ of the initial value is left; the concentration is halved in a time $t_{1/2}=\tau\ln2\approx0.69\,\tau$.
:::

With $c_0=10$ parts per billion and $\tau=300$ years, after $300$ years about $3.7$ parts per billion are left, and after $1000$ years about $0.36$ (figure 3). The important consequence is that, over times of a few years, the methane of Mars should behave as a stable gas: atmospheric transport distributes it over the whole planet within months, and its concentration should be almost equal everywhere and almost constant in time.

::: figura decadimento
{"w":760,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"time, years"],"y":[225,"methane, ppb"],"sx":0.225,"sy":21,"xt":[[0,"0"],[500,"500"],[1000,"1000"],[1500,"1500"],[2000,"2000"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]]},{"t":"plot","o":[80,250],"sx":0.225,"sy":21,"pts":[[0,10],[10,9.0483742],[20,8.1873075],[30,7.4081822],[40,6.7032005],[50,6.0653066],[60,5.4881164],[70,4.965853],[80,4.4932896],[90,4.0656966],[100,3.6787944],[110,3.3287108],[120,3.0119421],[130,2.7253179],[140,2.4659696],[150,2.2313016],[160,2.0189652],[170,1.8268352],[180,1.6529889],[190,1.4956862],[200,1.3533528],[210,1.2245643],[220,1.1080316],[230,1.0025884],[240,0.9071795],[250,0.82085],[260,0.7427358],[270,0.6720551],[280,0.6081006],[290,0.5502322],[300,0.4978707],[310,0.450492],[320,0.407622],[330,0.3688317],[340,0.3337327],[350,0.3019738],[360,0.2732372],[370,0.2472353],[380,0.2237077],[390,0.2024191],[400,0.1831564],[410,0.1657268],[420,0.1499558],[430,0.1356856],[440,0.1227734],[450,0.11109],[460,0.1005184],[470,0.0909528],[480,0.0822975],[490,0.0744658],[500,0.0673795],[510,0.0609675],[520,0.0551656],[530,0.0499159],[540,0.0451658],[550,0.0408677],[560,0.0369786],[570,0.0334597],[580,0.0302755],[590,0.0273944],[600,0.0247875],[610,0.0224287],[620,0.0202943],[630,0.018363],[640,0.0166156],[650,0.0150344],[660,0.0136037],[670,0.0123091],[680,0.0111378],[690,0.0100779],[700,0.0091188],[710,0.008251],[720,0.0074659],[730,0.0067554],[740,0.0061125],[750,0.0055308],[760,0.0050045],[770,0.0045283],[780,0.0040973],[790,0.0037074],[800,0.0033546],[810,0.0030354],[820,0.0027465],[830,0.0024852],[840,0.0022487],[850,0.0020347],[860,0.0018411],[870,0.0016659],[880,0.0015073],[890,0.0013639],[900,0.0012341],[910,0.0011167],[920,0.0010104],[930,0.0009142],[940,0.0008272],[950,0.0007485],[960,0.0006773],[970,0.0006128],[980,0.0005545],[990,0.0005017],[1000,0.000454],[1010,0.0004108],[1020,0.0003717],[1030,0.0003363],[1040,0.0003043],[1050,0.0002754],[1060,0.0002492],[1070,0.0002254],[1080,0.000204],[1090,0.0001846],[1100,0.000167],[1110,0.0001511],[1120,0.0001367],[1130,0.0001237],[1140,0.000112],[1150,0.0001013],[1160,0.0000917],[1170,0.0000829],[1180,0.000075],[1190,0.0000679],[1200,0.0000614],[1210,0.0000556],[1220,0.0000503],[1230,0.0000455],[1240,0.0000412],[1250,0.0000373],[1260,0.0000337],[1270,0.0000305],[1280,0.0000276],[1290,0.000025],[1300,0.0000226],[1310,0.0000205],[1320,0.0000185],[1330,0.0000167],[1340,0.0000152],[1350,0.0000137],[1360,0.0000124],[1370,0.0000112],[1380,0.0000102],[1390,0.0000092],[1400,0.0000083],[1410,0.0000075],[1420,0.0000068],[1430,0.0000062],[1440,0.0000056],[1450,0.000005],[1460,0.0000046],[1470,0.0000041],[1480,0.0000037],[1490,0.0000034],[1500,0.0000031],[1510,0.0000028],[1520,0.0000025],[1530,0.0000023],[1540,0.0000021],[1550,0.0000019],[1560,0.0000017],[1570,0.0000015],[1580,0.0000014],[1590,0.0000012],[1600,0.0000011],[1610,0.000001],[1620,9e-7],[1630,8e-7],[1640,8e-7],[1650,7e-7],[1660,6e-7],[1670,6e-7],[1680,5e-7],[1690,5e-7],[1700,4e-7],[1710,4e-7],[1720,3e-7],[1730,3e-7],[1740,3e-7],[1750,3e-7],[1760,2e-7],[1770,2e-7],[1780,2e-7],[1790,2e-7],[1800,2e-7],[1810,1e-7],[1820,1e-7],[1830,1e-7],[1840,1e-7],[1850,1e-7],[1860,1e-7],[1870,1e-7],[1880,1e-7],[1890,1e-7],[1900,1e-7],[1910,1e-7],[1920,0],[1930,0],[1940,0],[1950,0],[1960,0],[1970,0],[1980,0],[1990,0],[2000,0]],"c":"force3","w":2.4},{"t":"circle","p":[102.5,172.7,4],"c":"force3"},{"t":"plot","o":[80,250],"sx":0.225,"sy":21,"pts":[[0,10],[10,9.672161],[20,9.3550699],[30,9.0483742],[40,8.7517332],[50,8.4648172],[60,8.1873075],[70,7.9188957],[80,7.6592834],[90,7.4081822],[100,7.1653131],[110,6.9304062],[120,6.7032005],[130,6.4834434],[140,6.2708909],[150,6.0653066],[160,5.8664622],[170,5.6741367],[180,5.4881164],[190,5.3081945],[200,5.1341712],[210,4.965853],[220,4.803053],[230,4.6455902],[240,4.4932896],[250,4.3459821],[260,4.2035038],[270,4.0656966],[280,3.9324072],[290,3.8034876],[300,3.6787944],[310,3.5581892],[320,3.4415379],[330,3.3287108],[340,3.2195827],[350,3.1140322],[360,3.0119421],[370,2.9131989],[380,2.8176929],[390,2.7253179],[400,2.6359714],[410,2.549554],[420,2.4659696],[430,2.3851255],[440,2.3069318],[450,2.2313016],[460,2.1581508],[470,2.0873982],[480,2.0189652],[490,1.9527756],[500,1.888756],[510,1.8268352],[520,1.7669445],[530,1.7090171],[540,1.6529889],[550,1.5987975],[560,1.5463826],[570,1.4956862],[580,1.4466518],[590,1.3992249],[600,1.3533528],[610,1.3089846],[620,1.266071],[630,1.2245643],[640,1.1844183],[650,1.1455884],[660,1.1080316],[670,1.071706],[680,1.0365713],[690,1.0025884],[700,0.9697197],[710,0.9379285],[720,0.9071795],[730,0.8774387],[740,0.8486728],[750,0.82085],[760,0.7939393],[770,0.7679109],[780,0.7427358],[790,0.718386],[800,0.6948345],[810,0.6720551],[820,0.6500225],[830,0.6287123],[840,0.6081006],[850,0.5881647],[860,0.5688824],[870,0.5502322],[880,0.5321934],[890,0.5147461],[900,0.4978707],[910,0.4815485],[920,0.4657615],[930,0.450492],[940,0.4357231],[950,0.4214384],[960,0.407622],[970,0.3942586],[980,0.3813333],[990,0.3688317],[1000,0.3567399],[1010,0.3450446],[1020,0.3337327],[1030,0.3227916],[1040,0.3122093],[1050,0.3019738],[1060,0.292074],[1070,0.2824986],[1080,0.2732372],[1090,0.2642794],[1100,0.2556153],[1110,0.2472353],[1120,0.2391299],[1130,0.2312903],[1140,0.2237077],[1150,0.2163737],[1160,0.2092801],[1170,0.2024191],[1180,0.195783],[1190,0.1893645],[1200,0.1831564],[1210,0.1771518],[1220,0.1713441],[1230,0.1657268],[1240,0.1602936],[1250,0.1550385],[1260,0.1499558],[1270,0.1450396],[1280,0.1402847],[1290,0.1356856],[1300,0.1312373],[1310,0.1269348],[1320,0.1227734],[1330,0.1187484],[1340,0.1148554],[1350,0.11109],[1360,0.107448],[1370,0.1039254],[1380,0.1005184],[1390,0.097223],[1400,0.0940356],[1410,0.0909528],[1420,0.087971],[1430,0.085087],[1440,0.0822975],[1450,0.0795994],[1460,0.0769899],[1470,0.0744658],[1480,0.0720246],[1490,0.0696633],[1500,0.0673795],[1510,0.0651705],[1520,0.063034],[1530,0.0609675],[1540,0.0589687],[1550,0.0570355],[1560,0.0551656],[1570,0.0533571],[1580,0.0516078],[1590,0.0499159],[1600,0.0482795],[1610,0.0466967],[1620,0.0451658],[1630,0.0436851],[1640,0.0422529],[1650,0.0408677],[1660,0.0395279],[1670,0.038232],[1680,0.0369786],[1690,0.0357663],[1700,0.0345938],[1710,0.0334597],[1720,0.0323627],[1730,0.0313017],[1740,0.0302755],[1750,0.029283],[1760,0.028323],[1770,0.0273944],[1780,0.0264964],[1790,0.0256277],[1800,0.0247875],[1810,0.0239749],[1820,0.0231889],[1830,0.0224287],[1840,0.0216934],[1850,0.0209822],[1860,0.0202943],[1870,0.019629],[1880,0.0189855],[1890,0.018363],[1900,0.017761],[1910,0.0171788],[1920,0.0166156],[1930,0.0160708],[1940,0.015544],[1950,0.0150344],[1960,0.0145415],[1970,0.0140648],[1980,0.0136037],[1990,0.0131577],[2000,0.0127263]],"c":"force","w":2.4},{"t":"circle","p":[147.5,172.7,4],"c":"force"},{"t":"plot","o":[80,250],"sx":0.225,"sy":21,"pts":[[0,10],[10,9.9004983],[20,9.8019867],[30,9.7044553],[40,9.6078944],[50,9.5122942],[60,9.4176453],[70,9.3239382],[80,9.2311635],[90,9.1393119],[100,9.0483742],[110,8.9583414],[120,8.8692044],[130,8.7809543],[140,8.6935824],[150,8.6070798],[160,8.5214379],[170,8.4366482],[180,8.3527021],[190,8.2695913],[200,8.1873075],[210,8.1058425],[220,8.025188],[230,7.945336],[240,7.8662786],[250,7.7880078],[260,7.7105159],[270,7.6337949],[280,7.5578374],[290,7.4826357],[300,7.4081822],[310,7.3344696],[320,7.2614904],[330,7.1892373],[340,7.1177032],[350,7.0468809],[360,6.9767633],[370,6.9073433],[380,6.8386141],[390,6.7705687],[400,6.7032005],[410,6.6365025],[420,6.5704682],[430,6.5050909],[440,6.4403642],[450,6.3762815],[460,6.3128365],[470,6.2500227],[480,6.1878339],[490,6.1262639],[500,6.0653066],[510,6.0049558],[520,5.9452055],[530,5.8860497],[540,5.8274825],[550,5.7694981],[560,5.7120906],[570,5.6552544],[580,5.5989837],[590,5.5432728],[600,5.4881164],[610,5.4335087],[620,5.3794444],[630,5.325918],[640,5.2729242],[650,5.2204578],[660,5.1685133],[670,5.1170858],[680,5.0661699],[690,5.0157607],[700,4.965853],[710,4.916442],[720,4.8675226],[730,4.8190899],[740,4.7711392],[750,4.7236655],[760,4.6766643],[770,4.6301307],[780,4.5840601],[790,4.538448],[800,4.4932896],[810,4.4485807],[820,4.4043165],[830,4.3604929],[840,4.3171052],[850,4.2741493],[860,4.2316208],[870,4.1895155],[880,4.1478291],[890,4.1065575],[900,4.0656966],[910,4.0252422],[920,3.9851904],[930,3.9455371],[940,3.9062784],[950,3.8674102],[960,3.8289289],[970,3.7908304],[980,3.753111],[990,3.7157669],[1000,3.6787944],[1010,3.6421898],[1020,3.6059494],[1030,3.5700696],[1040,3.5345468],[1050,3.4993775],[1060,3.4645581],[1070,3.4300852],[1080,3.3959553],[1090,3.3621649],[1100,3.3287108],[1110,3.2955896],[1120,3.2627979],[1130,3.2303326],[1140,3.1981902],[1150,3.1663677],[1160,3.1348618],[1170,3.1036694],[1180,3.0727874],[1190,3.0422126],[1200,3.0119421],[1210,2.9819728],[1220,2.9523017],[1230,2.9229258],[1240,2.8938422],[1250,2.865048],[1260,2.8365403],[1270,2.8083162],[1280,2.780373],[1290,2.7527078],[1300,2.7253179],[1310,2.6982006],[1320,2.671353],[1330,2.6447726],[1340,2.6184567],[1350,2.5924026],[1360,2.5666078],[1370,2.5410696],[1380,2.5157855],[1390,2.490753],[1400,2.4659696],[1410,2.4414328],[1420,2.4171402],[1430,2.3930892],[1440,2.3692776],[1450,2.3457029],[1460,2.3223627],[1470,2.2992549],[1480,2.2763769],[1490,2.2537266],[1500,2.2313016],[1510,2.2090998],[1520,2.1871189],[1530,2.1653567],[1540,2.143811],[1550,2.1224797],[1560,2.1013607],[1570,2.0804518],[1580,2.059751],[1590,2.0392561],[1600,2.0189652],[1610,1.9988761],[1620,1.978987],[1630,1.9592957],[1640,1.9398004],[1650,1.9204991],[1660,1.9013898],[1670,1.8824707],[1680,1.8637398],[1690,1.8451952],[1700,1.8268352],[1710,1.8086579],[1720,1.7906615],[1730,1.7728441],[1740,1.755204],[1750,1.7377394],[1760,1.7204486],[1770,1.7033299],[1780,1.6863815],[1790,1.6696017],[1800,1.6529889],[1810,1.6365414],[1820,1.6202575],[1830,1.6041357],[1840,1.5881743],[1850,1.5723717],[1860,1.5567263],[1870,1.5412366],[1880,1.5259011],[1890,1.5107181],[1900,1.4956862],[1910,1.4808039],[1920,1.4660696],[1930,1.451482],[1940,1.4370395],[1950,1.4227407],[1960,1.4085842],[1970,1.3945686],[1980,1.3806924],[1990,1.3669543],[2000,1.3533528]],"c":"force2","w":2.4},{"t":"circle","p":[305,172.7,4],"c":"force2"},{"t":"line","p":[80,172.7,530,172.7],"c":"muted","w":1.1,"dash":true},{"t":"text","p":[526,166.7],"s":"37% of the initial value","c":"muted","size":10,"a":"end"},{"t":"line","p":[361.2,48.4,383.8,48.4],"c":"force3","w":2.4},{"t":"text","p":[389.8,52.4],"s":"τ = 100 years","c":"force3","size":10,"a":"start"},{"t":"line","p":[361.2,67.3,383.8,67.3],"c":"force","w":2.4},{"t":"text","p":[389.8,71.3],"s":"τ = 300 years, Mars","c":"force","size":10,"a":"start"},{"t":"line","p":[361.2,86.2,383.8,86.2],"c":"force2","w":2.4},{"t":"text","p":[389.8,90.2],"s":"τ = 1000 years","c":"force2","size":10,"a":"start"}]}
---
Concentration of methane in an atmosphere without sources, with an initial concentration of $10$ parts per billion, for three values of the lifetime. The central curve, with $\tau=300$ years, is the value estimated for the chemistry of the atmosphere of Mars; the points indicate the values after a time equal to the lifetime.
:::

The measurements went differently (figure 4). In 2004 the group of Vittorio Formisano announced, with the PFS spectrometer of the European Mars Express probe, a global average of about $10$ parts per billion. In 2009 Michael Mumma and co-workers reported observations by ground-based telescopes of 2003 with seasonal plumes of up to about $45$ parts per billion above some regions, which disappeared in the following years. Measurements from the ground, however, have to separate the weak lines of Martian methane from the extremely intense ones of the methane of the atmosphere of the Earth, and have been much debated.

::: figura metano
{"w":760,"h":310,"items":[{"t":"text","p":[256,40],"s":"Earth, for comparison","c":"ax","size":11,"a":"end"},{"t":"line","p":[270,36,720,36],"c":"muted","w":0.8,"dash":true},{"t":"circle","p":[665.9,36,6],"c":"force4"},{"t":"text","p":[676.9,40],"s":"1900","c":"force4","size":10,"a":"start"},{"t":"text","p":[256,68],"s":"ground-based telescopes, 2003 plumes","c":"ax","size":11,"a":"end"},{"t":"line","p":[270,64,720,64],"c":"muted","w":0.8,"dash":true},{"t":"circle","p":[544,64,6],"c":"force3"},{"t":"text","p":[555,68],"s":"45","c":"force3","size":10,"a":"start"},{"t":"text","p":[256,96],"s":"Mars Express, average 2004","c":"ax","size":11,"a":"end"},{"t":"line","p":[270,92,720,92],"c":"muted","w":0.8,"dash":true},{"t":"rect","p":[472.4,86,35.8,12],"c":"force3","r":4},{"t":"text","p":[516.2,96],"s":"5-15","c":"force3","size":10,"a":"start"},{"t":"text","p":[256,124],"s":"Curiosity, peak of June 2019","c":"ax","size":11,"a":"end"},{"t":"line","p":[270,120,720,120],"c":"muted","w":0.8,"dash":true},{"t":"circle","p":[519.2,120,6],"c":"force"},{"t":"text","p":[530.2,124],"s":"21","c":"force","size":10,"a":"start"},{"t":"text","p":[256,152],"s":"Curiosity, peak of 2013-2014","c":"ax","size":11,"a":"end"},{"t":"line","p":[270,148,720,148],"c":"muted","w":0.8,"dash":true},{"t":"circle","p":[483.4,148,6],"c":"force"},{"t":"text","p":[494.4,152],"s":"7","c":"force","size":10,"a":"start"},{"t":"text","p":[256,180],"s":"Curiosity, seasonal background","c":"ax","size":11,"a":"end"},{"t":"line","p":[270,176,720,176],"c":"muted","w":0.8,"dash":true},{"t":"rect","p":[373.5,170,32.5,12],"c":"force","r":4},{"t":"text","p":[414,180],"s":"0.24-0.65","c":"force","size":10,"a":"start"},{"t":"text","p":[256,208],"s":"Trace Gas Orbiter, limit 2019","c":"ax","size":11,"a":"end"},{"t":"line","p":[270,204,720,204],"c":"muted","w":0.8,"dash":true},{"t":"arrow","p":[322.4,204,304.4,204],"c":"force2","w":2,"head":6},{"t":"line","p":[322.4,197,322.4,211],"c":"force2","w":2},{"t":"text","p":[330.4,208],"s":"< 0.05","c":"force2","size":10,"a":"start"},{"t":"text","p":[256,236],"s":"Trace Gas Orbiter, limit 2021","c":"ax","size":11,"a":"end"},{"t":"line","p":[270,232,720,232],"c":"muted","w":0.8,"dash":true},{"t":"arrow","p":[292.6,232,274.6,232],"c":"force2","w":2,"head":6},{"t":"line","p":[292.6,225,292.6,239],"c":"force2","w":2},{"t":"text","p":[300.6,236],"s":"< 0.02","c":"force2","size":10,"a":"start"},{"t":"line","p":[270,260,720,260],"c":"ax","w":1.2},{"t":"line","p":[270,256,270,264],"c":"ax","w":1.2},{"t":"text","p":[270,278],"s":"0.01","c":"muted","size":10},{"t":"line","p":[345,256,345,264],"c":"ax","w":1.2},{"t":"text","p":[345,278],"s":"0.1","c":"muted","size":10},{"t":"line","p":[420,256,420,264],"c":"ax","w":1.2},{"t":"text","p":[420,278],"s":"1","c":"muted","size":10},{"t":"line","p":[495,256,495,264],"c":"ax","w":1.2},{"t":"text","p":[495,278],"s":"10","c":"muted","size":10},{"t":"line","p":[570,256,570,264],"c":"ax","w":1.2},{"t":"text","p":[570,278],"s":"100","c":"muted","size":10},{"t":"line","p":[645,256,645,264],"c":"ax","w":1.2},{"t":"text","p":[645,278],"s":"1000","c":"muted","size":10},{"t":"line","p":[720,256,720,264],"c":"ax","w":1.2},{"t":"text","p":[720,278],"s":"10⁴","c":"muted","size":10},{"t":"text","p":[495,298],"s":"methane, parts per billion, logarithmic scale","c":"muted","size":11}]}
---
Concentrations of methane in the atmosphere of Mars reported by different instruments, on a logarithmic scale: the spectrometers on the ground and on the Mars Express probe, the peaks and the seasonal background measured by Curiosity in Gale crater and the upper limits of the Trace Gas Orbiter. For comparison, the atmosphere of the Earth contains almost $2000$ parts per billion.
:::

Curiosity has measured methane directly in the air of Gale crater with the laser spectrometer of SAM. In 2018 Christopher Webster and co-workers reported a very low background, about $0.41$ parts per billion on average, with a seasonal variation repeated for three Martian years, between about $0.24$ and $0.65$; above the background a few peaks appeared, the first of about $7$ parts per billion, which lasted about sixty sols between 2013 and 2014, and the highest, in June 2019, of about $21$.

Since 2018 Mars has been observed by the Trace Gas Orbiter of the European and Russian ExoMars mission, which arrived in orbit in 2016 and was designed specifically for methane, with much more sensitive spectrometers. In 2019 Oleg Korablev and co-workers reported that they found no methane, with an upper limit of about $0.05$ parts per billion; in 2021 the limit fell to about $0.02$. The methane of Curiosity, if real, must therefore stay confined near the ground, or disappear very quickly.

Part of the contradiction was cleared up by looking at the time of the measurements. Curiosity measures above all at night, when the air near the ground is still and the layer in which it mixes is thin; the Trace Gas Orbiter measures at sunset and at dawn, at altitudes of a few kilometres. In 2021 Webster and co-workers found that by day methane was below the detection limit of the instrument at Gale too: a small emission from the ground, accumulated by night in a thin layer, might give the concentrations measured by the rover and be diluted by day to values not detectable from orbit. The seasonal variation and the disappearance of the peaks in a few weeks remain to be explained, however, since with a lifetime of three hundred years they would require an unknown removal mechanism, hundreds of times faster.

::: figura ciclo
{"w":760,"h":320,"items":[{"t":"poly","pts":[[290,120],[470,120],[470,168],[290,168]],"close":true,"c":"force","w":1.8},{"t":"text","p":[380,140],"s":"methane","c":"force","size":11},{"t":"text","p":[380,157],"s":"in the atmosphere","c":"muted","size":10},{"t":"poly","pts":[[20,20],[240,20],[240,68],[20,68]],"close":true,"c":"force3","w":1.8},{"t":"text","p":[130,40],"s":"serpentinisation","c":"force3","size":11},{"t":"text","p":[130,57],"s":"geological, underground","c":"muted","size":10},{"t":"arrow","p":[242,44,288,144],"c":"force3","w":1.6,"head":7},{"t":"poly","pts":[[20,88],[240,88],[240,136],[20,136]],"close":true,"c":"force3","w":1.8,"dash":true},{"t":"text","p":[130,108],"s":"methanogenic microorganisms","c":"force3","size":11},{"t":"text","p":[130,125],"s":"biological, hypothetical","c":"muted","size":10},{"t":"arrow","p":[242,112,288,144],"c":"force3","w":1.6,"head":7},{"t":"poly","pts":[[20,156],[240,156],[240,204],[20,204]],"close":true,"c":"force3","w":1.8,"dash":true},{"t":"text","p":[130,176],"s":"clathrates","c":"force3","size":11},{"t":"text","p":[130,193],"s":"release of ancient methane","c":"muted","size":10},{"t":"arrow","p":[242,180,288,144],"c":"force3","w":1.6,"head":7},{"t":"poly","pts":[[20,224],[240,224],[240,272],[20,272]],"close":true,"c":"force3","w":1.8},{"t":"text","p":[130,244],"s":"organic matter","c":"force3","size":11},{"t":"text","p":[130,261],"s":"of meteorites, with UV light","c":"muted","size":10},{"t":"arrow","p":[242,248,288,144],"c":"force3","w":1.6,"head":7},{"t":"poly","pts":[[540,50],[740,50],[740,98],[540,98]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[640,70],"s":"photolysis","c":"force2","size":11},{"t":"text","p":[640,87],"s":"ultraviolet light","c":"muted","size":10},{"t":"arrow","p":[472,144,538,74],"c":"force2","w":1.6,"head":7},{"t":"poly","pts":[[540,140],[740,140],[740,188],[540,188]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[640,160],"s":"oxidation","c":"force2","size":11},{"t":"text","p":[640,177],"s":"oxidising radicals","c":"muted","size":10},{"t":"arrow","p":[472,144,538,164],"c":"force2","w":1.6,"head":7},{"t":"poly","pts":[[540,230],[740,230],[740,278],[540,278]],"close":true,"c":"force2","w":1.8,"dash":true},{"t":"text","p":[640,250],"s":"rapid sinks at the ground","c":"force2","size":11},{"t":"text","p":[640,267],"s":"hypothetical","c":"muted","size":10},{"t":"arrow","p":[472,144,538,254],"c":"force2","w":1.6,"head":7},{"t":"text","p":[130,300],"s":"sources","c":"force3","size":12},{"t":"text","p":[640,300],"s":"sinks","c":"force2","size":12},{"t":"text","p":[380,210],"s":"lifetime","c":"muted","size":10},{"t":"text","p":[380,225],"s":"about 300 years","c":"muted","size":10}]}
---
Possible sources and sinks of the methane of Mars. The sources proposed are geological, such as serpentinisation, biological, such as methanogens, or linked to the degradation of the organic matter carried by meteorites; the known sinks are photolysis and oxidation in the atmosphere, and other proposed sinks, faster, would act at the ground.
:::

The possible sources are various (figure 5). Ultraviolet light striking the organic matter of micrometeorites that have fallen on the surface produces methane, though probably too little for the background measured. Ancient methane might be trapped in the subsurface as a clathrate, a cage of frozen water molecules, and be released slowly. Serpentinisation in the deep crust and methanogenic microorganisms both remain possible; methane on its own does not make it possible to distinguish them, and neither do the isotopes of carbon and hydrogen, until they can be measured on a sufficiently abundant sample.

## Perseverance and the samples of Jezero {#campioni}

The Perseverance rover landed in Jezero crater on 18 February 2021 with a new task: to look for biosignatures in rocks laid down in a lake and to collect samples to be brought back to the Earth one day. Its main instruments for astrobiology work in contact with the rock, without heating it. SHERLOC lights the surface with an ultraviolet laser and measures its fluorescence and Raman spectrum, sensitive to the aromatic rings of organic molecules; PIXL maps the chemical composition with X-rays on points of fractions of a millimetre. In 2023 Sunanda Sharma and co-workers reported fluorescence signals compatible with aromatic organic molecules in several rocks of the crater floor, associated with minerals formed in water.

The rover carried to Mars $43$ titanium tubes. In July 2025 it had used $33$ of them: $27$ with rock cores, $2$ with regolith, one with the atmosphere and three “witnesses”, tubes opened to record the contamination carried by the rover itself. Between December 2022 and January 2023 Perseverance left ten of them on the crater floor, in the Three Forks depot, as a backup copy of those it carries on board.

In July 2024, in the Neretva valley that fed the lake, the rover found a reddish mudstone rock, called Cheyava Falls, crossed by white veins of calcium sulfate and covered with small light spots with black edges, a few millimetres wide, at once nicknamed “leopard spots”. The sample taken, the twenty-fifth of the mission, is called Sapphire Canyon. In September 2025 Joel Hurowitz and co-workers published its analysis: the rock contains organic carbon, and the spots are reaction fronts with an edge rich in vivianite, a ferrous iron phosphate, and small nodules rich in greigite, an iron sulfide.

::: figura redox
{"w":760,"h":310,"items":[{"t":"poly","pts":[[20,120],[230,120],[230,168],[20,168]],"close":true,"c":"force","w":1.8},{"t":"text","p":[125,140],"s":"organic matter","c":"force","size":11},{"t":"text","p":[125,157],"s":"electron donor","c":"muted","size":10},{"t":"poly","pts":[[300,40],[500,40],[500,88],[300,88]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[400,60],"s":"ferric iron, Fe³⁺","c":"force4","size":11},{"t":"text","p":[400,77],"s":"red minerals","c":"muted","size":10},{"t":"poly","pts":[[300,200],[500,200],[500,248],[300,248]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[400,220],"s":"sulfate, SO₄²⁻","c":"force2","size":11},{"t":"text","p":[400,237],"s":"pore water","c":"muted","size":10},{"t":"poly","pts":[[560,40],[740,40],[740,88],[560,88]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[650,60],"s":"vivianite","c":"force4","size":11},{"t":"text","p":[650,77],"s":"Fe²⁺ with phosphate","c":"muted","size":10},{"t":"poly","pts":[[560,200],[740,200],[740,248],[560,248]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[650,220],"s":"greigite","c":"force2","size":11},{"t":"text","p":[650,237],"s":"sulfide with Fe²⁺","c":"muted","size":10},{"t":"arrow","p":[232,136,298,70],"c":"ax","w":1.8,"head":8},{"t":"arrow","p":[232,152,298,222],"c":"ax","w":1.8,"head":8},{"t":"text","p":[250,92],"s":"e⁻","c":"ax","size":13},{"t":"text","p":[250,210],"s":"e⁻","c":"ax","size":13},{"t":"arrow","p":[502,64,558,64],"c":"force4","w":1.8,"head":8},{"t":"arrow","p":[502,224,558,224],"c":"force2","w":1.8,"head":8},{"t":"line","p":[650,90,650,198],"c":"muted","w":1.3,"dash":true},{"t":"text","p":[658,148],"s":"Fe²⁺","c":"muted","size":10,"a":"start"},{"t":"arrow","p":[125,170,125,232],"c":"force","w":1.6,"head":7},{"t":"text","p":[125,252],"s":"carbon dioxide","c":"force","size":10},{"t":"text","p":[125,267],"s":"and bicarbonate","c":"force","size":10},{"t":"text","p":[380,295],"s":"on the Earth, at low temperature, these reactions are carried out mostly by bacteria","c":"muted","size":10}]}
---
The reactions proposed for the spots of Cheyava Falls. The organic matter of the mudstone gives electrons to ferric iron and to sulfate; the ferrous iron produced precipitates with phosphate as vivianite, and the sulfide produced precipitates with iron as greigite. On the Earth reactions of this type in sediments are catalysed above all by microorganisms.
:::

The interpretation is based on the redox chemistry of the chapter [Respiration, fermentation and chemosynthesis](unit:biology-19). Vivianite contains reduced iron, $\mathrm{Fe^{2+}}$, and greigite sulfur reduced to sulfide: to form them something had to reduce the ferric iron of the red minerals and the dissolved sulfate, and the electron donor available in the rock was the organic matter (figure 6). In the sediments of the Earth these reactions, at low temperature, are carried out above all by bacteria that respire iron and sulfate. The same reactions can take place without life, in general at higher temperatures, and the authors found no clear signs of heating in the rocks. This is why they classified the result as a **potential biosignature**: the best candidate found so far on Mars, whose origin requires analyses possible only in a laboratory on the Earth, such as the measurement of the isotopes of sulfur and iron on a microscopic scale.

That laboratory, for now, remains far away. In January 2026 the Congress of the United States withdrew the funds from the sample return programme prepared by NASA with the European Space Agency, judged too expensive, and today the tubes of Perseverance have no vehicle to bring them back to the Earth. China is preparing the Tianwen-3 mission, with launch planned towards the end of the decade, to collect samples of its own and bring them back to the Earth.

::: approfondimento A scale for life
In 2021 James Green, then chief scientist of NASA, and co-workers proposed communicating the results of the search for life with a scale of seven levels of confidence. The first level is the detection of a signal compatible with life; the following ones require excluding contamination, showing that life could produce that signal in that environment, excluding the known non-biological sources, finding a second independent signal, excluding the alternative hypotheses with new observations, and finally confirming with independent observations a prediction made on the basis of the biological hypothesis. The purpose of the scale is to separate “it could be life” from “it is life” in communications to the public, and to indicate which step is needed next. The labelled release of the Vikings, the methane of Gale and the spots of Cheyava Falls have stopped at the first steps, each for different reasons: a real signal with plausible chemical explanations, contradictory measurements by different instruments, analyses that require a laboratory on the Earth.
:::

## An experiment: a Viking experiment in the kitchen {#esperienza}

The logic of the labelled release can be reproduced with brewer’s yeast, sugar and a balloon, comparing a biological source of gas and a chemical one.

::: metodo Yeast, bicarbonate and controls
**Materials.** Three identical small plastic bottles, three balloons, dried brewer’s yeast, sugar, sodium bicarbonate, vinegar, lukewarm water at about $35$ °C, a small saucepan, a teaspoon, a tape measure.

**Procedure.** Put into bottle A a teaspoon of yeast, a teaspoon of sugar and half a glass of lukewarm water. Put into bottle B the same yeast, first boiled for a few minutes in a little water and then left to cool, with the sugar and the water: it is the heat-sterilised control. Put into bottle C a teaspoon of bicarbonate and half a glass of vinegar, which react and produce carbon dioxide without any organism. Close every bottle with a balloon and measure the circumference of the balloons every ten minutes for an hour. When the balloons stop inflating carefully remove the balloon, add another teaspoon of sugar to A and a little more vinegar to C, close again and measure once more.

**Analysis.** Which bottle produces gas at once, and which with a delay? What does the boiled control do? How do A and C respond to the second addition? What would the result be if an already exhausted solution of bicarbonate and vinegar had been used in C? How should the soil of Mars have responded to the second Viking injection, if it had contained yeast?
:::

The chemical reaction of C produces gas at once and is exhausted when the limiting reactant runs out; a second addition of vinegar has an effect only if some bicarbonate is left. The yeast of A starts more slowly, because it has to become active, and responds again to an addition of sugar; the boiled yeast of B does not produce gas. In the Vikings the heated control behaved like B, and the response to the second injection like an exhausted chemical reaction. Heat distinguishes a living organism from a chemical reaction only if the reaction is stable to heat; an oxidant that decomposes when heated behaves like the boiled yeast, and it is precisely this ambiguity that made the labelled release so difficult to interpret.

## Common mistakes {#errori}

::: errore Believing that the Vikings found life, or that they excluded it
The results of the Vikings have plausible chemical explanations, linked to the oxidants of the soil, and therefore do not prove life. At the same time the experiments were designed for organisms similar to those of the soil of the Earth, at two sites only and in the first centimetres of the surface: a negative result holds only for those conditions.
:::

::: errore Considering organic molecules a proof of life
Organic molecules also form without life, in space, in meteorites and in reactions between water and rock. Their presence on Mars says that organic matter is preserved for billions of years in the rocks; to indicate life particular configurations are needed, such as a distribution of chain lengths or a prevailing chirality.
:::

::: errore Thinking that methane on Mars indicates microorganisms
Methane has geological sources, such as serpentinisation, as well as biological ones, and the measurements on Mars are contradictory. Before attributing it to a source we have to understand how it moves and how it disappears.
:::

::: errore Confusing lifetime and half-life
After a lifetime $\tau$, $37\%$ of the gas is left, and half of it after $\tau\ln2$, about $69\%$ of $\tau$. Using one in place of the other puts estimates wrong by about a third.
:::

::: errore Believing that the surface is the best place to look
At the surface of Mars ultraviolet radiation, perchlorates and cosmic radiation destroy organic molecules and organisms. It is best to look below the surface, or in rocks recently exposed by erosion.
:::

## Summary {#sintesi}

::: sintesi In short
- A biosignature is a signal that requires a biological origin; almost every signal also has possible non-biological origins, and this is why we speak of potential biosignatures, to be checked.
- The three biological experiments of the Vikings gave active results, the labelled release in particular, while the spectrometer found no Martian organic molecules; the most accepted explanation is the chemistry of oxidants present in the soil.
- Perchlorates, discovered by Phoenix in 2008, destroy organic molecules when samples are heated, produce chlorinated compounds like those found by the Vikings, and generate oxidants under radiation.
- The meteorite ALH84001 contains no proof of life, and shows that Martian rocks can reach the Earth without heating above about $40$ °C.
- Cosmic radiation, about $0.21$ milligrays a day at the surface, destroys organic molecules over geological time; it is best to look at depths of metres or in recently exposed rocks.
- Curiosity has found Martian organic molecules, up to alkanes of twelve carbon atoms, in mudstones over three billion years old.
- The methane of Mars, with a lifetime of about three hundred years, should decay as $c_0\mathrm e^{-t/\tau}$ and be well mixed; the measurements of Curiosity and of the Trace Gas Orbiter are difficult to reconcile.
- The spots of Cheyava Falls, with vivianite and greigite associated with organic carbon, are the best potential biosignature found so far; their origin requires analyses on samples brought back to the Earth.
:::

## Glossary {#glossario}

- **Biosignature**: object, substance or configuration that requires a biological origin.
- **Potential biosignature**: signal compatible with life whose biological origin has not yet been proved.
- **Exposure age**: time spent by a rock near the surface, or in space, measured with the isotopes produced by cosmic rays.
- **False positive**: signal attributed to life that has another origin.
- **Gas chromatograph-mass spectrometer**: instrument that separates the molecules of a mixture and identifies them from the mass of their fragments.
- **Greigite**: iron sulfide, $\mathrm{Fe_3S_4}$, which forms in oxygen-poor sediments.
- **Martian meteorite**: rock launched from Mars by an impact and fallen on the Earth.
- **Perchlorate**: salt of the ion $\mathrm{ClO_4^-}$, a strong oxidant when heated.
- **Pyrolysis**: decomposition of a material by heating in the absence of oxygen.
- **Labelled release**: Viking experiment that looked for radioactive gas produced by the consumption of nutrients labelled with carbon-14.
- **Serpentinisation**: alteration of olivine-rich rocks by water, with production of hydrogen.
- **Lifetime**: time after which the amount of a substance that decays exponentially falls by a factor of $\mathrm e$.
- **Vivianite**: hydrated ferrous iron phosphate, $\mathrm{Fe_3(PO_4)_2\cdot8H_2O}$.

## Exercises {#esercizi}

::: esercizio After a lifetime [base]
An initial concentration of methane of $10$ parts per billion decays with a lifetime $\tau=300$ years, without sources. How much of it is left after $300$ years?
>>> soluzione
$c=10\,\mathrm e^{-1}\approx3.7$ parts per billion, $37\%$ of the initial value.
:::

::: esercizio Halving [base]
With $\tau=300$ years, after how much time is the concentration of methane halved?
>>> soluzione
$t_{1/2}=\tau\ln2=300\cdot0.693\approx208$ years.
:::

::: esercizio Two atmospheres [base]
The atmosphere of the Earth contains about $1900$ parts per billion of methane, the background measured by Curiosity about $0.41$. How many times larger is the fraction of methane in the air of the Earth?
>>> soluzione
$1900/0.41\approx4600$ times.
:::

::: esercizio The dose of a year [base]
With an absorbed dose of $0.21$ milligrays a day, how much dose accumulates in a year at the surface of Mars? And in ten years?
>>> soluzione
$0.21\cdot365.25\approx77$ milligrays in a year, about $0.77$ grays in ten years.
:::

::: esercizio Perchlorate in a kilogram of soil [base]
A soil contains $0.5\%$ by mass of perchlorate. How many grams and how many moles of $\mathrm{ClO_4^-}$ ions are there in a kilogram of soil? The molar mass of the ion is about $99.45$ g/mol.
>>> soluzione
$5$ g, that is, $5/99.45\approx0.050$ mol.
:::

::: esercizio The reabsorbed gas [base]
In the labelled release about $25$ nanomoles of labelled gas were released, and after the second injection about $22\%$ was reabsorbed. How much gas remained in the chamber?
>>> soluzione
$25\cdot0.22=5.5$ nanomoles were reabsorbed, and about $19.5$ remained.
:::

::: esercizio Oxygen from perchlorate [medio]
If all the perchlorate of the kilogram of soil of the previous exercise decomposed according to $\mathrm{ClO_4^-}\rightarrow\mathrm{Cl^-}+2\,\mathrm{O_2}$, how many moles and how many grams of oxygen would be released? What volume would they occupy at $0$ °C and $1$ atm?
>>> soluzione
Two moles of oxygen per mole of perchlorate: about $0.10$ mol, that is, $0.10\cdot32\approx3.2$ g, which at $0$ °C and $1$ atm occupy about $0.10\cdot22.4\approx2.3$ L. This is enough oxygen to burn all the traces of organic molecules of the sample during heating.
:::

::: esercizio All the methane of Mars [medio]
The atmosphere of Mars has a mass of about $2.5\cdot10^{16}$ kg and a mean molar mass of $43.34$ g/mol. How many tonnes of methane does it contain, if the mole fraction is $0.41$ parts per billion? The molar mass of methane is $16.04$ g/mol.
>>> soluzione
The moles of gas are $2.5\cdot10^{16}/0.04334\approx5.8\cdot10^{17}$; those of methane $0.41\cdot10^{-9}$ times as many, about $2.4\cdot10^{8}$ mol, that is, about $3.8\cdot10^{6}$ kg, about $3800$ tonnes.
:::

::: esercizio How much to produce to maintain it [medio]
In a steady state production balances destruction: the flux is the amount divided by the lifetime. What annual production is needed to maintain the $3800$ tonnes of the previous exercise with $\tau=300$ years? Compare it with the methane emissions of the Earth, about $580$ million tonnes a year.
>>> soluzione
$3800/300\approx13$ tonnes a year, about $4.6\cdot10^7$ times less than the emissions of the Earth. Such a small source could be geological or biological, and would be difficult to locate.
:::

::: esercizio A peak that disappears [medio]
A peak of $7$ parts per billion disappears in about sixty sols. If the only sink were atmospheric chemistry with $\tau=300$ years, what fraction of the methane would have been destroyed in sixty sols? A sol lasts $1.0275$ days.
>>> soluzione
Sixty sols are about $61.7$ days, that is, $0.169$ years; the fraction left is $\mathrm e^{-0.169/300}\approx0.99944$, and that destroyed about $0.06\%$. The disappearance of the peak requires dispersal into a much larger volume, or a much faster sink.
:::

::: esercizio One per cent [medio]
With $\tau=300$ years, after how much time is $1\%$ of the initial methane left?
>>> soluzione
$\mathrm e^{-t/\tau}=0.01$ gives $t=\tau\ln100\approx300\cdot4.61\approx1380$ years.
:::

::: esercizio The decimal dose at the surface [medio]
With the decimal doses of the chapter [Extremophiles](unit:biology-18), $0.3$ kGy for *Escherichia coli*, $2$ kGy for bacterial spores and $10$ kGy for *Deinococcus radiodurans*, how many years of exposure at the surface of Mars are needed to accumulate one decimal dose, without repair of the damage?
>>> soluzione
The annual dose is about $0.0767$ Gy. About $3900$ years are needed for *E. coli*, $26{,}000$ years for spores and $130{,}000$ years for *D. radiodurans*.
:::

::: esercizio Seventy-eight million years [avanzato]
The Cumberland mudstone has been exposed at the surface for about $78$ million years. What dose has it accumulated? How many decimal doses of *D. radiodurans* is it? What does it imply for any dormant organisms?
>>> soluzione
We calculate

$$\begin{aligned}D&\approx0.0767\ \tfrac{\text{Gy}}{\text{year}}\cdot7.8\cdot10^{7}\ \text{years}\\&\approx6\cdot10^{6}\ \text{Gy},\end{aligned}$$

about six hundred decimal doses of *D. radiodurans*, with a surviving fraction of $10^{-600}$: no dormant organism can survive. Organic molecules too are largely destroyed, and those found were preserved because the rock stayed buried for almost its whole history.
:::

::: esercizio The limit of the Trace Gas Orbiter [avanzato]
With an upper limit of $0.02$ parts per billion and the same atmosphere as in the exercise on total methane, how much methane can the atmosphere of Mars contain at most, and what maximum annual production is compatible with $\tau=300$ years?
>>> soluzione
About $185$ tonnes, and a maximum production of about $0.6$ tonnes a year, twenty times less than that necessary for the background of Curiosity if it were uniform. The two measurements can be reconciled only if the methane of Gale stays near the ground or is destroyed much faster.
:::

::: esercizio A lifetime from the seasons [avanzato]
Suppose that the methane background at Gale falls from $0.65$ to $0.24$ parts per billion in half a Martian year, about $343$ days, without sources. What lifetime does this imply? Compare it with the photochemical one of $300$ years.
>>> soluzione
From the exponential law

$$\begin{aligned}\tau&=\frac{t}{\ln(c_0/c)}=\frac{343\ \text{days}}{\ln(0.65/0.24)}\\&\approx344\ \text{days},\end{aligned}$$

less than a year, about three hundred times less than the photochemical lifetime. Such a rapid seasonal variation requires an unknown sink, or sources that vary with the seasons together with a changing mixing.
:::

::: esercizio Light carbon [avanzato]
With the definition $\delta^{13}\mathrm C=(R/R_\text{VPDB}-1)\cdot1000$ ‰ and $R_\text{VPDB}=0.011113$, calculate the ratio $R$ of carbon-13 to carbon-12 of a methane with $\delta^{13}\mathrm C=-137$ ‰ and of one with $-60$ ‰, a typical value of the biological methane of the Earth. By how many per cent do they differ?
>>> soluzione
$R=0.011113\cdot(1-0.137)\approx0.009591$ and $R=0.011113\cdot(1-0.060)\approx0.010446$. The first is lower by about $8\%$, a large difference for an isotopic fractionation.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §6.7 (the meteorite ALH84001) and §9.5 (microbial Mars), together with §1.3. The book precedes Phoenix, Curiosity, the Trace Gas Orbiter and Perseverance, and the data come from the following primary sources. Some statements by Shaw have been corrected: ALH84001 crystallised about $4.09$ billion years ago, later than the $4.5$ given in §6.7; the organic molecules of ALH84001 are associated with the carbonate globules, because the rock is an orthopyroxenite without chondrules; the journey from Mars to the Earth lasted about sixteen million years, as Shaw himself indicates in §6.7, against the sixty thousand years supposed in §1.3.

1. H. P. Klein and co-workers, *Science* 194, 99 (1976): the biological experiments of the Vikings; G. V. Levin, P. A. Straat, *Science* 194, 1322 (1976): the labelled release; K. Biemann and co-workers, *Journal of Geophysical Research* 82, 4641 (1977): organic molecules and the gas chromatograph-mass spectrometer; V. I. Oyama, B. J. Berdahl, *Journal of Geophysical Research* 82, 4669 (1977): gas exchange.
2. M. H. Hecht and co-workers, *Science* 325, 64 (2009): the perchlorates of Phoenix; R. Navarro-González and co-workers, *Journal of Geophysical Research* 115, E12010 (2010): the rereading of the Vikings with perchlorate; R. C. Quinn and co-workers, *Astrobiology* 13, 515 (2013): the oxidants produced by the radiolysis of perchlorate; C. P. McKay, R. C. Quinn, C. R. Stoker, *Icarus* (2025): hypochlorite and the biological experiments.
3. D. D. Bogard, P. Johnson, *Science* 221, 651 (1983): Martian gases in the meteorite EETA79001; C. B. Agee and co-workers, *Science* 339, 780 (2013): the meteorite NWA 7034.
4. D. S. McKay and co-workers, *Science* 273, 924 (1996); T. J. Lapen and co-workers, *Science* 328, 347 (2010); B. P. Weiss and co-workers, *Science* 290, 791 (2000); A. Steele and co-workers, *Science* 375, 172 (2022): the meteorite ALH84001.
5. D. M. Hassler and co-workers, *Science* 343, 1244797 (2014): radiation at the surface of Mars; K. A. Farley and co-workers, *Science* 343, 1247166 (2014): the exposure age of Cumberland.
6. C. Freissinet and co-workers, *Journal of Geophysical Research: Planets* 120, 495 (2015); J. L. Eigenbrode and co-workers, *Science* 360, 1096 (2018); C. Freissinet and co-workers, *PNAS* 122, e2420580122 (2025): the organic molecules of Gale; C. H. House and co-workers, *PNAS* 119, e2115651119 (2022): the isotopes of carbon.
7. V. Formisano and co-workers, *Science* 306, 1758 (2004); M. J. Mumma and co-workers, *Science* 323, 1041 (2009); C. R. Webster and co-workers, *Science* 347, 415 (2015) and *Science* 360, 1093 (2018); C. R. Webster and co-workers, *Astronomy & Astrophysics* 650, A166 (2021): the methane of Mars.
8. O. Korablev and co-workers, *Nature* 568, 517 (2019); F. Montmessin and co-workers, *Astronomy & Astrophysics* 650, A140 (2021): the limits of the Trace Gas Orbiter; F. Lefèvre, F. Forget, *Nature* 460, 720 (2009): the lifetime of methane and its variations.
9. S. Sharma and co-workers, *Nature* 619, 724 (2023): the organic molecules of Jezero; J. A. Hurowitz and co-workers, *Nature* (2025): Cheyava Falls and the Sapphire Canyon sample; NASA/JPL, image PIA26643 (2025): the tubes collected by Perseverance.
10. J. Green and co-workers, *Nature* 598, 575 (2021): the confidence scale for the search for life; M. Saunois and co-workers, *Earth System Science Data* 12, 1561 (2020): the global budget of the methane of the Earth.
