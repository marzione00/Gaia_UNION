---
id: m16
titolo: The antenna among the chimneys
sottotitolo: Society, at the foot of the Peda rock chimneys, where the colony wants to install the large aerial that will talk to the solar sail and the residents of the terraces fear the radio waves, and the council has to decide where to put it and how to protect people, taking account of the inverse square, the concentration of the beam, the difference between the near field and the far field, the energy of a radio photon and the international exposure limits
tipo: societa
livello: applica
minuti: 35
luogo: raro:camini
concetti: intensity and Poynting vector; inverse-square law; electromagnetic spectrum; propagating fields
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraphs “The energy carried and the intensity”, “The inverse square and the solar constant” and “The electromagnetic spectrum and the windows of the sky”; for the reference levels, the 2020 guidelines of the International Commission on Non-Ionizing Radiation Protection; the council meeting is invented
---
## The project {#progetto}

When the colony’s solar sail is in flight, it will have to receive commands and send data from distances of hundreds of millions of kilometres. Tomasz Wiśniewski’s yard has designed a dish five metres in diameter with a two-kilowatt transmitter at eight gigahertz, in the microwave band. The first design put it on the roof of the yard, on the outskirts of {{colonia}}, two hundred metres from the first houses of the terraces. A group of residents has asked the council to stop the project, fearing the waves. The council meets in a shelter at the foot of the Peda chimneys, the towers of rock six kilometres from the city that some propose as an alternative site.

## How intense the beam is {#fascio}

Tomasz presents the figures. A transmitter that radiated two kilowatts in all directions would produce, at two hundred metres, an intensity of $2000/(4\pi \times 200^2)$, about four thousandths of a watt per square metre. But a dish concentrates the power in a narrow beam. The concentration factor, called gain, is for a dish of diameter $D$ at wavelength $\lambda$ about $0.6\,(\pi D/\lambda)^2$. At eight gigahertz the wavelength is 3.75 centimetres, and the gain of the dish is about a hundred thousand. Along the axis of the beam, far from the aerial, the intensity is a hundred thousand times that of an aerial radiating in all directions.

There is another subtlety, though. The inverse-square formula holds only far from the dish, beyond a distance of the order of $2D^2/\lambda$, that is about 1.3 kilometres. Closer in, in the near field, the beam is almost a cylinder as wide as the dish, and the mean intensity along the axis is about the power divided by the area of the dish: $2000/19.6$, about a hundred watts per square metre. At the edge of the far field, at 1.3 kilometres, the intensity on the axis is still about nine watts per square metre, and only after that does it fall with the square of the distance.

## What the limits say {#limiti}

Joaquín Paredes, who looks after the aerials of the weather station, reads out the limits. The international guidelines of 2020 set for the general public, between two and three hundred gigahertz, a mean intensity of ten watts per square metre, averaged over thirty minutes and over the whole body; for trained workers the limit is five times higher. The limits are built with a wide margin below the intensities at which the temperature of the body begins to rise measurably, because at these frequencies the only proven effect on health is the heating of tissues.

Benedetta Ruggeri, who follows the council for the school, adds a calculation on the energy of the photons. A photon at eight gigahertz carries $hf \approx 5 \times 10^{-24}$ joules, about three hundred-thousandths of an electronvolt, almost a hundred thousand times less than a photon of visible light and more than a hundred thousand times less than is needed to break a chemical bond. Microwaves are therefore unable to ionise atoms or break up molecules, at any intensity, and their only effect is to heat, as in ovens.

## The positions {#posizioni}

A resident of the terraces speaks for the group. She recognises that the figures are reassuring far from the beam, but asks what happens to anyone who is in front of the dish, and who guarantees that the aerial will never be pointed at the houses. She also asks for the measurements to be made by somebody who does not work on the project.

Tomasz answers that the dish points at the sky, more than ten degrees above the horizon, and that outside the main beam the intensity falls by a factor of a thousand or ten thousand. He admits, though, that on the roof of the yard a worker who climbed up in front of the dish while it was on would be in the near field, at a hundred watts per square metre, ten times the limit.

