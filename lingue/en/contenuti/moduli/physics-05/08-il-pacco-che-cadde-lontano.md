---
id: m08
titolo: The parcel that fell far away
sottotitolo: A drone that releases a parcel right above the target, a crate that ended up on the rocks beside a wreck and the horizontal velocity that the pilot had forgotten
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: horizontal launch; independence of horizontal and vertical motions; relative motion in launches; time of flight; range of a projectile; composition of motions
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, paragraphs “Projectile motion: two motions that happen together” and “Relative motion”; the story of the drone is invented
c-tv: sqrt(2*40/g)
c-dx: 12*tv
c-tw: sqrt(2*20/g)
c-dw: 12*tw
---
## The crate on the rocks {#scogli}

On a low reef to the north of the colony, beside the wreck of an old stranded barge, there lay for months a yellow plastic crate, split open, with what remained of a load of batteries inside. It was meant for a team of geologists camped on the beach, about forty metres further back. It had been released by a cargo drone, with an experienced pilot at the controls, and the mistake that sent it onto the rocks is one of the most instructive in the rescue register.

## What the pilot did {#pilota}

The drone was flying horizontally at a height of 40 metres, at a velocity of 12 m/s, heading towards the geologists’ camp. The parcel hung under the drone from a hook with a remote release. The pilot was watching the camp through the on-board camera, which pointed downwards, and worked the release at the instant at which the target painted on the sand appeared exactly at the centre of the image, that is under the drone. He expected the parcel to fall straight onto the target. The parcel landed about forty metres further on, beyond the beach, on the rocks.

## Why {#perche}

At the moment of release the parcel was already travelling together with the drone, at 12 m/s horizontally. Once it had left the hook, it kept that horizontal velocity, because nothing, apart from a little air, was braking it. Its motion was a horizontal launch from 40 metres, with the velocity of the drone. The time of fall, which depends only on the height, is

$$ t = \sqrt{\frac{2h}{g}} = \sqrt{\frac{2 \times 40}{{{g|2}}}}\ \mathrm{s} \approx {{tv|2}}\ \mathrm{s} , $$

and in that time the parcel moved forward by $12 \times {{tv|2}} \approx {{dx|0}}$ metres. The target had been left behind.

The pilot had reasoned as if the parcel, once released, lost the velocity of the drone and fell vertically with respect to the ground. It is the idea, very ancient and very natural, that a moving object needs something to push it if it is to go on moving. The principle of inertia says the opposite: the parcel goes on moving forward with the velocity it had, and gravity only adds the fall.

## The drone’s point of view {#drone}

There is a detail that the pilot might have noticed. In the recording of the on-board camera, the parcel comes down staying exactly under the drone all the time, at the centre of the image, until it touches the rocks. In the frame of the drone, which goes on flying at 12 m/s, the parcel falls vertically: it has the same horizontal velocity as the drone, and in the drone’s frame its relative horizontal velocity is zero. In the frame of the beach, the parcel describes a half-parabola. The two descriptions are both correct; the target, however, is at rest on the beach, and it is in the frame of the beach that the calculation has to be made.

It is the same situation as the stone dropped from the mast of a moving ship, which Galileo used to answer the critics of Copernicus. The stone falls at the foot of the mast, because it shares the motion of the ship; seen from the shore, it describes a parabola.

## The right point of release {#giusto}

To make the parcel fall on the target, it must be released when the drone is still {{dx|0}} metres short of the target. At that moment the target is further ahead, instead of under the drone: seen from the drone, it lies in a direction inclined forwards at an angle $\alpha$ below the horizontal, with $\tan\alpha = 40/{{dx|0}}$, that is about 47 degrees. After the accident, the release systems of the colony’s drones calculate this point automatically from the height and the velocity of the drone, and show the pilot a circle on the camera image: the release must be worked when the target enters the circle.

A pilot without this help can reduce the error in two ways. Flying lower, the time of fall is shortened, and with it the shift forward: at a height of 20 metres, at the same velocity, the parcel would move forward by about {{dw|0}} metres. Flying more slowly, the shift falls in proportion to the velocity. The simplest way of all is to stop the drone, hovering above the target before the release: with zero horizontal velocity, the parcel really does fall vertically.

## The wind {#vento}

There is one last element, which the simple calculation neglects. The parcel falls through the air, and if a wind is blowing the air carries it along, during the three seconds of the fall, in the direction in which it blows. For a compact, heavy parcel the effect is of a few metres; for a light, bulky one it may be much greater. The rescue register notes that on the day of the accident a light wind was blowing from the land towards the sea, and pushed the parcel a little further still from the camp.

## A parcel with a parachute {#paracadute}

For fragile loads, the colony uses parcels with a small parachute, which opens immediately after the release. The parachute changes the problem completely. Instead of falling along an arc of a parabola, the parcel quickly loses both the horizontal velocity received from the drone and the vertical velocity acquired in the first instants, and comes down almost at its terminal velocity, a few metres per second. Its horizontal motion, after the first few seconds, follows that of the air: in still air the parcel comes down almost vertically, in the wind it is carried along like a jellyfish.

The release of a parcel with a parachute therefore requires a different calculation: the shift forward due to the velocity of the drone is reduced to a few metres, because the parachute brakes the parcel in a short time, while the drift due to the wind during the long descent becomes important. From 40 metres, with a velocity of descent of four metres per second, the parcel stays in the air for about ten seconds, and a wind of three metres per second shifts it by about thirty metres. The pilot must release it upwind of the target. For this purpose the on-board system of the drones uses the wind measured by the weather station, and combines it with a model of the descent of the parcel obtained from tests.

## The rules of the release {#regole}

After the accident, the regulations for the colony’s cargo drones were updated with three rules. A load is released while hovering above the target, except in emergencies. In an emergency, a release in flight uses the point calculated by the on-board system. In every case, the pilot takes account of the wind and of the shape of the load, and releases it from a height of no more than twenty metres. The wreck of the crate was left on the rocks for a whole season, as a reminder.

## Check questions {#controllo}

::: esercizio A slower drone [base]
If the drone had been flying at 6 m/s at the same height of 40 m, where would the parcel released above the target have landed?
>>> soluzione
The time of fall is the same, about {{tv|2}} s; the shift forward is halved, to about $6 \times {{tv|2}} \approx 18.5$ m.
:::

::: esercizio The pilot on Earth [medio]
The same release, at a height of 40 m and 12 m/s, on Earth: how far forward would the parcel have moved? Why is the difference from the planet small?
>>> soluzione
$t = \sqrt{80/9.81} \approx 2.86$ s, and the parcel moves forward by about 34 m, three metres less than on the planet. The shift depends on the square root of gravity, and a difference in gravity of fifteen per cent changes the time of fall by about eight per cent.
:::
