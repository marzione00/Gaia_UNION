---
id: m07
titolo: Boiling does not mean a hundred degrees
sottotitolo: A mistake noted in the register of the lighthouse of {{pianeta}}, where the cabin is kept at half a bar: the instruments boiled for ten minutes at 81 degrees, the flame turned up to heat boiling water further, and how an idea that seems obvious is corrected
tipo: errore
livello: base
minuti: 30
luogo: sito:faro
concetti: boiling and external pressure; Clausius-Clapeyron equation; latent heat; heating and cooling curves
fonti: Centers for Disease Control and Prevention, Making Water Safe in an Emergency, recommendations on boiling at altitude; W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; Book of the galaxy, chapter “States of matter and transitions”, sections “Boiling” and “Common mistakes”
---
## The note {#annotazione}

The lighthouse that marks the landing strip of {{colonia}} is a tower with a small habitable cabin at the top, where a keeper lives by turns. To lighten the structure, the cabin is kept at half a bar, with oxygen-enriched air, at forty per cent, so that the partial pressure of the oxygen stays the Earth’s, about two tenths of a bar. One evening the keeper, who has a cut on one hand, decides to sterilise the tweezers and a pair of scissors before dressing it. The instruments go into a pan of water, which is brought to the boil, and are left to boil for ten minutes, as is taught on Earth. Then the register receives a note: “Instruments boiled ten minutes at a hundred degrees.”

## Where the mistake lies {#errore}

The water in the pan really was boiling, but at a temperature well below a hundred degrees. A liquid boils when its vapour pressure equals the external pressure, and a hundred degrees is the temperature at which the vapour pressure of water is one atmosphere. At half a bar, the vapour pressure of water reaches the pressure of the cabin much earlier, at about 81 degrees. The keeper confused a phenomenon, boiling, with a temperature, the one at which boiling takes place on Earth at sea level.

The calculation is done with the Clausius–Clapeyron equation, starting from the normal boiling temperature:

$$\frac{1}{T} = \frac{1}{373.15} - \frac{8.314}{40{,}700}\,\ln\frac{0.50}{1.013} \approx 0.002824\ \text{K}^{-1} ,$$

that is, $T \approx 354$ kelvins, about 81 degrees. The water tables give 81.3.

## What changes {#conseguenze}

Nineteen degrees less is more than a detail. The speed at which heat kills bacteria grows enormously with temperature, and at 81 degrees some resistant microorganisms survive much longer than at a hundred. On Earth too the health authorities take altitude into account: to make water safe to drink, they recommend boiling it for one minute at sea level and for three minutes above two thousand metres, where water boils at about 93 degrees. For surgical instruments, moreover, boiling is insufficient even at sea level, and hospitals use autoclaves, in which steam at about two bars reaches 121 degrees.

The keeper ran a small risk, because the wound was superficial. The note, however, was wrong, and anyone reading it would have believed in a temperature that the pan had never reached.

## The second mistake {#fiamma}

On the same page the keeper had noted another idea: next time, to heat the water further, the ring would be turned up to maximum. But once water is boiling, its temperature stays fixed at the boiling temperature, whatever the power of the ring. The extra heat serves only to vaporise the water faster: the pan empties sooner, and the temperature stays at 81 degrees. To heat water beyond its boiling temperature the pressure has to be increased, as a pressure cooker does, keeping the steam shut in until the pressure rises and with it the boiling temperature.

## A common-sense check {#buonsenso}

Kaito Shimizu uses the lighthouse note in class, and asks how the keeper could have noticed the mistake alone. The simplest answer is a thermometer, which was there in the first-aid box. But even without instruments there were clues: pasta cooked in the lighthouse stays firm much longer than in the colony, and tea made with water that has just boiled can be drunk almost at once. Anyone who knows the mountains knows it: high-altitude huts use pressure cookers precisely because at four thousand metres water boils at about 87 degrees, and food cooks slowly.

## The same mistake in the open {#aperto}

On {{pianeta}}, in the open, the mistake would become extreme. At an outside pressure of about twenty-two millibars, water boils at about 19 degrees. A pan of water taken outside, if it did not freeze at once, would boil at a temperature in which one can put one’s hand. In these conditions boiling no longer guarantees heat, sterility or cooking.

## The correction in the register {#correzione}

Beneath the keeper’s note, the person in charge of safety has added three lines. The boiling temperature depends on the pressure: in the lighthouse cabin it is about 81 degrees, in the colony, at one bar, about a hundred. A higher flame makes the water evaporate faster, without heating it further. To sterilise the instruments use the portable autoclave in the emergency box, which reaches 121 degrees even in the lighthouse.

## Why the cabin is at half a bar {#cabina}

Kaito also explains why people live at half a bar in the lighthouse. A cabin at lower pressure pushes less on its walls, and the tower can be lighter; moreover, on going out in a reduced-pressure suit, the passage from the cabin to the suit is shorter, because the body has less dissolved nitrogen to get rid of. The price is air richer in oxygen, which makes materials more flammable. Space engineers have known it since 1967, when a fire, during a ground test in an Apollo capsule full of pure oxygen at a pressure above the outside one, killed three astronauts. Since then cabins with enriched oxygen have used carefully chosen materials and moderate fractions of oxygen, such as the forty per cent of the lighthouse. This is why the lighthouse ring is electric, and the emergency box contains an autoclave with a heating element instead of a burner.

## Questions {#esercizi}

::: esercizio The cabin at 0.7 bars [base]
Another cabin is kept at 0.70 bars. With the Clausius–Clapeyron equation and an enthalpy of vaporisation of 40.7 kilojoules per mole, at what temperature does water boil?
>>> soluzione
$1/T = 1/373.15 - (8.314/40{,}700)\ln(0.70/1.013) \approx 0.0026799 + 0.0000755 = 0.0027554$, that is, $T \approx 362.9$ kelvins, about 90 degrees.
:::

::: esercizio The ring at maximum [base]
Under a pan of boiling water in the lighthouse the ring goes from 500 to 1000 watts. What happens to the temperature of the water and to the rate at which it evaporates?
>>> soluzione
The temperature stays about 81 degrees; the water evaporates twice as fast, because double the heat goes entirely into vaporisation.
:::
