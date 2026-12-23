---
id: m01
titolo: Colours, waves and lines
sottotitolo: Light as an electromagnetic wave, the spectrum of the star of {{pianeta}} and the lines of hydrogen, from the prism to the Rydberg formula
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: light as an electromagnetic wave; wavelength, frequency and wavenumber; electromagnetic spectrum; continuous, emission and absorption spectra; Rydberg formula and series of hydrogen; black-body radiation and Wien's law
fonti: R. H. Petrucci, F. G. Herring, J. D. Madura, C. Bissonnette, General Chemistry, 11th edition, Pearson, 2017, chapter 8; A. Kramida, Yu. Ralchenko, J. Reader and NIST ASD Team, NIST Atomic Spectra Database, version 5, National Institute of Standards and Technology; Book of the galaxy, chapter “Atomic levels and spectra”, sections “Light as a wave”, “Continuous spectra and line spectra”, “The Balmer series”
c-wien: 2.8978e6/teff
c-wpl: 2.8978e3/T
c-sun: 2.8978e6/5772
---
## The lights of the port {#porto}

At sunset {{colonia}} lights up in different colours. The lamps on the quay give off a warm, uniform yellow; the lighthouse at the end of the port throws a white beam across the dense air; from the domes of the greenhouses filters a purplish light, a mixture of red and blue. Above the horizon the star, reddened by the thickness of the atmosphere, goes down slowly at the end of a day about {{dayH|0}} hours long.

For the eye these colours are sensations. For Marisol Valdés, who runs the colony’s observatory, each one is a piece of information: the yellow of the quay comes from the sodium atoms of a discharge lamp, the purple of the greenhouses from two carefully chosen kinds of light-emitting diode, the light of the star from a very hot gas whose spectrum carries its composition written in it. Reading this information requires knowing what light is, and why matter emits and absorbs it only in certain ways. This is the theme of the modules of {{pianeta}}, and it begins with a simple question: what is a colour?

## Light as a wave {#onda}

Light is an electromagnetic wave, made of an electric field and a magnetic field that oscillate perpendicular to each other and to the direction in which the wave advances. In a vacuum every electromagnetic wave travels at the same speed, $c = 299{,}792{,}458\un{m/s}$, an exact value because since 1983 it has been used to define the metre. A wave is described by three quantities. The wavelength $\lambda$ is the distance between two successive crests. The frequency $\nu$ is the number of oscillations in one second, measured in hertz. The amplitude says how large the oscillation is, and its square is proportional to the intensity.

In one complete oscillation the wave advances by one wavelength, and in one second it completes $\nu$ oscillations. From this follows the fundamental relation

$$c = \lambda\,\nu.$$

The yellow of the quay lamps has a wavelength of about 589 nanometres, that is, $5.89\cdot10^{-7}$ metres, and hence a frequency of about $5.09\cdot10^{14}$ hertz: five hundred thousand billion oscillations a second. The radios with which the port talks to approaching shuttles transmit at around 120 megahertz, with waves about two and a half metres long. The two waves are of the same nature and differ only in wavelength.

Spectroscopists often use a third quantity, the wavenumber $\tilde\nu = 1/\lambda$, that is, the number of wavelengths contained in one centimetre. For the yellow light of sodium it is about 16,980 per centimetre. The wavenumber has an advantage that will soon become evident: it is proportional to the energy carried by the light, and energies can be added and subtracted, while wavelengths cannot.

## The electromagnetic spectrum {#spettro}

The set of all electromagnetic waves, ordered by wavelength, is the electromagnetic spectrum. Radio waves range from kilometres to a few millimetres; then come microwaves, the infrared, the visible, the ultraviolet, X-rays and gamma rays, with wavelengths smaller than an atom. The human eye sees only a narrow window, between about 380 and 750 nanometres: from violet to red, with blue, green, yellow and orange in between.

The window is no accident. It is the region in which the star of a planet like the Earth emits most energy and in which the atmosphere and water are most transparent. Many of the colony’s instruments work outside that window: the airlock sensor measures carbon dioxide in the infrared, at a little over four micrometres; the germicidal lamps of the water plant emit in the ultraviolet, at 254 nanometres; the X-rays of the mine laboratory reveal the structure of crystals. In every case the quantity that counts is the same, and only the range of wavelengths changes.

