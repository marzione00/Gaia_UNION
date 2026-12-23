---
id: m03
titolo: The molecules nobody sees
sottotitolo: Field chapter at the outpost near the geysers, where a diaphragm gauge becomes the way into kinetic theory, on pressure as the effect of impacts, on the root mean square velocity, on the equipartition of energy, on the distribution of Maxwell and Boltzmann, on the mean free path, on diffusion and on the escape of light gases into space
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: kinetic theory of pressure; equipartition of energy; root-mean-square speed; Maxwell-Boltzmann distribution; mean free path; diffusion; ideal gas equation
fonti: Book of the galaxy, chapter “Ideal gases”, paragraph “Kinetic theory of gases”; J. C. Maxwell, “Illustrations of the dynamical theory of gases”, Philosophical Magazine 19 (1860); R. C. Miller and P. Kusch, “Velocity distributions in potassium and thallium atomic beams”, Physical Review 99 (1955)
c-ek: 1.5*1.381e-23*T*1e21
c-vco: sqrt(3*8.314*T/0.044)
c-vn: sqrt(3*8.314*293/0.028)
c-vp: sqrt(2*8.314*T/0.044)
c-vm: sqrt(8*8.314*T/(pi*0.044))
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-lam: 1.381e-23*T/(sqrt(2)*pi*(0.4e-9)^2*pPa)*1e6
c-lm: 1.381e-23*293/(sqrt(2)*pi*(0.37e-9)^2*100000)*1e9
c-nu: vm/(lam*1e-6)/1e8
c-D: lam*1e-6*vm/3*1e4
c-tD: 1/(2*D*1e-4)/60
c-vh: sqrt(3*8.314*T/0.001)/1000
c-vhe: sqrt(3*8.314*T/0.004)/1000
c-rh: vesc/vh
c-rhe: vesc/vhe
c-rco: vesc/(vco/1000)
---
## A diaphragm that trembles {#membrana}

The Excubitorium Marca is an isolated module on the pack ice, a few kilometres from the area of the geysers, where the colony keeps a small measuring station. Defne Kaya takes Oluwaseun Adeyemi there for a routine check: making sure that the gauge of the airlock reads the right pressure. The gauge is a small metal box with a thin diaphragm, which flexes under the push of the gas and moves a pointer.

Oluwaseun asks what really pushes the diaphragm. The gas has no surface and no shape of its own, and yet it presses. The answer that physics found in the nineteenth century is that the gas is made of an enormous number of molecules in disordered motion, and that pressure is the average effect of their impacts against the walls. Each impact is a tiny push; billions of billions of impacts per second, on every square centimetre, add up to a force that can be measured.

This chapter builds the model that lies behind that idea, the kinetic theory of gases, and uses it to understand a few things about the planet’s air: how fast its molecules run, how far they go between one collision and the next, how quickly one gas mixes with another and why the planet has kept its carbon dioxide.

## The model of the little balls {#modello}

Kinetic theory treats a rarefied gas as a collection of little balls. The molecules are very small compared with the average distance between them, they move in a straight line between one collision and the next, without attracting one another, and they collide elastically, with one another and with the walls. The number of molecules is so large that averages can be taken over them.

From these hypotheses there follows, with an argument that the module containing the proof develops in full, the fundamental relation between the pressure and the motion of the molecules:

$$p = \frac{1}{3}\,\frac{N}{V}\,m\,\langle v^2 \rangle,$$

where $N/V$ is the number of molecules per unit volume, $m$ the mass of a molecule and $\langle v^2 \rangle$ the mean of the squares of the velocities. The pressure grows with the density of the molecules, with their mass and with the square of their velocity: molecules that are more numerous, heavier or faster strike more often and harder.

## The temperature of the molecules {#temperatura}

By comparing the kinetic relation with the ideal gas equation, $pV = Nk_BT$, we obtain a remarkable result:

$$\left\langle \tfrac{1}{2}mv^2 \right\rangle = \tfrac{3}{2}\,k_B T.$$

