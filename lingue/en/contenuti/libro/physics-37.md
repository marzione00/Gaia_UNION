---
unit: physics-37
titolo: Matter waves, atoms and spectral lines
sottotitolo: How matter waves fix the levels of atoms, why every element has its own lines, how the composition of stars and nebulae is read and how nature builds lasers and masers among the planets and around black holes
volume: Physics volume
fonte: Original text; main reference D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, 12th ed., modules 38.5-38.7, 39.1-39.5, 40.1-40.7
---

## Before you start {#apertura}

On 18 August 1868 a total eclipse of the Sun darkened India for almost seven minutes. At Guntur the French astronomer Jules Janssen pointed a spectroscope at the prominences, the flames of gas that project from the edge of the Sun, and saw the red line and the blue line of hydrogen together with a brilliant yellow line, very close to the two lines of sodium. In October the Englishman Norman Lockyer observed the same line, called it $D_3$ and concluded that it belonged to an element unknown on the Earth, which he named **helium**, after the Greek name of the Sun. On the Earth helium was isolated only in 1895, when William Ramsay extracted it from a uranium mineral, cleveite, and found in the light of the gas a yellow line at $587.49$ millionths of a millimetre, coinciding with the solar one.

An element discovered first in a star and then in the laboratory is the clearest proof of a fact on which astrophysics rests: the light of a gas carries its composition written in it. Every element emits and absorbs only certain precise wavelengths, its **spectral lines**, and the lines can be recognised even in the light of a galaxy billions of light years away.

The reason lies in the wave nature of matter. An electron bound to a nucleus behaves like a confined wave, and a confined wave can exist only in certain configurations, just as a guitar string vibrates only at certain frequencies. The permitted energies are therefore discrete, and the jump between two of them produces a photon of well-defined energy. This chapter follows the thread that leads from matter waves to the hydrogen atom, from the exclusion principle to the periodic table, from X-rays to lasers, and arrives at the lines of stars, at coloured nebulae and at the masers that orbit around a black hole. The formal treatment of quantum mechanics is found in the chapter [Photons and quantised energy](unit:physics-25); here the attention goes mainly to what atoms tell us about the sky.

::: obiettivi
- calculate the de Broglie wavelength of electrons, neutrons and molecules;
- use the uncertainty principle to estimate atomic sizes and energies and the natural width of lines;
- calculate the levels of an electron confined in a potential well;
- describe the levels and quantum numbers of the hydrogen atom;
- calculate the wavelengths of the Lyman, Balmer and Paschen series;
- explain the structure of the periodic table with the exclusion principle;
- apply the Zeeman effect to the measurement of stellar magnetic fields;
- explain the origin of characteristic X-rays and Moseley’s law;
- describe stimulated emission, the laser and astrophysical masers;
- explain why the Balmer lines are most intense in type A stars and how the lines of nebulae are interpreted.
:::

## Matter waves {#onde}

In 1924 Louis de Broglie proposed that every material particle is associated with a wave, with the same relation between momentum and wavelength that holds for photons.

::: legge De Broglie wavelength
$$\lambda=\frac{h}{p}$$
For a non-relativistic particle of mass $m$ and kinetic energy $K$ the momentum is $p=\sqrt{2mK}$.
:::

For an electron a practical form is convenient: inserting the constants we obtain $\lambda\approx1.226\ \mathrm{nm}/\sqrt{K/\mathrm{eV}}$. An electron accelerated by a potential difference of $54$ V therefore has a wavelength of about $0.167$ nm, comparable to the distance between the atoms of a crystal. A crystal is a natural diffraction grating, and a beam of electrons striking it must produce intensity maxima in precise directions, as X-rays do.

In 1927, at Bell Telephone Laboratories, Clinton Davisson and Lester Germer observed exactly this effect. Sending $54$ eV electrons onto a nickel crystal they found a maximum of scattered electrons at $50°$ from the direction of the beam, in the position predicted for a wave of about $0.165$ nm. In the same year George Paget Thomson obtained diffraction patterns by passing electrons through thin metal foils. Davisson and Thomson received the Nobel Prize in 1937. It is a curious fact that George Thomson was the son of J. J. Thomson, who had shown thirty years earlier that the electron is a particle: father and son were rewarded for having shown two faces of the same entity.

The de Broglie wavelength explains why the wave nature of matter escapes everyday experience. A baseball of $145$ g thrown at $40$ m/s has $\lambda\approx1.1\cdot10^{-34}$ m, twenty orders of magnitude smaller than an atomic nucleus; no slit can diffract it. For light particles, instead, the values become useful:

- a neutron with an energy of $0.025$ eV, typical of a gas at room temperature, has $\lambda\approx0.18$ nm, and neutron diffraction serves to study the structure of crystals and of magnetic materials;
- the electrons of an electron microscope accelerated to $200$ kV have, taking relativity into account, $\lambda\approx2.5$ pm, and make it possible to distinguish the single columns of atoms in a crystal;
- molecules are diffracted too: in 1999 the group of Markus Arndt in Vienna made fullerene $\mathrm{C}_{60}$ interfere, and in 2019 the same group obtained interference fringes with molecules of more than $25{,}000$ atomic mass units, made of almost two thousand atoms, with wavelengths of a mere $53$ fm.

The wave of a particle is described by a **wave function** $\psi(x,t)$, which obeys the Schrödinger equation. Its physical meaning is probabilistic: the quantity $|\psi|^2\,dx$ gives the probability of finding the particle between $x$ and $x+dx$. The fringes of Davisson and Germer, or those of the Vienna molecules, form one electron or one molecule at a time: each particle arrives at a precise point of the detector, and only the distribution of many arrivals reproduces the interference pattern predicted by $|\psi|^2$.

## The uncertainty principle {#indeterminazione}

A wave with a perfectly defined wavelength extends to infinity; a wave packet localised in a small region is obtained by adding waves of many different wavelengths. For a particle this means that position and momentum cannot both be defined with arbitrary precision. Werner Heisenberg gave the relation its quantitative form in 1927.

::: legge Uncertainty principle
$$\Delta x\,\Delta p_x\ge\frac{\hbar}{2},\qquad \hbar=\frac{h}{2\pi}$$
:::

The relation concerns the properties of waves, and holds whatever the quality of the instruments. For an electron localised within $\Delta x=0.1$ nm, the size of an atom, we derive $\Delta p\ge5.3\cdot10^{-25}$ kg·m/s, that is, an uncertainty in the velocity of at least $5.8\cdot10^5$ m/s. For a grain of dust of one microgram localised within one micrometre the uncertainty in the velocity falls to about $5\cdot10^{-20}$ m/s, entirely negligible.

The uncertainty principle explains why an atom has the size it has. If the electron of hydrogen were confined within a distance $r$ of the proton, its momentum would be of the order of $\hbar/r$ and its kinetic energy of $\hbar^2/(2m_er^2)$. The total energy can be estimated as
$$E(r)\approx\frac{\hbar^2}{2m_er^2}-\frac{e^2}{4\pi\varepsilon_0 r}.$$
On approaching the proton the potential energy decreases, but the kinetic energy grows more rapidly. The minimum of $E(r)$ falls at
$$r=\frac{4\pi\varepsilon_0\hbar^2}{m_ee^2}\approx52.9\ \mathrm{pm},$$
and is about $-13.6$ eV. The estimate reproduces the Bohr radius $a_0$ and the energy of the ground state. The electron stays far from the nucleus because compressing it would cost too much kinetic energy, and the atom finds its balance between the two tendencies.

An analogous relation links energy and time: a state that lives on average a time $\tau$ has an energy defined only to within about $\hbar/\tau$. Every spectral line therefore has a **natural width**. The $2p$ state of hydrogen decays on average in $1.6$ ns, emitting the Lyman α line at $121.6$ nm; its energy is uncertain by about $4\cdot10^{-7}$ eV, and the line has a frequency width $\Delta\nu=1/(2\pi\tau)$ of about $100$ MHz, four parts in a hundred million of its frequency. In the atmosphere of a star at $10{,}000$ K the hydrogen atoms move with thermal velocities of about $13$ km/s, and the Doppler effect broadens the same line about a thousand times more. Stellar lines are wide mainly because of thermal motions, collisions and the rotation of the star, and their shape thus becomes a measurement of temperature, pressure and velocity.

## An electron in a trap {#trappola}

The simplest model of a bound electron is a particle enclosed in a potential well of width $L$ with impenetrable walls. The wave function must vanish at the walls, like a string fixed at its ends, and only standing waves with a whole number of half wavelengths can fit in the well: $L=n\lambda/2$, with $n=1,2,3,\dots$. The momentum is $p=h/\lambda=nh/(2L)$ and the energy $p^2/(2m)$.

::: legge Levels of a particle in an infinite well
$$E_n=\frac{h^2}{8mL^2}\,n^2,\qquad n=1,2,3,\dots$$
The wave functions are $\psi_n(x)=\sqrt{2/L}\,\sin(n\pi x/L)$.
:::

