---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from the waves of electrons to the lines of the planet’s star, from the X-rays of the mines to the lasers of the upper atmosphere
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: matter waves and electron diffraction; uncertainty principle and width of lines; particle in a well and quantum dots; levels of the hydrogen atom; spectral series and Rydberg formula; Zeeman effect; X-rays and Moseley's law; stimulated emission and lasers; stellar lines and temperature; forbidden lines and auroras
fonti: Book of the galaxy, chapter “Matter waves, atoms and spectral lines”, paragraph “Exercises”; original problems written for this planet
c-wien: 2.898e6/teff
c-kt: 8.617e-5*teff
c-nb: 4*exp(-10.2/kt)
c-kp: 8.617e-5*T
c-ip: exp(-2/kp)
c-is: exp(-2/kt)
c-dws: 656.46*sqrt(8*0.6931*1.381e-23*teff/1.674e-27)/299792458
c-dwo: 557.7*sqrt(8*0.6931*1.381e-23*T/2.657e-26)/299792458
c-vo: 2*pi*a*1.496e11/(year*86400)/1000
c-dl: 656.46*vo/299792.458
c-pl: 2*pi*a*1.496e11/(year*86400)
---
## The data {#dati}

The problems use $h=6.63\times10^{-34}$ J s, $\hbar=1.055\times10^{-34}$ J s, $c=3.00\times10^8$ m/s, $e=1.60\times10^{-19}$ C, the mass of the electron $m_e=9.11\times10^{-31}$ kg, that of the hydrogen atom $1.674\times10^{-27}$ kg, the Boltzmann constant $k=8.617\times10^{-5}$ eV/K and the short cut $hc=1240$ eV nm. The star of {{colonia}} has a surface temperature of {{teff|0}} K; the planet has an average temperature of {{T|0}} K and travels along an almost circular orbit of {{a|3}} astronomical units in {{year|0}} Earth days.

## How to check a result {#verifica}

In atoms energies have three scales to keep in mind. The jumps of the outer electrons are a few electronvolts and produce visible or ultraviolet light; those of the inner electrons of medium and heavy atoms are thousands of electronvolts and produce X-rays; the fine separations, such as the fine structure, the Lamb shift or the 21 cm line, go from thousandths to millionths of an electronvolt. A result that falls on the wrong scale almost always signals an error in the units, often a forgotten factor $e$ between joules and electronvolts.

The second check concerns directions. A larger jump gives a more energetic photon and therefore a shorter wavelength; a heavier atom, at the same temperature, moves more slowly and widens its lines less; a more confined particle has higher energies. If a calculation says the opposite, it is best to do it again before interpreting it.

## Basic level {#base}

::: esercizio The electron of Davisson and Germer [base]
An electron is accelerated by a potential difference of 54 V. What is its de Broglie wavelength?
>>> soluzione
The momentum is $p=\sqrt{2m_eeV}=\sqrt{2\times9.11\times10^{-31}\times1.60\times10^{-19}\times54}\approx3.97\times10^{-24}$ kg m/s, and $\lambda=h/p\approx1.67\times10^{-10}$ m, that is 0.167 nm, comparable with the distance between the atoms of a crystal.
:::

::: esercizio Hydrogen’s red photon [base]
How much energy does the photon emitted in hydrogen’s jump from $n=3$ to $n=2$ carry, and what is its wavelength?
>>> soluzione
$E=13.6\,(1/4-1/9)\approx1.89$ eV, and $\lambda=1240/1.89\approx656$ nm: it is the H alpha line.
:::

::: esercizio The Lyman alpha line [base]
Work out the wavelength of the jump from $n=2$ to $n=1$ with $R_H=1.0968\times10^7\ \mathrm{m^{-1}}$. Why do the planet’s astronomers, from the ground, observe it only in laboratory lamps?
>>> soluzione
$1/\lambda=R_H\,(1-1/4)=8.23\times10^6\ \mathrm{m^{-1}}$, so $\lambda\approx121.6$ nm, in the far ultraviolet. Carbon dioxide absorbs strongly below 200 nm, and the line arriving from the sky stops in the atmosphere; it is observed from space.
:::

::: esercizio The colour of the star [base]
With Wien’s law, $\lambda_{\max}T=2.898\times10^{-3}$ m K, where does the maximum of the spectrum of the planet’s star fall?
>>> soluzione
$\lambda_{\max}=2.898\times10^{-3}/{{teff|0}}\approx{{wien|0}}$ nm, in the blue; the star looks white with a slight yellow tinge because it emits strongly over the whole visible range.
:::

::: esercizio The photons of a pulse [base]
The station’s LIDAR emits pulses of 0.10 J at 532 nm. How many photons does a pulse contain?
>>> soluzione
Each photon carries $hc/\lambda=6.63\times10^{-34}\times3.00\times10^8/532\times10^{-9}\approx3.74\times10^{-19}$ J; the number is $0.10/3.74\times10^{-19}\approx2.7\times10^{17}$.
:::

## Intermediate level {#medio}

::: esercizio An electron in a nanometre [medio]
An electron is shut in an infinite well 1.0 nm wide. Work out the energy of the lowest level and the wavelength of the photon emitted in the jump from the second to the first level.
>>> soluzione
$E_1=h^2/(8m_eL^2)=(6.63\times10^{-34})^2/(8\times9.11\times10^{-31}\times10^{-18})\approx6.03\times10^{-20}$ J, about 0.377 eV. The jump is $E_2-E_1=3E_1\approx1.13$ eV, and $\lambda\approx1240/1.13\approx1100$ nm, in the near infrared.
:::

