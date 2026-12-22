---
id: m10
titolo: Biography of the speedometer
sottotitolo: From the pebbles of Vitruvius to the magnetic speedometer and the sensors of the rovers, an instrument that counts wheel turns and changes them into distances and speeds
tipo: strumento
livello: applica
minuti: 35
luogo: minore:attrezzatura
concetti: displacement and distance travelled on the line; average velocity; instantaneous velocity; units of speed and conversions; sampling and finite differences; models and domain of validity
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraphs “Velocity: how quickly position changes” and “From film to data: sampling, finite differences and noise”; Vitruvius, De architectura, book X; Hero of Alexandria, Dioptra; the toolbox and the measurements are invented
c-gk: 1000/(2*pi*0.40)
c-ep: 100*(0.40/0.396-1)
c-ds: 18*1.06
c-vg: 2*pi*0.40*4
c-vk: vg*3.6
---
## A box of spare parts {#cassa}

Among the rocks near the old track to the depot, someone has abandoned a box of rover spare parts, opened by the wind and half full of snow. Inside, beside bolts and gaskets, there is a wheel revolution counter: a small cylinder with a magnet and a sensor, which counts the passages of the magnet fixed to the hub. It is the heart of the odometer of the colony’s rovers, and its story begins more than two thousand years ago.

## The pebbles of Vitruvius {#vitruvio}

In the tenth book of De architectura, written at the end of the first century BC, the Roman architect Vitruvius describes a device for measuring the distances travelled by a carriage. A wheel of the carriage, at every turn, makes a gear advance by one tooth; after a number of turns equal to one Roman mile, a hole in the gear lines up with a tube, and a pebble falls into a bronze container with an audible sound. At the end of the journey the pebbles are counted, and the number of miles travelled is known. A similar device, with worm gears, appears in the writings of Hero of Alexandria.

The principle is that of all later odometers: a wheel that rolls without slipping travels at every turn a distance equal to its own circumference, $2\pi r$. Counting the turns is equivalent to measuring the distance. For a wheel of radius 0.40 m, one kilometre corresponds to about {{gk|0}} turns.

The instrument measures the distance travelled, a scalar quantity that always grows, even when the carriage goes back. If the carriage reversed, the odometer of Vitruvius would go on counting forwards: to measure the displacement a counter able to distinguish the direction of rotation of the wheel would be needed.

## From the counter to the speedometer {#tachimetro}

For centuries the odometer remained an instrument of surveyors and post offices. The motor car, at the end of the nineteenth century, gave it a companion: the speedometer, which indicates the instantaneous speed. In 1902 the German Otto Schulze patented the magnetic speedometer, which throughout the twentieth century was fitted to cars and motorcycles. A flexible cable, connected to the wheels, turns a permanent magnet inside an aluminium cup. The rotating magnet induces electric currents in the cup, which drag it with a force proportional to the speed of rotation; a spring opposes it, and the cup turns through an angle proportional to the speed. A pointer fixed to the cup indicates the result on a dial.

The magnetic speedometer calculates, in a certain sense, a derivative: it changes the rate at which the wheel accumulates turns, that is the rapidity with which the distance travelled grows, into an angle of the pointer. It does so continuously, without counting anything, with a little inertia that damps rapid oscillations: the pointer does not follow the jolts of the road, and shows a speed averaged over a fraction of a second.

## Today’s sensors {#sensori}

The revolution counter found in the box works in another way. A magnetic sensor emits a pulse every time the magnet of the hub passes in front of it, that is once a turn; in more recent rovers there are many magnets per turn, and the pulses are counted by the dozen for every rotation. The on-board computer counts the pulses to obtain the distance, and divides the number of pulses in an interval of time by the duration of the interval to obtain the speed. It is a finite difference, like those that Noah calculates from the frames: the computer chooses an interval, usually a few tenths of a second, long enough to contain several pulses and short enough to follow the accelerations of the rover. With a 0.40 m wheel that makes four turns a second, the speed is about {{vg|1}} m/s, that is about {{vk|0}} km/h.

## Errors on the ice {#errori}

On the planet’s ice and snow, the odometer of the rovers goes wrong in ways that Vitruvius could not foresee, and that the rover team checks every season.

The first error concerns the radius of the wheel. The tyres of the rovers are inflated with a gas that loses pressure in the cold; the wheel flattens a little under the weight of the rover, and its effective radius decreases. The on-board computer uses the nominal radius of 0.40 m. If the effective radius falls to 0.396 m, every turn covers less road than expected, and the odometer overestimates the distance by about {{ep|1}} per cent. The error is systematic: it is repeated identically at every turn, and over long distances it accumulates.

The second error concerns wheel slip. On soft snow the drive wheels turn faster than the rover advances, because part of their motion is lost in sliding over the surface. A rover that slips by six per cent counts 106 turns for every 100 turns of true road, and over a journey of 18 km the odometer shows about {{ds|1}} km. This error changes with the snow, with the slope and with the load, and varies from one journey to another.

The rover team corrects the first error with a calibration: they make the rover travel a stretch of track of known length, measured with the total station, and obtain the effective radius from the number of turns. The second error is more difficult. To estimate it external references are needed, such as the numbered posts along the track or the comparison with the fixed radio stations; the more recent rovers also have an idle wheel, with no traction, which slips much less than the others and gives a more faithful measurement of the distance.

## Speed without wheels {#senza-ruote}

On Earth many vehicles today know their own speed without counting wheel turns. Satellite navigation receivers can calculate it in two ways. The first is the more obvious: differences of successive positions divided by the time interval, with the same problem of noise that Noah meets in his films. The second is more refined: the receiver measures the frequency shift of the satellites’ signals, due to the relative motion between the receiver and each satellite, and obtains the velocity directly from it, with an uncertainty of a few centimetres per second, much better than that obtained from the positions.

On {{pianeta}} there are no navigation satellites, and the colony has installed along the main tracks some fixed radio beacons, which the rovers use to correct the odometer. Every time a rover passes beside a beacon, its position along the track is known exactly, and the on-board computer compares the distance recorded by the odometer since the last beacon with the true distance between the two beacons. The ratio between the two is a correction factor, which the computer applies to the kilometres that follow. It is the same idea as the dead reckoning of the caravans: a quantity accumulated with errors, corrected periodically with external references.

## Check questions {#controllo}

::: esercizio Calibration on the track [medio]
Over a stretch of track 500.0 m long, measured with the total station, the wheel of a rover makes 201.4 turns. What effective radius does the wheel have? By how much would the odometer be wrong with the nominal radius of 0.40 m?
>>> soluzione
The effective radius is $500.0/(2\pi \times 201.4) \approx 0.3951$ m. With 0.40 m the odometer would show $2\pi \times 0.40 \times 201.4 \approx 506.2$ m, about 1.2 per cent more.
:::

::: esercizio Speed from the pulses [base]
A wheel has 20 magnets per turn and radius 0.40 m. In 0.5 s the sensor counts 36 pulses. What is the speed of the rover?
>>> soluzione
36 pulses are $36/20 = 1.8$ turns, that is $1.8 \times 2\pi \times 0.40 \approx 4.52$ m in 0.5 s. The speed is about 9.0 m/s.
:::
