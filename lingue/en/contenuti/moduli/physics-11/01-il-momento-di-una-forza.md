---
id: m01
titolo: Torque
sottotitolo: Why a door opens when it is pushed far from its hinges, how the turning effect of a force is measured with the lever arm and with the vector product, and what a couple does, studied on the doors and the bolts of the colony
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: torque of a force; arm and line of action; torque as a cross product; couple of forces; angular momentum of a point
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraphs “Torque, levers and rotation” and “Torque as a vector product”; D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, chapters on rotation and on equilibrium
c-rh: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-q: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*15^2
c-fw: 1.2*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*15^2*2
c-tw: 1.2*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*15^2*2*0.5
c-te: 1.2*0.5*1.225*15^2*2*0.5
c-tb: 10*g*0.6
c-tt: 10*9.81*0.6
c-tp: 6*g*1
---
## The door of the shelter {#porta}

Every building in {{colonia}} has an entrance chamber with two insulated doors, heavy padded slabs that separate the cool air inside from the heat of the valley. Marta Kovač, the structural engineer of the colony, takes Kofi Asante and his class to watch how people open them. Those who know them push near the free edge, far from the hinges, and the door turns at once. Those who are arriving for the first time often push half-way across, or worse near the hinges, and have to push much harder. A child who pushes towards the hinges, along the plane of the door, stays in front of a closed door.

The same force, then, produces different turning effects depending on where and in what direction it is applied. The quantity that measures this effect is the torque of the force, which is also called the moment of the force.

## The lever arm {#braccio}

Consider a force $F$ applied to a body that can rotate about an axis, for example the hinges of the door. Draw the straight line along which the force acts, its line of action. The distance between the axis and this line is called the lever arm of the force, and the torque is the product of the force and the lever arm:

$$ \tau = F\, b . $$

Torque is measured in newton metres. Pushing the door with 30 N, at right angles, 95 cm from the hinges, gives a torque of about 28.5 N·m. The same push 20 cm from the hinges gives 6 N·m, almost five times less, and to obtain the same effect we have to push almost five times harder. A push directed towards the hinges has a line of action that passes through the axis: the lever arm is zero, and so is the torque, whatever the force.

## Two ways of reading the same product {#letture}

If the force is applied at a point at a distance $r$ from the axis and makes an angle $\varphi$ with the segment that goes from the axis to the point, the lever arm is $r \sin\varphi$, and the torque

$$ \tau = r\, F \sin\varphi . $$

The same product can be read in two ways. We can say that the torque is the force times the lever arm $r\sin\varphi$; or else that it is the distance $r$ times the component of the force perpendicular to the segment, $F\sin\varphi$. The component parallel to the segment pulls or pushes towards the axis and leaves the body without rotation. Kofi checks it by pulling the handle of the door with a dynamometer, 95 cm from the hinges, at an angle of thirty degrees to the plane of the door: to open it he needs a force of about 60 N, twice that needed when pushing at right angles, because the sine of thirty degrees is one half.

## The direction {#verso}

A torque can make things rotate in one direction or in the other. In problems in which all the forces lie in a plane we choose a convention: positive the torques that would produce an anticlockwise rotation, negative the clockwise ones. If two people push the same door from the two sides, one to open it and the other to close it, the resultant torque is the sum with the sign: with 28.5 N·m in one direction and 20 N·m in the other, the door opens as if it were pushed by a single person with a torque of 8.5 N·m.

## The torque of the weight {#peso}

Among all forces, one acts on every body in the colony: weight. Weight is distributed over all the pieces of the body, but its torque with respect to any horizontal axis is the same as that of a single force, equal to the total weight, applied at a particular point, the centre of gravity. For a uniform, symmetrical body the centre of gravity is at the centre; for other bodies it is found with the techniques described in the chapter on stability.

Diego makes a trial with the class. An aluminium rod two metres long, of six kilograms, has to be held horizontal with one hand. If it is grasped at one end, its weight acts one metre from the hand and produces a torque of about {{tp|0}} N·m, which the wrist has to balance: few of the pupils manage it for more than a few seconds. If it is grasped at the centre, the same rod has its centre of gravity above the hand, the lever arm of the weight is zero, and it is held without effort. The weight is the same in the two cases; what changes is its lever arm with respect to the hand. For the same reason a worker carries a beam on the shoulder holding it by the middle, and a tightrope walker shifts the weight of the body to bring the centre of gravity back above the wire.

## Torque as a vector {#vettore}

In space torque also has a direction. With respect to a point $O$, called the pole, the torque of a force $\vec F$ applied at the point $P$ is the vector product

$$ \vec\tau = \vec r \times \vec F , \qquad \vec r = \overrightarrow{OP} . $$

Its magnitude is $rF\sin\varphi$, as above. Its direction is perpendicular to the plane that contains $\vec r$ and $\vec F$, with the sense given by the right-hand rule: when the fingers are closed from $\vec r$ towards $\vec F$, the thumb shows the direction of the torque. For the door, the torque of the push points along the axis of the hinges, upwards or downwards depending on the direction of rotation. The torque vector therefore shows the axis about which the force tends to make the body rotate, and its magnitude says how effectively.

