---
id: m06
titolo: What floats on lava
sottotitolo: Order-of-magnitude estimates on the edge of the lava lake, to decide which objects would float on molten rock and how much of them would stay out of it, how fast a block of basalt would sink in the viscous lava and how to design a measuring buoy that neither sinks nor capsizes
tipo: stima
livello: applica
minuti: 40
luogo: raro:lava
concetti: floating; immersed fraction; relative density; effective weight; terminal velocity of an immersed body; stability of floating
fonti: Book of the galaxy, chapter “Buoyancy and Archimedes”, paragraphs “Buoyant force and effective weight” and “Floating: the immersed fraction”; G. G. Stokes, “On the Effect of the Internal Friction of Fluids on the Motion of Pendulums”, Transactions of the Cambridge Philosophical Society 9 (1851)
c-fp: 100*600/2700
c-fb: 100*1500/2700
c-fs: (2700-600)*1*g/1000
c-vs: 2/9*300*g*0.1^2/1000*1000
c-ts: 10/(2/9*300*g*0.1^2/1000)/60
c-re: 2700*(2/9*300*g*0.1^2/1000)*0.2/1000
---
## The lava lake {#lago}

The lava lake is at the bottom of a crater a few hours from {{colonia}}: a disc of molten rock about fifteen metres wide, covered with a grey crust that cracks continually, letting orange strips be seen. From the edge, at a safe distance and in reflective suits, Leilani Kahale and Tamar Ben-David observe the lake with a thermal camera. The station would like to lower onto the lake a measuring buoy, with a thermometer and a gas sampler, and Leilani asks Tamar to estimate, before any design, what would float and what would sink.

## The density of lava {#densita}

The first figure is the density of the molten rock. A basaltic lava at the temperature of a lava lake, above one thousand degrees, has a density of about 2700 kg/m³, a little lower than that of the same rock when solid and compact, about 3000, because hot liquids are in general less dense than their solids. It is almost three times the density of water. By Archimedes’ principle, which holds for every fluid, everything less dense than 2700 kg/m³ floats on lava, and the immersed fraction is the ratio between the densities.

## What floats {#galleggia}

Tamar draws up a list. A block of pumice, mean density 600 kg/m³, would float with only {{fp|0}} per cent of its volume immersed: on lava pumice sits almost entirely out, like a cork on water. To push a cubic metre of pumice beneath the lava a force of about {{fs|1}} kilonewtons would be needed, the weight, on the planet, of more than two tonnes. The crust of the lake, full of gas bubbles, floats for the same reason; where it cools and loses its gas it becomes denser than the lava beneath, breaks up and sinks, and the lake renews its surface.

Many objects that sink on water would float: a brick, a sheet of glass, a sandstone pebble; a block of aluminium too, whose density is almost equal to that of lava, would stay almost suspended, if it did not melt first, at 660 degrees. Titanium, about one and two thirds times as dense as lava, would sink, and so would steel, copper, lead. An object that stays afloat on water, like a wooden crate, would float extremely high on lava, with a tiny fraction immersed, for the few seconds before catching fire.

Tamar notes that the idea, common in films, of a light object that sinks into lava as into water is wrong: lava is dense and viscous, and most common objects would stay on its surface, destroyed by the heat and untouched by the buoyant force.

## How fast a stone sinks {#affonda}

A block of solid basalt that falls from the edge of the crater sinks, because it is denser than the lava by about 300 kg/m³. But it sinks slowly, because lava is very viscous, hundreds of times more than honey: for a hot basaltic lava, Leilani suggests a viscosity of about a thousand pascal seconds. For a body so slow in a fluid so viscous Stokes’s law holds, derived in 1851 for spheres moving slowly in a fluid: the resistance is proportional to the velocity, and the terminal velocity is

$$v = \frac{2}{9}\,\frac{\Delta\rho\, g\, r^2}{\eta}.$$

For a block of radius 10 centimetres, the terminal velocity is about {{vs|1}} millimetres per second. The block would take about {{ts|0}} minutes to go down by ten metres. Tamar checks the assumption of Stokes’s law: the Reynolds number, with this velocity, is about {{re|3}}, much smaller than one, and the resistance really is dominated by viscosity.

The planet’s gravity, stronger than the Earth’s, speeds up the descent a little; but the quantity that decides everything is the viscosity. A lava that is colder and richer in silica may be millions of times more viscous, and a stone would stay suspended in it for years.

## The crust that renews itself {#crosta}

Observing the lake with the thermal camera, Tamar sees that the surface changes continually. Large plates of dark crust move slowly, collide, split along incandescent lines; at times the edge of a plate bends downwards and the whole plate slides beneath the surface, disappearing in a few minutes, while the lava that rises from below forms new crust. Leilani explains that it is buoyancy that drives this cycle. The newly formed crust, full of gas bubbles, is lighter than the lava and floats. As it cools, it contracts, loses part of its bubbles and becomes denser; when its mean density exceeds that of the lava beneath, a split is enough to make it sink.

In the lava lakes of the Earth, like the one that for years filled the summit crater of a volcano in Hawaii, volcanologists have observed and filmed the same sinking of the plates. For Tamar it is an example of a floating equilibrium that changes over time: a body floats as long as it stays less dense than the fluid, and a slow variation in its density may bring it, all of a sudden, past the threshold.

## The measuring buoy {#boa}

The design of the buoy follows from the estimates. The buoy has to float with a part out of the lava, where the instruments can work, and has to withstand the heat. Tamar proposes a shell of stainless steel coated with insulating ceramic, partly filled with a light, refractory material, with a mean density of 1500 kg/m³: it would float with about {{fb|0}} per cent of its volume immersed. The steel shell, by itself, would sink; the whole buoy floats because its mean density, steel and filling together, is lower than that of the lava. It is the same principle by which a steel ship floats, enclosing a large volume of air.

Then there is stability. The buoy carries its instruments high up, and a high centre of gravity would make it capsize. Tamar proposes a wide, low shape, like a doughnut, and a heavy ballast in the immersed part: the centre of gravity drops below the centre of buoyancy, and a wave of the lava, or a crust knocking against it, would tend to right it. Leilani approves, with one objection: the crust that forms around the buoy will increase its mass, and the buoy will sink little by little; it will be necessary to calculate how large a load of crust it can bear before vanishing beneath the surface.

## The uncertainties {#incertezze}

Tamar’s estimates rest on uncertain numbers. The density of lava depends on its composition, on the temperature and on the gas bubbles that it contains: a lava rich in gas, just risen, may be much lighter. The viscosity is the most uncertain number, and may change by a factor of ten with a few tens of degrees of temperature. But the order of magnitude is robust: almost everything floats, little sinks, and what sinks does so extremely slowly.

## Check questions {#controllo}

::: esercizio Pumice on lava and on water [base]
A block of pumice of density 800 kg/m³ floats on the water of the colony’s pool and on lava. In which of the two cases is more of it out, and by how much?
>>> soluzione
On water, at 968 kg/m³, the immersed fraction is about 83 per cent; on lava, at 2700 kg/m³, about 30 per cent. On lava the pumice emerges by 70 per cent of its volume, against 17 on water.
:::

::: esercizio A larger block [medio]
A block of basalt of radius 20 centimetres falls into the same lava. With what velocity does it sink, by Stokes’s law?
>>> soluzione
The velocity grows with the square of the radius: when the radius doubles, it becomes four times as great, about $4 \times {{vs|1}}$ mm/s.
:::
