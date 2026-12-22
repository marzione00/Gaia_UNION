---
id: m13
titolo: Stokes' law and Millikan's drop
sottotitolo: From the drag of the air on the pendulums of clocks to the measurement of the charge of the electron, the history of a formula found again in the mist of the hot spring
tipo: scoperta
livello: approfondisci
minuti: 35
luogo: raro:sorgente
concetti: viscous drag; terminal velocity; quadratic drag; measuring forces; equilibrium condition
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraph “Drag in a medium and terminal velocity”; G. G. Stokes, On the Effect of the Internal Friction of Fluids on the Motion of Pendulums, Transactions of the Cambridge Philosophical Society 9 (1851); O. Reynolds, Philosophical Transactions of the Royal Society 174 (1883); R. A. Millikan, On the Elementary Electrical Charge and the Avogadro Constant, Physical Review 2 (1913); R. P. Feynman, Cargo Cult Science, address at the California Institute of Technology (1974); J. C. Maxwell, On the Viscosity or Internal Friction of Air and Other Gases, Philosophical Transactions of the Royal Society 156 (1866)
c-rho: pPa*0.029/(8.314*T)
c-vs: 2*(5e-6)^2*1000*g/(9*2.05e-5)*1000
c-rr: sqrt(9*2.05e-5*0.003/(2*1000*g))*1e6
c-re: pPa*0.029/(8.314*T)*0.003*2*sqrt(9*2.05e-5*0.003/(2*1000*g))/2.05e-5
---
## The mist of the spring {#nebbia}

The hot spring below the travertine terraces gushes out at almost a hundred degrees, and above the pool there hangs a mist of droplets that the wind shifts slowly. Tomás Ortega has installed there a small glass chamber with a lamp and a horizontal microscope: the droplets that enter the chamber, lit from the side, appear as bright dots that come down slowly, at a few millimetres per second. By measuring the velocity of fall, Tomás obtains the size of the droplets, and from this the way in which the mist forms and dissolves. The method uses a formula more than a century and a half old, and its history runs through the physics of the nineteenth and twentieth centuries.

## Stokes’s pendulums {#stokes}

In 1850 George Gabriel Stokes, a professor at Cambridge, presented to the Cambridge Philosophical Society a long memoir on the effect of the internal friction of fluids on the motion of pendulums. The problem was a practical one. The pendulums of precision clocks and those used for measuring gravity swung in air, and the air changed their period and damped their oscillations. To correct the measurements it was necessary to calculate the force that the air exerts on a sphere in slow motion.

Stokes solved the equations of motion of a viscous fluid around a sphere, on the hypothesis that the motion was slow enough for the inertia of the fluid to be neglected compared with its viscosity. The result, published in 1851, is the formula that bears his name:

$$ F = 6\pi\,\eta\, r\, v . $$

The force is proportional to the viscosity of the fluid, to the radius of the sphere and to its velocity. For a falling sphere, the terminal velocity is obtained by equating the drag to the weight, corrected for buoyancy:

$$ v_\ell = \frac{2\, r^2\,(\rho_s - \rho)\, g}{9\,\eta} . $$

Terminal velocity grows with the square of the radius: a droplet ten times larger falls a hundred times faster.

## The limit of the formula {#reynolds}

Stokes’s hypothesis, slow motion, has a precise meaning, clarified thirty years later by Osborne Reynolds. In 1883 Reynolds injected a thread of ink into the water flowing through a glass tube, and observed that at low velocities the thread stayed straight, while beyond a certain velocity it curled up and dispersed. The transition depended on a combination of the density and viscosity of the water, of the velocity and of the diameter of the tube, the number that today bears his name. Stokes’ formula holds when that number, calculated for the sphere, is much smaller than one. For the pendulums of clocks the hypothesis barely held; for the droplets of a mist it holds very well.

## Millikan’s drop {#millikan}

Stokes’ formula became famous thanks to an experiment that had nothing to do with pendulums. At the beginning of the twentieth century, at the University of Chicago, Robert Millikan was trying to measure the charge of the electron. Together with his student Harvey Fletcher, from 1909, he sprayed droplets of oil between two horizontal metal plates and observed them with a microscope, as Tomás observes the droplets of the spring.

