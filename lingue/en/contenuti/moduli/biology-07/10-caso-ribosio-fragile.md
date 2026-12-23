---
id: m10
titolo: Ribose, a molecule that does not wait
sottotitolo: Measurements of decomposition, the Arrhenius law and the three ways out
tipo: caso
livello: applica
minuti: 45
luogo: raro:masso
concetti: ribose; borate; Arrhenius law; half-life; formose reaction
fonti: R. Larralde, M. P. Robertson, S. L. Miller, PNAS 92, 8158 (1995); A. Ricardo et al., Science 303, 196 (2004); Book of the galaxy, chapter “Miller-Urey and prebiotic synthesis”, section “Sugars: the formose reaction”
c-gr: g/9.81
---

The travertine boulder deposited at the outlet of the hot spring, forty kilometres from {{colonia}}, carries on its exposed face a crust of borates that Lars Ekwall has been analysing for three seasons.

The reason for that interest is the content of this module.

## The measurement of 1995 {#misura}

In 1995 Rosa Larralde, Michael Robertson and Stanley Miller measured the rate of decomposition of ribose in water at neutral pH.

| Temperature | Half-life |
|---|---|
| 100 °C | 73 minutes |
| 0 °C | 44 years |

The two values are enough to derive the activation energy with the Arrhenius law.

$$\ln\frac{k_2}{k_1} = -\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

The ratio between the constants is the inverse of the ratio between the half-lives:

$$\frac{k_{100}}{k_0} = \frac{44 \times 365 \times 24 \times 60}{73} = 3.17\times10^{5} .$$

With $T_1 = 273$ and $T_2 = 373$ kelvins:

$$E_a = R \, \frac{\ln(3.17\times10^{5})}{1/273 - 1/373} = 8.314 \times \frac{12.67}{9.82\times10^{-4}} = 107 \ \text{kJ/mol} .$$

The value makes it possible to estimate the half-lives at the intermediate temperatures.

| Temperature | Estimated t₁⸝₂ |
|---|---|
| 0 °C | 44 years |
| 25 °C | about 10 months |
| 60 °C | about 3 days |
| 100 °C | 73 minutes |

For every ten degrees more, ribose decomposes three to four times faster.

::: figura libro-ribosio
{"w":720,"h":310,"items":[{"t":"axes","o":[90,280],"x":[600,"temperature (°C)"],"y":[240,"t½"],"sx":4.2,"sy":34,"xt":[[0,"0"],[25,"25"],[50,"50"],[75,"75"],[100,"100"]],"yt":[[0,"5 min"],[1,"1 hour"],[2,"9 hours"],[3,"4 days"],[4,"1 month"],[5,"1 year"],[6,"10 years"],[7,"100 years"]]},{"t":"plot","o":[90,280],"sx":4.2,"sy":34,"pts":[[0,6.6434527],[2,6.4942447],[4,6.3471902],[6,6.2022428],[8,6.0593577],[10,5.918491],[12,5.7796004],[14,5.6426446],[16,5.5075833],[18,5.3743776],[20,5.2429895],[22,5.113382],[24,4.9855192],[26,4.859366],[28,4.7348885],[30,4.6120534],[32,4.4908285],[34,4.3711823],[36,4.2530842],[38,4.1365043],[40,4.0214135],[42,3.9077834],[44,3.7955866],[46,3.6847959],[48,3.5753851],[50,3.4673287],[52,3.3606015],[54,3.2551793],[56,3.1510382],[58,3.0481551],[60,2.9465073],[62,2.8460726],[64,2.7468294],[66,2.6487568],[68,2.5518341],[70,2.4560412],[72,2.3613584],[74,2.2677666],[76,2.175247],[78,2.0837814],[80,1.9933517],[82,1.9039405],[84,1.8155308],[86,1.7281056],[88,1.6416488],[90,1.5561443],[92,1.4715764],[94,1.3879298],[96,1.3051897],[98,1.2233412],[100,1.1423701]],"c":"force2","w":2.4},{"t":"circle","p":[90,54.1,6],"c":"force"},{"t":"text","p":[102,70.1],"s":"44 years","c":"force","size":11,"a":"start"},{"t":"circle","p":[510,241.2,6],"c":"force"},{"t":"text","p":[500,233.2],"s":"73 minutes","c":"force","size":11,"a":"end"},{"t":"circle","p":[195,112.6,4],"c":"muted"},{"t":"text","p":[203,106.6],"s":"about 10 months","c":"muted","size":10,"a":"start"}]}
---
Half-life of ribose at pH 7 as a function of temperature, on a logarithmic scale. The two points are the measurements by Larralde and co-workers; the line is the interpolation with the Arrhenius law. For every ten degrees more ribose decomposes three to four times faster.
:::

