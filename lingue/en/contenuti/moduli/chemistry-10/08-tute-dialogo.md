---
id: m08
titolo: Why suits are stiff
sottotitolo: A dialogue at the camp of an expedition on {{pianeta}} between the airlock engineer and a trainee who would like to breathe compressed outside air, with the partial pressures of oxygen, nitrogen and carbon dioxide as arguments
tipo: dialogo
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: partial pressures and mole fractions; Boyle's law; ideal gas equation of state; orders of magnitude
fonti: US Navy, U.S. Navy Diving Manual, revision 7, Naval Sea Systems Command, 2016, chapters 2, 3 and 15; P. B. Bennett, D. H. Elliott (ed.), The Physiology and Medicine of Diving, 4th edition, Saunders, 1993, chapters on narcosis, on oxygen toxicity and on the high pressure nervous syndrome; Book of the galaxy, chapter “Gases and the gaseous state”, box “The diver’s partial pressures”
c-pco2: pBar*co2
c-co2p: 100*co2
c-o2a: 0.16/pBar*100
c-o2b: 1.4/pBar*100
---
## The scene {#scena}

An expedition from the colony has set up camp on a headland, to repair an antenna damaged by a storm. The tents are modules pressurised to the colony’s pressure, and to go out one has to put on the rigid suits, heavy and uncomfortable, with their cylinders. In the evening, in the common module, Viggo, a trainee in his first month, massages his shoulders and complains to Hamid Rostami, the engineer who leads the expedition.

## The dialogue {#dialogo}

**Viggo.** These suits weigh as much as I do. On Earth divers go down to a hundred and fifty metres with a wetsuit and a cylinder. Out here the pressure’s the same as a hundred and fifty metres down. Why don’t we use a mask and a cylinder of compressed air too?

**Hamid.** That’s a good question, and the answer lies entirely in partial pressures. Let’s start with the colony’s air. If you breathed it at the outside pressure, about {{pBar|0}} bars, how much oxygen would you be breathing?

**Viggo.** The colony’s air has 21 per cent oxygen. At the outside pressure that would be about three and a half bars of oxygen.

**Hamid.** The human body is made for about two tenths of a bar. Above a bar and a half, oxygen becomes toxic to the nervous system, and causes convulsions within minutes. Three and a half bars would kill you before you got to the antenna.

**Viggo.** Then we just have to dilute the oxygen. A cylinder with less of it.

**Hamid.** How much less? Let’s do the sum. The partial pressure of the oxygen has to stay between about 0.16 bars, below which you feel ill, and 1.4. At the outside pressure?

**Viggo.** The mole fraction is the partial pressure divided by the total. Between {{o2a|1}} and {{o2b|1}} per cent oxygen. A mixture with 2 or 3 per cent.

**Hamid.** And the rest of the cylinder?

**Viggo.** Nitrogen, as in air.

**Hamid.** At fifteen bars of nitrogen? Divers on Earth feel nitrogen narcosis at three or four bars: a drunkenness that confuses your judgement. At fifteen bars you lose consciousness. That’s why divers who go down to those depths breathe mixtures of helium and oxygen: helium has no appreciable narcotic effects.

**Viggo.** Then helium and oxygen. Problem solved.

**Hamid.** Not yet. If you breathe a mixture at sixteen bars, the gas dissolves in your blood and tissues in proportion to its partial pressure. When you come back into the module, at one bar, that gas has to get out. If it comes out too fast, it forms bubbles, like a fizzy drink opened suddenly. After a day spent at that pressure, divers on Earth stay in a decompression chamber for many days before going back to the surface.

**Viggo.** Every trip outside would take a week of decompression.

**Hamid.** And the team would live permanently in a chamber at sixteen bars, with helium that makes you talk in a squeaky voice and chills you, because it conducts heat better than air. There’s also a limit beyond which helium itself causes trouble: at pressures like these many divers show tremors and nervous disturbances.

**Viggo.** And the outside air?

**Hamid.** It has about {{pco2|2}} bars of carbon dioxide. On Earth half a hundredth of a bar is already the limit for a working day. No mask would filter it for long enough.

**Viggo.** So the rigid suit keeps the colony’s pressure inside, and I breathe normal air at one bar, as in here.

**Hamid.** Exactly. The suit bears the difference in pressure instead of your body. It’s heavy, but it lets you go out and come back in twenty minutes, without decompression.

## The sum of the pressures {#conto}

| Gas breathed at {{pBar|0}} bars | Fraction | Partial pressure | Effect |
|---|---|---|---|
| oxygen of the colony’s air | 21% | about 3.4 bars | toxic within minutes |
| nitrogen of the colony’s air | 78% | about 12.5 bars | severe narcosis |
| oxygen of a mixture with helium | 2-3% | 0.3-0.5 bars | breathable |
| carbon dioxide of the outside air | {{co2p|1}}% | {{pco2|2}} bars | lethal |

## What remains {#resta}

That same evening Viggo writes in his notebook that a breathable mixture is judged by partial pressures, much more than by percentages, and that at sixteen bars the percentages of the Earth’s air become poison. Hamid adds a line: Dalton’s law decides the safety rules of every trip outside.

## After the dialogue {#dopo}

Back at the camp tent, Hamid shows Viggo the inside of a rigid suit opened for maintenance. The shell is a composite of fibres and resin, a few centimetres thick, with sealed joints at the shoulders, elbows and knees that allow it to bend without changing the inner volume. Inside, the air is the colony’s, at one bar. A small compressor and a cartridge of lithium hydroxide renew the air for eight hours, and an oxygen sensor monitors the partial pressure. Outside, the difference of fifteen bars pushes on every square centimetre of the shell with the force of a fifteen-kilogram mass: this is why a soft glove would be impossible, and the suit’s hands are articulated grippers, worked by the wearer’s fingers through levers. Viggo asks whether it would be simpler to adapt the body to the outside air. Hamid recalls that even the most expert divers, with mixtures of helium and oxygen, seldom go below a few hundred metres, that is, a few tens of bars, and take days to come up again: for a working shift, the rigid shell remains the safest solution.

## Questions {#esercizi}

::: esercizio The right mixture [medio]
A cylinder contains 2.5 per cent oxygen and the rest helium. What partial pressure of oxygen would a diver breathe at {{pBar|1}} bars? And at one bar?
>>> soluzione
At {{pBar|1}} bars, about $0.025 \times {{pBar|1}} \approx 0.40$ bars, breathable. At one bar only 0.025 bars: too little, and the diver would lose consciousness. A mixture suited to the bottom is dangerous at the surface.
:::

::: esercizio The equivalent depth [medio]
At what depth in the Earth’s seawater is the pressure the same as that of the air of {{pianeta}}, knowing that the pressure grows by about one bar every ten metres?
>>> soluzione
In the open the pressure is about {{pBar|1}} bars: the water has to add about fifteen bars to that of the Earth’s atmosphere, that is, about 150 metres of depth.
:::
