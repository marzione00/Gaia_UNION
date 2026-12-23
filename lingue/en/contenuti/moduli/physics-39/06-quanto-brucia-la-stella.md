---
id: m06
titolo: How much the star burns
sottotitolo: Estimate built on the ruins of a radio lighthouse, on an afternoon when the clouds let the star be seen, to work out from the light that reaches the planet the power of the star, the hydrogen it transforms every second, the mass it loses, the neutrinos it sends through every square centimetre and the time it has left
tipo: stima
livello: applica
minuti: 35
luogo: sito:faro
concetti: proton-proton chain; mass, luminosity and lifetime of stars; solar neutrinos and oscillations
fonti: Book of the galaxy, chapter “Energy from the nucleus: fusion in stars”, paragraphs “The proton-proton chain”, “Solar neutrinos” and “Mass, luminosity and lifetime of stars”
c-fl: flux*1361
c-lw: fl*4*pi*(a*1.496e11)^2
c-ls: lw/3.828e26
c-hk: lw/(0.00712*2.998e8^2)
c-dm: lw/2.998e8^2
c-nu: 2*lw/(26.7*1.602e-13)
c-nf: nu/(4*pi*(a*1.496e11)^2)/1e4
c-rt: nf/6.5e10
c-ms: a^3/(year/365.25)^2
c-tl: 0.1*ms*1.989e30/hk/3.156e16
---
## On the Liri ridge {#liri}

The Liri radio lighthouse guided the ships of the first expedition to the site of {{colonia}}, half a kilometre from the base. Ten years ago its tower collapsed, when the colony had already switched on its own lighthouse and nobody had repaired it any more, and today its bent trusses remain on the ridge. Lucrezia Gandolfi, the physicist who is building an antineutrino detector in the mine, climbs up there with Albertina Quaglieri on an afternoon when the wind has opened the clouds. The disc of the star, seen through a filter, is almost two and a half times wider than that of the Sun seen from the Earth. Lucrezia proposes an estimate in five steps: how much power the star emits, how much hydrogen it burns, how much mass it loses, how many neutrinos it sends out and how much time it has left.

## The power of the star {#potenza}

The first step uses the simplest measurement. Above the clouds, perpendicular to the rays, the star brings about {{fl|0}} watts to every square metre, {{flux|2}} times what the Earth receives from the Sun. This power is spread over a sphere with a radius equal to the distance of the planet, about {{a|3}} astronomical units, that is $7.5\cdot10^{10}$ metres. Multiplying the flux by the surface of the sphere one obtains the luminosity:
$$L=4\pi d^2F\approx{{lw}}\ \text{W},$$
about {{ls|2}} times that of the Sun.

## Hydrogen and mass {#idrogeno}

The second step uses fusion. Turning hydrogen into helium, the star converts into energy about 0.71% of the mass of the hydrogen. To produce {{lw}} watts it must therefore burn every second
$$\frac{L}{0.0071\,c^2}\approx{{hk}}\ \text{kg}$$
of hydrogen, more than a billion tonnes per second, twice as much as the Sun. Albertina remarks that it is as if every second a mountain of hydrogen disappeared in the core of the star, and Lucrezia corrects her: the hydrogen becomes helium, and only the mass that corresponds to the radiated energy is lost. The third step calculates precisely this:
$$\frac{L}{c^2}\approx{{dm}}\ \text{kg per second},$$
more than eight million tonnes per second. Albertina does the sum again for one of the planet’s years and finds about ninety thousand billion tonnes. Lucrezia invites her to compare it with the mass of the star, about $2.3\cdot10^{30}$ kilograms: in a billion years the star loses by radiation about one ten-thousandth of its mass.

## The neutrinos {#neutrini}

The fourth step interests Lucrezia more than all the others. Every fusion chain, proton-proton or carbon, produces two neutrinos for every 26.7 MeV released. The star therefore emits about
$$\frac{2L}{26.7\ \text{MeV}}\approx{{nu}}$$
per second. At the distance of the planet about {{nf}} neutrinos per second pass through every square centimetre, about {{rt|1}} times the flux that passes through the Earth. They pass through the clouds, the rocks, bodies and the whole planet almost without stopping, by day and by night, because to them the planet is transparent. Lucrezia explains that her detector, a tank of scintillating liquid at the bottom of the mine, is too small to count the neutrinos of the star reliably: their signals resemble those of the radioactivity of the rocks. For now the prototype measures the radioactive background of the mine, and the colony is discussing a larger tank to be placed beside the power station, where the antineutrinos of the reactor are much more numerous.