## The bolt of the walkway {#bullone}

In the store of the building site, Diego Salvatierra shows Kofi a torque wrench, a wrench that indicates the torque applied to a bolt. The walkways over the travertine terraces are held together by bolts that have to be tightened with a prescribed torque, written on Marta’s drawings: too little, and the joint works loose with vibrations; too much, and the bolt yields. For a bolt to be tightened to 80 N·m, a wrench 40 cm long requires a force of 200 N at its end; an extension that lengthens the lever to 80 cm halves the force, to 100 N. Diego puts Kofi on his guard: with the extension it is easy to exceed the prescribed torque without noticing, because the effort that is felt decreases and the torque on the bolt does not.

## Several forces, and a couple {#coppia}

When several forces act on a body, their torques with respect to the same pole add up, each with its own sign. One special case deserves a name. Two equal and opposite forces, applied along distinct parallel lines, form a couple. Their resultant is zero, so a couple does not move the centre of mass of the body; their torque, instead, is different from zero and is the force times the distance between the two lines, $\tau = F d$.

The torque of a couple has a remarkable property: it is the same with respect to any pole. When the pole is moved, the lever arm of one force grows as much as that of the other decreases, and the sum stays constant. The hands on the steering wheel of a rover, the knob of a tap, the two fingers that unscrew the cap of a water bottle apply couples: they make things rotate without pushing them along.

## Angular momentum and torque {#dinamica}

The torque of a force has a dynamic function that the module on rotation on another planet develops for rigid bodies. For a point-like body of mass $m$ and velocity $\vec v$, the angular momentum with respect to a fixed pole is $\vec L = \vec r \times m\vec v$, and the resultant torque of the forces determines its change:

$$ \frac{\mathrm d\vec L}{\mathrm d t} = \vec\tau . $$

Over a short interval, the product of the average torque and the duration of the interval, which is called angular impulse, is equal to the change in angular momentum, as the impulse of a force is equal to the change in momentum. In these modules torque is used above all in the case in which the resultant torque is zero and the body stays at rest: it is the case of equilibrium.

## Measuring a torque {#misurare}

Kofi wants to measure the torque needed to open the door of the shelter. He hooks a dynamometer to the handle, pulls it at right angles to the door and reads the force at the instant at which the door begins to move: 28 N, 95 cm from the hinges, that is about 27 N·m. He repeats the measurement hooking the dynamometer 50 cm from the hinges and finds 53 N, that is again about 27 N·m. The torque needed is the same; what changes is the force, inversely proportional to the distance. The quantity that characterises the door, then, is a torque: the one needed to overcome the door closer and the friction of the hinges. Marta notes it down in the maintenance register of the buildings, because a torque that grows over time is the sign of a hinge that is wearing out.

## Torque on the planet {#pianeta}

Two features of the planet change the torques that the colony has to reckon with. Gravity is lower than the Earth’s. A toolbox of ten kilograms held at arm’s length, sixty centimetres from the shoulder, exerts on the shoulder a torque of about {{tb|0}} N·m, against the {{tt|0}} N·m or so that it would exert on Earth. The air, instead, is denser: about {{rh|2}} kg/m³. A gust of 15 m/s presses on the open door of the shelter, one metre wide and two high, with a force of about {{fw|0}} N, applied on average at half the width, and tends to slam it with a torque of about {{tw|0}} N·m with respect to the hinges, against the {{te|0}} N·m or so that the same wind would produce on Earth. For this reason the outer doors of the colony have robust stops and door closers set for the gusts.

## What to take with you {#portare}

The torque of a force with respect to an axis is the product of the force and the lever arm, the distance between the axis and the line of action. It can also be calculated as the distance of the point of application times the perpendicular component of the force. In space it is the vector product $\vec r \times \vec F$, perpendicular to the plane of $\vec r$ and $\vec F$. A couple has zero resultant and a torque that is equal with respect to every pole. The resultant torque determines the change in angular momentum, and when it is zero, together with the resultant of the forces, the body can stay in equilibrium. The book treats these subjects in the paragraph [“Torque, levers and rotation”](unit:physics-11#s-2-20).

## Check questions {#controllo}

::: esercizio The handle [base]
A force of 25 N is applied at right angles to the door 90 cm from the hinges, then at an angle of 45 degrees to the plane of the door at the same point. What is the torque in the two cases?
>>> soluzione
At right angles: $0.90 \times 25 = 22.5$ N·m. At 45 degrees: $22.5 \times \sin 45° \approx 15.9$ N·m.
:::

::: esercizio The couple on the steering wheel [base]
The two hands of a driver push the steering wheel of a rover, 36 cm in diameter, with equal and opposite forces of 15 N, tangent to the rim. What is the torque of the couple?
>>> soluzione
$\tau = F d = 15 \times 0.36 = 5.4$ N·m.
:::

::: esercizio The extension [medio]
A bolt has to be tightened to 120 N·m. With what force must the end of a 30 cm wrench be pushed? And with an extension that lengthens the lever to 75 cm?
>>> soluzione
With the wrench: $120/0.30 = 400$ N. With the extension: $120/0.75 = 160$ N.
:::
