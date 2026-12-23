---
id: m01
titolo: Inside the atom
sottotitolo: Protons, neutrons and electrons, atomic number and mass number, isotopes and ions, with the wind of the star arriving on the ground of {{pianeta}}
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: protons, neutrons and electrons; atomic number and mass number; nuclide notation; isotopes; ions; sizes of the atom and of the nucleus; nuclear model; isotopic fractionation
fonti: E. Tiesinga, P. J. Mohr, D. B. Newell, B. N. Taylor, CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; R. H. Petrucci, F. G. Herring, J. D. Madura, C. Bissonnette, General Chemistry, 11th edition, Pearson, 2017, chapter 2; Book of the galaxy, chapter “Atoms, isotopes and average mass”
c-rn: 1.2*28^(1/3)
c-ra: 111
c-rat: ra*1000/rn
c-vrat: rat^3
c-sc: rat/100
c-mn: 28*1.66054e-27
c-rho: mn/(4/3*pi*(rn*1e-15)^3)
c-fsw: 1/a^2
---
## Matteo’s question {#domanda}

On his first day in the analysis laboratory of {{colonia}}, Matteo Brizzi watches Ingrid Solheim as she prepares a regolith sample for the mass spectrometer. The sample is a handful of grey dust collected a few steps from the dome. Ingrid explains that that dust contains atoms that came from the star, carried by the stellar wind and driven into the grains. Matteo asks how one can tell an atom that came from the star from an atom that was already in the rock, if they are atoms of the same element. The answer requires looking inside the atom: atoms of the same element can have different masses, and their proportions depend on where they come from.

This chapter describes the constituents of the atom, the numbers that identify it and the two most important variants of a neutral atom: isotopes, which differ in the nucleus, and ions, which differ in the number of electrons.

## Three particles {#particelle}

Every atom is formed of an extremely small nucleus, where almost all the mass is concentrated, surrounded by electrons. The nucleus contains two types of particles, protons and neutrons, called together nucleons. Their main properties are summed up in the table.

| Particle | Charge | Mass (kg) | Mass (u) |
|---|---:|---:|---:|
| Proton | $+e$ | $1.6726\cdot10^{-27}$ | 1.00728 |
| Neutron | 0 | $1.6749\cdot10^{-27}$ | 1.00866 |
| Electron | $-e$ | $9.109\cdot10^{-31}$ | 0.000549 |

The elementary charge $e$ is exactly $1.602176634\cdot10^{-19}$ coulombs, a value fixed in 2019 with the redefinition of the units of the International System. Proton and electron have equal and opposite charges; the neutron is neutral. The mass of the proton and that of the neutron are almost equal, and about 1836 times that of the electron. The atomic mass unit $u$, used in the last column, is one twelfth of the mass of a carbon-12 atom and is about $1.66054\cdot10^{-27}$ kilograms: protons and neutrons have a mass close to one unit.