::: figura libro-spettro-em
{"w":640,"h":245,"items":[{"t":"text","p":[320,24],"s":"wavelength (m), logarithmic scale","c":"muted","size":12},{"t":"rect","p":[40,50,37.3,30],"c":"accent","r":0},{"t":"text","p":[58.7,100],"s":"γ","c":"ax","size":12},{"t":"rect","p":[77.3,50,112,30],"c":"force2","r":0},{"t":"text","p":[133.3,100],"s":"X-rays","c":"ax","size":12},{"t":"rect","p":[189.3,50,59,30],"c":"accent","r":0},{"t":"text","p":[218.8,100],"s":"UV","c":"ax","size":12},{"t":"rect","p":[248.3,50,11,30],"c":"force","r":0},{"t":"rect","p":[259.3,50,116.7,30],"c":"force4","r":0},{"t":"text","p":[317.7,100],"s":"infrared","c":"ax","size":12},{"t":"rect","p":[376,50,112,30],"c":"force3","r":0},{"t":"text","p":[432,100],"s":"microwaves","c":"ax","size":12},{"t":"rect","p":[488,50,112,30],"c":"muted","r":0},{"t":"text","p":[544,100],"s":"radio","c":"ax","size":12},{"t":"line","p":[40,82,40,88],"c":"ax"},{"t":"text","p":[40,46],"s":"10⁻¹²","c":"muted","size":11},{"t":"line","p":[152,82,152,88],"c":"ax"},{"t":"text","p":[152,46],"s":"10⁻⁹","c":"muted","size":11},{"t":"line","p":[264,82,264,88],"c":"ax"},{"t":"text","p":[264,46],"s":"10⁻⁶","c":"muted","size":11},{"t":"line","p":[376,82,376,88],"c":"ax"},{"t":"text","p":[376,46],"s":"10⁻³","c":"muted","size":11},{"t":"line","p":[488,82,488,88],"c":"ax"},{"t":"text","p":[488,46],"s":"1","c":"muted","size":11},{"t":"line","p":[600,82,600,88],"c":"ax"},{"t":"text","p":[600,46],"s":"10³","c":"muted","size":11},{"t":"line","p":[248.3,80,60,150],"c":"muted","dash":true,"w":1},{"t":"line","p":[259.3,80,580,150],"c":"muted","dash":true,"w":1},{"t":"rect","p":[60,150,98.4,34],"c":"accent","r":0},{"t":"rect","p":[158.4,150,63.2,34],"c":"force2","r":0},{"t":"rect","p":[221.6,150,105.4,34],"c":"force3","r":0},{"t":"rect","p":[327,150,70.3,34],"c":"force","r":0},{"t":"rect","p":[397.3,150,182.7,34],"c":"force4","r":0},{"t":"line","p":[88.1,186,88.1,192],"c":"ax"},{"t":"text","p":[88.1,208],"s":"400 nm","c":"ax","size":12},{"t":"line","p":[228.6,186,228.6,192],"c":"ax"},{"t":"text","p":[228.6,208],"s":"500 nm","c":"ax","size":12},{"t":"line","p":[369.2,186,369.2,192],"c":"ax"},{"t":"text","p":[369.2,208],"s":"600 nm","c":"ax","size":12},{"t":"line","p":[509.7,186,509.7,192],"c":"ax"},{"t":"text","p":[509.7,208],"s":"700 nm","c":"ax","size":12},{"t":"text","p":[320,232],"s":"visible light: about 380 to 750 nm","c":"muted","size":12}]}
---
The electromagnetic spectrum on a logarithmic scale of wavelengths, from less than a picometre to hundreds of metres. Visible light occupies a narrow window, from about $380$ to $750\un{nm}$, enlarged below with the colours perceived.
:::

## The colour of the star {#stella}

A hot body emits light at all wavelengths, with a maximum of intensity that depends on the temperature. Wien’s law links the wavelength of the maximum to the absolute temperature:

$$\lambda_\mathrm{max}\,T \simeq 2.898\cdot10^{-3}\un{m\,K}.$$

The star of {{pianeta}} has a surface at about {{teff|0}} kelvins, and the maximum of its emission falls close to {{wien|0}} nanometres, in the blue-green. The Sun, at about 5772 kelvins, has its maximum at {{sun|0}} nanometres: the difference is small, and a terrestrial visitor would find the light of {{pianeta}} only slightly warmer in tone. The filament of an incandescent lamp, at about 2700 kelvins, has its maximum beyond a micrometre, in the infrared, and for this reason wastes as heat most of the energy it consumes. The ground of {{pianeta}}, at about {{T|0}} kelvins, emits too, with a maximum close to {{wpl|1}} micrometres: this is the thermal radiation that the carbon dioxide of the atmosphere holds back, as another module tells.

This radiation is called black-body radiation, after the ideal object that absorbs all the light it receives and emits it again according to its temperature alone. Stars, filaments and rocks come close enough to make it a good model. Its spectrum is continuous: a band of colours without interruptions.

## Prism and grating {#reticolo}

