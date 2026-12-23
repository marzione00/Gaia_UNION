---
id: m02
titolo: The laser of the ice clouds
sottotitolo: Working chapter at the weather station, where a green laser beam measures the height at which the clouds of carbon-dioxide ice float, to understand the stimulated emission discovered by Einstein, why a laser requires a population inversion and how the planet’s upper atmosphere works as a natural laser
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: stimulated emission and lasers; natural masers and lasers
fonti: Book of the galaxy, chapter “Matter waves, atoms and spectral lines”, paragraphs “Lasers: coherent light by stimulated emission” and “Natural masers and lasers”
c-x: 2.33/(8.617e-5*T)
c-ex: x/2.302585
---
## A green ray in the night {#raggio}

The Rael weather station stands on a headland east of {{colonia}}, where the cliff goes down to the sea ice. Besides the anemometers and the barometers, it has on its roof a small telescope pointed at the zenith and, beside it, an opening from which every night a thin green ray departs. Raimondo Bettinelli, the engineer who looks after the station’s optical instruments, calls it his radar of light. A laser emits extremely short pulses, of a few billionths of a second, at a wavelength of 532 nanometres; the telescope collects the little light that comes back, scattered by the particles suspended in the air, and a detector measures after how long it arrives.

Tobia Merlini, who has asked to spend a night at the station, watches the screen. Every pulse produces a trace: a strong echo in the first few kilometres, where the air is denser and dustier, then a long silence, and finally a sharp peak after about 470 microseconds. It is the echo of a cloud.

## The time of flight {#volo}

The light goes up and comes back down, and the time measured corresponds to twice the height: $h=ct/2$. An echo after 470 microseconds comes from about 70 kilometres. At that height, Raimondo explains, the planet’s air is so cold that the carbon dioxide freezes into minute crystals, forming thin, luminous clouds, similar to those that probes have observed in the upper atmosphere of Mars. Measuring their height and thickness every night tells how the temperature of the upper atmosphere changes with the seasons.

For the measurement to work one needs three properties that are rare in a source of light. The beam must be extremely narrow, to light only the portion of sky the telescope is looking at; the light must have a single colour, so that a narrow filter can discard the light of the stars and of the auroras; and the pulse must be extremely short and intense. A lamp has none of the three. A laser has them all, thanks to a process that Albert Einstein imagined in 1917.

## Einstein’s three processes {#einstein}

Studying the equilibrium between matter and radiation, Einstein showed that an atom with two energy levels $E_1$ and $E_2$ can exchange photons of energy $hf=E_2-E_1$ in three ways. In **absorption**, a photon disappears and the atom climbs from $E_1$ to $E_2$. In **spontaneous emission**, the excited atom comes down to $E_1$ by itself, emitting a photon in a random direction and at a random instant: it is the light of a lamp, of a flame, of a star. In **stimulated emission**, a photon of the right energy passes close to an atom that is already excited and induces it to come down: the new photon has the same frequency, the same direction, the same phase and the same polarisation as the one that provoked it. One photon becomes two, two become four.

Stimulated emission is therefore an amplifier of light. But in an ordinary gas amplification loses the race with absorption, because the photons meet many more atoms in the low level, which absorb them, than atoms in the high level, which multiply them. At thermal equilibrium the ratio between the populations of the two levels is $e^{-(E_2-E_1)/kT}$. For a jump of 2.33 electronvolts, the energy of a green photon like those of the laser, at the average temperature of the planet the exponent is about {{x|0}}, and the ratio is of the order of $10^{-{{ex|0}}}$: in practice no atom is excited.

