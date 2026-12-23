---
id: m07
titolo: Why six kiloelectronvolts
sottotitolo: Proof worked out in the office of the greenhouses, on a table cluttered with registers of the seasons, to derive with calculus the position and width of the Gamow peak, explain why the proton-proton chain grows as the fourth power of the temperature and the carbon cycle as the seventeenth, and where the rule on the lifetime of stars comes from
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:serre
concetti: Gamow peak; CNO cycle; mass, luminosity and lifetime of stars
fonti: Book of the galaxy, chapter “Energy from the nucleus: fusion in stars”, paragraphs “Thermonuclear fusion”, “The CNO cycle”, “Mass, luminosity and lifetime of stars” and “An experiment: the Gamow peak in a spreadsheet”
c-yd: year
---
## A table among the greenhouses {#serre}

In the Lodu greenhouses nine growers produce the food of {{colonia}}. One of the planet’s years lasts {{yd|0}} Earth days, and the greenhouses follow seasons of their own, noted in large registers. Rosmunda Casalegno, who runs them, has lent her table to Eleonora Bassignana and Albertina Quaglieri. With the spreadsheet Albertina has found the Gamow peak at 6 keV and has seen the sum of the contributions grow by 65% for an increase of 10% in the temperature; now she wants to know where those numbers come from, without a spreadsheet. Eleonora proposes deriving them with calculus, in four steps.

## The position of the peak {#posizione}

The contribution of each energy to the rate of the reactions is proportional to the product of the two factors, the thermal one and that of the tunnel:
$$f(E)=e^{-E/kT}\,e^{-\sqrt{E_G/E}}=e^{-g(E)},\qquad g(E)=\frac{E}{kT}+\sqrt{\frac{E_G}{E}}.$$
The maximum of $f$ corresponds to the minimum of $g$. Taking the derivative,
$$g'(E)=\frac1{kT}-\frac12\sqrt{E_G}\,E^{-3/2}=0\quad\Rightarrow\quad E_0^{3/2}=\frac{kT}{2}\sqrt{E_G},$$
and, raising to the power two thirds,
$$E_0=\left(\frac{E_G\,(kT)^2}{4}\right)^{1/3}.$$
The peak grows as the two-thirds power of the temperature and as the cube root of the Gamow energy, which in its turn grows with the square of the product of the charges. With $E_G=493$ keV and $kT=1.353$ keV one obtains 6.1 keV: Albertina recognises the number of the spreadsheet.

## The width of the peak {#larghezza}

Near the minimum, $g$ can be approximated by a parabola: $g(E)\approx g(E_0)+\tfrac12g''(E_0)(E-E_0)^2$. The second derivative is $g''(E)=\tfrac34\sqrt{E_G}\,E^{-5/2}$, and using the relation found for $E_0$ it simplifies to $g''(E_0)=3/(2E_0\,kT)$. The peak is therefore a bell-shaped curve, and the distance between the two points where the value drops to $1/e$ of the maximum is
$$\Delta=4\sqrt{\frac{E_0\,kT}{3}}.$$
In the Sun $\Delta\approx4\sqrt{6.1\times1.353/3}\approx6.6$ keV: almost all the reactions take place between 3 and 9 keV. Albertina remarks that the window is as wide as its position, and Eleonora confirms it: it is narrow compared with the possible energies, though far from being a thin line.

## The sensitivity to temperature {#sensibilita}

The third step explains the powers. At the minimum, using the relation for $E_0$ once more, one finds $g(E_0)=3E_0/kT$. The rate of the reactions is dominated by the factor $e^{-3E_0/kT}$, multiplied by the width of the peak and by other factors that vary slowly. Let us call $\tau=3E_0/kT$. Since $E_0$ grows as $T^{2/3}$, $\tau$ decreases as $T^{-1/3}$. Taking the derivative of the logarithm of the rate with respect to the logarithm of the temperature, and allowing for the width and the slow factors, one obtains the effective exponent
$$\nu=\frac{d\ln r}{d\ln T}\approx\frac{\tau-2}{3}.$$
The rate therefore grows as $T^\nu$. For two protons in the Sun $\tau=3\times6.1/1.353\approx13.5$, and $\nu\approx3.8$: the fourth power of the temperature. For a proton and a carbon-12 nucleus, with the peak at about 25 keV, $\tau\approx55$ and $\nu\approx17.6$: the seventeenth power. The two rules, which the book gives as results, are born from the same formula, with different charges.

Albertina checks with the spreadsheet: an increase of 10% in the temperature gave 65% more for the protons and a factor of six for carbon. With the powers, $1.1^{3.8}\approx1.44$ and $1.1^{17.6}\approx5.4$. Eleonora explains the difference: the spreadsheet uses only the exponential of the energy, while the complete thermal distribution also contains a slow factor, which decreases as the three-halves power of the temperature. For an increase of 10% that factor is 0.87, and 1.65 times 0.87 gives about 1.43: the two roads agree.

