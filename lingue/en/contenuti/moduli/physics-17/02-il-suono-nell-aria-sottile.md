---
id: m02
titolo: Sound in thin air
sottotitolo: Field chapter on sound, with the colony’s acoustics expert who at the weather station measures the speed, the intensity and the level of sounds in the open, explains why in thin air a loudspeaker can hardly be heard, and follows a rover passing in front of the microphone and a meteorite entering the atmosphere faster than sound
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: speed of sound; sound intensity and level; impedance; Doppler effect; shock waves and Mach number; transverse and longitudinal waves
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraph “Sound: speed, intensity, resonance and Doppler”; S. Maurice et al., “In situ recording of Mars soundscape”, Nature 605 (2022)
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-zp: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-zr: 413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028)))
c-db: 10*log10(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))
c-dp: 20*log10(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))
c-i10: 10*log10(1/(4*pi*10^2)/1e-12)
c-i100: 10*log10(1/(4*pi*100^2)/1e-12)
c-fa: 500*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))-20)
c-fb: 500*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))+20)
c-mk: 3.6*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-ma: 15000/sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-an: asin(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/15000)*180/pi
---
## The station and the silence {#silenzio}

The weather station of {{colonia}} stands on a headland above the pack ice, and is the only building of the colony with a microphone in the open. Freya Halvorsen, the colony’s acoustics expert, has mounted it on a pole, protected from the wind by a cover of synthetic fur, and uses it to study how sound propagates in the planet’s air. Davi Brandão joins her one morning with a question that he has been carrying around since his first day: why is it that outside, in a suit, almost nothing can be heard?

Freya plays him a recording. A technician, five metres from the microphone, strikes a steel plate with a hammer: on Earth it would have been a violent, booming blow. In the recording it is a dull tick, like a knock behind a closed door, and the high notes have almost vanished.

## The speed of sound {#velocita}