Joaquín recalls another problem: the power of the transmitter, close to the city, would disturb the receivers of the weather station and of the observatory’s dish, which listen to signals millions of times weaker. Chidinma Nnamdi confirms that for radio astronomy a transmitter two kilometres away would be a catastrophe.

## The decision {#decisione}

The council votes for three decisions. The aerial will be built among the Peda chimneys, six kilometres from the terraces, where the towers of rock screen it towards the city and towards the observatory. A fenced area of a hundred metres around the dish will be accessible only with the transmitter off, and an interlock will prevent the beam from being pointed below ten degrees of elevation. Finally the weather station, which has no part in the project, will measure the intensity of the microwaves on the terraces and at the edges of the fenced area, before the switch-on and then every year, and will publish the results.

## The baseline measurements {#misure}

Before any switch-on, Joaquín has already made a first series of measurements on the terraces, with a broadband probe that adds up the intensity of all the waves between a hundred megahertz and some tens of gigahertz. The highest values are found beside the relays of the colony’s phones, around a few hundredths of a watt per square metre; in the houses, far from the relays, thousandths are measured. They are intensities from a hundred to a thousand times below the international limit. The resident asks for the measurement to be repeated with the aerial on. The council agrees: the first test transmission from the Peda chimneys will be accompanied by measurements on the terraces, on the chimneys and along the fence, and the data will be posted in the council hall.

Joaquín adds a detail that reassures more than the figures: six kilometres away, and outside the beam, the aerial of the chimneys will produce on the terraces a lower intensity than that of a phone held in the hand, which radiates less than a watt but a few centimetres from the head.

## What remains {#bilancio}

A transmitter that radiates in all directions produces an intensity that falls as $1/r^2$; a dish concentrates the power in a beam, with a gain of about $0.6(\pi D/\lambda)^2$, a hundred thousand for the colony’s dish. Close to the dish, in the near field, the beam is a cylinder with an intensity about equal to the power divided by the area, a hundred W/m²; the inverse square holds only beyond $2D^2/\lambda$. The international limits for the general public are 10 W/m² between 2 and 300 GHz, with a wide margin on the heating of tissues, the only proven effect, because a microwave photon carries more than a hundred thousand times less energy than is needed to break a molecule. The council chooses a distant, screened site, a fenced area, a limit on the elevation of the beam and independent measurements.

## Check questions {#controllo}

::: esercizio The wavelength [base]
Check that at 8.0 GHz the wavelength is 3.75 cm.
>>> soluzione
$\lambda = 3.00 \times 10^{8}/8.0 \times 10^{9} = 0.0375$ m.
:::

::: esercizio The gain [medio]
Calculate the gain of a 5.0 m dish at 8.0 GHz with an efficiency of 0.6.
>>> soluzione
$\pi D/\lambda = \pi \times 5.0/0.0375 \approx 419$, and $G \approx 0.6 \times 419^2 \approx 1.05 \times 10^{5}$.
:::

::: esercizio The far field [medio]
With 2000 W and a gain of $1.05 \times 10^{5}$, what is the intensity on the axis at 5 km?
>>> soluzione
$S = PG/(4\pi r^2) = 2000 \times 1.05 \times 10^{5}/(4\pi \times 2.5 \times 10^{7}) \approx 0.67$ W/m², below the limit of 10 W/m².
:::

::: esercizio The microwave photon [avanzato]
How many photons at 8 GHz are needed to carry the energy of a single green photon of 2.3 eV?
>>> soluzione
A photon at 8 GHz carries $hf = 6.63 \times 10^{-34} \times 8 \times 10^{9} \approx 5.3 \times 10^{-24}$ J $\approx 3.3 \times 10^{-5}$ eV, and about $2.3/3.3 \times 10^{-5} \approx 7 \times 10^{4}$ of them are needed. But at these intensities no process adds them up in a single jump: the energy reaches the molecules one photon at a time and becomes heat.
:::

::: esercizio The margin of the terraces [base]
A measurement on the terraces gives 0.02 W/m². How many times below the limit of 10 W/m² is it?
>>> soluzione
$10/0.02 = 500$ times.
:::
