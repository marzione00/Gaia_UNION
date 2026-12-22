---
id: m02
titolo: The light in the tanks of the Tenva greenhouses
sottotitolo: An applied chapter on the measurement of a concentration with light and on its decrease in time, starting from a tracer dye dissolved in the growing tanks; the Beer–Lambert law, transmittance and absorbance, the calibration line with its residuals, the error that grows when little light passes, first-order kinetics, the comparison with second order and a reversible reaction
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:serre
concetti: Beer–Lambert law and absorbance; calibration line and uncertainty; first-order kinetics and half-life; reaction orders and reversible reactions; dimensions and homogeneity of laws
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “La stessa frazione in tempi uguali”, “L’ordine della reazione non si legge dai coefficienti”, “Una misura di luce diventa una concentrazione” and “Calibrazione, interpolazione e incertezza”; the dye and the measurements of the greenhouses are invented
---
## A dye in the tanks {#colorante}

In the Tenva greenhouses twelve growers of the colony {{colonia}} grow vegetables on tanks of nutrient solution, under the light of the star supplemented by lamps. To check how the water mixes between the tanks, Ambrogina Tomasello, the chemist of the water and of the greenhouses, dissolves a small quantity of a blue dye in one tank and follows its concentration in the others. The dye has a defect that is useful for a lesson: under the lamps it slowly fades. Tecla Pedrazzini takes the class to the greenhouses to see two things together, how a measurement of light becomes a concentration and how a concentration decreases in time. In both the same function appears, the exponential.

## Thin layers that absorb {#strati}

Ambrogina’s instrument is a photometer: it sends a beam of red light, of a single wavelength, through a glass cuvette one centimetre wide full of solution, and measures the light power that comes out. To understand what it measures, imagine the solution divided into extremely thin layers. If every layer of thickness $dx$ absorbs a fraction of the light that crosses it proportional to its own thickness and to the concentration $c$ of the dye, the power $I$ satisfies
$$\frac{dI}{dx}=-\kappa cI,\qquad I(\ell)=I_0e^{-\kappa c\ell},$$
where $I_0$ is the power that enters and $\ell$ the thickness crossed. It is the Beer–Lambert law in its ideal form. The ratio $T=I/I_0$ is called transmittance and is a pure number. The photometer usually gives the absorbance, defined with the base-ten logarithm:
$$A=-\log_{10}T=\log_{10}\frac{I_0}I=\varepsilon c\ell,\qquad\varepsilon=\frac\kappa{\ln10}.$$
The absorbance is proportional to the concentration and to the thickness. The coefficient $\varepsilon$, called the molar absorption coefficient, depends on the substance, on the wavelength and on the solvent; with the concentration in moles per litre and the thickness in centimetres it is measured in litres per mole and per centimetre. Arcangelo Iacobelli checks the units: the product $\varepsilon c\ell$ is a pure number, as the argument of a logarithm must be.

The logarithm turns products into sums, and this makes absorbance additive. Two cuvettes in a row, each with a transmittance of one half, let a quarter of the light through; their absorbances are $\log_{10}2\approx0.30$ each, and the sum $0.60$ is the absorbance of the pair. Tecla warns the class against a wrong reading: an absorbance of 2 corresponds to a transmittance of one hundredth, that is to one per cent of the light. An absorbance of 1 lets ten per cent through: doubling the absorbance divides the transmitted light by ten, instead of doubling the light absorbed.

## The calibration line {#calibrazione}

The coefficient $\varepsilon$ of the dye is known only approximately, and Ambrogina determines it with a calibration: she prepares five solutions of known concentration and measures their absorbance. With $x$ equal to the concentration in micromoles per litre, the data are

| $x$ | 0 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| $A$ | 0.012 | 0.226 | 0.447 | 0.659 | 0.874 |

A line $A=b+mx$ is fitted. The intercept $b$ describes a small contribution of the background, for example the light absorbed by the glass and by the water that the comparison with the reference cuvette has not eliminated completely; setting it equal to zero without an experimental reason would be a further hypothesis. The means are $\bar x=10$ and $\bar A=0.4436$, and the method of least squares gives
$$m=\frac{\sum(x_i-\bar x)(A_i-\bar A)}{\sum(x_i-\bar x)^2}=\frac{10.785}{250}=0.04314,\qquad b=\bar A-m\bar x\approx0.0122.$$
The residuals, that is the differences between the absorbances measured and those of the line, are $-0.0002$, $-0.0019$, $0.0034$, $-0.0003$, $-0.0010$. They are small and change sign without a recognisable order: the line describes the data well in this interval.