::: figura pozzo
{"w":760,"h":290,"items":[{"t":"line","p":[260,262,260,34],"c":"ax","w":3},{"t":"line","p":[500,262,500,34],"c":"ax","w":3},{"t":"line","p":[260,262,500,262],"c":"ax","w":2},{"t":"arrow","p":[200,262,200,40],"c":"ax","w":1.6,"head":8},{"t":"text","p":[192,36],"s":"energy","c":"ax","size":11,"a":"end"},{"t":"line","p":[260,240,500,240],"c":"muted","w":1.2,"dash":true},{"t":"poly","pts":[[260,240],[263,239.3],[266,238.6],[269,237.9],[272,237.2],[275,236.5],[278,235.8],[281,235.1],[284,234.4],[287,233.8],[290,233.1],[293,232.5],[296,231.8],[299,231.2],[302,230.6],[305,230],[308,229.4],[311,228.9],[314,228.3],[317,227.8],[320,227.3],[323,226.8],[326,226.3],[329,225.9],[332,225.4],[335,225],[338,224.7],[341,224.3],[344,224],[347,223.7],[350,223.4],[353,223.1],[356,222.9],[359,222.7],[362,222.5],[365,222.3],[368,222.2],[371,222.1],[374,222.1],[377,222],[380,222],[383,222],[386,222.1],[389,222.1],[392,222.2],[395,222.3],[398,222.5],[401,222.7],[404,222.9],[407,223.1],[410,223.4],[413,223.7],[416,224],[419,224.3],[422,224.7],[425,225],[428,225.4],[431,225.9],[434,226.3],[437,226.8],[440,227.3],[443,227.8],[446,228.3],[449,228.9],[452,229.4],[455,230],[458,230.6],[461,231.2],[464,231.8],[467,232.5],[470,233.1],[473,233.8],[476,234.4],[479,235.1],[482,235.8],[485,236.5],[488,237.2],[491,237.9],[494,238.6],[497,239.3],[500,240]],"c":"force2","w":2.2},{"t":"text","p":[515,244],"s":"n = 1, energy E₁","c":"force2","size":11,"a":"start"},{"t":"line","p":[260,174,500,174],"c":"muted","w":1.2,"dash":true},{"t":"poly","pts":[[260,174],[263,172.6],[266,171.2],[269,169.8],[272,168.4],[275,167.1],[278,165.8],[281,164.6],[284,163.4],[287,162.3],[290,161.3],[293,160.3],[296,159.4],[299,158.7],[302,158],[305,157.4],[308,156.9],[311,156.5],[314,156.2],[317,156.1],[320,156],[323,156.1],[326,156.2],[329,156.5],[332,156.9],[335,157.4],[338,158],[341,158.7],[344,159.4],[347,160.3],[350,161.3],[353,162.3],[356,163.4],[359,164.6],[362,165.8],[365,167.1],[368,168.4],[371,169.8],[374,171.2],[377,172.6],[380,174],[383,175.4],[386,176.8],[389,178.2],[392,179.6],[395,180.9],[398,182.2],[401,183.4],[404,184.6],[407,185.7],[410,186.7],[413,187.7],[416,188.6],[419,189.3],[422,190],[425,190.6],[428,191.1],[431,191.5],[434,191.8],[437,191.9],[440,192],[443,191.9],[446,191.8],[449,191.5],[452,191.1],[455,190.6],[458,190],[461,189.3],[464,188.6],[467,187.7],[470,186.7],[473,185.7],[476,184.6],[479,183.4],[482,182.2],[485,180.9],[488,179.6],[491,178.2],[494,176.8],[497,175.4],[500,174]],"c":"force","w":2.2},{"t":"text","p":[515,178],"s":"n = 2, energy 4E₁","c":"force","size":11,"a":"start"},{"t":"line","p":[260,64,500,64],"c":"muted","w":1.2,"dash":true},{"t":"poly","pts":[[260,64],[263,61.9],[266,59.8],[269,57.8],[272,55.8],[275,54],[278,52.3],[281,50.8],[284,49.4],[287,48.3],[290,47.4],[293,46.7],[296,46.2],[299,46],[302,46.1],[305,46.3],[308,46.9],[311,47.7],[314,48.7],[317,49.9],[320,51.3],[323,52.9],[326,54.6],[329,56.5],[332,58.4],[335,60.5],[338,62.6],[341,64.7],[344,66.8],[347,68.9],[350,70.9],[353,72.8],[356,74.6],[359,76.2],[362,77.7],[365,79],[368,80],[371,80.9],[374,81.5],[377,81.9],[380,82],[383,81.9],[386,81.5],[389,80.9],[392,80],[395,79],[398,77.7],[401,76.2],[404,74.6],[407,72.8],[410,70.9],[413,68.9],[416,66.8],[419,64.7],[422,62.6],[425,60.5],[428,58.4],[431,56.5],[434,54.6],[437,52.9],[440,51.3],[443,49.9],[446,48.7],[449,47.7],[452,46.9],[455,46.3],[458,46.1],[461,46],[464,46.2],[467,46.7],[470,47.4],[473,48.3],[476,49.4],[479,50.8],[482,52.3],[485,54],[488,55.8],[491,57.8],[494,59.8],[497,61.9],[500,64]],"c":"force4","w":2.2},{"t":"text","p":[515,68],"s":"n = 3, energy 9E₁","c":"force4","size":11,"a":"start"},{"t":"arrow","p":[380,280,264,280],"c":"muted","w":1.2,"head":6},{"t":"arrow","p":[380,280,496,280],"c":"muted","w":1.2,"head":6},{"t":"text","p":[380,274],"s":"L","c":"ax","size":11},{"t":"text","p":[130,150],"s":"impenetrable","c":"muted","size":10},{"t":"text","p":[130,164],"s":"walls","c":"muted","size":10}]}
---
An electron in a potential well with impenetrable walls. The permitted energies grow as $n^2$: the second level is four times the first and the third nine times. On each level the wave function is drawn, a standing wave with $n$ half wavelengths and $n-1$ internal nodes.
:::

The energies grow as the square of the quantum number, as figure 1 shows. The lowest level, the **zero-point energy**, is not zero: a confined particle cannot be at rest, in agreement with the uncertainty principle. The order of magnitude depends strongly on $L$. For an electron in a well $0.1$ nm wide we have $E_1\approx37.6$ eV, the typical energy of the strongest atomic bonds; for $L=1$ nm it falls to $0.376$ eV and for $L=10$ nm to less than $4$ meV. A photon emitted in the jump from one level to another carries the energy $E_{n_2}-E_{n_1}$, and narrowing the well shifts the colour of the emitted light towards the blue.

This is the principle of **quantum dots**, semiconductor nanocrystals a few nanometres wide. The electrons inside them are confined in all three directions, and the colour of the light they emit depends on the size of the crystal: the smallest shine blue, the largest red. Moungi Bawendi, Louis Brus and Aleksey Yekimov received the Nobel Prize in Chemistry in 2023 for their discovery and synthesis, and quantum dots are found today in television screens and in the luminous markers used in biology.

A real well has walls of finite height. The wave function then penetrates into the walls with a tail that decreases exponentially, the electron has a little more space available and the levels are lowered; the number of bound states becomes finite, and above the edge of the well the electron is free. If the wall is thin, the tail can reach the other side: this is the tunnel effect, on which nuclear fusion in the Sun and alpha decay depend, both of which we shall meet in the chapters devoted to nuclei.

In two or three dimensions the levels are obtained by adding the contributions of the different directions. In a square box of side $L$ we have $E=\dfrac{h^2}{8mL^2}(n_x^2+n_y^2)$, and different states, such as $(1,2)$ and $(2,1)$, can have the same energy: they are called **degenerate**. In 1993 Michael Crommie, Christopher Lutz and Donald Eigler, at IBM, used the tip of a scanning tunnelling microscope, at $4$ K, to build a circular corral of $48$ iron atoms on a copper surface, with a radius of $7.13$ nm. The surface electrons trapped inside drew concentric rings of density, the standing waves of a particle in a circular box: a direct image of a confined wave function.

## The hydrogen atom {#idrogeno}

Hydrogen is the simplest atom and the most abundant in the universe: a proton and an electron bound by electrical attraction, with potential energy $U(r)=-e^2/(4\pi\varepsilon_0r)$. Solving the Schrödinger equation for this well, which widens upwards like a funnel, gives permitted energies that depend only on a whole number $n$, the **principal quantum number**.

::: legge Levels of the hydrogen atom
$$E_n=-\frac{m_ee^4}{8\varepsilon_0^2h^2}\frac{1}{n^2}=-\frac{13.6\ \mathrm{eV}}{n^2}$$
:::

The ground state, $n=1$, has energy $-13.6$ eV: to tear away the electron, that is, to **ionise** the atom, an energy of $13.6$ eV is needed, that of an ultraviolet photon of $91.2$ nm. The excited levels crowd together towards zero, which corresponds to the electron free and at rest far from the proton. Niels Bohr had obtained the same formula in 1913 with a model of circular orbits; quantum mechanics confirms Bohr’s energies and replaces the orbits with three-dimensional wave functions.

Each state is identified by four quantum numbers:

- the principal number $n=1,2,3,\dots$, which fixes the energy;
- the orbital number $\ell=0,1,\dots,n-1$, which fixes the magnitude of the angular momentum, $\sqrt{\ell(\ell+1)}\,\hbar$; states with $\ell=0,1,2,3$ are indicated by the letters $s,p,d,f$;
- the magnetic number $m_\ell=-\ell,\dots,+\ell$, which fixes the component of the angular momentum along an axis;
- the spin number $m_s=\pm\tfrac12$, which describes the orientation of the intrinsic angular momentum of the electron.

For a given $n$ there are $n$ values of $\ell$, each with $2\ell+1$ values of $m_\ell$ and two values of $m_s$: in all $2n^2$ states with the same energy. In the ground state the probability density of finding the electron at distance $r$ from the proton is greatest for $r=a_0=52.9$ pm; the cloud extends with an exponential tail, and no orbit has a definite radius.

::: figura livelli
{"w":760,"h":290,"items":[{"t":"line","p":[150,250.9,690,250.9],"c":"ax","w":1.6},{"t":"line","p":[150,92.7,690,92.7],"c":"ax","w":1.6},{"t":"line","p":[150,63.4,690,63.4],"c":"ax","w":1.6},{"t":"line","p":[150,53.2,690,53.2],"c":"muted","w":1.1},{"t":"line","p":[150,48.4,690,48.4],"c":"muted","w":1.1},{"t":"line","p":[150,45.9,690,45.9],"c":"muted","w":1.1},{"t":"line","p":[150,40,690,40],"c":"muted","w":1.1,"dash":true},{"t":"text","p":[142,254.9],"s":"n = 1   −13.6 eV","c":"ax","size":10,"a":"end"},{"t":"text","p":[142,96.7],"s":"n = 2   −3.4 eV","c":"ax","size":10,"a":"end"},{"t":"text","p":[142,67.4],"s":"n = 3   −1.5 eV","c":"ax","size":10,"a":"end"},{"t":"text","p":[142,42],"s":"n = ∞   0","c":"ax","size":10,"a":"end"},{"t":"arrow","p":[200,92.7,200,248.9],"c":"force4","w":2,"head":7},{"t":"arrow","p":[230,63.4,230,248.9],"c":"force4","w":2,"head":7},{"t":"arrow","p":[260,53.2,260,248.9],"c":"force4","w":2,"head":7},{"t":"text","p":[230,272],"s":"Lyman, ultraviolet","c":"force4","size":10},{"t":"arrow","p":[340,63.4,340,90.7],"c":"force","w":2,"head":7},{"t":"arrow","p":[370,53.2,370,90.7],"c":"force","w":2,"head":7},{"t":"arrow","p":[400,48.4,400,90.7],"c":"force","w":2,"head":7},{"t":"arrow","p":[430,45.9,430,90.7],"c":"force","w":2,"head":7},{"t":"text","p":[385,116],"s":"Balmer, visible","c":"force","size":10},{"t":"text","p":[332,80],"s":"Hα","c":"force","size":10,"a":"end"},{"t":"arrow","p":[560,53.2,560,61.4],"c":"force2","w":2,"head":7},{"t":"arrow","p":[590,48.4,590,61.4],"c":"force2","w":2,"head":7},{"t":"arrow","p":[620,45.9,620,61.4],"c":"force2","w":2,"head":7},{"t":"text","p":[590,86],"s":"Paschen, infrared","c":"force2","size":10}]}
---
The energy levels of the hydrogen atom and the first three series of transitions. Jumps to $n=1$ form the Lyman series, in the ultraviolet; those to $n=2$ the Balmer series, mostly visible; those to $n=3$ the Paschen series, in the infrared.
:::

The size of the excited states grows as $n^2a_0$. In a gas as dense as air an atom with $n=100$ would be ionised at the first collision. In the clouds of ionised gas around young stars, where densities are millions of billions of times lower than that of air, the electrons captured by protons slowly come down the ladder of levels. In 1965 Bertil Höglund and Peter Mezger, with the $43$ m radio telescope at Green Bank, observed in M17, in the Orion nebula and in another nine clouds the line emitted in the jump from $n=110$ to $n=109$, at a frequency of $5009$ MHz. A hydrogen atom with $n=110$ has a radius of about $0.64$ μm, more than ten thousand times that of the atom in its ground state. These **radio recombination lines** make it possible to measure the temperature and the motion of ionised gas throughout the Galaxy, because radio waves pass through the dust that obscures visible light.

