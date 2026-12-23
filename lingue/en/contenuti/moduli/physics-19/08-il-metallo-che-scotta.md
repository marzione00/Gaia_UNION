---
id: m08
titolo: The metal that burns to the touch
sottotitolo: Error discovered in the wreck of a transport vehicle, where the steel handle and the wooden bench, at the same temperature, seem one burning hot and the other barely lukewarm, on the difference between temperature and the sensation of heat, on the contact temperature and on the wrong signs that make calorimetry balances impossible
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: heat and temperature; thermal conduction; calorimetry and energy balance; specific heat and heat capacity
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraphs “Heat capacity, specific heat and changes of phase” and “Energy transfer: conduction, convection and radiation”
c-tw: (1100*34+310*Tc)/(1100+310)
c-ts: (1100*34+13600*Tc)/(1100+13600)
c-ta: (1100*34+24000*Tc)/(1100+24000)
---
## The handle and the bench {#relitto}

The Naufragium Orane is an old wheeled transport vehicle, abandoned on a gravel plain a few kilometres from {{colonia}} after an engine fault left it without cooling. Lukas Steiner goes in with Wanjiru Kamau to recover a pump that can still be used. Inside, the cabin is at the temperature of the air outside, {{Tc|0}} degrees; the two are wearing their suits, but they have taken off the thick gloves to work with their hands, in thin workshop gloves.

Lukas leans on the wooden bench of the cabin and feels it hot, bearable. Then he takes hold of the steel handle of the door and lets go of it at once, with a cry: it burns. His first thought is that the handle is hotter than the bench, perhaps heated by an engine left running. Wanjiru measures with the contact thermometer: both are at {{Tc|0}} degrees.

## The error: the hand as a thermometer {#errore}

Lukas’s error is common and ancient: mistaking the sensation of heat for temperature. The hand does not measure the temperature of what it touches. It measures, in a certain sense, its own temperature, that of the skin at the point of contact, which depends on how much heat reaches the skin and on how quickly it arrives.

When we touch an object hotter than the skin, heat passes by conduction from the object to the skin. An object that conducts well and has a large heat capacity per unit volume resupplies the contact surface with heat more quickly than the skin can carry it away with the blood, and the skin comes close to the temperature of the object. An object that conducts badly, instead, cools locally at the point of contact, because the heat that it gives up to the skin is not replaced from inside, and the skin stays cooler.

## The contact temperature {#contatto}

The physics of conduction makes it possible to turn the reasoning into numbers. When two bodies at different temperatures touch, the contact surface almost at once takes on an intermediate temperature, weighted by a property of each material called thermal effusivity, $e = \sqrt{k\rho c}$, which combines the conductivity, the density and the specific heat:

$$T_c = \frac{e_1 T_1 + e_2 T_2}{e_1 + e_2}.$$

Skin has an effusivity of about 1100 in the units of the International System; wood about 310, steel about 13,600, aluminium about 24,000. Neglecting the thin glove, with the skin at 34 °C and the objects at {{Tc|0}} °C the contact surface goes to about {{tw|0}} °C with the wooden bench and to about {{ts|0}} °C with the steel handle. Contact with an aluminium handle would reach about {{ta|0}} °C.

The bench and the handle are at the same temperature; the skin that touches them has two very different ones. Wood takes the skin to around the threshold of pain, bearable for a few seconds; steel takes it almost to its own temperature, and prolonged contact would cause a burn.

## The same error, the other way round {#contrario}

On Earth the same effect is felt the other way round. On a winter morning an iron railing seems much colder than a wooden bench, even though both are at the temperature of the air. Iron takes heat from the skin more quickly, and the skin cools more. Anyone who concludes from this that iron “is colder” makes Lukas’s error with the opposite sign.

Effusivity also explains why a tiled floor seems cold and a carpet warm, and why in the air of a sauna at a hundred degrees people can last a few minutes, while water at a hundred degrees causes very serious burns in an instant. Air has an extremely low effusivity, water a very high one.

## The handles of the colony {#maniglie}

The episode in the wreck has a practical consequence, of which Wanjiru Kamau reminds Lukas. Outside the modules, where everything is at {{Tc|0}} degrees, every surface that is touched with the hands ought to have a low effusivity. This is why the handles of the rovers, the handrails of the walkways and the grips of the colony’s tools are covered with cultivated wood or with a mycelium composite, while bare steel stays where nobody takes hold of it.

The same principle guides Arjun Pillai’s kitchen: the handles of the pots are of wood, and the pot holders are padded with fibres that trap a lot of air. A wet pot holder, instead, burns: the water that fills its pores has a much higher effusivity than air, and the heat of the pot reaches the hand in a moment. Among the colony’s cooks it is a rule learned quickly, almost always at one’s own expense.

## A second error: the signs {#segni}

Back in the modules, Lukas tells the episode to Arjun Pillai, who shows him another frequent error, this time on paper. A student mixes a kilogram of water at 80 °C with a kilogram of water at 20 °C, and writes the balance as an equality between two heats:

$$m c (80 - T_f) = m c (20 - T_f).$$

On solving it, an impossible equation is obtained. The problem is a sign. If we write the equality between the heat given up and the heat received, both have to be taken as positive: the first is $mc(80 - T_f)$, the second $mc(T_f - 20)$. If instead we write that the sum of the heats is zero, with the convention that heat received is positive, every term has to be written as final temperature minus initial temperature. Mixing the two ways of writing produces sign errors.

Arjun suggests an infallible check: in a mixture without changes of phase, the final temperature must lie between the lowest and the highest of the initial temperatures. A result outside that interval, or an equation with no solution, signals a wrong sign.

## Summary {#riassunto}

The sensation of hot or cold depends on the temperature of the skin at the point of contact, and so on how quickly heat passes between the skin and the object. The contact temperature is a mean of the two temperatures weighted by the effusivities, $e = \sqrt{k\rho c}$; metals have very high effusivities, wood and air very low ones. This is why a metal at the same temperature as wood seems hotter when both are hotter than the skin, and colder when they are colder. In calorimetry balances the signs have to be handled with a single convention, and the final temperature of a mixture must lie between the initial temperatures.

## Check questions {#controllo}

::: esercizio The railing in winter [base]
An iron railing and a wooden bench are at 0 °C. Which of the two has the lower temperature? Which seems colder, and why?
>>> soluzione
They have the same temperature. The iron seems colder because, with its much higher effusivity, it takes the skin to a contact temperature much closer to 0 °C.
:::

::: esercizio The sauna and the water [base]
Why can people stay for a few minutes in the air of a sauna at 90 °C, while a jet of water at 90 °C causes an immediate burn?
>>> soluzione
Air has an extremely low effusivity, and the skin in contact with it stays much cooler than the air; water, with an effusivity close to that of the skin, at once takes the skin to a temperature near its own.
:::

::: esercizio The correct balance [medio]
Solve correctly the balance of the mixture between a kilogram of water at 80 °C and a kilogram of water at 20 °C.
>>> soluzione
$mc(80 - T_f) = mc(T_f - 20)$, from which $T_f = 50$ °C, in the interval between 20 and 80 °C.
:::
