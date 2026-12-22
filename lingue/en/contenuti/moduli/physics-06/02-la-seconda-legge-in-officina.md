---
id: m02
titolo: The second law in the workshop
sottotitolo: A rover pulled by a winch, a dynamometer and a stopwatch: how the resultant force, the mass and the acceleration are linked in a single vector equation
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:avamposto
concetti: second law of dynamics; inertial mass; force as a vector and resultant; free-body diagram; normal force; static and kinetic friction; tension of strings and ropes; weight and mass; strategy for solving a dynamics problem
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraphs “Second law: force, mass and acceleration”, “The free-body diagram”, “The forces you will meet most often” and “Solving a dynamics problem”; the workshop tests are invented
c-fr: 0.05*800*g
c-a1: (2000-fr)/800
c-nn: 60*g+200*sin(30*pi/180)
c-fa: 0.4*nn
c-fx: 200*cos(30*pi/180)
c-cm: 0.4*g
---
## The test on the apron {#prova}

In the workshop of the inhabited outpost, a few kilometres from {{colonia}}, rovers are repaired, loaded and tested. Yusuf Demir wants to check the motors of a new winch, which is used for pulling rovers out of the sand. On the concrete apron in front of the workshop he hooks the winch to an empty rover, of 800 kilograms, with a cable into which he has inserted a dynamometer, an instrument that measures the tension of the cable. He starts the winch with a constant tension and measures the velocity of the rover with a sensor every half second. Then he repeats the test with different tensions, and with the rover loaded.

The tests give a result that Yusuf has always known, and that he sees again with pleasure every time, because he can show it to anyone with a few instruments: the acceleration of the rover is proportional to the resultant force acting on it, and inversely proportional to its mass. When the net force doubles, the acceleration doubles; when the mass doubles, the acceleration is halved. It is the second law of dynamics.

## The second law {#secondo}

In vector form, the second law is written

$$ \vec F_\text{res} = m\,\vec a , $$

where $\vec F_\text{res}$ is the vector sum of all the forces acting on the body, $m$ its mass and $\vec a$ its acceleration. The equation contains three pieces of information. The acceleration has the same direction as the resultant force. The magnitude of the acceleration is proportional to that of the force. The factor of proportionality is the inverse of the mass: for the same force, a more massive body accelerates less.