## The spectral series {#serie}

When the electron jumps from a level $n_2$ to a lower level $n_1$, the atom emits a photon of energy $hf=E_{n_2}-E_{n_1}$; a photon with the same energy, when absorbed, produces the inverse jump. Dividing by $hc$ gives the formula that Johannes Rydberg had found empirically in 1888, generalising Johann Balmer’s formula of 1885 for the four visible lines.

::: legge Rydberg formula for hydrogen
$$\frac{1}{\lambda}=R_H\left(\frac{1}{n_1^2}-\frac{1}{n_2^2}\right),\qquad n_2>n_1$$
with $R_H=1.096{,}776\cdot10^{7}\ \mathrm{m^{-1}}$.
:::

The constant $R_H$ differs by five parts in ten thousand from the value $R_\infty=1.097{,}373\cdot10^7$ m⁻¹ that would hold for an infinitely heavy nucleus, because electron and proton rotate around their common centre of mass; the calculation involves the reduced mass $m_em_p/(m_e+m_p)$. Each value of $n_1$ gives a **series** of lines, which crowd towards a limit for $n_2\to\infty$:

- the **Lyman series** ($n_1=1$) runs from $121.6$ nm, the Lyman α line, to the limit of $91.2$ nm, in the far ultraviolet absorbed by the Earth’s atmosphere;
- the **Balmer series** ($n_1=2$) runs from $656.5$ nm, the red Hα line, to the limit of $364.7$ nm, and includes the lines Hβ at $486.3$ nm, Hγ at $434.2$ nm and Hδ at $410.3$ nm;
- the **Paschen series** ($n_1=3$) runs from $1875.6$ nm to the limit of $820.6$ nm, in the near infrared.

The values given are wavelengths in a vacuum. Catalogues of visible lines often use the wavelengths measured in air, shorter by about three parts in ten thousand because of the refractive index of air: Hα becomes $656.28$ nm, Hβ $486.13$ nm. Comparing a value in air with one in a vacuum produces an apparent error of almost two tenths of a nanometre, equal to a Doppler shift of over $80$ km/s.

::: figura balmer
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[660,"level n₂"],"y":[225,"wavelength, nm"],"sx":72,"sy":0.6,"xt":[[0,"2"],[2,"4"],[4,"6"],[6,"8"]],"yt":[[50,"400"],[150,"500"],[250,"600"],[350,"700"]]},{"t":"plot","o":[90,250],"sx":72,"sy":0.6,"pts":[[0,14.7],[8.6,14.7]],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[97.2,233.2],"s":"series limit, 364.7 nm","c":"muted","size":10,"a":"start"},{"t":"circle","p":[162,66.1,4.5],"c":"force"},{"t":"circle","p":[234,168.2,4.5],"c":"force"},{"t":"circle","p":[306,199.5,4.5],"c":"force"},{"t":"circle","p":[378,213.8,4.5],"c":"force"},{"t":"circle","p":[450,221.7,4.5],"c":"force"},{"t":"circle","p":[522,226.6,4.5],"c":"force"},{"t":"circle","p":[594,229.8,4.5],"c":"force"},{"t":"circle","p":[666,232.1,4.5],"c":"force"},{"t":"text","p":[172,70.1],"s":"Hα, 656.5 nm","c":"force","size":10,"a":"start"},{"t":"text","p":[244,172.2],"s":"Hβ, 486.3 nm","c":"force","size":10,"a":"start"},{"t":"text","p":[316,193.5],"s":"Hγ, 434.2 nm","c":"force","size":10,"a":"start"},{"t":"text","p":[388,203.8],"s":"Hδ, 410.3 nm","c":"force","size":10,"a":"start"}]}
---
The wavelength of the Balmer lines as a function of the upper level $n_2$, calculated with the Rydberg formula. The lines crowd towards the series limit at $364.7$ nm, beyond which the atom absorbs continuously because the photon is enough to ionise it.
:::

Figure 3 shows how the Balmer lines approach the series limit. Beyond the limit the absorption becomes continuous: every photon with $\lambda<364.7$ nm can tear an electron from the level $n=2$. In the spectra of hot stars this produces an abrupt drop in the light below $365$ nm, the **Balmer jump**, whose size depends on the temperature and density of the stellar atmosphere. In the same way neutral hydrogen absorbs all photons with $\lambda<91.2$ nm, the limit of the Lyman series: the extreme ultraviolet light of distant stars is largely hidden by interstellar gas.

The reduced mass made a discovery possible. In deuterium, the isotope of hydrogen with a neutron in the nucleus, the nucleus weighs twice as much, the Rydberg constant grows slightly and all the lines shift towards the blue: for Hα the shift is about $0.18$ nm, the Doppler equivalent of about $82$ km/s. At the end of 1931 Harold Urey, Ferdinand Brickwedde and George Murphy distilled liquid hydrogen to concentrate the heavy isotope and found next to the Balmer lines faint companions, in the predicted positions. Urey received the Nobel Prize in Chemistry in 1934. The same shift today makes it possible to measure the ratio between deuterium and hydrogen in interstellar gas and in the distant clouds that absorb the light of quasars; deuterium was formed almost entirely in the first few minutes after the Big Bang, and its abundance is a measurement of the density of ordinary matter in the universe. In comet 67P the Rosetta probe instead measured the ratio between deuterium and hydrogen with a mass spectrometer, as we saw in the chapter [Charged particles in magnetic fields](unit:physics-32).

## Spin, exclusion principle and periodic table {#esclusione}

The electron possesses an intrinsic angular momentum, **spin**, with component $\pm\hbar/2$ along any axis, and an associated magnetic moment, which the Stern and Gerlach experiment separates into two beams, as we saw in the chapter [Maxwell’s equations and the magnetism of matter](unit:physics-35). In atoms with several electrons a rule stated by Wolfgang Pauli in 1925 comes in.

::: legge Pauli exclusion principle
Two electrons of the same atom, or more generally two identical fermions in the same system, cannot occupy the same quantum state, that is, have the same four quantum numbers.
:::

Without the exclusion principle all the electrons of an atom would fall into the state $n=1$ and chemistry would be uniform. The principle instead forces the electrons to fill successive **shells**: the shell $n=1$ holds $2$ electrons, the shell $n=2$ holds $8$, the shell $n=3$ holds $18$. Within each shell the electrons with smaller $\ell$, which penetrate further towards the nucleus, are more tightly bound, and the subshells fill in a precise order: $1s$, $2s$, $2p$, $3s$, $3p$, $4s$, $3d$ and so on.

This structure can be read in the **first ionisation energy**, the energy needed to tear away the outermost electron. Helium, with its $n=1$ shell complete, is the most difficult atom to ionise, $24.6$ eV. Lithium has a single electron in the shell $n=2$, far from the nucleus and screened by the two inner electrons, and is ionised with a mere $5.4$ eV. Along the second period the energy grows up to the $21.6$ eV of neon, which closes the shell, then collapses to the $5.1$ eV of sodium and climbs back up to the $15.8$ eV of argon. The noble gases, with complete shells, are inert; the alkali metals, with a solitary electron, are the most reactive. Mendeleev’s chemical periodicity, discovered in 1869 without any knowledge of electrons, reflects the shell structure imposed by the exclusion principle. The theme is developed in chemistry in the chapters [Atomic levels and spectra](unit:chemistry-04) and [Periodicity and effective charge](unit:chemistry-05).

::: figura ionizzazione
{"w":760,"h":285,"items":[{"t":"axes","o":[70,250],"x":[670,"atomic number Z"],"y":[225,"ionisation energy, eV"],"sx":29,"sy":8,"xt":[[1,"1"],[5,"5"],[10,"10"],[15,"15"]],"yt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"]]},{"t":"plot","o":[70,250],"sx":29,"sy":8,"pts":[[1,13.598],[2,24.587],[3,5.392],[4,9.323],[5,8.298],[6,11.26],[7,14.534],[8,13.618],[9,17.423],[10,21.565],[11,5.139],[12,7.646],[13,5.986],[14,8.152],[15,10.487],[16,10.36],[17,12.968],[18,15.76],[19,4.341],[20,6.113]],"c":"force2","w":1.8},{"t":"circle","p":[99,141.2,3.5],"c":"force2"},{"t":"circle","p":[128,53.3,3.5],"c":"force2"},{"t":"circle","p":[157,206.9,3.5],"c":"force2"},{"t":"circle","p":[186,175.4,3.5],"c":"force2"},{"t":"circle","p":[215,183.6,3.5],"c":"force2"},{"t":"circle","p":[244,159.9,3.5],"c":"force2"},{"t":"circle","p":[273,133.7,3.5],"c":"force2"},{"t":"circle","p":[302,141.1,3.5],"c":"force2"},{"t":"circle","p":[331,110.6,3.5],"c":"force2"},{"t":"circle","p":[360,77.5,3.5],"c":"force2"},{"t":"circle","p":[389,208.9,3.5],"c":"force2"},{"t":"circle","p":[418,188.8,3.5],"c":"force2"},{"t":"circle","p":[447,202.1,3.5],"c":"force2"},{"t":"circle","p":[476,184.8,3.5],"c":"force2"},{"t":"circle","p":[505,166.1,3.5],"c":"force2"},{"t":"circle","p":[534,167.1,3.5],"c":"force2"},{"t":"circle","p":[563,146.3,3.5],"c":"force2"},{"t":"circle","p":[592,123.9,3.5],"c":"force2"},{"t":"circle","p":[621,215.3,3.5],"c":"force2"},{"t":"circle","p":[650,201.1,3.5],"c":"force2"},{"t":"text","p":[137,57.3],"s":"He","c":"force","size":11,"a":"start"},{"t":"text","p":[360,67.5],"s":"Ne","c":"force","size":11},{"t":"text","p":[592,113.9],"s":"Ar","c":"force","size":11},{"t":"text","p":[157,222.9],"s":"Li","c":"force4","size":11},{"t":"text","p":[389,224.9],"s":"Na","c":"force4","size":11},{"t":"text","p":[621,231.3],"s":"K","c":"force4","size":11},{"t":"text","p":[505,58],"s":"noble gases at the top, alkali metals at the bottom","c":"ax","size":10}]}
---
The first ionisation energy of the elements from hydrogen to calcium, according to NIST data. The maxima fall on the noble gases, with complete shells, and the minima on the alkali metals, with a single, weakly bound outer electron.
:::

Figure 4 has a direct echo in stellar spectra. Elements with a low ionisation energy, such as sodium and calcium, have resonance lines, that is, transitions that start from the ground state of the atom or of the ion, in the visible and near ultraviolet. In cool stars like the Sun these lines are very evident even for elements of low abundance. The most intense lines of the visible spectrum of the Sun are the H and K lines of ionised calcium, at $396.8$ and $393.4$ nm, and the yellow pair of sodium, at $589.0$ and $589.6$ nm, the same ones that Janssen saw next to the helium line.

The exclusion principle also supports whole stars. In the core of a white dwarf, such as Sirius B, matter is so compressed that the electrons occupy all the available low-energy states; compressing it further would mean taking electrons to states of ever higher momentum. From this comes a pressure, **degeneracy pressure**, which exists even at zero temperature and prevents the star from collapsing under its own weight.

