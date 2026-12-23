---
id: m06
titolo: The falling ruler
sottotitolo: A quick laboratory on reaction time, with a scale to be rebuilt for the gravity of the planet
tipo: laboratorio
livello: base
minuti: 30
luogo: minore:cippo
concetti: mean, standard deviation and uncertainty of the mean; random errors and systematic errors; resolution, sensitivity and calibration; unit conversion
fonti: Book of the galaxy, chapters “Measurements, units and uncertainty” and “Uniformly accelerated motion”; Science Buddies, Reaction time ruler test, classroom procedure for the falling ruler
c-d15: 0.5*g*0.15^2*100
c-d20: 0.5*g*0.20^2*100
c-d25: 0.5*g*0.25^2*100
c-e20: 0.5*9.81*0.20^2*100
c-fe: sqrt(g/9.81)
c-err: (1-fe)*100
c-sum: 17.5+15.2+19.8+16.1+18.4+14.9+17.0+21.3+16.6+15.8
c-md: sum/10
c-tm: sqrt(2*md/100/g)
c-tme: sqrt(2*md/100/9.81)
---
## The question {#domanda}

Reaction time is the interval between a stimulus and the response: for a colonist driving the rover, the time between the appearance of an obstacle and the foot on the brake. The quick laboratory has a precise question: can we measure our own reaction time with a ruler, without stopwatches, and with what uncertainty? It is done beside the dry-stone cairn near the base, where the young people of the colony meet during breaks, inside a pressurised tent.

## The principle {#principio}

A companion holds a ruler vertically by its upper end. The person being measured keeps thumb and forefinger open at the height of the zero, without touching the ruler. The companion drops the ruler without warning; the person being measured grips it as soon as they see it move. The distance travelled by the ruler before the grip depends on the reaction time: in free fall, starting from rest,

$$d = \tfrac{1}{2}\,g\,t^2 \qquad \Rightarrow \qquad t = \sqrt{\frac{2d}{g}} .$$

The ruler turns a time into a length, which is easy to read. On {{pianeta}}, with $g = {{g|2}}$ m/s², a reaction time of 0.15 seconds corresponds to a fall of about {{d15|1}} centimetres, one of 0.20 seconds to about {{d20|1}} centimetres, one of 0.25 seconds to about {{d25|1}} centimetres.

## Material and procedure {#procedura}

A rigid 30-centimetre ruler, a felt-tip pen and a sheet for the results are needed.

1. Draw a scale of times on the ruler, calculating with the formula the distances corresponding to 0.10, 0.15, 0.20, 0.25 and 0.30 seconds with the gravity of the planet.
2. The person being measured rests their forearm on the edge of a table, with the hand projecting, to avoid moving the arm downwards.
3. The companion aligns the zero of the ruler between the open fingers and drops it after a random interval, from one to five seconds, so that the grip is not anticipated.
4. The distance is read at the upper edge of the thumb and the test is repeated ten times with the same hand, then ten with the other.

## The results of one trial {#risultati}

Bruna, a girl of the colony, obtained these distances with her right hand, in centimetres: 17.5; 15.2; 19.8; 16.1; 18.4; 14.9; 17.0; 21.3; 16.6; 15.8. The mean is about {{md|1}} centimetres, which with the gravity of the planet corresponds to a reaction time of about {{tm|3}} seconds. The value is typical: the visual reaction times of an attentive person are usually between two and three tenths of a second.

The dispersion of the distances, of about two centimetres, is much larger than the resolution of the ruler, the millimetre. The limit of the measurement is therefore the variability of the person, more than the resolution, and it changes from one trial to the next with attention, tiredness, expectation. To estimate Bruna’s typical reaction time a mean of many trials is needed, and the second chapter of this planet explains how to calculate its uncertainty.

## A systematic error brought from the Earth {#terra}

In the colony’s store there is a box of rulers already calibrated, made on Earth for schools, with the scale of times printed on them. Using them on {{pianeta}} would be a systematic error. The Earth scale is calculated with $g = 9.81$ m/s²: on Earth, in 0.20 seconds, a ruler falls by about {{e20|1}} centimetres. On the planet, with its smaller gravity, the ruler falls more slowly, and for the same distance the true time is longer. The ratio between the time read on the Earth scale and the true time is the square root of the ratio between the gravities, about {{fe|3}}: the Earth scale underestimates all reaction times by about {{err|0}}%.

The error is the same for all the trials and for all the people, so it stays invisible in the comparison between the results, and everyone would seem a little quicker than they are. It is discovered only by knowing how the scale was built. It is an example of a wrong calibration, that is of an instrument whose link between the reading and the quantity measured holds in conditions different from those of use. With Bruna’s mean distance, the Earth scale would give about {{tme|3}} seconds instead of {{tm|3}}.

## Where the time is spent {#fisiologia}

The two tenths of a second measured by the ruler seem few, but for the nervous system they are many. Light takes a negligible time to travel the distance between the ruler and the eye. Nerve signals travel more slowly: in the motor fibres of the arm, sheathed in myelin, they run at some tens of metres per second, usually between fifty and seventy. The path from the eye to the brain and from the brain to the fingers is about a metre and a half long, and the signal covers it in two or three hundredths of a second.

The longest part of the reaction time is therefore spent on processing: the retina turns light into impulses, the brain recognises that the ruler is moving, decides to close the fingers and prepares the command to the muscles; the muscles too take a few hundredths of a second to contract. For this reason the reaction time changes with attention and tiredness much more than it would change with the length of the arm. For a sound stimulus, which the brain processes more rapidly, the reaction time is usually shorter, around 0.15 seconds.

The measurement with the ruler thus offers an example of a composite quantity. The result is the sum of several intervals, different in nature, which the method measures all together without separating them. To separate them different instruments would be needed: electrodes on the muscles to know when the command arrives, a fast camera to see when the fingers move.

## The limits of the method {#limiti}

The ruler measures a particular reaction time: a visual stimulus, a response with the fingers, concentrated attention. The time to brake a rover is longer, because the foot has to move and the stimulus arrives while the driver is looking elsewhere. Moreover the method works only if the ruler really falls freely: a companion who pushes it downwards, or fingers that brush it before the grip, introduce errors that are hard to estimate. Finally the maximum distance of the ruler, 30 centimetres, corresponds on {{pianeta}} to a time of about 0.27 seconds: a slower person would let the ruler fall without catching it, and the measurement would have to be made with a longer ruler.

## Check questions {#controllo}

::: esercizio The scale of the planet [base]
Work out at what distance from the zero the time of 0.30 s has to be marked on a ruler used on {{pianeta}}. Is the 30 cm ruler long enough?
>>> soluzione
$d = \frac{1}{2} \times {{g|2}} \times 0.30^2 \approx 0.37$ m, that is about 37 cm: the 30 cm ruler is too short, and a ruler of 40 or 50 cm is needed.
:::

::: esercizio The Earth ruler [medio]
A colonist uses a ruler with the Earth scale and reads 0.22 s. What is their true reaction time on {{pianeta}}?
>>> soluzione
For the same distance the true time is the time read divided by $\sqrt{g/9.81} \approx {{fe|3}}$, that is about $0.22/{{fe|3}} \approx 0.24$ s.
:::