The principle of inertia is a particular case of it: if the resultant is zero, the acceleration is zero, and the velocity stays constant. The unit of force, the newton, is defined precisely by this equation: one newton is the resultant force that gives one kilogram an acceleration of one metre per second squared, and $1\ \mathrm{N} = 1\ \mathrm{kg \cdot m/s^2}$. The Book of the galaxy discusses the law in the paragraph on the [second law](unit:physics-06#secondo-principio).

## Mass as inertia {#massa}

The mass that appears in the second law is called inertial mass: it measures how much a body resists changing its velocity. It can be measured without balances, with dynamics alone. Yusuf shows it to the pupils of the school with a trolley on almost frictionless rails: pulling with the same known force an empty trolley and the same trolley with a load, and measuring the two accelerations, the ratio between the accelerations gives the inverse of the ratio between the masses. The method works in the same way on any planet and even in space, where an ordinary balance does not work, because everything on board falls together. Astronauts in orbit measure their own mass in just this way, with a seat connected to a spring that oscillates with a period that depends on the mass.

## The diagram of the forces {#diagramma}

To apply the second law to a body we have to know all the forces acting on it, and only those. The tool is the free-body diagram: the body is drawn isolated from everything else, as a point or a simple outline, and all the forces that other bodies exert on it are drawn as arrows. For each arrow we say which body exerts it. The forces that the body exerts on others do not go into its diagram.

In the case of the rover on the apron, the diagram contains four forces. The weight, $m\vec g$, vertical, downwards, exerted by the planet. The reaction of the ground, perpendicular to the ground, upwards, called the normal force. The tension of the cable, horizontal, towards the winch. The rolling resistance, horizontal, opposite to the motion, due to the deformation of the tyres and of the ground. With the $x$ axis horizontal towards the winch and the $y$ axis vertical, the second law is written component by component. Vertically the acceleration is zero, and the normal force balances the weight. Horizontally the tension minus the resistance gives the mass times the acceleration.

::: figura libro-corpo-libero
{"w":560,"h":330,"items":[{"t":"rect","p":[200,150,120,70],"c":"body","s":"block"},{"t":"arrow","p":[260,150,260,70],"c":"force2","s":"N","off":[16,6]},{"t":"arrow","p":[260,220,260,305],"c":"force4","s":"P","off":[18,-6]},{"t":"arrow","p":[320,185,423.9,125],"c":"force","s":"T","off":[12,-4]},{"t":"line","p":[320,185,423.9,185],"c":"force","dash":true,"w":1.4},{"t":"line","p":[423.9,185,423.9,125],"c":"force","dash":true,"w":1.4},{"t":"text","p":[380,204],"s":"T","sub":"x","c":"force","v":true,"size":14},{"t":"text","p":[440,160],"s":"T","sub":"y","c":"force","v":true,"size":14},{"t":"arc","p":[320,185],"r":42,"a":[0,30],"s":"θ","c":"muted"},{"t":"arrow","p":[60,300,120,300],"c":"muted","w":1.4,"head":8},{"t":"text","p":[128,305],"s":"x","c":"muted","size":13,"a":"start"},{"t":"arrow","p":[60,300,60,240],"c":"muted","w":1.4,"head":8},{"t":"text","p":[60,230],"s":"y","c":"muted","size":13}]}
---
Free-body diagram of a block pulled by a rope inclined at an angle $\theta$ on a smooth floor: weight $\vect P$, normal reaction $\vect N$ and tension $\vect T$, split into the components $T_x=T\cos\theta$ and $T_y=T\sin\theta$.
:::

## The numbers of the test {#numeri}

With the empty rover, of 800 kilograms, the winch pulls with 2000 N. The rolling resistance on concrete is about 5 per cent of the normal force: with the planet’s gravity, about $0.05 \times 800 \times {{g|2}} \approx {{fr|0}}$ N. The resultant force is therefore about $2000 - {{fr|0}}$ N, and the acceleration

$$ a = \frac{2000 - {{fr|0}}}{800}\ \mathrm{m/s^2} \approx {{a1|2}}\ \mathrm{m/s^2} . $$

The sensor measures 2.03 m/s², within one per cent of the prediction. The test with the loaded rover, of 1600 kilograms, gives an acceleration of less than half, because the rolling resistance doubles too and the net force decreases.

## The normal force is not always the weight {#normale}

A common mistake is to believe that the normal force is always equal to the weight. This is true only for a body resting on a horizontal plane, when no other force has a vertical component and the body does not accelerate vertically. Yusuf shows it with a toolbox of 60 kilograms that a mechanic pushes along the workshop floor with a pole inclined at 30 degrees downwards, with a force of 200 N. The push has a horizontal component, which tends to move the box forwards, and a vertical component downwards, which presses it against the floor. The normal force is then the weight plus the vertical component of the push, about $60 \times {{g|2}} + 200\sin 30^\circ \approx {{nn|0}}$ N.

The increase in the normal force has a practical consequence. The friction with which the floor opposes the sliding of the box is proportional to the normal force: with a coefficient of kinetic friction of 0.4, it is about {{fa|0}} N. The horizontal component of the push, about {{fx|0}} N, is smaller than the friction: the box, if it is at rest, stays at rest, and if it is already moving it slows down. If the mechanic pulled the box with a rope inclined upwards, instead of pushing it downwards, the normal force would decrease, the friction with it, and the box would slide more easily. This is why heavy loads are pulled, more than pushed.

## Friction {#attrito}

The friction between two dry surfaces has two regimes. As long as the box is at rest, static friction adapts itself to the force applied and balances it, up to a maximum value equal to the coefficient of static friction times the normal force. Beyond that value the box begins to slide, and the friction becomes kinetic, with a value equal to the coefficient of kinetic friction times the normal force, usually a little smaller than the static maximum. This is why a heavy box is harder to set in motion than to keep in motion. The coefficient of friction depends on the two surfaces, and has to be measured: a module of this planet measures it for the sand of the dunes.

Friction is the reason why everyday experience seems to contradict the principle of inertia. A trolley that is pushed and released stops because friction brakes it, while the push, once contact with the hand is over, has simply ceased. Friction is also what makes it possible to walk, to brake and to take a bend: without friction between shoes and ground, nobody could push themselves forwards.

## Weight and scales {#bilance}

A bathroom scale measures the force with which the person presses on the platform, that is, by the third law, the normal force that the platform exerts on the person. If the person is at rest, the normal force balances the weight, and the scale reads the weight. Ordinary scales are calibrated to show a mass, dividing the force measured by the standard gravity of the Earth. Taken to {{pianeta}}, a scale calibrated on Earth shows for a person of 70 kilograms a value of about $70 \times {{g|2}}/9.81$, that is about 65 kilograms: it reads the weight correctly, but translates it into mass with the wrong gravity. The colony’s scales are calibrated with the planet’s gravity, and show the right mass.

::: figura libro-ascensore
{"w":520,"h":330,"items":[{"t":"rect","p":[140,30,240,280],"c":"muted","r":6},{"t":"rect","p":[200,255,120,14],"c":"ax","s":""},{"t":"text","p":[260,292],"s":"scale","c":"muted","size":12},{"t":"rect","p":[225,150,70,105],"c":"body","s":"m"},{"t":"arrow","p":[245,150,245,80],"c":"force2","s":"N","off":[-18,6]},{"t":"arrow","p":[280,200,280,282],"c":"force4","s":"P","off":[18,-14]},{"t":"arrow","p":[440,230,440,140],"c":"force3","s":"a","off":[16,10]},{"t":"text","p":[440,260],"s":"acceleration","c":"muted","size":12},{"t":"text","p":[440,276],"s":"of the cabin","c":"muted","size":12}]}
---
A person on a scale in a lift that accelerates upwards. The person is subject to the weight $\vect P$ and to the normal reaction $\vect N$ of the scale; the scale shows the magnitude of $\vect N$.
:::

## A crate on the load bed {#cassone}

A case that comes up every day in the workshop shows static friction at work in a less obvious form. The colony’s transporter takes on its load bed a crate of 120 kilograms, resting there without straps, and sets off. The crate sets off with the transporter, and the question is which force drags it along: the bed moves under the crate, and the only horizontal force that the bed can exert on it is friction.

The free-body diagram of the crate contains three forces: the weight, downwards; the normal force of the bed, upwards; static friction, horizontal, in the direction of the acceleration of the transporter. In this case friction pushes the crate forwards, and its direction depends on the relative motion that it prevents: without friction the crate would be left behind with respect to the bed, and friction opposes that backward sliding.

For the crate to accelerate together with the transporter, the second law requires a friction equal to $m\,a$. Static friction, however, has a maximum, $\mu_s\,m\,g$. The crate stays still on the bed only if $m\,a \le \mu_s\,m\,g$, that is if the acceleration of the transporter stays below $\mu_s\,g$. The mass of the crate disappears from the result: a light crate and a heavy one, with the same surfaces, slide at the same acceleration. With a static coefficient of 0.4 between the wood of the crate and the sheet metal of the bed, the maximum acceleration is about {{cm|2}} m/s².

The transporter, fully loaded, accelerates at about 1.5 m/s² at most, and the crate stays in its place. An emergency stop, however, decelerates the vehicle at 5 or 6 m/s², well beyond the limit, and the crate would slide forwards towards the cab. This is why the workshop regulations impose straps on every load, whatever its mass.

## A strategy {#strategia}

Yusuf’s work with dynamics problems always follows the same steps, which are worth fixing. Choose the body to be studied and isolate it. Draw the free-body diagram, with all the forces exerted on the body by other bodies, saying for each who exerts it. Choose the axes, usually one along the direction of the acceleration. Write the second law for every component. Solve, and check the result with the units and with a limiting case. The paragraph of the book on the [strategy for dynamics problems](unit:physics-06#strategia) adds examples.

## Check questions {#controllo}

::: esercizio The loaded rover [medio]
With the loaded rover of 1600 kg, the same winch at 2000 N and the same rolling resistance of 5 per cent of the normal force, what acceleration is obtained on the planet?
>>> soluzione
The resistance is $0.05 \times 1600 \times {{g|2}} \approx 733$ N; the net force about 1267 N; the acceleration about $1267/1600 \approx 0.79$ m/s², less than half of that of the empty rover.
:::

::: esercizio Pulling instead of pushing [medio]
The 60 kg box is pulled with a rope inclined at 30° upwards, with the same force of 200 N. Work out the normal force, the kinetic friction with coefficient 0.4 and the acceleration of the box.
>>> soluzione
The normal force is $60 \times {{g|2}} - 200\sin 30^\circ \approx 450$ N; the friction about 180 N; the horizontal component of the force about 173 N. The net force is negative: the box, if at rest, stays at rest, and if it is moving it slows down. Pulling helps, but with 200 N it is not enough.
:::
