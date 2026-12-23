---
id: m07
titolo: Pressure from impacts
sottotitolo: Proof of the relation between the pressure of a gas and the motion of its molecules, derived with a cubic box and an account of momentum, and applied to the gas that accumulates beneath the seasonal ice and carves the branching channels of the Aranei Fenter
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:ragni
concetti: kinetic theory of pressure; root-mean-square speed; ideal gas equation; Maxwell-Boltzmann distribution
fonti: Book of the galaxy, chapter “Ideal gases”, paragraph “Kinetic theory of gases”; H. H. Kieffer, P. R. Christensen and T. N. Titus, “CO2 jets formed by sublimation beneath translucent slab ice in Mars’ seasonal south polar ice cap”, Nature 442 (2006)
c-nd: pPa/(1.381e-23*T)/1e24
c-vq: sqrt(3*8.314*T/0.044)
c-vm: sqrt(8*8.314*T/(pi*0.044))
c-pk: (1/3)*pPa/(1.381e-23*T)*(0.044/6.022e23)*3*8.314*T/0.044
c-fl: 0.25*pPa/(1.381e-23*T)*sqrt(8*8.314*T/(pi*0.044))/1e25
c-ps: 1600*0.5*g/1000
c-pt: (pPa+1600*0.5*g)/1000
c-fr: (pPa+1600*0.5*g)/pPa
---
## The spiders {#ragni}

A day’s rover journey from the colony, towards the pole, the dark ground is cut by thousands of thin channels that branch out from a centre, like the legs of a spider. The settlers call them Aranei Fenter. They form in spring, when there is still a layer of carbon dioxide ice on the ground, deposited during the winter, a few tens of centimetres thick and as transparent as glass.

The weak light of the star passes through the ice and warms the dark ground beneath it. The ice sublimates from below, and the gas that forms is trapped between the ground and the slab. The pressure rises until the gas finds a crack and comes out of it in a jet, dragging dust along; as it runs towards the crack, the gas carves the branching channels in the ground. It is the mechanism that Hugh Kieffer, Philip Christensen and Timothy Titus proposed in 2006 to explain similar structures, observed every spring in the southern polar cap of Mars.

Mateo Iturriaga takes the opportunity to put a question to Oluwaseun Adeyemi: where does the pressure come from that lifts the gas and pushes it out? The answer requires us to prove the fundamental relation of kinetic theory.

## The hypotheses {#ipotesi}

Let us consider $N$ equal molecules, each of mass $m$, enclosed in a cubic box of side $L$ and volume $V = L^3$. We make four hypotheses.

The molecules are very small compared with the distance between them, and their own volume is negligible. They move in a straight line between one collision and the next, and exert forces on one another only during collisions. The impacts with the walls are elastic: the component of the velocity perpendicular to the wall changes sign, the others stay the same. The number of molecules is so large that averages can be taken.

## One molecule, one wall {#una}

Let us follow a molecule with velocity components $(v_x, v_y, v_z)$ and look at the right-hand wall, perpendicular to the $x$ axis. When the molecule strikes it, its component $v_x$ becomes $-v_x$, and its momentum along $x$ changes by

$$\Delta p_x = -2mv_x.$$

By Newton’s third law, the wall receives a momentum $+2mv_x$.

After the impact the molecule crosses the box, bounces off the left-hand wall and comes back. The path there and back along $x$ has length $2L$, and is covered at velocity $v_x$: the molecule strikes the right-hand wall once in every interval $\Delta t = 2L/v_x$. The components $v_y$ and $v_z$ make it bounce off the other walls too, but they do not change the time taken to go and come back along $x$.

The average force that the molecule exerts on the wall is the momentum given up per unit time:

$$F_1 = \frac{2mv_x}{2L/v_x} = \frac{mv_x^2}{L}.$$

## All the molecules {#tutte}

Summing over all the molecules, the total force on the wall is

$$F = \frac{m}{L}\sum_{i=1}^{N} v_{x,i}^2 = \frac{Nm}{L}\,\langle v_x^2 \rangle,$$

where $\langle v_x^2 \rangle$ is the mean of the squares of the $x$ components. The pressure is the force divided by the area of the wall, $L^2$:

$$p = \frac{F}{L^2} = \frac{Nm}{L^3}\,\langle v_x^2 \rangle = \frac{N}{V}\,m\,\langle v_x^2 \rangle.$$

It remains to link $\langle v_x^2 \rangle$ to the total velocity. For every molecule $v^2 = v_x^2 + v_y^2 + v_z^2$, and so the averages add up too. In a gas in equilibrium no direction is privileged, and the three averages are equal: $\langle v_x^2 \rangle = \langle v_y^2 \rangle = \langle v_z^2 \rangle = \tfrac{1}{3}\langle v^2 \rangle$. We obtain

$$p = \frac{1}{3}\,\frac{N}{V}\,m\,\langle v^2 \rangle.$$

It is the relation that we were looking for.

## The collisions between molecules {#urti}

