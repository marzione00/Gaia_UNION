---
id: m01
titolo: The loop that lights up
sottotitolo: Field chapter in the workshop of the colony, where a magnet pushed into a coil lights a small light-emitting diode and puts it out as soon as it stops, to understand what the magnetic flux is, why only its variation induces an electromotive force, in which direction the induced current flows and how the same principle gives rise to the alternator, which produces almost all the electrical energy in the world
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: Faraday's law; Lenz's law; motional electromotive force
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Before you start” and “Faraday’s law and Lenz’s law”
---
## The diode that flashes {#diodo}

In the workshop of {{colonia}}, a module buried under the regolith and lit by white lamps, Duccio Vannini has prepared for Matilde Rovelli an experiment he remembers from his school years. A coil of a few hundred turns of copper wire, wound on a cardboard tube, is connected to a small light-emitting diode, with no batteries and no power supplies. Duccio takes a cylindrical magnet and pushes it quickly into the tube: the diode flashes. With the magnet at rest inside the coil the diode stays dark, however strong the magnet may be. Duccio pulls the magnet out, and the diode flashes again. Matilde tries moving the magnet slowly: the flash is barely visible. She moves it fast: the flash is bright. Movement counts, Matilde concludes, and so does speed.

## The magnetic flux {#flusso}

To give shape to the observation, Duccio defines the **magnetic flux** through a loop. For a flat surface of area $A$ in a uniform field $\vec B$, the flux is

$$\Phi_B = BA\cos\theta,$$

with $\theta$ the angle between the field and the perpendicular to the surface. Like the flux of the electric field, it counts how many field lines cross the surface: it is greatest when the loop is perpendicular to the field, zero when it is parallel. For a curved surface or a non-uniform field one adds up over the pieces of the surface. Magnetic flux is measured in **webers**, and one weber is one tesla times one square metre. When the magnet enters the coil, the field inside the turns grows, and with it the flux; when the magnet is at rest, the flux stays constant; when it leaves, it drops.

## Faraday’s law {#faraday}

In 1831 Michael Faraday, in London, discovered that a current appears in a circuit when the magnetic flux through it changes, and only then. The law that bears his name says how large the electromotive force induced in a coil of $N$ turns is:

$$\mathcal E = -N\,\frac{d\Phi_B}{dt}.$$

The electromotive force is proportional to the rate at which the flux changes, whatever the value of the flux itself. Matilde recognises her observations: the magnet at rest, however strong, leaves the diode dark; the fast magnet induces more than the slow one. Duccio adds an order of magnitude. If the flux through each of the 300 turns goes from zero to one ten-thousandth of a weber in a tenth of a second, the average electromotive force is $300\times10^{-4}/0.1$, that is 0.3 volts, and with a movement ten times faster 3 volts, enough to light the diode.

## Three ways of changing the flux {#modi}

The flux $BA\cos\theta$ can change in three ways, and Duccio shows them one after the other. The first is to change the field, as with the approaching magnet, or by switching a current on and off in a second coil nearby: even with no movement, the coil feels the field growing and falling. The second is to change the area: Duccio slides a small copper bar along two rails connected to each other, between the poles of a large magnet, and the circuit formed by the rails and the bar widens or narrows. The third is to change the orientation: a loop that rotates in a uniform field sees a flux that swings between a positive value and a negative one. In every case the law is the same, and only the variation of the flux counts.