::: figura libro-laser
{"w":760,"h":280,"items":[{"t":"line","p":[60,80,220,80],"c":"ax","w":2},{"t":"line","p":[60,190,220,190],"c":"ax","w":2},{"t":"text","p":[54,84],"s":"E₂","c":"ax","size":11,"a":"end"},{"t":"text","p":[54,194],"s":"E₁","c":"ax","size":11,"a":"end"},{"t":"poly","pts":[[60,135],[61.1,137.5],[62.3,139.3],[63.4,140],[64.5,139.3],[65.7,137.5],[66.8,135],[67.9,132.5],[69.1,130.7],[70.2,130],[71.3,130.7],[72.5,132.5],[73.6,135],[74.7,137.5],[75.9,139.3],[77,140],[78.1,139.3],[79.3,137.5],[80.4,135],[81.5,132.5],[82.7,130.7],[83.8,130],[84.9,130.7],[86.1,132.5],[87.2,135],[88.3,137.5],[89.5,139.3],[90.6,140],[91.7,139.3],[92.9,137.5],[94,135],[95.1,132.5],[96.3,130.7],[97.4,130],[98.5,130.7],[99.7,132.5],[100.8,135],[101.9,137.5],[103.1,139.3],[104.2,140],[105.3,139.3],[106.5,137.5],[107.6,135],[108.7,132.5],[109.9,130.7],[111,130],[112.1,130.7],[113.3,132.5],[114.4,135],[115.5,137.5],[116.7,139.3],[117.8,140],[118.9,139.3],[120.1,137.5],[121.2,135],[122.3,132.5],[123.5,130.7],[124.6,130],[125.7,130.7],[126.9,132.5],[128,135]],"c":"accent","w":1.8},{"t":"arrow","p":[126,135,138,135],"c":"accent","w":1.8,"head":7},{"t":"arrow","p":[150,186,150,86],"c":"force","w":2.2,"head":8},{"t":"circle","p":[150,80,6],"c":"force"},{"t":"text","p":[140,236],"s":"absorption","c":"ax","size":11},{"t":"line","p":[310,80,470,80],"c":"ax","w":2},{"t":"line","p":[310,190,470,190],"c":"ax","w":2},{"t":"text","p":[304,84],"s":"E₂","c":"ax","size":11,"a":"end"},{"t":"text","p":[304,194],"s":"E₁","c":"ax","size":11,"a":"end"},{"t":"arrow","p":[400,84,400,184],"c":"force","w":2.2,"head":8},{"t":"circle","p":[400,190,6],"c":"force"},{"t":"poly","pts":[[410,128],[412.2,129.7],[414.1,130.8],[415.5,130.9],[416.3,129.8],[416.6,127.6],[416.6,124.8],[416.6,122.1],[416.9,119.9],[417.7,118.7],[419.1,118.8],[421,119.9],[423.2,121.7],[425.4,123.4],[427.3,124.5],[428.7,124.6],[429.5,123.5],[429.8,121.3],[429.8,118.5],[429.8,115.7],[430.1,113.5],[430.9,112.4],[432.3,112.5],[434.2,113.6],[436.4,115.3],[438.6,117.1],[440.5,118.2],[441.9,118.3],[442.7,117.1],[443,114.9],[443,112.2],[443,109.4],[443.3,107.2],[444.1,106.1],[445.5,106.1],[447.4,107.3],[449.6,109],[451.8,110.7],[453.7,111.8],[455.1,111.9],[455.9,110.8],[456.2,108.6],[456.2,105.8],[456.2,103],[456.5,100.9],[457.3,99.7],[458.7,99.8],[460.6,100.9],[462.8,102.7],[465,104.4],[466.9,105.5],[468.3,105.6],[469.1,104.5],[469.4,102.3],[469.4,99.5],[469.4,96.7],[469.7,94.5],[470.5,93.4],[471.9,93.5],[473.8,94.6],[476,96.3]],"c":"accent","w":1.8},{"t":"arrow","p":[474.2,97.2,485,92],"c":"accent","w":1.8,"head":7},{"t":"text","p":[390,236],"s":"spontaneous emission","c":"ax","size":11},{"t":"line","p":[560,80,720,80],"c":"ax","w":2},{"t":"line","p":[560,190,720,190],"c":"ax","w":2},{"t":"text","p":[554,84],"s":"E₂","c":"ax","size":11,"a":"end"},{"t":"text","p":[554,194],"s":"E₁","c":"ax","size":11,"a":"end"},{"t":"poly","pts":[[550,135],[551.3,137.5],[552.6,139.3],[553.9,140],[555.2,139.3],[556.5,137.5],[557.8,135],[559.1,132.5],[560.4,130.7],[561.7,130],[563,130.7],[564.3,132.5],[565.6,135],[566.9,137.5],[568.2,139.3],[569.5,140],[570.8,139.3],[572.1,137.5],[573.4,135],[574.7,132.5],[576,130.7],[577.3,130],[578.6,130.7],[579.9,132.5],[581.2,135],[582.5,137.5],[583.8,139.3],[585.1,140],[586.4,139.3],[587.7,137.5],[589,135],[590.3,132.5],[591.6,130.7],[592.9,130],[594.2,130.7],[595.5,132.5],[596.8,135],[598.1,137.5],[599.4,139.3],[600.7,140],[602,139.3],[603.3,137.5],[604.6,135],[605.9,132.5],[607.2,130.7],[608.5,130],[609.8,130.7],[611.1,132.5],[612.4,135],[613.7,137.5],[615,139.3],[616.3,140],[617.6,139.3],[618.9,137.5],[620.2,135],[621.5,132.5],[622.8,130.7],[624.1,130],[625.4,130.7],[626.7,132.5],[628,135]],"c":"accent","w":1.8},{"t":"arrow","p":[626,135,638,135],"c":"accent","w":1.8,"head":7},{"t":"arrow","p":[650,84,650,184],"c":"force","w":2.2,"head":8},{"t":"circle","p":[650,190,6],"c":"force"},{"t":"poly","pts":[[662,124],[663.2,126.5],[664.3,128.3],[665.5,129],[666.7,128.3],[667.8,126.5],[669,124],[670.2,121.5],[671.3,119.7],[672.5,119],[673.7,119.7],[674.8,121.5],[676,124],[677.2,126.5],[678.3,128.3],[679.5,129],[680.7,128.3],[681.8,126.5],[683,124],[684.2,121.5],[685.3,119.7],[686.5,119],[687.7,119.7],[688.8,121.5],[690,124],[691.2,126.5],[692.3,128.3],[693.5,129],[694.7,128.3],[695.8,126.5],[697,124],[698.2,121.5],[699.3,119.7],[700.5,119],[701.7,119.7],[702.8,121.5],[704,124],[705.2,126.5],[706.3,128.3],[707.5,129],[708.7,128.3],[709.8,126.5],[711,124],[712.2,121.5],[713.3,119.7],[714.5,119],[715.7,119.7],[716.8,121.5],[718,124],[719.2,126.5],[720.3,128.3],[721.5,129],[722.7,128.3],[723.8,126.5],[725,124],[726.2,121.5],[727.3,119.7],[728.5,119],[729.7,119.7],[730.8,121.5],[732,124]],"c":"accent","w":1.8},{"t":"arrow","p":[730,124,742,124],"c":"accent","w":1.8,"head":7},{"t":"poly","pts":[[662,146],[663.2,148.5],[664.3,150.3],[665.5,151],[666.7,150.3],[667.8,148.5],[669,146],[670.2,143.5],[671.3,141.7],[672.5,141],[673.7,141.7],[674.8,143.5],[676,146],[677.2,148.5],[678.3,150.3],[679.5,151],[680.7,150.3],[681.8,148.5],[683,146],[684.2,143.5],[685.3,141.7],[686.5,141],[687.7,141.7],[688.8,143.5],[690,146],[691.2,148.5],[692.3,150.3],[693.5,151],[694.7,150.3],[695.8,148.5],[697,146],[698.2,143.5],[699.3,141.7],[700.5,141],[701.7,141.7],[702.8,143.5],[704,146],[705.2,148.5],[706.3,150.3],[707.5,151],[708.7,150.3],[709.8,148.5],[711,146],[712.2,143.5],[713.3,141.7],[714.5,141],[715.7,141.7],[716.8,143.5],[718,146],[719.2,148.5],[720.3,150.3],[721.5,151],[722.7,150.3],[723.8,148.5],[725,146],[726.2,143.5],[727.3,141.7],[728.5,141],[729.7,141.7],[730.8,143.5],[732,146]],"c":"accent","w":1.8},{"t":"arrow","p":[730,146,742,146],"c":"accent","w":1.8,"head":7},{"t":"text","p":[640,236],"s":"stimulated emission","c":"ax","size":11},{"t":"text","p":[380,264],"s":"photons drawn as waves; the dot indicates the level occupied after the process","c":"muted","size":10}]}
---
Einstein’s three processes for a two-level atom. In absorption a photon disappears and the atom goes up; in spontaneous emission the atom comes down and emits a photon in any direction; in stimulated emission an incoming photon causes the descent, and two identical photons come out.
:::