## Lines in a magnetic field: the Zeeman effect {#zeeman}

An electron in an atom has an orbital magnetic moment and a spin one. In a magnetic field $B$ the energy of a level shifts by an amount proportional to $B$ and to the component of the angular momentum along the field, and a level splits into several sublevels. A spectral line then separates into several components, as Pieter Zeeman discovered in 1896. For a simple line the separation between the extreme components and the original line is, in wavelength,
$$\Delta\lambda=g\,\frac{e\lambda^2B}{4\pi m_ec},$$
where $g$ is a numerical factor, the Landé factor, which depends on the levels involved.

In June 1908, at the Mount Wilson observatory, George Ellery Hale observed that the lines in the spectrum of sunspots split into components polarised in opposite ways. It was the first measurement of a magnetic field outside the Earth: about $3000$ gauss, that is, $0.3$ T, thousands of times the Earth’s field. For the iron line at $630.25$ nm, with $g=2.5$, a field of $0.3$ T separates the components by about $14$ pm, a few hundredths of a nanometre: enough for a large spectrograph like Hale’s, nine metres long. Today solar telescopes map the magnetic field over the whole surface of the Sun by measuring the polarisation of sensitive lines, and the Zeeman effect reveals fields of thousands of gauss in many stars and of millions of gauss in some white dwarfs.

The same principle, applied to nuclei, underlies **magnetic resonance**. The proton too has a spin and a magnetic moment: in a field $B$ the two spin states differ by an energy proportional to $B$, and a radio wave of frequency $f=42.58$ MHz per tesla induces the passage between the two states. In a $1.5$ T scanner the frequency is about $64$ MHz; from the intensity and relaxation time of the signals images of the tissues are reconstructed. In the hydrogen atom the spin of the electron and that of the proton can be parallel or antiparallel, and the jump between the two configurations produces the $21$ cm line described in the chapter [Induction, oscillating circuits and radio](unit:physics-34). Measuring the Zeeman splitting of this line reveals fields of a few microgauss in interstellar clouds, that is, a few tenths of a nanotesla.

## X-rays and atomic number {#raggix}

In an X-ray tube the electrons, accelerated by a potential difference $V$ of tens of kilovolts, strike a metal target. The spectrum emitted has two components. The first is continuous: the electrons braked by the nuclei radiate photons of every energy up to a maximum $eV$, when an electron gives up all its kinetic energy in a single photon. The continuous spectrum therefore stops at a minimum wavelength
$$\lambda_{\min}=\frac{hc}{eV},$$
which is about $35$ pm for a $35$ kV tube and depends only on the voltage, whatever the metal of the target.

The second component consists of intense lines, characteristic of the element. An electron of the beam can tear an electron from the innermost shell, the K shell with $n=1$; an electron of the L shell, with $n=2$, then comes down to fill the vacancy and emits a photon, the $K_\alpha$ line. The inner electrons feel almost the whole charge of the nucleus, screened only by the other electron of the K shell, and the energy of the line is, to a good approximation,
$$E_{K\alpha}\approx\frac34\cdot13.6\ \mathrm{eV}\cdot(Z-1)^2.$$

In 1913 and 1914 Henry Moseley measured the $K_\alpha$ lines of dozens of elements and found that the square root of the frequency grows linearly with the ordinal number of the element. Until then the periodic table had been ordered by atomic mass, with some unexplained inversions; Moseley showed that the right number is the charge of the nucleus, the **atomic number** $Z$, and identified the empty places of the elements still to be discovered, such as those with $Z=43$, $61$, $72$ and $75$. Moseley died in 1915, at the age of twenty-seven, in the battle of Gallipoli.

For iron, with $Z=26$, Moseley’s formula gives about $6.4$ keV, that is, a wavelength of $0.19$ nm. The iron line at $6.4$ keV is one of the most important in X-ray astronomy. Iron is abundant, because it is the end point of nuclear reactions in massive stars and in supernova explosions, and the line arises when cold gas is illuminated by intense X-rays. In 1995 Yasuo Tanaka and co-workers, with the Japanese satellite ASCA, observed the active galaxy MCG-6-30-15 for over four days. The iron line appeared extremely wide, with velocities of about a third of the speed of light, and asymmetrical, with a long tail towards low energies: the shape expected for the innermost regions of a disc of gas rotating around a black hole, where the relativistic Doppler effect and the gravitational redshift add up.

## Lasers: coherent light by stimulated emission {#laser}

In 1917 Albert Einstein, studying the equilibrium between matter and black-body radiation, showed that an atom can exchange a photon with the radiation field in three ways:

1. **absorption**: a photon of energy $hf=E_2-E_1$ takes the atom from the level $E_1$ to the level $E_2$;
2. **spontaneous emission**: the excited atom returns to the level $E_1$, emitting a photon in a random direction and at a random instant;
3. **stimulated emission**: a photon of energy $hf$ passing near the excited atom induces it to come down, and the new photon has the same frequency, the same phase, the same direction and the same polarisation as the first.

::: figura laser
{"w":760,"h":280,"items":[{"t":"line","p":[60,80,220,80],"c":"ax","w":2},{"t":"line","p":[60,190,220,190],"c":"ax","w":2},{"t":"text","p":[54,84],"s":"E₂","c":"ax","size":11,"a":"end"},{"t":"text","p":[54,194],"s":"E₁","c":"ax","size":11,"a":"end"},{"t":"poly","pts":[[60,135],[61.1,137.5],[62.3,139.3],[63.4,140],[64.5,139.3],[65.7,137.5],[66.8,135],[67.9,132.5],[69.1,130.7],[70.2,130],[71.3,130.7],[72.5,132.5],[73.6,135],[74.7,137.5],[75.9,139.3],[77,140],[78.1,139.3],[79.3,137.5],[80.4,135],[81.5,132.5],[82.7,130.7],[83.8,130],[84.9,130.7],[86.1,132.5],[87.2,135],[88.3,137.5],[89.5,139.3],[90.6,140],[91.7,139.3],[92.9,137.5],[94,135],[95.1,132.5],[96.3,130.7],[97.4,130],[98.5,130.7],[99.7,132.5],[100.8,135],[101.9,137.5],[103.1,139.3],[104.2,140],[105.3,139.3],[106.5,137.5],[107.6,135],[108.7,132.5],[109.9,130.7],[111,130],[112.1,130.7],[113.3,132.5],[114.4,135],[115.5,137.5],[116.7,139.3],[117.8,140],[118.9,139.3],[120.1,137.5],[121.2,135],[122.3,132.5],[123.5,130.7],[124.6,130],[125.7,130.7],[126.9,132.5],[128,135]],"c":"accent","w":1.8},{"t":"arrow","p":[126,135,138,135],"c":"accent","w":1.8,"head":7},{"t":"arrow","p":[150,186,150,86],"c":"force","w":2.2,"head":8},{"t":"circle","p":[150,80,6],"c":"force"},{"t":"text","p":[140,236],"s":"absorption","c":"ax","size":11},{"t":"line","p":[310,80,470,80],"c":"ax","w":2},{"t":"line","p":[310,190,470,190],"c":"ax","w":2},{"t":"text","p":[304,84],"s":"E₂","c":"ax","size":11,"a":"end"},{"t":"text","p":[304,194],"s":"E₁","c":"ax","size":11,"a":"end"},{"t":"arrow","p":[400,84,400,184],"c":"force","w":2.2,"head":8},{"t":"circle","p":[400,190,6],"c":"force"},{"t":"poly","pts":[[410,128],[412.2,129.7],[414.1,130.8],[415.5,130.9],[416.3,129.8],[416.6,127.6],[416.6,124.8],[416.6,122.1],[416.9,119.9],[417.7,118.7],[419.1,118.8],[421,119.9],[423.2,121.7],[425.4,123.4],[427.3,124.5],[428.7,124.6],[429.5,123.5],[429.8,121.3],[429.8,118.5],[429.8,115.7],[430.1,113.5],[430.9,112.4],[432.3,112.5],[434.2,113.6],[436.4,115.3],[438.6,117.1],[440.5,118.2],[441.9,118.3],[442.7,117.1],[443,114.9],[443,112.2],[443,109.4],[443.3,107.2],[444.1,106.1],[445.5,106.1],[447.4,107.3],[449.6,109],[451.8,110.7],[453.7,111.8],[455.1,111.9],[455.9,110.8],[456.2,108.6],[456.2,105.8],[456.2,103],[456.5,100.9],[457.3,99.7],[458.7,99.8],[460.6,100.9],[462.8,102.7],[465,104.4],[466.9,105.5],[468.3,105.6],[469.1,104.5],[469.4,102.3],[469.4,99.5],[469.4,96.7],[469.7,94.5],[470.5,93.4],[471.9,93.5],[473.8,94.6],[476,96.3]],"c":"accent","w":1.8},{"t":"arrow","p":[474.2,97.2,485,92],"c":"accent","w":1.8,"head":7},{"t":"text","p":[390,236],"s":"spontaneous emission","c":"ax","size":11},{"t":"line","p":[560,80,720,80],"c":"ax","w":2},{"t":"line","p":[560,190,720,190],"c":"ax","w":2},{"t":"text","p":[554,84],"s":"E₂","c":"ax","size":11,"a":"end"},{"t":"text","p":[554,194],"s":"E₁","c":"ax","size":11,"a":"end"},{"t":"poly","pts":[[550,135],[551.3,137.5],[552.6,139.3],[553.9,140],[555.2,139.3],[556.5,137.5],[557.8,135],[559.1,132.5],[560.4,130.7],[561.7,130],[563,130.7],[564.3,132.5],[565.6,135],[566.9,137.5],[568.2,139.3],[569.5,140],[570.8,139.3],[572.1,137.5],[573.4,135],[574.7,132.5],[576,130.7],[577.3,130],[578.6,130.7],[579.9,132.5],[581.2,135],[582.5,137.5],[583.8,139.3],[585.1,140],[586.4,139.3],[587.7,137.5],[589,135],[590.3,132.5],[591.6,130.7],[592.9,130],[594.2,130.7],[595.5,132.5],[596.8,135],[598.1,137.5],[599.4,139.3],[600.7,140],[602,139.3],[603.3,137.5],[604.6,135],[605.9,132.5],[607.2,130.7],[608.5,130],[609.8,130.7],[611.1,132.5],[612.4,135],[613.7,137.5],[615,139.3],[616.3,140],[617.6,139.3],[618.9,137.5],[620.2,135],[621.5,132.5],[622.8,130.7],[624.1,130],[625.4,130.7],[626.7,132.5],[628,135]],"c":"accent","w":1.8},{"t":"arrow","p":[626,135,638,135],"c":"accent","w":1.8,"head":7},{"t":"arrow","p":[650,84,650,184],"c":"force","w":2.2,"head":8},{"t":"circle","p":[650,190,6],"c":"force"},{"t":"poly","pts":[[662,124],[663.2,126.5],[664.3,128.3],[665.5,129],[666.7,128.3],[667.8,126.5],[669,124],[670.2,121.5],[671.3,119.7],[672.5,119],[673.7,119.7],[674.8,121.5],[676,124],[677.2,126.5],[678.3,128.3],[679.5,129],[680.7,128.3],[681.8,126.5],[683,124],[684.2,121.5],[685.3,119.7],[686.5,119],[687.7,119.7],[688.8,121.5],[690,124],[691.2,126.5],[692.3,128.3],[693.5,129],[694.7,128.3],[695.8,126.5],[697,124],[698.2,121.5],[699.3,119.7],[700.5,119],[701.7,119.7],[702.8,121.5],[704,124],[705.2,126.5],[706.3,128.3],[707.5,129],[708.7,128.3],[709.8,126.5],[711,124],[712.2,121.5],[713.3,119.7],[714.5,119],[715.7,119.7],[716.8,121.5],[718,124],[719.2,126.5],[720.3,128.3],[721.5,129],[722.7,128.3],[723.8,126.5],[725,124],[726.2,121.5],[727.3,119.7],[728.5,119],[729.7,119.7],[730.8,121.5],[732,124]],"c":"accent","w":1.8},{"t":"arrow","p":[730,124,742,124],"c":"accent","w":1.8,"head":7},{"t":"poly","pts":[[662,146],[663.2,148.5],[664.3,150.3],[665.5,151],[666.7,150.3],[667.8,148.5],[669,146],[670.2,143.5],[671.3,141.7],[672.5,141],[673.7,141.7],[674.8,143.5],[676,146],[677.2,148.5],[678.3,150.3],[679.5,151],[680.7,150.3],[681.8,148.5],[683,146],[684.2,143.5],[685.3,141.7],[686.5,141],[687.7,141.7],[688.8,143.5],[690,146],[691.2,148.5],[692.3,150.3],[693.5,151],[694.7,150.3],[695.8,148.5],[697,146],[698.2,143.5],[699.3,141.7],[700.5,141],[701.7,141.7],[702.8,143.5],[704,146],[705.2,148.5],[706.3,150.3],[707.5,151],[708.7,150.3],[709.8,148.5],[711,146],[712.2,143.5],[713.3,141.7],[714.5,141],[715.7,141.7],[716.8,143.5],[718,146],[719.2,148.5],[720.3,150.3],[721.5,151],[722.7,150.3],[723.8,148.5],[725,146],[726.2,143.5],[727.3,141.7],[728.5,141],[729.7,141.7],[730.8,143.5],[732,146]],"c":"accent","w":1.8},{"t":"arrow","p":[730,146,742,146],"c":"accent","w":1.8,"head":7},{"t":"text","p":[640,236],"s":"stimulated emission","c":"ax","size":11},{"t":"text","p":[380,264],"s":"photons drawn as waves; the dot indicates the level occupied after the process","c":"muted","size":10}]}
---
Einstein’s three processes for a two-level atom. In absorption a photon disappears and the atom goes up; in spontaneous emission the atom comes down and emits a photon in any direction; in stimulated emission an incoming photon causes the descent, and two identical photons come out.
:::