To see which wavelengths make up a light, they have to be separated. A glass prism does so because in glass violet light is slowed down more than red light and is deflected more. Modern spectroscopes use a diffraction grating instead, a surface with thousands of parallel rulings per millimetre. The light scattered by neighbouring rulings interferes, and is reinforced only in the directions in which the waves from adjacent rulings arrive in phase. If $d$ is the distance between two rulings, those directions satisfy

$$d\,\sin\theta = m\,\lambda,\qquad m = 1, 2, 3, \dots$$

Each wavelength thus comes out at a different angle. With a grating of 600 rulings per millimetre, the yellow light of sodium comes out in the first order at about 20.7 degrees, the red line of hydrogen at about 23.2 degrees. The observatory’s spectrograph uses a grating of this kind, followed by a sensor that records the intensity of the light along the whole spectrum.

## Three kinds of spectrum {#tre-spettri}

When the light of the various sources is passed through the spectroscope, three kinds of spectrum are observed. A solid or a hot, dense gas, such as the filament of a lamp or the inner layers of a star, gives a continuous spectrum. A rarefied gas excited by an electric discharge or a flame, such as the sodium of the quay lamp, gives an emission line spectrum: a few thin, bright lines at precise wavelengths, separated by dark zones. Finally, if the light of a continuous source passes through a cooler gas, the spectrum becomes continuous with some dark lines: it is an absorption spectrum.

Gustav Kirchhoff formulated these three rules in 1859, and added to them the decisive observation: the dark lines of a gas fall exactly where the same gas, when heated, emits bright lines. Every element has a set of lines of its own, which identifies it like a fingerprint. To recognise an element, therefore, it is enough to compare the observed wavelengths with those measured in the laboratory.

## The lines of the star {#fraunhofer}

The spectrum of the star, recorded at the observatory, is continuous and crossed by hundreds of dark lines. They are absorption lines: the continuous light produced in the deep layers passes through the outer, cooler layers, and the atoms of those layers take out of it the wavelengths they are able to absorb. Marisol recognises in it the lines of hydrogen, the two yellow lines of sodium, the lines of magnesium, calcium and iron. The same lines appear in the spectrum of the Sun, where they were catalogued by Joseph von Fraunhofer in 1814, and their resemblance says that the star of {{pianeta}} has a composition similar to the Sun’s.

The spectrum recorded from the ground also shows lines that do not belong to the star, produced by the atmosphere of {{pianeta}}, which the light crosses before reaching the telescope. In the near infrared carbon dioxide produces absorption bands so deep that some regions of the spectrum are almost completely dark. To separate the lines of the star from those of the atmosphere, Marisol compares spectra taken with the star high and with the star low on the horizon: the lines of the atmosphere grow stronger when the light crosses more air, those of the star do not.

## Hydrogen and its numbers {#balmer}

Among all line spectra, that of hydrogen is the simplest. In the visible it shows four lines: a red one at 656.3 nanometres, a blue-green one at 486.1 and two violet ones at 434.0 and 410.2, values measured in air. In 1885 Johann Balmer, a teacher at a girls’ school in Basel, found a formula that reproduced them to four figures. Johannes Rydberg rewrote it in 1888 in terms of wavenumbers:

$$\frac{1}{\lambda} = R_\mathrm{H}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right),\qquad n_2 > n_1,$$

where $n_1$ and $n_2$ are positive integers and $R_\mathrm{H} \simeq 1.0968\cdot10^{7}\un{m^{-1}}$ is the Rydberg constant for hydrogen. The visible lines correspond to $n_1 = 2$ and $n_2 = 3, 4, 5, 6$. For the red line,

$$\frac{1}{\lambda} = 1.0968\cdot10^{7}\un{m^{-1}}\left(\frac14 - \frac19\right) \simeq 1.5233\cdot10^{6}\un{m^{-1}},$$

that is, $\lambda \simeq 656.5$ nanometres in a vacuum. The value in air is smaller by about three parts in ten thousand, because in air light slows down a little and its wavelength shortens in the same proportion.

