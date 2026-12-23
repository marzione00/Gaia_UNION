---
id: m02
titolo: Energy in motion and energy in waiting
sottotitolo: Kinetic energy, the theorem that links it to work, conservative forces and potential energies, followed along the rail of the mine wagons as far as the buffer at the end of the tunnel
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:miniera
concetti: kinetic energy; kinetic energy theorem; conservative forces; gravitational potential energy; elastic potential energy; conservation of mechanical energy; choice of the system in energy balances
fonti: Book of the galaxy, chapter “Work and energy”, paragraphs “Kinetic energy and work–energy theorem”, “Conservative forces and potential energy” and “Conservation of mechanical energy and dissipation”; D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, chapters 7 and 8
c-k3: 0.5*800*9
c-af: (150*cos(pi/6)-0.1*(120*g-150*sin(pi/6)))/120
c-vf: sqrt(1+2*(150*cos(pi/6)-0.1*(120*g-150*sin(pi/6)))/120*40)
c-u12: 800*g*12
c-v12: sqrt(2*g*12)
c-v12e: sqrt(2*9.80665*12)
c-xb: sqrt(2*g*12)*sqrt(800/200000)
c-fb: 200000*sqrt(2*g*12)*sqrt(800/200000)
c-ab: 200000*sqrt(2*g*12)*sqrt(800/200000)/800/g
c-v8: sqrt(2*g*(12-8))
c-vr: sqrt(2*g*12-2*0.01*g*180)
---
## The rail of the mine {#rotaia}

The working mine, on the plateau to the north of the colony, digs a vein of iron ore in a tunnel that goes down into the rock with a gentle slope. The loaded wagons climb the tunnel pulled by an electric winch; the empty ones, 800 kilograms each, go down by themselves instead, by gravity, along a rail that ends against a spring buffer. Rafael Mendes, who is accompanying Ananya Rao on a visit, asks her to predict at what velocity a wagon arrives at the end of the descent and by how much the buffer is compressed.

The problem could be solved with forces, following the wagon along every stretch of the rail, with its bends and its changes of slope. Rafael shows her another route, a shorter one, which uses work and a new quantity, energy.

## Kinetic energy {#cinetica}

A body of mass $m$ moving with velocity $v$ has a kinetic energy

$$ K = \tfrac12\, m\, v^2 . $$

Kinetic energy is measured in joules, like work, and is always positive or zero. A wagon of 800 kilograms travelling at three metres per second has a kinetic energy of about {{k3|0}} J. Kinetic energy grows with the square of the velocity: when the velocity doubles, it becomes four times as large. It is a property that surprises those who meet it for the first time, and that has immediate practical consequences for braking distances and for the consumption of vehicles.

## The work–energy theorem {#teorema}

Kinetic energy is linked to work by a theorem. For a body subject to a constant resultant force $F$, parallel to the displacement, the kinematics of uniformly accelerated motion gives $v^2 = v_0^2 + 2 a s$. Multiplying by $\tfrac12 m$ and using the second law, $F = m a$, we obtain

$$ F\, s = \tfrac12\, m\, v^2 - \tfrac12\, m\, v_0^2 . $$

On the left there is the work of the resultant force, that is the total work of all the forces on the body; on the right the change in kinetic energy. The result also holds for variable forces and curved trajectories, by dividing the displacement into small stretches: the total work of the forces on a body is equal to the change in its kinetic energy,

$$ W_\text{tot} = \Delta K . $$

The theorem gives a meaning to positive work and to negative work. A positive total work increases the kinetic energy, a negative total work decreases it. The sledge of ice blocks of the previous module, which started at one metre per second, receives a positive total work, and the theorem says that at the end of the forty metres it is moving at about {{vf|1}} m/s. The same result is obtained with forces, calculating the acceleration, about {{af|2}} m/s², and the final velocity with kinematics: two routes, the same answer.

## The work of weight and conservative forces {#conservative}

A wagon going down along the rail follows a winding road, with steep stretches and almost level stretches. The work of the weight along this road is calculated by dividing it into small stretches: in each of them, the weight does a work equal to its value times the vertical displacement, because only the vertical component of the displacement is parallel to the weight. Adding up, the work of the weight is $m g$ times the total difference in height between the beginning and the end, whatever the shape of the road.

A force whose work depends only on the initial and on the final position, independently of the path, is called conservative. The weight, near the surface of a planet, is conservative; so is the force of an ideal spring. For a conservative force, the work along a closed path, one that returns to the starting point, is zero: a wagon that goes down and climbs back to the same height receives from the weight an overall work of zero. Friction, on the contrary, does negative work in every stretch, whatever the direction of motion, and its work grows with the length of the path: it is a dissipative force.

## Potential energy {#potenziale}

For a conservative force we can define a potential energy, a function of position whose decrease is equal to the work of the force. For the weight near the surface:

$$ U = m\, g\, h , $$

where $h$ is the height with respect to a reference level chosen at will. The wagon at the top of the descent, twelve metres above the buffer, has a gravitational potential energy of about {{u12|0}} J with respect to the bottom of the tunnel. If the entrance of the mine were chosen as the reference, the value would change, but the differences in potential energy, the only ones that count in the balances, would stay the same.

For an ideal spring of constant $k$, stretched or compressed by $x$, the elastic potential energy is

$$ U = \tfrac12\, k\, x^2 , $$

the work needed to deform it, which the spring gives back as it returns to its rest length.

It is best to state clearly to which system a potential energy belongs. Gravitational potential energy is an energy of the system formed by the wagon and the planet, because it describes their interaction; for brevity we say energy of the wagon, but the planet is part of it. Elastic potential energy belongs to the system formed by the spring and the bodies that deform it. The choice of the system decides which energies appear in the balance: if the planet is outside the system, the weight is an external force and we calculate its work; if it is inside, the weight is an internal force and we use the potential energy. Doing both things together would mean counting the same effect twice.

