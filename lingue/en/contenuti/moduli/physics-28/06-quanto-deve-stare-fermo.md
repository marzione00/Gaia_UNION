---
id: m06
titolo: How still it must be
sottotitolo: Estimate made on the rim of the Alton crater, where the colony is considering installing the central laboratory of the interferometer, to calculate by how much a steel bench lengthens with temperature, how many fringes pass while the airless ground heats up in the light of the star, how equal the paths must be for the white light of a star to give fringes, and why the bottom of a crater may be the quietest place on the planet
tipo: stima
livello: applica
minuti: 30
luogo: raro:cratere
concetti: coherence; path difference; astronomical interferometers; length measurements with light
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraphs “Phase, path and coherence” and “Astronomical interferometers”
c-ts: ((1-albedo)*flux*1361/5.67e-8)^0.25-273
c-st: 1.2e-5*2*200*1000
c-ab: 100*(1-albedo)
---
## The Alton crater {#cratere}

The Alton crater is a basin a kilometre wide and about a hundred metres deep, half an hour by rover from {{colonia}}, opened by a meteorite long ago. Aurelio Brambilla takes Nicolò Arena there with an infrared thermometer and a notebook. The colony wants to build a new central laboratory for the interferometer, the one in which the light of the telescopes is recombined, and one of the proposed sites is the bottom of the crater. Aurelio asks Nicolò to estimate how still the laboratory must be for the fringes to stay stable.

## The airless ground {#suolo}

Without an atmosphere, the ground of the planet is not protected from the light of the star or held at night under a blanket of air. With the star at the zenith, ground that absorbs {{ab|0}}% of the light and re-emits it like a black body reaches a temperature of about {{ts|0}} degrees; at night, without air to conserve the heat, it plunges by more than a hundred degrees. Nicolò points the thermometer at the lit rim of the crater and reads a temperature close to that of the estimate; at the bottom, still in shadow, much less.

## The steel bench {#banco}

Steel expands by about twelve millionths of its length for every degree. A steel bench of two metres therefore lengthens by about 24 micrometres for every degree of heating. In an interferometer with a laser of 532 nanometres, where each fringe corresponds to a displacement of half a wavelength, 266 nanometres, those 24 micrometres make about ninety fringes pass: one degree of temperature change in one arm is enough to make the fringes run by like the frames of a film.

If the bench were exposed to the cycle of the ground, with swings of two hundred degrees between day and night, it would lengthen and shorten every day by about {{st|1}} millimetres. The fringes would run by in tens of thousands. This is why no interferometer stands in the sun: the laboratory has to be buried, insulated and kept at a regulated temperature, and the benches are made of special materials. An alloy of iron and nickel called invar expands ten times less than steel, some glass ceramics a hundred times less.

## The coherence of starlight {#coerenza}

The laser has a coherence length of metres, and its fringes stay visible even if the paths differ by a lot. The light of a star is another matter. Through a filter that lets through a band ten nanometres wide around 550, the light keeps its phase over a stretch of the order of $\lambda^2/\Delta\lambda$, that is about

$$\frac{(550\ \text{nm})^2}{10\ \text{nm}} \approx 30\ \mu\text{m}.$$

The two paths that carry the light of a star from the two telescopes to the laboratory, hundreds of metres long, must be equal to within a few micrometres, otherwise the fringes disappear. Without a filter, with all the visible light, the coherence length goes down to about one micrometre. It is the reason why the delay lines of the interferometer have to be so precise, and why the temperature of the ducts matters as much as that of the benches.

## How still the laser must be {#laser}

The source must stay still too, in the sense of its frequency. If the two arms of an interferometer differ by a length $\Delta L$, the phase difference between the two waves is $2\pi\nu\Delta L/c$, where $\nu$ is the frequency of the light; if the frequency changes by $\delta\nu$, the phase changes by $2\pi\,\delta\nu\,\Delta L/c$. For the fringes to shift by less than a tenth of a fringe we need

$$\delta\nu < \frac{c}{10\,\Delta L}.$$

With arms that differ by a metre the frequency must hold still to within thirty million hertz, out of a frequency of about 560 thousand billion hertz for green light: five parts in a hundred million. With arms that differ by a hundred metres, as in the first interferometer tried by the settlers in the Marsol mine, the limit goes down to three hundred thousand hertz, five parts in ten billion. A diode laser without stabilisation changes frequency by billions or tens of billions of hertz for every degree of temperature, and so has to be kept at constant temperature and locked to a reference. With equal arms the frequency matters much less: this is why, where possible, interferometers are built symmetrical, and why in the delay lines the paths are made as equal as they can be.

## The bottom of the crater {#fondo}

Nicolò observes that the bottom of the crater stays in shadow for a good part of the day, because the walls hide the star when it is low, and that at night the walls give back a little of the heat they have stored. The swings of temperature at the bottom are therefore smaller than on the plain. Aurelio adds that the walls of the crater also give shelter from the splinters of the nearest impacts, which on the plain fly far without air to slow them down, and that the bottom, covered with a thick layer of fine dust, damps the vibrations of the ground. These are three good reasons for the crater. There is one against it: the ducts that carry the light from the telescopes on the plain to the laboratory would have to go down a hundred metres along the walls, and every bend adds mirrors and losses.

## Summary {#riassunto}

Without air the ground of the planet heats up to about {{ts|0}} °C with the star at the zenith and cools by more than a hundred degrees at night. A steel bench of two metres lengthens by 24 µm per degree, enough to make ninety fringes run by; with the swings of the ground they would run by in tens of thousands, and this is why the benches are buried, kept at constant temperature and made of invar or glass ceramics. The light of a star filtered to 10 nm has a coherence length of about 30 µm, and the paths of the interferometer have to be made equal to within a few micrometres. The bottom of a crater offers more stable temperatures, shelter from splinters and a ground that damps vibrations.

## Check questions {#controllo}

::: esercizio The invar bench [base]
By how much does a 2 m invar bench lengthen for every degree, with a coefficient of $1.2 \times 10^{-6}$ per degree?
>>> soluzione
$1.2 \times 10^{-6} \times 2 = 2.4 \times 10^{-6}$ m, that is 2.4 µm.
:::

::: esercizio The fringes of one degree [medio]
How many fringes pass with a laser of 633 nm if a steel arm of 0.50 m warms by one degree?
>>> soluzione
The lengthening is $1.2 \times 10^{-5} \times 0.50 = 6 \times 10^{-6}$ m; each fringe corresponds to 316.5 nm, and about 19 fringes pass.
:::

::: esercizio The narrow filter [medio]
What coherence length does the light of a star have when filtered to a band of 1 nm around 656 nm?
>>> soluzione
$\lambda^2/\Delta\lambda = (656)^2/1 \approx 4.3 \times 10^{5}$ nm, about 0.43 mm.
:::
