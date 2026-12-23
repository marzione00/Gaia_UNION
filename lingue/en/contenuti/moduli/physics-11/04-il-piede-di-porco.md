---
id: m04
titolo: The crowbar
sottotitolo: An example worked step by step on lifting a heavy crate with a steel lever found among the equipment, from the diagram of the forces to the check with work and the comparison with the Earth
tipo: esempio
livello: base
minuti: 30
luogo: minore:attrezzatura
concetti: levers and mechanical advantage; classes of levers; torque of a force; arm and line of action; equilibrium conditions of the rigid body; centroid
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraph “Levers”; the problem is original
c-mc: 150
c-wc: mc*g
c-fe: wc/2
c-va: 0.95/0.05
c-fm: fe/va
c-fz: mc*9.81/2/va
c-ds: 0.02*va*100
c-wl: fe*0.02
c-wm: fm*0.02*va
c-f9: fe/9
c-f3: wc*2/3
---
## The problem {#problema}

In a crate of equipment that arrived with the last ship, Diego Salvatierra finds a steel crowbar one metre long, with its end bent and flattened. He needs it at once: a crate of {{mc}} kg of spare parts, resting on the floor of the store, has to be lifted on one side by two centimetres in order to slip beneath it the rollers that will allow it to be moved. The crate is a uniform rectangular box, with its centre of gravity at the centre. Kofi Asante wonders how much force will be needed.

There are three questions. What force must be applied beneath the edge of the crate to lift it? What force must Diego exert on the handle of the crowbar? By how much must he move the handle?

## First step: the forces on the crate {#cassa}

We isolate the crate at the moment when the edge begins to lift. There are three forces: the weight, about {{wc|0}} N, applied at the centre of gravity, half-way along the crate; the reaction of the floor beneath the opposite edge, which stays resting on it; the force of the tip of the crowbar beneath the edge to be lifted. All three are vertical.

The choice of the pole is suggested by the question: if we put it on the edge that stays on the floor, the reaction of the floor disappears from the torque equation. The weight has a lever arm equal to half the length $\ell$ of the crate, the force of the tip a lever arm equal to the whole length:

$$ F_\text{tip} \cdot \ell = P \cdot \frac{\ell}{2} \quad\Longrightarrow\quad F_\text{tip} = \frac{P}{2} . $$

To lift one side half of the weight is enough, about {{fe|0}} N, whatever the length of the crate. The other half is carried by the floor beneath the opposite edge.

## Second step: the lever {#leva}

The crowbar is a first-class lever. Diego slips the tip beneath the edge and rests the bend of the iron on a wooden block, the fulcrum, 5 cm from the tip. The handle, on the other side of the fulcrum, is 95 cm long. We isolate the crowbar: the forces are the reaction of the edge on the tip, equal and opposite to the force of the tip on the crate; the reaction of the block at the fulcrum; the force of Diego’s hand on the end of the handle. The weight of the crowbar, a few kilograms, is negligible compared with the other forces.

With the pole at the fulcrum, the reaction of the block disappears, and the equilibrium of the torques links the two forces that remain:

$$ F_\text{hand} \cdot 0.95 = F_\text{tip} \cdot 0.05 . $$

The ratio between the arms, the mechanical advantage, is {{va|0}}. Diego has to push on the handle with about {{fm|1}} N, the weight of a three-kilogram bag on Earth. The block, meanwhile, bears the sum of the two forces, about six hundred newtons: it is the reason why it has to be a sturdy one.

## Third step: the displacement {#spostamento}

The lever multiplies the force, and pays for it with the displacement. When the crowbar rotates by a small angle about the fulcrum, the tip and the handle describe arcs proportional to their arms. To lift the edge by 2 cm, the hand has to lower the handle by about {{ds|0}} cm. It is a wide but comfortable movement, and Diego does it in a single gesture.

## Fourth step: the check with work {#lavoro}

The result is checked with energy. In the absence of friction, the work of the hand must be equal to the work done on the crate. The work on the crate is the force of the tip times the displacement of the edge: about {{fe|0}} N times 0.02 m, that is about {{wl|1}} J. The work of the hand is its force times the displacement of the handle: about {{fm|1}} N times 0.38 m, about {{wm|1}} J. The two values coincide, as they must. The lever transforms a small force over a long path into a large force over a short path, without creating energy.

## Fifth step: the comparison with the Earth {#terra}

On Earth the same crate would weigh more, and Diego would have to push on the handle with about {{fz|1}} N. The mechanical advantage, instead, would stay the same, because it depends only on the geometry of the lever. The lower gravity of {{pianeta}} makes all lifting lighter in the same proportion, without changing the way in which the lever works.

## Sixth step: the same lever of another class {#genere}

Kofi asks whether the crowbar can be used in another way. Diego shows him the second way, that of carpenters. The bent tip is rested on the ground, beneath the crate, and used as a fulcrum: the crate rests on the bend of the iron, a few centimetres from the tip, and the hand lifts the handle upwards. Now the resistance lies between the fulcrum and the driving force, as in the wheelbarrow: it is a second-class lever. If the crate rests 5 cm from the tip and the hand is one metre from the tip, the mechanical advantage is twenty, a little more than before, because the arm of the driving force also includes the stretch between fulcrum and load.

The two levers give similar results, and the choice depends on the space. The first-class lever requires a block and room above the handle for pushing downwards, making use of the weight of the body; the second-class lever works without a block, but the hand has to pull upwards, a less comfortable movement for a large force. Diego prefers the first for heavy crates, the second for slightly raising a board or a floor panel.

## What may go wrong {#storto}

Diego adds two warnings on the board. The first concerns the fulcrum: if the block slips or is crushed, the fulcrum moves towards the handle, the short arm lengthens and the force required grows. With the fulcrum 10 cm from the tip, the advantage falls to about nine, and the force on the handle doubles. The second concerns the crate: if the centre of gravity is not at the centre, because the spare parts are piled up on one side, the force beneath the edge changes. To lift the heavier side more than half the weight would be needed, to lift the lighter side less.

## Check questions {#controllo}

::: esercizio The shifted fulcrum [base]
With the fulcrum 10 cm from the tip and the handle 90 cm long, what force is needed on the handle to lift the same edge?
>>> soluzione
The mechanical advantage is $90/10 = 9$, and the force is about {{f9|0}} N.
:::

::: esercizio The unbalanced crate [medio]
If the centre of gravity of the crate were at a third of its length from the edge to be lifted, what force would be needed beneath that edge?
>>> soluzione
With the pole on the opposite edge, the lever arm of the weight is two thirds of the length: $F_\text{tip} = \tfrac23 P$, about {{f3|0}} N.
:::