## The rule of the lifetime {#durata}

The last step concerns the life of stars. A star on the main sequence has a fuel proportional to its mass $M$ and consumes it at a rate proportional to its luminosity $L$. The lifetime is therefore proportional to $M/L$. If the luminosity grows as $M^\alpha$, the lifetime scales as
$$t\propto\frac{M}{M^\alpha}=M^{1-\alpha},$$
and with $\alpha\approx3.5$ as $M^{-2.5}$. Eleonora adds why the luminosity grows so fast. In a more massive star gravity compresses the gas more, and to support it a greater central pressure and temperature are needed; the reactions, which grow as the fourth or the seventeenth power of the temperature, speed up much more than the fuel grows. The exact value of $\alpha$ depends on the way in which energy crosses the star, and ranges from about 3 to about 4.5 in the different bands of mass.

Rosmunda, who has been listening to the last part, asks what all this has to do with the greenhouses. Eleonora answers with an example: the greenhouse lamps are calibrated on the light of the star, and the star will stay almost the same for a few billion years. For the registers of the seasons it is reassuring news.

## The Sun that gets hotter as it ages {#invecchiamento}

Rosmunda asks whether the star will really stay the same for billions of years. Eleonora answers with a result that follows precisely from the sensitivity to temperature. While the core turns hydrogen into helium, the number of particles of the gas decreases: four protons and four electrons become one helium nucleus and two electrons. With fewer particles, the gas supports the weight of the star only if the core contracts a little and heats up; and a hotter core burns faster. This is why a star on the main sequence slowly becomes more luminous. The models say that the Sun, when it was newly born, shone at about 70% of what it shines at today, and that in a billion years it will be about 10% more luminous. For the Earth this means a climate that, for the same atmosphere, would slowly warm up.

For the system’s star the same holds. Rosmunda notes that, for the greenhouses, the change is imperceptible: the luminosity grows by about one hundredth every hundred million years, and in a century by a few parts in a hundred million.

## Where the Gamow energy comes from {#eg}

Albertina asks where the number 493 keV comes from. Eleonora derives it from the quantum mechanics of the tunnel. For two nuclei with charges $Z_1e$ and $Z_2e$, with reduced mass $\mu$, the Gamow energy is
$$E_G=2\mu c^2\,(\pi\alpha Z_1Z_2)^2,$$
where $\alpha\approx1/137$ is the fine-structure constant. For two protons the reduced mass is half the mass of the proton, and $\mu c^2\approx469$ MeV; with $Z_1=Z_2=1$ one obtains $E_G\approx938\times(3.14/137)^2\approx0.49$ MeV. The formula explains at once why the more highly charged nuclei are so difficult to fuse: the Gamow energy grows with the square of the product of the charges and with the mass.

For two helium-3 nuclei, the third step of the chain, the charges are both 2 and the reduced mass is 1.5 atomic mass units. The Gamow energy rises to about 23.5 MeV and the peak, in the core of the Sun, to about 22 keV. Eleonora recalls that it is precisely at energies of this order that the LUNA experiment, under Gran Sasso, measured that reaction: the calculation says where to look, and the underground measurement confirms.

## Check questions {#controllo}

::: esercizio The hotter peak [base]
By what factor does the Gamow peak shift if the temperature doubles?
>>> soluzione
$E_0$ grows as $T^{2/3}$: the peak shifts by a factor of $2^{2/3}\approx1.59$.
:::

::: esercizio The width [medio]
Work out the width $\Delta$ of the Gamow peak for a proton and a carbon-12 nucleus in the core of the Sun, with $E_0=24.7$ keV and $kT=1.353$ keV.
>>> soluzione
$\Delta=4\sqrt{24.7\times1.353/3}\approx4\sqrt{11.1}\approx13.3$ keV.
:::

::: esercizio The exponent [avanzato]
With $E_0=24.7$ keV and $kT=1.353$ keV, work out $\tau$ and the exponent $\nu=(\tau-2)/3$ for the reaction between a proton and a carbon-12.
>>> soluzione
$\tau=3\times24.7/1.353\approx54.8$ and $\nu\approx(54.8-2)/3\approx17.6$.
:::

::: esercizio The Gamow energy of carbon [avanzato]
Work out the Gamow energy for a proton and a carbon-12 nucleus, with reduced mass $\mu=12/13$ u and $1\ \text{u}=931.5$ MeV$/c^2$.
>>> soluzione
$\mu c^2\approx860$ MeV, and $E_G=2\times860\times(3.14\times6/137)^2\approx1720\times0.0189\approx32.6$ MeV.
:::
