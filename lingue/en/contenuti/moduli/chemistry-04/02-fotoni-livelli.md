---
id: m02
titolo: Photons and levels
sottotitolo: From the Planck constant to the photoelectric effect, from the mole of photons to the Bohr model, with the panels and photocells of the field on {{pianeta}}
tipo: capitolo
livello: applica
minuti: 65
luogo: sito:campo
concetti: photons and Planck's energy; photoelectric effect; energy of a mole of photons; Bohr model; energy levels and transitions; ionisation energy
fonti: M. Planck, Ueber das Gesetz der Energieverteilung im Normalspectrum, Annalen der Physik 309 (1901) 553-563; A. Einstein, Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt, Annalen der Physik 322 (1905) 132-148; N. Bohr, On the constitution of atoms and molecules, Philosophical Magazine 26 (1913) 1-25; Book of the galaxy, chapter “Atomic levels and spectra”, sections “Light as a stream of photons”, “The Bohr model”, “Successes and limits of the Bohr model”
c-wien: 2.8978e6/teff
c-ev: 1239.84/wien
c-kj: 119627/wien
---
## The field of panels {#campo}

A few kilometres from {{colonia}} a field of solar panels powers the pumps of a well and a small weather station. Raffaele Gentile takes his class there every year, with a box of instruments: a vacuum photocell salvaged from an old meter, three light-emitting diodes of different colours, a voltmeter. The lesson begins with a question that seems trivial. Why does a solar panel produce electricity in the light of the star and none in the light of a burning stove, which warms the hand far more?

The answer requires giving up the idea that light is only a wave. In the previous module light behaved as a wave in every experiment: it is diffracted by a grating, it interferes, it has a measurable wavelength. But when it exchanges energy with matter, when it is emitted or absorbed by an atom or tears an electron from a metal, light behaves as a stream of packets of energy. The panel in the field, the photocell in the box and the lines of hydrogen tell the same story from three different sides.

## The black-body problem {#planck}

The story begins with the black body. At the end of the nineteenth century classical physics could calculate how a hot body ought to share out its emission among the wavelengths, and the result was absurd: the intensity would have grown without limit towards the ultraviolet, and any lukewarm object should have radiated an infinite quantity of energy. Measurements showed instead a curve with a maximum, that of Wien’s law.

In 1900 Max Planck obtained the right curve with a hypothesis he himself regarded as a mathematical expedient: matter exchanges energy with radiation only in whole multiples of a minimum quantity, proportional to the frequency,

$$E = h\nu.$$

The constant $h$, now called the Planck constant, is $6.626{,}070\,15\cdot10^{-34}\un{J\,s}$. Since 2019 its value has been exact by definition, because the International System uses it to define the kilogram. The number is tiny, and for this reason the packets of energy go unnoticed in everyday life: a lamp of a few watts emits billions of billions of packets a second.

## The photoelectric effect {#fotoelettrico}

The photocell in the box contains a potassium surface in an evacuated bulb, facing an electrode. When light strikes the potassium, some electrons leave it and reach the electrode: a current flows in the circuit. Experiments at the end of the nineteenth century had established three facts that the wave theory could not explain. Below a threshold frequency, characteristic of the metal, light extracts no electrons, however intense it may be. Above the threshold the electrons come out at once, even with very faint light. The maximum kinetic energy of the electrons grows with the frequency, while the intensity of the light changes only their number.

In 1905 Albert Einstein took Planck’s hypothesis at its word: light itself is made of quanta of energy $h\nu$, which are now called photons. Each photon gives all its energy to a single electron. One part, the work function $\varphi$, goes to free the electron from the metal; the rest becomes kinetic energy:

$$K_\mathrm{max} = h\nu - \varphi.$$

For potassium $\varphi$ is about 2.29 electronvolts, and the threshold falls at about 541 nanometres. With the red diode from the box, at 630 nanometres, the voltmeter does not move. With the green diode, at 520 nanometres, a weak current appears. With the violet diode, at 405 nanometres, the electrons come out with a maximum kinetic energy of about 0.77 electronvolts. Robert Millikan, who distrusted Einstein’s hypothesis, verified it with great precision between 1914 and 1916 and obtained from it a value of $h$ in excellent agreement with Planck’s.

