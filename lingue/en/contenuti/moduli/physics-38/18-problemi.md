---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from the size of nuclei to the energy that holds them together, from the radon of the tunnels to the age of the canyon’s rocks, from the generators of probes to the radioactive heat of the planet
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: discovery of the nucleus and Rutherford scattering; radius and density of nuclei; binding energy and the curve per nucleon; decay law and half-life; activity and decay chains; alpha decay and tunnel effect; radiometric dating; carbon-14 and cosmogenic isotopes; radiation dose and protection
fonti: Book of the galaxy, chapter “Nuclei, decays and dating”, paragraph “Exercises”; original problems written for this planet
c-py: 50000*365.25/year
c-rp: 12.7*24/dayH
c-msi: 0.67*M
c-qt: msi*6e-12/1e12
c-qf: msi*6e-12/(4*pi*(R*1000)^2)*1000
---
## The data {#dati}

The problems use $1\ \mathrm{u}=931.5$ MeV$/c^2$, $1\ \mathrm{MeV}=1.602\times10^{-13}$ J, $e^2/(4\pi\varepsilon_0)=1.44$ MeV fm, $R_0=1.2$ fm, Avogadro’s number $6.022\times10^{23}$ and a year of $3.156\times10^7$ s. The half-lives are: uranium-238, 4.47 billion years; uranium-235, 704 million years; radium-226, 1600 years; radon-222, 3.82 days; carbon-14, 5700 years; plutonium-238, 87.7 years; beryllium-10, 1.39 million years. The planet of {{colonia}} has a radius of {{R|0}} km, a mass of about {{MRel|2}} Earth masses, a day of {{dayH|1}} hours and a year of {{year|0}} Earth days.

## How to check a result {#verifica}

In nuclear physics the scales are so far from everyday ones that an error of powers of ten easily goes unnoticed. It is worth keeping three anchors in mind: nuclei measure a few femtometres, that is a few times $10^{-15}$ m; nuclear energies are counted in millions of electronvolts, that is in tenths of a picojoule per nucleus; one gram of matter contains about $10^{23}$ nuclei, and so even a minute fraction of nuclei decaying produces enormous activities.

For decays the quickest check is to count the half-lives. An elapsed time equal to five half-lives leaves about 3% of the nuclei, ten about a thousandth. A radiometric age, finally, must respect the relations between the rocks: a dyke is younger than the rock it crosses, a layer younger than the one it rests on, and no rock of the planet can be older than its planetary system.

## Basic level {#base}

::: esercizio The radius of uranium [base]
Work out the radius of the nucleus of uranium-238 and its volume.
>>> soluzione
$R=1.2\times238^{1/3}\approx1.2\times6.20\approx7.4$ fm, and $V=\tfrac43\pi R^3\approx1.7\times10^3$ fm³, that is about $1.7\times10^{-42}$ m³.
:::

::: esercizio The binding of the deuteron [base]
The masses of the hydrogen atom, of the neutron and of the deuterium atom are 1.007825 u, 1.008665 u and 2.014102 u. What is the binding energy of the deuteron?
>>> soluzione
The mass difference is $1.007825+1.008665-2.014102=0.002388$ u, and the binding energy $0.002388\times931.5\approx2.22$ MeV.
:::

::: esercizio The curie [base]
Work out the activity of one gram of radium-226.
>>> soluzione
$N=6.022\times10^{23}/226\approx2.66\times10^{21}$, $\lambda=0.693/(1600\times3.156\times10^7)\approx1.37\times10^{-11}$ s⁻¹, and $R=\lambda N\approx3.7\times10^{10}$ Bq.
:::

::: esercizio Caesium after ninety years [base]
Caesium-137 has a half-life of 30 years. What fraction of a sample is left after 90 years?
>>> soluzione
Three half-lives: one eighth is left, 12.5%.
:::

::: esercizio The carbon limit in the planet’s calendar [base]
Carbon-14 serves up to about 50,000 Earth years. To how many of the planet’s years do they correspond?
>>> soluzione
$50{,}000\times365.25/{{year|0}}\approx{{py|0}}$ of the planet’s years.
:::

## Intermediate level {#medio}

::: esercizio Rutherford’s distance [medio]
To what minimum distance from a gold nucleus, with $Z=79$, does a 5.0 MeV alpha particle come in a head-on collision? Compare it with the radius of the gold nucleus, $A=197$.
>>> soluzione
$d=2\times79\times1.44/5.0\approx45.5$ fm. The radius is $1.2\times197^{1/3}\approx7.0$ fm: the particle stops more than six radii away, where only Coulomb’s law holds.
:::