::: figura libro-atomo
{"w":660,"h":290,"items":[{"t":"circle","p":[320,140,110],"c":"muted"},{"t":"text","p":[320,40],"s":"electron cloud, radius about 10⁻¹⁰ m","c":"ax","size":12},{"t":"circle","p":[258.3,79.9,1.6],"c":"force2"},{"t":"circle","p":[347.2,46.8,1.6],"c":"force2"},{"t":"circle","p":[313.9,44.2,1.6],"c":"force2"},{"t":"circle","p":[387.1,152.4,1.6],"c":"force2"},{"t":"circle","p":[395.5,111.9,1.6],"c":"force2"},{"t":"circle","p":[347.3,120.4,1.6],"c":"force2"},{"t":"circle","p":[271.3,149.6,1.6],"c":"force2"},{"t":"circle","p":[247.1,119.4,1.6],"c":"force2"},{"t":"circle","p":[366.4,143.8,1.6],"c":"force2"},{"t":"circle","p":[302.4,234.1,1.6],"c":"force2"},{"t":"circle","p":[323.9,100.2,1.6],"c":"force2"},{"t":"circle","p":[330.9,104.4,1.6],"c":"force2"},{"t":"circle","p":[293.7,116.1,1.6],"c":"force2"},{"t":"circle","p":[413.3,141,1.6],"c":"force2"},{"t":"circle","p":[331.7,184.9,1.6],"c":"force2"},{"t":"circle","p":[412.8,129.7,1.6],"c":"force2"},{"t":"circle","p":[296,235.1,1.6],"c":"force2"},{"t":"circle","p":[240.2,119.9,1.6],"c":"force2"},{"t":"circle","p":[347.2,233.1,1.6],"c":"force2"},{"t":"circle","p":[284.2,48.4,1.6],"c":"force2"},{"t":"circle","p":[362.9,106.2,1.6],"c":"force2"},{"t":"circle","p":[293.8,171.2,1.6],"c":"force2"},{"t":"circle","p":[335.6,160.2,1.6],"c":"force2"},{"t":"circle","p":[295.4,213.7,1.6],"c":"force2"},{"t":"circle","p":[402.3,141.8,1.6],"c":"force2"},{"t":"circle","p":[290.8,187.4,1.6],"c":"force2"},{"t":"circle","p":[348.9,77,1.6],"c":"force2"},{"t":"circle","p":[292.1,203.5,1.6],"c":"force2"},{"t":"circle","p":[313.3,117.1,1.6],"c":"force2"},{"t":"circle","p":[334.9,137.6,1.6],"c":"force2"},{"t":"circle","p":[319.9,48.1,1.6],"c":"force2"},{"t":"circle","p":[408.2,150.1,1.6],"c":"force2"},{"t":"circle","p":[269.3,196.7,1.6],"c":"force2"},{"t":"circle","p":[341.6,141.2,1.6],"c":"force2"},{"t":"circle","p":[361.1,228.7,1.6],"c":"force2"},{"t":"circle","p":[348.7,222.1,1.6],"c":"force2"},{"t":"circle","p":[407.7,98.5,1.6],"c":"force2"},{"t":"circle","p":[286.7,189.4,1.6],"c":"force2"},{"t":"circle","p":[233,126.4,1.6],"c":"force2"},{"t":"circle","p":[387.3,194.3,1.6],"c":"force2"},{"t":"circle","p":[347.1,51.3,1.6],"c":"force2"},{"t":"circle","p":[414.7,162.2,1.6],"c":"force2"},{"t":"circle","p":[369.1,171.6,1.6],"c":"force2"},{"t":"circle","p":[246.5,78.5,1.6],"c":"force2"},{"t":"circle","p":[268.5,221.2,1.6],"c":"force2"},{"t":"circle","p":[266.3,124.4,1.6],"c":"force2"},{"t":"circle","p":[302.8,178.5,1.6],"c":"force2"},{"t":"circle","p":[354,158.2,1.6],"c":"force2"},{"t":"circle","p":[282.8,47.4,1.6],"c":"force2"},{"t":"circle","p":[331.6,158.7,1.6],"c":"force2"},{"t":"circle","p":[392.8,133.9,1.6],"c":"force2"},{"t":"circle","p":[279.6,167.2,1.6],"c":"force2"},{"t":"circle","p":[244.5,89.4,1.6],"c":"force2"},{"t":"circle","p":[257.6,157.9,1.6],"c":"force2"},{"t":"circle","p":[409.9,172.8,1.6],"c":"force2"},{"t":"circle","p":[388.8,154.3,1.6],"c":"force2"},{"t":"circle","p":[339.1,109.3,1.6],"c":"force2"},{"t":"circle","p":[308.8,43.2,1.6],"c":"force2"},{"t":"circle","p":[259.4,75.1,1.6],"c":"force2"},{"t":"circle","p":[371.7,180.9,1.6],"c":"force2"},{"t":"circle","p":[374.4,214.1,1.6],"c":"force2"},{"t":"circle","p":[301.3,204.7,1.6],"c":"force2"},{"t":"circle","p":[412.3,139.6,1.6],"c":"force2"},{"t":"circle","p":[386.6,129.9,1.6],"c":"force2"},{"t":"circle","p":[234.8,146.3,1.6],"c":"force2"},{"t":"circle","p":[266.5,147.1,1.6],"c":"force2"},{"t":"circle","p":[288.5,161.8,1.6],"c":"force2"},{"t":"circle","p":[248.8,209.4,1.6],"c":"force2"},{"t":"circle","p":[396.7,120.2,1.6],"c":"force2"},{"t":"circle","p":[261.8,140.2,1.6],"c":"force2"},{"t":"circle","p":[315.8,136.5,5],"c":"force4"},{"t":"circle","p":[324.2,136.5,5],"c":"ax"},{"t":"circle","p":[320,143.5,5],"c":"force4"},{"t":"circle","p":[315.1,144.9,5],"c":"ax"},{"t":"circle","p":[324.9,144.9,5],"c":"force4"},{"t":"circle","p":[320,133,5],"c":"ax"},{"t":"arrow","p":[450,140,335,140],"c":"force","w":1.6,"head":7},{"t":"text","p":[458,128],"s":"nucleus, radius","c":"force","size":12,"a":"start"},{"t":"text","p":[458,144],"s":"about 10⁻¹⁵ m","c":"force","size":12,"a":"start"},{"t":"text","p":[458,162],"s":"(enlarged)","c":"muted","size":11,"a":"start"},{"t":"circle","p":[200,272,5],"c":"force4"},{"t":"text","p":[212,276],"s":"proton","c":"ax","size":11,"a":"start"},{"t":"circle","p":[300,272,5],"c":"ax"},{"t":"text","p":[312,276],"s":"neutron","c":"ax","size":11,"a":"start"},{"t":"circle","p":[400,272,2],"c":"force2"},{"t":"text","p":[410,276],"s":"electron","c":"ax","size":11,"a":"start"}]}
---
A representation of the atom that is not to scale. The nucleus, which contains protons and neutrons, has been enlarged thousands of times; drawn to scale with the electron cloud it would be an invisible point.
:::

