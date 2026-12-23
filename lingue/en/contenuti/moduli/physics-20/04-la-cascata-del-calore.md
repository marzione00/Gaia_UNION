---
id: m04
titolo: The cascade of heat
sottotitolo: Analogy told beside an old signal light among the dunes, where the wheel of a watermill, the image with which Sadi Carnot thought of his ideal engine, helps us to understand why efficiency depends on the difference in temperature, and where it is discovered that what goes down the waterfall, in a reversible engine, is entropy
tipo: analogia
livello: base
minuti: 25
luogo: minore:faro
concetti: Carnot cycle; heat engines and efficiency; Clausius entropy; second law
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraphs “Cycles, engines, refrigerators and heat pumps” and “Second law and statistical entropy”; S. Carnot, “Réflexions sur la puissance motrice du feu”, Paris 1824
c-ec: (1-340/993)*100
c-sh: 1000/993
c-wc: 1000*(1-340/993)
c-qc: 1000*340/993
---
## The light among the dunes {#faro}

Half an hour’s walk from {{colonia}}, on the crest of a dune held in place by cushion plants, there remains a small signal light of the first expedition: a metal pole with a solar-powered lantern, which at night guided the rovers towards the camp. Fatou Ndiaye sits there in the shade with Tendai Moyo, during a break, and confesses to him that the formula for the Carnot efficiency seems like magic to her: why should only temperatures count?

Tendai answers her with the image that Carnot himself used.

## The wheel of the mill {#mulino}

Imagine a watermill. A stream arrives from above, the water falls on the paddles of the wheel and makes it turn, then leaves at the bottom and goes on downstream. The work that the wheel can supply depends on two things: on the quantity of water that passes every second and on the height through which the water descends. A plentiful stream with a small drop and a meagre one with a large drop can do the same work.

Carnot, in 1824, imagined heat as a fluid that “falls” from a high temperature to a low one, and the heat engine as a wheel that makes use of that fall. Temperature plays the part of height: the larger the drop between the hot reservoir and the cold reservoir, the more work can be obtained. As the mill cannot use the water beyond the level of the river into which it discharges it, so the engine cannot use the heat beyond the temperature of the cold reservoir.

## The drop and the efficiency {#salto}

The analogy explains at once the form of the Carnot efficiency. For a perfect mill, the fraction of the potential energy of the water that becomes work depends on the ratio between the drop used and the height measured from the lowest possible level. For a perfect engine, the fraction of the heat that becomes work is the ratio between the drop in temperature and the absolute temperature of the hot reservoir:

$$\eta_C = \frac{T_h - T_c}{T_h} = 1 - \frac{T_c}{T_h}.$$

Absolute zero is the “sea level” of temperatures. An engine that discharged its heat at 0 K would use the whole drop, and would have an efficiency of one; but no cold reservoir reaches absolute zero. For the engines of the power station, which fall from 993 to 340 K, the ideal efficiency is about {{ec|0}} per cent.

## What really goes down {#entropia}

Fatou notices a problem. In the mill the water that leaves at the bottom is the same that came in at the top: the wheel consumes none of it. In the engine, instead, the heat that arrives at the cold reservoir is less than the heat that left the hot reservoir, because part of it has become work. Then what is it that flows and is conserved, like the water?

Tendai says that she is right: this was precisely the error of Carnot’s analogy, which held heat to be an indestructible fluid, caloric. The first law later showed that heat is partly transformed into work. But his image holds, if we change the fluid. In a reversible engine, what comes in at the top and leaves at the bottom in the same quantity is entropy. A heat $Q_h$ that comes in at temperature $T_h$ carries with it an entropy $Q_h/T_h$; the heat $Q_c$ that leaves at temperature $T_c$ carries away $Q_c/T_c$ of it. In a reversible cycle the two quantities are equal.

With this choice the analogy becomes perfect again. The work of the engine is the product of the entropy that passes and the drop in temperature, as the work of the mill is the product of the weight of the water and the drop in height:

$$W = S\,(T_h - T_c).$$

For a kilojoule of heat that enters the head of an engine at 993 K, the entropy that goes down the waterfall is about {{sh|2}} J/K. On arriving at 340 K, it carries with it a heat of about {{qc|0}} J, and the difference, about {{wc|0}} J, is the work.

## The pump that climbs back {#pompa}

The image of the mill also works the other way round. A pump can bring the water back up from the river, spending work: it is what pumped-storage power stations do, which at night send the water back up to a basin and by day let it fall again on the turbines. The minimum work needed to climb back is equal to the work that the water would give on the way down.

A refrigerator is the pump of heat. It takes entropy from the cold reservoir and carries it to the hot reservoir, and the minimum work is the entropy times the jump in temperature, $W = S\,(T_h - T_c)$. For a small jump little work is needed, for a large jump a great deal. This is why Hamid Rahimi’s heat pumps work better in the morning, when the sand outside is still cool, than in the early afternoon, when the radiators have to go above seventy degrees: the waterfall to be climbed is higher.

## Where the analogy stops {#limiti}

This image too has its limits, and Tendai indicates two of them.

The first concerns losses. In a real mill part of the water splashes away without touching the paddles, and part of the drop is lost in eddies and friction. In a real engine friction and the passage of heat through finite differences in temperature produce new entropy. The entropy that leaves at the bottom is greater than that which came in at the top, and the waste heat grows. Water that multiplied as it fell would be a strange phenomenon; entropy, instead, behaves like this in every real process.

The second concerns direction. A pump can bring water back up by spending work, and a refrigerator does the same with entropy. But water can also flow uphill for a while, if it has momentum; the total entropy of an isolated system, instead, stays constant or grows at every instant. The analogy makes efficiency intuitive, and leaves out the deepest part of the second law: irreversibility.

## Summary {#riassunto}

Carnot thought of the heat engine as a watermill, with temperature in place of height: the work depends on the drop between the hot reservoir and the cold one, and the greatest efficiency is the drop divided by the absolute temperature of the hot reservoir. Carnot’s analogy contained an error, because it treated heat as a fluid that is conserved. Once corrected, it becomes perfect: in a reversible engine what goes down the waterfall and is conserved is entropy, and the work is the entropy times the drop in temperature. In real engines the entropy grows during the descent, and irreversibility stays outside the image.

## Check questions {#controllo}

::: esercizio The higher drop [base]
If the head of the engines were heated to 1200 K instead of 993 K, with the same cold reservoir at 340 K, how would the Carnot efficiency change?
>>> soluzione
$\eta_C = 1 - 340/1200 \approx 0.72$: it would grow from 66 to 72 per cent.
:::

::: esercizio The entropy of the waterfall [base]
A reversible engine receives 600 J of heat at 600 K and gives up heat at 300 K. How much entropy goes down, and how much work does it produce?
>>> soluzione
The entropy is $600/600 = 1$ J/K; the work is $1 \times (600 - 300) = 300$ J.
:::

::: esercizio The irreversible waterfall [medio]
In a real engine, which receives the same 600 J at 600 K, the entropy that leaves at 300 K is 1.2 J/K. How much heat does it give up, and how much work does it produce?
>>> soluzione
The heat given up is $1.2 \times 300 = 360$ J, and the work $600 - 360 = 240$ J, less than the 300 of the reversible engine.
:::