::: figura libro-faraday
{"w":760,"h":270,"items":[{"t":"poly","pts":[[142,150],[141.9,156.3],[141.5,162.5],[140.9,168.5],[140.1,174.4],[139.1,180],[137.8,185.3],[136.3,190.1],[134.7,194.6],[132.9,198.5],[131,202],[128.9,204.8],[126.8,207.1],[124.6,208.7],[122.3,209.7],[120,210],[117.7,209.7],[115.4,208.7],[113.2,207.1],[111.1,204.8],[109,202],[107.1,198.5],[105.3,194.6],[103.7,190.1],[102.2,185.3],[100.9,180],[99.9,174.4],[99.1,168.5],[98.5,162.5],[98.1,156.3],[98,150],[98.1,143.7],[98.5,137.5],[99.1,131.5],[99.9,125.6],[100.9,120],[102.2,114.7],[103.7,109.9],[105.3,105.4],[107.1,101.5],[109,98],[111.1,95.2],[113.2,92.9],[115.4,91.3],[117.7,90.3],[120,90],[122.3,90.3],[124.6,91.3],[126.8,92.9],[128.9,95.2],[131,98],[132.9,101.5],[134.7,105.4],[136.3,109.9],[137.8,114.7],[139.1,120],[140.1,125.6],[140.9,131.5],[141.5,137.5],[141.9,143.7],[142,150]],"c":"force2","w":2.2},{"t":"rect","p":[175,135,50,30],"c":"force4","r":3},{"t":"rect","p":[225,135,30,30],"c":"force2","r":3},{"t":"text","p":[200,154],"s":"N","c":"ax","size":11},{"t":"text","p":[240,154],"s":"S","c":"ax","size":11},{"t":"arrow","p":[240,105,190,105],"c":"force","w":2,"head":8},{"t":"text","p":[215,95],"s":"v","c":"force","size":11},{"t":"arrow","p":[175,130,125,130],"c":"muted","w":1.2,"head":6},{"t":"arrow","p":[175,150,125,150],"c":"muted","w":1.2,"head":6},{"t":"arrow","p":[175,170,125,170],"c":"muted","w":1.2,"head":6},{"t":"text","p":[130,250],"s":"growing field","c":"ax","size":11},{"t":"line","p":[300,90,500,90],"c":"ax","w":2},{"t":"line","p":[300,210,500,210],"c":"ax","w":2},{"t":"line","p":[300,90,300,210],"c":"ax","w":2},{"t":"line","p":[440,82,440,218],"c":"force4","w":4},{"t":"arrow","p":[446,150,496,150],"c":"force","w":2,"head":8},{"t":"text","p":[470,140],"s":"v","c":"force","size":11},{"t":"line","p":[316,106,324,114],"c":"muted","w":1.2},{"t":"line","p":[316,114,324,106],"c":"muted","w":1.2},{"t":"line","p":[316,136,324,144],"c":"muted","w":1.2},{"t":"line","p":[316,144,324,136],"c":"muted","w":1.2},{"t":"line","p":[316,166,324,174],"c":"muted","w":1.2},{"t":"line","p":[316,174,324,166],"c":"muted","w":1.2},{"t":"line","p":[316,196,324,204],"c":"muted","w":1.2},{"t":"line","p":[316,204,324,196],"c":"muted","w":1.2},{"t":"line","p":[346,106,354,114],"c":"muted","w":1.2},{"t":"line","p":[346,114,354,106],"c":"muted","w":1.2},{"t":"line","p":[346,136,354,144],"c":"muted","w":1.2},{"t":"line","p":[346,144,354,136],"c":"muted","w":1.2},{"t":"line","p":[346,166,354,174],"c":"muted","w":1.2},{"t":"line","p":[346,174,354,166],"c":"muted","w":1.2},{"t":"line","p":[346,196,354,204],"c":"muted","w":1.2},{"t":"line","p":[346,204,354,196],"c":"muted","w":1.2},{"t":"line","p":[376,106,384,114],"c":"muted","w":1.2},{"t":"line","p":[376,114,384,106],"c":"muted","w":1.2},{"t":"line","p":[376,136,384,144],"c":"muted","w":1.2},{"t":"line","p":[376,144,384,136],"c":"muted","w":1.2},{"t":"line","p":[376,166,384,174],"c":"muted","w":1.2},{"t":"line","p":[376,174,384,166],"c":"muted","w":1.2},{"t":"line","p":[376,196,384,204],"c":"muted","w":1.2},{"t":"line","p":[376,204,384,196],"c":"muted","w":1.2},{"t":"line","p":[406,106,414,114],"c":"muted","w":1.2},{"t":"line","p":[406,114,414,106],"c":"muted","w":1.2},{"t":"line","p":[406,136,414,144],"c":"muted","w":1.2},{"t":"line","p":[406,144,414,136],"c":"muted","w":1.2},{"t":"line","p":[406,166,414,174],"c":"muted","w":1.2},{"t":"line","p":[406,174,414,166],"c":"muted","w":1.2},{"t":"line","p":[406,196,414,204],"c":"muted","w":1.2},{"t":"line","p":[406,204,414,196],"c":"muted","w":1.2},{"t":"text","p":[400,250],"s":"growing area","c":"ax","size":11},{"t":"poly","pts":[[660,150],[659.9,156.5],[659.6,162.9],[659,169.2],[658.3,175.2],[657.3,181],[656.2,186.4],[654.9,191.5],[653.4,196.1],[651.8,200.2],[650,203.7],[648.1,206.6],[646.2,209],[644.2,210.6],[642.1,211.7],[640,212],[637.9,211.7],[635.8,210.6],[633.8,209],[631.9,206.6],[630,203.7],[628.2,200.2],[626.6,196.1],[625.1,191.5],[623.8,186.4],[622.7,181],[621.7,175.2],[621,169.2],[620.4,162.9],[620.1,156.5],[620,150],[620.1,143.5],[620.4,137.1],[621,130.8],[621.7,124.8],[622.7,119],[623.8,113.6],[625.1,108.5],[626.6,103.9],[628.2,99.8],[630,96.3],[631.9,93.4],[633.8,91],[635.8,89.4],[637.9,88.3],[640,88],[642.1,88.3],[644.2,89.4],[646.2,91],[648.1,93.4],[650,96.3],[651.8,99.8],[653.4,103.9],[654.9,108.5],[656.2,113.6],[657.3,119],[658.3,124.8],[659,130.8],[659.6,137.1],[659.9,143.5],[660,150]],"c":"force2","w":2.2},{"t":"poly","pts":[[666,80]],"c":"ax","w":1.6},{"t":"poly","pts":[[611.8,79.3],[614,78],[617,76.9],[620.7,75.9],[625,75.1],[629.7,74.5],[634.8,74.1],[640,74],[645.2,74.1],[650.3,74.5],[655,75.1],[659.3,75.9],[663,76.9],[666,78],[668.2,79.3]],"c":"force","w":1.8},{"t":"arrow","p":[668.2,79.3,669.9,81.3],"c":"force","w":1.8,"head":7},{"t":"arrow","p":[570,110,710,110],"c":"muted","w":1.2,"head":6},{"t":"arrow","p":[570,150,710,150],"c":"muted","w":1.2,"head":6},{"t":"arrow","p":[570,190,710,190],"c":"muted","w":1.2,"head":6},{"t":"text","p":[640,250],"s":"rotating loop","c":"ax","size":11}]}
---
Three ways of changing the magnetic flux through a loop: increasing the field, for example by bringing a magnet closer; changing the area, by sliding a movable side; rotating the loop in the field. In every case the induced current circulates in the sense that opposes the change, according to Lenz’s law.
:::