## A minute nucleus {#dimensioni}

The nucleus has a radius of a few femtometres, that is millionths of a billionth of a metre. An empirical formula gives the radius of a nucleus with $A$ nucleons:

$$r \approx 1.2\un{fm}\cdot A^{1/3} .$$

For a nucleus of silicon-28, one of the commonest in the rocks of {{pianeta}}, the radius is about {{rn|2}} femtometres. The silicon atom, with its electrons, has instead a radius of about {{ra|0}} picometres: about {{rat|0}} times that of the nucleus. If the nucleus were a marble one centimetre in radius, the atom would be a sphere about {{sc|0}} metres in radius, and almost all its volume would be occupied by nothing but the moving electrons. The ratio between the volumes exceeds {{vrat}}.

The consequence is that the matter of the nucleus has an enormous density. The mass of a silicon-28 nucleus, about $4.65\cdot10^{-26}$ kilograms, divided by its volume gives about {{rho}} kilograms per cubic metre, hundreds of thousands of billions of times the density of water. Rocks have densities of a few thousand kilograms per cubic metre because their mass is concentrated in nuclei separated by spaces that are immense, compared with their size, and filled by the electrons.

## Atomic number and mass number {#numeri}

Two whole numbers identify the nucleus of an atom. The atomic number $Z$ is the number of protons; the mass number $A$ is the total number of nucleons, protons plus neutrons. The number of neutrons is therefore $N = A - Z$.

The atomic number determines the element. All atoms with six protons are carbon, all those with ten protons are neon. In a neutral atom the number of electrons equals $Z$, and it is the electrons that determine the chemical behaviour: this is why the atomic number decides the position of an element in the periodic table and the reactions in which it takes part.