## The conservation of mechanical energy {#conservazione}

Consider the system formed by the wagon, the planet and the buffer, and suppose that only conservative forces do work. The work–energy theorem and the definition of potential energy, together, give a simple result: the sum of the kinetic energy and the potential energy, the mechanical energy, stays constant,

$$ K + U = \text{constant} . $$

The empty wagon starts from rest at the top of the descent. If friction and air resistance were negligible, at the end of the tunnel, twelve metres lower down, all the potential energy lost would have become kinetic energy: $\tfrac12 m v^2 = m g h$, from which $v = \sqrt{2 g h}$, about {{v12|1}} m/s. The mass of the wagon cancels, and the shape of the rail is irrelevant: the same result holds for a full or an empty wagon, for a straight or a winding descent. Four metres below the start, the wagon is going at about {{v8|1}} m/s. On Earth, with a greater gravity, it would arrive at the bottom at about {{v12e|1}} m/s.

## The buffer {#respingente}

At the end of the tunnel the wagon hits the buffer, a steel spring with a constant of 200,000 N/m. While the spring is being compressed, the kinetic energy of the wagon becomes elastic potential energy, and when the wagon stops the conversion is complete:

$$ \tfrac12\, m\, v^2 = \tfrac12\, k\, x^2 \qquad\Rightarrow\qquad x = v\sqrt{\frac{m}{k}} . $$

The maximum compression is about {{xb|2}} m, and the force of the spring at that instant about {{fb|0}} N, about {{ab|0}} times the weight of the wagon. The buffer, if the spring were ideal, would give back all the energy and send the wagon back up along the rail; real buffers contain a shock absorber that dissipates a large part of the energy and leaves the wagon at rest.

## Reality: a little friction {#attrito}

The rail of the mine is 180 metres long, and the wheels of the wagons have a rolling friction of about a hundredth of the weight. The friction does negative work, which decreases the mechanical energy. The balance becomes

$$ \tfrac12\, m\, v^2 = m g h - \mu_r\, m g\, L , $$

where $L$ is the length of the rail. Friction takes away the equivalent of a difference in height of $\mu_r L$, that is 1.8 metres, and the velocity at the bottom falls to about {{vr|1}} m/s. Rafael points out to Ananya that the calculation with energy took two lines, while the calculation with forces would have required following every bend of the rail.

## The marble track {#pista}

Back at school, Ananya puts the method to the test on a marble track with a loop-the-loop, a vertical ring ten centimetres in radius. From what height must the marble start in order to travel round the loop without coming off at the highest point? With forces alone the problem would require following the marble along the whole descent; with energy two conditions are enough.

At the highest point of the loop the marble is travelling along a circle, and the resultant of the forces on it must supply the centripetal force $m v^2/R$. The forces are the weight and the reaction of the track, both downwards. The minimum velocity is reached when the reaction vanishes and the weight alone acts as the centripetal force: $v^2 = g R$. Energy, conserved along the descent if friction is negligible, gives the second condition: starting from rest at a height $h$, the marble arrives at the top of the loop, at a height $2R$, with $\tfrac12 v^2 = g(h - 2R)$. Putting the two together, $h = \tfrac52 R$, that is 25 centimetres.

Ananya’s trials require a slightly greater height, about 28 centimetres. The difference has two causes: the friction of the track and the fact that a real marble rolls, and a part of its kinetic energy goes into the rotation. The result is the same on Earth and on {{pianeta}}, because gravity cancels: only the velocity with which the marble travels along the track would change.

## What to take with you {#portare}

The kinetic energy of a body is $\tfrac12 m v^2$, and its change is equal to the total work of the forces on the body. Conservative forces, such as the weight and the elastic force, do a work that depends only on the initial and final positions, and admit a potential energy: $m g h$ for the weight, $\tfrac12 k x^2$ for a spring. When only conservative forces do work, mechanical energy is conserved. Dissipative forces, such as friction, decrease it. Before the balance we choose the system, and decide whether an interaction enters as the work of an external force or as a potential energy.

The choice of the system, decisive in every balance, has a paragraph of its own in the book: [“Energy balances: choose the system before the formula”](unit:physics-08#s-3-9).

## Check questions {#controllo}

::: esercizio The full wagon [base]
A full wagon, of 2400 kg, goes down the same slope without friction. At what velocity does it arrive at the bottom? By how much is the buffer compressed?
>>> soluzione
The velocity is independent of the mass: about {{v12|1}} m/s. The compression is proportional to the square root of the mass: with a mass three times greater it becomes $\sqrt 3 \approx 1.73$ times larger, about 1.5 m.
:::

::: esercizio The reference for the height [base]
Work out the potential energy of the empty wagon at the top of the descent taking as the reference a point four metres below the end of the tunnel. Does the velocity at the bottom change?
>>> soluzione
$U = 800 \times {{g|2}} \times 16 \approx 106{,}000$ J, and at the bottom $U = 800 \times {{g|2}} \times 4$. The difference is the same as in the previous case, and the velocity at the bottom stays the same.
:::

::: esercizio The closed path [medio]
A wagon goes down by 12 m along the rail and climbs back with the winch to the same point. How much is the overall work of the weight? And that of the friction, with 180 m of rail travelled twice?
>>> soluzione
The work of the weight along the closed path is zero. That of the friction is negative on both stretches: $-2 \times 0.01 \times 800 \times {{g|2}} \times 180 \approx -23{,}800$ J.
:::