## What it implies {#implica}

The authors concluded that free ribose could hardly have accumulated in a lukewarm ocean, and that the first genetic material perhaps did not contain ribose.

The calculation of the steady-state value makes the problem quantitative.

With a generous production of ten micromoles per litre per year, at twenty-five degrees with a half-life of ten months:

$$c_\infty = 1.443 \times 10 \times 0.83 = 12 \ \mu\text{mol/L} .$$

At zero degrees, with the same supply:

$$c_\infty = 1.443 \times 10 \times 44 = 635 \ \mu\text{mol/L} .$$

The difference is a factor of fifty-three, and it corresponds to the ratio between the half-lives.

The calculation shows an advantage of the cold that recurs throughout prebiotic chemistry: at zero degrees a fragile molecule lives fifty times longer than at twenty-five.

## The three ways out {#vie}

The literature proposes three answers to the objection, and all three have experimental support.

**First way: borate.** Borate, present in the minerals of arid environments, forms a complex with the sugars with five carbon atoms in the right configuration, and stabilises them.

**Second way: the cold.** An environment at zero degrees or below multiplies the time available by fifty or more.

**Third way: avoiding free ribose.** Sutherland’s syntheses build the nucleotide without ever passing through the free sugar, so its fragility becomes irrelevant.

| Way out | Effect on the half-life | Requires |
|---|---|---|
| borate | factor of 10-100 depending on the concentration | boron minerals |
| cold at 0 °C | factor of 50 compared with 25 °C | suitable climate |
| syntheses that avoid it | irrelevant | cyanosulfidic network |

## The borate of this boulder {#borato}

The crust of the boulder contains borates because the hot spring is fed by rocks rich in boron, and evaporation concentrates them.

Ekwall has measured the concentration of borate in the pools fed by that spring and the half-life of the ribose added to the solution. The pools are alkaline, and at that pH ribose decomposes about twice as fast as in neutral water.

| Borate (mmol/L) | t₁⸝₂ of ribose at 10 °C |
|---|---|
| 0 | 4.1 years |
| 1 | 11 years |
| 5 | 38 years |
| 20 | 102 years |
| 60, end of the dry season | 190 years |

The time grows by a factor of forty-six in going from the absence of borate to the concentration at the end of the season.

The trend departs from proportionality as the complex approaches saturation. Above twenty millimoles per litre almost all the ribose is complexed, and a further increase brings little.

Combining borate and temperature, in the local pools in the cold season ribose has an estimated half-life of three hundred years, against the ten months of a lukewarm ocean without borate.

The overall factor is about three hundred and sixty, and this is the result that the programme presents as its own answer to Larralde’s objection.

## What remains open {#aperto}

The module closes with two reservations, which the register of the pools notes next to the result.

**First reservation.** Borate stabilises ribose and also blocks its diol group, that is, precisely the part that has to react to form the nucleotide. Stabilisation and reactivity compete for the same site.

**Second reservation.** Three hundred years are still very few in geological terms, so the borate way solves the problem only if the subsequent reactions take place within that time.

