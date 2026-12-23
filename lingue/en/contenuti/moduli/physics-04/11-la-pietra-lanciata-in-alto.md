---
id: m11
titolo: The stone thrown upwards
sottotitolo: A dialogue at the outpost between an engineer and a guide about what happens to a stone at the highest point, and about why ascent and descent last the same time
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:avamposto
concetti: upward launch; free fall and gravitational acceleration; deceleration and sign of the acceleration; law of the rate; position law of accelerated motion; relation between velocity and displacement; air resistance and terminal velocity
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraph “Vertical motion and free fall”; the dialogue is invented
c-tu: 12/g
c-hm: 12^2/(2*g)
c-tt: 2*tu
c-he: 12^2/(2*9.81)
---
## The scene {#scena}

At the inhabited outpost on the hill, where the measurements of the coastal stations are collected, there is a courtyard enclosed by a high wall. Nari is waiting for Ilse Varga to accompany her along the path of the terraces, and to pass the time he throws a flat stone upwards, catches it, throws it again. When Ilse arrives, Nari asks her a question that has been going round in his head since he followed, with the children of the colony, the module on the laws of motion.

## The dialogue {#dialogo}

**Nari.** When the stone gets to the top, it stops. At that instant its velocity is zero. So its acceleration is zero too, right? For an instant it is as if it were resting on the air.

**Ilse.** It is the question that almost everyone asks, and the answer is no. Try to imagine that at the top the acceleration really is zero. What would the stone do at the next instant?

**Nari.** If the velocity is zero and the acceleration is zero, the velocity stays zero. It would stay there.

**Ilse.** Exactly. And yet it falls back. To fall back, its velocity has to become negative, downwards, and to change the velocity an acceleration is needed. The acceleration of the stone, at the top, is the same as at every other instant of the flight: {{g|2}} metres per second squared, downwards.

**Nari.** So while it is going up, the acceleration is downwards?

**Ilse.** Yes. While it goes up, the velocity is upwards and the acceleration downwards: velocity and acceleration have opposite directions, and the stone slows down. At the top the velocity passes through zero. While it goes down, velocity and acceleration have the same direction, and the stone speeds up. The acceleration never changes, either in magnitude or in direction. It is the planet’s gravity, which takes no notice at all of the velocity of the stone.

**Nari.** Then what about the push of the hand? The stone goes up because I gave it force. While it goes up, that force inside the stone is used up, and when it is finished the stone stops and comes down.

**Ilse.** It is an ancient idea, much older than Galileo. The philosophers of the Middle Ages called it impetus. But the stone that has left your hand carries a velocity with it, and no force. The velocity decreases because gravity accelerates it downwards, by {{g|2}} metres per second every second. If you throw it at 12 metres per second, after one second it is going at about 4 upwards, after a second and a half it stops, after two it is going at about 4 downwards.

**Nari.** Let me do the sum. It stops when $12 - g t = 0$, that is after {{tu|2}} seconds. And how high does it go?

**Ilse.** Use the relation without time. At the top the velocity is zero, so $0 = 12^2 - 2 g h$.

**Nari.** $h = 144/(2 \times {{g|2}})$, about {{hm|1}} metres. How high would it go on Earth?

**Ilse.** With 9.81 metres per second squared, about {{he|1}} metres. Here it goes higher, because gravity is weaker, and stays in the air longer.

**Nari.** And how long does it take to come down?

**Ilse.** Try to guess before you calculate.

**Nari.** I’d say longer, because on the way down it starts from rest.

**Ilse.** The calculation says otherwise. It comes down from a height of {{hm|1}} metres starting from rest, with the same acceleration. The time of fall is $\sqrt{2h/g}$, and if you substitute the height you find {{tu|2}} seconds again. The ascent is a fall seen backwards in time. The whole flight lasts about {{tt|2}} seconds, and the stone comes back to your hand at the same speed at which you threw it, 12 metres per second, downwards.

**Nari.** Always? Even with something light, like a dry leaf?

**Ilse.** No, and you have asked the right question. Everything I told you holds if the air is negligible. A leaf, or a very flat stone thrown hard, feels the resistance of the air, which always opposes the velocity. On the way up the air and gravity brake together, and the ascent lasts less; on the way down the air brakes and gravity accelerates, and the descent lasts longer. The stone comes back to your hand slower than it left. The perfect symmetry is a property of the model without air.

**Nari.** And if I throw the stone straight up while I’m walking?

**Ilse.** Then the stone, besides its upward velocity, also has your forward velocity, and keeps it for the whole flight, because nothing accelerates it horizontally. It falls back into your hand, if you go on walking at the same velocity. Seen by you, it went up and came down vertically; seen by someone standing still, it drew a parabola. That parabola is the subject of another unit.

**Nari.** Last question. You told me that the acceleration at the top is {{g|2}} downwards. Does the stone know that it is at the top?

**Ilse.** No, and this is the most beautiful thing. The stone knows nothing of all this: at every instant gravity accelerates it in the same way. It is the velocity, which it carries with it, that changes sign. The top of the flight is only the instant at which it passes through zero.

## What remains of the dialogue {#resta}

In a vertical throw, without air resistance, the acceleration is constant, equal to $g$ and directed downwards, on the way up, at the top and on the way down. The velocity decreases linearly, passes through zero at the highest point and becomes negative. The motion is symmetrical: the ascent and the descent last the same time, $v_0/g$, and the stone returns to the starting point with the initial velocity changed in sign. The maximum height is $v_0^2/(2g)$. The symmetry is broken when air resistance is not negligible. The idea that a thrown object carries with it a force that is used up is wrong: it carries a velocity, which gravity changes. The same analysis holds for every planet, with a different value of $g$: on {{pianeta}}, with a gravity weaker than the Earth’s, the same throw goes higher and lasts longer, in the inverse ratio of the gravities. A ball player arrived from Earth has to learn the timing of his throws all over again, because the trajectories seem to him slowed down.

## Check questions {#controllo}

::: esercizio A stronger throw [base]
At what velocity must the stone be thrown, on {{pianeta}}, to rise by 20 m? How long does the flight last?
>>> soluzione
$v_0 = \sqrt{2 \times {{g|2}} \times 20} \approx 17.9$ m/s. The flight lasts $2v_0/g \approx 4.47$ s.
:::

::: esercizio The velocity graph [medio]
Describe the velocity-time graph of the stone thrown at 12 m/s, with the positive direction upwards. What is the area between the graph and the time axis between the throw and the return to the hand?
>>> soluzione
It is a straight line that starts from $+12$ m/s, goes down with slope $-{{g|2}}$ m/s², cuts the time axis at {{tu|2}} s and arrives at $-12$ m/s at {{tt|2}} s. The area is a triangle above the axis and an equal one below, and the signed sum is zero: the displacement is zero, because the stone returns to the starting point.
:::
