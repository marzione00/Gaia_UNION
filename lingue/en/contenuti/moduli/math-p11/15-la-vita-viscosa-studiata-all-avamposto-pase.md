---
id: m15
titolo: Viscous life studied at the Pase outpost
sottotitolo: A bridge between dimensional analysis and the biology of microorganisms, starting from the pockets of meltwater in which a species studied by the outpost lives; the Reynolds number of a swimmer and of a bacterium, the drag proportional to speed, the distance travelled by inertia, the scallop theorem and the ways in which microorganisms nevertheless manage to swim
tipo: ponte
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: similarity and Reynolds number; dimensionless groups and Buckingham's theorem; dimensions and homogeneity of laws; first-order kinetics and half-life
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “Gli esponenti formano un sistema lineare” and “Modelli in scala e similitudine”; E. M. Purcell, Life at Low Reynolds Number, American Journal of Physics 45 (1977) 3-11; S. S. Datta, Life at Low Reynolds Number Isn’t Such a Drag, arXiv 2410.20648 (2024)
---
## Pockets of water in the ice {#tasche}

The Pase outpost is about 2.3 kilometres from the colony {{colonia}}. Its twelve researchers study the meteorites that the wind uncovers on the blue ice and a species that lives only on this planet, *Crustiriraria cryoconica*. The name recalls the hollows that on Earth form on glaciers when dark dust, warmed by the sun, melts the ice beneath it and digs itself a small pocket full of water. Here too, in the mildest weeks, under a crust of ice there appear pockets of meltwater a few centimetres wide, and in that water, close to zero degrees, live organisms of a few micrometres. A researcher of the outpost asked the school for help in understanding how they move. Tecla Pedrazzini has turned the question into a bridge between dimensional analysis and biology.

## A swimmer and a bacterium {#reynolds}

The Reynolds number, $Re=\rho vL/\eta$, compares the effects of the inertia of the fluid with those of its viscosity. Arcangelo Iacobelli calculates it for two very different swimmers. A person about one metre long who swims at one metre per second in water at room temperature, where the ratio $\eta/\rho$ is about a millionth of a square metre per second, has a Reynolds number of about a million. A microorganism two micrometres long that swims at thirty micrometres per second in water at zero degrees, where the viscosity is almost double, has a Reynolds number of about $3\cdot10^{-5}$. The two numbers differ by more than ten orders of magnitude.

The meaning of the number becomes clear with similarity. Two swimmers of the same shape with the same Reynolds number feel the fluid in the same way. For a person, a Reynolds number like that of the microorganism would correspond to swimming in a fluid tens of billions of times as viscous as water, or, with the same fluid, to moving at imperceptible speeds. In 1976 the physicist Edward Purcell, in a lecture later published with the title “Life at Low Reynolds Number”, described this world as radically different from ours: a world in which inertia counts for almost nothing.

## A drag proportional to speed {#resistenza}

In the chapter on wind tunnels the force on a body was written as $F=\rho v^2L^2\,\Psi(Re)$, with an unknown function $\Psi$. When the Reynolds number is very small, the density of the fluid, which represents inertia, stops counting, and the force can depend only on the viscosity, on the speed and on the size. Dimensional analysis then says that the only combination with the dimensions of a force is $\eta vL$: the function $\Psi$ must be proportional to $1/Re$, and the force grows in proportion to the speed instead of to its square. For a sphere of radius $r$ the physics of fluids fixes the coefficient: $F=6\pi\eta rv$, Stokes’s law. For the microorganism of two micrometres, the force needed to push it at thirty micrometres per second is about a thousandth of a billionth of a newton.

## Stopping in less than a tenth of an angstrom {#inerzia}

Arcangelo wonders what happens when the microorganism stops pushing. A person who stops swimming still glides for a distance comparable with their own length. For the microorganism the mass is about four thousandths of a billionth of a gram, and Stokes’s drag brakes it with a force proportional to the speed: the speed decays exponentially, like a first-order concentration, with a characteristic time $\tau=m/(6\pi\eta r)$. With its numbers $\tau$ is about a tenth of a microsecond, and the distance travelled by inertia, $v\tau$, is a few thousandths of a nanometre: less than a tenth of the diameter of a hydrogen atom. The microorganism stops practically at once. For it swimming is a continuous activity, in which every instant without a push is an instant at a standstill.

## The scallop theorem {#capasanta}

Purcell drew a surprising consequence from the dominance of viscosity. When inertia is negligible, time disappears from the equations of the fluid, and the same movement carried out faster or more slowly produces the same displacement. A swimmer that opens and closes a valve, like a scallop, travels backwards, as it closes, exactly the stretch travelled forwards as it opens, whatever the speed of the two movements. A reciprocal movement, which repeats itself the same forwards and backwards, leaves the swimmer at the starting point. This is the scallop theorem, and Purcell illustrated it with drawings of imaginary swimmers.

Real microorganisms swim with non-reciprocal movements. Many bacteria rotate helix-shaped flagella, which push like a corkscrew in a dense material; many algae beat their cilia with a rigid stroke in one direction and a bent return in the other. In both cases the sequence of shapes on the way out is different from the one on the way back, and the net displacement is different from zero. Tecla observes that a purely mathematical statement about the symmetry of the equations thus becomes a constraint for the evolution of microorganisms.

## Questions for the outpost {#avamposto}

The class prepares for the researcher of Pase three questions that follow from the bridge. If *Crustiriraria cryoconica* swims, with what non-reciprocal movement does it do so, and can it be observed under the microscope by slowing down the images? If the water of the pockets cools towards zero degrees and becomes more viscous, does the swimming speed decrease in proportion, as Stokes’s law predicts for an equal force? And do the currents of water in the pockets, with Reynolds numbers much higher than that of the organism, carry it along like an inert particle? Arcangelo adds that the answers require measurements: dimensional analysis indicates where to look, and it is experiments that say what is found.

## To cross the bridge {#esercizi}

::: esercizio The Reynolds number of an alga [base]
An alga 20 micrometres long swims at 100 micrometres per second in water at zero degrees, with $\eta/\rho\approx1.8\cdot10^{-6}$ square metres per second. Work out its Reynolds number.
>>> soluzione
$Re=vL/(\eta/\rho)=10^{-4}\cdot2\cdot10^{-5}/1.8\cdot10^{-6}\approx1.1\cdot10^{-3}$. It is much larger than that of the bacterium, but still much less than one: for the alga too viscosity dominates.
:::

::: esercizio A small fish [medio]
A fish 5 centimetres long swims at 10 centimetres per second in water at room temperature. Work out the Reynolds number and explain whether inertia or viscosity counts more for it.
>>> soluzione
$Re=0.1\cdot0.05/10^{-6}=5000$. Inertia dominates: the fish can glide after a stroke of its tail, and a reciprocal movement, for example a beat forwards and backwards carried out at different speeds, can produce displacement.
:::

::: esercizio The stopping time [medio]
For a sphere of radius $r$ and density $\rho_s$ in a fluid of viscosity $\eta$, the characteristic stopping time is $\tau=m/(6\pi\eta r)$. Show that $\tau$ is proportional to $r^2$ and explain what happens to an organism ten times as large.
>>> soluzione
The mass is $\frac43\pi r^3\rho_s$, so $\tau=\frac{2\rho_sr^2}{9\eta}$, proportional to $r^2$. An organism ten times as large has a stopping time a hundred times as long and, at the same speed, glides for a distance a hundred times as great: inertia begins to count as the size grows.
:::
