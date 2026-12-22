---
id: m11
titolo: The cart that pulls back
sottotitolo: A dialogue on the lighthouse road about an old paradox, the horse that ought not to be able to move the cart, and about where the forces of a pair really act
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:faro
concetti: third law and interaction pairs; free-body diagram; static and kinetic friction; second law of dynamics; tension of strings and ropes
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraphs “Third law: interactions are mutual” and “The free-body diagram”; I. Newton, Philosophiae Naturalis Principia Mathematica (1687), example of the horse pulling a stone in the commentary on the third law; the dialogue is invented
c-rr: 0.05*30*g
c-ac: (60-0.05*30*g)/30
c-fs: 50*(60-0.05*30*g)/30+60
c-fmax: 0.6*50*g
c-fgh: 0.1*50*g
c-atot: (0.6*50*g-0.05*30*g)/80
---
## The scene {#scena}

The lighthouse road runs level along the ridge, for two kilometres, from the colony to the tower that marks the pass for the rovers on nights of dust storms. Léo Marchand has to take to the lighthouse a cart with the replacement lenses, thirty kilograms in all, and he pulls it with a rope. Yusuf Demir walks beside him, his hands free, and lets him toil.

## The dialogue {#dialogo}

**Léo.** There is something that has been tormenting me since we studied the third law. I pull the cart with a certain force. The cart, by the third law, pulls me with an equal and opposite force. The two forces cancel. How do I manage to move the cart?

**Yusuf.** It is an old paradox, and Newton himself used it as an example, with a horse and a stone tied to a rope. Before I answer you, tell me: the two forces that cancel, on which body do they act?

**Léo.** One on the cart, the other on me.

**Yusuf.** Two different bodies. When you say that two forces cancel, you mean that their sum is zero. It makes sense to add two forces only if they act on the same body: it is the resultant of the forces on that body that decides its acceleration. A force on you and a force on the cart, added together, give a number with no physical meaning.

**Léo.** So I have to look at one body at a time.

**Yusuf.** One body at a time, with its free-body diagram. Start with the cart. What horizontal forces act on it?

**Léo.** My rope, which pulls forwards. And the resistance of the wheels on the gravel, which pulls back. If it is five per cent of the weight, that is about {{rr|1}} newtons.

**Yusuf.** And you are pulling with sixty newtons, as I was told by the dynamometer you hung on the rope this morning. Does the cart accelerate?

**Léo.** The resultant is sixty minus {{rr|1}}, positive. Divided by thirty kilos, it makes about {{ac|2}} metres per second squared. The cart accelerates, and the third law has nothing to do with it.

**Yusuf.** It has to do with you. Now draw your own free-body diagram.

**Léo.** On my hand, the rope pulls back with sixty newtons: this is the reaction. And then?

**Yusuf.** If only the rope acted on you, you would be pulled back towards the cart. Instead you go forwards. So there is another horizontal force on you, forwards, greater than sixty newtons. Who exerts it?

**Léo.** The ground. When I walk, I push the ground backwards with my feet, and the ground, by the third law, pushes me forwards.

**Yusuf.** It is the static friction between your soles and the rock: the foot, while it is pushing, stays still with respect to the ground, and that is why the friction is static. If you and the cart accelerate together, with the rope taut, how large must that force be?

**Léo.** I weigh fifty kilos. The second law for me says that the force of the ground minus sixty is equal to fifty times the acceleration. It comes to about {{fs|0}} newtons.

**Yusuf.** There is the answer to the paradox. The cart moves because your rope pulls it more than the resistance of the wheels does. You move because the ground pushes you more than the rope holds you back. The third law links the rope to the cart and the cart to the rope; the motion, however, depends on all the forces that act on each body.

**Léo.** So the true mover of everything is the ground.

**Yusuf.** If you look at the whole system, you plus the cart, the tension of the rope is an internal force and cancels, as we proved under the arch. There are two external horizontal forces: the friction of the ground on your feet, forwards, and the resistance on the wheels, backwards. It is the difference between these two that makes the system accelerate.

**Léo.** And if the ground were slippery?

**Yusuf.** Try doing the sum. On dry rock, the coefficient of static friction of your soles is about 0.6. What is the greatest force that the ground can give you?

**Léo.** Nought point six times my weight, about {{fmax|0}} newtons. Much more than the {{fs|0}} I need.

**Yusuf.** And on the fine dust that the wind heaps up near the lighthouse, where the coefficient falls to 0.1?

**Léo.** About {{fgh|0}} newtons. Less than the sixty of the rope. I couldn’t even stand still, because the rope would pull me back and I would slide towards the cart.

**Yusuf.** Which is what happens to a horse on ice. The horse and the cart obey the third law on any ground, but on slippery ground the horse is left without the external force it needs.

## After the dialogue {#dopo}

The paradox of the cart comes from a precise mistake: adding two forces that act on different bodies. The two forces of an interaction pair always have the same magnitude, the same line of action and opposite directions, and they always act on two different bodies. This is why their sum never has a meaning, and why the third law, by itself, is silent about motion. To know the motion of a body we have to collect all the forces that act on that body, and only on that one.

## Exercises {#esercizi}

::: esercizio The maximum acceleration [medio]
On dry rock, with a coefficient of static friction of 0.6 for Léo’s soles, what is the maximum acceleration that Léo and the cart can reach together?
>>> soluzione
We study the system: $(50 + 30)\,a = 0.6 \times 50 \times {{g|2}} - 0.05 \times 30 \times {{g|2}}$, from which $a \approx {{atot|2}}$ m/s². The corresponding tension is obtained from the cart.
:::

::: esercizio The scale under your feet [base]
Léo is standing still on the workshop floor. List the forces that act on him and, for each, the force that is paired with it in the sense of the third law. Do the weight and the normal force form a pair?
>>> soluzione
On Léo act the weight, exerted by the planet, and the normal force, exerted by the floor. The pair of the weight is the attraction that Léo exerts on the planet; the pair of the normal force is the push that Léo’s feet exert on the floor. Weight and normal force act on the same body and are equal because Léo is at rest: they balance by the first law, and their equality has an origin different from that of the third. If Léo jumps, at the moment of the push-off the normal force exceeds the weight, and the two forces cease to be equal.
:::
