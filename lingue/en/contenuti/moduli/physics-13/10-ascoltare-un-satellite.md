---
id: m10
titolo: Listening to a satellite
sottotitolo: How two American physicists, in October 1957, derived the orbit of Sputnik from the mere whistle of its radio transmitter, and how their method, turned round, gave rise to satellite navigation, told beside the wreck of a probe whose radio beacon is still transmitting
tipo: strumento
livello: applica
minuti: 40
luogo: sito:sonda
concetti: circular orbital velocity; orbital period; low orbits; Kepler's third law; orbit as a continuous fall
fonti: Book of the galaxy, chapter “Circular orbits”, paragraph “Artificial satellites and space missions”; W. H. Guier, G. C. Weiffenbach, “Genesis of Satellite Navigation”, Johns Hopkins APL Technical Digest 19 (1998); T. Wyatt, “The Gestation of Transit as Perceived by One Participant”, Johns Hopkins APL Technical Digest 2 (1981)
c-v1: sqrt(g*(R*1000)^2/((R+300)*1000))
c-df: 150e6*sqrt(g*(R*1000)^2/((R+300)*1000))/2.998e8
c-ds: 20e6*7900/2.998e8
---
## The radio beacon in the desert {#radiofaro}

On the gravel plain to the south of {{colonia}} lies a fallen probe: a small research satellite, which came down after a failure, whose radio beacon, powered by a solar panel left intact, still transmits a continuous tone. The tracking station uses it to calibrate its aerials. Adaeze Okafor takes Dmitri Volkov there with a portable receiver and lets him listen to the signal: a fixed whistle, which does not change. She tells him that a similar whistle, when the satellite was in orbit, changed tone at every passage, and that it was precisely from that change, in 1957, that people understood how to follow a satellite with a radio.

## Sputnik’s whistle {#sputnik}

On 4 October 1957 the Soviet Union launched Sputnik 1, the first artificial satellite, a metal sphere with four aerials that transmitted a radio signal at 20 and 40 megahertz. A few days later, at the Applied Physics Laboratory of Johns Hopkins University, in Maryland, two young researchers, William Guier and George Weiffenbach, began to listen to it with a receiver and a recorder. They realised that the frequency of the signal was changing: at every passage it went down slowly, then quickly, then slowly again. It was the Doppler effect.

## How the Doppler effect works {#doppler}

A source approaching a receiver sends it waves that are more closely spaced, and the receiver measures a higher frequency than the one emitted; a source moving away, a lower frequency. For velocities that are small compared with that of light, the relative variation of the frequency is equal to the ratio between the velocity with which the source approaches or moves away, the component of the velocity along the joining line, and the speed of light. A satellite travelling at about eight kilometres per second, transmitting at 20 megahertz, shifts the received frequency by at most about {{ds|0}} hertz.

During a passage, the component of the velocity along the joining line changes: at the beginning the satellite approaches almost head on, and the frequency is high; at the moment of closest approach it moves crosswise, and the shift vanishes; at the end it moves away, and the frequency is low. The curve of the frequency as a function of time has the shape of a reversed letter S. The point where it crosses the emitted value gives the instant of closest approach; the slope at that point gives the minimum distance, steeper for a close passage and gentler for a distant one.

## From listening to the orbit {#orbita}

Guier and Weiffenbach understood that a single Doppler curve contains enough information to derive the orbit of the satellite: the velocity, the distance of closest approach, the instant. With the laboratory’s computer they fitted a Keplerian orbit to the data of one passage, and the prediction of the next passage coincided with what they heard. With the data of several passages, they derived the orbit with a precision that was surprising for a method that used only a radio and a clock.

## The method turned round {#rovesciato}

In March 1958 the director of their research centre, Frank McClure, called them in and asked the inverse question. If from the ground, at a known point, the orbit of a satellite can be derived from its Doppler curve, then from a satellite with a known orbit the position of an unknown receiver can be derived. It was satellite navigation. For the United States Navy the laboratory developed the Transit system: a constellation of satellites in low polar orbits, which transmitted their own orbit and a signal of stable frequency. A ship, listening to one passage, calculated its own position from the Doppler curve. The launch of the first prototype failed in 1959; the system entered service in 1964, first for submarines and then for civilian ships, and stayed in use until the 1990s, when GPS replaced it.

## The colony’s station {#colonia}

The base’s tracking station still uses the Doppler effect to follow the satellites. The radio beacons on board transmit at 150 megahertz, and a satellite at a height of 300 km, travelling at about {{v1|0}} m/s, produces frequency shifts of up to about {{df|0}} hertz. From the curve of one passage, the station derives the orbit; from several curves, it refines it, measuring also the small perturbations produced by the two moons and by the irregularities of the planet’s field. The radio beacon of the fallen probe, at rest on the ground, serves as a reference: its Doppler shift is zero, and any shift measured is an error of the instrument.

## What it really measures {#misura}

Adaeze points out to Dmitri that the Doppler effect measures a single quantity, the velocity along the joining line, but that the variation over time of that quantity, combined with the law of gravitation, is enough to reconstruct the whole orbit. It is an example of how a theory transforms a poor piece of data into rich information: without the laws of Kepler and of Newton, the Doppler curve would be only a whistle that changes tone.

## An anomaly in the whistle {#pioneer}

The precision of the Doppler method has also produced a small mystery. The American probes Pioneer 10 and Pioneer 11, launched in the early 1970s towards Jupiter and Saturn and then directed out of the solar system, were followed for decades by their radio signal. In 1998 a group of researchers announced that both were slowing down a little more than expected, as if a constant, extremely small force were pulling them towards the Sun: an acceleration of a little less than one billionth of a metre per second squared, measured only thanks to the length of the recordings.

For some years the anomaly fed hypotheses about a gravitation different from Newton’s at great distances. In 2012 a careful analysis of the data and of the thermal model of the probes showed that the push came from the probes themselves: the heat of the radioisotope generators, radiated in a slightly asymmetrical way, produced a small recoil force in the observed direction. Adaeze tells the story as an example of a principle of method: before doubting a law that has passed three centuries of checks, it is best to check all the ordinary forces, down to the most modest.

## Check questions {#controllo}

::: esercizio The sign of the Doppler shift [base]
A satellite is moving away from the receiver. Is the received frequency higher or lower than the one emitted?
>>> soluzione
Lower: the waves arrive more widely spaced.
:::

::: esercizio The maximum shift [medio]
A radio beacon transmits at 400 MHz from a satellite approaching the receiver at 6 km/s along the joining line. What is the frequency shift?
>>> soluzione
$\Delta f = f\,v/c = 4 \times 10^8 \times 6000/3 \times 10^8 = 8000$ Hz.
:::

::: esercizio The distant passage [medio]
Why does the Doppler curve of a satellite that passes far from the receiver change more slowly, at the moment of closest approach, than that of a satellite that passes nearby?
>>> soluzione
Because for a distant passage the direction of the joining line rotates more slowly, and the component of the velocity along it goes from positive to negative in a longer time.
:::
