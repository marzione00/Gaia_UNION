---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from the reactions between particles to the first few minutes of the universe, from the background radiation to the mass of a galaxy, from the system’s star to the range of forces
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: particles and antiparticles; annihilation and pair production; leptons, hadrons and conservation laws; quarks and confinement; expansion and the Hubble-Lemaître law; cosmological redshift; cosmic background radiation; primordial nucleosynthesis; dark matter and dark energy; Hubble constant tension
fonti: Book of the galaxy, chapter “Particles, expansion and the Big Bang”, paragraph “Exercises”; original problems written for this planet
c-ms: a^3/(year/365.25)^2
c-vo: 2*pi*a*1.496e11/(year*86400)/1000
---
## The data {#dati}

The problems use $c=3.00\times10^8$ m/s, $hc=1240$ MeV fm, $\hbar c=197.3$ MeV fm, $G=6.674\times10^{-11}$ N m²/kg², a megaparsec of $3.086\times10^{19}$ km, a kiloparsec of $3.086\times10^{19}$ m, a year of $3.156\times10^7$ s and a solar mass of $1.989\times10^{30}$ kg. The masses of the particles, in MeV$/c^2$, are: electron 0.511, muon 105.66, charged pion 139.57, neutral pion 134.98, proton 938.27, neutron 939.57. The muon has a mean life of $2.197$ μs. The background radiation today has a temperature of 2.725 K, and Wien’s constant is $2.898\times10^{-3}$ m K. The planet of {{colonia}} orbits at {{a|3}} astronomical units from its star in {{year|1}} days.

## How to check a result {#verifica}

The problems of this planet leap from femtometres to megaparsecs, and a useful check is to ask whether the order of magnitude is plausible on that scale. The energies of the reactions between particles lie between keV and GeV, nuclear distances around a femtometre, the speeds of galaxies between hundreds and tens of thousands of kilometres per second. For reactions it is always worth drawing up the balance of electric charge, baryon number and lepton number before working out the energy: a reaction that violates one of these laws is impossible, whatever the energy sum may say.

For cosmology the reference is the Hubble time, about 14 billion years: a much greater age for the universe or for a star, or a distance that light would take longer to cover, points to an error of units.

## Basic level {#base}

::: esercizio The annihilation of the proton [base]
A proton and an antiproton at rest annihilate into two photons. What energy and what wavelength does each photon have?
>>> soluzione
Each photon carries the rest energy of one of the two particles, 938.27 MeV. The wavelength is $hc/E=1240/938.27\approx1.32$ fm, similar to the size of the proton itself.
:::

::: esercizio Which reactions are possible [base]
Establish which of the following reactions respect the conservation of charge, baryon number and lepton number: (a) $\pi^+\to\mu^++\nu_\mu$; (b) $n\to p+e^-$; (c) $p+p\to p+p+\pi^0$; (d) $p\to e^++\gamma$.
>>> soluzione
(a) is possible. (b) violates the lepton number: an electron antineutrino is missing, and the correct reaction is $n\to p+e^-+\bar\nu_e$. (c) is possible, if the protons have enough energy. (d) violates the baryon number and the lepton number, and nobody has ever observed it.
:::

::: esercizio The maximum of the background radiation [base]
At what wavelength does the black-body spectrum at 2.725 K have its maximum?
>>> soluzione
$\lambda=2.898\times10^{-3}/2.725\approx1.06\times10^{-3}$ m, a little more than a millimetre, in the microwaves.
:::

::: esercizio A shifted line [base]
The hydrogen line at 656.3 nm arrives from a galaxy at 721.9 nm. What is the redshift? With the approximation $v\approx cz$ and $H_0=70$ km/s/Mpc, how far away is the galaxy?
>>> soluzione
$z=(721.9-656.3)/656.3\approx0.100$. The speed is about $30{,}000$ km/s and the distance about $30{,}000/70\approx430$ Mpc; at this distance the approximation begins to lose precision.
:::

::: esercizio The path of a muon [base]
A cosmic-ray muon has a Lorentz factor $\gamma=20$. What average distance does it cover before decaying? What distance would it cover without time dilation?
>>> soluzione
Without dilation it would cover $c\tau\approx3.00\times10^8\times2.197\times10^{-6}\approx660$ m. With $\gamma=20$ it covers about twenty times more, that is about 13 km.
:::

## Intermediate level {#medio}

::: esercizio The threshold for pairs [medio]
What minimum energy must a photon have to produce, close to a heavy nucleus, an electron-positron pair? And a muon-antimuon pair? What wavelength corresponds to the first threshold?
>>> soluzione
It takes $2\times0.511=1.022$ MeV for the pair of electrons and $2\times105.66\approx211$ MeV for that of muons. The wavelength is $1240/1.022\approx1210$ fm, that is about $1.2\times10^{-12}$ m.
:::

