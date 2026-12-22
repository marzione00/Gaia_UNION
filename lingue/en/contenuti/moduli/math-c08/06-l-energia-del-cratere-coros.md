---
id: m06
titolo: The energy of the Coros crater
sottotitolo: [sottotitolo] An estimate of the energy of the impact that dug a recent crater, built as a chain of functions from the diameter of the crater to that of the body, to its mass and to the energy; the composition gives a law with the cube, the stretch explains why a crater twice as wide means eight times the energy, and the inverse goes back from the energy to the size
tipo: stima
livello: applica
minuti: 35
luogo: raro:cratere
concetti: composition of functions; dilations; inverse function; increase and decrease; function, domain and codomain
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Comporre funzioni e controllare gli ingressi”, “Crescita, simmetrie e trasformazioni” and “Iniettività, suriettività e possibilità di invertire”; for the energy of TNT, 4.184 MJ per kilogram by convention
c-ekg: vesc*vesc/2
c-d: 61/20
c-mt: 7800*3.14159265/6*pow(61/20,3)/1000
c-E: 7800*3.14159265/6*pow(61/20,3)*vesc*vesc*1e6/2
c-kt: 7800*3.14159265/6*pow(61/20,3)*vesc*vesc*1e6/2/4.184e12
c-kk: 7800*3.14159265/6/8000*vesc*vesc*1e6/2
c-E2: 7800*3.14159265/6*pow(30/20,3)*vesc*vesc*1e6/2/4.184e12
---
## [tit] A young crater {#cratere}

The Crater Coros is 61 metres wide and 6 deep, with its rim still sharp: erosion has not had time to round it off, and the crater is recent. On the rim are scattered fragments of iron and nickel, remains of the body that dug it. Tobia Ranuzzi asks Benedetta Marangoni how much energy was needed, and Benedetta proposes estimating it with a chain of functions, each of them simple, in which the output of one link becomes the input of the next.

## [tit] The assumptions {#ipotesi}

1. An impact crater is about twenty times as wide as the body that digs it. The factor varies between craters, and the estimate will take account of this at the end.
2. The body is a sphere of iron and nickel, with a density of about 7800 kg/m³.
3. The body hits the ground at a speed equal to the planet’s escape velocity, about {{vesc|1}} km/s. A body that arrives from far away reaches at least that speed before entering the atmosphere; the dense air, {{pBar|2}} bar at the surface, slows it down and wears part of it away, and the speed at impact may be lower. The assumption therefore gives an overestimate.

## [tit] The chain of functions {#catena}

The first link turns the diameter $D$ of the crater into the diameter $d$ of the body: $d(D)=D/20$. With $D=61$ metres we obtain $d\approx{{d|2}}$ metres.

The second link turns the diameter into the mass. The volume of a sphere of diameter $d$ is $\tfrac\pi6d^3$, and the mass is the volume times the density: $m(d)=7800\cdot\tfrac\pi6\,d^3$ kilograms. With the diameter found the mass is about {{mt|0}} tonnes.

The third link turns the mass into kinetic energy: $E(m)=\tfrac12mv^2$. With $v$ equal to the escape velocity, each kilogram carries $\tfrac12v^2\approx{{ekg|0}}$ megajoules, more than twenty times the energy of a kilogram of TNT, fixed by convention at 4.184 megajoules. For the whole body the energy is about {{E}} joules, that is the equivalent of about {{kt|1}} kilotons of TNT.

## [tit] The composition {#composizione}

The chain is a composition of three functions, $E\circ m\circ d$, and it can be written as a single formula in the diameter of the crater:
$$E(D)=\frac12v^2\cdot7800\cdot\frac\pi6\cdot\left(\frac D{20}\right)^3=k\,D^3,$$
with $k\approx{{kk}}$ joules per cubic metre. The constant collects the density, the shape, the factor of twenty and the speed; the variable appears cubed.

Tobia checks the domain. Each link accepts the output of the previous one: positive diameters become positive masses, and positive masses become positive energies. The domain of the composition is the set of the positive diameters for which the assumptions remain valid. Benedetta warns that this set has a lower limit: with {{pBar|2}} bar the atmosphere slows and wears away small bodies, and only the larger ones reach the ground. A crater of a few metres, with this chain, would give a wrong energy, because its body would have lost most of its speed in the air.

