---
id: m06
titolo: How hard the rain pushes
sottotitolo: A Fermi estimate of the force of the rain of a storm on the roof of the greenhouses, read as a flow of momentum and compared with the weight of standing water and with the push of the wind
tipo: stima
livello: applica
minuti: 30
luogo: sito:serre
concetti: momentum; impulse of a force; impulse theorem; average force in a collision; variable-mass systems
fonti: Book of the galaxy, chapter “Momentum and collisions”, paragraph “Momentum and impulse”; R. Gunn, G. D. Kinzer, The Terminal Velocity of Fall for Water Droplets in Stagnant Air, Journal of Meteorology 6 (1949); log of the weather station of {{colonia}}
c-rho: pPa*0.0348/(8.314*T)
c-vt: sqrt(8*1000*g*0.001/(3*pPa*0.0348/(8.314*T)*0.5))
c-mf: 60/3600
c-pr: 60/3600*sqrt(8*1000*g*0.001/(3*pPa*0.0348/(8.314*T)*0.5))
c-fr: 60/3600*sqrt(8*1000*g*0.001/(3*pPa*0.0348/(8.314*T)*0.5))*600
c-pw: 0.02*1000*g
c-fw: 0.02*1000*g*600/1000
c-pv: 0.5*pPa*0.0348/(8.314*T)*25^2
c-fv: 0.5*pPa*0.0348/(8.314*T)*25^2*1*600/1000
c-rt: 0.02*1000*g/(60/3600*sqrt(8*1000*g*0.001/(3*pPa*0.0348/(8.314*T)*0.5)))
---
## The growers’ question {#domanda}

The greenhouses of {{colonia}} have roofs of light transparent panes, supported by arches of cultivated timber. During the last storm a torrential rain hammered the roofs for hours with a deafening noise, and the growers asked Teodora Lungu whether the panes will hold in the next one. Teodora tries to answer with an estimate: how hard does the rain push on the roof of a greenhouse of six hundred square metres?

## Rain as a flow of momentum {#flusso}

Every drop that strikes the roof arrives with a downward momentum and, after the collision, slides away along the panes with an almost zero vertical velocity. The roof therefore takes all its vertical momentum away, and by the impulse theorem exerts on it an upward force; by the third law, the drop pushes the roof downwards. A single drop gives a tiny blow, but there are very many blows, and their sum, on average, is a constant force.

The average force is estimated as for a system that receives mass: the force is equal to the momentum that arrives every second. If a mass of water $\dot m$ arrives on the roof every second at the velocity $v$, the force is $\dot m\, v$.

## The hypotheses {#ipotesi}

The log of the weather station gives, in the most intense hour of the storm, a rainfall of sixty millimetres. Sixty millimetres of water on one square metre weigh sixty kilograms: in one second, about {{mf|4}} kg of water arrive on every square metre.

The largest drops of such intense rain have a diameter of two millimetres or more, and fall at their terminal velocity. In the air of the planet, about twice as dense as the Earth’s, about {{rho|2}} kilograms per cubic metre, and with a stronger gravity, a drop of two millimetres falls at about {{vt|1}} m/s, against the 6.5 metres per second or so measured on Earth by Gunn and Kinzer. Teodora uses this value for all the drops.

## The force of the rain {#forza}

The pressure of the rain, the force per square metre, is the flow of mass times the velocity, about {{pr|3}} pascals. Over the six hundred square metres of the roof, the total force is about {{fr|0}} N, the weight of a bucket of water spread over six hundred square metres. The deafening noise of the storm, then, corresponds to a tiny push: the ear hears the single blows of the drops, the roof feels their average.

## The weight of standing water {#acqua}

The calculation changes if the water does not run off. If the gutters get blocked and a layer of water of two centimetres stands on the roof, its weight presses on the panes with about {{pw|0}} pascals, and on the whole roof with about {{fw|0}} kilonewtons. The layer of standing water weighs about {{rt|0}} times more than the push of the rain that brought it. On {{pianeta}}, with its gravity stronger than the Earth’s, every centimetre of standing water weighs a fifth more than on Earth.

## The push of the wind {#vento}

The storm also brings wind, and wind too is a flow of momentum: the air that strikes a wall and is deflected gives up its momentum to it, and the wall receives a force. The resulting pressure is, roughly, half the density of the air times the square of the velocity. With gusts of twenty-five metres per second, frequent in the storms of the strait, the pressure is about {{pv|0}} pascals, and on a wall of six hundred square metres the force would come to about {{fv|0}} kilonewtons. On the roof, struck at an angle, the wind produces above all a lifting force, which tends to tear the panes upwards.

## The answer {#risposta}

The estimate puts the three forces in order. The push of the rain is negligible; the weight of standing water is important, but is avoided by keeping the gutters clean; the push of the wind is the force from which the panes have to be protected. Teodora advises checking the anchorages of the panes to the arches, which have to withstand the lift of the wind, and cleaning the gutters before every storm season. To the growers she explains that the noise of the rain is a bad indicator of its force: a roof may thunder under a harmless rain and stay silent under a wind able to tear it off.

## The uncertainties {#incertezze}

Every hypothesis of the estimate may be wrong by a factor of two: the velocity of the drops, because rain contains drops of all sizes; the intensity of the rain, because sixty millimetres in an hour are an average value and squalls bring more; the pressure of the wind, which depends on the shape of the roof. The main conclusion, that the push of the rain is negligible, remains valid even with such large errors, because the rain pushes thousands of times less than the other two forces. The order between the weight of standing water and the push of the wind, instead, depends on the depth of the water and on the strength of the gusts, and has to be judged case by case.

## The blow of a single drop {#goccia}

A last calculation explains the noise. A drop of two millimetres has a mass of about four milligrams, and arrives on the roof at about five metres per second. It stops, squashing itself on the pane, in the time it takes to travel its own diameter, about four ten-thousandths of a second. The average force of its impact is therefore about five hundredths of a newton: a tiny blow, but one concentrated in an area of a few square millimetres and in a very short time, which makes the pane vibrate as the stick makes a drum vibrate. Thousands of blows a second on every square metre produce the din of the storm. Their sum, averaged over time, is the small pressure calculated in the module: the impulse theorem links the instantaneous blow and the average push with the same law.

## Exercises {#esercizi}

::: esercizio Hail [medio]
A hailstorm brings down the equivalent of 30 mm of water in an hour, with hailstones that arrive at 20 m/s and bounce upwards at 5 m/s. Estimate the average pressure on the roof. Why is hail dangerous for the panes all the same?
>>> soluzione
Flow of mass: about 0.0083 kg/m² per second. The change in velocity of each hailstone is 25 m/s, and the pressure about $0.0083 \times 25 \approx 0.21$ Pa: still small. The danger comes from the single impacts, very short and concentrated on one point, which produce very large peak forces over a tiny area.
:::

::: esercizio Rain on Earth [base]
With the same rain of 60 mm in an hour and drops falling at 6.5 m/s, what pressure would the rain exert on Earth?
>>> soluzione
$60/3600 \times 6.5 \approx 0.11$ Pa, a little more than on the planet.
:::