The panel in the field works in a similar way, with one difference: the electrons stay in the silicon and are pushed into the circuit. Silicon too has a threshold, of about 1.12 electronvolts, which corresponds to about 1100 nanometres. The photons of the star, largely visible, exceed it; those of the stove, almost all at much longer infrared wavelengths, fall below it. This is why the heat of the stove produces no current.

::: figura libro-fotoelettrico
{"w":640,"h":285,"items":[{"t":"axes","o":[70,250],"x":[560,"frequency (10¹⁴ Hz)"],"y":[220,"maximum kinetic energy (eV)"],"sx":26,"sy":50,"xt":[[5,"5"],[10,"10"],[15,"15"]],"yt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"]]},{"t":"plot","o":[70,250],"sx":26,"sy":50,"pts":[[5.561,0],[15.5,4.11]],"c":"force"},{"t":"text","p":[479,48.5],"s":"φ = 2.30 eV","c":"force","size":12,"a":"start"},{"t":"text","p":[210.6,242],"s":"ν₀ = 5.6","c":"force","size":11,"a":"end"},{"t":"plot","o":[70,250],"sx":26,"sy":50,"pts":[[10.881,0],[15.5,1.91]],"c":"force2"},{"t":"text","p":[479,158.5],"s":"φ = 4.50 eV","c":"force2","size":12,"a":"start"},{"t":"text","p":[348.9,242],"s":"ν₀ = 10.9","c":"force2","size":11,"a":"end"}]}
---
Maximum kinetic energy of the electrons emitted as a function of the frequency of the light, for two metals with different work functions. The straight lines are parallel, because their slope is the Planck constant; the threshold $\nu_0$, in units of $10^{14}\un{Hz}$, depends on the metal.
:::

## The electronvolt and the mole of photons {#mole-fotoni}

The energy of a photon is calculated from $E = h\nu = hc/\lambda$. At the maximum of the spectrum of the star of {{pianeta}}, around {{wien|0}} nanometres, a photon carries about {{ev|2}} electronvolts, that is, about $3.9\cdot10^{-19}$ joules. The electronvolt is the energy an electron gains by crossing a potential difference of one volt, $1.602{,}176{,}634\cdot10^{-19}$ joules, and it is the natural unit for photons and for the levels of atoms.

Chemists prefer to reason in moles. Multiplying the energy of a photon by the Avogadro constant gives the energy of a mole of photons: for light of {{wien|0}} nanometres about {{kj|0}} kilojoules per mole. A convenient relation links the two units: one electronvolt per particle corresponds to 96.485 kilojoules per mole. The comparison with the energies of chemical bonds, which range from about 150 to about 500 kilojoules per mole, explains many things. Visible photons have energies of the same order as the weakest bonds; ultraviolet ones, around 300 nanometres, carry about 400 kilojoules per mole and can break a bond between two carbon atoms; infrared ones, at ten micrometres, carry barely twelve and do no more than make molecules vibrate. This is why ultraviolet light fades fabrics and ages the plastics of the field, while infrared light only warms them.

## The Bohr model {#bohr}

The lines of hydrogen remained to be explained. In 1913 Niels Bohr applied the idea of quanta to the nuclear atom that Ernest Rutherford had just proposed, with a proton at the centre and an electron around it. The model rests on three postulates. The electron travels on circular orbits, but only on those in which the angular momentum is a whole multiple of $\hbar = h/2\pi$. On these allowed orbits the electron does not radiate, against what classical electromagnetism predicts. The atom emits or absorbs light only when the electron jumps from one allowed orbit to another, and the photon carries exactly the difference in energy between the two.

From the condition on the angular momentum and the balance between electrical attraction and circular motion, the radii and energies of the orbits are obtained:

