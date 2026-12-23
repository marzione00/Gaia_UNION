---
id: m11
titolo: The last row of the greenhouses
sottotitolo: A dialogue in the colony’s greenhouses between the hydraulic engineer and the student, who does not understand why the nozzles at the end of the line spray less than those at the beginning, and who discovers with her the flow rate, the pressure loss along a pipe, the fourth power of the radius and the slow motion of drippers
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:serre
concetti: flow rate and continuity equation; viscosity; Reynolds number; laminar and turbulent flow; Bernoulli's equation; limits of the ideal fluid
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs “Fluids: pressure, floating and ideal motion” and “Fluids in motion: applications of Bernoulli’s equation”; the dialogue is invented
c-vt: 20*0.05/1000/(pi*0.0125^2)
c-re: round(1000*20*0.05/1000/(pi*0.0125^2)*0.025/0.00091/1000)*1000
c-rg: 1000*0.02*0.001/0.00091
---
## The scene {#scena}

The greenhouses of {{colonia}} are long tunnels of translucent membrane, grown on arches of biomass, where the air, filtered and enriched with oxygen, makes it possible to work without a respirator. Along each tunnel runs a plastic pipe two and a half centimetres wide, with twenty nozzles that spray water on the seedlings. Jonah Petrakis, who works in the greenhouses in the afternoon, has noticed that the seedlings at the end of the tunnel grow worse than the others, and brings the problem to Lieke Vermeulen.

## The dialogue {#dialogo}

**Jonah.** The nozzles at the end spray less than those at the beginning. I have measured it: the first fills a glass in four seconds, the last in seven. Are they clogged?

**Lieke.** Have you taken them apart?

**Jonah.** Yes, they are clean. I also swapped the first with the last, and the fault stays at the end.

**Lieke.** Then the problem lies in the pipe. What makes a nozzle spray?

**Jonah.** The pressure of the water in the pipe, just before the nozzle. By Bernoulli, the more the pressure inside exceeds that outside, the faster the water comes out.

**Lieke.** And is the pressure the same along the whole pipe?

**Jonah.** In a fluid at rest, at the same height, yes. But the pipe is horizontal, and the water in it is flowing.

**Lieke.** That is the point. Bernoulli’s equation holds for a fluid without friction. Real water is viscous: it rubs against the walls of the pipe and one layer against another, and to make it flow it has to be pushed. Every metre of pipe consumes a little pressure. At the end of the tunnel less pressure arrives than at the beginning, and the nozzles spray less.

**Jonah.** How much less?

**Lieke.** It depends on the velocity of the water in the pipe. At the beginning of the line, the pipe carries the water of all twenty nozzles, five centilitres per second each: one litre per second. With a section of about five square centimetres, the water runs at about {{vt|1}} metres per second.

**Jonah.** It doesn’t seem much.

**Lieke.** It is enough. The Reynolds number is about {{re|0}}: the motion is turbulent, and in a turbulent pipe friction grows almost with the square of the velocity. After each nozzle, however, the pipe carries a twentieth less water, and the velocity falls. The losses are concentrated in the first part of the line, where the water is fastest. At the end the water goes slowly, but it arrives there with its pressure already consumed.

**Jonah.** Then I’ll increase the pressure of the pump.

**Lieke.** It works, but the nozzles at the beginning would spray even more, and you would waste water and energy. And you have already seen the problem: with the pump at full power, the difference between the first and the last remains. Let’s try another way. What happens if you use a wider pipe?

**Jonah.** The same flow rate with a larger section: the water goes more slowly, and friction falls.

**Lieke.** It falls a great deal. With a pipe of twice the diameter the velocity becomes a quarter, and the pressure loss per metre, in the turbulent regime, drops to about a thirtieth. If the motion were laminar, the rule would be even sharper: at the same pressure, the flow rate would grow with the fourth power of the radius, sixteen times for twice the radius. It is the law of Hagen and Poiseuille.

**Jonah.** Does a double pipe cost double?

**Lieke.** It costs a little more in plastic. But the pump works less, and the colony saves every day. There is a third way, which is usually combined with the other two: feeding the line from both ends, or with a ring. The water arrives from two sides, each stretch carries half the flow rate, and the losses are divided.

**Jonah.** And the drippers in the new greenhouses? Those don’t have this problem.

**Lieke.** They have the same problem, but they solve it in another way. A dripper is a maze of extremely thin channels, a millimetre wide, in which the water flows very slowly. There the Reynolds number is a few tens, and the motion is laminar. The pressure loss in the maze is much larger than that in the whole pipe that feeds it; so, even if the pressure in the pipe falls a little along the line, every dripper receives almost the same fraction of it, and all of them drip at almost the same rate. The best drippers also have a membrane that is deformed by the pressure and compensates the remaining differences.

**Jonah.** So the solution is to put a large resistance at the outlet.

**Lieke.** It is the golden rule of all distribution networks: if the resistance of the outlet is much larger than that of the path, the path counts for little. It holds for drippers, for the showers of a building and, if you go and see Nadia at the surgery, for blood vessels too: the arterioles, small and narrow, take away most of the pressure of the heart, and distant tissues receive blood almost as well as nearby ones.

**Jonah.** Tomorrow I’ll change the pipe.

**Lieke.** First measure the pressure at the beginning and at the end, with a manometer. Then change the pipe, and measure again. An engineer who does not measure before and after will never know whether the problem has been solved.

## What remains of the dialogue {#resta}

In Jonah’s notebook the conversation becomes a list. Bernoulli’s equation describes an ideal fluid; in a real pipe viscosity consumes pressure along the way, and the loss grows with the velocity of the fluid, linearly in laminar motion and almost quadratically in turbulent motion. For the same flow rate, a wider pipe reduces the velocity and the losses drastically. A line fed from two sides divides the losses. And a network distributes the fluid well when the resistance of the outlets is large compared with that of the pipes, as happens in drippers and in the circulatory system.

## Check questions {#controllo}

::: esercizio The velocity in the pipe [base]
A pipe 2.5 cm in diameter carries one litre per second. What is the average velocity of the water?
>>> soluzione
The section is $\pi \times 0.0125^2 \approx 4.9 \times 10^{-4}$ m², and the velocity is $0.001/4.9 \times 10^{-4} \approx {{vt|1}}$ m/s.
:::

::: esercizio The dripper [medio]
In a channel of one millimetre the water flows at 2 cm/s. Work out the Reynolds number and establish the regime of the motion.
>>> soluzione
$\text{Re} = 1000 \times 0.02 \times 0.001/0.00091 \approx {{rg|0}}$: the motion is laminar.
:::