::: figura libro-righe-idrogeno
{"w":640,"h":228,"items":[{"t":"rect","p":[40,40,560,80],"c":"muted","r":2},{"t":"line","p":[458.2,40,458.2,120],"c":"force4","w":4},{"t":"text","p":[458.2,140],"s":"Hα 656.3","c":"force4","size":12,"a":"middle"},{"t":"line","p":[200.6,40,200.6,120],"c":"force3","w":4},{"t":"text","p":[205.6,140],"s":"Hβ 486.1","c":"force3","size":12,"a":"start"},{"t":"line","p":[121.8,40,121.8,120],"c":"force2","w":4},{"t":"text","p":[126.8,158],"s":"Hγ 434.0","c":"force2","size":12,"a":"start"},{"t":"line","p":[85.7,40,85.7,120],"c":"accent","w":4},{"t":"text","p":[80.7,140],"s":"Hδ 410.2","c":"accent","size":12,"a":"end"},{"t":"line","p":[70.3,172,70.3,178],"c":"ax"},{"t":"text","p":[70.3,194],"s":"400","c":"muted","size":11},{"t":"line","p":[145.9,172,145.9,178],"c":"ax"},{"t":"text","p":[145.9,194],"s":"450","c":"muted","size":11},{"t":"line","p":[221.6,172,221.6,178],"c":"ax"},{"t":"text","p":[221.6,194],"s":"500","c":"muted","size":11},{"t":"line","p":[297.3,172,297.3,178],"c":"ax"},{"t":"text","p":[297.3,194],"s":"550","c":"muted","size":11},{"t":"line","p":[373,172,373,178],"c":"ax"},{"t":"text","p":[373,194],"s":"600","c":"muted","size":11},{"t":"line","p":[448.6,172,448.6,178],"c":"ax"},{"t":"text","p":[448.6,194],"s":"650","c":"muted","size":11},{"t":"line","p":[524.3,172,524.3,178],"c":"ax"},{"t":"text","p":[524.3,194],"s":"700","c":"muted","size":11},{"t":"line","p":[600,172,600,178],"c":"ax"},{"t":"text","p":[600,194],"s":"750","c":"muted","size":11},{"t":"text","p":[320,216],"s":"wavelength (nm, in air)","c":"muted","size":12}]}
---
The four visible lines in the emission spectrum of hydrogen, the Balmer series, with the wavelengths measured in air. The lines crowd together towards the violet and converge towards a limit, in the near ultraviolet.
:::

## The other series {#serie}

The Rydberg formula predicted other families of lines, invisible to the eye, which were searched for and found in the first years of the twentieth century. With $n_1 = 1$ it gives the Lyman series, in the ultraviolet: the first line falls at 121.6 nanometres. With $n_1 = 3$ it gives the Paschen series, in the infrared, with the first line at about 1875 nanometres. As $n_2$ grows the lines of every series crowd together and tend to a limit: for the Balmer series the limit is $4/R_\mathrm{H}$, about 364.7 nanometres.

In 1908 Walther Ritz noticed an even more general regularity, the combination principle: adding the wavenumbers of two suitable lines gives the wavenumber of a third line of the same atom. The principle suggested that each line was the difference between two terms, as if the atom possessed a scale of fixed values and every line corresponded to a jump between two of them.

## What remains to be explained {#domande}

At the end of the nineteenth century spectroscopy was a precise science, rich in applications, without a theory to explain its results. Why does an atom emit only certain wavelengths? Why are the lines of hydrogen governed by integers and their squares? Why does a gas absorb just the colours it is able to emit? Classical physics predicted that an electron moving around a nucleus would radiate continuously, losing energy until it fell onto the nucleus. Atoms, by contrast, are stable and emit lines.

The answers required two new ideas: that light exchanges energy with matter in packets, the photons, and that the energy of an atom can take only discrete values. They are the subject of the next module.

## Exercises {#esercizi}

::: esercizio The light of the quay [base]
The quay lamps emit at 589.0 nanometres. Calculate the frequency of the light and the wavenumber in inverse centimetres.
>>> soluzione
$\nu = c/\lambda = 2.998\cdot10^{8}/5.890\cdot10^{-7} \approx 5.09\cdot10^{14}$ hertz. The wavenumber is $1/(5.890\cdot10^{-5}\un{cm}) \approx 16{,}980$ per centimetre.
:::

::: esercizio Two maxima [medio]
Calculate the wavelength of maximum emission for the filament of a lamp at 2700 kelvins and for a furnace in the mine at 1200 kelvins. In which region of the spectrum do they fall?
>>> soluzione
With Wien’s law: about 1.07 micrometres for the filament and about 2.41 micrometres for the furnace, both in the infrared. The furnace looks dark red because only the tail of its emission enters the visible.
:::

::: esercizio The blue-green line [medio]
Use the Rydberg formula to calculate the wavelength in a vacuum of the transition with $n_1 = 2$ and $n_2 = 4$, and compare it with the value measured in air.
>>> soluzione
$1/\lambda = 1.0968\cdot10^{7}\,(1/4 - 1/16) \approx 2.0565\cdot10^{6}\un{m^{-1}}$, that is, $\lambda \approx 486.3$ nanometres in a vacuum. In air one measures 486.1 nanometres, shorter by about three parts in ten thousand.
:::