Stimulated emission, illustrated in figure 5, is an amplification: one photon becomes two, two become four. For amplification to prevail over absorption, however, there must be more atoms in the upper level than in the lower one, a **population inversion**. In thermal equilibrium the opposite happens: the ratio between the populations of two levels with the same number of states is $N_2/N_1=e^{-(E_2-E_1)/kT}$, and for a separation of $2$ eV at room temperature it is about $10^{-34}$. Even at infinite temperature the two populations would at most become equal. The inversion is obtained only out of equilibrium, by “pumping” energy into the system with flashes of light, electric discharges or chemical reactions, and by exploiting a **metastable** upper level, which lives long enough to accumulate atoms.

The first device to work operated with microwaves. In 1954 James Gordon, Herbert Zeiger and Charles Townes, at Columbia University, separated the ammonia molecules in the upper state of a transition at $23.87$ GHz and sent them into a resonant cavity: this was the **maser**, an acronym for microwave amplification by stimulated emission of radiation. On 16 May 1960, at the Hughes laboratories, Theodore Maiman operated the first **laser**, with a ruby crystal pumped by a flash lamp, which emitted red light at $694.3$ nm. The mirrors at the ends of the crystal, one of them partially transparent, sent the photons back and forth, and only those directed along the axis were amplified for long: this is why a laser beam is so narrow, monochromatic and coherent.

Astronomy uses lasers in many ways. Large telescopes project into the sky a beam at $589$ nm, tuned to the yellow sodium line, which excites a layer of sodium atoms at an altitude of about $90$ km, left over from the meteors that burn in the upper atmosphere. The bright spot that forms, a **laser guide star**, allows the adaptive optics to measure at every instant the distortion produced by turbulence and to correct it with a deformable mirror, in any direction in the sky. On the Moon, moreover, the Apollo 11 astronauts left in 1969 a panel of a hundred corner-cube reflectors, which send light back exactly in the direction it comes from. The laser pulses sent from the Earth take about $2.56$ s for the round trip, and by measuring the time the distance of the Moon is known to a precision of a few millimetres: the Moon is moving away from the Earth by $3.8$ cm per year, because of the tides.

## Natural masers and lasers {#maser}

In space the conditions for a population inversion arise spontaneously. In molecular clouds the densities are so low that collisions, which would tend to restore thermal equilibrium, are rare; the infrared radiation of a star that is forming, or the collisions in a shock wave, can then populate an upper level more than the lower one. Along paths that can exceed the distance between the Earth and the Sun, the gas amplifies the radiation at that frequency like a laboratory maser.

In 1965 the group of Harold Weaver, in Berkeley, observed towards the Orion nebula and towards other clouds a line at $1665$ MHz that was too intense, too narrow and too polarised to be thermal emission; they jokingly called it “mysterium”, until it was understood that it came from the hydroxyl radical, OH, in maser conditions. In 1969 Townes’s group discovered the emission of water at $22.235$ GHz, a wavelength of $1.35$ cm, in Orion and in other star-forming regions; some sources showed brightness temperatures of at least a billion kelvins, impossible for a gas in equilibrium. Astrophysical masers are so compact and bright that networks of radio telescopes spread over different continents measure their positions with precisions of millionths of an arcsecond.

The most famous case is the galaxy NGC 4258. Around its nucleus a disc of gas seen almost edge-on contains clouds of water vapour that emit as masers, and their velocities, of hundreds of kilometres per second, decrease with distance from the centre as Kepler’s third law predicts. The rotation requires a black hole of about $4\cdot10^7$ solar masses at the centre. By following for years the positions, velocities and accelerations of the single clouds, the motion in kilometres per second is compared with the angular motion in microarcseconds per year, and the distance of the galaxy is derived in a purely geometrical way. In 2019 Mark Reid, Dominic Pesce and Adam Riess obtained $7.576$ million parsecs, with an overall uncertainty of about $1.5$ per cent. This distance is one of the rungs that support the cosmic distance scale and the measurement of the Hubble constant.

Planets too have natural lasers. In 1981 Michael Mumma and co-workers, measuring with a very-high-resolution infrared spectrometer the lines of carbon dioxide in the atmosphere of Mars at $10.4$ μm, found that the gas was amplifying the radiation instead of absorbing it. In the upper atmosphere of Mars, at an altitude of some seventy kilometres, sunlight pumps the $\mathrm{CO_2}$ molecules and the low density prevents collisions from bringing them back to equilibrium. Shortly afterwards the same phenomenon was observed on Venus. It is the same mechanism as that of industrial carbon dioxide lasers, which cut steel sheets with the same infrared bands around $10$ μm.

## The lines of stars {#stelle}

In 1814 Joseph von Fraunhofer, breaking up the light of the Sun with a prism of great quality, counted over $570$ dark lines and labelled the main ones with the letters from A to K: the C line is Hα, the D line the sodium pair, the F line is Hβ, the H and K lines those of ionised calcium. In 1859 Gustav Kirchhoff and Robert Bunsen showed that every element, heated in a flame, emits bright lines in the same positions in which it absorbs: the dark lines of the Sun arise in the cooler gases of the solar atmosphere, which absorb the continuous light coming from the hotter layers beneath.

Stars are classified according to the lines they show into the classes O, B, A, F, G, K, M, introduced at Harvard and described in the chapter [Thermal radiation and starlight](unit:physics-30). The Balmer lines, extremely weak in the Sun, reach their greatest intensity in type A stars, such as Vega and Sirius A, at about $10{,}000$ K, and weaken again in hotter stars. The explanation requires two laws of statistical physics. A Balmer line in absorption starts from the level $n=2$, and the fraction of hydrogen atoms in that level is given by Boltzmann’s law:
$$\frac{N_2}{N_1}=\frac{g_2}{g_1}\,e^{-(E_2-E_1)/kT}=4\,e^{-10.2\ \mathrm{eV}/kT}.$$
The factor $4$ is the ratio between the numbers of states, $2n^2$, of the two levels. In the photosphere of the Sun, at $5772$ K, $N_2/N_1$ is about $5\cdot10^{-9}$; at $10{,}000$ K it rises to about $3\cdot10^{-5}$, six thousand times more. As the temperature rises further, however, the atoms lose their electron: the fraction of ionised hydrogen is given by the equation that Meghnad Saha published in 1920, and grows rapidly beyond $9000$ K.

