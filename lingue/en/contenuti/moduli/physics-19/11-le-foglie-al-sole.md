---
id: m11
titolo: The leaves in the sun
sottotitolo: Dialogue in the greenhouses between the cooling engineer and the student, who does not understand how the planet’s plants survive at eighty-six degrees under the light of the star, and discovers with her the energy balance of a leaf, the part played by convection in dense air, cooling by transpiration and Robert Wood’s experiment on how greenhouses really work
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:serre
concetti: convection; latent heat and phase changes; heat radiation; thermal inertia
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraph “Energy transfer: conduction, convection and radiation”; R. W. Wood, “Note on the theory of the greenhouse”, Philosophical Magazine 17 (1909); the dialogue is invented
c-pv: 10^(8.07131-1730.63/(233.426+Tc))*0.13332
c-xv: 10^(8.07131-1730.63/(233.426+Tc))*0.13332/(pPa/1000)*100
c-dl: 300/(2*60)
c-de: 300/(2*15)
c-ev: 300*3600/2.29e6
---
## The scene {#scena}

The Domus vitreae Ismar are two long galleries with transparent roofs, half an hour’s walk from {{colonia}}, where the colony’s botanists grow the planet’s plants in order to study them: tufted grasses, rosette ferns, low shrubs with purplish leaves. The greenhouses contain the air outside, at its own pressure and its own temperature; the roof serves to shelter the plants from storms and dust. Lukas Steiner goes there with Wanjiru Kamau, who is checking the fans and the screens of the roof, and in front of a row of ferns he asks the question that has been tormenting him since he arrived.

## The dialogue {#dialogo}

**Lukas.** How do these plants manage to live at eighty-six degrees? On Earth a leaf that hot would be cooked.

**Wanjiru.** Their proteins and their membranes are made to work at these temperatures, and that is a question for the biologists. I can explain something else to you, which is physics: why the leaf, under the light of the star, stays close to the eighty-six degrees of the air instead of rising towards a hundred.

**Lukas.** Why should it be hotter than the air?

**Wanjiru.** Because it absorbs light. Beneath the clouds, at midday, the light that reaches the leaves brings a few hundred watts per square metre, and the leaf absorbs most of it. That energy has to get out, otherwise the leaf heats up more and more. It is a balance: the leaf settles at the temperature at which the energy that it loses equals the energy that it receives.

**Lukas.** And how does it lose it?

**Wanjiru.** In three ways. By radiation, like every hot body, towards the things around it; by convection, giving up heat to the air that brushes it; by transpiration, making water evaporate from its pores. Here radiation counts for little, because everything around it is almost at its own temperature. That leaves convection and evaporation.

**Lukas.** Convection in this air must be extremely strong.

**Wanjiru.** It is. The planet’s air is fifteen times denser than the Earth’s, and every cubic metre that passes over the leaf carries away much more heat. For a leaf in a little wind, here, the exchange coefficient is around 60 W/(m²·K), against the 15 of a leaf on Earth in similar conditions. If a leaf absorbs 300 W/m² and gives them up by convection from both its faces, it settles above the air by about {{dl|1}} degrees. On Earth the same leaf would heat up by about {{de|0}} degrees above the air.

**Lukas.** So the dense air keeps the leaves almost at its own temperature.

**Wanjiru.** Exactly, for better and for worse. In the sun the leaves stay almost as cool as the air; to go below its temperature they have only one means, the evaporation of water.

**Lukas.** Like sweat.

**Wanjiru.** Just like sweat. Every gram of water that evaporates carries away about 2.3 kJ, its latent heat at this temperature. To dispose of all the 300 W/m² by evaporation alone, a leaf would have to lose about {{ev|2}} kilograms of water per square metre every hour, an enormous quantity. Plants transpire much less, and transpiration helps, but most of the work is done by convection.

**Lukas.** And does water evaporate easily, here? The air is so dense.

**Wanjiru.** That’s a good question, because there are two competing effects. At eighty-six degrees water has a high vapour pressure, about {{pv|0}} kPa, and the air near a wet surface can hold a lot of vapour: about {{xv|1}} per cent of the molecules. On the other hand, in a dense gas the molecules of water diffuse more slowly, because they collide more often: the diffusion coefficient is inversely proportional to the pressure. The two effects partly compensate each other. The result is that the planet’s leaves do transpire, but less effectively than their temperature would suggest.

**Lukas.** And the roof of the greenhouses? Doesn’t it heat them as a greenhouse does on Earth?

**Wanjiru.** It would, if we didn’t ventilate. But I’ll tell you something that many people don’t know about how a greenhouse works. People usually think that the glass traps the infrared: it lets the light in, and holds back the radiation emitted by the hot ground. In 1909 the American physicist Robert Wood built two small identical greenhouses, one covered with glass and the other with rock salt, a crystal that is transparent to the infrared. The two greenhouses warmed up almost in the same way.

**Lukas.** So the glass doesn’t matter?

**Wanjiru.** It matters little. According to Wood, a greenhouse warms up above all because the roof prevents the hot air from rising and being replaced by cooler air: it blocks convection. The debate on the details of the experiment has gone on to the present day, but the basic idea holds. For our greenhouses it is good news: it is enough to open the slits along the ridge and switch on the fans for the air inside to stay at the temperature of the air outside.

**Lukas.** And the planet’s greenhouse effect? Is that convection too?

**Wanjiru.** No, that really is radiation: the name it carries is misleading precisely because greenhouses work in another way. In the atmosphere no roof blocks the air, and it is gases such as carbon dioxide and water vapour that absorb the infrared emitted by the ground. But that is a story for another day.

## What remains {#bilancio}

The dialogue shows that the temperature of a leaf is the result of an energy balance: the energy absorbed from the light is given up by radiation, by convection and by evaporation. In dense air convection dominates, and keeps the leaves very close to the temperature of the air. Evaporation is the only way to go below that temperature, thanks to the latent heat of water. Greenhouses, as Wood showed, warm up above all because they block convection.

## Check questions {#controllo}

::: esercizio The weaker wind [base]
If the wind drops and the exchange coefficient goes down from 60 to 30 W/(m²·K), by how much does the leaf heat up above the air, with 300 W/m² absorbed?
>>> soluzione
Twice as much: about 5 degrees, because the difference in temperature is inversely proportional to the exchange coefficient.
:::

::: esercizio The water of a tuft [medio]
A tuft of grass transpires 20 grams of water in one hour. How much cooling power does it obtain on average?
>>> soluzione
$P = mL/t = 0.020 \times 2.3 \times 10^6/3600 \approx 13$ W.
:::

::: esercizio Wood’s rock salt [medio]
Why did Wood choose rock salt to cover the second greenhouse?
>>> soluzione
Rock salt is transparent to the infrared, unlike glass. By comparing the two greenhouses, Wood could separate the effect of the trapping of the infrared from that of the roof that blocks convection.
:::
