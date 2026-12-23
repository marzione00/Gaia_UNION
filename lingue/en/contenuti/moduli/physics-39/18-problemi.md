---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from the city’s reactor to the system’s star, from the energy of a fission to that of a supernova, from the Gamow peak to the neutrinos that pass through the planet
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: fission and chain reaction; nuclear reactor and delayed neutrons; Coulomb barrier and tunnel effect; Gamow peak; proton-proton chain; CNO cycle; solar neutrinos and oscillations; mass, luminosity and lifetime of stars; controlled fusion and Lawson criterion
fonti: Book of the galaxy, chapter “Energy from the nucleus: fusion in stars”, paragraph “Exercises”; original problems written for this planet
c-fl: flux*1361
c-lw: fl*4*pi*(a*1.496e11)^2
c-ms: a^3/(year/365.25)^2
c-mk: ms*1.989e30
c-rr: sqrt(lw/(4*pi*5.67e-8*6180^4))
c-kh: 6.674e-11*mk^2/rr/lw/3.156e13
c-nf: 2*lw/(26.7*1.602e-13)/(4*pi*(a*1.496e11)^2)
c-nd: nf*86400
---
## The data {#dati}

The problems use $c=3.00\times10^8$ m/s, $1\ \mathrm{u}=931.5$ MeV$/c^2$, $1\ \mathrm{MeV}=1.602\times10^{-13}$ J, $e^2/(4\pi\varepsilon_0)=1.44$ MeV fm, $G=6.674\times10^{-11}$ N m²/kg², the constant of Stefan and Boltzmann $5.67\times10^{-8}$ W/(m² K⁴) and a year of $3.156\times10^7$ s. The atomic masses are: hydrogen 1.007825 u, neutron 1.008665 u, deuterium 2.014102 u, tritium 3.016049 u, helium-4 4.002603 u. The Sun has a luminosity of $3.83\times10^{26}$ W and a mass of $1.989\times10^{30}$ kg. The star of {{colonia}} has a surface temperature of {{teff|0}} K; the planet orbits it at {{a|3}} astronomical units in {{year|1}} days and receives from it, above the clouds, a flux of {{fl|0}} W/m².

## How to check a result {#verifica}

In these problems the energies go from the millions of electronvolts of a single reaction to the $10^{26}$ watts of a star, and the passage between the two scales is the point where mistakes are made most often. It is always worth bringing a result back to a quantity per nucleon or per kilogram: fission releases a little less than one MeV per nucleon, the fusion of hydrogen about 6.7, chemistry a few electronvolts per molecule. A result that gives fusion less energy per kilogram than fission, or chemistry more energy than fission, contains an error.

For stars the check is the Sun. Every estimate for the system’s star must give numbers of the same order as those of the Sun, corrected in the right direction: a slightly more massive star is more luminous, consumes more hydrogen per second and lives less.

## Basic level {#base}

::: esercizio Fission in joules [base]
One fission releases 200 MeV. How many fissions are needed to produce one kilowatt-hour, $3.6\times10^6$ J?
>>> soluzione
One fission is worth $3.2\times10^{-11}$ J; $3.6\times10^6/3.2\times10^{-11}\approx1.1\times10^{17}$ fissions are needed.
:::

::: esercizio The deuterium-tritium reaction [base]
Work out from the masses the energy released by the reaction $^2\mathrm{H}+{}^3\mathrm{H}\to{}^4\mathrm{He}+\mathrm{n}$.
>>> soluzione
$2.014102+3.016049-4.002603-1.008665=0.018883$ u, that is $0.018883\times931.5\approx17.6$ MeV.
:::

::: esercizio The Sun’s hydrogen [base]
The Sun converts into energy 0.71% of the mass of the hydrogen it fuses. How many kilograms of hydrogen does it fuse per second?
>>> soluzione
$3.83\times10^{26}/(0.0071\times9.0\times10^{16})\approx6.0\times10^{11}$ kg per second.
:::

::: esercizio A red dwarf [base]
With the lifetime proportional to $M^{-2.5}$ and the Sun living ten billion years, how long does a star of half a solar mass live?
>>> soluzione
$10\times0.5^{-2.5}=10\times5.66\approx57$ billion years.
:::

::: esercizio The luminosity of the star [base]
Work out the luminosity of the system’s star from the flux measured above the clouds and from the distance of the planet, $1\ \text{AU}=1.496\times10^{11}$ m.
>>> soluzione
$L=4\pi({{a|3}}\times1.496\times10^{11})^2\times{{fl|0}}\approx{{lw}}$ W.
:::

