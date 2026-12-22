---
id: m11
titolo: The rain seen from the rover
sottotitolo: A dialogue on the way to the outpost about rain that seems slanting, a stone thrown inside a moving rover and the best way to cross a downpour
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:avamposto
concetti: relative motion in launches; composition of motions; independence of horizontal and vertical motions; horizontal launch; velocity along the trajectory
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, paragraph “Relative motion”; G. Galilei, Dialogue Concerning the Two Chief World Systems (1632), second day; the dialogue is invented
c-ap: atan(10/6)*180/pi
c-va: sqrt(100+36)
c-ao: atan(1.5/6)*180/pi
---
## The scene {#scena}

The rover of the weather station is travelling along the coast track towards the furthest outpost, where Tavi has to replace a faulty rain gauge. At the wheel is Ines Calderón, who is going to the outpost for a rescue exercise. Outside it is raining: a straight downpour, without wind, with large drops that fall at about six metres per second. The rover is travelling at ten. Tavi watches the drops running along the side window.

## The dialogue {#dialogo}

**Tavi.** There is no wind, and yet on the window the rain seems to fall sideways, almost horizontally.

**Ines.** It seems sideways to you, because you are in the rover. For someone standing still on the track, it falls straight down. You have two velocities: the drop with respect to the ground, six metres per second downwards, and the rover with respect to the ground, ten metres per second forwards. What velocity does the drop have with respect to the rover?

**Tavi.** I have to take the velocity of the rover away from that of the drop. Downwards it is still six, and horizontally it becomes minus ten, that is ten backwards.

**Ines.** And the angle with the vertical?

**Tavi.** The tangent is ten over six. It comes to about {{ap|0}} degrees: the drop, seen from here, falls slanting backwards, closer to the horizontal than to the vertical. And it goes faster, at about {{va|1}} metres per second.

**Ines.** That is why the windscreen gets wetter the faster we go, even when the rain is straight. In the frame of the rover the rain arrives from the front, and the windscreen intercepts much more of it.

**Tavi.** So, if I run in the rain, I get wetter than if I walk?

**Ines.** It is a famous question, and the answer depends on how you put it. Suppose you have to cross a fixed stretch, for example from the door of the rover to the door of the outpost. On your head and shoulders falls the rain that comes down from above, and you collect the more of it the longer you stay out: by running, you reduce it. On the front of your body, instead, you collect the rain that comes to meet you because of your motion, and that depends only on how far you go through the air full of drops, whatever your speed. In all, by running you get less wet.

**Tavi.** So it is always better to run.

**Ines.** Without wind, yes, and the faster the better, as long as you don’t slip. With the wind behind you the sum changes, because there is a speed at which the rain goes along with you without hitting you in front. But that is another problem.

**Tavi.** I have another question. If I throw an apple straight up in here, while the rover is going at ten an hour...

**Ines.** At ten metres per second, if you please.

**Tavi.** At ten metres per second. Where does it fall?

**Ines.** Try it.

**Tavi.** It falls back into my hand. But how? While it was in the air, the rover moved forward by several metres.

**Ines.** And the apple with it. When you threw it, it already had the forward velocity of the rover, because it was in your hand, which was moving with the rover. In the air it keeps that horizontal velocity: nothing brakes it, apart from a breath of air that inside the rover moves along with us. Vertically it goes up and comes down as if the rover were at rest. In the frame of the rover the apple makes a vertical motion; in the frame of the track it makes a parabola, which begins and ends in your hand.

**Tavi.** It is Galileo’s ship.

**Ines.** The very same. In the Dialogue of 1632 Galileo wrote that, in the hold of a ship that moves without jolts, the drops that fall from a vase end up in the vessel underneath it, and someone who jumps towards the bow or towards the stern makes equal jumps. No experiment enclosed in the hold distinguishes the ship in uniform motion from the ship at rest. Our rover, as long as it goes straight and at constant speed, is Galileo’s hold.

**Tavi.** And if you brake while the apple is in the air?

**Ines.** Then the rover slows down and the apple does not, and the apple lands in front of you, towards the windscreen. Seen by you, it seems that a mysterious force has pushed it forwards. In reality it is the rover that has changed velocity underneath it. When it brakes, the frame of the rover ceases to be inertial, and those inside it see effects that do not have a cause in the rover itself.

**Tavi.** One last thing. The slanting rain I see from the window: if I hold an umbrella out of the window, how should I tilt it?

**Ines.** Forwards, towards the direction from which the rain seems to arrive, that is towards the windscreen, by about {{ap|0}} degrees. And if you walk in the rain at a metre and a half per second, you tilt the umbrella forwards by about {{ao|0}} degrees. Umbrellas are always tilted towards the direction from which the rain arrives in its relative motion, never towards that of its true motion.

## What remains of the dialogue {#resta}

The dialogue uses a single rule: the velocity of an object with respect to a moving observer is the vector difference between its velocity with respect to the ground and that of the observer. Applied to the rain, it explains the apparent slant of the drops and the quantity of water collected by the windscreen. Applied to the apple, it explains why an object thrown vertically inside a vehicle in uniform motion falls back to its starting point: in the frame of the vehicle the motion is vertical, in that of the ground it is parabolic. The same rule, together with the principle of the independence of motions, explains all launches from moving vehicles, including the parcel released by the drone in another module.

## Galileo’s ship, today {#oggi}

The experiment of the ship is repeated every day on airliners. A passenger who pours water from a bottle into a glass, while the aircraft flies at a constant nine hundred kilometres per hour, sees the water come down vertically into the glass, as on the ground. In the frame of the ground, meanwhile, the thread of water travels horizontally some tens of metres during its short fall, together with the bottle, the glass and the passenger. Only when the aircraft accelerates, brakes or meets turbulence does the water seem to deviate, and the frame of the aircraft ceases to behave like that of the ground.

The extreme case is a lift in free fall, or an aircraft that deliberately follows a parabolic trajectory to let astronauts in training experience weightlessness. Inside the aircraft in parabolic flight, for about twenty seconds, the aircraft and everything it contains fall together with the acceleration of gravity. An object released in mid-air stays suspended in front of the passenger, because it falls exactly as the passenger does. In the frame of the ground, object, passenger and aircraft all describe the same parabola; in the frame of the aircraft, the object is at rest.

## Check questions {#controllo}

::: esercizio Slower rain [base]
If the drops fell at 4 m/s and the rover went at 12 m/s, at what angle to the vertical would Tavi see the rain?
>>> soluzione
$\tan\alpha = 12/4 = 3$, so $\alpha \approx 72^\circ$: the rain would seem even more slanting.
:::

::: esercizio The apple and the braking [medio]
Tavi throws the apple vertically at 3 m/s inside the rover, which is going at 10 m/s on {{pianeta}}. Immediately after the throw the rover brakes at 2 m/s². Where does the apple fall with respect to Tavi’s hand?
>>> soluzione
The flight lasts $2 \times 3/{{g|2}} \approx 0.72$ s. In that time the apple moves forward at 10 m/s, while the hand slows down; the difference between the distances is $\tfrac12 \times 2 \times 0.72^2 \approx 0.52$ m. The apple falls about half a metre in front of the hand.
:::