## The time that is left {#tempo}

The last step estimates the lifetime. From Kepler’s third law the star has about {{ms|2}} solar masses, that is about $2.3\cdot10^{30}$ kilograms. Only the core, about a tenth of the mass, is hot enough to fuse hydrogen, and the star will leave the main sequence when it has used it up. Dividing the hydrogen of the core by the rate of consumption, Albertina finds about {{tl|1}} billion years. Lucrezia comments that the estimate ignores the fact that the luminosity grows slowly with age and that the convective core of the star stirs in a little more hydrogen; the complete models give a result of the same order. A meteorite of another planet of the system suggests that the star is about three billion years old. It therefore has a few billion years of quiet life left, more than any project of the colony needs.

Coming down from the ridge, Albertina sums up the five numbers: twice the luminosity of the Sun, a billion tonnes of hydrogen per second, eight million tonnes of mass lost per second, a few hundred billion neutrinos per square centimetre per second and six billion years of life.

## The comparison with the Sun {#sole}

Albertina wants to know how far these numbers are from those of the Sun. Lucrezia lines them up. The Sun radiates $3.83\cdot10^{26}$ watts, fuses about six hundred million tonnes of hydrogen per second and loses by radiation about four million tonnes of mass per second; it emits about $1.8\cdot10^{38}$ neutrinos per second, and about 65 billion of them per square centimetre per second reach the Earth. The system’s star does all this about twice as fast, and its neutrinos reach the planet almost eight times more numerous: the planet is at about half the distance between the Earth and the Sun, and the flux grows as the inverse square of the distance.

Lucrezia adds a loss of mass that the estimate has neglected. Every star blows into space a wind of charged particles: the Sun loses in this way a little more than a billion kilograms per second, about a third of what it loses by radiation. The wind of the system’s star is still little known, and the planet, with neither a magnetic field nor auroras at its poles, offers few clues for following it. Albertina proposes that the colony’s next radiometer should also carry a particle detector.

## What stays uncertain {#incerto}

Lucrezia closes by listing what the estimate leaves uncertain. The luminosity is well known, because five colonies measure it in independent ways. The fraction of mass that is converted into energy, 0.71%, is known precisely from the masses of the nuclei. Much less certain is the fraction of the mass that the star will manage to burn before leaving the main sequence: a tenth is the value of the Sun, and for a star with a convective core it could be a little more. The calculated lifetime is therefore an estimate with an uncertainty of a few tens of per cent, enough to say that the star is halfway through its life.

## Check questions {#controllo}

::: esercizio The luminosity [base]
With a flux of {{fl|0}} W/m² at a distance of $7.54\times10^{10}$ m, what is the luminosity of the star? With $L_\odot=3.83\times10^{26}$ W, how many solar luminosities is that?
>>> soluzione
$L=4\pi(7.54\times10^{10})^2\times{{fl|0}}\approx{{lw}}$ W, about {{ls|2}} solar luminosities.
:::

::: esercizio The mass lost [base]
How much mass does the star lose every second? And in an Earth year, of $3.156\times10^7$ s?
>>> soluzione
$L/c^2\approx{{dm}}$ kg per second; in a year about $2.6\times10^{17}$ kg.
:::

::: esercizio Neutrinos through a hand [medio]
How many of the star’s neutrinos pass every second through a hand of 100 cm² held up to the light on the planet? And at night, with the planet in between?
>>> soluzione
About $100\times{{nf}}$, that is some tens of thousands of billions per second. At night almost the same number, because neutrinos pass through the planet almost without being absorbed.
:::

::: esercizio The wind and the light [medio]
If the star’s wind carried away a billion kilograms per second, what fraction of the total loss of mass would it be, added to that by radiation, {{dm}} kg per second?
>>> soluzione
$10^9/(10^9+{{dm}})\approx0.11$: about a ninth of the total loss.
:::