$$r_n = n^2 a_0,\qquad E_n = -\frac{13.6\un{eV}}{n^2},\qquad n = 1, 2, 3, \dots$$

where $a_0 \simeq 52.9$ picometres is the Bohr radius. The energies are negative because zero corresponds to the electron free and at rest far from the nucleus: a bound electron has less energy, and to free it energy must be supplied. The state with $n = 1$ is the ground state, the others are excited states.

## Lines as jumps {#salti}

With Bohr’s levels the Rydberg formula becomes a consequence. When the electron falls from level $n_2$ to level $n_1$, the photon emitted has energy

$$\frac{hc}{\lambda} = E_{n_2} - E_{n_1} = 13.6\un{eV}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right).$$

For the jump from $n = 3$ to $n = 2$ the difference is about 1.89 electronvolts, and the wavelength about 656 nanometres: the red Balmer line. The Lyman, Balmer and Paschen series correspond to jumps that end on the first, second and third level respectively. The Rydberg constant, which Balmer and Rydberg had obtained from measurements, could now be calculated from the mass and charge of the electron, the Planck constant and the speed of light, and the calculated value coincided with the measured one.

The model also explains Kirchhoff’s rule. An atom can absorb a photon only if its energy takes the electron exactly from one level to another: the same jumps that give bright lines in emission give dark lines in absorption. In a cold hydrogen gas almost all the atoms are in the ground state, and the absorption spectrum shows only the Lyman series, which starts from that level. The Balmer lines in the spectrum of the star require atoms already excited to the second level, that is, a gas at thousands of degrees: their intensity is a thermometer for the star’s atmosphere.

::: figura libro-livelli
{"w":680,"h":405,"items":[{"t":"line","p":[60,40,560,40],"c":"muted","dash":true,"w":1.2},{"t":"text","p":[566,44],"s":"∞ (0 eV)","c":"muted","size":12,"a":"start"},{"t":"line","p":[60,366.4,560,366.4],"c":"ax","w":2},{"t":"text","p":[566,370.4],"s":"n = 1  (-13.6 eV)","c":"ax","size":12,"a":"start"},{"t":"line","p":[60,121.6,560,121.6],"c":"ax","w":2},{"t":"text","p":[566,125.6],"s":"n = 2  (-3.4 eV)","c":"ax","size":12,"a":"start"},{"t":"line","p":[60,76.3,560,76.3],"c":"ax","w":2},{"t":"text","p":[566,80.3],"s":"n = 3  (-1.51 eV)","c":"ax","size":12,"a":"start"},{"t":"line","p":[60,60.4,560,60.4],"c":"ax","w":2},{"t":"text","p":[566,64.4],"s":"n = 4  (-0.85 eV)","c":"ax","size":12,"a":"start"},{"t":"line","p":[60,53.1,560,53.1],"c":"ax","w":1.6},{"t":"line","p":[60,49.1,560,49.1],"c":"ax","w":1.6},{"t":"arrow","p":[90,121.6,90,364.4],"c":"accent","w":2,"head":8},{"t":"arrow","p":[108,76.3,108,364.4],"c":"accent","w":2,"head":8},{"t":"arrow","p":[126,60.4,126,364.4],"c":"accent","w":2,"head":8},{"t":"arrow","p":[144,53.1,144,364.4],"c":"accent","w":2,"head":8},{"t":"arrow","p":[260,76.3,260,119.6],"c":"force","w":2,"head":8},{"t":"arrow","p":[278,60.4,278,119.6],"c":"force","w":2,"head":8},{"t":"arrow","p":[296,53.1,296,119.6],"c":"force","w":2,"head":8},{"t":"arrow","p":[314,49.1,314,119.6],"c":"force","w":2,"head":8},{"t":"arrow","p":[420,60.4,420,74.3],"c":"force4","w":2,"head":8},{"t":"arrow","p":[438,53.1,438,74.3],"c":"force4","w":2,"head":8},{"t":"arrow","p":[456,49.1,456,74.3],"c":"force4","w":2,"head":8},{"t":"text","p":[117,388.35200000000003],"s":"Lyman (UV)","c":"accent","size":12},{"t":"text","p":[287,143.6],"s":"Balmer (visible)","c":"force","size":12},{"t":"text","p":[438,98.264],"s":"Paschen (IR)","c":"force4","size":12}]}
---
The energy levels of the hydrogen atom and the transitions of the first three spectral series. Transitions to $n=1$ have large energies and fall in the ultraviolet; those to $n=2$ fall in the visible; those to $n=3$ in the infrared. The levels crowd together towards zero, which corresponds to the free electron.
:::