Oluwaseun objects that molecules, on their way from one wall to the other, collide with one another all the time: in the planet’s air, as he has seen, the mean free path is one micrometre. Does the calculation then hold only for an impossible gas?

The objection is a fair one, and the answer is that collisions between molecules change who carries the momentum, leaving the total momentum unchanged. If one molecule strikes another, the $x$ component of the momentum is redistributed between the two, and the sum stays the same. On average, the flow of momentum towards the wall is the same as it would be without collisions, provided that the gas is in equilibrium. Collisions, indeed, are what keeps the distribution of velocities equal in all directions, the hypothesis used in the final step.

## Temperature {#temperatura}

Writing the relation as $pV = \tfrac{2}{3}N\,\langle \tfrac{1}{2}mv^2 \rangle$ and comparing it with the ideal gas equation, $pV = Nk_BT$, we obtain

$$\left\langle \tfrac{1}{2}mv^2 \right\rangle = \tfrac{3}{2}\,k_BT.$$

Absolute temperature measures the average translational kinetic energy of the molecules. The result holds for vessels of any shape, and the proof extends to them with a little more work.

## The check with numbers {#numeri}

Mateo suggests checking the relation with the planet’s air. At {{pBar|3}} bar and {{T|0}} K, the density of molecules is $N/V = p/(k_BT) \approx {{nd|2}} \times 10^{24}$ per cubic metre. The mass of a molecule of carbon dioxide is $0.044/N_A \approx 7.3 \times 10^{-26}$ kg, and its root mean square velocity is about {{vq|0}} m/s. The product $\tfrac{1}{3}(N/V)m\langle v^2 \rangle$ is about {{pk|0}} pascals: the pressure of the planet’s air, as it must be.

Another quantity that kinetic theory makes it possible to calculate is the number of impacts against a wall per unit of area and of time. A calculation similar to that of the box, done with the Maxwell–Boltzmann distribution, gives $\Phi = \tfrac{1}{4}(N/V)\bar{v}$, where $\bar{v}$ is the mean velocity. In the air outside, with $\bar{v} \approx {{vm|0}}$ m/s, every square metre of Oluwaseun’s suit receives about {{fl|1}} × 10²⁵ impacts per second.

## Beneath the slab {#lastra}

Let us go back to the spiders. For the gas beneath the slab to be able to lift it or split it, its pressure must exceed that of the air outside plus the weight of the slab per unit area. A slab of carbon dioxide ice half a metre thick, with a density of about 1600 kg/m³, presses on the ground with $\rho g h \approx {{ps|1}}$ kPa. The gas beneath the slab has to reach about {{pt|1}} kPa, {{fr|1}} times the pressure of the air outside.

From the point of view of kinetic theory, the pressure grows because the ice that sublimates adds molecules in a thin, closed space: the density of molecules $N/V$ increases, and with it the number of impacts against the lower face of the slab. When the slab gives way at one point, the gas comes out in a jet, and the molecules run towards the crack from the whole volume beneath, dragging along the grains of dust that cut into the ground.

## Summary {#riassunto}

In a cubic box, a molecule that bounces elastically gives the wall a momentum $2mv_x$ in every interval $2L/v_x$, and exerts an average force $mv_x^2/L$. Summing over all the molecules and using the equality of the three directions we obtain $p = \tfrac{1}{3}(N/V)m\langle v^2 \rangle$. Collisions between molecules redistribute the momentum without changing its total, and leave the result valid. The comparison with the ideal gas equation shows that the average translational kinetic energy is $\tfrac{3}{2}k_BT$. With the numbers of the planet’s air the relation gives back the pressure measured, and explains how the gas that accumulates beneath the seasonal ice comes to split it.

## Check questions {#controllo}

::: esercizio The role of the mass [base]
Two gases at the same temperature and with the same density of molecules have the same pressure, even if one has heavier molecules. How is this explained with the kinetic relation?
>>> soluzione
At the same temperature the molecules have the same average kinetic energy, $\tfrac{1}{2}m\langle v^2 \rangle$. The product $m\langle v^2 \rangle$ is therefore the same, and with it the pressure: the heavy molecules are slower to just the right extent.
:::

::: esercizio The halved box [medio]
If the side of the box is halved, with the same molecules at the same temperature, by how much does the pressure grow? Explain the result by counting the impacts.
>>> soluzione
The volume becomes an eighth, and the pressure grows by a factor of eight. Every molecule strikes the wall twice as often, because the path is halved, and the area of the wall is a quarter: the force per unit area grows by a factor of $2 \times 4 = 8$.
:::

::: esercizio Inelastic impacts [avanzato]
If the walls absorbed part of the energy of the molecules at every impact, what would happen to the pressure and to the temperature of the gas, if the walls stayed cold?
>>> soluzione
The molecules would bounce back more slowly, and the gas would gradually cool down, giving up energy to the walls; with the temperature the pressure would fall too. It is what happens when a hot gas is enclosed in a cold vessel: the impacts with the walls are the mechanism of the exchange of heat.
:::
