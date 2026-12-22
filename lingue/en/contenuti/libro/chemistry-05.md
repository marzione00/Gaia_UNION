---
unit: chemistry-05
titolo: Periodicity and effective charge
sottotitolo: From orbitals to the periodic table of the elements
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §8-9–8-11, 9-1–9-6, 10-3
---

## Before you start {#apertura}

In the station archive there is a copy of the table that Dmitri Mendeleev published in 1869. Next to silicon, in the column that today we call group 14, there is an empty box with a question mark. Two years later Mendeleev described in detail the element that should have occupied it, and called it eka-silicon: an atomic mass close to $72$, a density of about $5.5\un{g/cm^3}$, an oxide of formula $\mathrm{EsO_2}$ and a liquid chloride that would boil below $100\,^\circ\mathrm{C}$. In 1886 Clemens Winkler isolated a new element, germanium, from a Saxon mineral, and its properties turned out to coincide almost exactly with those announced fifteen years earlier.

A prediction of this kind has the value of a crucial experiment. Mendeleev knew nothing of electrons, nuclei or orbitals; he had only noticed that the properties of the elements, ordered by increasing mass, repeat at regular intervals. The reason for that regularity remained obscure for almost half a century, until the quantum mechanics of the previous chapter showed how electrons are distributed in atoms. This chapter follows that road in reverse: it starts from the orbitals of hydrogen, adapts them to atoms with many electrons through the concept of effective nuclear charge, and derives from them the structure of the table and the periodic trends in atomic size, ionisation energies, electron affinities and electronegativities.

::: obiettivi
- follow the birth of the periodic table and the role of the atomic number measured by Moseley;
- explain why in atoms with many electrons the energy of an orbital depends on $n$ and on $l$;
- define screening, penetration and effective nuclear charge, and estimate $Z_\mathrm{eff}$ with Slater’s rules;
- write the ground-state electron configuration of atoms and ions with the Aufbau principle, the Pauli principle and Hund’s rule;
- link the electron configuration to the position in the table and to the magnetic properties;
- describe and explain the trends in atomic and ionic radius, ionisation energy, electron affinity and electronegativity.
:::

The chapter assumes the orbitals and quantum numbers of the chapter [Atomic levels and spectra](unit:chemistry-04). The quantities introduced here, in particular ionisation energy, electron affinity and electronegativity, will be used at once in the chapter [Ionic bonding and electrostatic interactions](unit:chemistry-06) to understand why some atoms give up electrons and others acquire them.

## From regularity to the table {#storia-tavola}

At the beginning of the nineteenth century a few dozen elements were known, and chemists were looking for an order in their properties. In 1829 Johann Wolfgang Döbereiner observed that some similar elements form triads, such as lithium, sodium and potassium, or chlorine, bromine and iodine, in which the atomic mass of the central element is close to the average of the other two. In 1865 John Newlands, ordering the elements by increasing mass, noticed that the properties seemed to repeat every eight positions, and spoke of a “law of octaves”; the musical analogy brought him more ridicule than agreement, partly because the rule failed for the heavy elements.

The turning point came with two chemists who worked independently. In 1869 Dmitri Mendeleev, a professor in Saint Petersburg, presented a table in which the elements were ordered by atomic mass and arranged so that those with similar chemical properties, such as valence and the formula of the oxides, fell in the same column. In 1870 Lothar Meyer published a graph of the atomic volume, the ratio between the molar mass and the density of the solid element, as a function of the atomic mass: the curve showed regular maxima at the alkali metals, a physical sign of the same periodicity.

Mendeleev went further in two directions. When the order of the masses contradicted the chemical analogies, he gave precedence to chemistry: he placed tellurium before iodine, although it is heavier, because iodine resembles bromine and tellurium selenium. And when no known element fitted a position, he left it empty and predicted its properties by interpolating those of its neighbours. The three most famous predictions concern eka-aluminium, eka-boron and eka-silicon.

| Property | eka-silicon, predicted in 1871 | germanium, isolated in 1886 |
|---|---|---|
| atomic mass | about $72$ | $72.630$ (current value) |
| density | $5.5\un{g/cm^3}$ | $5.47\un{g/cm^3}$ (Winkler), $5.323\un{g/cm^3}$ (current value) |
| oxide | $\mathrm{EsO_2}$, density $4.7\un{g/cm^3}$ | $\mathrm{GeO_2}$ |
| chloride | $\mathrm{EsCl_4}$, liquid boiling below $100\,^\circ\mathrm{C}$, density $1.9\un{g/cm^3}$ | $\mathrm{GeCl_4}$, boils at about $86\,^\circ\mathrm{C}$, density about $1.9\un{g/cm^3}$ |

Gallium, discovered in 1875 by Paul-Émile Lecoq de Boisbaudran, and scandium, isolated in 1879 by Lars Fredrik Nilson, completed the confirmation. For scandium Mendeleev had predicted an atomic mass of $44$; the current value is $44.956$.

::: storia A wrong density
When Lecoq de Boisbaudran announced the discovery of gallium, he reported a density of about $4.7\un{g/cm^3}$. Mendeleev wrote to him that the sample must be impure, because according to his prediction eka-aluminium should have had a density close to $6\un{g/cm^3}$. A new measurement on a purified sample gave a value close to the predicted one; gallium has a density of $5.91\un{g/cm^3}$. For the first time a theory of the classification of the elements was correcting a laboratory measurement, and the chemical community began to take the periodic table seriously.
:::

## The atomic number {#moseley}

Mendeleev’s table contained some anomalies that no one could explain. Argon, discovered in 1894, has atomic mass $39.95$ and comes before potassium, of mass $39.098$; cobalt, $58.933$, comes before nickel, $58.693$; tellurium, $127.60$, comes before iodine, $126.90$. In all three cases chemistry imposed an order opposite to that of the masses. There had to be a quantity more fundamental than mass that increased by one unit from one element to the next.

It was found in 1913 by Henry Moseley, a young physicist who worked in Manchester in Ernest Rutherford’s group. Moseley used each element as the anticathode in an X-ray tube and measured, by diffraction from a crystal, the wavelength of the most intense line of the characteristic spectrum, the $\mathrm{K}\alpha$ line. This line arises when an electron in the $n=2$ shell comes down to the $n=1$ shell, from which an electron has been expelled by the impact of the electrons in the beam. Moseley found that the square root of the frequency of the line grows linearly with the position of the element in the table.

The Bohr model of the previous chapter explains the result with a simple argument. An electron of the $L$ shell that comes down towards the $K$ shell, where a single electron has remained, sees the charge of the nucleus, $Ze$, reduced by about one unit by that residual electron. The energy of the photon is then that of a hydrogen-like atom of charge $Z-1$:

$$E_{\mathrm{K}\alpha}\simeq\frac34\,R_\infty hc\,(Z-1)^2=10.2\un{eV}\times(Z-1)^2,$$

where $R_\infty hc=13.606\un{eV}$ and the factor $\tfrac34=1-\tfrac14$ comes from the transition from $n=2$ to $n=1$. The relation predicts that $\sqrt{E}$ grows linearly with $Z$, with slope $\sqrt{10.2\un{eV}}\simeq3.19\un{eV^{1/2}}$.

::: figura moseley
{"w":640,"h":300,"items":[{"t":"axes","o":[70,262],"x":[560,"atomic number Z"],"y":[228,"√(E/eV)"],"sx":19,"sy":2.15,"xt":[[4,"20"],[9,"25"],[14,"30"],[19,"35"]],"yt":[[20,"60"],[40,"80"],[60,"100"],[80,"120"]]},{"t":"plot","o":[70,262],"sx":19,"sy":2.15,"pts":[[2,14.31],[28,97.36]],"c":"force2","w":2},{"t":"circle","p":[146,217.4,4.5],"c":"force"},{"t":"text","p":[138,207.4],"s":"Ca","c":"force","size":12,"a":"end"},{"t":"circle","p":[184,203.6,4.5],"c":"force"},{"t":"text","p":[176,193.6],"s":"Ti","c":"force","size":12,"a":"end"},{"t":"circle","p":[222,189.8,4.5],"c":"force"},{"t":"text","p":[214,179.8],"s":"Cr","c":"force","size":12,"a":"end"},{"t":"circle","p":[260,175.9,4.5],"c":"force"},{"t":"text","p":[252,165.9],"s":"Fe","c":"force","size":12,"a":"end"},{"t":"circle","p":[298,162.1,4.5],"c":"force"},{"t":"text","p":[290,152.1],"s":"Ni","c":"force","size":12,"a":"end"},{"t":"circle","p":[317,155.1,4.5],"c":"force"},{"t":"text","p":[327,173.1],"s":"Cu","c":"force","size":12,"a":"start"},{"t":"circle","p":[336,148.2,4.5],"c":"force"},{"t":"text","p":[328,138.2],"s":"Zn","c":"force","size":12,"a":"end"},{"t":"circle","p":[564,63.7,4.5],"c":"force"},{"t":"text","p":[556,53.7],"s":"Mo","c":"force","size":12,"a":"end"},{"t":"text","p":[350,70],"s":"line: √E = 3.19 (Z − 1)","c":"force2","size":12,"a":"start"},{"t":"text","p":[350,90],"s":"points: measured Kα₁ lines","c":"force","size":12,"a":"start"}]}
---
Moseley’s law with the modern values of the $\mathrm{K}\alpha_1$ lines, from calcium to molybdenum. The straight line is the prediction $\sqrt{E}=3.19\,(Z-1)$ with $E$ in electronvolts; the points follow the line with deviations that grow slowly with $Z$, up to about $2\%$ for molybdenum.
:::

With modern energies the prediction works surprisingly well. For copper, $Z=29$, the formula gives $8000\un{eV}$, against the $8048\un{eV}$ of the measured $\mathrm{K}\alpha_1$ line, a difference of $0.6\%$; for iron, $Z=26$, $6378\un{eV}$ against $6404\un{eV}$. The deviation grows for heavy elements, because the real screening differs slightly from one unit and the inner electrons of a heavy atom move at velocities for which non-relativistic Bohr mechanics begins to be imprecise.

Moseley’s result had three consequences. It showed that the ordinal number of the elements coincides with the charge of the nucleus expressed in units of $e$, the **atomic number** $Z$, and thus gave a physical meaning to the position in the table. It resolved the three inversions: argon has $Z=18$ and potassium $Z=19$, independently of the masses, which also depend on the number of neutrons and on the isotopic composition. And it revealed how many boxes were still missing. In the sequence from aluminium to gold Moseley found the atomic numbers $43$, $61$ and $75$ free; in 1914 he also examined a sample that the French chemist Georges Urbain believed to contain element $72$, and its X-ray spectrum showed only the lines of ytterbium and lutetium. Technetium, promethium, hafnium and rhenium, the four missing elements, were all discovered after his death, which came in 1915 at Gallipoli, at the age of twenty-seven.

::: esempio Recognising an element from its X-rays
In an X-ray fluorescence analysis a metal sample emits a $\mathrm{K}\alpha_1$ line of $5899\un{eV}$. Which element is it?

Inverting Moseley’s law,
$$Z-1\simeq\sqrt{\frac{E}{10.20\un{eV}}}=\sqrt{\frac{5899}{10.20}}\simeq24.0,\qquad Z\simeq25.$$
The element is manganese. Portable instruments for the analysis of alloys, used in metal recycling centres, apply the same principle with tables of measured lines in place of the approximate formula.
:::

## The modern periodic table {#tavola}

The modern table orders the elements by increasing atomic number. The horizontal rows are called **periods** and there are seven of them; the columns are called **groups** and, according to the numbering recommended by IUPAC, are numbered from $1$ to $18$. The **periodic law** states that the chemical and physical properties of the elements are periodic functions of the atomic number: elements of the same group have similar properties.