## Ionisation energy {#ionizzazione}

Taking the electron from the ground state all the way to infinity requires 13.6 electronvolts: it is the ionisation energy of hydrogen. For a mole of atoms it corresponds to about 1312 kilojoules, exactly the value measured with independent methods. The model also holds for ions that have a single electron around a nucleus of charge $Ze$, such as the helium ion $\mathrm{He^+}$ or the lithium ion $\mathrm{Li^{2+}}$: the energies become $E_n = -13.6\un{eV}\cdot Z^2/n^2$, and the ionisation energy of the helium ion is about 54.4 electronvolts, four times that of hydrogen. A nucleus with twice the charge binds the electron in an orbit twice as tight and with an energy four times as great.

## Counting the lines {#contare}

An atom excited to level $n$ can return to the ground state in many ways: with a single jump, or passing through intermediate levels. Each pair of levels gives a different line, and the pairs that can be formed with $n$ levels are $n(n-1)/2$. A hydrogen gas excited to the fifth level therefore emits ten different lines, spread over ultraviolet, visible and infrared. Ritz’s combination principle finds its explanation here: two consecutive jumps, from 3 to 2 and from 2 to 1, carry in total the same energy as the direct jump from 3 to 1, and the wavenumbers of the two lines add up to that of the third.

## Successes and limits {#limiti}

The Bohr model had impressive successes. It calculated the Rydberg constant, predicted the ionisation energy of hydrogen, and assigned to the helium ion a series of lines observed in stars. In the same year, 1913, Henry Moseley measured the frequencies of the X-rays emitted by the elements and found that they grow with the square of an integer, the atomic number: the order of the periodic table became the order of the charges of the nuclei.

The limits were equally clear. The model already fails for neutral helium, with two electrons. It predicts neither the intensity of the lines, nor their division into close components, nor their splitting in a magnetic field. Above all, it mixes classical laws and quantum postulates inconsistently: the electron follows Newton’s mechanics as long as it is a matter of going round, and violates electromagnetism when it is a matter of radiating. The orbits themselves, as the next module will show, are an image that quantum mechanics has had to abandon. What remains are the energy levels and the jumps between them, which are the key to all of spectroscopy.

## Exercises {#esercizi}

::: esercizio The violet diode [base]
Calculate the energy of a 405-nanometre photon in electronvolts and the energy of a mole of these photons in kilojoules.
>>> soluzione
$E = 1239.84/405 \approx 3.06$ electronvolts; per mole $3.06 \times 96.485 \approx 295$ kilojoules.
:::

::: esercizio The threshold of caesium [medio]
Caesium has a work function of about 2.14 electronvolts. Calculate the threshold wavelength. Would the photocell respond to the green 520-nanometre diode? With what maximum kinetic energy would the electrons come out?
>>> soluzione
$\lambda_0 = 1239.84/2.14 \approx 579$ nanometres. The green diode exceeds it: its photons have 2.38 electronvolts, and the maximum kinetic energy is about 0.24 electronvolts.
:::

::: esercizio A line of the helium ion [avanzato]
Calculate the energy and wavelength of the photon emitted by the helium ion when the electron falls from the fourth to the third level. Is it visible?
>>> soluzione
$\Delta E = 54.4\,(1/9 - 1/16) \approx 2.64$ electronvolts, that is, about 469 nanometres: a blue line, observed in the hottest stars at 468.6 nanometres.
:::