The average translational kinetic energy of a molecule is proportional to the absolute temperature, and the constant of proportionality is the same for all gases. [Temperature](unit:physics-18#s-6-6), which the thermometer measures from outside, is from the microscopic point of view a measure of the energy of the disordered motion of the molecules. In the planet’s air, at {{T|0}} K, every molecule has on average a kinetic energy of about {{ek|2}} × 10⁻²¹ joules.

From the same relation we obtain the root mean square velocity, the square root of the mean of the squares of the velocities:

$$v_{\text{qm}} = \sqrt{\frac{3k_BT}{m}} = \sqrt{\frac{3RT}{M}},$$

where $M$ is the molar mass. The molecules of carbon dioxide in the air outside have a root mean square velocity of about {{vco|0}} metres per second. In the modules, at 293 K, the molecules of nitrogen run at about {{vn|0}} metres per second. The speed of sound in the air outside, about {{cs|0}} metres per second, is of the same order: sound travels carried by the collisions between molecules, and its speed stays a little below the average velocity of the molecules themselves.

## Equipartition {#equipartizione}

A molecule can store energy in different ways. It can translate along three directions, and it can rotate; if it is made of several atoms, the atoms can vibrate with respect to one another. The equipartition theorem states that, in a gas in equilibrium at temperature $T$, every mode that contributes to the energy with a quadratic term, such as $\tfrac{1}{2}mv_x^2$ or $\tfrac{1}{2}I\omega^2$, receives on average an energy $\tfrac{1}{2}k_BT$.

A gas of single atoms, such as helium, has three modes of translation, and the internal energy of a mole is $\tfrac{3}{2}RT$; its molar specific heat at constant volume is $\tfrac{3}{2}R$. A diatomic molecule, such as nitrogen, has two modes of rotation as well, and the specific heat rises to $\tfrac{5}{2}R$. Carbon dioxide too, a linear molecule, has three modes of translation and two of rotation, but its measured specific heat is higher than $\tfrac{5}{2}R$: at room temperature it is about $3.5\,R$. The difference comes from the bending vibrations of the molecule, which at these temperatures begin to receive energy.

Here the classical model shows its first limit. According to equipartition, every vibration ought always to contribute an energy $k_BT$, at any temperature; in reality vibrations are activated gradually as the temperature rises. In the cold of the planet the specific heat of carbon dioxide drops towards $3\,R$. The explanation requires quantum mechanics, which the module on the limits of the model takes up again.

## The distribution of velocities {#maxwell}

The molecules of a gas have velocities very different from one another: some are almost at rest, others very fast. In 1860 James Clerk Maxwell derived the distribution of velocities in a gas in equilibrium, and Ludwig Boltzmann generalised it in the following years. The [Maxwell–Boltzmann distribution](unit:physics-18#s-6-6) is a curve that starts from zero, rises to a maximum and falls with a long tail towards high velocities.

Three velocities characterise the curve. The most probable one, where the curve has its maximum, is $\sqrt{2RT/M}$, about {{vp|0}} metres per second for carbon dioxide at {{T|0}} K. The mean velocity is $\sqrt{8RT/(\pi M)}$, about {{vm|0}} metres per second. The root mean square velocity, the highest of the three, is about {{vco|0}} metres per second. As the temperature grows the curve widens and shifts to the right; for lighter molecules, at the same temperature, it shifts still more.

The distribution was verified directly in the twentieth century with beams of atoms that come out of an oven through a small hole and pass through a velocity selector, made of rotating discs with staggered slits. In 1955 Robert Miller and Polykarp Kusch, at Columbia University, measured with a selector of this type the velocities of atoms of potassium and of thallium, finding excellent agreement with Maxwell’s prediction.

## The mean free path {#cammino}

A molecule does not go far before colliding with another one. The average distance between two successive collisions is called the mean free path, and for molecules of diameter $d$ it is

$$\lambda = \frac{k_BT}{\sqrt{2}\,\pi d^2\,p}.$$

The mean free path grows with the temperature and decreases with the pressure and with the size of the molecules. In the air of the modules, at 100 kPa and 293 K, with a diameter of about 0.37 nanometres, it is about {{lm|0}} nanometres. In the air outside, with a diameter of about 0.4 nanometres for carbon dioxide, it is about {{lam|1}} micrometres, almost twenty times longer, because the pressure is almost thirty times lower. Dividing the mean velocity by the mean free path we obtain the number of collisions that every molecule undergoes per second: outside, about {{nu|1}} × 10⁸.

Even so, the mean free path is enormously smaller than any object that the settlers handle. The planet’s air, however thin, behaves like a continuous fluid around a balloon, an aerial or a suit. It becomes rarefied in the full sense only very high up, where the mean free path reaches kilometres.

## Diffusion {#diffusione}

If Defne opens a cylinder of a tracer gas in one corner of the module, the gas does not reach the opposite corner at once. Every molecule goes forward in zigzags, changing direction at every collision, and moves away from its starting point much more slowly than its velocity would suggest. The phenomenon is called diffusion.

A molecule that takes $N$ random steps of length $\lambda$ moves away on average by a distance proportional to $\sqrt{N}\,\lambda$, much smaller than $N\lambda$. The result is expressed with the diffusion coefficient $D$, which for a gas is about $\tfrac{1}{3}\lambda\bar{v}$: the time needed to diffuse over a distance $x$ is of the order of $x^2/(2D)$. In the air outside, with the values found above, $D$ is about {{D|1}} × 10⁻⁴ square metres per second, and a gas takes about {{tD|0}} minutes to diffuse over a metre.

In the modules, with a mean free path almost twenty times shorter, diffusion is much slower: for a metre hours are needed. It is the reason why in closed rooms the carbon dioxide breathed out stagnates around people who are asleep, if the air is not moved, and why Defne never switches off the fans in the sleeping berths. Diffusion by itself mixes the air over distances of centimetres; for metres currents are needed.

## The escape into space {#fuga}

The long tail of the Maxwell–Boltzmann distribution has a consequence for the whole atmosphere. In the upper atmosphere, where collisions are rare, a molecule moving upwards with a velocity higher than the escape velocity, {{vesc|2}} km/s on the planet, can leave the planet for ever. The phenomenon is called Jeans escape, after the English physicist James Jeans, who studied it at the beginning of the twentieth century.

For hydrogen atoms at {{T|0}} K the root mean square velocity is about {{vh|2}} km/s, and the escape velocity is just {{rh|1}} times greater; for helium, {{vhe|2}} km/s, with a ratio of about {{rhe|1}}. For carbon dioxide the ratio is about {{rco|0}}. An empirical rule used in textbooks of planetary science says that a gas stays bound to a planet for billions of years if the escape velocity is more than about six times its root mean square velocity, at the temperature of the upper atmosphere, which is usually hotter than the ground. By this rule hydrogen escapes, helium is at the limit, and carbon dioxide stays. Over time the planet has lost its light gases and has kept the heavy one that today presses on the settlers’ suits.

## Summary {#riassunto}

Kinetic theory treats the gas as a collection of molecules in disordered motion, and explains pressure with the impacts against the walls: $p = \tfrac{1}{3}(N/V)m\langle v^2 \rangle$. The average translational kinetic energy of a molecule is $\tfrac{3}{2}k_BT$, and the root mean square velocity is $\sqrt{3RT/M}$. Equipartition assigns $\tfrac{1}{2}k_BT$ to every quadratic mode, and explains the specific heats of simple gases; the vibrations that are activated gradually show the limits of the classical model. The velocities follow the Maxwell–Boltzmann distribution. The mean free path grows as the pressure falls, and diffusion mixes a gas slowly, with distances that grow like the square root of the time. The fastest molecules in the tail of the distribution can escape from the upper atmosphere, and small planets are the first to lose their light gases.

## Check questions {#controllo}

::: esercizio Two gases at the same temperature [base]
In the modules, at 293 K, do nitrogen and oxygen have the same average kinetic energy per molecule? And the same root mean square velocity?
>>> soluzione
The same average kinetic energy, $\tfrac{3}{2}k_BT$. The root mean square velocity is higher for nitrogen, which is lighter: the ratio is $\sqrt{32/28} \approx 1.07$.
:::

::: esercizio Doubling the temperature [base]
By how much does the root mean square velocity of a gas grow if its absolute temperature doubles?
>>> soluzione
It grows like the square root of the temperature: by a factor $\sqrt{2} \approx 1.41$.
:::

::: esercizio The mean free path at altitude [medio]
On rising by one scale height, the pressure of the air is reduced by a factor $e$. If the temperature stays the same, how does the mean free path change?
>>> soluzione
It grows by a factor $e \approx 2.7$, because it is inversely proportional to the pressure.
:::

::: esercizio Diffusion over ten metres [avanzato]
If a gas takes a certain time $t$ to diffuse over one metre, how long does it take to diffuse over ten metres?
>>> soluzione
The time grows with the square of the distance: a hundred times longer, $100\,t$. This is why diffusion is effective only over small distances.
:::