The combination of the two reservations is the reason why the third way, the one that avoids free ribose altogether, is today considered the most promising.

## Why ribose of all sugars {#proprio}

Before accepting the objection it is worth asking why life uses such a fragile sugar, when the formose mixture offers dozens of them.

The answers proposed are three, and none is conclusive.

**First answer: geometry.** The five-membered ring of ribose, in the conformation it takes in RNA, sets the reactive groups at the right angles to form a regular double helix. Sugars with six atoms give helices with a different pitch and poorer pairing.

**Second answer: selective reactivity.** Ribose has one more hydroxyl group than deoxyribose, and that group makes RNA catalytic as well as informational. The fragility and the catalytic ability have the same origin.

**Third answer: none, it is an accident.** Ribose may have been chosen for contingent reasons and kept because changing it was impossible.

| Answer | Testable prediction | Status |
|---|---|---|
| geometry | nucleic acids with other sugars pair less well | verified in part |
| reactivity | catalysis requires the extra hydroxyl | verified |
| accident | no prediction | untestable |

The second row has the strongest support, because the known ribozymes use that hydroxyl group in the catalytic mechanism.

The first row has partial support: synthetic nucleic acids with different sugars, such as those with four carbon atoms, form stable double helices, in some cases more stable than those of RNA.

That result weakens the geometric argument and strengthens the third, that is, that the choice of ribose may have been contingent.

The register of the pools notes the consequence for astrobiology: if the choice is contingent, another biology could use another sugar, and looking for ribose in extraterrestrial samples would be looking for the wrong thing.

## What to look for in place of ribose {#alposto}

The previous observation has a practical consequence for the programme.

The laboratory has added to the list of monitored compounds three alternative molecules, two sugars and a polyol, chosen because the routes of synthesis produce them in comparable amounts.

| Molecule | Carbon atoms | Abundance in the local formose | t₁⸝₂ at 10 °C |
|---|---|---|---|
| ribose | 5 | 0.8% | 4.1 years |
| arabinose | 5 | 1.2% | 5.8 years |
| threose | 4 | 3.4% | 19 years |
| glycerol | 3 | 7.1% | over 1,000 years |

The right-hand column shows a regularity: the smaller molecules are more stable, because they have fewer adjacent hydroxyl groups and therefore fewer routes of degradation.

Threose, with four carbon atoms, is four times more abundant than ribose and five times more stable, so in a concentrating environment it accumulates twenty times more.

This is the reason why threose-based nucleic acids are today among the most studied candidates as precursors of RNA, and the programme has measured its concentration in all the pools since the third season.

The values measured, up to 23 micromoles per litre in the fissures with borate, are the highest obtained for any sugar in the programme.

## Questions {#esercizi}

::: esercizio The activation energy [base]
Why are just two half-lives enough to derive the activation energy?
>>> soluzione
Because the Arrhenius law links the ratio between two rate constants to the difference between the inverses of the two temperatures, with the activation energy as the only unknown.
:::

::: esercizio The advantage of the cold [medio]
What steady-state concentration does ribose reach at 10 °C without borate, with a production of 10 µmol/(L·year)?
>>> soluzione
With $t_{1/2} = 4.1$ years, $c_\infty = 1.443 \times 10 \times 4.1 = 59$ micromoles per litre.
:::

::: esercizio The saturation of the complex [avanzato]
The effect of borate grows less than proportionally with the concentration. Derive the approximate complexation constant from the data and discuss the limit of the protection.
>>> soluzione
If the protected fraction is $K[B]/(1+K[B])$ and the half-life grows in inverse proportion to the free fraction, then $t_{1/2}/t_0 = 1 + K[B]$. From the data at 1 millimole per litre one obtains $K \approx 1.7$ litres per millimole, at 5 millimoles $K \approx 1.7$, at 20 millimoles $K \approx 1.2$ and at 60 millimoles $K \approx 0.76$.
:::