## The inversion {#inversione}

To obtain a laser one has to turn the situation round, with more atoms in the high level than in the low one: this is **population inversion**. Heating falls short, because even at infinite temperature the populations could at most become equal. One needs a process out of equilibrium, **pumping**, which brings energy to the atoms with flashes of light, electric discharges or chemical reactions, and one needs a level that lives long enough to accumulate excited atoms, called **metastable**.

The Rael laser uses a crystal of yttrium aluminium garnet doped with neodymium ions, lit by laser diodes. The ions climb to a high level and slide in a few billionths of a second onto a metastable level, which lives about a quarter of a millisecond. The jump from that level to an intermediate one, itself almost empty, emits infrared at 1064 nanometres; a second crystal doubles its frequency, and out comes green at 532. Two mirrors, one of which lets out a small part of the light, send the photons back and forth through the crystal: only those travelling along the axis are amplified for long, and the beam that comes out is narrow and of a single colour.

## Few photons on the way back {#ritorno}

Tobia asks how much light comes back. Raimondo answers with a calculation that amazes him every time. A pulse contains hundreds of millions of billions of photons. The cloud scatters a small part of them, in all directions, and only the fraction that falls on the mirror of the telescope, half a metre wide, reaches the detector: from 70 kilometres away, some tens of photons per pulse, sometimes fewer. The detector is a photomultiplier, able to count photons one by one, and the filter in front of it lets through only a window of a tenth of a nanometre around 532: the light of the stars and of the auroras, spread over all the colours, is almost entirely turned away. The laser fires twenty pulses a second, and the station’s program adds up the echoes of thousands of pulses before drawing the profile of the night.

