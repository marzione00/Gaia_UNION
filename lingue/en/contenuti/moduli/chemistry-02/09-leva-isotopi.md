---
id: m09
titolo: The lever rule for isotopes
sottotitolo: From the average mass to the abundances of two isotopes, the sensitivity of the calculation to uncertainty and the proof of the law of multiple proportions
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: average atomic mass; isotopic abundance; law of multiple proportions; Dalton's atomic theory; mass spectrometry
fonti: JCGM 100:2008, Evaluation of measurement data. Guide to the expression of uncertainty in measurement, BIPM, 2008; T. Prohaska et al., Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; Book of the galaxy, chapter “Atoms, isotopes and average mass”, paragraphs “The average atomic mass” and “The laws of combination”
c-xcl: (35.453-36.965903)/(34.968853-36.965903)
c-ucl: 0.003/(36.965903-34.968853)*100
c-xli: (6.94-7.016003)/(6.015123-7.016003)*100
c-uli: 0.03/(7.016003-6.015123)*100
---
## The problem {#problema}

Samples sometimes arrive at the laboratory of {{colonia}} for which the average atomic mass of an element is known, obtained from a traditional chemical analysis, while the abundances of its isotopes are still unknown. Ingrid Solheim wants to know when the abundances can be derived from the average alone, with what precision, and when instead the spectrometer is needed. The answer is obtained with a short proof, which also has a historical interest: the same type of reasoning explains one of the laws on which Dalton founded atomic theory.

## Two isotopes: the formula {#formula}

Let an element have two isotopes, with masses $m_1$ and $m_2$, with $m_1 < m_2$, and abundances $x_1$ and $x_2$, that is fractions of the number of atoms. The abundances satisfy two equations. The first expresses the fact that every atom belongs to one of the two isotopes:

$$x_1 + x_2 = 1 .$$

The second is the definition of the average mass:

$$\bar m = x_1 m_1 + x_2 m_2 .$$

Substituting $x_2 = 1 - x_1$ in the second one obtains $\bar m = x_1 m_1 + m_2 - x_1 m_2$, from which

$$x_1 = \frac{m_2 - \bar m}{m_2 - m_1}, \qquad x_2 = \frac{\bar m - m_1}{m_2 - m_1} .$$

The two fractions have a simple geometrical interpretation. On the number line the average $\bar m$ lies between $m_1$ and $m_2$, and divides the distance between them into two stretches. The abundance of each isotope is proportional to the stretch that separates the average from the other isotope. It is the lever rule: the average moves closer to the more abundant isotope, as the fulcrum of a balanced lever moves closer to the greater weight. For chlorine, with masses 34.96885 and 36.96590 and average 35.453, the abundance of chlorine-35 comes out at {{xcl|4}}.

## The sensitivity to uncertainty {#incertezza}

The average mass is known with an uncertainty $u_{\bar m}$. Since $x_1$ depends linearly on $\bar m$, with derivative

$$\frac{\partial x_1}{\partial \bar m} = -\frac{1}{m_2 - m_1} ,$$

the uncertainty on the abundance is $u_{x} = u_{\bar m}/(m_2 - m_1)$. The denominator is the distance between the masses of the two isotopes, which for light elements is one or two units. For chlorine, with an uncertainty of three thousandths on the average, the abundance is determined to within about {{ucl|2}}%.

The result changes for an element whose average mass varies a great deal in nature. Lithium has two isotopes, lithium-6 and lithium-7, which differ by about one unit. Samples on Earth have average masses between about 6.94 and 6.997, depending on their history, because lithium-6 is separated industrially for its nuclear applications and some commercial reagents are depleted in it. With an average of 6.94 the abundance of lithium-6 would come out at about {{xli|1}}%; with an uncertainty of three hundredths on the average, the uncertainty on the abundance rises to about {{uli|0}}%. In cases like this the average mass is too coarse an indicator, and the abundances have to be measured directly.

## Three isotopes: one equation short {#tre}

For an element with three isotopes there are three unknowns, $x_1$, $x_2$ and $x_3$, and the equations are still two: the sum equal to one and the definition of the average. The system is undetermined: infinitely many combinations of abundances give the same average mass. For magnesium, with isotopes of mass close to 24, 25 and 26 and average 24.305, a mixture with 79% of magnesium-24, 10% of magnesium-25 and 11% of magnesium-26 has the same average, to within a thousandth, as a mixture with 84.0% of magnesium-24 and 16.0% of magnesium-26 without magnesium-25.

The proof makes it clear why the discovery of isotopes required the mass spectrometer. Chemical analyses give a single piece of information per element, the average mass; to know the abundances of more than two isotopes one needs measurements that separate atoms according to their mass. The average mass is enough for chemists, who weigh billions of billions of atoms at a time; the abundances are needed by geologists, by physicists and by anyone who uses isotopes as tracers.