A sample taken from the second tank has absorbance 0.530. Inverting the line,
$$x=\frac{0.530-0.0122}{0.04314}\approx12.0,$$
that is about 12 micromoles per litre. The value falls within the interval of the standards: this is an interpolation. Using the same line for a sample with absorbance 2, well beyond the most concentrated standard, would require checking that the proportionality holds there too.

::: figura calcolo-math-p11
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,280,552,280],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,284,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,314],"s":"concentration (µmol/L)","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"absorbance A","c":"ax","size":13,"a":"start"},{"t":"line","p":[162.45,280,162.45,285],"c":"ax"},{"t":"text","p":[162.45,299],"s":"5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[272.91,280,272.91,285],"c":"ax"},{"t":"text","p":[272.91,299],"s":"10","c":"muted","size":12,"a":"middle"},{"t":"line","p":[383.36,280,383.36,285],"c":"ax"},{"t":"text","p":[383.36,299],"s":"15","c":"muted","size":12,"a":"middle"},{"t":"line","p":[493.82,280,493.82,285],"c":"ax"},{"t":"text","p":[493.82,299],"s":"20","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,229.6,52,229.6],"c":"ax"},{"t":"text","p":[43,233.6],"s":"0.2","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,179.2,52,179.2],"c":"ax"},{"t":"text","p":[43,183.2],"s":"0.4","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,128.8,52,128.8],"c":"ax"},{"t":"text","p":[43,132.8],"s":"0.6","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,78.4,52,78.4],"c":"ax"},{"t":"text","p":[43,82.4],"s":"0.8","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52,276.93],[524.75,44.28]],"c":"force2","w":2.4},{"t":"poly","pts":[[52,146.44],[317.15,146.44],[317.15,280]],"c":"force3","w":2,"dash":1},{"t":"circle","p":[52,276.98,5],"c":"force"},{"t":"circle","p":[162.45,223.05,5],"c":"force"},{"t":"circle","p":[272.91,167.36,5],"c":"force"},{"t":"circle","p":[383.36,113.93,5],"c":"force"},{"t":"circle","p":[493.82,59.75,5],"c":"force"},{"t":"text","p":[65.25,138.44],"s":"sample 0.530","c":"force3","size":13,"a":"start"},{"t":"text","p":[323.15,272],"s":"12.0","c":"force3","size":13,"a":"start"}]}
---
The calibration line fitted to the five known solutions, $A=0.0122+0.04314\,x$. A sample with absorbance 0.530 corresponds to about 12 micromoles per litre, within the interval of the standards.
:::

## When little light passes {#errore}

The photometer measures the transmittance with an absolute error of about 0.002. Arcangelo asks how much it weighs on the absorbance. The derivative of the transformation is
$$\frac{dA}{dT}=-\frac1{T\ln10},$$
and grows in absolute value as the transmittance decreases. For the sample from the second tank $T=10^{-0.530}\approx0.295$, and the error on the absorbance is about $0.002/(0.295\cdot2.303)\approx0.003$, which corresponds to about 0.07 micromoles per litre. For a sample ten times as concentrated, with an absorbance around 5, the transmittance would be ten to the minus five, and the same error on the transmittance would make the measurement useless. This is why samples that are too concentrated are diluted before the measurement. Ambrogina makes clear that the analysis isolates a single contribution: in the real measurement the slope and the intercept of the line, the concentrations of the standards and the thickness of the cuvette are uncertain too.

## The dye that fades {#decadimento}

To study the fading, Ambrogina fills a trial tank with the dye and leaves it under the lamps, measuring the absorbance every hour:

| hours | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $A$ | 0.789 | 0.683 | 0.585 | 0.508 | 0.437 | 0.381 | 0.327 |

With the calibration line the concentrations become, in micromoles per litre, 18.01; 15.55; 13.28; 11.49; 9.85; 8.55; 7.30. In every hour the concentration is reduced by about a seventh: from 18.01 to 15.55 there remains 86 per cent, from 9.85 to 8.55 again 87. A loss of the same fraction in equal times is the sign of a first-order law.

The hypothesis is that in a short interval $\Delta t$ the quantity that fades is proportional to the one present: about $kc\Delta t$, with $k>0$. Dividing by $\Delta t$ and taking the limit,
$$c'(t)=-kc(t),\qquad c(t)=c_0e^{-kt}.$$
The constant $k$ has the dimension of the inverse of a time. The ratio $c(t+\tau)/c(t)=e^{-k\tau}$ depends only on the duration $\tau$, and the half-life is $t_{1/2}=\ln2/k$, the same at whatever instant we begin to count. To estimate $k$ it is best to use the logarithm: $\ln c=\ln c_0-kt$ is a straight line in time. The logarithms of the seven concentrations are 2.891; 2.744; 2.586; 2.442; 2.287; 2.146; 1.987, and the least-squares line has slope $-0.150$ per hour. The dye is therefore halved in about $\ln2/0.150\approx4.6$ hours, and after a day of light a little less than three per cent of it would remain. Ambrogina uses the result to schedule the additions: to keep the concentration above half of the initial value she has to restore it at least every four and a half hours.

## First or second order {#ordine}

Arcangelo asks how we can be sure that the law really is of first order. An alternative is a speed proportional to the square of the concentration, $c'=-kc^2$, which holds for example when two molecules have to meet in order to react. In that case the derivative of $1/c$ is $k$, and $1/c=1/c_0+kt$ is a straight line: the half-life, $1/(kc_0)$, depends on the initial concentration and lengthens as the reaction proceeds. The dimensions of the constant change too: in first order $k$ is measured in the inverse of a time, in second order in litres per micromole and per hour. A value of $k$ read in a register, with its units, already says to which model it belongs.

With the data of the tank both lines can be tried. The residuals of the line for $\ln c$ are, in order, $0.000$; $0.003$; $-0.005$; $0.001$; $-0.003$; $0.006$; $-0.002$, without a trend. Those of the line for $1/c$ follow an arc instead: positive at the beginning, negative in the centre, positive again at the end. A systematic trend in the residuals shows that the model is wrong, even when the line seems to pass close to the points. Tecla adds a warning: the order of a reaction is obtained from the data, and the stoichiometric form of the overall reaction by itself does not determine it. A concentration may decrease exponentially also because a second reactant, very abundant, stays almost constant during the measurement.

## Two forms that are exchanged {#reversibile}

The dye also has a second, colourless form, into which it is transformed and from which it returns rapidly in the dark. Ambrogina describes the exchange with the simplest model: the blue form $A$ becomes the colourless $B$ with a speed $k_f[A]$, and the colourless form becomes blue again with a speed $k_b[B]$, while the sum $C=[A]+[B]$ stays constant. With $b=[B]$,
$$b'=k_f(C-b)-k_bb=-(k_f+k_b)(b-b^*),\qquad b^*=\frac{k_f}{k_f+k_b}C.$$
The solution is $b(t)=b^*+(b(0)-b^*)e^{-(k_f+k_b)t}$. With $k_f=0.6$ and $k_b=0.2$ per second, at equilibrium three quarters of the dye are in the colourless form, and the deviation from equilibrium is reduced by a factor $e$ in $1/0.8=1.25$ seconds. The ratio $k_f/k_b$ fixes the final composition, the sum $k_f+k_b$ the speed with which it is reached: doubling both coefficients the same equilibrium is reached in half the time. It is the distinction between equilibrium and speed that will return in the modules on free energy.

## Check questions {#controllo}

::: esercizio Two layers of solution [base]
Two cuvettes in a row have absorbances 0.20 and 0.50. How much light passes through both?
>>> soluzione
The absorbances are added: 0.70. The transmittance is $10^{-0.70}\approx0.20$, that is about 20 per cent of the light.
:::

::: esercizio The coefficient of the dye [base]
The slope of the calibration is 0.04314 per micromole per litre, with cuvettes of one centimetre. Work out the molar absorption coefficient in litres per mole and per centimetre.
>>> soluzione
One micromole per litre is $10^{-6}$ moles per litre, so $\varepsilon=0.04314/(10^{-6}\cdot1)\approx4.3\cdot10^4$ litres per mole and per centimetre.
:::

::: esercizio A halving to be checked [medio]
With $k=0.150$ per hour and $c_0=18.0$ micromoles per litre, work out the concentration after 9 hours and the time needed to fall to a tenth of the initial value.
>>> soluzione
After 9 hours $c=18.0\,e^{-1.35}\approx4.67$ micromoles per litre. A tenth is reached for $e^{-0.150t}=0.1$, that is $t=\ln10/0.150\approx15.4$ hours: a little more than three halvings, after which an eighth of it would remain.
:::

::: esercizio Second order with the same beginning [medio]
A second-order process starts from the same concentration and has the same first half-life, 4.6 hours. How long does it take to go from half to a quarter of the initial concentration?
>>> soluzione
From $c=c_0/(1+kc_0t)$, the first halving imposes $kc_0=1/4.6$ per hour. The quarter is reached when $kc_0t=3$, that is at $t=13.8$ hours. The second halving therefore lasts $9.2$ hours, twice the first, while in first order it would again last 4.6 hours.
:::