::: esercizio Copper in the mine [medio]
With Moseley’s law, $E\approx\tfrac34\times13.6\ \mathrm{eV}\,(Z-1)^2$, estimate the energy and the wavelength of the $K_\alpha$ line of copper, $Z=29$.
>>> soluzione
$E\approx10.2\times28^2\approx8.0\times10^3$ eV, and $\lambda=1240/8000\approx0.155$ nm. The measured value, 8.05 keV, confirms the estimate.
:::

::: esercizio Hydrogen ready to absorb [medio]
With Boltzmann’s law, $N_2/N_1=4\,e^{-10.2\ \mathrm{eV}/kT}$, work out the fraction of hydrogen atoms in level $n=2$ in the photosphere of the planet’s star.
>>> soluzione
$kT=8.617\times10^{-5}\times{{teff|0}}\approx{{kt|3}}$ eV, and $N_2/N_1\approx{{nb}}$: about two atoms in every hundred million, enough for clearly visible Balmer lines in a star so rich in hydrogen.
:::

::: esercizio The field of a spot [medio]
For the iron line at 630.25 nm, with a Landé factor of 2.5, what is the Zeeman separation $\Delta\lambda=g\,e\lambda^2B/(4\pi m_ec)$ in a field of 0.30 T?
>>> soluzione
$\Delta\lambda=2.5\times1.60\times10^{-19}\times(630.25\times10^{-9})^2\times0.30/(4\pi\times9.11\times10^{-31}\times3.00\times10^8)\approx1.4\times10^{-11}$ m, about 14 pm.
:::

::: esercizio The tube and the iron [medio]
An X-ray tube works at 35 kV. What is the minimum wavelength of the continuous spectrum? Can the tube excite the $K_\alpha$ line of iron, at 6.4 keV?
>>> soluzione
$\lambda_{\min}=1240/35{,}000\approx0.035$ nm, that is 35 pm. The electrons arrive with 35 keV, well above the energy needed to tear an electron from the K shell of iron, about 7.1 keV; the line at 6.4 keV, at 0.19 nm, appears in the spectrum.
:::

## Advanced level {#avanzato}

::: esercizio The green that waits [avanzato]
The level from which the green oxygen line at 557.7 nm starts lives on average 0.7 s. Estimate the natural width of the line in frequency, $\Delta f\approx1/(2\pi\tau)$, and compare it with the Doppler width for oxygen atoms at {{T|0}} K, $\Delta\lambda=\lambda\sqrt{8\ln2\,kT/(mc^2)}$, with $m=2.657\times10^{-26}$ kg.
>>> soluzione
$\Delta f\approx0.23$ Hz, which in wavelength is $\lambda^2\Delta f/c\approx2\times10^{-22}$ m. The Doppler width is about {{dwo}} nm, several billion times more: the natural width of a forbidden line is completely invisible.
:::

::: esercizio Deuterium [avanzato]
The Rydberg constant depends on the mass of the nucleus through the factor $1/(1+m_e/M)$. By how much does the H alpha line of deuterium, whose nucleus has almost twice the mass of the proton, shift with respect to that of hydrogen? With $m_e/m_p=5.45\times10^{-4}$.
>>> soluzione
The ratio between the constants is about $1+(m_e/m_p)(1-\tfrac12)=1+2.72\times10^{-4}$, and the deuterium line is shorter by $656.46\times2.72\times10^{-4}\approx0.179$ nm. Harold Urey found deuterium in 1932 precisely by looking for these weak lines beside those of hydrogen.
:::

::: esercizio The star’s widened line [avanzato]
Work out the Doppler width of the H alpha line in the photosphere of the planet’s star, at {{teff|0}} K, and compare it with the separation of about 0.014 nm of the fine structure.
>>> soluzione
$\Delta\lambda=656.46\times\sqrt{8\ln2\times1.381\times10^{-23}\times{{teff|0}}/(1.674\times10^{-27}\times(3.00\times10^8)^2)}\approx{{dws|3}}$ nm, more than twice the separation: in stars the fine structure of H alpha stays unresolvable, even before considering the widening due to collisions.
:::

::: esercizio The line that oscillates with the year [avanzato]
Work out the orbital speed of the planet from the radius and the period of its orbit, and the amplitude of the yearly oscillation of the H alpha line of a distant star lying in the plane of the orbit.
>>> soluzione
$v=2\pi a/P=2\pi\times{{a|3}}\times1.496\times10^{11}/({{year|0}}\times86{,}400)\approx{{pl|0}}$ m/s, about {{vo|1}} km/s. The amplitude is $656.46\times{{vo|1}}/299{,}792\approx{{dl|4}}$ nm, towards the red and towards the blue half a planetary year apart.
:::

::: esercizio A laser that switches itself on? [avanzato]
At equilibrium, the ratio between the populations of two levels separated by 2.0 eV is $e^{-\Delta E/kT}$. Work it out at {{T|0}} K and at {{teff|0}} K. At what temperature would the ratio be 0.5, and why does no temperature take it above 1?
>>> soluzione
At {{T|0}} K the ratio is about ${{ip}}$; at {{teff|0}} K about {{is|3}}. It is 0.5 for $T=\Delta E/(k\ln2)=2.0/(8.617\times10^{-5}\times0.693)\approx3.3\times10^4$ K. The exponent stays negative for every positive temperature, and the ratio tends to 1 only when $T$ grows without limit: the inversion requires pumping out of equilibrium.
:::