::: figura saha
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[650,"temperature, K"],"y":[225,"fraction in n = 2, millionths"],"sx":28,"sy":20,"xt":[[0,"5000"],[5,"10,000"],[10,"15,000"],[15,"20,000"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]]},{"t":"plot","o":[90,250],"sx":28,"sy":20,"pts":[[0,0.0002094],[0.05,0.0002647],[0.1,0.000333],[0.15,0.0004172],[0.2,0.0005204],[0.25,0.0006464],[0.3,0.0007996],[0.35,0.0009852],[0.4,0.0012091],[0.45,0.0014785],[0.5,0.0018012],[0.55,0.0021866],[0.6,0.0026452],[0.65,0.0031893],[0.7,0.0038327],[0.75,0.0045912],[0.8,0.0054828],[0.85,0.0065276],[0.9,0.0077485],[0.95,0.0091714],[1,0.010825],[1.05,0.0127419],[1.1,0.0149581],[1.15,0.0175141],[1.2,0.0204547],[1.25,0.0238297],[1.3,0.0276942],[1.35,0.0321093],[1.4,0.0371421],[1.45,0.0428668],[1.5,0.0493645],[1.55,0.0567243],[1.6,0.0650438],[1.65,0.0744294],[1.7,0.0849972],[1.75,0.0968734],[1.8,0.1101951],[1.85,0.1251107],[1.9,0.1417811],[1.95,0.1603796],[2,0.1810932],[2.05,0.2041228],[2.1,0.2296841],[2.15,0.2580078],[2.2,0.2893407],[2.25,0.3239455],[2.3,0.3621016],[2.35,0.4041053],[2.4,0.4502695],[2.45,0.5009241],[2.5,0.5564155],[2.55,0.6171058],[2.6,0.6833723],[2.65,0.7556059],[2.7,0.8342096],[2.75,0.919596],[2.8,1.0121848],[2.85,1.1123989],[2.9,1.2206604],[2.95,1.3373854],[3,1.4629778],[3.05,1.5978224],[3.1,1.7422763],[3.15,1.8966602],[3.2,2.0612471],[3.25,2.2362516],[3.3,2.4218166],[3.35,2.618],[3.4,2.8247605],[3.45,3.041943],[3.5,3.2692644],[3.55,3.5062992],[3.6,3.7524673],[3.65,4.0070228],[3.7,4.2690465],[3.75,4.5374409],[3.8,4.8109305],[3.85,5.0880665],[3.9,5.3672378],[3.95,5.6466877],[4,5.9245373],[4.05,6.1988146],[4.1,6.4674896],[4.15,6.728513],[4.2,6.9798592],[4.25,7.2195702],[4.3,7.4457992],[4.35,7.6568518],[4.4,7.8512239],[4.45,8.0276324],[4.5,8.1850402],[4.55,8.3226716],[4.6,8.4400207],[4.65,8.5368501],[4.7,8.6131819],[4.75,8.6692826],[4.8,8.7056406],[4.85,8.7229407],[4.9,8.7220349],[4.95,8.7039119],[5,8.6696662],[5.05,8.6204687],[5.1,8.5575386],[5.15,8.4821177],[5.2,8.3954487],[5.25,8.2987553],[5.3,8.1932265],[5.35,8.0800039],[5.4,7.9601721],[5.45,7.8347514],[5.5,7.7046933],[5.55,7.570878],[5.6,7.4341137],[5.65,7.2951371],[5.7,7.1546154],[5.75,7.0131486],[5.8,6.8712732],[5.85,6.7294655],[5.9,6.5881459],[5.95,6.447683],[6,6.3083973],[6.05,6.170566],[6.1,6.0344262],[6.15,5.9001791],[6.2,5.7679936],[6.25,5.6380093],[6.3,5.5103399],[6.35,5.3850761],[6.4,5.2622878],[6.45,5.1420271],[6.5,5.0243301],[6.55,4.9092189],[6.6,4.7967036],[6.65,4.6867837],[6.7,4.5794494],[6.75,4.4746835],[6.8,4.3724618],[6.85,4.2727544],[6.9,4.175527],[6.95,4.080741],[7,3.9883546],[7.05,3.8983235],[7.1,3.8106011],[7.15,3.7251394],[7.2,3.641889],[7.25,3.5607997],[7.3,3.4818209],[7.35,3.4049015],[7.4,3.3299906],[7.45,3.2570373],[7.5,3.185991],[7.55,3.1168019],[7.6,3.0494204],[7.65,2.9837978],[7.7,2.9198863],[7.75,2.8576387],[7.8,2.797009],[7.85,2.737952],[7.9,2.6804234],[7.95,2.6243801],[8,2.56978],[8.05,2.5165821],[8.1,2.4647462],[8.15,2.4142334],[8.2,2.3650058],[8.25,2.3170265],[8.3,2.2702597],[8.35,2.2246704],[8.4,2.1802248],[8.45,2.1368902],[8.5,2.0946344],[8.55,2.0534268],[8.6,2.0132371],[8.65,1.9740362],[8.7,1.9357959],[8.75,1.8984889],[8.8,1.8620884],[8.85,1.8265688],[8.9,1.7919052],[8.95,1.7580732],[9,1.7250495],[9.05,1.6928114],[9.1,1.6613367],[9.15,1.6306043],[9.2,1.6005933],[9.25,1.5712837],[9.3,1.5426561],[9.35,1.5146917],[9.4,1.4873723],[9.45,1.4606801],[9.5,1.4345979],[9.55,1.4091093],[9.6,1.3841981],[9.65,1.3598486],[9.7,1.3360458],[9.75,1.312775],[9.8,1.2900219],[9.85,1.2677728],[9.9,1.2460143],[9.95,1.2247334],[10,1.2039175],[10.05,1.1835545],[10.1,1.1636325],[10.15,1.1441401],[10.2,1.1250661],[10.25,1.1063996],[10.3,1.0881303],[10.35,1.0702479],[10.4,1.0527426],[10.45,1.0356047],[10.5,1.0188251],[10.55,1.0023945],[10.6,0.9863044],[10.65,0.9705461],[10.7,0.9551115],[10.75,0.9399924],[10.8,0.925181],[10.85,0.9106699],[10.9,0.8964515],[10.95,0.8825189],[11,0.868865],[11.05,0.855483],[11.1,0.8423665],[11.15,0.829509],[11.2,0.8169044],[11.25,0.8045465],[11.3,0.7924296],[11.35,0.780548],[11.4,0.768896],[11.45,0.7574684],[11.5,0.7462598],[11.55,0.7352652],[11.6,0.7244796],[11.65,0.7138982],[11.7,0.7035163],[11.75,0.6933292],[11.8,0.6833327],[11.85,0.6735222],[11.9,0.6638937],[11.95,0.654443],[12,0.6451661],[12.05,0.6360591],[12.1,0.6271182],[12.15,0.6183398],[12.2,0.6097202],[12.25,0.601256],[12.3,0.5929437],[12.35,0.58478],[12.4,0.5767616],[12.45,0.5688855],[12.5,0.5611485],[12.55,0.5535476],[12.6,0.54608],[12.65,0.5387427],[12.7,0.531533],[12.75,0.5244482],[12.8,0.5174856],[12.85,0.5106427],[12.9,0.5039169],[12.95,0.4973059],[13,0.4908071],[13.05,0.4844183],[13.1,0.4781373],[13.15,0.4719617],[13.2,0.4658894],[13.25,0.4599183],[13.3,0.4540464],[13.35,0.4482716],[13.4,0.442592],[13.45,0.4370056],[13.5,0.4315106],[13.55,0.4261051],[13.6,0.4207874],[13.65,0.4155557],[13.7,0.4104083],[13.75,0.4053436],[13.8,0.4003598],[13.85,0.3954555],[13.9,0.3906291],[13.95,0.3858791],[14,0.3812039],[14.05,0.3766022],[14.1,0.3720725],[14.15,0.3676134],[14.2,0.3632237],[14.25,0.3589019],[14.3,0.3546468],[14.35,0.3504571],[14.4,0.3463316],[14.45,0.3422691],[14.5,0.3382684],[14.55,0.3343283],[14.6,0.3304478],[14.65,0.3266256],[14.7,0.3228608],[14.75,0.3191523],[14.8,0.315499],[14.85,0.3119],[14.9,0.3083542],[14.95,0.3048607],[15,0.3014185],[15.05,0.2980268],[15.1,0.2946845],[15.15,0.2913909],[15.2,0.288145],[15.25,0.284946],[15.3,0.281793],[15.35,0.2786853],[15.4,0.2756221],[15.45,0.2726025],[15.5,0.2696258],[15.55,0.2666913],[15.6,0.2637982],[15.65,0.2609457],[15.7,0.2581333],[15.75,0.2553602],[15.8,0.2526257],[15.85,0.2499292],[15.9,0.24727],[15.95,0.2446475],[16,0.2420611],[16.05,0.2395101],[16.1,0.236994],[16.15,0.2345121],[16.2,0.2320639],[16.25,0.2296489],[16.3,0.2272664],[16.35,0.224916],[16.4,0.2225971],[16.45,0.2203091],[16.5,0.2180517],[16.55,0.2158242],[16.6,0.2136262],[16.65,0.2114572],[16.7,0.2093168],[16.75,0.2072044],[16.8,0.2051197],[16.85,0.2030621],[16.9,0.2010313],[16.95,0.1990267],[17,0.1970481],[17.05,0.1950949],[17.1,0.1931669],[17.15,0.1912635],[17.2,0.1893843],[17.25,0.1875291],[17.3,0.1856975],[17.35,0.1838889],[17.4,0.1821032],[17.45,0.18034],[17.5,0.1785988],[17.55,0.1768794],[17.6,0.1751815],[17.65,0.1735046],[17.7,0.1718485],[17.75,0.1702129],[17.8,0.1685974],[17.85,0.1670017],[17.9,0.1654256],[17.95,0.1638687],[18,0.1623308],[18.05,0.1608115],[18.1,0.1593106],[18.15,0.1578279],[18.2,0.156363],[18.25,0.1549157],[18.3,0.1534857],[18.35,0.1520727],[18.4,0.1506766],[18.45,0.149297],[18.5,0.1479338],[18.55,0.1465867],[18.6,0.1452554],[18.65,0.1439397],[18.7,0.1426394],[18.75,0.1413543],[18.8,0.1400842],[18.85,0.1388288],[18.9,0.1375879],[18.95,0.1363614],[19,0.1351489],[19.05,0.1339504],[19.1,0.1327657],[19.15,0.1315944],[19.2,0.1304365],[19.25,0.1292917],[19.3,0.1281599],[19.35,0.1270409],[19.4,0.1259345],[19.45,0.1248405],[19.5,0.1237588],[19.55,0.1226892],[19.6,0.1216315],[19.65,0.1205855],[19.7,0.1195512],[19.75,0.1185283],[19.8,0.1175166],[19.85,0.1165161],[19.9,0.1155266],[19.95,0.1145479],[20,0.11358]],"c":"force2","w":2.4},{"t":"plot","o":[90,250],"sx":28,"sy":20,"pts":[[4.87,0],[4.87,8.7247105]],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[236.4,69.5],"s":"maximum near 9900 K, A stars","c":"ax","size":10,"a":"start"},{"t":"circle","p":[111.6,249.9,4],"c":"force"},{"t":"text","p":[117.6,239.9],"s":"Sun","c":"force","size":10,"a":"start"},{"t":"circle","p":[218.8,81.2,4],"c":"force"},{"t":"text","p":[210.8,85.2],"s":"Vega","c":"force","size":10,"a":"end"},{"t":"circle","p":[510,244,4],"c":"force"},{"t":"text","p":[510,232],"s":"B star","c":"force","size":10},{"t":"text","p":[622,150],"s":"electron pressure 20 Pa","c":"muted","size":10,"a":"end"}]}
---
The fraction of hydrogen atoms in the level $n=2$, from which the Balmer lines start in absorption, as a function of the temperature of the stellar atmosphere, calculated with the Boltzmann and Saha equations for an electron pressure of $20$ Pa. The curve has a maximum near $9900$ K, the temperature of type A stars.
:::

Combining the two laws gives the curve of figure 6: the fraction of hydrogen ready to absorb in the Balmer series grows, reaches a maximum near $9900$ K and then collapses. Even at the most favourable point less than one atom in a hundred thousand is in the right level. The intensity of a line therefore depends mainly on the temperature, and only in second place on the abundance of the element.

In 1925 Cecilia Payne, at Harvard, was the first to apply Saha’s theory systematically to stellar spectra. In her doctoral thesis she derived the temperature scale of the spectral classes and the abundances of the elements, and found that the heavier elements had abundances similar to those on the Earth, while hydrogen turned out to be about a million times more abundant than the heavy elements. Henry Norris Russell, the most authoritative astronomer of the time, judged the result impossible, and Payne wrote in the thesis that the abundance of hydrogen was almost certainly not real. A few years later Russell himself, with a different method, reached the same conclusion. Today we know that the Sun is made, by mass, of about three quarters hydrogen and one quarter helium, with less than two per cent of all the other elements.

Lines tell us much more. Their Doppler shift measures the radial velocity of the star, down to less than one metre per second in the most stable spectrographs that look for extrasolar planets. Their width reveals the rotation of the star and the pressure of the atmosphere, which distinguishes rarefied giants from dense dwarfs with the same temperature. The Zeeman splitting measures the magnetic field, and the relative intensities of lines of the same element in different ionisation states give the temperature with great precision.