::: figura libro-spettro-mg
{"w":560,"h":285,"items":[{"t":"axes","o":[90,250],"x":[470,"mass (u)"],"y":[225,"abundance (%)"],"sx":90,"sy":2,"xt":[[0.5,"23"],[1.5,"24"],[2.5,"25"],[3.5,"26"]],"yt":[[20,"20"],[40,"40"],[60,"60"],[80,"80"]]},{"t":"rect","p":[216.7,92,14,158],"c":"force2","r":1},{"t":"text","p":[211.7,114],"s":"²⁴Mg 78.99%","c":"ax","size":12,"a":"end"},{"t":"rect","p":[306.7,230,14,20],"c":"force2","r":1},{"t":"text","p":[313.7,222],"s":"²⁵Mg 10.00%","c":"ax","size":12},{"t":"rect","p":[396.4,228,14,22],"c":"force2","r":1},{"t":"text","p":[403.4,220],"s":"²⁶Mg 11.01%","c":"ax","size":12},{"t":"line","p":[252.4,40,252.4,250],"c":"force","w":1.6,"dash":true},{"t":"text","p":[258.4,52],"s":"average 24.305","c":"force","size":12,"a":"start"}]}
---
The mass spectrum of natural magnesium. Three isotopes, with masses close to $24$, $25$ and $26\un{u}$, and abundances of $78.99$, $10.00$ and $11.01\%$; the average mass, $24.305\un{u}$, is close to that of the most abundant isotope.
:::

## The lever at work: isotope dilution {#diluizione}

The lever rule has a practical application that the laboratory of {{colonia}} uses for its most accurate analyses, isotope dilution. One wants to know how much copper a sample contains. A known quantity of copper artificially enriched in copper-65, the spike, is added to it, the two are mixed well and the abundance of copper-65 in the mixture is measured with the spectrometer. The sample has abundance $a$, the spike $b$, the mixture $c$, which lies between the two. The moles of copper of the sample, $n_x$, and those of the spike, $n_s$, are in the ratio given by the lever:

$$\frac{n_x}{n_s} = \frac{b - c}{c - a} .$$

The method has a decisive advantage. Once sample and spike have been mixed, any later losses during the preparation, a drop left in a vessel or part of the copper that escaped ionisation, leave the result unchanged, because they affect in the same way the atoms of the sample and those of the spike and leave the abundance of the mixture unchanged. This is why isotope dilution is regarded as one of the reference methods for measuring amounts of substance.

## The law of multiple proportions {#multiple}

The same type of reasoning, with masses and ratios, makes it possible to prove the law of multiple proportions starting from the atomic hypothesis. Consider two elements A and B, with average atomic masses $M_A$ and $M_B$, which form two compounds of formula $\mathrm{A}_{a_1}\mathrm{B}_{b_1}$ and $\mathrm{A}_{a_2}\mathrm{B}_{b_2}$, with $a_i$ and $b_i$ small whole numbers. In a molecule of the first compound the mass of B per unit mass of A is

$$r_1 = \frac{b_1 M_B}{a_1 M_A} ,$$

and in the second $r_2 = b_2 M_B/(a_2 M_A)$. The ratio between the two is

$$\frac{r_1}{r_2} = \frac{b_1\, a_2}{a_1\, b_2} .$$

The atomic masses cancel, and there remains a ratio between products of small whole numbers. This is exactly the statement of the law: the masses of B that combine with a fixed mass of A are in ratios of small whole numbers. The proof also shows the limit of the law as a tool for finding formulas. The atomic masses cancel, and with them all information on the absolute masses of the atoms: the law says that the ratios are whole numbers and is silent on which formulas produce them. To decide between $\mathrm{NO}$ and $\mathrm{N_2O_2}$ it took, half a century after Dalton, Avogadro’s hypothesis on the volumes of gases, relaunched by Stanislao Cannizzaro at the Karlsruhe congress of 1860.

## Check questions {#controllo}

::: esercizio Copper [medio]
Copper has two isotopes, of mass 62.9296 and 64.9278, and average mass 63.546. Work out the abundances.
>>> soluzione
$x_{65} = (63.546 - 62.9296)/(64.9278 - 62.9296) \approx 0.3085$ and $x_{63} \approx 0.6915$: about 69% of copper-63 and 31% of copper-65. Check: the average is closer to 63, the more abundant isotope.
:::

::: esercizio An undetermined system [avanzato]
Explain why, for an element with three isotopes, knowing the average mass and a single abundance is enough to determine the other two.
>>> soluzione
With one abundance known two unknowns and two equations are left, the sum equal to one and the definition of the average. The system becomes determined, provided the masses of the two unknown isotopes are different, so that the denominator of the lever rule is different from zero.
:::