::: esercizio An ancient zircon [medio]
In a zircon the ratio between lead-206 and uranium-238 is 0.40. How old is it?
>>> soluzione
$\lambda=0.693/4.47\times10^9\approx1.55\times10^{-10}$ per year, and $t=\ln(1.40)/\lambda\approx0.336/1.55\times10^{-10}\approx2.17\times10^9$ years.
:::

::: esercizio The wood of the expedition [medio]
A fragment of wood has a carbon-14 activity, per gram of carbon, equal to 25% of that of living wood. How old is it, if the initial proportion was that of today?
>>> soluzione
A quarter corresponds to two half-lives: about 11,400 years.
:::

::: esercizio Radon in a container [medio]
A sample of radium is shut in a container. After how long does the activity of the radon reach 90% of that of the radium? To how many of the planet’s days does this correspond?
>>> soluzione
One needs $1-2^{-t/3.82}=0.9$, that is $t=3.82\times\log_210\approx12.7$ Earth days, about {{rp|1}} of the planet’s days.
:::

::: esercizio The energy of uranium [medio]
The alpha decay of uranium-238 releases 4.27 MeV. How much energy would the decay of all the nuclei of one kilogram of uranium-238 release, counting only the first step of the chain? Compare it with the $4\times10^6$ J or so released by the explosion of one kilogram of TNT.
>>> soluzione
$N\approx2.53\times10^{24}$, and the energy is $2.53\times10^{24}\times4.27\times1.602\times10^{-13}\approx1.7\times10^{12}$ J, about four hundred thousand times that of TNT. Released over billions of years, however, it produces a minute power.
:::

## Advanced level {#avanzato}

::: esercizio Uranium and polonium [avanzato]
Uranium-238, with $Q=4.27$ MeV, has a half-life of 4.47 billion years; polonium-212, with $Q\approx8.95$ MeV, of about $3\times10^{-7}$ s. By what factor do the half-lives differ? Why does a factor of two in energy produce such a large difference?
>>> soluzione
$4.47\times10^9\times3.156\times10^7/3\times10^{-7}\approx4.7\times10^{23}$, almost $10^{24}$. The probability of crossing the Coulomb barrier by the tunnel effect depends exponentially on its thickness and on its height above the energy of the particle, and a more energetic particle finds a much thinner barrier.
:::

::: esercizio Two clocks in the same crystal [avanzato]
The zircon of the problem with a ratio of 0.40 between lead-206 and uranium-238 has a ratio between lead-207 and uranium-235 of 7.47. Does the age agree? Use $\lambda_{235}=9.85\times10^{-10}$ per year.
>>> soluzione
With $t=2.17\times10^9$ years, the ratio expected is $e^{9.85\times10^{-10}\times2.17\times10^9}-1=e^{2.137}-1\approx7.47$. The two ages agree: the crystal has stayed closed.
:::

::: esercizio The generator after twenty years [avanzato]
A plutonium-238 generator produces 300 W of heat. How much does it produce after twenty years? If the thermocouples also lose 1% of their efficiency a year, starting from 6%, how much electrical power does it give then?
>>> soluzione
Heat: $300\times2^{-20/87.7}\approx256$ W. Efficiency: $6\%\times0.99^{20}\approx4.9\%$. Electrical power: about $256\times0.049\approx12.6$ W, against 18 W at the start.
:::

::: esercizio The planet’s radioactive heat [avanzato]
Suppose that the planet’s rocks, about two thirds of its mass, produce on average $6\times10^{-12}$ W per kilogram, like the rocks of the Earth’s mantle and crust. How much power do they produce in all, and what is the average flow of radioactive heat at the surface?
>>> soluzione
The mass of the rocks is about ${{msi}}$ kg, and the power about {{qt|0}} TW. The average flow, divided over the surface $4\pi R^2$, is about {{qf|0}} mW per square metre.
:::

::: esercizio The beryllium that decays [avanzato]
If decay is taken into account, the atoms of beryllium-10 accumulated in a gram of quartz are $N=(P/\lambda)(1-e^{-\lambda t})$. With $P=500$ atoms per gram per year and $N=2.0\times10^8$, what is the age? What does one obtain by neglecting the decay?
>>> soluzione
$\lambda=0.693/1.39\times10^6\approx4.99\times10^{-7}$ per year and $P/\lambda\approx1.0\times10^9$. Then $1-e^{-\lambda t}=0.20$ and $t=-\ln0.80/\lambda\approx4.5\times10^5$ years. Neglecting the decay, $N/P=4.0\times10^5$ years, about 10% less.
:::
