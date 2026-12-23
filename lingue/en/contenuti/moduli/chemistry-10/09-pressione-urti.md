---
id: m09
titolo: Pressure from impacts
sottotitolo: The proof, with one molecule in a box and a few steps of mechanics, that the pressure of a gas is one third of the density times the average of the squares of the speeds, that temperature measures the energy of the molecules and where Graham’s law comes from
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: kinetic model and temperature; molecular speeds; effusion and Graham's law; ideal gas equation of state; Avogadro's law and molar volume
fonti: R. Clausius, Über die Art der Bewegung, welche wir Wärme nennen, Annalen der Physik 176 (1857) 353-380; J. C. Maxwell, Illustrations of the dynamical theory of gases, Philosophical Magazine 19 (1860) 19-32; D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, 10th edition, Wiley, 2014, chapter 19; Book of the galaxy, chapter “Gases and the gaseous state”, sections “The kinetic model” and “Effusion and diffusion”
c-vn2: sqrt(3*8.314*T/0.028)
---
## The shelter {#riparo}

An abandoned outpost on the coast, left when the colony built the new one for the compressors, still has a room with a blackboard. Mattias Lund takes his older students there on a rainy afternoon, and writes a sentence at the top: the pressure of a gas is the effect of the impacts of its molecules. Then he asks them to prove it with a calculation.

## A single molecule {#una}

Start with a single molecule of mass $m$ in a cubic box of side $L$. The molecule moves with a velocity of components $v_x$, $v_y$, $v_z$. When it strikes the right-hand wall, perpendicular to the $x$ axis, it bounces back elastically: the component $v_x$ changes sign, the others stay the same. The change in its momentum is $-2mv_x$, and by the principle of action and reaction the wall receives an impulse $+2mv_x$.

The molecule comes back to strike the same wall after travelling the length of the box there and back, a distance $2L$ along $x$, in a time $2L/v_x$. The average force it exerts on the wall is the impulse divided by the interval between two impacts:

$$F = \frac{2mv_x}{2L/v_x} = \frac{mv_x^2}{L} .$$

## Many molecules {#molte}

With $N$ molecules the total force is the sum of the forces of each, $F = (m/L)\sum v_x^2 = (Nm/L)\,\overline{v_x^2}$, where $\overline{v_x^2}$ is the average of the squares of the components along $x$. Dividing by the area of the wall, $L^2$, gives the pressure:

$$P = \frac{Nm\,\overline{v_x^2}}{L^3} = \frac{Nm\,\overline{v_x^2}}{V} .$$

The molecules move in all directions without preference, and the average of the squares of the three components is the same: $\overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2} = \overline{v^2}/3$. So

$$PV = \tfrac13\, N m\, \overline{v^2} .$$

The collisions between molecules, which the proof has ignored, leave the result unchanged, because in an elastic collision the total momentum is conserved, and the molecule that does not get to the wall is replaced, on average, by another that gets there in its place.

## Temperature {#temperatura}

The result can be written in terms of the average kinetic energy of a molecule, $\bar\varepsilon = \tfrac12 m\overline{v^2}$: $PV = \tfrac23 N\bar\varepsilon$. The equation of state says that $PV = nRT$, with $n = N/N_A$. Equating them,

$$\bar\varepsilon = \frac32\,\frac{R}{N_A}\,T = \frac32\, k_B T ,$$

where $k_B = R/N_A$ is the Boltzmann constant. The absolute temperature is proportional to the average kinetic energy of the molecules, whatever the gas. For one mole, the total translational kinetic energy is $\tfrac32 RT$.

## The speed {#velocita}

From $\tfrac12 m\overline{v^2} = \tfrac32 k_B T$ one obtains the root mean square speed. Multiplying mass and constant by the Avogadro number,

$$v_{\mathrm{qm}} = \sqrt{\frac{3RT}{M}} .$$

For nitrogen at the average temperature of {{pianeta}} this gives about {{vn2|0}} metres per second. The students notice that the pressure does not appear in the formula: at the same temperature, molecules run at the same speed under rarefied air or under the planet’s dense air.

## Avogadro’s law {#avogadro}