::: figura tavola
{"w":640,"h":351,"items":[{"t":"text","p":[50.5,36],"s":"1","c":"muted","size":10},{"t":"text","p":[83.5,36],"s":"2","c":"muted","size":10},{"t":"text","p":[116.5,36],"s":"3","c":"muted","size":10},{"t":"text","p":[149.5,36],"s":"4","c":"muted","size":10},{"t":"text","p":[182.5,36],"s":"5","c":"muted","size":10},{"t":"text","p":[215.5,36],"s":"6","c":"muted","size":10},{"t":"text","p":[248.5,36],"s":"7","c":"muted","size":10},{"t":"text","p":[281.5,36],"s":"8","c":"muted","size":10},{"t":"text","p":[314.5,36],"s":"9","c":"muted","size":10},{"t":"text","p":[347.5,36],"s":"10","c":"muted","size":10},{"t":"text","p":[380.5,36],"s":"11","c":"muted","size":10},{"t":"text","p":[413.5,36],"s":"12","c":"muted","size":10},{"t":"text","p":[446.5,36],"s":"13","c":"muted","size":10},{"t":"text","p":[479.5,36],"s":"14","c":"muted","size":10},{"t":"text","p":[512.5,36],"s":"15","c":"muted","size":10},{"t":"text","p":[545.5,36],"s":"16","c":"muted","size":10},{"t":"text","p":[578.5,36],"s":"17","c":"muted","size":10},{"t":"text","p":[611.5,36],"s":"18","c":"muted","size":10},{"t":"text","p":[22,62.5],"s":"1","c":"muted","size":10},{"t":"text","p":[22,91.5],"s":"2","c":"muted","size":10},{"t":"text","p":[22,120.5],"s":"3","c":"muted","size":10},{"t":"text","p":[22,149.5],"s":"4","c":"muted","size":10},{"t":"text","p":[22,178.5],"s":"5","c":"muted","size":10},{"t":"text","p":[22,207.5],"s":"6","c":"muted","size":10},{"t":"text","p":[22,236.5],"s":"7","c":"muted","size":10},{"t":"poly","pts":[[35,45],[66,45],[66,72],[35,72]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[50.5,62.5],"s":"H","c":"ax","size":11},{"t":"poly","pts":[[596,45],[627,45],[627,72],[596,72]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[611.5,62.5],"s":"He","c":"ax","size":11},{"t":"poly","pts":[[35,74],[66,74],[66,101],[35,101]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[50.5,91.5],"s":"Li","c":"ax","size":11},{"t":"poly","pts":[[68,74],[99,74],[99,101],[68,101]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[83.5,91.5],"s":"Be","c":"ax","size":11},{"t":"poly","pts":[[431,74],[462,74],[462,101],[431,101]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[446.5,91.5],"s":"B","c":"ax","size":11},{"t":"poly","pts":[[464,74],[495,74],[495,101],[464,101]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[479.5,91.5],"s":"C","c":"ax","size":11},{"t":"poly","pts":[[497,74],[528,74],[528,101],[497,101]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[512.5,91.5],"s":"N","c":"ax","size":11},{"t":"poly","pts":[[530,74],[561,74],[561,101],[530,101]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[545.5,91.5],"s":"O","c":"ax","size":11},{"t":"poly","pts":[[563,74],[594,74],[594,101],[563,101]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[578.5,91.5],"s":"F","c":"ax","size":11},{"t":"poly","pts":[[596,74],[627,74],[627,101],[596,101]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[611.5,91.5],"s":"Ne","c":"ax","size":11},{"t":"poly","pts":[[35,103],[66,103],[66,130],[35,130]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[50.5,120.5],"s":"Na","c":"ax","size":11},{"t":"poly","pts":[[68,103],[99,103],[99,130],[68,130]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[83.5,120.5],"s":"Mg","c":"ax","size":11},{"t":"poly","pts":[[431,103],[462,103],[462,130],[431,130]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[446.5,120.5],"s":"Al","c":"ax","size":11},{"t":"poly","pts":[[464,103],[495,103],[495,130],[464,130]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[479.5,120.5],"s":"Si","c":"ax","size":11},{"t":"poly","pts":[[497,103],[528,103],[528,130],[497,130]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[512.5,120.5],"s":"P","c":"ax","size":11},{"t":"poly","pts":[[530,103],[561,103],[561,130],[530,130]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[545.5,120.5],"s":"S","c":"ax","size":11},{"t":"poly","pts":[[563,103],[594,103],[594,130],[563,130]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[578.5,120.5],"s":"Cl","c":"ax","size":11},{"t":"poly","pts":[[596,103],[627,103],[627,130],[596,130]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[611.5,120.5],"s":"Ar","c":"ax","size":11},{"t":"poly","pts":[[35,132],[66,132],[66,159],[35,159]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[50.5,149.5],"s":"K","c":"ax","size":11},{"t":"poly","pts":[[68,132],[99,132],[99,159],[68,159]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[83.5,149.5],"s":"Ca","c":"ax","size":11},{"t":"poly","pts":[[101,132],[132,132],[132,159],[101,159]],"close":true,"c":"force","w":1.2},{"t":"text","p":[116.5,149.5],"s":"Sc","c":"ax","size":11},{"t":"poly","pts":[[134,132],[165,132],[165,159],[134,159]],"close":true,"c":"force","w":1.2},{"t":"text","p":[149.5,149.5],"s":"Ti","c":"ax","size":11},{"t":"poly","pts":[[167,132],[198,132],[198,159],[167,159]],"close":true,"c":"force","w":1.2},{"t":"text","p":[182.5,149.5],"s":"V","c":"ax","size":11},{"t":"poly","pts":[[200,132],[231,132],[231,159],[200,159]],"close":true,"c":"force","w":1.2},{"t":"text","p":[215.5,149.5],"s":"Cr","c":"ax","size":11},{"t":"poly","pts":[[233,132],[264,132],[264,159],[233,159]],"close":true,"c":"force","w":1.2},{"t":"text","p":[248.5,149.5],"s":"Mn","c":"ax","size":11},{"t":"poly","pts":[[266,132],[297,132],[297,159],[266,159]],"close":true,"c":"force","w":1.2},{"t":"text","p":[281.5,149.5],"s":"Fe","c":"ax","size":11},{"t":"poly","pts":[[299,132],[330,132],[330,159],[299,159]],"close":true,"c":"force","w":1.2},{"t":"text","p":[314.5,149.5],"s":"Co","c":"ax","size":11},{"t":"poly","pts":[[332,132],[363,132],[363,159],[332,159]],"close":true,"c":"force","w":1.2},{"t":"text","p":[347.5,149.5],"s":"Ni","c":"ax","size":11},{"t":"poly","pts":[[365,132],[396,132],[396,159],[365,159]],"close":true,"c":"force","w":1.2},{"t":"text","p":[380.5,149.5],"s":"Cu","c":"ax","size":11},{"t":"poly","pts":[[398,132],[429,132],[429,159],[398,159]],"close":true,"c":"force","w":1.2},{"t":"text","p":[413.5,149.5],"s":"Zn","c":"ax","size":11},{"t":"poly","pts":[[431,132],[462,132],[462,159],[431,159]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[446.5,149.5],"s":"Ga","c":"ax","size":11},{"t":"poly","pts":[[464,132],[495,132],[495,159],[464,159]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[479.5,149.5],"s":"Ge","c":"ax","size":11},{"t":"poly","pts":[[497,132],[528,132],[528,159],[497,159]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[512.5,149.5],"s":"As","c":"ax","size":11},{"t":"poly","pts":[[530,132],[561,132],[561,159],[530,159]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[545.5,149.5],"s":"Se","c":"ax","size":11},{"t":"poly","pts":[[563,132],[594,132],[594,159],[563,159]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[578.5,149.5],"s":"Br","c":"ax","size":11},{"t":"poly","pts":[[596,132],[627,132],[627,159],[596,159]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[611.5,149.5],"s":"Kr","c":"ax","size":11},{"t":"poly","pts":[[35,161],[66,161],[66,188],[35,188]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[50.5,178.5],"s":"Rb","c":"ax","size":11},{"t":"poly","pts":[[68,161],[99,161],[99,188],[68,188]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[83.5,178.5],"s":"Sr","c":"ax","size":11},{"t":"poly","pts":[[101,161],[132,161],[132,188],[101,188]],"close":true,"c":"force","w":1.2},{"t":"text","p":[116.5,178.5],"s":"Y","c":"ax","size":11},{"t":"poly","pts":[[134,161],[165,161],[165,188],[134,188]],"close":true,"c":"force","w":1.2},{"t":"text","p":[149.5,178.5],"s":"Zr","c":"ax","size":11},{"t":"poly","pts":[[167,161],[198,161],[198,188],[167,188]],"close":true,"c":"force","w":1.2},{"t":"text","p":[182.5,178.5],"s":"Nb","c":"ax","size":11},{"t":"poly","pts":[[200,161],[231,161],[231,188],[200,188]],"close":true,"c":"force","w":1.2},{"t":"text","p":[215.5,178.5],"s":"Mo","c":"ax","size":11},{"t":"poly","pts":[[233,161],[264,161],[264,188],[233,188]],"close":true,"c":"force","w":1.2},{"t":"text","p":[248.5,178.5],"s":"Tc","c":"ax","size":11},{"t":"poly","pts":[[266,161],[297,161],[297,188],[266,188]],"close":true,"c":"force","w":1.2},{"t":"text","p":[281.5,178.5],"s":"Ru","c":"ax","size":11},{"t":"poly","pts":[[299,161],[330,161],[330,188],[299,188]],"close":true,"c":"force","w":1.2},{"t":"text","p":[314.5,178.5],"s":"Rh","c":"ax","size":11},{"t":"poly","pts":[[332,161],[363,161],[363,188],[332,188]],"close":true,"c":"force","w":1.2},{"t":"text","p":[347.5,178.5],"s":"Pd","c":"ax","size":11},{"t":"poly","pts":[[365,161],[396,161],[396,188],[365,188]],"close":true,"c":"force","w":1.2},{"t":"text","p":[380.5,178.5],"s":"Ag","c":"ax","size":11},{"t":"poly","pts":[[398,161],[429,161],[429,188],[398,188]],"close":true,"c":"force","w":1.2},{"t":"text","p":[413.5,178.5],"s":"Cd","c":"ax","size":11},{"t":"poly","pts":[[431,161],[462,161],[462,188],[431,188]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[446.5,178.5],"s":"In","c":"ax","size":11},{"t":"poly","pts":[[464,161],[495,161],[495,188],[464,188]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[479.5,178.5],"s":"Sn","c":"ax","size":11},{"t":"poly","pts":[[497,161],[528,161],[528,188],[497,188]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[512.5,178.5],"s":"Sb","c":"ax","size":11},{"t":"poly","pts":[[530,161],[561,161],[561,188],[530,188]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[545.5,178.5],"s":"Te","c":"ax","size":11},{"t":"poly","pts":[[563,161],[594,161],[594,188],[563,188]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[578.5,178.5],"s":"I","c":"ax","size":11},{"t":"poly","pts":[[596,161],[627,161],[627,188],[596,188]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[611.5,178.5],"s":"Xe","c":"ax","size":11},{"t":"poly","pts":[[35,190],[66,190],[66,217],[35,217]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[50.5,207.5],"s":"Cs","c":"ax","size":11},{"t":"poly","pts":[[68,190],[99,190],[99,217],[68,217]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[83.5,207.5],"s":"Ba","c":"ax","size":11},{"t":"poly","pts":[[101,260],[132,260],[132,287],[101,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[116.5,277.5],"s":"La","c":"ax","size":11},{"t":"poly","pts":[[134,260],[165,260],[165,287],[134,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[149.5,277.5],"s":"Ce","c":"ax","size":11},{"t":"poly","pts":[[167,260],[198,260],[198,287],[167,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[182.5,277.5],"s":"Pr","c":"ax","size":11},{"t":"poly","pts":[[200,260],[231,260],[231,287],[200,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[215.5,277.5],"s":"Nd","c":"ax","size":11},{"t":"poly","pts":[[233,260],[264,260],[264,287],[233,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[248.5,277.5],"s":"Pm","c":"ax","size":11},{"t":"poly","pts":[[266,260],[297,260],[297,287],[266,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[281.5,277.5],"s":"Sm","c":"ax","size":11},{"t":"poly","pts":[[299,260],[330,260],[330,287],[299,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[314.5,277.5],"s":"Eu","c":"ax","size":11},{"t":"poly","pts":[[332,260],[363,260],[363,287],[332,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[347.5,277.5],"s":"Gd","c":"ax","size":11},{"t":"poly","pts":[[365,260],[396,260],[396,287],[365,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[380.5,277.5],"s":"Tb","c":"ax","size":11},{"t":"poly","pts":[[398,260],[429,260],[429,287],[398,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[413.5,277.5],"s":"Dy","c":"ax","size":11},{"t":"poly","pts":[[431,260],[462,260],[462,287],[431,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[446.5,277.5],"s":"Ho","c":"ax","size":11},{"t":"poly","pts":[[464,260],[495,260],[495,287],[464,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[479.5,277.5],"s":"Er","c":"ax","size":11},{"t":"poly","pts":[[497,260],[528,260],[528,287],[497,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[512.5,277.5],"s":"Tm","c":"ax","size":11},{"t":"poly","pts":[[530,260],[561,260],[561,287],[530,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[545.5,277.5],"s":"Yb","c":"ax","size":11},{"t":"poly","pts":[[563,260],[594,260],[594,287],[563,287]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[578.5,277.5],"s":"Lu","c":"ax","size":11},{"t":"poly","pts":[[134,190],[165,190],[165,217],[134,217]],"close":true,"c":"force","w":1.2},{"t":"text","p":[149.5,207.5],"s":"Hf","c":"ax","size":11},{"t":"poly","pts":[[167,190],[198,190],[198,217],[167,217]],"close":true,"c":"force","w":1.2},{"t":"text","p":[182.5,207.5],"s":"Ta","c":"ax","size":11},{"t":"poly","pts":[[200,190],[231,190],[231,217],[200,217]],"close":true,"c":"force","w":1.2},{"t":"text","p":[215.5,207.5],"s":"W","c":"ax","size":11},{"t":"poly","pts":[[233,190],[264,190],[264,217],[233,217]],"close":true,"c":"force","w":1.2},{"t":"text","p":[248.5,207.5],"s":"Re","c":"ax","size":11},{"t":"poly","pts":[[266,190],[297,190],[297,217],[266,217]],"close":true,"c":"force","w":1.2},{"t":"text","p":[281.5,207.5],"s":"Os","c":"ax","size":11},{"t":"poly","pts":[[299,190],[330,190],[330,217],[299,217]],"close":true,"c":"force","w":1.2},{"t":"text","p":[314.5,207.5],"s":"Ir","c":"ax","size":11},{"t":"poly","pts":[[332,190],[363,190],[363,217],[332,217]],"close":true,"c":"force","w":1.2},{"t":"text","p":[347.5,207.5],"s":"Pt","c":"ax","size":11},{"t":"poly","pts":[[365,190],[396,190],[396,217],[365,217]],"close":true,"c":"force","w":1.2},{"t":"text","p":[380.5,207.5],"s":"Au","c":"ax","size":11},{"t":"poly","pts":[[398,190],[429,190],[429,217],[398,217]],"close":true,"c":"force","w":1.2},{"t":"text","p":[413.5,207.5],"s":"Hg","c":"ax","size":11},{"t":"poly","pts":[[431,190],[462,190],[462,217],[431,217]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[446.5,207.5],"s":"Tl","c":"ax","size":11},{"t":"poly","pts":[[464,190],[495,190],[495,217],[464,217]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[479.5,207.5],"s":"Pb","c":"ax","size":11},{"t":"poly","pts":[[497,190],[528,190],[528,217],[497,217]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[512.5,207.5],"s":"Bi","c":"ax","size":11},{"t":"poly","pts":[[530,190],[561,190],[561,217],[530,217]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[545.5,207.5],"s":"Po","c":"ax","size":11},{"t":"poly","pts":[[563,190],[594,190],[594,217],[563,217]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[578.5,207.5],"s":"At","c":"ax","size":11},{"t":"poly","pts":[[596,190],[627,190],[627,217],[596,217]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[611.5,207.5],"s":"Rn","c":"ax","size":11},{"t":"poly","pts":[[35,219],[66,219],[66,246],[35,246]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[50.5,236.5],"s":"Fr","c":"ax","size":11},{"t":"poly","pts":[[68,219],[99,219],[99,246],[68,246]],"close":true,"c":"force2","w":1.2},{"t":"text","p":[83.5,236.5],"s":"Ra","c":"ax","size":11},{"t":"poly","pts":[[101,289],[132,289],[132,316],[101,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[116.5,306.5],"s":"Ac","c":"ax","size":11},{"t":"poly","pts":[[134,289],[165,289],[165,316],[134,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[149.5,306.5],"s":"Th","c":"ax","size":11},{"t":"poly","pts":[[167,289],[198,289],[198,316],[167,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[182.5,306.5],"s":"Pa","c":"ax","size":11},{"t":"poly","pts":[[200,289],[231,289],[231,316],[200,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[215.5,306.5],"s":"U","c":"ax","size":11},{"t":"poly","pts":[[233,289],[264,289],[264,316],[233,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[248.5,306.5],"s":"Np","c":"ax","size":11},{"t":"poly","pts":[[266,289],[297,289],[297,316],[266,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[281.5,306.5],"s":"Pu","c":"ax","size":11},{"t":"poly","pts":[[299,289],[330,289],[330,316],[299,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[314.5,306.5],"s":"Am","c":"ax","size":11},{"t":"poly","pts":[[332,289],[363,289],[363,316],[332,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[347.5,306.5],"s":"Cm","c":"ax","size":11},{"t":"poly","pts":[[365,289],[396,289],[396,316],[365,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[380.5,306.5],"s":"Bk","c":"ax","size":11},{"t":"poly","pts":[[398,289],[429,289],[429,316],[398,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[413.5,306.5],"s":"Cf","c":"ax","size":11},{"t":"poly","pts":[[431,289],[462,289],[462,316],[431,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[446.5,306.5],"s":"Es","c":"ax","size":11},{"t":"poly","pts":[[464,289],[495,289],[495,316],[464,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[479.5,306.5],"s":"Fm","c":"ax","size":11},{"t":"poly","pts":[[497,289],[528,289],[528,316],[497,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[512.5,306.5],"s":"Md","c":"ax","size":11},{"t":"poly","pts":[[530,289],[561,289],[561,316],[530,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[545.5,306.5],"s":"No","c":"ax","size":11},{"t":"poly","pts":[[563,289],[594,289],[594,316],[563,316]],"close":true,"c":"accent","w":1.2},{"t":"text","p":[578.5,306.5],"s":"Lr","c":"ax","size":11},{"t":"poly","pts":[[134,219],[165,219],[165,246],[134,246]],"close":true,"c":"force","w":1.2},{"t":"text","p":[149.5,236.5],"s":"Rf","c":"ax","size":11},{"t":"poly","pts":[[167,219],[198,219],[198,246],[167,246]],"close":true,"c":"force","w":1.2},{"t":"text","p":[182.5,236.5],"s":"Db","c":"ax","size":11},{"t":"poly","pts":[[200,219],[231,219],[231,246],[200,246]],"close":true,"c":"force","w":1.2},{"t":"text","p":[215.5,236.5],"s":"Sg","c":"ax","size":11},{"t":"poly","pts":[[233,219],[264,219],[264,246],[233,246]],"close":true,"c":"force","w":1.2},{"t":"text","p":[248.5,236.5],"s":"Bh","c":"ax","size":11},{"t":"poly","pts":[[266,219],[297,219],[297,246],[266,246]],"close":true,"c":"force","w":1.2},{"t":"text","p":[281.5,236.5],"s":"Hs","c":"ax","size":11},{"t":"poly","pts":[[299,219],[330,219],[330,246],[299,246]],"close":true,"c":"force","w":1.2},{"t":"text","p":[314.5,236.5],"s":"Mt","c":"ax","size":11},{"t":"poly","pts":[[332,219],[363,219],[363,246],[332,246]],"close":true,"c":"force","w":1.2},{"t":"text","p":[347.5,236.5],"s":"Ds","c":"ax","size":11},{"t":"poly","pts":[[365,219],[396,219],[396,246],[365,246]],"close":true,"c":"force","w":1.2},{"t":"text","p":[380.5,236.5],"s":"Rg","c":"ax","size":11},{"t":"poly","pts":[[398,219],[429,219],[429,246],[398,246]],"close":true,"c":"force","w":1.2},{"t":"text","p":[413.5,236.5],"s":"Cn","c":"ax","size":11},{"t":"poly","pts":[[431,219],[462,219],[462,246],[431,246]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[446.5,236.5],"s":"Nh","c":"ax","size":11},{"t":"poly","pts":[[464,219],[495,219],[495,246],[464,246]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[479.5,236.5],"s":"Fl","c":"ax","size":11},{"t":"poly","pts":[[497,219],[528,219],[528,246],[497,246]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[512.5,236.5],"s":"Mc","c":"ax","size":11},{"t":"poly","pts":[[530,219],[561,219],[561,246],[530,246]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[545.5,236.5],"s":"Lv","c":"ax","size":11},{"t":"poly","pts":[[563,219],[594,219],[594,246],[563,246]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[578.5,236.5],"s":"Ts","c":"ax","size":11},{"t":"poly","pts":[[596,219],[627,219],[627,246],[596,246]],"close":true,"c":"force3","w":1.2},{"t":"text","p":[611.5,236.5],"s":"Og","c":"ax","size":11},{"t":"poly","pts":[[101,190],[132,190],[132,217],[101,217]],"close":true,"c":"accent","w":1.2,"dash":true},{"t":"text","p":[116.5,206.5],"s":"57–71","c":"muted","size":8},{"t":"poly","pts":[[101,219],[132,219],[132,246],[101,246]],"close":true,"c":"accent","w":1.2,"dash":true},{"t":"text","p":[116.5,235.5],"s":"89–103","c":"muted","size":8},{"t":"poly","pts":[[74,325],[90,325],[90,337],[74,337]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[96,336],"s":"s block","c":"ax","size":12,"a":"start"},{"t":"poly","pts":[[214,325],[230,325],[230,337],[214,337]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[236,336],"s":"p block","c":"ax","size":12,"a":"start"},{"t":"poly","pts":[[354,325],[370,325],[370,337],[354,337]],"close":true,"c":"force","w":1.6},{"t":"text","p":[376,336],"s":"d block","c":"ax","size":12,"a":"start"},{"t":"poly","pts":[[494,325],[510,325],[510,337],[494,337]],"close":true,"c":"accent","w":1.6},{"t":"text","p":[516,336],"s":"f block","c":"ax","size":12,"a":"start"}]}
---
The periodic table of the $118$ elements known today, divided into the four blocks $s$, $p$, $d$ and $f$. The two rows at the bottom, lanthanoids and actinoids, belong to periods $6$ and $7$ and are separated so as not to widen the table too much; for simplicity they are all coloured as the $f$ block.
:::

The periods have different lengths: $2$ elements in the first, $8$ in the second and third, $18$ in the fourth and fifth, $32$ in the sixth and seventh. This sequence, $2$, $8$, $8$, $18$, $18$, $32$, $32$, is the key to reading the whole table, and we shall explain it by counting the orbitals that are filled in each period.

Some groups have traditional names that are worth knowing: the **alkali metals** of group $1$ (from lithium to francium, hydrogen excluded), the **alkaline earth metals** of group $2$, the **chalcogens** of group $16$, the **halogens** of group $17$ and the **noble gases** of group $18$. Groups $1$, $2$ and from $13$ to $18$ form the **representative elements**, or main group elements; the groups from $3$ to $12$ are the **transition metals**; lanthanoids and actinoids are sometimes called inner transition elements.

Another division crosses the table diagonally. On the left and in the centre are the **metals**, shiny, good conductors of heat and electricity, malleable, inclined to form positive ions; at the top right the **non-metals**, often gaseous or brittle and poor conductors. Along the stepped line that runs from boron to astatine are the **semimetals**, or metalloids, such as silicon, germanium, arsenic and antimony, with intermediate properties; silicon and germanium are semiconductors, and modern electronics is founded on this property.

## Atoms with many electrons {#molti-elettroni}

For the hydrogen atom the Schrödinger equation is solved exactly, and the energy of an orbital depends only on $n$: the orbitals $3s$, $3p$ and $3d$ have the same energy, $-13.6\un{eV}/9\simeq-1.51\un{eV}$. With just two electrons the situation already changes radically. In helium each electron is attracted by the nucleus of charge $+2e$ and repelled by the other electron, and the repulsion term makes the equation impossible to solve in closed form.

Quantum chemistry tackles the problem with the **orbital approximation**: each electron is assumed to move in an average field, produced by the nucleus and by the average distribution of the other electrons, and to occupy an orbital similar to those of hydrogen. The wave functions keep the quantum numbers $n$, $l$, $m_l$ and $m_s$ and the angular shapes already met; what changes is the sizes and, above all, the energies. The price of the approximation is that the instantaneous repulsion between electrons is treated on average; modern calculations recover it with more refined methods, but to explain the periodic table the orbital approximation is more than sufficient.

::: approfondimento An estimate for helium
The variational method offers the simplest calculation. We try a wave function in which both electrons occupy a hydrogen-like $1s$ orbital with an adjustable charge $\zeta$ in place of $Z=2$. The mean energy calculated with this function, in hartrees ($1\un{E_h}=27.211\un{eV}$), is
$$E(\zeta)=\zeta^2-2Z\zeta+\tfrac58\,\zeta=\zeta^2-\tfrac{27}{8}\,\zeta.$$
The first term is the kinetic energy of the two electrons, the second their attraction towards the nucleus, the third the mean repulsion between them. The variational principle guarantees that every trial function gives an energy above the true one, so we should choose the $\zeta$ that makes $E$ smallest. Setting the derivative to zero we find $\zeta=27/16=1.6875$ and
$$E=-\zeta^2\,\mathrm{E_h}=-2.848\un{E_h}=-77.49\un{eV}.$$
The experimental value, the sum of the two ionisation energies of helium with the sign changed, is $-(24.587+54.418)\un{eV}=-79.01\un{eV}$: the estimate is wrong by less than $2\%$. Ignoring the repulsion altogether would instead give $-108.8\un{eV}$, an error of $38\%$. The optimal value $\zeta=1.69$ is a first measure of the effective charge: each electron sees the nucleus as if it had charge $1.69$ instead of $2$, because the other electron partly screens its attraction.
:::

## Screening and penetration {#schermo}

Consider the valence electron of sodium, the eleventh. Ten electrons occupy the orbitals $1s$, $2s$ and $2p$, concentrated close to the nucleus; the outer electron spends almost all its time further away. If it were always outside that inner cloud, it would see it, by Gauss’s theorem, as a charge of $-10e$ concentrated at the centre, and the nucleus of charge $+11e$ would appear to it as a net charge of $+1e$. This effect is called **screening**: the inner electrons reduce the attraction that the nucleus exerts on the outer ones.

Screening is never perfect, because the probability density of the outer electron also extends inside the core. When the electron is close to the nucleus it sees a charge much greater than $+1e$, and its mean energy falls. This phenomenon is called **penetration**, and its extent depends on the shape of the orbital. The radial distribution function of a $3s$ orbital has three maxima, and the innermost is extremely close to the nucleus; a $3p$ orbital has two of them, and a $3d$ only one, far from the centre.

::: figura penetrazione
{"w":640,"h":290,"items":[{"t":"axes","o":[60,250],"x":[560,"r / a₀"],"y":[225,"radial probability"],"sx":24,"sy":1900,"xt":[[5,"5"],[10,"10"],[15,"15"],[20,"20"]]},{"t":"rect","p":[60,40,28.8,210],"c":"muted","r":0},{"t":"text","p":[75,284],"s":"core","c":"muted","size":11},{"t":"plot","o":[60,250],"sx":24,"sy":1900,"pts":[[0,0],[0.1,0.00121],[0.2,0.00392],[0.3,0.0071],[0.4,0.01008],[0.5,0.01246],[0.6,0.01404],[0.7,0.01477],[0.8,0.0147],[0.9,0.01394],[1,0.01262],[1.1,0.01093],[1.2,0.00901],[1.3,0.00703],[1.4,0.00512],[1.5,0.00341],[1.6,0.00197],[1.7,0.0009],[1.8,0.00023],[1.9,0],[2,0.00021],[2.1,0.00087],[2.2,0.00193],[2.3,0.00339],[2.4,0.00518],[2.5,0.00726],[2.6,0.00957],[2.7,0.01207],[2.8,0.01468],[2.9,0.01736],[3,0.02005],[3.1,0.02269],[3.2,0.02524],[3.3,0.02766],[3.4,0.0299],[3.5,0.03193],[3.6,0.03372],[3.7,0.03526],[3.8,0.03652],[3.9,0.0375],[4,0.03818],[4.1,0.03857],[4.2,0.03868],[4.3,0.0385],[4.4,0.03805],[4.5,0.03734],[4.6,0.03639],[4.7,0.03523],[4.8,0.03386],[4.9,0.03232],[5,0.03063],[5.1,0.02881],[5.2,0.02689],[5.3,0.0249],[5.4,0.02285],[5.5,0.02078],[5.6,0.01871],[5.7,0.01666],[5.8,0.01465],[5.9,0.01271],[6,0.01085],[6.1,0.0091],[6.2,0.00746],[6.3,0.00596],[6.4,0.00461],[6.5,0.00341],[6.6,0.00238],[6.7,0.00153],[6.8,0.00086],[6.9,0.00038],[7,0.00009],[7.1,0],[7.2,0.0001],[7.3,0.0004],[7.4,0.00088],[7.5,0.00156],[7.6,0.00242],[7.7,0.00346],[7.8,0.00468],[7.9,0.00606],[8,0.0076],[8.1,0.00929],[8.2,0.01112],[8.3,0.01309],[8.4,0.01518],[8.5,0.01738],[8.6,0.01969],[8.7,0.02209],[8.8,0.02457],[8.9,0.02713],[9,0.02975],[9.1,0.03241],[9.2,0.03512],[9.3,0.03786],[9.4,0.04062],[9.5,0.0434],[9.6,0.04617],[9.7,0.04894],[9.8,0.0517],[9.9,0.05443],[10,0.05713],[10.1,0.05979],[10.2,0.06241],[10.3,0.06497],[10.4,0.06748],[10.5,0.06992],[10.6,0.07229],[10.7,0.07459],[10.8,0.07681],[10.9,0.07894],[11,0.08099],[11.1,0.08295],[11.2,0.08482],[11.3,0.08659],[11.4,0.08827],[11.5,0.08984],[11.6,0.09132],[11.7,0.0927],[11.8,0.09397],[11.9,0.09514],[12,0.09622],[12.1,0.09719],[12.2,0.09805],[12.3,0.09882],[12.4,0.09949],[12.5,0.10006],[12.6,0.10054],[12.7,0.10092],[12.8,0.10121],[12.9,0.1014],[13,0.10151],[13.1,0.10153],[13.2,0.10147],[13.3,0.10132],[13.4,0.1011],[13.5,0.10079],[13.6,0.10042],[13.7,0.09997],[13.8,0.09946],[13.9,0.09887],[14,0.09823],[14.1,0.09753],[14.2,0.09676],[14.3,0.09595],[14.4,0.09508],[14.5,0.09416],[14.6,0.0932],[14.7,0.0922],[14.8,0.09115],[14.9,0.09007],[15,0.08895],[15.1,0.0878],[15.2,0.08662],[15.3,0.08541],[15.4,0.08418],[15.5,0.08293],[15.6,0.08165],[15.7,0.08036],[15.8,0.07905],[15.9,0.07773],[16,0.0764],[16.1,0.07506],[16.2,0.07371],[16.3,0.07235],[16.4,0.07099],[16.5,0.06963],[16.6,0.06826],[16.7,0.0669],[16.8,0.06554],[16.9,0.06419],[17,0.06284],[17.1,0.06149],[17.2,0.06015],[17.3,0.05882],[17.4,0.0575],[17.5,0.0562],[17.6,0.0549],[17.7,0.05361],[17.8,0.05234],[17.9,0.05108],[18,0.04984],[18.1,0.04861],[18.2,0.0474],[18.3,0.04621],[18.4,0.04503],[18.5,0.04387],[18.6,0.04272],[18.7,0.0416],[18.8,0.04049],[18.9,0.0394],[19,0.03834],[19.1,0.03729],[19.2,0.03625],[19.3,0.03524],[19.4,0.03425],[19.5,0.03328],[19.6,0.03233],[19.7,0.03139],[19.8,0.03048],[19.9,0.02959],[20,0.02871],[20.1,0.02786],[20.2,0.02702],[20.3,0.02621],[20.4,0.02541],[20.5,0.02463],[20.6,0.02387],[20.7,0.02313],[20.8,0.0224],[20.9,0.0217],[21,0.02101],[21.1,0.02034],[21.2,0.01969],[21.3,0.01906],[21.4,0.01844],[21.5,0.01784],[21.6,0.01725],[21.7,0.01668],[21.8,0.01613],[21.9,0.01559],[22,0.01507],[22.1,0.01456],[22.2,0.01407],[22.3,0.01359],[22.4,0.01312],[22.5,0.01267]],"c":"force4","w":2.2},{"t":"plot","o":[60,250],"sx":24,"sy":1900,"pts":[[0,0],[0.1,0],[0.2,0.00002],[0.3,0.00009],[0.4,0.00025],[0.5,0.00055],[0.6,0.00103],[0.7,0.00172],[0.8,0.00264],[0.9,0.00381],[1,0.00522],[1.1,0.00686],[1.2,0.00873],[1.3,0.01078],[1.4,0.01299],[1.5,0.01533],[1.6,0.01775],[1.7,0.02021],[1.8,0.02267],[1.9,0.02509],[2,0.02743],[2.1,0.02965],[2.2,0.03172],[2.3,0.0336],[2.4,0.03528],[2.5,0.03673],[2.6,0.03794],[2.7,0.03888],[2.8,0.03956],[2.9,0.03996],[3,0.0401],[3.1,0.03997],[3.2,0.03957],[3.3,0.03893],[3.4,0.03806],[3.5,0.03697],[3.6,0.03567],[3.7,0.0342],[3.8,0.03257],[3.9,0.0308],[4,0.02892],[4.1,0.02695],[4.2,0.02492],[4.3,0.02285],[4.4,0.02075],[4.5,0.01867],[4.6,0.01661],[4.7,0.0146],[4.8,0.01266],[4.9,0.01081],[5,0.00906],[5.1,0.00743],[5.2,0.00594],[5.3,0.00459],[5.4,0.0034],[5.5,0.00238],[5.6,0.00153],[5.7,0.00086],[5.8,0.00039],[5.9,0.0001],[6,0],[6.1,0.0001],[6.2,0.00039],[6.3,0.00086],[6.4,0.00153],[6.5,0.00238],[6.6,0.00341],[6.7,0.00461],[6.8,0.00598],[6.9,0.0075],[7,0.00918],[7.1,0.01099],[7.2,0.01294],[7.3,0.01502],[7.4,0.01721],[7.5,0.0195],[7.6,0.02188],[7.7,0.02435],[7.8,0.02689],[7.9,0.02949],[8,0.03215],[8.1,0.03485],[8.2,0.03758],[8.3,0.04033],[8.4,0.0431],[8.5,0.04587],[8.6,0.04864],[8.7,0.05139],[8.8,0.05412],[8.9,0.05683],[9,0.05949],[9.1,0.06211],[9.2,0.06468],[9.3,0.06719],[9.4,0.06964],[9.5,0.07203],[9.6,0.07434],[9.7,0.07657],[9.8,0.07872],[9.9,0.08078],[10,0.08276],[10.1,0.08465],[10.2,0.08644],[10.3,0.08813],[10.4,0.08973],[10.5,0.09123],[10.6,0.09262],[10.7,0.09392],[10.8,0.09512],[10.9,0.09621],[11,0.0972],[11.1,0.0981],[11.2,0.09889],[11.3,0.09958],[11.4,0.10018],[11.5,0.10068],[11.6,0.10108],[11.7,0.10139],[11.8,0.10161],[11.9,0.10174],[12,0.10178],[12.1,0.10174],[12.2,0.10162],[12.3,0.10141],[12.4,0.10113],[12.5,0.10077],[12.6,0.10034],[12.7,0.09985],[12.8,0.09928],[12.9,0.09866],[13,0.09797],[13.1,0.09722],[13.2,0.09642],[13.3,0.09557],[13.4,0.09466],[13.5,0.09371],[13.6,0.09272],[13.7,0.09169],[13.8,0.09061],[13.9,0.08951],[14,0.08836],[14.1,0.08719],[14.2,0.08599],[14.3,0.08477],[14.4,0.08352],[14.5,0.08225],[14.6,0.08096],[14.7,0.07966],[14.8,0.07834],[14.9,0.07701],[15,0.07567],[15.1,0.07432],[15.2,0.07296],[15.3,0.0716],[15.4,0.07024],[15.5,0.06888],[15.6,0.06751],[15.7,0.06615],[15.8,0.06479],[15.9,0.06344],[16,0.06209],[16.1,0.06075],[16.2,0.05941],[16.3,0.05809],[16.4,0.05677],[16.5,0.05547],[16.6,0.05418],[16.7,0.0529],[16.8,0.05164],[16.9,0.05039],[17,0.04916],[17.1,0.04794],[17.2,0.04673],[17.3,0.04555],[17.4,0.04438],[17.5,0.04323],[17.6,0.0421],[17.7,0.04098],[17.8,0.03989],[17.9,0.03881],[18,0.03775],[18.1,0.03671],[18.2,0.03569],[18.3,0.03469],[18.4,0.03371],[18.5,0.03275],[18.6,0.03181],[18.7,0.03089],[18.8,0.02998],[18.9,0.0291],[19,0.02824],[19.1,0.02739],[19.2,0.02657],[19.3,0.02576],[19.4,0.02498],[19.5,0.02421],[19.6,0.02346],[19.7,0.02273],[19.8,0.02202],[19.9,0.02132],[20,0.02064],[20.1,0.01998],[20.2,0.01934],[20.3,0.01872],[20.4,0.01811],[20.5,0.01751],[20.6,0.01694],[20.7,0.01638],[20.8,0.01583],[20.9,0.0153],[21,0.01479],[21.1,0.01429],[21.2,0.0138],[21.3,0.01333],[21.4,0.01288],[21.5,0.01243],[21.6,0.012],[21.7,0.01158],[21.8,0.01118],[21.9,0.01079],[22,0.01041],[22.1,0.01004],[22.2,0.00968],[22.3,0.00933],[22.4,0.009],[22.5,0.00868]],"c":"force3","w":2.2},{"t":"plot","o":[60,250],"sx":24,"sy":1900,"pts":[[0,0],[0.1,0],[0.2,0],[0.3,0],[0.4,0],[0.5,0],[0.6,0],[0.7,0.00001],[0.8,0.00001],[0.9,0.00002],[1,0.00004],[1.1,0.00007],[1.2,0.00011],[1.3,0.00016],[1.4,0.00024],[1.5,0.00034],[1.6,0.00047],[1.7,0.00063],[1.8,0.00083],[1.9,0.00108],[2,0.00137],[2.1,0.00172],[2.2,0.00213],[2.3,0.0026],[2.4,0.00314],[2.5,0.00375],[2.6,0.00444],[2.7,0.00521],[2.8,0.00606],[2.9,0.00699],[3,0.00802],[3.1,0.00913],[3.2,0.01034],[3.3,0.01163],[3.4,0.01302],[3.5,0.01449],[3.6,0.01605],[3.7,0.0177],[3.8,0.01943],[3.9,0.02124],[4,0.02314],[4.1,0.0251],[4.2,0.02713],[4.3,0.02923],[4.4,0.03139],[4.5,0.03361],[4.6,0.03587],[4.7,0.03818],[4.8,0.04053],[4.9,0.04291],[5,0.04531],[5.1,0.04774],[5.2,0.05018],[5.3,0.05262],[5.4,0.05507],[5.5,0.05752],[5.6,0.05995],[5.7,0.06237],[5.8,0.06476],[5.9,0.06713],[6,0.06946],[6.1,0.07176],[6.2,0.07401],[6.3,0.07621],[6.4,0.07836],[6.5,0.08046],[6.6,0.08249],[6.7,0.08446],[6.8,0.08635],[6.9,0.08818],[7,0.08993],[7.1,0.0916],[7.2,0.0932],[7.3,0.09471],[7.4,0.09614],[7.5,0.09748],[7.6,0.09874],[7.7,0.09991],[7.8,0.10099],[7.9,0.10198],[8,0.10288],[8.1,0.10369],[8.2,0.10442],[8.3,0.10505],[8.4,0.1056],[8.5,0.10606],[8.6,0.10643],[8.7,0.10672],[8.8,0.10692],[8.9,0.10704],[9,0.10708],[9.1,0.10704],[9.2,0.10693],[9.3,0.10673],[9.4,0.10647],[9.5,0.10613],[9.6,0.10572],[9.7,0.10525],[9.8,0.10471],[9.9,0.10411],[10,0.10345],[10.1,0.10273],[10.2,0.10196],[10.3,0.10113],[10.4,0.10026],[10.5,0.09934],[10.6,0.09837],[10.7,0.09736],[10.8,0.09631],[10.9,0.09522],[11,0.09409],[11.1,0.09294],[11.2,0.09175],[11.3,0.09053],[11.4,0.08929],[11.5,0.08803],[11.6,0.08674],[11.7,0.08544],[11.8,0.08411],[11.9,0.08278],[12,0.08143],[12.1,0.08006],[12.2,0.07869],[12.3,0.07731],[12.4,0.07593],[12.5,0.07454],[12.6,0.07314],[12.7,0.07175],[12.8,0.07036],[12.9,0.06897],[13,0.06758],[13.1,0.06619],[13.2,0.06482],[13.3,0.06344],[13.4,0.06208],[13.5,0.06073],[13.6,0.05938],[13.7,0.05805],[13.8,0.05673],[13.9,0.05542],[14,0.05412],[14.1,0.05284],[14.2,0.05157],[14.3,0.05032],[14.4,0.04909],[14.5,0.04787],[14.6,0.04667],[14.7,0.04548],[14.8,0.04432],[14.9,0.04317],[15,0.04204],[15.1,0.04093],[15.2,0.03983],[15.3,0.03876],[15.4,0.0377],[15.5,0.03667],[15.6,0.03565],[15.7,0.03466],[15.8,0.03368],[15.9,0.03273],[16,0.03179],[16.1,0.03087],[16.2,0.02997],[16.3,0.0291],[16.4,0.02824],[16.5,0.0274],[16.6,0.02658],[16.7,0.02577],[16.8,0.02499],[16.9,0.02423],[17,0.02348],[17.1,0.02275],[17.2,0.02204],[17.3,0.02135],[17.4,0.02068],[17.5,0.02002],[17.6,0.01938],[17.7,0.01876],[17.8,0.01815],[17.9,0.01756],[18,0.01699],[18.1,0.01643],[18.2,0.01589],[18.3,0.01536],[18.4,0.01485],[18.5,0.01435],[18.6,0.01386],[18.7,0.01339],[18.8,0.01294],[18.9,0.01249],[19,0.01206],[19.1,0.01165],[19.2,0.01124],[19.3,0.01085],[19.4,0.01047],[19.5,0.0101],[19.6,0.00975],[19.7,0.0094],[19.8,0.00906],[19.9,0.00874],[20,0.00843],[20.1,0.00812],[20.2,0.00783],[20.3,0.00754],[20.4,0.00727],[20.5,0.007],[20.6,0.00674],[20.7,0.0065],[20.8,0.00625],[20.9,0.00602],[21,0.0058],[21.1,0.00558],[21.2,0.00537],[21.3,0.00517],[21.4,0.00497],[21.5,0.00478],[21.6,0.0046],[21.7,0.00443],[21.8,0.00426],[21.9,0.00409],[22,0.00393],[22.1,0.00378],[22.2,0.00364],[22.3,0.00349],[22.4,0.00336],[22.5,0.00323]],"c":"force2","w":2.2},{"t":"text","p":[391.2,51.1],"s":"3s","c":"force4","size":13,"a":"start"},{"t":"text","p":[362,50.6],"s":"3p","c":"force3","size":13,"a":"start"},{"t":"text","p":[290,40.5],"s":"3d","c":"force2","size":13,"a":"start"},{"t":"arrow","p":[150,170,82,214],"c":"force4","w":1.4,"head":7},{"t":"text","p":[154,166],"s":"inner lobe of the 3s","c":"force4","size":12,"a":"start"}]}
---
The radial distributions of the $3s$, $3p$ and $3d$ orbitals of hydrogen, with the radius measured in Bohr radii. The $3s$ orbital has a small lobe very close to the nucleus, the $3p$ an inner lobe further away, the $3d$ no inner lobe. In an atom with many electrons the region close to the nucleus is occupied by the core electrons, shown here schematically.
:::

The numbers make the difference evident. For hydrogen the probability of finding the electron within one Bohr radius of the nucleus is about $1\%$ for the $3s$ orbital, $0.13\%$ for the $3p$ and only $0.0006\%$ for the $3d$. These are small fractions, but in the inner region the attraction of the unscreened nucleus is dozens of times stronger, and that small presence is enough to change the energy appreciably.

The spectrum of sodium makes it possible to measure the effect. The yellow line of sodium, at about $589\un{nm}$, corresponds to the transition $3p\to3s$, and the other lines of the spectrum fix the energies of the levels $3d$ and $4s$. Subtracting each energy from the ionisation energy gives the binding energy of the electron in each orbital, which can be compared with the value for hydrogen at the same $n$.

| Sodium orbital | binding energy | hydrogen, same $n$ | $Z_\mathrm{eff}$ obtained |
|---|---|---|---|
| $3s$ | $5.139\un{eV}$ | $1.511\un{eV}$ | $1.84$ |
| $3p$ | $3.035\un{eV}$ | $1.511\un{eV}$ | $1.42$ |
| $3d$ | $1.522\un{eV}$ | $1.511\un{eV}$ | $1.00$ |

The last column gives the charge that, inserted into the hydrogen-like formula $E=-13.6\un{eV}\,Z_\mathrm{eff}^2/n^2$, reproduces the observed energy. The $3d$ electron behaves almost exactly as if the core screened ten of the eleven nuclear charges, and its energy coincides with that of hydrogen to within $1\%$. The $3p$ electron penetrates a little and the $3s$ electron penetrates a great deal. From this follows the fundamental rule of atoms with many electrons: **for the same $n$, the energy of an orbital grows in the order $ns<np<nd<nf$**.

## The effective nuclear charge {#carica-efficace}

The previous observations are summed up in a single quantity. The **effective nuclear charge** $Z_\mathrm{eff}$ of an electron is the net positive charge that it experiences on average, equal to the charge of the nucleus less the screening $S$ produced by the other electrons:

$$Z_\mathrm{eff}=Z-S.$$

The screening depends on the orbital considered. The electrons of the inner shells screen the outer electrons very well; the electrons of the same shell screen one another little, because they spend much of their time at the same distance from the nucleus; the outer electrons screen the inner ones hardly at all.

::: metodo Slater’s rules
In 1930 John C. Slater proposed a set of empirical rules for estimating $S$, still useful today for qualitative reasoning.
1. Write the configuration grouping the orbitals in the order $(1s)$, $(2s,2p)$, $(3s,3p)$, $(3d)$, $(4s,4p)$, $(4d)$, $(4f)$, $(5s,5p)$ and so on.
2. For an electron in a group $(ns,np)$: each other electron in the same group contributes $0.35$ to $S$, except in the group $(1s)$, where the other electron contributes $0.30$; each electron in the $n-1$ shell contributes $0.85$; each electron in shells further in contributes $1.00$.
3. For an electron in a group $(nd)$ or $(nf)$: each other electron in the same group contributes $0.35$, each electron in the preceding groups contributes $1.00$.
4. The electrons in the groups that follow, to the right of the one considered, do not contribute.
:::

It is worth applying the rules at once to a few cases. For a $2p$ electron of carbon, $1s^2\,2s^2\,2p^2$, the other three electrons of the group $(2s,2p)$ give $3\times0.35=1.05$ and the two $1s$ electrons give $2\times0.85=1.70$; so $S=2.75$ and $Z_\mathrm{eff}=6-2.75=3.25$. For the $3s$ electron of sodium the two $1s$ electrons contribute $2.00$, the eight in the $n=2$ shell contribute $8\times0.85=6.80$, and $Z_\mathrm{eff}=11-8.80=2.20$.

More accurate calculations, based on self-consistent field wave functions, were published by Enrico Clementi and Daniel Raimondi in 1963. The figure compares their values for the outermost electron of the first eighteen elements with Slater’s estimates.

::: figura zeff
{"w":640,"h":290,"items":[{"t":"axes","o":[70,255],"x":[560,"atomic number Z"],"y":[225,"effective Z"],"sx":30,"sy":30,"xt":[[2,"2"],[6,"6"],[10,"10"],[14,"14"]],"yt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]]},{"t":"plot","o":[70,255],"sx":30,"sy":30,"pts":[[1,1],[2,1.688]],"c":"force2","w":2.2},{"t":"plot","o":[70,255],"sx":30,"sy":30,"pts":[[1,1],[2,1.7]],"c":"force","w":1.6,"dash":true},{"t":"plot","o":[70,255],"sx":30,"sy":30,"pts":[[3,1.279],[4,1.912],[5,2.421],[6,3.136],[7,3.834],[8,4.453],[9,5.1],[10,5.758]],"c":"force2","w":2.2},{"t":"plot","o":[70,255],"sx":30,"sy":30,"pts":[[3,1.3],[4,1.95],[5,2.6],[6,3.25],[7,3.9],[8,4.55],[9,5.2],[10,5.85]],"c":"force","w":1.6,"dash":true},{"t":"plot","o":[70,255],"sx":30,"sy":30,"pts":[[11,2.507],[12,3.308],[13,4.066],[14,4.285],[15,4.886],[16,5.482],[17,6.116],[18,6.764]],"c":"force2","w":2.2},{"t":"plot","o":[70,255],"sx":30,"sy":30,"pts":[[11,2.2],[12,2.85],[13,3.5],[14,4.15],[15,4.8],[16,5.45],[17,6.1],[18,6.75]],"c":"force","w":1.6,"dash":true},{"t":"circle","p":[100,225,3.5],"c":"force2"},{"t":"circle","p":[130,204.4,3.5],"c":"force2"},{"t":"circle","p":[160,216.6,3.5],"c":"force2"},{"t":"circle","p":[190,197.6,3.5],"c":"force2"},{"t":"circle","p":[220,182.4,3.5],"c":"force2"},{"t":"circle","p":[250,160.9,3.5],"c":"force2"},{"t":"circle","p":[280,140,3.5],"c":"force2"},{"t":"circle","p":[310,121.4,3.5],"c":"force2"},{"t":"circle","p":[340,102,3.5],"c":"force2"},{"t":"circle","p":[370,82.3,3.5],"c":"force2"},{"t":"circle","p":[400,179.8,3.5],"c":"force2"},{"t":"circle","p":[430,155.8,3.5],"c":"force2"},{"t":"circle","p":[460,133,3.5],"c":"force2"},{"t":"circle","p":[490,126.4,3.5],"c":"force2"},{"t":"circle","p":[520,108.4,3.5],"c":"force2"},{"t":"circle","p":[550,90.5,3.5],"c":"force2"},{"t":"circle","p":[580,71.5,3.5],"c":"force2"},{"t":"circle","p":[610,52.1,3.5],"c":"force2"},{"t":"text","p":[160,234.6],"s":"Li","c":"ax","size":12},{"t":"text","p":[370,72.3],"s":"Ne","c":"ax","size":12},{"t":"text","p":[400,197.8],"s":"Na","c":"ax","size":12},{"t":"text","p":[610,40.1],"s":"Ar","c":"ax","size":12},{"t":"line","p":[110,40,140,40],"c":"force2","w":2.2},{"t":"text","p":[148,44],"s":"Clementi and Raimondi (1963)","c":"ax","size":12,"a":"start"},{"t":"line","p":[110,62,140,62],"c":"force","w":1.6,"dash":true},{"t":"text","p":[148,66],"s":"Slater’s rules","c":"ax","size":12,"a":"start"}]}
---
The effective nuclear charge of the outermost electron, for the elements from hydrogen to argon. Along a period $Z_\mathrm{eff}$ grows by about $0.65$ per element; at the start of a new period it collapses, because the added electron enters a shell further out, screened by all the previous electrons.
:::

The figure contains in compact form the explanation of almost all periodic trends. Along a period the atomic number increases by one at each step, and the new electron enters the same shell as the previous ones, which screen it little: $Z_\mathrm{eff}$ grows by about two thirds of a unit per element, from the value $1.28$ for lithium to the value $5.76$ for neon according to Clementi and Raimondi. On passing from neon to sodium $Z_\mathrm{eff}$ collapses to $2.51$, because the $3s$ electron lies outside a complete core.

Going down a group, instead, $Z_\mathrm{eff}$ of the outer electron grows only a little, while $n$ increases by one unit at each period. This can be verified by deriving an effective charge from the ionisation energy, as was done for sodium: we find $1.26$ for lithium, $1.84$ for sodium, $2.26$ for potassium and $2.77$ for rubidium. In the energy $13.6\un{eV}\,Z_\mathrm{eff}^2/n^2$ the growth of the numerator is more than offset by that of the denominator, and the ionisation energy decreases: $5.39\un{eV}$ for lithium, $5.14$ for sodium, $4.34$ for potassium.

::: nota Different effective charges
Slater’s effective charges, those of Clementi and Raimondi and those derived from ionisation energies do not coincide, because they answer different questions. The first two describe the shape of the orbital, that is, how rapidly the wave function decays on moving away from the nucleus; the third describes the binding energy of the electron. For sodium the three estimates give $2.20$, $2.51$ and $1.84$. It is therefore best to use $Z_\mathrm{eff}$ to compare elements with the same definition, without mixing different tables and without expecting that inserting $Z_\mathrm{eff}$ into a hydrogen formula will give precise energies.
:::

## The building-up principle {#aufbau}

The **electron configuration** of an atom is the distribution of its electrons among the orbitals. The state of lowest energy, the **ground state**, is obtained as a first approximation by adding the electrons one at a time to the available orbitals, starting from the one of minimum energy. This ideal procedure, in which each atom is imagined as built from the previous one by adding a proton to the nucleus and an electron to the cloud, is called the **Aufbau principle**, from the German for “construction”. Three rules govern it.

::: legge The filling rules
1. **Energy order.** Electrons first occupy the orbitals of lowest energy. In neutral atoms the order follows the Madelung rule: orbitals are filled in order of increasing $n+l$ and, for the same $n+l$, in order of increasing $n$.
2. **Pauli exclusion principle.** Two electrons of the same atom cannot have all four quantum numbers equal; an orbital contains at most two electrons, with opposite spins.
3. **Hund’s rule.** When several orbitals have the same energy, such as the three $p$ orbitals of a sublevel, electrons first occupy them singly, with parallel spins, and only afterwards pair up.
:::

The Madelung rule translates the effect of penetration. A $4s$ orbital has $n+l=4$, a $3d$ orbital has $n+l=5$: the first, which penetrates deeply into the core, fills before the second, even though it has a larger principal quantum number. The diagonal scheme in the figure is the quickest way to remember the order.

::: figura aufbau
{"w":640,"h":300,"items":[{"t":"arrow","p":[90,24,54,50],"c":"accent","w":1.4,"head":7},{"t":"arrow","p":[90,60,54,86],"c":"accent","w":1.4,"head":7},{"t":"arrow","p":[152,60,52,124],"c":"accent","w":1.4,"head":7},{"t":"arrow","p":[152,96,52,160],"c":"accent","w":1.4,"head":7},{"t":"arrow","p":[214,96,52,196],"c":"accent","w":1.4,"head":7},{"t":"arrow","p":[214,132,52,232],"c":"accent","w":1.4,"head":7},{"t":"arrow","p":[276,132,52,268],"c":"accent","w":1.4,"head":7},{"t":"arrow","p":[276,168,114,268],"c":"accent","w":1.4,"head":7},{"t":"text","p":[70,45],"s":"1s","c":"ax","size":15},{"t":"text","p":[70,81],"s":"2s","c":"ax","size":15},{"t":"text","p":[132,81],"s":"2p","c":"ax","size":15},{"t":"text","p":[70,117],"s":"3s","c":"ax","size":15},{"t":"text","p":[132,117],"s":"3p","c":"ax","size":15},{"t":"text","p":[194,117],"s":"3d","c":"ax","size":15},{"t":"text","p":[70,153],"s":"4s","c":"ax","size":15},{"t":"text","p":[132,153],"s":"4p","c":"ax","size":15},{"t":"text","p":[194,153],"s":"4d","c":"ax","size":15},{"t":"text","p":[256,153],"s":"4f","c":"ax","size":15},{"t":"text","p":[70,189],"s":"5s","c":"ax","size":15},{"t":"text","p":[132,189],"s":"5p","c":"ax","size":15},{"t":"text","p":[194,189],"s":"5d","c":"ax","size":15},{"t":"text","p":[256,189],"s":"5f","c":"ax","size":15},{"t":"text","p":[70,225],"s":"6s","c":"ax","size":15},{"t":"text","p":[132,225],"s":"6p","c":"ax","size":15},{"t":"text","p":[194,225],"s":"6d","c":"ax","size":15},{"t":"text","p":[70,261],"s":"7s","c":"ax","size":15},{"t":"text","p":[132,261],"s":"7p","c":"ax","size":15},{"t":"text","p":[350,30],"s":"filling order","c":"muted","size":12,"a":"start"},{"t":"text","p":[350,58],"s":"n + l = 1:  1s","c":"ax","size":13,"a":"start"},{"t":"text","p":[350,87],"s":"n + l = 2:  2s","c":"ax","size":13,"a":"start"},{"t":"text","p":[350,116],"s":"n + l = 3:  2p, 3s","c":"ax","size":13,"a":"start"},{"t":"text","p":[350,145],"s":"n + l = 4:  3p, 4s","c":"ax","size":13,"a":"start"},{"t":"text","p":[350,174],"s":"n + l = 5:  3d, 4p, 5s","c":"ax","size":13,"a":"start"},{"t":"text","p":[350,203],"s":"n + l = 6:  4d, 5p, 6s","c":"ax","size":13,"a":"start"},{"t":"text","p":[350,232],"s":"n + l = 7:  4f, 5d, 6p, 7s","c":"ax","size":13,"a":"start"},{"t":"text","p":[350,261],"s":"n + l = 8:  5f, 6d, 7p","c":"ax","size":13,"a":"start"},{"t":"text","p":[350,290],"s":"for the same n + l, the smaller value of n first","c":"muted","size":11,"a":"start"}]}
---
The filling order of the orbitals in neutral atoms, read by following the arrows from top to bottom. The diagonals group the sublevels with the same value of $n+l$; along each diagonal we proceed in order of increasing $n$.
:::

The resulting sequence is $1s$, $2s$, $2p$, $3s$, $3p$, $4s$, $3d$, $4p$, $5s$, $4d$, $5p$, $6s$, $4f$, $5d$, $6p$, $7s$, $5f$, $6d$, $7p$. An $s$ sublevel holds at most $2$ electrons, a $p$ holds $6$, a $d$ $10$, an $f$ $14$, that is, two for each of the $2l+1$ orbitals.

Hund’s rule has a precise physical justification. Two electrons with parallel spins cannot be in the same orbital and, more generally, tend to avoid each other in space, a consequence of the Pauli principle that goes by the name of **exchange correlation**. Being on average further apart they repel each other less, and each feels a little less of the screening of the other. The configuration with the maximum number of parallel spins therefore has the lowest energy.

::: figura caselle
{"w":640,"h":350,"items":[{"t":"text","p":[30,50],"s":"C","c":"ax","size":14,"a":"start"},{"t":"rect","p":[150,30,30,30],"c":"muted","r":2},{"t":"arrow","p":[160,55,160,35],"c":"force","w":2,"head":6},{"t":"arrow","p":[170,35,170,55],"c":"force2","w":2,"head":6},{"t":"text","p":[165,75],"s":"1s","c":"muted","size":12},{"t":"rect","p":[206,30,30,30],"c":"muted","r":2},{"t":"arrow","p":[216,55,216,35],"c":"force","w":2,"head":6},{"t":"arrow","p":[226,35,226,55],"c":"force2","w":2,"head":6},{"t":"text","p":[221,75],"s":"2s","c":"muted","size":12},{"t":"rect","p":[262,30,30,30],"c":"muted","r":2},{"t":"arrow","p":[272,55,272,35],"c":"force","w":2,"head":6},{"t":"rect","p":[292,30,30,30],"c":"muted","r":2},{"t":"arrow","p":[302,55,302,35],"c":"force","w":2,"head":6},{"t":"rect","p":[322,30,30,30],"c":"muted","r":2},{"t":"text","p":[307,75],"s":"2p","c":"muted","size":12},{"t":"text","p":[30,115],"s":"N","c":"ax","size":14,"a":"start"},{"t":"rect","p":[150,95,30,30],"c":"muted","r":2},{"t":"arrow","p":[160,120,160,100],"c":"force","w":2,"head":6},{"t":"arrow","p":[170,100,170,120],"c":"force2","w":2,"head":6},{"t":"text","p":[165,140],"s":"1s","c":"muted","size":12},{"t":"rect","p":[206,95,30,30],"c":"muted","r":2},{"t":"arrow","p":[216,120,216,100],"c":"force","w":2,"head":6},{"t":"arrow","p":[226,100,226,120],"c":"force2","w":2,"head":6},{"t":"text","p":[221,140],"s":"2s","c":"muted","size":12},{"t":"rect","p":[262,95,30,30],"c":"muted","r":2},{"t":"arrow","p":[272,120,272,100],"c":"force","w":2,"head":6},{"t":"rect","p":[292,95,30,30],"c":"muted","r":2},{"t":"arrow","p":[302,120,302,100],"c":"force","w":2,"head":6},{"t":"rect","p":[322,95,30,30],"c":"muted","r":2},{"t":"arrow","p":[332,120,332,100],"c":"force","w":2,"head":6},{"t":"text","p":[307,140],"s":"2p","c":"muted","size":12},{"t":"text","p":[30,180],"s":"O","c":"ax","size":14,"a":"start"},{"t":"rect","p":[150,160,30,30],"c":"muted","r":2},{"t":"arrow","p":[160,185,160,165],"c":"force","w":2,"head":6},{"t":"arrow","p":[170,165,170,185],"c":"force2","w":2,"head":6},{"t":"text","p":[165,205],"s":"1s","c":"muted","size":12},{"t":"rect","p":[206,160,30,30],"c":"muted","r":2},{"t":"arrow","p":[216,185,216,165],"c":"force","w":2,"head":6},{"t":"arrow","p":[226,165,226,185],"c":"force2","w":2,"head":6},{"t":"text","p":[221,205],"s":"2s","c":"muted","size":12},{"t":"rect","p":[262,160,30,30],"c":"muted","r":2},{"t":"arrow","p":[272,185,272,165],"c":"force","w":2,"head":6},{"t":"arrow","p":[282,165,282,185],"c":"force2","w":2,"head":6},{"t":"rect","p":[292,160,30,30],"c":"muted","r":2},{"t":"arrow","p":[302,185,302,165],"c":"force","w":2,"head":6},{"t":"rect","p":[322,160,30,30],"c":"muted","r":2},{"t":"arrow","p":[332,185,332,165],"c":"force","w":2,"head":6},{"t":"text","p":[307,205],"s":"2p","c":"muted","size":12},{"t":"text","p":[30,250],"s":"Fe  [Ar]","c":"ax","size":14,"a":"start"},{"t":"rect","p":[150,230,30,30],"c":"muted","r":2},{"t":"arrow","p":[160,255,160,235],"c":"force","w":2,"head":6},{"t":"arrow","p":[170,235,170,255],"c":"force2","w":2,"head":6},{"t":"rect","p":[180,230,30,30],"c":"muted","r":2},{"t":"arrow","p":[190,255,190,235],"c":"force","w":2,"head":6},{"t":"rect","p":[210,230,30,30],"c":"muted","r":2},{"t":"arrow","p":[220,255,220,235],"c":"force","w":2,"head":6},{"t":"rect","p":[240,230,30,30],"c":"muted","r":2},{"t":"arrow","p":[250,255,250,235],"c":"force","w":2,"head":6},{"t":"rect","p":[270,230,30,30],"c":"muted","r":2},{"t":"arrow","p":[280,255,280,235],"c":"force","w":2,"head":6},{"t":"text","p":[225,275],"s":"3d","c":"muted","size":12},{"t":"rect","p":[326,230,30,30],"c":"muted","r":2},{"t":"arrow","p":[336,255,336,235],"c":"force","w":2,"head":6},{"t":"arrow","p":[346,235,346,255],"c":"force2","w":2,"head":6},{"t":"text","p":[341,275],"s":"4s","c":"muted","size":12},{"t":"text","p":[30,315],"s":"Fe³⁺  [Ar]","c":"ax","size":14,"a":"start"},{"t":"rect","p":[150,295,30,30],"c":"muted","r":2},{"t":"arrow","p":[160,320,160,300],"c":"force","w":2,"head":6},{"t":"rect","p":[180,295,30,30],"c":"muted","r":2},{"t":"arrow","p":[190,320,190,300],"c":"force","w":2,"head":6},{"t":"rect","p":[210,295,30,30],"c":"muted","r":2},{"t":"arrow","p":[220,320,220,300],"c":"force","w":2,"head":6},{"t":"rect","p":[240,295,30,30],"c":"muted","r":2},{"t":"arrow","p":[250,320,250,300],"c":"force","w":2,"head":6},{"t":"rect","p":[270,295,30,30],"c":"muted","r":2},{"t":"arrow","p":[280,320,280,300],"c":"force","w":2,"head":6},{"t":"text","p":[225,340],"s":"3d","c":"muted","size":12},{"t":"rect","p":[326,295,30,30],"c":"muted","r":2},{"t":"text","p":[341,340],"s":"4s","c":"muted","size":12},{"t":"text","p":[430,250],"s":"4 unpaired electrons","c":"muted","size":12,"a":"start"},{"t":"text","p":[430,315],"s":"5 unpaired electrons","c":"muted","size":12,"a":"start"}]}
---
Box diagrams for carbon, nitrogen and oxygen and for iron and its ion $\mathrm{Fe^{3+}}$. Each box is an orbital and each arrow an electron, with the direction indicating the spin. In carbon and nitrogen the $2p$ electrons occupy different orbitals with parallel spins; in oxygen the fourth $2p$ electron must pair up.
:::

## The configurations of the elements {#configurazioni}

Configurations are written by listing the occupied sublevels with the number of electrons as a superscript. Hydrogen is $1s^1$, helium $1s^2$; lithium, with the first shell complete, is $1s^2\,2s^1$. To abbreviate, the symbol of the preceding noble gas in square brackets is used to indicate the **core**, that is, the inner electrons, which take no part in chemical bonds. With this notation sodium becomes $[\mathrm{Ne}]\,3s^1$, chlorine $[\mathrm{Ne}]\,3s^2\,3p^5$.

The second period fills the $n=2$ shell, which contains one $2s$ orbital and three $2p$ orbitals, for a total of eight electrons.

| Element | $Z$ | configuration | unpaired electrons |
|---|---|---|---|
| Li | $3$ | $[\mathrm{He}]\,2s^1$ | $1$ |
| Be | $4$ | $[\mathrm{He}]\,2s^2$ | $0$ |
| B | $5$ | $[\mathrm{He}]\,2s^2\,2p^1$ | $1$ |
| C | $6$ | $[\mathrm{He}]\,2s^2\,2p^2$ | $2$ |
| N | $7$ | $[\mathrm{He}]\,2s^2\,2p^3$ | $3$ |
| O | $8$ | $[\mathrm{He}]\,2s^2\,2p^4$ | $2$ |
| F | $9$ | $[\mathrm{He}]\,2s^2\,2p^5$ | $1$ |
| Ne | $10$ | $[\mathrm{He}]\,2s^2\,2p^6$ | $0$ |

The third period repeats exactly the same scheme with the $3s$ and $3p$ orbitals, from sodium, $[\mathrm{Ne}]\,3s^1$, to argon, $[\mathrm{Ne}]\,3s^2\,3p^6$. This is why the second and third periods contain eight elements each, and why each element of the third period resembles the one above it: sodium and lithium both have a single outer $s$ electron, chlorine and fluorine both have seven electrons in the outer shell.

In the fourth period the Madelung order comes into play. After argon the $4s$ orbital has less energy than the $3d$, and potassium and calcium are $[\mathrm{Ar}]\,4s^1$ and $[\mathrm{Ar}]\,4s^2$. From scandium, $[\mathrm{Ar}]\,3d^1\,4s^2$, the five $3d$ orbitals are filled, and the ten elements from scandium to zinc form the first transition series. After zinc, $[\mathrm{Ar}]\,3d^{10}\,4s^2$, it is the turn of the $4p$ orbitals, from gallium to krypton. The period thus contains $2+10+6=18$ elements, and the same sum explains the fifth period, with $5s$, $4d$ and $5p$. In the sixth and seventh periods the seven $f$ orbitals are added, and the length rises to $2+14+10+6=32$.

::: esempio Configuration of selenium
Write the configuration of selenium, $Z=34$, and count the unpaired electrons.

Following the filling order we place $2$ electrons in $1s$, $2$ in $2s$, $6$ in $2p$, $2$ in $3s$, $6$ in $3p$, $2$ in $4s$, $10$ in $3d$; up to here there are $30$ electrons, and the remaining $4$ go into $4p$:
$$\mathrm{Se}:\ 1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,3d^{10}\,4s^2\,4p^4=[\mathrm{Ar}]\,3d^{10}\,4s^2\,4p^4.$$
In the three $4p$ orbitals the four electrons arrange themselves as in oxygen: one in each orbital and the fourth paired, hence two unpaired electrons. Selenium lies below sulfur and oxygen, with which it shares the outer configuration $ns^2\,np^4$.
:::

### The exceptions {#eccezioni}

The Madelung order is an empirical rule, and some twenty elements violate it. In the first transition series there are two exceptions:

$$\mathrm{Cr}:\ [\mathrm{Ar}]\,3d^5\,4s^1,\qquad\mathrm{Cu}:\ [\mathrm{Ar}]\,3d^{10}\,4s^1,$$

in place of the expected configurations $3d^4\,4s^2$ and $3d^9\,4s^2$. In the second series the exceptions are more numerous: niobium $4d^4\,5s^1$, molybdenum $4d^5\,5s^1$, ruthenium $4d^7\,5s^1$, rhodium $4d^8\,5s^1$, palladium $4d^{10}$, silver $4d^{10}\,5s^1$. In the third series platinum, $5d^9\,6s^1$, and gold, $5d^{10}\,6s^1$, behave anomalously.

The usual explanation invokes the particular stability of half-filled or complete $d$ sublevels, and for chromium and copper it captures a real aspect: in a $3d^5$ configuration with five parallel spins the exchange correlation is greatest. The complete picture, however, is more subtle. In transition metals the $3d$ and $4s$ orbitals have very similar energies, and the ground-state configuration arises from a delicate balance between the energy of the orbitals and the repulsion between electrons, which is more intense in the compact $3d$ orbitals than in the extended $4s$ orbital. For this reason the exceptions cannot be predicted with a simple rule, and palladium, with its empty $5s$ sublevel, is the most conspicuous example.

### The configuration of ions {#ioni-configurazione}

For the ions of the representative elements the configuration is obtained by removing or adding electrons in the outer shell: $\mathrm{Na^+}$ is $[\mathrm{He}]\,2s^2\,2p^6$, like neon, and $\mathrm{Cl^-}$ is $[\mathrm{Ne}]\,3s^2\,3p^6$, like argon. Different species with the same number of electrons are called **isoelectronic**.

For transition metals a rule holds that always surprises at the first encounter: **when a transition atom is ionised, it first loses the $ns$ electrons and only afterwards the $(n-1)d$ ones**. Iron, $[\mathrm{Ar}]\,3d^6\,4s^2$, forms $\mathrm{Fe^{2+}}$, $[\mathrm{Ar}]\,3d^6$, and $\mathrm{Fe^{3+}}$, $[\mathrm{Ar}]\,3d^5$. The apparent contradiction with the filling order disappears if we remember that the Madelung order describes neutral atoms. When the charge of the ion grows, the $3d$ orbitals, closer to the nucleus, feel the increase in effective charge more than the $4s$ and fall below them in energy. Slater’s rules show the same tendency already in the neutral atom: for iron they give $Z_\mathrm{eff}=6.25$ for a $3d$ electron and only $3.75$ for a $4s$ electron, which is therefore the easiest to remove.

## Configuration and position in the table {#blocchi}

The periodic table is, in the end, a map of electron configurations. Each element occupies the box corresponding to the sublevel into which its last electron goes according to the filling order, and the four **blocks** of the table correspond to the four types of orbital:

- the **s block**, groups $1$ and $2$ plus helium, where the $ns$ orbitals are filled;
- the **p block**, groups from $13$ to $18$, where the $np$ orbitals are filled;
- the **d block**, groups from $3$ to $12$, where the $(n-1)d$ orbitals are filled;
- the **f block**, lanthanoids and actinoids, where the $(n-2)f$ orbitals are filled.

The number of the period coincides with the maximum value of $n$ present in the configuration. The **valence electrons** are those of the outermost shell and, for transition metals, also those of the $d$ sublevel being filled; they are the ones that take part in bonds. For the representative elements their number is read directly from the group: one in group $1$, two in group $2$, and in the groups from $13$ to $18$ the group number minus ten. All the halogens have the outer configuration $ns^2\,np^5$, all the alkali metals $ns^1$: the chemical similarity of a group is the similarity of the outer configurations.

Helium is the only element whose position contradicts its own block. It has configuration $1s^2$, like the alkaline earth metals, but it is placed in group $18$ because it has a complete shell and the same chemical inertness as the other noble gases. Hydrogen too, $1s^1$, owes its position in group $1$ to its single $s$ electron; in its chemical and physical properties it is a non-metal.

::: quotidiano Rare earths in the smartphone
The lanthanoids differ from one another almost only in the number of $4f$ electrons, which remain hidden beneath the $5s$ and $5p$ orbitals and take little part in bonds. This is why their chemical properties are almost identical, and separating them in minerals requires hundreds of steps of extraction with solvents. The same $4f$ electrons, however, give each element peculiar optical and magnetic properties: europium and terbium supply the red and the green of many screens and fluorescent lamps, neodymium goes into the $\mathrm{Nd_2Fe_{14}B}$ permanent magnets of loudspeakers, electric motors and hard disks.
:::

## Magnetic properties {#magnetismo}

The electron configuration has a consequence that can be measured with a balance. Every electron has a magnetic moment linked to its spin; in an orbital with two paired electrons the two moments cancel out. An atom, ion or molecule with unpaired electrons therefore has a permanent magnetic moment and is attracted by a magnetic field: it is said to be **paramagnetic**. A species with all its electrons paired is weakly repelled by a magnetic field, and is **diamagnetic**.

The classical method for distinguishing the two behaviours is the Gouy balance: a sample suspended between the pole pieces of an electromagnet appears heavier when the field is switched on if it is paramagnetic, slightly lighter if it is diamagnetic. From the change in weight the magnetic moment is derived, which for many transition metal ions is well described by the formula for the **spin-only moment**:

$$\mu=\sqrt{n(n+2)}\;\mu_\mathrm{B},$$

where $n$ is the number of unpaired electrons and $\mu_\mathrm{B}$ is the Bohr magneton met in the previous chapter. For $n=1,2,3,4,5$ the formula gives respectively $1.73$, $2.83$, $3.87$, $4.90$ and $5.92\,\mu_\mathrm{B}$. The measurement of the moment therefore reveals the number of unpaired electrons.

The example of iron shows how discriminating the measurement is. The ion $\mathrm{Fe^{2+}}$, $3d^6$, has four unpaired electrons and a predicted moment of $4.90\,\mu_\mathrm{B}$; the ion $\mathrm{Fe^{3+}}$, $3d^5$, has five and a moment of $5.92\,\mu_\mathrm{B}$. If the electrons removed had been the $3d$ ones, the ion $\mathrm{Fe^{3+}}$ would have had configuration $3d^3\,4s^2$ and only three unpaired electrons: magnetic measurements are one of the experimental proofs of the ionisation rule stated above. The ion $\mathrm{Zn^{2+}}$, $3d^{10}$, is instead diamagnetic, and indeed its compounds are white or colourless, while those of $\mathrm{Fe^{3+}}$ and $\mathrm{Cu^{2+}}$ are coloured.

## The size of atoms {#raggi}

An isolated atom has no sharp boundary, because the probability density of the electrons decreases gradually with distance from the nucleus. Atomic sizes are therefore defined starting from the distances between nuclei measured in substances, with different definitions according to the bond.

- The **covalent radius** is half the distance between two equal nuclei joined by a single covalent bond: in the $\mathrm{Cl_2}$ molecule the nuclei are $199\un{pm}$ apart, and the covalent radius of chlorine is about $100\un{pm}$. Systematic collections of many structures, such as that of Cordero and co-workers of 2008, provide average values for almost all the elements.
- The **metallic radius** is half the distance between neighbouring nuclei in a metallic crystal.
- The **van der Waals radius** is half the minimum distance between nuclei of equal atoms belonging to different molecules, in contact without a bond.

The values depend on the definition, and only radii of the same type should be compared. The periodic trends, instead, are the same for all the definitions.

::: figura raggi
{"w":640,"h":300,"items":[{"t":"axes","o":[70,262],"x":[565,"atomic number Z"],"y":[232,"covalent radius (pm)"],"sx":10.4,"sy":0.98,"xt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"]],"yt":[[50,"50"],[100,"100"],[150,"150"],[200,"200"]]},{"t":"plot","o":[70,262],"sx":10.4,"sy":0.98,"pts":[[3,128],[4,96],[5,84],[6,76],[7,71],[8,66],[9,57]],"c":"force2","w":2},{"t":"plot","o":[70,262],"sx":10.4,"sy":0.98,"pts":[[11,166],[12,141],[13,121],[14,111],[15,107],[16,105],[17,102]],"c":"force2","w":2},{"t":"plot","o":[70,262],"sx":10.4,"sy":0.98,"pts":[[19,203],[20,176]],"c":"force2","w":2},{"t":"plot","o":[70,262],"sx":10.4,"sy":0.98,"pts":[[31,122],[32,120],[33,119],[34,120],[35,120]],"c":"force2","w":2},{"t":"plot","o":[70,262],"sx":10.4,"sy":0.98,"pts":[[37,220],[38,195]],"c":"force2","w":2},{"t":"plot","o":[70,262],"sx":10.4,"sy":0.98,"pts":[[49,142],[50,139],[51,139],[52,138],[53,139]],"c":"force2","w":2},{"t":"circle","p":[80.4,231.6,3.5],"c":"force2"},{"t":"circle","p":[101.2,136.6,3.5],"c":"force2"},{"t":"circle","p":[111.6,167.9,3.5],"c":"force2"},{"t":"circle","p":[122,179.7,3.5],"c":"force2"},{"t":"circle","p":[132.4,187.5,3.5],"c":"force2"},{"t":"circle","p":[142.8,192.4,3.5],"c":"force2"},{"t":"circle","p":[153.2,197.3,3.5],"c":"force2"},{"t":"circle","p":[163.6,206.1,3.5],"c":"force2"},{"t":"circle","p":[184.4,99.3,3.5],"c":"force2"},{"t":"circle","p":[194.8,123.8,3.5],"c":"force2"},{"t":"circle","p":[205.2,143.4,3.5],"c":"force2"},{"t":"circle","p":[215.6,153.2,3.5],"c":"force2"},{"t":"circle","p":[226,157.1,3.5],"c":"force2"},{"t":"circle","p":[236.4,159.1,3.5],"c":"force2"},{"t":"circle","p":[246.8,162,3.5],"c":"force2"},{"t":"circle","p":[267.6,63.1,3.5],"c":"force2"},{"t":"circle","p":[278,89.5,3.5],"c":"force2"},{"t":"circle","p":[392.4,142.4,3.5],"c":"force2"},{"t":"circle","p":[402.8,144.4,3.5],"c":"force2"},{"t":"circle","p":[413.2,145.4,3.5],"c":"force2"},{"t":"circle","p":[423.6,144.4,3.5],"c":"force2"},{"t":"circle","p":[434,144.4,3.5],"c":"force2"},{"t":"circle","p":[454.8,46.4,3.5],"c":"force2"},{"t":"circle","p":[465.2,70.9,3.5],"c":"force2"},{"t":"circle","p":[579.6,122.8,3.5],"c":"force2"},{"t":"circle","p":[590,125.8,3.5],"c":"force2"},{"t":"circle","p":[600.4,125.8,3.5],"c":"force2"},{"t":"circle","p":[610.8,126.8,3.5],"c":"force2"},{"t":"circle","p":[621.2,125.8,3.5],"c":"force2"},{"t":"text","p":[80.4,221.6],"s":"H","c":"ax","size":12},{"t":"text","p":[101.2,126.6],"s":"Li","c":"ax","size":12},{"t":"text","p":[167.6,222.1],"s":"F","c":"ax","size":12},{"t":"text","p":[184.4,89.3],"s":"Na","c":"ax","size":12},{"t":"text","p":[250.8,178],"s":"Cl","c":"ax","size":12},{"t":"text","p":[267.6,53.1],"s":"K","c":"ax","size":12},{"t":"text","p":[438,160.4],"s":"Br","c":"ax","size":12},{"t":"text","p":[454.8,36.4],"s":"Rb","c":"ax","size":12},{"t":"text","p":[625.2,141.8],"s":"I","c":"ax","size":12},{"t":"text","p":[335.2,232],"s":"transition metals","c":"muted","size":11},{"t":"text","p":[335.2,246],"s":"not shown","c":"muted","size":11}]}
---
The covalent radii of the main group elements of the first five periods, according to Cordero and co-workers (2008). Along each period the radius decreases; at the start of each period, with an alkali metal, it rises abruptly again.
:::

Two trends dominate the figure.

1. **Down a group the radius increases from top to bottom.** Lithium has a covalent radius of $128\un{pm}$, sodium $166$, potassium $203$, rubidium $220$. At each period the outer electrons occupy a shell with larger $n$, whose radial distribution extends further; the effective charge, which grows little, is not enough to compensate.
2. **Along a period the radius decreases from left to right.** In the second period we pass from the $128\un{pm}$ of lithium to the $57\un{pm}$ of fluorine. The added electrons all enter the same shell, while the effective charge grows by about two thirds of a unit at each step: the electron cloud is drawn ever closer to the nucleus.

Among the transition metals the radius varies much less. The added electrons occupy inner $(n-1)d$ orbitals, which screen the outer $ns$ electrons fairly well from the increase in the charge of the nucleus, and the size of the atom, determined precisely by the $ns$ electrons, changes little.

### The lanthanoid contraction {#lantanoidi}

An analogous, more marked effect produces one of the most useful curiosities of the table. Along the series of the lanthanoids the electrons enter the $4f$ orbitals, which screen the outer electrons badly because of their diffuse shape, rich in nodes. Consequently the radius decreases slowly but continuously: the ion $\mathrm{La^{3+}}$ has radius $103\un{pm}$, the ion $\mathrm{Lu^{3+}}$ only $86\un{pm}$, almost $17\%$ less after fourteen elements. This **lanthanoid contraction** almost exactly compensates for the increase in size expected on passing from the fifth to the sixth period, and the elements of the third transition series have radii almost equal to those of the second: zirconium has a metallic radius of $160\un{pm}$, hafnium, which lies below it, $159\un{pm}$.

The consequences are chemical even before being geometrical. Zirconium and hafnium have the same outer configuration and almost the same size, and behave so similarly that hafnium, always present in zirconium minerals, escaped chemists until 1923, when Dirk Coster and George de Hevesy identified it in Copenhagen precisely through its X-ray spectrum.

## The size of ions {#ioni}

When an atom loses electrons, the positive ion that forms is smaller than the starting atom; when it gains them, the negative ion is larger. There are two reasons. A cation of the representative elements usually loses the whole outer shell: the ion $\mathrm{Na^+}$ has the configuration of neon, with the outer electrons in the $n=2$ shell instead of $3$. Moreover, the ratio between nuclear charge and electrons increases, and each remaining electron feels less screening. In an anion the opposite happens: the extra electrons increase the mutual repulsion and the screening, and the cloud expands.

**Ionic radii** are derived from the distances between ions in crystals, by assigning part of the distance to each ion. The most widely used convention, due to Robert Shannon (1976), takes up a value proposed by Linus Pauling, fixes the radius of the oxide ion at $140\un{pm}$ in octahedral coordination and deduces all the others from it. Sodium passes from a covalent radius of $166\un{pm}$ to an ionic radius of $102\un{pm}$; chlorine passes from $102\un{pm}$ to $181\un{pm}$. The comparison between covalent and ionic radii is approximate, because the two scales are based on different conventions, but the order of magnitude of the change is beyond question.

The effect of the nuclear charge is seen most cleanly in an isoelectronic series, in which all the species have the same number of electrons and differ only in $Z$.

::: figura isoelettronici
{"w":640,"h":250,"items":[{"t":"circle","p":[70,110,46.2],"c":"body"},{"t":"text","p":[70,116],"s":"O²⁻","c":"ax","size":14},{"t":"text","p":[70,180],"s":"140 pm","c":"muted","size":12},{"t":"text","p":[70,200],"s":"Z = 8","c":"muted","size":12},{"t":"circle","p":[200.1,110,43.9],"c":"body"},{"t":"text","p":[200.1,116],"s":"F⁻","c":"ax","size":14},{"t":"text","p":[200.1,180],"s":"133 pm","c":"muted","size":12},{"t":"text","p":[200.1,200],"s":"Z = 9","c":"muted","size":12},{"t":"circle","p":[317.6,110,33.7],"c":"body"},{"t":"text","p":[317.6,116],"s":"Na⁺","c":"ax","size":14},{"t":"text","p":[317.6,180],"s":"102 pm","c":"muted","size":12},{"t":"text","p":[317.6,200],"s":"Z = 11","c":"muted","size":12},{"t":"circle","p":[415.1,110,23.8],"c":"body"},{"t":"text","p":[415.1,116],"s":"Mg²⁺","c":"ax","size":14},{"t":"text","p":[415.1,180],"s":"72 pm","c":"muted","size":12},{"t":"text","p":[415.1,200],"s":"Z = 12","c":"muted","size":12},{"t":"circle","p":[496.5,110,17.7],"c":"body"},{"t":"text","p":[496.5,116],"s":"Al³⁺","c":"ax","size":14},{"t":"text","p":[496.5,180],"s":"53.5 pm","c":"muted","size":12},{"t":"text","p":[496.5,200],"s":"Z = 13","c":"muted","size":12},{"t":"text","p":[320,234],"s":"all with 10 electrons, configuration 1s² 2s² 2p⁶","c":"ax","size":12}]}
---
Five ions isoelectronic with neon, drawn to scale with Shannon’s ionic radii for octahedral coordination. For the same number of electrons, a larger nuclear charge corresponds to a smaller cloud.
:::

From oxide $\mathrm{O^{2-}}$, with $Z=8$, to aluminium $\mathrm{Al^{3+}}$, with $Z=13$, the ten electrons are the same, in the same configuration $1s^2\,2s^2\,2p^6$, while the charge of the nucleus increases by five units: the radius falls from $140$ to $53.5\un{pm}$, and the volume is reduced almost eighteen times. In every isoelectronic series the radius decreases as the nuclear charge grows.

::: esempio Ordering by size
Order the species $\mathrm{Ar}$, $\mathrm{K^+}$, $\mathrm{Cl^-}$, $\mathrm{S^{2-}}$ and $\mathrm{Ca^{2+}}$ by increasing radius.

They all have $18$ electrons, in the configuration $[\mathrm{Ne}]\,3s^2\,3p^6$, and therefore form an isoelectronic series. The radius decreases as $Z$ grows: $\mathrm{S^{2-}}$ ($Z=16$) $>$ $\mathrm{Cl^-}$ ($17$) $>$ $\mathrm{Ar}$ ($18$) $>$ $\mathrm{K^+}$ ($19$) $>$ $\mathrm{Ca^{2+}}$ ($20$). The increasing order is therefore $\mathrm{Ca^{2+}}<\mathrm{K^+}<\mathrm{Ar}<\mathrm{Cl^-}<\mathrm{S^{2-}}$. Shannon’s ionic radii confirm the ionic part of the sequence: $100$, $138$, $181$ and $184\un{pm}$. For argon, which does not form ions, there is no radius on the same scale, and its position is deduced from the trend.
:::

## Ionisation energy {#ionizzazione}

The **ionisation energy** of an element is the minimum energy needed to remove an electron from an isolated atom of it, in the gas phase and in its ground state:

$$\mathrm{X(g)}\longrightarrow\mathrm{X^+(g)}+e^-,\qquad\Delta E=I_1>0.$$

It is expressed in electronvolts per atom or in kilojoules per mole of atoms; the conversion factor is $1\un{eV}$ per atom $=96.485\un{kJ/mol}$. The condition of the gas phase guarantees that the measurement concerns the isolated atom, without interactions with its neighbours. Ionisation energies are derived with great precision from the limit of the spectral series, as for hydrogen in the previous chapter, or with photoelectron spectroscopy.

::: figura ionizzazione
{"w":640,"h":300,"items":[{"t":"axes","o":[70,262],"x":[565,"atomic number Z"],"y":[232,"first ionisation energy (kJ/mol)"],"sx":14.2,"sy":0.085,"xt":[[10,"10"],[20,"20"],[30,"30"]],"yt":[[500,"500"],[1000,"1000"],[1500,"1500"],[2000,"2000"]]},{"t":"plot","o":[70,262],"sx":14.2,"sy":0.085,"pts":[[1,1312],[2,2372.3],[3,520.2],[4,899.5],[5,800.6],[6,1086.5],[7,1402.3],[8,1313.9],[9,1681],[10,2080.7],[11,495.8],[12,737.7],[13,577.5],[14,786.5],[15,1011.8],[16,999.6],[17,1251.2],[18,1520.6],[19,418.8],[20,589.8],[21,633.1],[22,658.8],[23,650.9],[24,652.9],[25,717.3],[26,762.5],[27,760.4],[28,737.1],[29,745.5],[30,906.4],[31,578.8],[32,762.2],[33,944.5],[34,941],[35,1139.9],[36,1350.8],[37,403],[38,549.5]],"c":"force2","w":2},{"t":"circle","p":[84.2,150.5,3],"c":"force2"},{"t":"circle","p":[98.4,60.4,3],"c":"force2"},{"t":"circle","p":[112.6,217.8,3],"c":"force2"},{"t":"circle","p":[126.8,185.5,3],"c":"force2"},{"t":"circle","p":[141,193.9,3],"c":"force2"},{"t":"circle","p":[155.2,169.7,3],"c":"force2"},{"t":"circle","p":[169.4,142.8,3],"c":"force2"},{"t":"circle","p":[183.6,150.3,3],"c":"force2"},{"t":"circle","p":[197.8,119.1,3],"c":"force2"},{"t":"circle","p":[212,85.1,3],"c":"force2"},{"t":"circle","p":[226.2,219.9,3],"c":"force2"},{"t":"circle","p":[240.4,199.3,3],"c":"force2"},{"t":"circle","p":[254.6,212.9,3],"c":"force2"},{"t":"circle","p":[268.8,195.1,3],"c":"force2"},{"t":"circle","p":[283,176,3],"c":"force2"},{"t":"circle","p":[297.2,177,3],"c":"force2"},{"t":"circle","p":[311.4,155.6,3],"c":"force2"},{"t":"circle","p":[325.6,132.8,3],"c":"force2"},{"t":"circle","p":[339.8,226.4,3],"c":"force2"},{"t":"circle","p":[354,211.9,3],"c":"force2"},{"t":"circle","p":[368.2,208.2,3],"c":"force2"},{"t":"circle","p":[382.4,206,3],"c":"force2"},{"t":"circle","p":[396.6,206.7,3],"c":"force2"},{"t":"circle","p":[410.8,206.5,3],"c":"force2"},{"t":"circle","p":[425,201,3],"c":"force2"},{"t":"circle","p":[439.2,197.2,3],"c":"force2"},{"t":"circle","p":[453.4,197.4,3],"c":"force2"},{"t":"circle","p":[467.6,199.3,3],"c":"force2"},{"t":"circle","p":[481.8,198.6,3],"c":"force2"},{"t":"circle","p":[496,185,3],"c":"force2"},{"t":"circle","p":[510.2,212.8,3],"c":"force2"},{"t":"circle","p":[524.4,197.2,3],"c":"force2"},{"t":"circle","p":[538.6,181.7,3],"c":"force2"},{"t":"circle","p":[552.8,182,3],"c":"force2"},{"t":"circle","p":[567,165.1,3],"c":"force2"},{"t":"circle","p":[581.2,147.2,3],"c":"force2"},{"t":"circle","p":[595.4,227.7,3],"c":"force2"},{"t":"circle","p":[609.6,215.3,3],"c":"force2"},{"t":"text","p":[98.4,50.4],"s":"He","c":"ax","size":11},{"t":"text","p":[212,75.1],"s":"Ne","c":"ax","size":11},{"t":"text","p":[325.6,122.8],"s":"Ar","c":"ax","size":11},{"t":"text","p":[581.2,137.2],"s":"Kr","c":"ax","size":11},{"t":"text","p":[112.6,233.8],"s":"Li","c":"ax","size":11},{"t":"text","p":[226.2,235.9],"s":"Na","c":"ax","size":11},{"t":"text","p":[339.8,242.4],"s":"K","c":"ax","size":11},{"t":"text","p":[595.4,243.7],"s":"Rb","c":"ax","size":11},{"t":"text","p":[149,207.9],"s":"B","c":"ax","size":11},{"t":"text","p":[191.6,164.3],"s":"O","c":"ax","size":11},{"t":"text","p":[256.6,228.9],"s":"Al","c":"ax","size":11},{"t":"text","p":[305.2,191],"s":"S","c":"ax","size":11},{"t":"text","p":[512.2,228.8],"s":"Ga","c":"ax","size":11},{"t":"text","p":[496,175],"s":"Zn","c":"ax","size":11},{"t":"text","p":[169.4,132.8],"s":"N","c":"ax","size":11}]}
---
The first ionisation energy of the elements from hydrogen to strontium, according to NIST data. The maxima fall on the noble gases, the minima on the alkali metals; in the transition series of the fourth period the curve is almost flat.
:::

The general trend is read with the effective charge. Along a period $Z_\mathrm{eff}$ grows and the radius decreases: the outer electron is held ever more tightly, and the ionisation energy increases, from the $520\un{kJ/mol}$ of lithium to the $2081\un{kJ/mol}$ of neon. Down a group the outer shell moves away from the nucleus, and the ionisation energy decreases: $520\un{kJ/mol}$ for lithium, $496$ for sodium, $419$ for potassium, $403$ for rubidium. Helium, with the first shell complete and no inner screening, has the highest value of all, $2372\un{kJ/mol}$.

| Second period | $I_1$ ($\mathrm{kJ/mol}$) | Third period | $I_1$ ($\mathrm{kJ/mol}$) |
|---|---|---|---|
| Li | $520$ | Na | $496$ |
| Be | $900$ | Mg | $738$ |
| B | $801$ | Al | $578$ |
| C | $1086$ | Si | $787$ |
| N | $1402$ | P | $1012$ |
| O | $1314$ | S | $1000$ |
| F | $1681$ | Cl | $1251$ |
| Ne | $2081$ | Ar | $1521$ |

The two small irregularities in each period are as instructive as the general trend.

- **From group 2 to group 13 the energy decreases**: boron has $I_1=801\un{kJ/mol}$, less than the $900$ of beryllium. The electron removed from boron is a $2p$, which penetrates less than the $2s$ and has a higher energy; less energy is needed to extract it, even though the nuclear charge is greater. The same thing happens between magnesium and aluminium, and between zinc and gallium, where the $4p$ electron of gallium lies beyond a complete $3d$ sublevel.
- **From group 15 to group 16 the energy decreases**: oxygen has $I_1=1314\un{kJ/mol}$, less than the $1402$ of nitrogen. In nitrogen the three $2p$ electrons occupy different orbitals with parallel spins; in oxygen the fourth electron must share an orbital with another, and the additional repulsion makes it easier to remove. The phenomenon is repeated between phosphorus and sulfur.

::: approfondimento Photoelectron spectroscopy
In photoelectron spectroscopy a gaseous sample is struck by photons of known energy $h\nu$, ultraviolet for the valence electrons, X-rays for the inner ones. An absorbed photon expels an electron, and a spectrometer measures its kinetic energy $K$. By the conservation of energy, the binding energy of the electron is $E_\mathrm{bond}=h\nu-K$. The spectrum shows a peak for each occupied sublevel, with an area proportional to the number of electrons it contains.

For neon three peaks are observed, at about $870.2$, $48.5$ and $21.6\un{eV}$, with areas in the ratio $2:2:6$: they are the $1s$, $2s$ and $2p$ electrons. The peak at the lowest energy coincides with the first ionisation energy, $21.56\un{eV}$. The spectrum makes the structure of shells and sublevels visible, without any intermediate theory, and shows that the $2s$ and $2p$ electrons of the same shell have different energies, as predicted by penetration.
:::

## Successive ionisation energies {#successive}

The electrons can be removed from an atom one after the other. The second ionisation energy, $I_2$, is the energy needed to take an electron from the positive ion, $\mathrm{X^+(g)}\to\mathrm{X^{2+}(g)}+e^-$, and so on for $I_3$, $I_4$ and those that follow. Each energy is greater than the previous one, because an electron is being taken from an ion with increasing positive charge and with fewer electrons to screen it.

The increase, however, is not uniform. The energies of aluminium show a characteristic regularity.

::: figura successive
{"w":640,"h":295,"items":[{"t":"axes","o":[90,262],"x":[520,"electron removed"],"y":[232,"ionisation energy (kJ/mol)"],"sx":1,"sy":0.0148,"yt":[[5000,"5000"],[10000,"10,000"],[15000,"15,000"]]},{"t":"rect","p":[120,253.5,46,8.5],"c":"force2","r":1},{"t":"text","p":[143,247.5],"s":"578","c":"ax","size":11},{"t":"text","p":[143,280],"s":"1ª","c":"muted","size":12},{"t":"rect","p":[198,235.1,46,26.9],"c":"force2","r":1},{"t":"text","p":[221,229.1],"s":"1 817","c":"ax","size":11},{"t":"text","p":[221,280],"s":"2ª","c":"muted","size":12},{"t":"rect","p":[276,221.4,46,40.6],"c":"force2","r":1},{"t":"text","p":[299,215.4],"s":"2 745","c":"ax","size":11},{"t":"text","p":[299,280],"s":"3ª","c":"muted","size":12},{"t":"rect","p":[354,90.7,46,171.3],"c":"force4","r":1},{"t":"text","p":[377,84.7],"s":"11,577","c":"ax","size":11},{"t":"text","p":[377,280],"s":"4ª","c":"muted","size":12},{"t":"rect","p":[432,42.3,46,219.7],"c":"force4","r":1},{"t":"text","p":[455,36.3],"s":"14,842","c":"ax","size":11},{"t":"text","p":[455,280],"s":"5ª","c":"muted","size":12},{"t":"text","p":[130,100],"s":"3s² 3p¹: valence electrons","c":"force2","size":12,"a":"start"},{"t":"text","p":[130,120],"s":"2p⁶: core electrons","c":"force4","size":12,"a":"start"}]}
---
The first five ionisation energies of aluminium. The first three remove the valence electrons $3s^2\,3p^1$; the fourth has to extract a $2p$ electron from the core with the neon configuration, and requires more than four times the energy of the third.
:::

The largest jump always signals the passage from the valence electrons to those of the core. In sodium the second energy, $4562\un{kJ/mol}$, is more than nine times the first, $496$; in magnesium the jump falls between the second, $1451$, and the third, $7733$; in aluminium between the third, $2745$, and the fourth, $11{,}577$. This sequence explains why sodium, magnesium and aluminium form the ions $\mathrm{Na^+}$, $\mathrm{Mg^{2+}}$ and $\mathrm{Al^{3+}}$, and never ions of greater charge: the energy needed to attack the core cannot be recovered in any ordinary chemical reaction.

::: esempio Recognising the group
An element of the third period has its first five ionisation energies, in $\mathrm{kJ/mol}$, equal to $787$, $1577$, $3232$, $4356$ and $16{,}091$. To which group does it belong?

The ratios between consecutive energies are about $2.0$, $2.0$, $1.3$ and $3.7$. The clear jump falls between the fourth and the fifth energy: the atom has four valence electrons, and belongs to group $14$. In the third period this is silicon, $[\mathrm{Ne}]\,3s^2\,3p^2$.
:::

## Electron affinity {#affinita}

The inverse operation of ionisation is the capture of an electron by a neutral atom:

$$\mathrm{X(g)}+e^-\longrightarrow\mathrm{X^-(g)}.$$

The **electron affinity** $E_\mathrm{ae}$ of an element is the energy released in this process, that is, the difference between the energy of the neutral atom with the free electron and that of the anion. A positive affinity means that the anion is stable and that energy is needed to detach the electron from it: the electron affinity of X coincides with the ionisation energy of $\mathrm{X^-}$. The most precise measurements are obtained in exactly this way, by illuminating a beam of anions with a laser of variable frequency and looking for the threshold at which the electron is detached.

::: nota The sign of the affinity
Some texts give the change in energy of the capture process, which for a stable anion is negative, and write $-349\un{kJ/mol}$ for chlorine. In this chapter, as in atomic physics tables, the affinity is the energy released and for chlorine it is $+349\un{kJ/mol}$. The two conventions describe the same fact; it is best always to check which one is adopted by a table before using its values.
:::

::: figura affinita
{"w":640,"h":285,"items":[{"t":"axes","o":[70,258],"x":[565,""],"y":[228,"electron affinity (kJ/mol)"],"sx":1,"sy":0.6,"yt":[[100,"100"],[200,"200"],[300,"300"]]},{"t":"text","p":[88.5,274],"s":"H","c":"muted","size":11},{"t":"rect","p":[78,214.3,21,43.7],"c":"force3","r":1},{"t":"text","p":[115.5,274],"s":"He","c":"muted","size":11},{"t":"text","p":[115.5,252],"s":"×","c":"force4","size":13},{"t":"text","p":[142.5,274],"s":"Li","c":"muted","size":11},{"t":"rect","p":[132,222.2,21,35.8],"c":"force3","r":1},{"t":"text","p":[169.5,274],"s":"Be","c":"muted","size":11},{"t":"text","p":[169.5,252],"s":"×","c":"force4","size":13},{"t":"text","p":[196.5,274],"s":"B","c":"muted","size":11},{"t":"rect","p":[186,241.8,21,16.2],"c":"force3","r":1},{"t":"text","p":[223.5,274],"s":"C","c":"muted","size":11},{"t":"rect","p":[213,184.9,21,73.1],"c":"force3","r":1},{"t":"text","p":[250.5,274],"s":"N","c":"muted","size":11},{"t":"text","p":[250.5,252],"s":"×","c":"force4","size":13},{"t":"text","p":[277.5,274],"s":"O","c":"muted","size":11},{"t":"rect","p":[267,173.4,21,84.6],"c":"force3","r":1},{"t":"text","p":[304.5,274],"s":"F","c":"muted","size":11},{"t":"rect","p":[294,61.1,21,196.9],"c":"force3","r":1},{"t":"text","p":[331.5,274],"s":"Ne","c":"muted","size":11},{"t":"text","p":[331.5,252],"s":"×","c":"force4","size":13},{"t":"text","p":[358.5,274],"s":"Na","c":"muted","size":11},{"t":"rect","p":[348,226.3,21,31.7],"c":"force3","r":1},{"t":"text","p":[385.5,274],"s":"Mg","c":"muted","size":11},{"t":"text","p":[385.5,252],"s":"×","c":"force4","size":13},{"t":"text","p":[412.5,274],"s":"Al","c":"muted","size":11},{"t":"rect","p":[402,232.9,21,25.1],"c":"force3","r":1},{"t":"text","p":[439.5,274],"s":"Si","c":"muted","size":11},{"t":"rect","p":[429,177.5,21,80.5],"c":"force3","r":1},{"t":"text","p":[466.5,274],"s":"P","c":"muted","size":11},{"t":"rect","p":[456,214.8,21,43.2],"c":"force3","r":1},{"t":"text","p":[493.5,274],"s":"S","c":"muted","size":11},{"t":"rect","p":[483,137.8,21,120.2],"c":"force3","r":1},{"t":"text","p":[520.5,274],"s":"Cl","c":"muted","size":11},{"t":"rect","p":[510,48.8,21,209.2],"c":"force3","r":1},{"t":"text","p":[547.5,274],"s":"Ar","c":"muted","size":11},{"t":"text","p":[547.5,252],"s":"×","c":"force4","size":13},{"t":"text","p":[574.5,274],"s":"K","c":"muted","size":11},{"t":"rect","p":[564,229,21,29],"c":"force3","r":1},{"t":"text","p":[601.5,274],"s":"Ca","c":"muted","size":11},{"t":"rect","p":[591,256.5,21,1.5],"c":"force3","r":1},{"t":"text","p":[304.5,55.1],"s":"328","c":"ax","size":10},{"t":"text","p":[520.5,42.8],"s":"349","c":"ax","size":10},{"t":"text","p":[493.5,131.8],"s":"200","c":"ax","size":10},{"t":"text","p":[277.5,167.4],"s":"141","c":"ax","size":10},{"t":"text","p":[223.5,178.9],"s":"122","c":"ax","size":10},{"t":"text","p":[439.5,171.5],"s":"134","c":"ax","size":10},{"t":"text","p":[355,92],"s":"× : anion not stable","c":"force4","size":12,"a":"start"}]}
---
The electron affinities of the elements from hydrogen to calcium. The halogens have the highest values; for the noble gases, for beryllium, magnesium and nitrogen the anion is not stable, and the added electron detaches spontaneously.
:::

The trend is less regular than that of the ionisation energies, but the configuration explains it element by element.

- The **halogens** have the highest affinities, because the captured electron completes the $p$ sublevel and the resulting ion has the configuration of a noble gas. Chlorine holds the record for the whole table, $349\un{kJ/mol}$, equal to $3.613\un{eV}$ per atom.
- **Fluorine**, with $328\un{kJ/mol}$, has a smaller affinity than chlorine. Its $n=2$ shell is very compact, and the added electron undergoes a strong repulsion from the other seven; in the $n=3$ shell of chlorine the electrons have more space. The same happens between oxygen, $141\un{kJ/mol}$, and sulfur, $200\un{kJ/mol}$.
- In the **noble gases** the added electron would have to enter the next shell, where the effective charge is almost zero, and no stable anion forms. **Beryllium** and **magnesium** too, with a complete $s$ sublevel, do not retain an extra electron, which would have to occupy a $p$ orbital of higher energy.
- **Nitrogen** has a half-filled $2p$ sublevel, and the fourth electron would have to pair with one of the three already present, as in oxygen. With the effective charge of nitrogen the additional repulsion prevails, and the anion $\mathrm{N^-}$ dissociates spontaneously. Carbon, which can accommodate the new electron in an empty $2p$ orbital, has instead an affinity of $122\un{kJ/mol}$.

Adding a second electron to an ion that is already negative always requires energy, because the electron is repelled by the charge of the ion. For the reaction $\mathrm{O^-(g)}+e^-\to\mathrm{O^{2-}(g)}$ about $744\un{kJ/mol}$ are needed: the isolated oxide ion is not stable, and its existence in crystals such as $\mathrm{MgO}$ depends entirely on the attraction of the surrounding positive ions.

::: esempio A pair of gaseous ions
Calculate the energy needed to transform one mole of sodium atoms and one of chlorine atoms, both gaseous, into one mole of $\mathrm{Na^+}$ ions and one of $\mathrm{Cl^-}$ ions, also gaseous and far from one another.

The process breaks down into two steps: the ionisation of sodium, which requires $496\un{kJ/mol}$, and the capture of the electron by chlorine, which releases $349\un{kJ/mol}$. The balance is
$$\Delta E=496-349=+147\un{kJ/mol}.$$
The transfer of an electron from sodium to chlorine, considered by itself, costs energy even for the most favourable pair imaginable, an alkali metal and a halogen. Sodium chloride exists because the ions, once formed, attract one another and arrange themselves in a crystal, releasing much more energy than was spent: this is the subject of the chapter [Ionic bonding and electrostatic interactions](unit:chemistry-06).
:::

## Electronegativity {#elettronegativita}

Ionisation energy and electron affinity are properties of isolated atoms. Chemistry is often interested in a different quantity, the tendency of an atom **bound in a molecule** to attract the bonding electrons towards itself. Linus Pauling called it **electronegativity** in 1932 and built a scale of it from bond energies: in a molecule $\mathrm{A{-}B}$ with atoms of different electronegativity, the bond is stronger than the average of the $\mathrm{A{-}A}$ and $\mathrm{B{-}B}$ bonds, and the excess grows with the difference in electronegativity. The scale is relative and dimensionless; in Allred’s revision of 1961 it runs from $0.79$ for caesium to $3.98$ for fluorine.

| Second period | $\chi$ | Third period | $\chi$ |
|---|---|---|---|
| Li | $0.98$ | Na | $0.93$ |
| Be | $1.57$ | Mg | $1.31$ |
| B | $2.04$ | Al | $1.61$ |
| C | $2.55$ | Si | $1.90$ |
| N | $3.04$ | P | $2.19$ |
| O | $3.44$ | S | $2.58$ |
| F | $3.98$ | Cl | $3.16$ |

Hydrogen, which finds no place in these columns, has an electronegativity of $2.20$, slightly less than carbon.

Electronegativity grows along a period and decreases down a group, like the ionisation energy and for the same reasons. The most electronegative elements, fluorine, oxygen, nitrogen and chlorine, are found at the top right; the least electronegative, the heavy alkali metals, at the bottom left.

In 1934 Robert Mulliken proposed a definition that links electronegativity directly to atomic properties: the average of ionisation energy and electron affinity,

$$\chi_\mathrm{M}=\frac{I_1+E_\mathrm{ae}}{2}.$$

The idea is intuitive: an atom attracts electrons if it holds its own firmly, large $I_1$, and if it readily accepts those of others, large $E_\mathrm{ae}$. With the data in this chapter we obtain, in electronvolts, $10.41$ for fluorine, $8.29$ for chlorine, $7.54$ for oxygen, $7.18$ for hydrogen, $6.26$ for carbon, $3.00$ for lithium, $2.84$ for sodium and $2.42$ for potassium. The order coincides with that of the Pauling scale, even though the numbers, expressed in another unit, are different. The difference in electronegativity between two bonded atoms determines how polar the bond is, and will be a central tool in the chapters on bonding.

## Periodicity and chemical behaviour {#chimica}

The trends in atomic properties translate into trends in chemical behaviour. **Metallic character**, the tendency to give up electrons to form cations, is greatest where the ionisation energy is smallest, that is, at the bottom left, and decreases upwards and to the right. The alkali metals offer the most spectacular demonstration: lithium reacts with water quietly, sodium vigorously, potassium so rapidly that the hydrogen produced catches fire, rubidium and caesium explosively.

Oxides too follow the table. The oxides of the metals of groups $1$ and $2$, such as $\mathrm{Na_2O}$ and $\mathrm{MgO}$, react with water to give hydroxides and are **basic**; the oxides of non-metals, such as $\mathrm{SO_3}$ and $\mathrm{P_4O_{10}}$, react with water to give acids and are **acidic**; aluminium oxide, $\mathrm{Al_2O_3}$, reacts with both acids and bases and is **amphoteric**. Along the third period we pass continuously from one behaviour to the other, following the increase in electronegativity.

A less obvious regularity is the **diagonal relationship**: lithium and magnesium, beryllium and aluminium, boron and silicon, which lie diagonally in the table, have notable chemical similarities. Moving one place to the right the charge of the ions increases, moving one place down their size grows, and the two effects compensate for each other. The ion $\mathrm{Li^+}$ has radius $76\un{pm}$ and the ion $\mathrm{Mg^{2+}}$ $72\un{pm}$: lithium, alone among the alkali metals, forms a nitride with nitrogen, $\mathrm{Li_3N}$, like magnesium, $\mathrm{Mg_3N_2}$.

::: quotidiano Why sodium is kept in paraffin
In laboratories metallic sodium is kept immersed in a liquid hydrocarbon, often paraffin oil. With an ionisation energy of only $496\un{kJ/mol}$, sodium gives up its $3s$ electron to almost everything it meets: the oxygen and moisture of the air cover a freshly cut surface, shiny as silver, with a dull layer of oxide and hydroxide within a few seconds. Potassium, with an even lower ionisation energy, requires greater precautions, because in the long run it can form superoxides and peroxides on its surface that are able to explode when the metal is cut.
:::

## Common mistakes {#errori}

::: errore The 4s electrons removed last
Since the $4s$ orbital fills before the $3d$, we are tempted to conclude that it is always lower in energy and that, on ionisation, it is emptied last. The opposite happens: transition metals first lose the $4s$ electrons. The Madelung order holds for neutral atoms and says nothing about ions, in which the $3d$ orbitals fall below the $4s$. The configuration of $\mathrm{Fe^{3+}}$ is $[\mathrm{Ar}]\,3d^5$; writing $[\mathrm{Ar}]\,3d^3\,4s^2$ is wrong.
:::

::: errore More electrons, larger atom
Fluorine has nine electrons and lithium three, yet the covalent radius of fluorine, $57\un{pm}$, is less than half that of lithium, $128\un{pm}$. Along a period the size is decided by the effective charge acting on the outer shell, which grows, and by the value of $n$, which remains the same. The number of electrons counts only when the occupied shell changes.
:::

::: errore Perfect screening
A quick estimate assigns to the outer electron of sodium an effective charge equal to $1$, as if the ten inner electrons exactly cancelled ten charges of the nucleus. The measured energies instead give about $1.8$ for the $3s$ electron, because the orbital penetrates into the core. The screening is almost perfect only for orbitals that remain entirely outside, such as the $3d$ of sodium.
:::

::: errore Electron affinity and electronegativity
Electron affinity is an energy measured on an isolated atom in the gas phase, with a precise value and unit of measurement. Electronegativity describes an atom bound in a molecule, is derived indirectly and is expressed on a conventional scale without units. The two quantities follow similar trends, and Mulliken’s definition links them, but fluorine, which has the highest electronegativity, has a smaller electron affinity than chlorine.
:::

::: errore The sign in the tables
Comparing different tables we find for the electron affinity of chlorine both $+349$ and $-349\un{kJ/mol}$. The first value is the energy released, the second the change in energy of the system: it is the same measurement with two opposite conventions. Using values from different tables without checking the convention leads to sign errors in the energy cycles of the next chapter.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- The periodic table orders the elements by atomic number $Z$, the charge of the nucleus measured by Moseley with X-rays; the properties of the elements are periodic functions of $Z$.
- In atoms with many electrons the inner electrons screen the nucleus; the electron feels an effective charge $Z_\mathrm{eff}=Z-S$.
- The more penetrating orbitals have lower energy: for the same $n$, $ns<np<nd<nf$. Orbitals are filled in order of increasing $n+l$, according to the Pauli principle and Hund’s rule.
- The outer configuration determines the group and the block: $s$, $p$, $d$, $f$. Transition ions first lose the $ns$ electrons.
- Unpaired electrons make a species paramagnetic, with a spin-only moment $\mu=\sqrt{n(n+2)}\,\mu_\mathrm{B}$.
- The atomic radius decreases along a period and increases down a group; cations are smaller and anions larger than the atoms; in an isoelectronic series the radius decreases as $Z$ grows.
- The ionisation energy grows along a period and decreases down a group, with irregularities between groups $2$ and $13$ and between groups $15$ and $16$; the large jump between successive energies separates the valence electrons from those of the core.
- Electron affinity is greatest for the halogens; electronegativity grows towards fluorine, at the top right.
:::

## Glossary {#glossario}

- **Periodic law**: the properties of the elements repeat periodically as the atomic number grows.
- **Atomic number** ($Z$): number of protons in the nucleus, equal to the nuclear charge in units of $e$.
- **Period**: row of the periodic table; its number is the maximum value of $n$ in the configuration.
- **Group**: column of the periodic table; the elements of a group have the same outer configuration.
- **Block**: region of the table in which the same type of orbital is filled, $s$, $p$, $d$ or $f$.
- **Orbital approximation**: description of an atom with many electrons in which each electron occupies an orbital in the average field of the nucleus and the other electrons.
- **Screening**: reduction of the attraction of the nucleus on an electron due to the other electrons, in particular the inner ones.
- **Penetration**: presence of an outer electron close to the nucleus, inside the cloud of the inner electrons.
- **Effective nuclear charge** ($Z_\mathrm{eff}$): net positive charge experienced on average by an electron.
- **Electron configuration**: distribution of the electrons of an atom or ion among the orbitals.
- **Aufbau principle**: construction of the ground-state configuration by filling the orbitals in order of increasing energy.
- **Hund’s rule**: in orbitals of the same energy electrons arrange themselves with the maximum number of parallel spins.
- **Core**: set of the inner electrons, indicated by the symbol of the preceding noble gas.
- **Valence electrons**: electrons of the outermost shell, and for transition metals also the $d$ electrons being filled.
- **Isoelectronic species**: atoms or ions with the same number of electrons.
- **Paramagnetism**: attraction towards a magnetic field due to unpaired electrons.
- **Diamagnetism**: weak repulsion from a magnetic field, characteristic of species with all their electrons paired.
- **Covalent radius**: half the distance between two equal nuclei joined by a single covalent bond.
- **Ionic radius**: radius assigned to an ion on the basis of the distances between ions in crystals.
- **Lanthanoid contraction**: progressive decrease of the radii along the series of the lanthanoids, due to the poor screening of the $4f$ electrons.
- **Ionisation energy** ($I$): minimum energy to remove an electron from a gaseous atom or ion.
- **Electron affinity** ($E_\mathrm{ae}$): energy released when a gaseous atom captures an electron.
- **Electronegativity** ($\chi$): tendency of a bound atom to attract the bonding electrons.
- **Diagonal relationship**: chemical similarity between elements in a diagonal position in the table, such as lithium and magnesium.

## Exercises {#esercizi}

Useful data: $R_\infty hc=13.606\un{eV}$; $1\un{eV}$ per atom $=96.485\un{kJ/mol}$; $hc=1239.84\un{eV\,nm}$; $1\un{cm^{-1}}$ corresponds to $1.2398\times10^{-4}\un{eV}$; $1\un{E_h}=27.211\un{eV}$; $M(\mathrm{Na})=22.990\un{g/mol}$. The ionisation energies, electron affinities and radii needed are found in the text of the chapter.

::: esercizio Three configurations [base]
Write the ground-state electron configuration of sulfur ($Z=16$), calcium ($Z=20$) and bromine ($Z=35$), with the core notation, and state the number of unpaired electrons.
>>> soluzione
$\mathrm{S}$: $[\mathrm{Ne}]\,3s^2\,3p^4$, two unpaired electrons. $\mathrm{Ca}$: $[\mathrm{Ar}]\,4s^2$, none. $\mathrm{Br}$: $[\mathrm{Ar}]\,3d^{10}\,4s^2\,4p^5$, one.
:::

::: esercizio Impossible configurations [base]
Which of the following configurations are impossible, which describe an excited state and which a ground state? (a) $1s^2\,2s^2\,2p^7$; (b) $1s^2\,2s^3$; (c) $1s^2\,2s^2\,2p^6\,3s^1\,3p^1$; (d) $1s^2\,2s^2\,2d^1$.
>>> soluzione
(a) Impossible: a $p$ sublevel contains at most six electrons. (b) Impossible: the $2s$ orbital contains at most two. (c) Possible: it is an excited state of magnesium, whose ground state is $[\mathrm{Ne}]\,3s^2$. (d) Impossible: for $n=2$ we have $l\le1$, and the $2d$ sublevel does not exist.
:::

::: esercizio From the configuration to the box [base]
Identify the period, group and element corresponding to the outer configurations $4s^2\,4p^3$, $5s^1$ and $3d^5\,4s^2$.
>>> soluzione
$4s^2\,4p^3$: fourth period, group $15$, arsenic. $5s^1$: fifth period, group $1$, rubidium. $3d^5\,4s^2$: fourth period, group $7$, manganese.
:::

::: esercizio Ordering by size [base]
Order sodium, magnesium, potassium and sulfur by increasing covalent radius, giving reasons for the answer, and compare the order with the values of Cordero and co-workers.
>>> soluzione
Sulfur is on the right in the third period, where $Z_\mathrm{eff}$ is large; magnesium comes before it, sodium is the largest of the period; potassium lies one period further down. Order: $\mathrm{S}<\mathrm{Mg}<\mathrm{Na}<\mathrm{K}$, with radii $105$, $141$, $166$ and $203\un{pm}$.
:::

::: esercizio Isoelectronic series [base]
Among the species $\mathrm{Cl^-}$, $\mathrm{K^+}$, $\mathrm{Na^+}$, $\mathrm{Ca^{2+}}$, $\mathrm{F^-}$ and $\mathrm{S^{2-}}$, which are isoelectronic with argon and which with neon?
>>> soluzione
Argon has $18$ electrons: isoelectronic with it are $\mathrm{Cl^-}$ ($17+1$), $\mathrm{K^+}$ ($19-1$), $\mathrm{Ca^{2+}}$ ($20-2$) and $\mathrm{S^{2-}}$ ($16+2$). With neon, $10$ electrons, the isoelectronic species are $\mathrm{Na^+}$ and $\mathrm{F^-}$.
:::

::: esercizio Slater for oxygen and fluorine [base]
Use Slater’s rules to calculate the effective charge of a $2p$ electron of oxygen and of fluorine.
>>> soluzione
Oxygen, $1s^2\,2s^2\,2p^4$: $S=5\times0.35+2\times0.85=3.45$, $Z_\mathrm{eff}=8-3.45=4.55$. Fluorine, $1s^2\,2s^2\,2p^5$: $S=6\times0.35+2\times0.85=3.80$, $Z_\mathrm{eff}=9-3.80=5.20$.
:::

::: esercizio Ionising one gram of sodium [base]
How much energy is needed to ionise all the atoms contained in $1.00\un{g}$ of gaseous sodium? The first ionisation energy of sodium is $5.139\un{eV}$ per atom.
>>> soluzione
In molar units $I_1=5.139\times96.485\un{kJ/mol}$, about $495.8\un{kJ/mol}$. The moles are $1.00/22.990\simeq0.0435\un{mol}$, and the energy is $0.0435\times495.8\un{kJ}\simeq21.6\un{kJ}$.
:::

::: esercizio Unpaired electrons [medio]
Write the configuration of the ions $\mathrm{Mn^{2+}}$, $\mathrm{Ni^{2+}}$, $\mathrm{Cu^+}$ and $\mathrm{V^{3+}}$, say which are paramagnetic and calculate their spin-only moment.
>>> soluzione
The $4s$ electrons are removed first. $\mathrm{Mn^{2+}}$: $[\mathrm{Ar}]\,3d^5$, five unpaired, $\mu=5.92\,\mu_\mathrm{B}$. $\mathrm{Ni^{2+}}$: $[\mathrm{Ar}]\,3d^8$, two unpaired, $2.83\,\mu_\mathrm{B}$. $\mathrm{Cu^+}$: $[\mathrm{Ar}]\,3d^{10}$, diamagnetic. $\mathrm{V^{3+}}$: $[\mathrm{Ar}]\,3d^2$, two unpaired, $2.83\,\mu_\mathrm{B}$.
:::

::: esercizio Copper and its ions [medio]
Write the configurations of $\mathrm{Cu}$, $\mathrm{Cu^+}$ and $\mathrm{Cu^{2+}}$. Which of the three species has colourless compounds, and why?
>>> soluzione
$\mathrm{Cu}$: $[\mathrm{Ar}]\,3d^{10}\,4s^1$, one of the exceptions to the Madelung order. $\mathrm{Cu^+}$: $[\mathrm{Ar}]\,3d^{10}$, diamagnetic. $\mathrm{Cu^{2+}}$: $[\mathrm{Ar}]\,3d^9$, one unpaired electron, $\mu=1.73\,\mu_\mathrm{B}$. The compounds of $\mathrm{Cu^+}$, with a complete $3d$ sublevel, are usually colourless like those of $\mathrm{Zn^{2+}}$; those of $\mathrm{Cu^{2+}}$, with one free place in the $3d$ sublevel, are coloured, such as hydrated copper sulfate, which is blue.
:::

::: esercizio Recognising the group [medio]
The first four ionisation energies of an element of the second period are $900$, $1757$, $14{,}849$ and $21{,}007\un{kJ/mol}$. Which element is it?
>>> soluzione
The ratios between consecutive energies are about $1.95$, $8.45$ and $1.41$. The jump falls between the second and the third: the atom has two valence electrons and belongs to group $2$. In the second period it is beryllium, $1s^2\,2s^2$; the third ionisation attacks the $1s$ shell.
:::

::: esercizio A metal from its X-rays [medio]
A sample emits a $\mathrm{K}\alpha_1$ line of $6930\un{eV}$. Identify the element with Moseley’s law and calculate the wavelength of the line.
>>> soluzione
$Z-1\simeq\sqrt{6930/10.20}\simeq26.1$, hence $Z\simeq27$: cobalt. The wavelength is $\lambda=hc/E$, that is, $1239.84/6930\un{nm}\simeq0.179\un{nm}$.
:::

::: esercizio Moseley for nickel [medio]
Use the formula $E\simeq\tfrac34\,R_\infty hc\,(Z-1)^2$ to predict the energy of the $\mathrm{K}\alpha$ line of nickel ($Z=28$) and compare it with the measured value of $7478\un{eV}$.
>>> soluzione
$E\simeq0.75\times13.606\times27^2\un{eV}\simeq7439\un{eV}$. The prediction is lower than the measured value by about $39\un{eV}$, or $0.5\%$: the actual screening is slightly less than one unit.
:::

::: esercizio The effective charge of potassium [medio]
The first ionisation energy of potassium is $4.341\un{eV}$. Derive the effective charge that, inserted into the hydrogen-like formula with $n=4$, reproduces this value, and compare it with Slater’s estimate.
>>> soluzione
From $I_1=R_\infty hc\,Z_\mathrm{eff}^2/n^2$ we derive $Z_\mathrm{eff}=n\sqrt{I_1/R_\infty hc}$, and with $n=4$ we obtain $4\sqrt{4.341/13.606}\simeq2.26$. With Slater’s rules, $S=8\times0.85+10\times1.00=16.80$ and $Z_\mathrm{eff}=19-16.80=2.20$: the two estimates are close.
:::

::: esercizio The 3p level of sodium [medio]
In sodium the $3p$ level lies, on average, $16{,}968\un{cm^{-1}}$ above the ground level $3s$, and the ionisation limit $41{,}449\un{cm^{-1}}$ above it. Calculate the binding energy of a $3p$ electron in electronvolts and the corresponding effective charge.
>>> soluzione
The binding energy is $(41{,}449-16{,}968)\un{cm^{-1}}=24{,}481\un{cm^{-1}}$, that is, $24{,}481\times1.2398\times10^{-4}\un{eV}\simeq3.035\un{eV}$. With $n=3$, $Z_\mathrm{eff}=3\sqrt{3.035/13.606}\simeq1.42$, between the value $1.84$ of the $3s$ electron and the value $1.00$ of the $3d$ electron.
:::

::: esercizio Mulliken for lithium and fluorine [medio]
Calculate the Mulliken electronegativity of lithium ($I_1=5.392\un{eV}$, $E_\mathrm{ae}=0.618\un{eV}$) and of fluorine ($I_1=17.423\un{eV}$, $E_\mathrm{ae}=3.401\un{eV}$), and compare their ratio with that of the Pauling values.
>>> soluzione
$\chi_\mathrm{M}(\mathrm{Li})=(5.392+0.618)/2\simeq3.00\un{eV}$; $\chi_\mathrm{M}(\mathrm{F})=(17.423+3.401)/2\simeq10.41\un{eV}$. The ratio is about $3.47$; with the Pauling values, $3.98/0.98\simeq4.06$. The two scales agree on the order and differ in proportion, because they are not linked by a simple constant.
:::

::: esercizio Helium with the variational method [avanzato]
In the in-depth section on helium the energy, in hartrees, is $E(\zeta)=\zeta^2-\tfrac{27}{8}\zeta$. Find the value of $\zeta$ that makes it smallest, the corresponding energy in electronvolts and the first ionisation energy deduced from it, knowing that the ion $\mathrm{He^+}$ has energy $-54.42\un{eV}$. Compare with the measured value of $24.59\un{eV}$.
>>> soluzione
$\mathrm{d}E/\mathrm{d}\zeta=2\zeta-\tfrac{27}{8}=0$ gives $\zeta=27/16=1.6875$ and $E=-\zeta^2=-2.848\un{E_h}\simeq-77.49\un{eV}$. The estimated ionisation energy is $77.49-54.42\simeq23.07\un{eV}$, about $6\%$ less than the measured value. The error in the total energy is less than $2\%$, but it is all concentrated in the small difference that gives the ionisation energy.
:::

::: esercizio Lithium according to Slater [avanzato]
Estimate the first ionisation energy of lithium by inserting Slater’s effective charge into the hydrogen-like formula, and compare it with the measured value, $5.392\un{eV}$. Which effective charge would reproduce the measurement exactly?
>>> soluzione
For the $2s$ electron, $S=2\times0.85=1.70$ and $Z_\mathrm{eff}=1.30$. The estimate is $13.606\times1.30^2/4\un{eV}\simeq5.75\un{eV}$, about $7\%$ more than the measured value. To reproduce the measurement we would need $Z_\mathrm{eff}=2\sqrt{5.392/13.606}\simeq1.26$.
:::

::: esercizio The ions of lithium [avanzato]
The ion $\mathrm{Li^{2+}}$ has a single electron. Calculate its ionisation energy with the hydrogen-like formula and compare it with the measured value, $122.45\un{eV}$. The second ionisation energy of lithium, that is, that of $\mathrm{Li^+}$, is instead $75.64\un{eV}$: what effective charge acts on each of the two $1s$ electrons of $\mathrm{Li^+}$?
>>> soluzione
For a hydrogen-like ion with $Z=3$ and $n=1$, $I=9\times13.606\un{eV}\simeq122.45\un{eV}$, in agreement with the measurement. For $\mathrm{Li^+}$, $Z_\mathrm{eff}=\sqrt{75.64/13.606}\simeq2.36$: each electron screens the other by about $0.64$ units of charge. Slater’s rules, with screening $0.30$, would give $Z_\mathrm{eff}=2.70$ and an energy of about $99\un{eV}$, much higher than the measurement.
:::

::: esercizio The lanthanoid contraction [avanzato]
The ionic radius passes from $103\un{pm}$ for $\mathrm{La^{3+}}$ to $86\un{pm}$ for $\mathrm{Lu^{3+}}$. Calculate the percentage decrease and the average one for each element of the series, and compare it with the increase in radius between $\mathrm{K^+}$, $138\un{pm}$, and $\mathrm{Rb^+}$, $152\un{pm}$, which differ by one period.
>>> soluzione
The decrease is $17\un{pm}$, $16.5\%$ of $103\un{pm}$, spread over $14$ steps: about $1.2\un{pm}$ per element. Going down one period in group $1$ the radius increases by $14\un{pm}$, a value comparable to the whole lanthanoid contraction. This is why the elements of the sixth period after lutetium have sizes almost equal to those of their counterparts in the fifth.
:::

::: esercizio The molar volume of eka-silicon [avanzato]
From the values predicted by Mendeleev for eka-silicon, atomic mass $72$ and density $5.5\un{g/cm^3}$, calculate the predicted molar volume, and compare it with that of germanium, $M=72.630\un{g/mol}$ and $\rho=5.323\un{g/cm^3}$.
>>> soluzione
Predicted volume: $72/5.5\un{cm^3/mol}\simeq13.1\un{cm^3/mol}$. Real volume: $72.630/5.323\un{cm^3/mol}\simeq13.6\un{cm^3/mol}$. The prediction is about $4\%$ lower.
:::

::: esercizio Ionising an excited atom [avanzato]
A sodium atom absorbs a photon of the yellow line, of mean energy $2.104\un{eV}$, and passes to the $3p$ level. What is the longest wavelength of the light able to ionise it from this state? And from the ground state, with $I_1=5.139\un{eV}$?
>>> soluzione
From the state $3p$ the energy needed is $5.139-2.104=3.035\un{eV}$, that is, photons with $\lambda\le1239.84/3.035\un{nm}\simeq408.5\un{nm}$, violet light. From the ground state we need $\lambda\le1239.84/5.139\un{nm}\simeq241\un{nm}$, in the ultraviolet. Prior excitation with a laser tuned to the yellow line makes it possible to ionise sodium with visible light, a principle used in the selective laser ionisation of the elements.
:::

::: esercizio The cost of Mg³⁺ [avanzato]
With the ionisation energies of magnesium, $738$, $1451$ and $7733\un{kJ/mol}$, calculate the energy needed to form one mole of $\mathrm{Mg^{2+}(g)}$ ions and one mole of $\mathrm{Mg^{3+}(g)}$ ions from the gaseous atoms. Why is $\mathrm{Mg^{3+}}$ never met in compounds?
>>> soluzione
$\mathrm{Mg^{2+}}$: $738+1451=2189\un{kJ/mol}$. $\mathrm{Mg^{3+}}$: $2189+7733=9922\un{kJ/mol}$, about four and a half times more. The third electron belongs to the core $2p^6$, and the additional energy cannot be compensated for by the interactions between ions in any compound.
:::

::: esercizio A cobalt ion [avanzato]
The magnetic moment measured for a cobalt ion in a compound is $3.9\,\mu_\mathrm{B}$. Assuming that the spin-only formula holds and that the electrons are arranged with the maximum number of parallel spins, is it $\mathrm{Co^{2+}}$ or $\mathrm{Co^{3+}}$?
>>> soluzione
Cobalt is $[\mathrm{Ar}]\,3d^7\,4s^2$. $\mathrm{Co^{2+}}$ is $3d^7$: with five orbitals and seven electrons, three remain unpaired, and $\mu=\sqrt{15}\,\mu_\mathrm{B}\simeq3.87\,\mu_\mathrm{B}$. $\mathrm{Co^{3+}}$ is $3d^6$, with four unpaired and $4.90\,\mu_\mathrm{B}$. The measurement indicates $\mathrm{Co^{2+}}$.
:::

::: esercizio Gaseous ions of potassium and fluorine [avanzato]
Calculate the energy needed to form one mole of $\mathrm{K^+(g)}$ ions and one of $\mathrm{F^-(g)}$ ions from one mole of gaseous atoms of each element. The first ionisation energy of potassium is $4.341\un{eV}$, the electron affinity of fluorine $3.401\un{eV}$.
>>> soluzione
In $\mathrm{kJ/mol}$: $4.341\times96.485\simeq418.8$ and $3.401\times96.485\simeq328.2$. The balance is $418.8-328.2\simeq+90.6\un{kJ/mol}$. Even for the pair formed by an alkali metal with a low ionisation energy and the most electronegative halogen the isolated transfer of the electron costs energy; the stability of solid potassium fluoride comes from the lattice energy.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 8-9–8-11, 9-1–9-6 and 10-3; the electron configurations have been checked against table D.1 in its appendix. The numerical data come from the following sources.

1. A. Kramida, Yu. Ralchenko, J. Reader and NIST ASD Team, *NIST Atomic Spectra Database*: first ionisation energies of the elements and successive ionisation energies; for sodium, energy levels from the NIST *Handbook of Basic Atomic Spectroscopic Data*.
2. Electron affinities: experimental values from laser photodetachment measurements, as collected in the review by T. Andersen, *Atomic negative ions: structure, dynamics and collisions*, Physics Reports 394 (2004) 157, and in the reference tables derived from it; second affinity of oxygen from the same collections.
3. J. C. Slater, *Atomic Shielding Constants*, Physical Review 36 (1930) 57; E. Clementi and D. L. Raimondi, *Atomic Screening Constants from SCF Functions*, Journal of Chemical Physics 38 (1963) 2686.
4. B. Cordero and co-workers, *Covalent radii revisited*, Dalton Transactions (2008) 2832: covalent radii. R. D. Shannon, Acta Crystallographica A32 (1976) 751: ionic radii. Metallic radii of zirconium and hafnium and radii of the lanthanoid ions from current tables of inorganic chemistry.
5. A. C. Thompson and co-workers, *X-Ray Data Booklet*, Lawrence Berkeley National Laboratory, 2009: energies of the $\mathrm{K}\alpha_1$ lines and binding energies of the electrons of neon.
6. L. Pauling, Journal of the American Chemical Society 54 (1932) 3570, and A. L. Allred, Journal of Inorganic and Nuclear Chemistry 17 (1961) 215: electronegativity scale; R. S. Mulliken, Journal of Chemical Physics 2 (1934) 782.
7. P. J. Mohr, D. B. Newell, B. N. Taylor, E. Tiesinga, *CODATA Recommended Values of the Fundamental Physical Constants: 2022*: Rydberg energy, hartree, unit conversions. CIAAW, standard atomic weights: atomic masses quoted in the text.
8. For the history, D. I. Mendeleev (1869 and 1871), J. L. Meyer (1870), C. Winkler (1886), H. G. J. Moseley, Philosophical Magazine 26 (1913) 1024 and 27 (1914) 703, D. Coster and G. de Hevesy (1923), and current historical reconstructions for Döbereiner, Newlands, Lecoq de Boisbaudran and Nilson. The properties of germanium measured by Winkler are reported in the scientific chronicles of 1886.