## Intermediate level {#medio}

::: esercizio The Sun’s neutrinos on Earth [medio]
For every 26.7 MeV released by the Sun two neutrinos are born. How many solar neutrinos pass through a square centimetre per second on Earth, $1.496\times10^{11}$ m from the Sun?
>>> soluzione
The Sun emits $2\times3.83\times10^{26}/(26.7\times1.602\times10^{-13})\approx1.8\times10^{38}$ of them per second. Divided by $4\pi(1.496\times10^{13}\ \text{cm})^2\approx2.8\times10^{27}$ cm², they give about $6.4\times10^{10}$ per cm² per second.
:::

::: esercizio The carbon barrier [medio]
Estimate the Coulomb barrier between a proton and a carbon-12 nucleus when their surfaces touch, with radii $R=1.2\,A^{1/3}$ fm.
>>> soluzione
The distance is $1.2\times(1+12^{1/3})\approx1.2\times3.29\approx3.9$ fm, and the barrier $6\times1.44/3.9\approx2.2$ MeV, about three times that between two protons 2 fm apart.
:::

::: esercizio Fermi’s pile [medio]
Fermi’s first pile worked with a power of about half a watt. How many fissions took place per second? How many uranium-235 nuclei did it consume in four and a half minutes?
>>> soluzione
$0.5/3.2\times10^{-11}\approx1.6\times10^{10}$ fissions per second. In 270 s about $4.2\times10^{12}$ nuclei, a little more than a billionth of a gram.
:::

::: esercizio The gravity of the star [medio]
With the mass of the star derived from Kepler’s third law, about {{mk}} kg, and its radius derived from the luminosity and the temperature, about {{rr}} m, how long could the star shine with the gravitational energy $GM^2/R$ alone?
>>> soluzione
$GM^2/R$ divided by the luminosity gives about {{kh|0}} million years: much less than the three billion years that the star has already lived.
:::

::: esercizio The peak of a hotter star [medio]
If the core of the system’s star were 15% hotter than that of the Sun, by what factor would the Gamow peak of the reaction between two protons shift?
>>> soluzione
The peak grows as $T^{2/3}$: $1.15^{2/3}\approx1.10$, that is about 10% higher, around 6.7 keV.
:::

## Advanced level {#avanzato}

::: esercizio Fusion against fission [avanzato]
Compare the energy per kilogram of fuel of the deuterium-tritium reaction with that of the complete fission of uranium-235, $8\times10^{13}$ J/kg.
>>> soluzione
17.6 MeV for 5 u of fuel: $17.6\times1.602\times10^{-13}/(5\times1.661\times10^{-27})\approx3.4\times10^{14}$ J/kg, about four times fission.
:::

::: esercizio The star’s neutrinos through the planet [avanzato]
How many of the star’s neutrinos pass every day through a square metre on the planet?
>>> soluzione
The flux is about {{nf}} per m² per second, and in an Earth day about {{nd}}.
:::

::: esercizio The Lawson criterion [avanzato]
A plasma of deuterium and tritium has a density of $10^{21}$ particles per cubic metre and a temperature of 10 keV. What energy confinement time is needed, with $nT\tau_E\gtrsim3\times10^{21}$ keV s/m³? And if the density were a thousand times lower?
>>> soluzione
$\tau_E\gtrsim3\times10^{21}/(10^{21}\times10)=0.3$ s. With a density a thousand times lower 300 s would be needed.
:::

::: esercizio The neutron star [avanzato]
The collapse of the core of a supernova forms a neutron star of 1.4 solar masses and 12 km in radius. Estimate with $GM^2/R$ the energy released, which comes out almost entirely as neutrinos.
>>> soluzione
$6.674\times10^{-11}\times(2.78\times10^{30})^2/1.2\times10^4\approx4\times10^{46}$ J, more than three hundred times the energy that the Sun radiates in ten billion years.
:::

::: esercizio The uranium of Oklo [avanzato]
Today uranium-235 is 0.72% of natural uranium. With decay constants of $9.85\times10^{-10}$ per year for uranium-235 and $1.55\times10^{-10}$ for uranium-238, what fraction was it 1.7 billion years ago, when the Oklo reactions were probably already under way?
>>> soluzione
The ratio between the two isotopes grows, going back in time, by $e^{(9.85-1.55)\times10^{-10}\times1.7\times10^9}=e^{1.41}\approx4.1$. From $0.0072/0.9928\approx0.00725$ one passes to about 0.0298, that is a fraction of about 2.9%.
:::