## [tit] A stretch and an inverse {#dilatazione}

The law $E=kD^3$ says how the energy changes when the crater changes. Doubling the diameter, the energy becomes $k(2D)^3=8kD^3$: eight times as great. Multiplying the input by 2 multiplies the output by $2^3$, because the mass grows with the volume. A crater of 30 metres, about half of Coros, would correspond to about {{E2|2}} kilotons, almost an eighth.

The function $E(D)$ is strictly increasing on positive diameters, and therefore invertible:
$$D(E)=\sqrt[3]{\frac Ek}.$$
The inverse serves a practical question. The colony’s seismic sensors sometimes record distant impacts, and estimate their energy; from the energy, the inverse gives the width of the crater to look for. An impact with an eighth of the energy of Coros would leave a crater half as wide, because $\sqrt[3]{1/8}=\tfrac12$.

## [tit] What the estimate is worth {#incertezza}

Benedetta asks the class which assumption weighs most. The factor of twenty is the most uncertain: in many craters the ratio between crater and body is closer to ten, depending on the ground and on the angle of impact. With a factor of ten the body would have twice the diameter, and by the law of the cube an energy eight times greater. The density, between a rocky body and an iron one, changes the result by a factor of two or three; the speed enters squared and, if the atmosphere has slowed the body to half of the escape velocity, it divides the energy by four. The effects partly compensate, and the honest estimate is an order of magnitude: a few kilotons, with an uncertainty of a factor of ten either way.

Tobia notes that composition amplifies the uncertainties of the first link. An error of 10% in the factor of twenty becomes an error of about 30% in the energy, because $1.1^3\approx1.33$. A law with the cube makes the outputs sensitive to the errors in the inputs.

## [tit] The same crater on Earth {#terra}

Tobia asks how much the estimate would change for an identical crater on Earth. A body that arrives from far away hits the Earth at least at its escape velocity, about 11.2 km/s, and each kilogram then carries about 63 megajoules, against the {{ekg|0}} of the planet. The energy per kilogram depends on the square of the speed, and the ratio between the two is $({{vesc|1}}/11.2)^2$, about one and a half.

With the same assumptions about the factor of twenty and the density, the Earth function $E_T(D)$ is obtained from that of the planet with a vertical stretch: $E_T(D)=c\,E(D)$, with $c$ equal to the reciprocal of that ratio. The two graphs have the same shape, a curve with the cube, and differ only in the scale of the ordinates. Benedetta warns that the similarity holds within the assumptions of the chain: on Earth, with a different atmosphere and a lower gravity, the ratio between crater and body might change too, and the stretch would be only the first correction.

## What remains {#bilancio}

A complex estimate is built as a chain of simple functions, and the chain is a composition, whose domains have to be checked link by link. The composition of the three functions gives a law of the type $kD^3$, and stretching the input by a factor of two multiplies the output by eight. The function is increasing and is inverted with a cube root. For the same crater on Earth the curve is compressed vertically, because the minimum impact speed is lower. The assumptions decide the result, and those that enter with an exponent weigh more. The Coros crater required a few kilotons, and Benedetta has the result written with its interval.

## Check questions {#controllo}

::: esercizio [blocco] A larger crater [medio]
How much energy would a crater 183 metres wide, three times Coros, require compared with Coros, with the same assumptions?
>>> soluzione
The energy goes as the cube of the diameter: $3^3=27$ times that of Coros, that is about $27\cdot{{kt|1}}$ kilotons.
:::

::: esercizio [blocco] The chain in reverse [medio]
With the same assumptions, what crater diameter corresponds to an impact of 1 kiloton, that is $4.184\cdot10^{12}$ joules?
>>> soluzione
$D=\sqrt[3]{E/k}$. The ratio between the energy sought and that of Coros is $1/{{kt|2}}$, so $D=61\cdot\sqrt[3]{1/{{kt|2}}}$, that is about 45 metres.
:::

::: esercizio [blocco] The error in the factor [medio]
If the factor between crater and body were 15 instead of 20, by how much would the estimated energy change?
>>> soluzione
The body would be larger by a factor $20/15=\tfrac43$, and the energy by $(\tfrac43)^3\approx2.37$: more than double.
:::