A type of nucleus, defined by $Z$ and $A$, is called a nuclide and is indicated by the symbol of the element preceded at the top by the mass number and at the bottom by the atomic number:

$$^{A}_{Z}\mathrm{X}, \qquad \text{for example} \quad ^{20}_{10}\mathrm{Ne}, \quad ^{22}_{10}\mathrm{Ne}, \quad ^{40}_{18}\mathrm{Ar}, \quad ^{40}_{19}\mathrm{K} .$$

Since the symbol of the element already determines $Z$, the number at the bottom is often omitted, and one writes neon-20 or $^{20}\mathrm{Ne}$. The paragraph [Atomic number and mass number](unit:chemistry-02#notazione) of the book gives other examples.

::: figura libro-notazione
{"w":640,"h":220,"items":[{"t":"text","p":[330,150],"s":"Cl","c":"ax","size":64},{"t":"text","p":[276,96],"s":"35","c":"force","size":30,"a":"end"},{"t":"text","p":[276,168],"s":"17","c":"force2","size":30,"a":"end"},{"t":"arrow","p":[200,85,250,88],"c":"force","w":1.6,"head":7},{"t":"text","p":[194,82],"s":"mass number A","c":"force","size":13,"a":"end"},{"t":"text","p":[194,100],"s":"protons + neutrons","c":"muted","size":11,"a":"end"},{"t":"arrow","p":[200,175,250,162],"c":"force2","w":1.6,"head":7},{"t":"text","p":[194,178],"s":"atomic number Z","c":"force2","size":13,"a":"end"},{"t":"text","p":[194,196],"s":"protons","c":"muted","size":11,"a":"end"},{"t":"text","p":[410,100],"s":"chlorine-35","c":"ax","size":14,"a":"start"},{"t":"text","p":[410,126],"s":"17 protons","c":"muted","size":12,"a":"start"},{"t":"text","p":[410,146],"s":"18 neutrons (A − Z)","c":"muted","size":12,"a":"start"},{"t":"text","p":[410,166],"s":"17 electrons in the neutral","c":"muted","size":12,"a":"start"},{"t":"text","p":[410,184],"s":"atom","c":"muted","size":12,"a":"start"}]}
---
The notation for nuclides. The mass number, at the top, counts protons and neutrons; the atomic number, at the bottom, counts the protons and identifies the element.
:::

## Isotopes {#isotopi}

Atoms with the same number of protons and a different number of neutrons are isotopes of the same element: they occupy the same place in the periodic table, whence the name, which in Greek means “same place”. Neon has three stable isotopes, with 10, 11 and 12 neutrons, that is neon-20, 21 and 22. Hydrogen has two of them, protium with a single proton and deuterium with one proton and one neutron, and a third, radioactive one, tritium, with two neutrons. Carbon has two stable isotopes, carbon-12 and carbon-13, and a long-lived radioactive isotope, carbon-14.

The isotopes of an element have almost the same chemical properties, because they have the same electrons. They differ in mass, and hence in some physical properties: the water formed with deuterium, heavy water, has a density of about 1.10 grams per cubic centimetre and freezes at 3.8 degrees. They also differ in the stability of the nucleus: some isotopes are stable, others are transformed spontaneously, emitting radiation.

The proportions between the isotopes of an element, that is its isotopic abundances, are almost the same in all the materials of a planetary system, because the elements were formed and mixed before the birth of the planets. Small differences, however, exist and are informative. The neon carried by the wind of the star contains more neon-20 than the neon produced in the rocks by cosmic rays: by measuring the ratio between neon-20 and neon-22 in a grain of regolith of {{pianeta}}, Ingrid can say how much of its neon comes from the star. This is the answer to Matteo’s question.

## How many nuclides exist {#nuclidi}

Not all combinations of protons and neutrons form a stable nucleus. In nature about 250 stable nuclides are known, distributed among 80 elements, and over three thousand radioactive nuclides have been observed or produced in the laboratory. The stable nuclides follow a rule that is simple to describe: in light nuclei the number of neutrons is roughly equal to that of protons, as in carbon-12, with six and six, or in oxygen-16, with eight and eight; in heavy nuclei the neutrons are in excess, and lead-208 has 126 of them for 82 protons, about one and a half times. The reason is the electric repulsion between protons, which grows with their number: neutrons, having no charge, contribute to the nuclear attraction without adding repulsion, and in large nuclei more of them are needed to hold them together.

A nuclide that strays too far from this band of stability is radioactive, and is spontaneously transformed into another closer to the band. Potassium-40, with 19 protons and 21 neutrons, is one of these: it is found in all rocks that contain potassium and decays very slowly into argon-40 or calcium-40. In the modules of {{pianeta}} it will come up in connection with the dating of lava flows and with a radioactivity sensor.

## Heavy hydrogen in the colony’s water {#deuterio}

A daily example of isotopes concerns the water that the colony recycles beneath the domes. About one hydrogen atom in six thousand four hundred is deuterium: in the Earth’s ocean water, taken as an international reference, the ratio between deuterium and protium is about 156 parts per million. Almost all the deuterium is found in HDO molecules, in which only one of the two hydrogens is heavy. Deuterium does not change the taste or the drinkability of water at natural concentrations, and its presence becomes evident only when it is concentrated.

The laboratory diary records every month the ratio between deuterium and protium in the water of the tanks. In electrolysis, which the colony uses to produce breathable oxygen, the molecules with protium break up a little more easily than those with deuterium, and the residual water in the electrolysers slowly becomes enriched in deuterium. The phenomenon, an example of isotopic fractionation, is harmless at the concentrations reached in the colony, and it is useful as a diagnosis: an increase in the ratio indicates how much water has passed through the electrolysis plant.

## Ions {#ioni}

An atom that loses or gains electrons becomes an ion, with an electric charge. If it loses electrons its charge becomes positive and it is called a cation; if it gains them, negative, and it is called an anion. The ion is indicated by the symbol of the element with the charge at the top right: $\mathrm{Na^+}$, $\mathrm{Mg^{2+}}$, $\mathrm{Cl^-}$, $\mathrm{O^{2-}}$. The number of protons stays the same: a sodium ion is still sodium, with eleven protons, and ten electrons instead of eleven.

The wind of the star is made above all of ions: protons, that is hydrogen ions deprived of their only electron, and alpha particles, that is helium-4 nuclei without their two electrons. On {{pianeta}}, which is closer to its star than the Earth is to the Sun, the flux of these particles is about {{fsw|1}} times more intense than at the Earth’s distance. The ions that strike a grain of regolith stop within a few tenths of a micrometre of the surface, capture electrons from the surrounding mineral and become neutral atoms trapped in the crystal lattice. The mass spectrometer will find them again, millions of years later, by heating the grain and analysing the gases that come out of it.

## Check questions {#controllo}

::: esercizio Counting particles [base]
How many protons, neutrons and electrons do the neon-22 atom and the $^{24}\mathrm{Mg^{2+}}$ ion have?
>>> soluzione
Neon has $Z = 10$: neon-22 has 10 protons, 12 neutrons and, when neutral, 10 electrons. Magnesium has $Z = 12$: the ion has 12 protons, 12 neutrons and 10 electrons, because the charge +2 indicates two electrons fewer. Counting the electrons as $A - Z$ is the commonest error: the electrons depend on $Z$ and on the charge.
:::

::: esercizio The same element [base]
Two nuclides have 18 protons and 22 neutrons the first, 19 protons and 21 neutrons the second. Are they isotopes?
>>> soluzione
They have the same mass number, 40, and different atomic numbers: they are therefore different elements, and the answer is no, argon-40 and potassium-40. Nuclides with the same $A$ and different $Z$ are called isobars.
:::