The proof also contains Avogadro’s law. Two different gases at the same temperature have the same average kinetic energy per molecule. If they are also at the same pressure and in the same volume, $PV = \tfrac23 N\bar\varepsilon$ says that they have the same number $N$ of molecules, whatever their mass. The hypothesis that Avogadro proposed in 1811 to explain the volumes of reactions becomes, with the kinetic model, a consequence of mechanics.

## Effusion {#effusione}

Graham’s law remains. Make a tiny hole of area $A$ in a wall, so small that the gas comes out molecule by molecule, without forming a current. The number of molecules that come out every second is the number of those that strike the area of the hole. A calculation similar to the previous one, which takes account of the different directions, gives a flow equal to $\tfrac14\,(N/V)\,\bar v\,A$, where $\bar v$ is the average speed. At the same temperature and concentration, the flow is therefore proportional to the average speed, which in its turn is inversely proportional to the square root of the molar mass:

$$\frac{\text{flow of A}}{\text{flow of B}} = \sqrt{\frac{M_\mathrm{B}}{M_\mathrm{A}}} .$$

Thomas Graham had found this law by measurement in 1846; the kinetic model derives it from mechanics.

## What the proof required {#ipotesi}

Finally Mattias asks the students to list the hypotheses used. The impacts with the walls are elastic; the molecules move in all directions without preference; between one collision and the next they neither attract nor repel one another, because no force has changed their speeds along the way; their volume is negligible, because the distance travelled between two impacts with the same wall was taken as equal to $2L$, as if the molecules were points. They are exactly the hypotheses of the ideal gas. When the molecules attract one another, those about to strike a wall are held back by their neighbours and hit it more gently, and the pressure is lower than calculated; when their volume is not negligible, the free space is smaller and the pressure is higher. The two van der Waals corrections arise precisely from the two hypotheses that fail.

## A numerical check {#controllo}

To convince themselves that the formula works, the students do a sum with the planet’s numbers. In the outside air, at the average temperature and at about {{pBar|1}} bars, the density is about 18.7 kilograms per cubic metre. The formula $P = \tfrac13 \rho\, \overline{v^2}$, with the root mean square speed of nitrogen, gives $\tfrac13 \times 18.7 \times ({{vn2|0}})^2$, that is, about 1.6 million pascals: the pressure measured by the station, recovered from the motion of the molecules.

## From the proof to the measurement {#misura}

A theoretical proof becomes convincing when somebody measures its consequences. In 1920 Otto Stern passed a beam of silver atoms evaporated from a hot wire through a rotating apparatus, and from the deflection of the beam obtained their speed, in agreement with the predictions of the kinetic model. In 1955 Robert Miller and Polykarp Kusch, with a velocity selector made of rotating slotted discs, measured the distribution of the speeds of potassium and thallium atoms, and found it in excellent agreement with Maxwell’s distribution. The speeds that the proof derives from the pressure and the density are therefore real speeds, measured on atoms one by one. The students of {{colonia}} can verify a simpler consequence: a helium balloon goes down much sooner than one filled with air, because helium atoms, being faster, pass more often through the pores of the rubber.

## Questions {#esercizi}

::: esercizio The speed of hydrogen [avanzato]
Calculate the root mean square speed of hydrogen molecules, with molar mass 2.016 grams per mole, at the average temperature of {{pianeta}}, about {{T|0}} kelvins.
>>> soluzione
$v_{\mathrm{qm}} = \sqrt{3 \times 8.314 \times {{T|0}}/0.002{,}016} \approx 1900$ metres per second.
:::

::: esercizio The energy of a mole [avanzato]
What is the total translational kinetic energy of a mole of gas at the average temperature of {{pianeta}}? And of a cubic metre of outside air, which contains about 650 moles?
>>> soluzione
$\tfrac32 RT \approx 1.5 \times 8.314 \times {{T|0}} \approx 3.65$ kilojoules per mole; for 650 moles, about 2.4 megajoules.
:::

::: esercizio The helium balloon [medio]
A helium balloon and one filled with air, identical and at the same temperature, lose gas by effusion through the pores of the rubber. How many times faster does the helium one lose its gas, with a molar mass of air of 29 grams per mole?
>>> soluzione
By Graham’s law the ratio is $\sqrt{29/4.0} \approx 2.7$: the helium balloon loses gas almost three times faster.
:::