The ray is harmless to anyone who looks at it from the ground, because it goes up vertically and widens, but the opening on the roof has a switch that turns it off when one of the colony’s aircraft passes over the station. Raimondo also shows Tobia the glasses he wears when he adjusts the crystal, with lenses that absorb green and infrared: a laser beam reflected from a shiny surface can damage the retina in a fraction of a second.

## From the maser to the laser {#storia}

The first amplifier by stimulated emission did not use light. In 1954 Charles Townes, James Gordon and Herbert Zeiger, at Columbia University in New York, separated ammonia molecules in the upper state of a transition at 23.87 gigahertz and sent them into a resonant cavity: it was the **maser**, from the initials of microwave amplification by stimulated emission of radiation. On 16 May 1960, at the Hughes laboratories in California, Theodore Maiman got the first **laser** to work, with a small cylinder of ruby pumped by a spiral flash lamp, which emitted red light at 694.3 nanometres. In the following decades lasers entered disc players, optical fibres, eye surgery and measuring instruments like the one at Rael.

## The planet’s laser {#naturale}

Raimondo has a surprise for Tobia. On the roof there is also an infrared spectrometer that observes the upper atmosphere at the horizon. In the carbon-dioxide band around 10.4 micrometres, the light that arrives from the layers above seventy kilometres is more intense than their temperature would allow. Up there the light of the star pumps the carbon-dioxide molecules into an excited vibration level, and the air is so thin that collisions, which would tend to bring them back to equilibrium, are rare: the molecules stay in the high level for a long time, and part of the radiation comes out amplified by stimulated emission.

It is a natural laser, and the Earth knows it from close by. In 1981 Michael Mumma and his colleagues, observing Mars with an infrared spectrometer of extremely high resolution, found that the carbon dioxide of its upper atmosphere amplified the radiation at 10.4 micrometres instead of absorbing it; shortly afterwards the same phenomenon was seen on Venus. It is the same mechanism as that of industrial carbon-dioxide lasers, which cut steel plates with infrared beams around 10 micrometres. Tobia remarks that the atmosphere of his planet is made almost entirely of the gas of those lasers.

## Summary {#riassunto}

An atom exchanges photons with radiation by absorption, spontaneous emission and stimulated emission; in stimulated emission the new photon is identical to the one that provoked it, and the light is amplified. At thermal equilibrium the high level is always less populated than the low one, by a factor $e^{-\Delta E/kT}$, and absorption wins. A laser requires a population inversion, obtained by pumping energy out of equilibrium and exploiting a metastable level; two mirrors select the photons along the axis. Townes’ maser of 1954 and Maiman’s ruby laser of 1960 opened the way; the upper atmospheres of carbon dioxide of Mars, of Venus and of the planet are natural lasers.

## Check questions {#controllo}

::: esercizio The echo of the cloud [base]
An echo of the laser arrives 470 μs after the pulse. At what height is the cloud?
>>> soluzione
$h=ct/2=3.0\times10^8\times4.7\times10^{-4}/2\approx7.0\times10^4$ m, that is about 70 km.
:::

::: esercizio The population at equilibrium [medio]
For two levels separated by 2.33 eV, at the temperature of {{T|0}} K, what is the exponent $\Delta E/kT$? Use $k=8.617\times10^{-5}$ eV/K.
>>> soluzione
$2.33/(8.617\times10^{-5}\times{{T|0}})\approx{{x|0}}$; the ratio between the populations is about $10^{-{{ex|0}}}$.
:::

::: esercizio The photons of a pulse [avanzato]
A green pulse at 532 nm carries 0.10 J. How many photons does it contain?
>>> soluzione
A photon carries $1240/532\approx2.33$ eV, that is $3.73\times10^{-19}$ J; the photons are $0.10/3.73\times10^{-19}\approx2.7\times10^{17}$.
:::

::: esercizio The station’s filter [medio]
The filter lets through a window of 0.10 nm around 532 nm, while the diffuse light of the sky uniformly occupies, let us say, the 300 nm of the visible. By what factor does the filter reduce the background compared with a detector without a filter?
>>> soluzione
$300/0.10=3000$: the background is reduced about three thousand times, while the light of the laser passes almost entirely.
:::