Sound is a longitudinal compression wave: as it passes, the air is compressed and rarefied. The speed of this wave depends on how strongly the air resists compression, which pushes it to return to its rest position, and on how much inertia it has, which slows it down. For an ideal gas the [speed of sound](unit:physics-17#s-5-11) is

$$c = \sqrt{\frac{\gamma R T}{M}},$$

where $T$ is the absolute temperature, $M$ the molar mass of the gas and $\gamma$ the ratio of the specific heats, about 1.4 for the Earth’s air and about 1.35 for the planet’s mixture. Pressure stays out of the formula: at a fixed temperature, a more rarefied gas is less stiff and has less inertia in the same proportion, and the two things compensate each other.

On the planet, with a temperature of {{Tc|0}} degrees and a molar mass of about 38 grams per mole, sound travels at about {{cs|0}} m/s, three quarters of the speed that it has on Earth. The cold slows it down, and the molar mass of carbon dioxide slows it down still more. Freya measures it every day, with a simple method: a small firecracker goes off at a known distance, and two microphones record the instant of the sound.

The station’s register contains a curious observation: low-pitched sounds and high-pitched ones do not travel at quite the same speed. The difference is a few metres per second, and it arises from the molecules of carbon dioxide, which absorb and give back the energy of the compressions with a small delay, more important for rapid vibrations. On Mars, where the air is still thinner and almost all carbon dioxide, the microphones of the Perseverance rover have revealed two speeds of sound, about 240 and about 250 metres per second, separated by a frequency of about 240 hertz, according to a study of 2022.

## Intensity and sound level {#intensita}

The intensity of a sound is the power that the wave carries through one square metre perpendicular to the direction of propagation, in watts per square metre. The human ear responds to enormously different intensities, from the threshold of hearing, about $10^{-12}$ W/m² at a thousand hertz, to the threshold of pain, about one watt per square metre. For this reason a logarithmic scale is used, the [sound level](unit:physics-17#s-5-11) in decibels:

$$L = 10\,\log_{10}\frac{I}{I_0}, \qquad I_0 = 10^{-12}\ \text{W/m}^2.$$

Every ten decibels more correspond to an intensity ten times greater. A conversation is at about 60 decibels, a pneumatic drill nearby at about 100.

A small source that emits the same power in all directions distributes its energy over larger and larger spheres, and the intensity decreases with the square of the distance. A source that emits one watt of sound power produces, at 10 metres, a level of about {{i10|0}} decibels and, at 100 metres, about {{i100|0}} decibels: twenty decibels less for every distance ten times greater. In real air, moreover, part of the energy is absorbed along the way, and on the planet absorption is much stronger than on Earth, especially for high-pitched sounds: this is why the hammer blow in the recording had lost its high notes.

## Impedance {#impedenza}

Davi’s question remains: why can the plate struck by the hammer, which booms on Earth, hardly be heard here? Freya explains to him that the quantity of energy that a vibrating surface manages to pass to the air depends on a property of the air, its [acoustic impedance](unit:physics-17#s-5-12), the product of the density and the speed of sound, $Z = \rho c$.

A surface vibrating with a certain velocity pushes the air nearby and produces a pressure variation proportional to the impedance: dense air offers more resistance to being set in motion and responds with a greater pressure. In the Earth’s air, at sea level, the impedance is about 413 kg/(m² s); in the planet’s air, with a density of {{ra|3}} kg/m³, it is just {{zp|0}}, about {{zr|0}} times less. The same plate, vibrating in the same way, produces a pressure variation eleven times smaller and radiates a power eleven times lower: the sound that reaches the ear is weaker by about {{dp|0}} decibels on the pressure scale. To thin air, in short, a vibration passes little energy.

Impedance also explains why, in a suit, sound hardly gets through at all. Between the air outside, extremely thin, and the air inside the suit, at a higher pressure, there is the wall of the suit and of the helmet, a material with an impedance thousands of times greater. When a wave meets a boundary between media of very different impedance, almost all of its energy is reflected, and only a tiny fraction gets through. The settlers in the open talk to one another by radio; but by resting a helmet against a companion’s they can hear each other even without a radio, because the sound passes directly from one helmet to the other through the solid material.

## The sound of a passing rover {#doppler}

During the morning a rover passes in front of the station, at 20 metres per second, with a warning buzzer that emits a tone of 500 hertz. The microphone records a higher tone while the rover is approaching and a lower one while it is moving away. It is the [Doppler effect](unit:physics-17#s-5-11): while the source approaches, the crests of the wave that it emits are closer together in front of it, because the source chases them, and they arrive at the microphone more often; while it moves away, they are farther apart. For a source moving with velocity $v_s$ towards an observer at rest, in still air,

$$f' = f\,\frac{c}{c - v_s}.$$

With the planet’s speed of sound, the microphone records about {{fa|0}} hertz during the approach and about {{fb|0}} hertz while the rover moves away. The variation is greater than there would be on Earth with the same rover, because sound is slower and the rover’s velocity is a larger fraction of its speed.

## Faster than sound {#mach}

An aircraft that flies faster than sound catches up with the waves that it emits itself and superposes them in a conical front, a shock wave. The ratio between the velocity of the aircraft and that of sound is called the Mach number. On the planet, with sound at about {{cs|0}} m/s, the sound barrier is at about {{mk|0}} kilometres per hour: an aircraft that on Earth would be subsonic can break it here.

Every now and then the station records a natural shock wave: that of meteorites entering the atmosphere at about fifteen kilometres per second, at a Mach number of about {{ma|0}}. The cone of the shock wave is extremely narrow, with a half-angle at its vertex of just {{an|1}} degrees. Its passage over the station, greatly attenuated by the thin air, is a dull thud that Kwabena Ofori’s seismographs record more clearly than the microphone does.

![Section of the Mach cone for $M=2.5$. Every front has radius $c\Delta t$ and its centre at a distance $v\Delta t$ from the present source: the lines are tangent to all the fronts, with $\sin\theta=c/v$.](../../libro/fig/physics-17-02.svg "618x239")

## Summary {#riassunto}

Sound is a longitudinal compression wave, whose speed in a gas depends on the temperature and on the molar mass and is independent of the pressure; on the planet it is about three quarters of the speed on Earth. Intensity is the power per unit area, and the sound level measures it in decibels with a logarithmic scale; the intensity of a point source falls with the square of the distance, and the air absorbs part of the energy. Acoustic impedance, the product of the density and the speed of sound, decides how much energy a vibration passes to the medium and how much of it crosses a boundary; in the thin air of the planet it is eleven times smaller than on Earth. The Doppler effect changes the perceived frequency of a moving source, and a source faster than sound produces a conical shock wave.

## Check questions {#controllo}

::: esercizio Speed and pressure [base]
If the pressure of the planet’s air doubled at constant temperature, how would the speed of sound change?
>>> soluzione
It would stay the same: the speed of sound in an ideal gas depends on the temperature and on the molar mass, and the pressure is compensated by the density.
:::

::: esercizio Ten times farther [base]
At 10 metres from a siren the sound level is 80 dB. What is it at 100 metres, neglecting absorption?
>>> soluzione
The intensity falls by a factor of a hundred, and the level by 20 dB: about 60 dB.
:::

::: esercizio The buzzer moving away [medio]
At what velocity would the rover have to move away for the microphone to record the buzzer at 400 Hz?
>>> soluzione
From $f' = fc/(c + v_s)$, $v_s = c(f/f' - 1) = c/4$, about 65 m/s.
:::

::: esercizio Helmet against helmet [medio]
Why can two settlers who rest their helmets against each other hear each other, while at a distance of one metre they cannot without a radio?
>>> soluzione
Because the sound passes from one helmet to the other through the contact between two solids with similar impedances, and a large fraction of the energy crosses the boundary. Through thin air, instead, sound has to get past two boundaries between media of very different impedance, and almost all the energy is reflected.
:::