## The sliding bar {#moto}

The bar on the rails deserves special attention. If it has length $\ell$ and moves with velocity $v$ perpendicular to a field $B$, the area of the circuit grows by $\ell v$ every second, and the electromotive force is

$$\mathcal E = B\ell v.$$

Matilde recognises the Lorentz force she studied at school: the charges in the bar move with it through the field, and the force $qvB$ pushes them along the bar, from one end to the other. The two descriptions, the growing flux and the force on the moving charges, give the same result. Duccio quotes an example from Earth: an aeroplane with a wingspan of 60 metres, flying at 250 metres per second where the vertical component of the Earth’s field is 40 microtesla, has between its wing tips an electromotive force of about 0.6 volts. On {{pianeta}}, which has no global magnetic field, a rover can race about as much as it likes without inducing anything in its bodywork.

## With nothing moving {#fermo}

Matilde wants to check that what really counts is the flux, with or without movement. In place of the magnet, Duccio slips into the cardboard tube a second, smaller coil, connected to a battery through a switch. Nothing moves. When Duccio closes the switch, the current in the small coil rises, its field grows, the flux through the large coil grows, and the diode flashes. As long as the switch stays closed and the current is constant, the diode stays dark. On opening, the field vanishes in an instant and the diode flashes again, more brightly, because the current dies faster than it builds up. Duccio adds that the kitchen of the colony exploits the same phenomenon: under the induction hob a coil carrying alternating current produces a field that changes tens of thousands of times a second, and that field induces currents in the metal base of the pan, which heats up while the glass plate stays cold.