::: esercizio The decay of the pion at rest [medio]
A charged pion at rest decays into a muon and a neutrino, of negligible mass. With the conservation of energy and momentum, work out the energy of the neutrino and the kinetic energy of the muon.
>>> soluzione
The two products have equal and opposite momenta. The energy of the neutrino is $(m_\pi^2-m_\mu^2)c^2/(2m_\pi)=(139.57^2-105.66^2)/279.14\approx29.8$ MeV. The total energy of the muon is $139.57-29.8\approx109.8$ MeV, and its kinetic energy about 4.1 MeV.
:::

::: esercizio The temperature of recombination [medio]
The temperature of the background radiation grows, going back in time, as $T=T_0(1+z)$. What was it when the light was set free, at $z\approx1100$?
>>> soluzione
$T\approx2.725\times1101\approx3000$ K, the temperature at which hydrogen stops being ionised.
:::

::: esercizio Two constants, two times [medio]
Work out the Hubble time $1/H_0$ for $H_0=67.4$ and for $H_0=73.0$ km/s/Mpc. By how much do they differ, as a percentage?
>>> soluzione
$1/H_0=3.086\times10^{19}/H_0$ seconds: for 67.4 one obtains about 14.5 billion years, for 73.0 about 13.4. The difference is about 8%, the same as that between the two constants.
:::

::: esercizio The mass enclosed by the Sun’s orbit [medio]
The Sun circles the centre of the galaxy at about 8.2 kpc, with a speed of about 220 km/s. What mass does its orbit enclose, in solar masses, with $M=v^2r/G$?
>>> soluzione
$M=(2.2\times10^5)^2\times8.2\times3.086\times10^{19}/6.674\times10^{-11}\approx1.8\times10^{41}$ kg, that is about $9\times10^{10}$ solar masses.
:::

## Advanced level {#avanzato}

::: esercizio The star and the orbital speeds [avanzato]
With Kepler’s third law, $M=a^3/P^2$ in solar masses if $a$ is in astronomical units and $P$ in years, derive the mass of the system’s star from the data of the planet. Then work out the orbital speed of the planet and the speed that a planet four times further away would have.
>>> soluzione
$P={{year|1}}/365.25$ years and $M={{a|3}}^3/P^2\approx{{ms|2}}$ solar masses. The orbital speed is $2\pi a/P\approx{{vo|1}}$ km/s. At a distance four times greater the speed is halved, because it decreases as $1/\sqrt r$: a flat rotation curve would instead require invisible mass distributed far from the star.
:::

::: esercizio The helium of the first few minutes [avanzato]
When nucleosynthesis began there was about one neutron for every seven protons, and almost all the neutrons ended up in helium-4. What fraction of the mass of the baryons became helium? How does the result change with one neutron for every six protons?
>>> soluzione
Every helium nucleus contains two neutrons and two protons; the mass fraction is $Y=2(n/p)/(1+n/p)$. With $n/p=1/7$ it is $0.25$; with $n/p=1/6$ it is about $0.29$. The measurement of primordial helium therefore fixes the ratio between neutrons and protons, and with it the conditions of the first few seconds.
:::

::: esercizio The baryons of a cubic metre [avanzato]
With $H_0=70$ km/s/Mpc the critical density $3H_0^2/(8\pi G)$ is about $9.2\times10^{-27}$ kg/m³. Baryons are 4.9% of this density. How many protons are there, on average, in a cubic metre of universe?
>>> soluzione
$0.049\times9.2\times10^{-27}/1.673\times10^{-27}\approx0.27$: about one proton for every four cubic metres.
:::

::: esercizio The range of the nuclear force [avanzato]
In 1935 Hideki Yukawa estimated the mass of the mediator of the nuclear force from its range, $R\approx\hbar c/(mc^2)$. Work out the range corresponding to the mass of the charged pion and compare it with the radius of light nuclei.
>>> soluzione
$R\approx197.3/139.57\approx1.4$ fm, the typical distance between neighbouring nucleons in a nucleus.
:::

::: esercizio Free neutron and stable proton [avanzato]
Work out the energy released in the decay $n\to p+e^-+\bar\nu_e$. Then explain why the decay $p\to n+e^++\nu_e$ is impossible for a free proton and possible, on the other hand, for a proton inside certain nuclei.
>>> soluzione
$Q=939.57-938.27-0.511\approx0.79$ MeV, shared between the electron and the antineutrino. The free proton is lighter than the neutron, and the second decay would require about 1.8 MeV. Inside a nucleus the binding energy changes the balance: when the nucleus produced is more tightly bound, beta-plus decay takes place.
:::