The method was based on two measurements of terminal velocity. With the plates uncharged, a droplet fell at its Stokes terminal velocity, and from the velocity the radius was obtained, and so the mass. Then Millikan applied a voltage between the plates, and the electric force on the droplet, which carried a few excess charges, made it rise, again at constant velocity. From the comparison between the two velocities the charge of the droplet was obtained. The charges measured always turned out to be whole multiples of the same quantity: the elementary charge. In 1913 Millikan published a value of about $1.59 \times 10^{-19}$ coulombs, and in 1923 he received the Nobel Prize.

For such small droplets, of about one micrometre, Stokes’ formula required a correction, because the size of the droplet comes close to the average distance that a molecule of air travels between two collisions, and the air ceases to behave like a continuous fluid. Millikan introduced it and measured it.

## A value that was too low {#valore}

Millikan’s value was slightly low: the modern value of the elementary charge is about $1.602 \times 10^{-19}$ coulombs. The error came above all from the value of the viscosity of air that Millikan had used in Stokes’ formula, a little too small. In 1974, in an address to the graduates of the California Institute of Technology, Richard Feynman told what happened afterwards. Later measurements of the elementary charge rose slowly, one after the other, instead of jumping at once to the right value, as if every experimenter, on finding a value much higher than Millikan’s, looked for an error in their own work, and stopped looking when the result came close to the one expected. Feynman used the episode for a piece of advice to future researchers: the main rule is not to deceive oneself, and the easiest person to deceive is precisely the one making the measurement.

## A prediction of Maxwell’s {#maxwell}

For Stokes’ formula to work on the planet as on Earth, the viscosity of the air must be almost the same, in spite of a pressure almost fifty times greater. The reason was found by James Clerk Maxwell. In 1860, in his first work on the kinetic theory of gases, Maxwell derived that the viscosity of a gas ought to be independent of its density. In a denser gas the molecules that carry momentum from one layer to another are more numerous, but each of them travels a shorter distance between two collisions, and the two effects compensate exactly.

The prediction seemed so strange that Maxwell himself wanted to check it. In 1866, in the attic of his London house, with the help of his wife Katherine, he measured the damping of discs oscillating in a vessel full of air at different pressures, and found that the damping changed very little with the pressure. The law holds as long as the gas stays far from condensation; at the pressures of the planet’s atmosphere the viscosity grows by a few per cent compared with the Earth’s air, a small correction for Tomás’s measurements.

## The mist, again {#ritorno}

The droplets of the spring fall in the planet’s air as Millikan’s droplets fell in the air of Chicago, and Stokes’ formula holds here too, because the viscosity of the gas is almost the same. A droplet of water five micrometres in radius falls at about {{vs|2}} mm/s. Turning the formula round, Tomás obtains the radius from the velocity: a droplet that comes down at three millimetres per second has a radius of about {{rr|1}} micrometres. The Reynolds number, about {{re|3}}, confirms that the regime is viscous, even in the planet’s dense air.

From the distribution of the radii measured in an hour, Tomás has seen that the mist, in the morning, is made of small droplets that grow as the air cools above the pool, and that it dissolves when the largest droplets, falling faster, return to the water. It is the same method that a century ago measured the charge of the electron, applied to a much more modest question.

## Exercises {#esercizi}

::: esercizio The square of the radius [base]
A droplet of 10 micrometres in radius falls in Tomás’s chamber. At what velocity, compared with that of 5 micrometres?
>>> soluzione
The Stokes velocity is proportional to the square of the radius: with twice the radius it becomes four times greater, about $4 \times {{vs|2}}$ mm/s.
:::

::: esercizio How far Stokes holds [avanzato]
Estimate the maximum radius of a droplet of water for which Stokes’ formula still holds in the planet’s air, by requiring a Reynolds number equal to 0.5.
>>> soluzione
With $v = 2 r^2 \rho_w g/(9\eta)$ and $Re = 2 r \rho v/\eta$, we obtain $Re = 4 r^3 \rho\, \rho_w g/(9 \eta^2)$. With the data of the planet, $Re = 0.5$ gives $r^3 \approx 0.5 \times 9 \times (2.05 \times 10^{-5})^2/(4 \times {{rho|1}} \times 1000 \times {{g|2}})$, that is $r$ of about 11 micrometres. Beyond that radius the formula underestimates the drag.
:::
