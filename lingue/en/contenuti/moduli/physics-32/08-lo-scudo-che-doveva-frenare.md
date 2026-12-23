---
id: m08
titolo: The shield that was meant to brake
sottotitolo: Error discussed in front of the Lone wreck, where a large superconducting magnet recovered from the hold gives rise to the plan for a shield for the cabin of the shuttles, to understand why a magnetic field can deflect the particles of stellar storms without ever braking them, which particles a magnetic shield lets through and where the initial error would lead to a wrong design
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: Lorentz force; magnetic rigidity; Larmor radius; auroras and cosmic rays
fonti: Book of the galaxy, chapter “Charged particles in magnetic fields”, paragraphs “The magnetic field and the Lorentz force”, “Spirals and magnetic rigidity” and “Cosmic rays and geomagnetic cut-off”
---
## The magnet in the hold {#stiva}

The Lone wreck is a cargo ship that came down badly on the plain, many years before the founding of {{colonia}}, and that the settlers have been taking apart piece by piece ever since. In the hold Crispino Lodigiani, a technician of the hangar, has found a cylindrical superconducting coil, three metres wide, with its cooling plant still sealed. According to the on-board documents, it produced a field of 0.8 teslas. Crispino at once thought of the shuttles, which during the storms of the star expose the crew to energetic protons, and he has written a proposal to the council of the base: to use the coil, together with others like it, to wrap the cabin in a shell of magnetic field. Ascanio Ferrucci, who has to give a technical opinion, takes the proposal to the wreck and discusses it with Crispino and with Leandro Bassetti, beside the coil.

## The error {#errore}

In the proposal Crispino writes that the magnetic field “brakes the particles and absorbs their energy”, that a more intense field produces “stronger braking” and that the coil would protect the crew from all the radiation of the storm. He adds that the field would attract the particles towards the windings, away from the cabin, as a magnet attracts iron filings. Ascanio grants him the right idea, because a magnetic shield for spacecraft is a project that has been studied for decades, and points out to him the three wrong statements.

## Why it is wrong {#perche}

The magnetic force on a charge, $q\,\vec v\times\vec B$, is perpendicular to the velocity at every instant, and its power is zero. The field, therefore, changes the direction of a particle and leaves the magnitude of the velocity unchanged; braking it is impossible for the field. A proton that crosses the region of the field comes out with the same energy with which it went in, whatever the intensity of the field. A more intense field curves the trajectory more, and the braking stays zero. The energy absorbed, besides, would have to end up somewhere: in a static magnetic field there is no mechanism to collect it.

The image of the magnet is wrong too. Iron filings are attracted because iron becomes magnetised and the non-uniform field pulls its small magnets towards the regions of intense field. A free moving charge undergoes a sideways force, perpendicular to the field and to the velocity, and turns around the lines. Leandro remembers the spot of the oscilloscope, which shifted sideways and never towards the magnet.

## What the shield really does {#scudo}

The magnetic shield works by deflecting particles, and the deflection depends on the rigidity. Ascanio does the sum with Crispino. A proton of 50 megaelectronvolts, typical of the storms of the star, has a rigidity of about 0.31 gigavolts, and in the field of 0.8 teslas it travels round a circle of radius

$$r = \frac{R}{cB} \approx \frac{3.1\times10^{8}}{3.0\times10^{8}\times0.8}\ \text{m} \approx 1.3\ \text{m}.$$

If the shell of field between the outside and the cabin is at least a couple of metres thick, the proton is turned back before it reaches the cabin, and leaves the shield with the same energy, in another direction. A proton of one gigaelectronvolt, with a rigidity of 1.7 gigavolts, instead has a radius of more than seven metres, and crosses the shield with little deflection. The cosmic rays of the Galaxy, with rigidities of many gigavolts, pass almost undisturbed. The shield therefore protects against the less energetic part of the storm, which is also the most abundant, and lets the rest through.

## The particles that the field ignores {#neutri}

There is a third correction. A stellar storm also brings X-rays and gamma rays, and when protons strike the structure of the shuttle they produce neutrons. Photons and neutrons have no electric charge: the Lorentz force on them is zero, and no magnetic field deflects them. To stop them materials are needed, such as water and hydrogen-rich plastics for neutrons and heavy metals for the most energetic photons. Crispino observes that the magnetic shield, by deflecting the protons before they touch the hull, also reduces the secondary neutrons, and Ascanio agrees: it is one of the reasons why the idea is still being studied.

## A magnet that weighs {#peso}

Ascanio takes Crispino to look at the cryostat of the coil. A superconducting magnet has to be kept at a few kelvin, with a cooling plant that uses energy and weighs, and the field exerts enormous forces on the windings themselves, which have to be held by a sturdy structure. On a shuttle every kilogram counts. A wall of water some thirty centimetres thick around the cabin, which also serves as a reserve for the crew, stops without moving parts protons up to about two hundred megaelectronvolts. The planet, meanwhile, already offers its own shield: the magnetosphere deflects the slow protons of the star, and the dense air absorbs the rest before it reaches the ground.

## The corrected proposal {#corretta}

Crispino rewrites the proposal with Leandro’s help. The field deflects the protons without braking them; the shield works for particles with a rigidity low enough to curve within the thickness of the shell, about half a gigavolt with a shell of two metres at 0.8 teslas; photons and neutrons pass through it; the weight of the cryostat has to be compared with that of a wall of water that gives the same protection. The council of the base will keep the coil for the laboratory, and the shuttle will have the wall of water.

## Summary {#riassunto}

A magnetic field does no work on a moving charge, and a magnetic shield deflects particles without braking them; they leave the region of the field with the energy with which they entered it. The deflection depends on the rigidity, and the field pushes back only the particles with a Larmor radius smaller than the thickness of the shield. The force on a free charge is perpendicular to the field and to the velocity, and charges turn around the lines instead of being attracted towards the magnet. Photons and neutrons, which have no charge, pass through any magnetic field.

## Check questions {#controllo}

::: esercizio The energy at the exit [base]
A proton of 50 MeV enters the shield and leaves it deflected by 120°. With what energy does it leave?
>>> soluzione
With 50 MeV: the magnetic field does no work and changes only the direction of the velocity.
:::

::: esercizio The rigidity of the proton [medio]
Calculate the rigidity of a proton of 50 MeV, with a rest energy of 938 MeV, and its radius in a field of 0.8 T.
>>> soluzione
$pc = \sqrt{K^2 + 2Kmc^2} = \sqrt{2500 + 93{,}800} \approx 310$ MeV, so $R \approx 0.31$ GV, and $r = R/(cB) = 3.1\times10^{8}/(3.0\times10^{8}\times0.8) \approx 1.3$ m.
:::

::: esercizio The field for cosmic rays [avanzato]
What field would be needed for a proton of 1 GeV, with a rigidity of 1.7 GV, to have a radius of 1.0 m? What does the result suggest?
>>> soluzione
$B = R/(cr) = 1.7\times10^{9}/(3.0\times10^{8}\times1.0) \approx 5.7$ T, more than seven times the field of the coil, over the whole volume around the cabin: against cosmic rays a magnetic shield would require much larger and heavier magnets.
:::
