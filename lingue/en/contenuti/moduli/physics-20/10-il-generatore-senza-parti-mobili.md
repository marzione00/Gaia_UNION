---
id: m10
titolo: The generator without moving parts
sottotitolo: Instrument studied on the radioisotope generator of a fallen probe, a heat engine without pistons or turbines that turns the heat of plutonium into electricity with the Seebeck effect, on its efficiency compared with Carnot’s, on the waste heat that the fins have to dispose of and on the slow decline of its power
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: heat engines and efficiency; Carnot cycle; entropy production and quality of energy; second law
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraph “Cycles, engines, refrigerators and heat pumps”; NASA, fact sheet on the MMRTG generator (2020)
c-ec: (1-400/800)*100
c-fr: 6/((1-400/800)*100)*100
c-dec: 100*2^(-20/87.7)
c-sc: 2000-110
---
## The probe Rase {#sonda}

The Bolis Rase is a scientific lander that arrived on the planet many years before the colony, with a small robotic arm and a weather station. It landed badly, on a slope of sand, and its wheels never managed to move; but for years it went on transmitting data from the point where it was stuck, powered by a generator that had no need of the light of the star. When the colony found it again, the generator was still warm.

Tendai Moyo takes Fatou Ndiaye there to show her a heat engine very different from those of the power station: a dark cylinder with long fins, without a single part that moves.

## The heat of plutonium {#plutonio}

The heart of the generator is a stack of small blocks of plutonium-238 oxide, a radioactive isotope that decays by emitting alpha particles. The particles stop at once in the material itself and heat it. Plutonium-238 has a half-life of about 88 years, and its thermal power falls slowly: it is a source of heat that is stable for decades.

Generators of this type have for more than half a century powered the probes from Earth that work far from the Sun or in dark places. The two Voyager probes, launched in 1977, still have on board their radioisotope generators, which power the instruments still switched on at the edges of the solar system. The generator used by the most recent Martian rovers contains about 4.8 kilograms of plutonium oxide, which at the beginning produce about 2000 watts of heat; the electrical power, at the beginning of the mission, is about 110 watts. The generator of the Bolis Rase is of a similar size.

## The Seebeck effect {#seebeck}

The heat becomes electricity thanks to an effect discovered in 1821 by the German physicist Thomas Johann Seebeck. If two different conductors are welded together at two points, and the two junctions are at different temperatures, an electric voltage arises in the circuit. It is the same principle as that of the thermocouples used as thermometers; here there are hundreds of couples, made of semiconductors chosen to give higher voltages, connected in series.

One junction of each couple is in contact with the hot reservoir, the plutonium; the other with the fins, which give up heat to the surroundings. The electric charges, driven by the difference in temperature, move from the hot side to the cold one and make the current flow in the external circuit. The generator is a heat engine in every respect: it receives heat from a hot reservoir, turns part of it into electrical work and gives up the rest to a cold reservoir.

## The efficiency {#rendimento}

The efficiency of the generator is about 6 per cent: of the 2000 watts of heat, only 110 become electricity. Fatou finds the number disappointing, and asks whether it depends on the temperature of the junctions.

Tendai answers that in part it does. To fix ideas, if the hot junction were at about 800 K and the cold one at about 400 K, the Carnot efficiency would be {{ec|0}} per cent, and the generator would obtain about {{fr|0}} per cent of it. The rest of the loss is due to the material: in semiconductors heat also passes by simple conduction from the hot side to the cold one, without producing current, and the current itself dissipates energy by heating the conductors. They are irreversible processes, which produce entropy. Finding materials that conduct electricity well and heat badly is the main challenge for those who design these generators.

The advantage of the generator lies elsewhere. It has no moving parts that wear out, does without the light of the star and works by day and by night, in the heat and in the cold, for decades. For a distant probe reliability counts more than efficiency.

## The fins {#alette}

Of the 2000 watts of heat, about {{sc|0}} have to be disposed of by the fins. In space the fins radiate towards the cold sky; on a planet with an atmosphere they also give up heat by convection. On the colony’s planet the air is so thin that convection carries away very little, and the probe’s fins work almost by radiation alone, like the radiators of the power station. The second law is inflexible: a heat engine that cannot dispose of its waste heat warms up until the difference in temperature between the junctions disappears, and with it the current.

## A more efficient converter {#asrg}

Fatou asks whether a Stirling engine could not be put in place of the semiconductor couples. Tendai answers that on Earth people have tried. Between 2000 and 2013 NASA developed a radioisotope generator with a Stirling engine, which was expected to obtain the same electrical power with about a quarter of the plutonium, thanks to a much higher efficiency. The programme was suspended before flight, partly because of doubts about the reliability of moving parts that have to work without maintenance for decades.

The choice shows a compromise typical of design. A more efficient converter brings the generator closer to the Carnot limit and saves precious fuel; a converter without moving parts wastes more heat, but does not break. For a probe that nobody will ever be able to repair, the second often weighs more than the first.

## The decline {#declino}

The power of the generator falls over time for two reasons. The first is the decay of the plutonium: after twenty years, the thermal power has dropped to about {{dec|0}} per cent of its initial value. The second is the ageing of the semiconductor couples, which slowly degrade at high temperatures. For the generators of the Martian rovers the electrical power falls by a few per cent every year, more than it would because of the decay alone.

The Bolis Rase transmitted its last data when the power dropped below the minimum needed by the radio. The heat of the plutonium, however, continues: the generator is still warm, and will be for centuries.

## Summary {#riassunto}

A radioisotope generator turns the heat of the decay of plutonium-238 into electricity with the Seebeck effect, discovered in 1821: two different conductors with their junctions at different temperatures generate a voltage. It is a heat engine without moving parts, which receives heat from a hot reservoir, produces electrical work and gives up the rest to the fins. Its efficiency, about 6 per cent, is a modest fraction of Carnot’s, because in semiconductors heat also passes by conduction and the current dissipates energy. Its merit is reliability for decades, with no need of light. The power falls with the decay of the plutonium and with the ageing of the materials.

## Check questions {#controllo}

::: esercizio The heat of the fins [base]
A generator receives 2000 W from the plutonium and supplies 110 W of electricity. How much thermal power do the fins give up?
>>> soluzione
$2000 - 110 = 1890$ W.
:::

::: esercizio Halving [medio]
With a half-life of 88 years, what fraction of the initial thermal power is left after 44 years?
>>> soluzione
$2^{-44/88} = 2^{-1/2} \approx 0.71$: about 71 per cent.
:::

::: esercizio The generator in the cold [medio]
Why would the same generator produce a little more electricity on a cold planet than on a hot one?
>>> soluzione
On a cold planet the fins, and so the cold junctions, are at a lower temperature. The difference in temperature between the junctions grows, and with it both the Carnot efficiency and the voltage produced.
:::
