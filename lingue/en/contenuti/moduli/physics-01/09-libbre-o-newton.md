---
id: m09
titolo: Pounds or newtons
sottotitolo: A fallen lander, a lost probe and an aeroplane without fuel, three stories of the same mistake with units
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: unit conversion; physical quantities and units of measurement; dimensional analysis; traceability of measurements
fonti: Mars Climate Orbiter Mishap Investigation Board, Phase I report, NASA (10 November 1999); Final report of the Board of Inquiry into Air Canada Boeing 767 C-GAUN accident, Gimli, Manitoba, July 23, 1983 (1985); Book of the galaxy, chapter “Measurements, units and uncertainty”
c-lbf: 4.448
c-ff: 1/lbf
c-dv: 12
c-dvw: dv/lbf
c-kg: 0.803
c-lb: 1.77
c-fac: 0.4536*lb/kg
---
## The wreck {#relitto}

To the west of the colony, in a field of dark stones, lie the remains of a cargo lander that crashed shortly after the arrival of the first crew. The crates of food and tools were scattered over hundreds of metres; nobody was hurt, because the lander had no pilot. Ivo Marchetti, who was a boy then, remembers that for days people in the colony talked of an engine failure. The inquiry, which can be read today in the laboratory register, found another cause.

## What happened {#cosa}

The lander was descending with a guidance program that, at every instant, calculated how long to fire the engines to brake. The program received from a second program, written by another supplier, the table of the thrust of the engines as a function of the opening of the valves. The specification of the interface between the two programs asked for the thrust in newtons. The supplier of the engines, used to working with English units, delivered the table in pounds-force, without indicating it in the file.

One pound-force is about {{lbf|3}} newtons. The guidance program interpreted every value as if it were in newtons, and believed that the engines were {{lbf|2}} times less powerful than they were. To brake, the program fired the engines for longer than necessary. But the engines were in reality more powerful, and the lander, instead of settling gently, was first slowed down too much, then, with the tanks almost empty, left to fall the last metres. With the gravity of the planet, {{g|2}} metres per second squared, a fall of a few tens of metres was enough to destroy it.

## Why the mistake was plausible {#plausibile}

Neither of the two suppliers had made a mistake in a calculation. Each program, checked by itself, worked. The mistake lay at the meeting point, in the interface, where a number passed from one group of people to another without its unit. A number without a unit seems complete, and everyone reads it with the units they are used to. The module on the meaning of measurement had said it in the abstract: the number by itself is without physical meaning. The wreck says it in the concrete.

## Two precedents on Earth {#terra}

The mistake of the lander has two famous precedents, which the first crew knew and which even so were not enough to avoid it.

On 23 September 1999 NASA’s Mars Climate Orbiter probe disappeared while it was firing its engine to enter orbit around Mars. The commission of inquiry established that a program used on the ground calculated the impulses of the small correction firings in pound-force seconds, while the specification asked for newton seconds, that is a value {{lbf|2}} times as large. The small errors accumulated over nine months of travel: the probe was to pass 226 kilometres from the surface, and passed at about 57, where the atmosphere destroyed it. The commission stressed that the problem had also been one of checking: there had been signals of the anomaly, and nobody had followed them right to the end.

On 23 July 1983 an Air Canada Boeing 767, flight 143 from Montreal to Edmonton, ran out of fuel at an altitude of 41,000 feet. Canada was changing over to the metric system and that aeroplane, which was new, measured its fuel in kilograms, while the rest of the fleet used pounds. To calculate the fuel to be added, the staff multiplied the litres in the tanks by the factor {{lb|2}}, the mass in pounds of a litre of fuel, instead of {{kg|3}}, the mass in kilograms, and treated the result as kilograms. The aeroplane left with about half of the fuel it needed. The pilots managed to glide to an old air base at Gimli, in Manitoba, and landed without casualties.

## The correction {#correzione}

The colony’s commission wrote four rules, which today hang in Nora Lindqvist’s laboratory and in the instrument workshop.

1. Every number that passes from one group to another, in a file, in a table or by word of mouth, carries its unit with it. A table without units in the headings is rejected.
2. The interfaces between programs use the units of the International System, and the specification says so for every quantity. Conversions, if they are needed, are done at a single point and are checked with a known numerical example.
3. Every important result is checked with an independent estimate of the order of magnitude. The lander’s program believed that the engines could lift a mass {{lbf|2}} times smaller than the one the supplier declared in words: an engineer who had compared the two numbers would have seen the difference.
4. An anomaly that is small but unexplained is never ignored. It is followed to its cause, even when the schedule is tight.

The second rule also has a version for those who write programs: many languages allow a unit to be associated with every quantity, and a compiler that knows dimensions refuses to add newtons and pounds-force, as the dimensional check of the first chapter refused to add metres and seconds.

## Check questions {#controllo}

::: esercizio The fuel factor [base]
The Air Canada staff multiplied the litres by 1.77 instead of 0.803 and treated the result as kilograms. By what factor did they overestimate the fuel on board?
>>> soluzione
The result was in pounds, read as kilograms. The ratio between the value calculated and the true one is $1.77/0.803 \approx 2.2$: the fuel on board was overestimated about 2.2 times, that is by the ratio between pounds and kilograms.
:::

::: esercizio The thrust of the lander [base]
An engine of the lander has a thrust of 2000 pounds-force. What is it in newtons? What value would the guidance program have used, reading the number as newtons?
>>> soluzione
$2000 \times {{lbf|3}} \approx 8900$ N. The program would have used 2000 N, about {{lbf|2}} times less than the true thrust.
:::

::: esercizio The missing rule [medio]
In the case of the lander, which of the four rules would probably have avoided the accident at the least cost? Give reasons for the answer.
>>> soluzione
The first: a table heading with the unit “lbf” would have made the mistake visible to anyone reading the file, before any calculation. The other rules might have discovered it later, with more work.
:::