## Nebulae and forbidden lines {#nebulose}

A hot star of type O or B emits in abundance ultraviolet photons with $\lambda<91.2$ nm, able to ionise hydrogen. Around it the interstellar gas becomes an **H II region**, a cloud of protons and free electrons. When an electron is captured by a proton, the atom is usually born in an excited level and comes down to the ground state, emitting a cascade of photons: the Lyman, Balmer and Paschen lines and, for the highest levels, the radio recombination lines. Among the visible lines Hα dominates, and this is why in photographs the Orion nebula, the Lagoon and the other star-forming clouds appear red or pinkish.

In 1864 William Huggins observed the Cat’s Eye planetary nebula with a spectroscope and saw, in place of the continuous spectrum of a cluster of stars, a few bright lines, the most intense of them green, at $500.7$ nm, together with a companion at $495.9$ nm. No known element produced them, and following the example of helium a new element was conceived, “nebulium”. When Moseley’s law filled the boxes of the periodic table, there was no room left for nebulium. In 1927 Ira Bowen showed that the lines are emitted by doubly ionised oxygen, $\mathrm{O^{2+}}$, in **forbidden** transitions, which the selection rules of quantum mechanics make extremely improbable. Forbidden lines are indicated in square brackets: $[\mathrm{O\,III}]$.

The level from which the nebulium lines start lives on average for tens of seconds, billions of times longer than the levels that emit the permitted lines. In the laboratory, or in any dense gas, an atom in that level undergoes a collision long before it has time to emit, and the energy is dispersed as thermal motion. In nebulae the densities are of a few thousand particles per cubic centimetre, against the $2.5\cdot10^{19}$ of air: an atom can wait undisturbed for minutes, and in the end emits its photon. Forbidden lines are therefore an indicator of density, and the ratio between forbidden lines of the same ion, sensitive to collisions in different ways, gives the density and the temperature of the electrons of the nebula. A similar story concerns “coronium”, the hypothetical element of the green line of the solar corona at $530.3$ nm: between 1939 and 1942 Walter Grotrian and Bengt Edlén showed that the lines of the corona are emitted by iron ionised thirteen times, which can exist only in a gas at more than a million kelvins.

## An experiment: a tabletop spectroscope {#esperienza}

Spectral lines can be seen and measured with a sheet of diffraction grating, the one described in the chapter [Diffraction and resolving power](unit:physics-29), or with the iridescent reflection of an old CD.

::: metodo Measuring the lines of a fluorescent lamp
1. Obtain a sheet of grating with $500$ lines per millimetre, that is, with pitch $d=2$ μm, a tape measure and a compact fluorescent lamp or a fluorescent tube, which contain mercury vapour.
2. In a dark room, cover the lamp with a card in which a vertical slit a couple of millimetres wide has been cut. Stand one metre from the slit and look at it through the grating held in front of one eye.
3. On either side of the slit sharp coloured lines appear: violet at $404.7$ nm, blue at $435.8$ nm, green at $546.1$ nm and a yellow pair at $577.0$ and $579.1$ nm, all of mercury. Between them we see wider bands, red, orange and green, emitted by the fluorescent powders that coat the tube.
4. A companion moves a pencil along a ruler fixed next to the slit until the observer sees it superposed on the green line. From the distance $x$ between pencil and slit and from the distance $D$ between slit and grating we derive $\tan\theta=x/D$ and then $\lambda=d\sin\theta$. With this grating the green line falls at about $15.8°$, that is, at about $28$ cm from the slit for $D=1$ m.
5. Repeat with a sodium street lamp, with the yellow lines at $589.0$ and $589.6$ nm, almost impossible to separate with this grating, and with a white LED, which instead shows a continuous spectrum with a peak in the blue.
:::

The same grating, pointed at a white sheet illuminated by the Sun or at a bright cloud, shows with a little attention some of the dark Fraunhofer lines, in particular the sodium lines and Hα. The Sun must never be looked at directly, either with the naked eye or through the grating. The comparison between the bright lines of the lamp and the dark ones of the Sun repeats in miniature the discovery of Kirchhoff and Bunsen: the same atoms emit and absorb at the same wavelengths.

## Common mistakes {#errori}

::: errore Thinking that the electron travels along an orbit like a planet
Bohr’s model gives the right energies for hydrogen, but the state of an electron is a three-dimensional standing wave. We can speak of the probability of finding it at a certain distance from the nucleus, while a definite trajectory is meaningless.
:::

::: errore Believing that emission lines and absorption lines belong to different levels
The two lines correspond to the same jump between two levels, made in the two directions. Bright lines appear in a hot gas observed against a dark background, dark lines in a cooler gas in front of a hotter source.
:::

::: errore Deducing the abundance of an element from the intensity of its lines alone
The Balmer lines are more intense in type A stars than in the Sun, yet the proportion of hydrogen is almost the same. The intensity depends mainly on the temperature, which decides how many atoms are in the starting level and how many are ionised; to derive the abundances the Boltzmann and Saha equations are needed.
:::

::: errore Comparing wavelengths in air and in a vacuum
In air visible wavelengths are shorter by about three parts in ten thousand. Mixing the two systems produces apparent shifts of tens of kilometres per second, which can be mistaken for real motions.
:::

::: errore Believing that heating a gas is enough to obtain a laser
In thermal equilibrium the upper level is always less populated than the lower one, at any temperature. A laser requires a population inversion, which is maintained only by pumping energy into the system out of equilibrium.
:::

::: errore Thinking that forbidden lines violate the laws of physics
Forbidden transitions do take place, with a very low probability: the starting level lives seconds or minutes instead of billionths of a second. They become visible only in gases so rarefied that collisions do not interrupt the wait.
:::

## Summary {#sintesi}

::: sintesi In short
- Every particle is associated with a wave of length $\lambda=h/p$: electrons, neutrons and even large molecules produce diffraction and interference patterns.
- The uncertainty principle, $\Delta x\,\Delta p\ge\hbar/2$, fixes the size of atoms and gives every line a natural width.
- A confined particle has discrete energies; in an infinite well $E_n=n^2h^2/(8mL^2)$, and quantum dots change colour with their size.
- The levels of hydrogen are $-13.6\ \mathrm{eV}/n^2$; each level has $2n^2$ states, described by the quantum numbers $n$, $\ell$, $m_\ell$, $m_s$.
- The lines of hydrogen follow the Rydberg formula and form the Lyman, Balmer and Paschen series; the isotope shift revealed deuterium.
- The Pauli exclusion principle organises electrons into shells and explains the periodic table and the pressure of white dwarfs.
- The Zeeman effect separates lines in a magnetic field and measures the fields of sunspots and stars.
- Characteristic X-ray lines follow Moseley’s law and order the elements by atomic number; the iron line at $6.4$ keV probes the discs around black holes.
- Stimulated emission with a population inversion produces lasers and masers; in nature they exist in molecular clouds, around the black hole of NGC 4258 and in the atmospheres of Mars and Venus.
- Stellar lines depend on temperature through the Boltzmann and Saha equations; the Balmer lines are at their maximum near $10{,}000$ K.
- Forbidden lines, such as those of $[\mathrm{O\,III}]$, measure the density and temperature of nebulae.
:::

## Glossary {#glossario}

- **De Broglie wavelength**: wavelength $h/p$ associated with a particle of momentum $p$.
- **Wave function**: function $\psi$ whose squared modulus gives the probability density of finding the particle.
- **Uncertainty principle**: limit $\Delta x\,\Delta p_x\ge\hbar/2$ to the precision with which position and momentum can be defined together.
- **Natural width**: minimum width of a spectral line, due to the finite mean lifetime of the excited level.
- **Zero-point energy**: minimum energy, different from zero, of a confined particle.
- **Quantum numbers**: integers or half-integers $n$, $\ell$, $m_\ell$, $m_s$ that identify the state of an electron in an atom.
- **Spectral series**: set of the lines due to jumps to the same lower level.
- **Rydberg constant**: constant $R_H\approx1.0968\cdot10^7$ m⁻¹ in the formula of the hydrogen lines.
- **Spin**: intrinsic angular momentum of the electron, with components $\pm\hbar/2$.
- **Exclusion principle**: two electrons of the same system cannot occupy the same quantum state.
- **Zeeman effect**: splitting of spectral lines in a magnetic field.
- **Moseley’s law**: proportionality between the square root of the frequency of the characteristic X-ray lines and the atomic number minus one.
- **Stimulated emission**: emission of a photon identical to the one that causes it.
- **Population inversion**: condition in which an upper level is more populated than a lower one, necessary for a laser or a maser.
- **Saha equation**: relation that gives the fraction of ionised atoms in a gas as a function of the temperature and of the electron density.
- **Forbidden line**: line due to a very improbable transition, observable only in very rarefied gases.

## Exercises {#esercizi}

::: esercizio Electrons as waves [base]
Calculate the de Broglie wavelength of a $54$ eV electron and of a $150$ eV one, using $\lambda\approx1.226\ \mathrm{nm}/\sqrt{K/\mathrm{eV}}$.
>>> soluzione
For $54$ eV we have $1.226/\sqrt{54}$ nm, about $0.167$ nm; for $150$ eV we have $1.226/12.25$ nm, about $0.100$ nm. Both wavelengths are comparable to the distances between the atoms of a crystal.
:::

::: esercizio The photon of the red line [base]
Using $E_n=-13.6\ \mathrm{eV}/n^2$, calculate the energy of the photon emitted in the jump from $n=3$ to $n=2$ and its wavelength, with $hc=1239.8$ eV·nm.
>>> soluzione
We have $E=13.6\,(1/4-1/9)$ eV, that is, $13.6\cdot5/36$ eV, about $1.89$ eV. The wavelength is $1239.8/1.889$ nm, about $656$ nm: it is the Hα line.
:::

::: esercizio An electron in a one-nanometre well [base]
An electron is confined in an infinite well $1$ nm wide, with $h^2/(8m_eL^2)=0.376$ eV. Calculate the first three levels and the wavelength of the photon emitted in the jump from $n=2$ to $n=1$.
>>> soluzione
The levels are $0.376$, $1.50$ and $3.38$ eV. The jump from $2$ to $1$ releases $3\cdot0.376$ eV, about $1.13$ eV, and the photon has $\lambda=1239.8/1.128$ nm, about $1100$ nm, in the near infrared.
:::

::: esercizio The Lyman α line [base]
Calculate the wavelength of the Lyman α line, from $n=2$ to $n=1$, with $R_H=1.0968\cdot10^7$ m⁻¹, and explain why it is observed only from space.
>>> soluzione
We have $1/\lambda=R_H(1-1/4)$, that is, $\lambda=4/(3R_H)$, about $121.6$ nm. It is far ultraviolet light, completely absorbed by the ozone and oxygen of the Earth’s atmosphere.
:::

::: esercizio The minimum wavelength of X-rays [base]
Calculate the minimum wavelength of the X-rays produced by a $30$ kV tube. What happens when the voltage is doubled?
>>> soluzione
We have $\lambda_{\min}=hc/(eV)=1239.8/30{,}000$ nm, about $41.3$ pm. Doubling the voltage halves the minimum wavelength, to about $20.7$ pm.
:::

