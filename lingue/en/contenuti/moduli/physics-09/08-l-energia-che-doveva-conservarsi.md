---
id: m08
titolo: The energy that should have been conserved
sottotitolo: The wrong reconstruction of a rear-end collision between two rovers, in which a technician used kinetic energy where momentum was needed, taken up again beside the wreck left at the crossroads
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: perfectly inelastic collisions; conservation of momentum; kinetic energy in collisions; momentum
fonti: Book of the galaxy, chapter “Momentum and collisions”, paragraph “Momentum and impulse”; report of the harbour of {{colonia}} on the accident at the crossroads, invented reconstruction
c-vd: sqrt(2*0.5*g*6)
c-vk: sqrt(2*0.5*g*6)*sqrt(3500/2000)
c-vp: sqrt(2*0.5*g*6)*3500/2000
c-vkk: sqrt(2*0.5*g*6)*sqrt(3500/2000)*3.6
c-vpk: sqrt(2*0.5*g*6)*3500/2000*3.6
c-kp: 0.5*2000*(sqrt(2*0.5*g*6)*3500/2000)^2/1000
c-kd: 0.5*3500*(sqrt(2*0.5*g*6))^2/1000
---
## The crossroads {#incrocio}

At the crossroads between the harbour road and the mine road, the wreck of a cargo rover still lies on the verge, its nose crushed against the back of a second rover, in which it remained wedged. One rainy evening the cargo rover, of 2000 kilograms, ran into the back of the second rover, of 1500 kilograms, at rest at the stop sign. The two vehicles, locked together by the collision, skidded together for six metres over the wet stone paving before coming to a halt. The speed limit on the road was 40 kilometres per hour, and the question of the inquiry was simple: was the cargo rover going too fast?

## The technician’s reconstruction {#tecnico}

The technician in charge of the report began well. From the length of the skid he obtained the velocity of the two rovers immediately after the collision. During the skid the only force that does work is friction, with a coefficient of about 0.5 between the locked wheels and the wet stone, and the work–energy theorem gives a velocity after the collision of $\sqrt{2\mu g d}$, about {{vd|2}} m/s.

Then the technician had to work back from the velocity after the collision to that of the cargo rover before the collision. He wrote that the kinetic energy of the cargo rover before the collision was equal to the kinetic energy of the two locked rovers after the collision, and obtained a velocity of about {{vk|1}} m/s, that is about {{vkk|0}} km/h. The rover, he concluded, was respecting the limit.

## Where the mistake lies {#errore}

The reasoning has a logic of its own: energy is conserved, and it seems natural to write that the energy before is equal to the energy after. The mistake lies in confusing total energy with kinetic energy. In a rear-end collision in which the vehicles remain wedged together, a large part of the kinetic energy is transformed into the deformation of the bodywork, into heat and into noise. Total energy is conserved, kinetic energy is not, and the technician had no way of measuring how much of it had gone into the bodywork.

The quantity that is conserved in the collision, however much the vehicles are deformed, is momentum. During the short collision the external forces, the friction of the wheels and the weight, give a negligible impulse compared with the enormous internal forces between the two rovers. The momentum of the cargo rover before the collision is equal to that of the two locked rovers immediately after:

$$ m_A\, v_A = (m_A + m_B)\, v' \qquad\Rightarrow\qquad v_A = \frac{m_A + m_B}{m_A}\, v' . $$

With the masses of the report, the velocity of the cargo rover before the collision turns out to be about {{vp|1}} m/s, that is about {{vpk|0}} km/h. The rover was going well over the limit.

## How much was lost {#perso}

The correct calculation makes it possible to measure the energy transformed in the collision. Before the collision, the cargo rover had a kinetic energy of about {{kp|0}} kJ. Immediately after, the two locked rovers had about {{kd|0}} kJ. More than a third of the initial kinetic energy went into the deformation of the two vehicles: it is the energy that crushed the nose of the cargo rover and the back of the rover at rest. The fraction lost is precisely the ratio between the mass of the rover at rest and the total mass, as in every perfectly inelastic collision with a body at rest.

The technician’s hypothesis, the conservation of kinetic energy, would have meant an elastic collision: the two rovers would have bounced without being deformed and without staying joined. The wreck itself, with the two rovers wedged together, contradicted that hypothesis.

## How to recognise the mistake {#riconoscere}

The mistake is recognised with a question to be asked at the beginning of every collision problem: after the collision, have the bodies been deformed or have they stayed joined? If so, kinetic energy is not conserved, and the only law to be relied on is the conservation of momentum. Kinetic energy is useful before and after the collision, in the phases in which forces of known work act, such as the friction of the skid; during the collision the law is momentum.

The correct reconstruction, then, uses the two laws in two different phases: the work–energy theorem for the skid after the collision, the conservation of momentum for the collision itself. It is the method that road accident investigators use on Earth too, completed by measurements of the deformation of the vehicles.

## Why the mistake persists {#resiste}

The technician’s mistake is frequent even among those who know physics well, and Teodora Lungu, who reviewed the report, identifies three reasons for it. The first is force of habit: in problems on falling, on inclined planes and on springs, the conservation of mechanical energy is the main tool, and it comes naturally to use it in collisions too. The second is a misunderstanding about the word conservation: we hear it said that energy is always conserved, and it is true, but the energy that is always conserved is the total energy, while kinetic energy, which alone enters the calculation of velocities, changes every time something is deformed. The third is the lack of a check: the technician could have calculated the momentum of the two rovers with the velocity he had found, and noticed that the one after the collision was larger than the one before, an impossible result for an isolated system.

The check is simple and holds for every reconstruction: with the velocities found, the momentum must be the same before and after the collision, and the kinetic energy after the collision must not exceed that before. The technician’s result failed the first check; the correct one passes both.

## Exercises {#esercizi}

::: esercizio A shorter skid [base]
If the skid had been 3 m long instead of 6, what velocity would the cargo rover have had before the collision?
>>> soluzione
The velocity after the collision is proportional to the square root of the skid: $v' \approx {{vd|2}}/\sqrt 2 \approx 5.93$ m/s. Before the collision, $v_A = 1.75 \times 5.93 \approx 10.4$ m/s, about 37 km/h, within the limit.
:::

::: esercizio The heavier rover [medio]
If the rover at rest had had a mass of 4000 kg, with the same skid of 6 m, what velocity would the cargo rover have had? What fraction of the kinetic energy would have been lost in the collision?
>>> soluzione
$v_A = 6000/2000 \times {{vd|2}} \approx 25.2$ m/s. The fraction lost is $4000/6000$, two thirds.
:::