## Lenz’s law {#lenz}

The minus sign remains. In place of the diode, Matilde connects to the coil a galvanometer with its zero at the centre. When she pushes in the north pole of the magnet the needle swings to the right; when she pulls it out, to the left; when she pushes in the south pole, to the left. The direction of the induced current, Duccio explains, follows **Lenz’s law**, formulated by the physicist Heinrich Lenz in 1834: the induced current flows so as to oppose the variation of flux that produces it. When the north pole of the magnet approaches, the flux into the coil grows, and the induced current produces an opposite field, which turns the near face of the coil into a north pole and repels the magnet. When the magnet moves away, the current reverses and the face of the coil becomes a south pole, which holds it back.

## Why exactly so {#energia}

Matilde asks why nature chose this direction. Duccio invites her to imagine the opposite. If the induced current helped the variation along, the coil would attract the approaching magnet; the magnet would speed up, the current would grow, the attraction too, and from a small push kinetic energy and heat would arise without limit. Lenz’s law is the conservation of energy seen from the side of induction. Whoever pushes the magnet feels a slight resistance and does work; that work becomes the electrical energy that lights the diode. Matilde tries with a very strong magnet and a coil closed on itself, without a diode: pushing the magnet into the coil takes a noticeable effort.

## The alternator {#alternatore}

Before closing the workshop, Duccio takes Matilde to see the colony’s standby generator, which comes into operation if the power station stops. Inside, an electromagnet turns in front of fixed coils, and the flux through each coil oscillates. For a loop of area $A$ rotating with angular velocity $\omega$ in a uniform field, the flux is $BA\cos\omega t$, and the electromotive force

$$\mathcal E = NBA\omega\sin\omega t$$

oscillates with amplitude $NBA\omega$. This is the principle of the **alternator**, which with turbines driven by steam, water or wind produces almost all the electrical energy on Earth. The colony’s generator turns fifty times a second and gives an alternating voltage at 50 hertz, the frequency of the village grid. The faster it turns, the higher the voltage; the more energy is drawn from it, the harder the engine that turns it has to push, like the hand that pushes the magnet.

## Summary {#riassunto}

The magnetic flux $\Phi_B = BA\cos\theta$, in webers, counts the field lines that cross a surface. By Faraday’s law a variation of the flux induces in a coil of $N$ turns the electromotive force $-N\,d\Phi_B/dt$, proportional to the rate of the variation; a constant flux, however large, leaves the electromotive force at zero. The flux changes if the field, the area or the orientation changes; a bar moving in a field gives $B\ell v$, as the Lorentz force predicts. By Lenz’s law the induced current opposes the variation that produces it, as the conservation of energy requires. A rotating loop gives a sinusoidal electromotive force of amplitude $NBA\omega$: it is the alternator.

## Check questions {#controllo}

::: esercizio The tilted flux [base]
A loop of 0.050 m² stands in a field of 0.20 T, with its perpendicular tilted by 60° to the field. How large is the flux?
>>> soluzione
$\Phi_B = 0.20\times0.050\times\cos60° = 5.0\times10^{-3}$ Wb.
:::

::: esercizio The bar on the rails [medio]
A bar 0.15 m long slides at 2.0 m/s along rails, perpendicular to a field of 0.40 T. What electromotive force appears? With a total resistance of 0.30 Ω, what current flows and what force brakes the bar?
>>> soluzione
$\mathcal E = B\ell v = 0.40\times0.15\times2.0 = 0.12$ V; $I = 0.12/0.30 = 0.40$ A; the braking force is $I\ell B = 0.40\times0.15\times0.40 = 0.024$ N.
:::

::: esercizio The alternator [avanzato]
A coil of 200 turns, each of 0.010 m², rotates at 50 revolutions per second in a field of 0.30 T. What is the amplitude of the electromotive force, and what is its effective value?
>>> soluzione
$\omega = 2\pi\times50 \approx 314$ rad/s, and the amplitude is $NBA\omega = 200\times0.30\times0.010\times314 \approx 188$ V; the effective value is the amplitude divided by $\sqrt2$, about 133 V.
:::