::: esercizio The states of the third level [base]
List the values of $\ell$ and of $m_\ell$ permitted for $n=3$ and count the states of the electron with this energy.
>>> soluzione
We have $\ell=0,1,2$, with respectively $1$, $3$ and $5$ values of $m_\ell$, that is, $9$ orbital states. With the two values of the spin the states are $18$, equal to $2n^2$.
:::

::: esercizio An electron inside a nucleus? [medio]
An electron confined in a nucleus would have $\Delta x\approx5$ fm. Calculate the minimum of $\Delta p\,c$, with $\hbar c=197.3$ MeV·fm, and compare it with the rest energy of the electron, $0.511$ MeV.
>>> soluzione
We have $\Delta p\,c\ge\hbar c/(2\Delta x)=197.3/10$ MeV, about $19.7$ MeV, almost forty times the rest energy. An electron confined in the nucleus would have energies of tens of MeV, much greater than those of the electrons emitted in beta decays: the electrons of the decays are created at the moment of the decay.
:::

::: esercizio The limit of the Balmer series [medio]
Calculate the limit of the Balmer series, for $n_2\to\infty$, and the energy of the corresponding photon. How is it related to the level $n=2$?
>>> soluzione
We have $\lambda_\infty=4/R_H$, about $364.7$ nm, and $E=1239.8/364.7$ eV, about $3.40$ eV. This is exactly the energy needed to ionise an atom from the level $n=2$, $13.6/4$ eV: beyond this limit the absorption becomes continuous.
:::

::: esercizio The deuterium line [medio]
The ratio between the Rydberg constants of deuterium and hydrogen is $1.000{,}272$. Calculate the shift of the Hα line, at $656.47$ nm, and the Doppler velocity that would produce the same shift.
>>> soluzione
Wavelengths scale as $1/R$, and the shift is $656.47\cdot2.72\cdot10^{-4}$ nm, about $0.179$ nm towards the blue. The same relative variation corresponds to a velocity of $2.72\cdot10^{-4}\cdot3\cdot10^5$ km/s, about $82$ km/s.
:::

::: esercizio The field of a sunspot [medio]
Calculate the Zeeman splitting $\Delta\lambda=g\,e\lambda^2B/(4\pi m_ec)$ of the iron line at $630.25$ nm, with $g=2.5$, for $B=0.3$ T and for $B=0.1$ T.
>>> soluzione
The factor $e/(4\pi m_ec)$ is about $46.7$ m⁻¹T⁻¹ and $\lambda^2\approx3.97\cdot10^{-13}$ m². For $0.3$ T we therefore have $\Delta\lambda=2.5\cdot46.7\cdot\lambda^2\cdot0.3$, about $13.9$ pm. The shift is proportional to the field, and for $0.1$ T it is about $4.6$ pm.
:::

::: esercizio The X-ray lines of iron and copper [medio]
Use the formula $E_{K\alpha}\approx10.2\ \mathrm{eV}\cdot(Z-1)^2$ to estimate the energy and wavelength of the $K_\alpha$ line of iron, $Z=26$, and of copper, $Z=29$. The measured values are $6.40$ and $8.05$ keV.
>>> soluzione
For iron we have $10.2\cdot625$ eV, about $6.38$ keV and $0.194$ nm; for copper $10.2\cdot784$ eV, about $8.00$ keV and $0.155$ nm. The formula is wrong by less than one per cent.
:::

::: esercizio A giant atom in the Orion nebula [medio]
Calculate the frequency of the recombination line from $n=110$ to $n=109$, with $R_Hc=3.288\cdot10^{15}$ Hz, and the radius $n^2a_0$ of the atom with $n=110$.
>>> soluzione
We have $\nu=3.288\cdot10^{15}\,(1/109^2-1/110^2)$ Hz, that is, $3.288\cdot10^{15}\cdot1.523\cdot10^{-6}$ Hz, about $5009$ MHz. The radius is $12{,}100\cdot52.9$ pm, about $0.64$ μm.
:::

::: esercizio Hydrogen ready to absorb [avanzato]
With $N_2/N_1=4\,e^{-10.2\ \mathrm{eV}/kT}$ and $k=8.617\cdot10^{-5}$ eV/K, calculate the fraction of neutral atoms in the level $n=2$ at $5772$ K and at $10{,}000$ K. Why are the Balmer lines weak again at $20{,}000$ K?
>>> soluzione
At $5772$ K we have $kT\approx0.497$ eV and $N_2/N_1=4\,e^{-20.5}$, about $5\cdot10^{-9}$; at $10{,}000$ K we have $kT\approx0.862$ eV and $N_2/N_1=4\,e^{-11.84}$, about $2.9\cdot10^{-5}$, almost six thousand times more. At $20{,}000$ K the ratio grows further, but almost all the hydrogen is ionised, according to the Saha equation, and very few atoms able to absorb remain.
:::

::: esercizio The maser disc of NGC 4258 [avanzato]
Calculate the Keplerian orbital velocity $v=\sqrt{GM/r}$ at $0.2$ pc from a black hole of $4\cdot10^7$ solar masses and the period of the orbit. What angle does that distance subtend at $7.58$ Mpc?
>>> soluzione
The mass is $4\cdot10^7\cdot1.989\cdot10^{30}$ kg, about $7.96\cdot10^{37}$ kg, and therefore $GM\approx5.31\cdot10^{27}$ m³/s²; the distance is $r=6.17\cdot10^{15}$ m, and the velocity is about $930$ km/s. The period is $2\pi r/v$, about $4.2\cdot10^{10}$ s, that is, about $1300$ years. The angle is $0.2/7.58\cdot10^6$ rad, about $2.6\cdot10^{-8}$ rad, that is, about $5.4$ milliarcseconds.
:::

::: esercizio Why the ruby needs the lamp [avanzato]
The line of the ruby laser has $\lambda=694.3$ nm. Calculate the energy of the photon, the ratio $N_2/N_1=e^{-\Delta E/kT}$ at $300$ K and the temperature at which the ratio would be $1/2$.
>>> soluzione
We have $\Delta E=1239.8/694.3$ eV, about $1.79$ eV. At $300$ K, with $kT\approx0.0259$ eV, the ratio is $e^{-69}$, about $10^{-30}$. For $N_2/N_1=1/2$ we need $T=\Delta E/(k\ln2)$, about $30{,}000$ K, and not even at infinite temperature would the value $1$ be exceeded: the inversion requires the optical pumping of the lamp.
:::

::: esercizio Natural width and Doppler width [avanzato]
The $2p$ state of hydrogen lives $1.6$ ns. Calculate the natural width $\Delta\nu=1/(2\pi\tau)$ of the Lyman α line, its relative width $\Delta\nu/\nu$, with $\nu=2.466\cdot10^{15}$ Hz, and compare it with the relative Doppler width $v/c$, where $v=\sqrt{2kT/m_p}$ at $10{,}000$ K.
>>> soluzione
We have $\Delta\nu=1/(2\pi\cdot1.6\cdot10^{-9})$ Hz, about $100$ MHz, and $\Delta\nu/\nu\approx4\cdot10^{-8}$. The thermal velocity is $\sqrt{2\cdot1.381\cdot10^{-23}\cdot10^4/1.673\cdot10^{-27}}$ m/s, about $12.8$ km/s, and $v/c\approx4.3\cdot10^{-5}$: the Doppler width is about a thousand times the natural one.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is D. Halliday, R. Resnick, J. Walker, *Fundamentals of Physics*, 12th extended edition, Wiley, 2022, modules 38.5 (electrons and matter waves), 38.6 (Schrödinger equation), 38.7 (uncertainty principle), 39.1 and 39.2 (energies and wave functions of a trapped electron), 39.3 (finite well), 39.4 (two- and three-dimensional traps), 39.5 (hydrogen atom), 40.1 (properties of atoms), 40.2 (Stern and Gerlach experiment), 40.3 (magnetic resonance), 40.4 and 40.5 (exclusion principle and periodic table), 40.6 (X-rays and the ordering of the elements) and 40.7 (lasers); the astrophysical orientation and the data come from the following primary sources.

1. C. Davisson, L. H. Germer, *Nature* 119, 558 (1927): the scattering of electrons by a nickel crystal; M. Arndt and co-workers, *Nature* 401, 680 (1999): the interference of fullerene; Y. Y. Fein and co-workers, *Nature Physics* 15, 1242 (2019): the quantum superposition of molecules beyond $25$ kDa.
2. W. Heisenberg, *Zeitschrift für Physik* 43, 172 (1927): the uncertainty principle; M. F. Crommie, C. P. Lutz, D. M. Eigler, *Science* 262, 218 (1993): the quantum corral of iron atoms.
3. N. Bohr, *Philosophical Magazine* 26, 1 (1913): the constitution of atoms; W. Pauli, *Zeitschrift für Physik* 31, 765 (1925): the exclusion principle; H. C. Urey, F. G. Brickwedde, G. M. Murphy, *Physical Review* 39, 164 (1932): the hydrogen isotope of mass $2$.
4. NIST Atomic Spectra Database and CODATA 2018: levels and wavelengths of hydrogen, Rydberg constant, transition probabilities, ionisation energies of the elements.
5. W. Ramsay, *Nature* 52, 7 (1895): helium extracted from cleveite and its coincidence with the $D_3$ line; B. Höglund, P. G. Mezger, *Science* 150, 339 (1965): the recombination line from $n=110$ to $n=109$.
6. G. E. Hale, *Astrophysical Journal* 28, 315 (1908): the magnetic field of sunspots; H. G. J. Moseley, *Philosophical Magazine* 26, 1024 (1913) and 27, 703 (1914): the X-ray spectra of the elements; Y. Tanaka and co-workers, *Nature* 375, 659 (1995): the iron line distorted by gravity in MCG-6-30-15.
7. A. Einstein, *Physikalische Zeitschrift* 18, 121 (1917): the quantum theory of radiation; J. P. Gordon, H. J. Zeiger, C. H. Townes, *Physical Review* 95, 282 (1954): the ammonia maser; T. H. Maiman, *Nature* 187, 493 (1960): the ruby laser.
8. T. Pfrommer, P. Hickson, *Astronomy & Astrophysics* 565, A102 (2014): the mesospheric sodium layer for laser guide stars; J. O. Dickey and co-workers, *Science* 265, 482 (1994): the laser measurement of the distance of the Moon.
9. H. Weaver and co-workers, *Nature* 208, 29 (1965): the anomalous emission of hydroxyl; A. C. Cheung and co-workers, *Nature* 221, 626 (1969): the discovery of interstellar water vapour; M. J. Reid, D. W. Pesce, A. G. Riess, *Astrophysical Journal Letters* 886, L27 (2019): the distance of NGC 4258; M. J. Mumma and co-workers, *Science* 212, 45 (1981): the natural laser of Mars.
10. M. N. Saha, *Philosophical Magazine* 40, 472 (1920): ionisation in the solar chromosphere; C. H. Payne, *Stellar Atmospheres*, Harvard Observatory Monographs 1 (1925); M. Asplund and co-workers, *Annual Review of Astronomy and Astrophysics* 47, 481 (2009): the chemical composition of the Sun; I. S. Bowen, *Nature* 120, 473 (1927): the origin of the nebulium spectrum.
